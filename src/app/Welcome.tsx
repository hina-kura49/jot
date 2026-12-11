import { Check, ChevronLeft, ChevronRight, CircleAlert, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { backend } from '@/backend'
import { cn } from '@/lib/cn'
import { usesCtrlAsMod } from '@/lib/keyboard'
import { appLocation, captureShortcutFailed } from '@/lib/platform'
import { useApp } from '@/store/app'
import { guideLanguage } from '@/store/guide'
import CAPTURE_SHORTCUT from '@/capture/shortcut.json'
import { NoticeBar } from './NoticeBar'
import { MoveToApplicationsArt, WelcomeArt } from './WelcomeArt'
import { WELCOME_PAGES, useWelcome } from './welcome-store'
import { WELCOME_TEXT, friendlyPlace, spokenCaptureKey, type AppLocation } from './welcome-text'

/**
 * The welcome guide: five short pages, one thing per page, in the order
 * "installed → where notes live → write → find → quick capture".
 * Each page with something to check shows the app's own check (✓ or what to do).
 * Shown on first launch (until a notes folder is chosen it is the whole window), and from the
 * command palette any time later.
 */
export function Welcome() {
  const lang = guideLanguage()
  const t = WELCOME_TEXT[lang]
  const page = useWelcome((s) => s.page)
  const go = useWelcome((s) => s.go)
  const close = useWelcome((s) => s.close)
  const status = useApp((s) => s.status)
  const vaultPath = useApp((s) => s.vaultPath)
  const ready = status === 'ready' && vaultPath !== null
  const id = WELCOME_PAGES[page] ?? 'welcome'
  const last = page === WELCOME_PAGES.length - 1
  // Pages after "where notes live" need a folder, so Next waits for it there
  const blocked = id === 'place' && !ready

  const [location, setLocation] = useState<AppLocation | null>(null)
  const [captureTaken, setCaptureTaken] = useState<boolean | null>(null)
  const [suggested, setSuggested] = useState<string | null>(null)
  useEffect(() => {
    void appLocation().then(setLocation)
    void captureShortcutFailed()
      .then(setCaptureTaken)
      .catch(() => setCaptureTaken(null))
    void backend()
      .suggestedVault()
      .then(setSuggested)
      .catch(() => setSuggested(null))
  }, [])

  const findKey = usesCtrlAsMod ? 'Ctrl+K' : '⌘K'
  const captureKey = usesCtrlAsMod ? CAPTURE_SHORTCUT.accelerator : CAPTURE_SHORTCUT.label

  const next = () => (last ? close() : go(page + 1))
  const back = () => go(Math.max(0, page - 1))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ready) close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ready, close])

  return (
    <div className="welcome fixed inset-0 z-[60] flex flex-col bg-panel" role="dialog" aria-modal="true" aria-label={t.welcome.title} lang={lang}>
      <div className="welcome-hero relative flex h-[42%] min-h-[220px] shrink-0 items-center justify-center px-8 pt-8 pb-4">
        {/* The title bar overlaps the window, so the band can move the window */}
        <div data-tauri-drag-region className="absolute inset-x-0 top-0 h-10" />
        {ready && (
          <button type="button" onClick={close} className="welcome-skip absolute top-3 right-4 flex items-center gap-1 rounded-full px-3 py-1 text-sm">
            {t.skip}
            <X size={14} />
          </button>
        )}
        <div key={id} className="welcome-enter flex h-full w-full items-center justify-center">
          <WelcomeArt page={id} text={t} ready={ready} captureKey={captureKey} findKey={findKey} />
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-y-auto">
        <div className="absolute inset-x-0 top-0 px-6">
          <NoticeBar />
        </div>
        <div key={id} className="welcome-enter mx-auto flex max-w-[560px] flex-col gap-4 px-8 pt-8 pb-6">
          <p className="text-sm font-semibold text-accent">{t.pageOf(page + 1, WELCOME_PAGES.length)}</p>
          <h1 className="text-2xl font-bold">{titleOf(id, t)}</h1>
          {id === 'welcome' && <WelcomePage t={t} location={location} />}
          {id === 'place' && <PlacePage t={t} lang={lang} vaultPath={ready ? vaultPath : null} suggested={suggested} />}
          {id === 'write' && <p className="leading-relaxed text-muted">{t.write.body}</p>}
          {id === 'find' && <p className="leading-relaxed text-muted">{t.find.body(findKey)}</p>}
          {id === 'capture' && <CapturePage t={t} captureKey={captureKey} spoken={spokenCaptureKey(lang, usesCtrlAsMod)} taken={captureTaken} />}
        </div>
      </div>

      <footer className="flex shrink-0 items-center gap-3 border-t border-[var(--border)] px-8 py-4">
        <button type="button" onClick={back} disabled={page === 0} className="welcome-secondary flex items-center gap-1 rounded-md px-3 py-2 text-sm disabled:invisible">
          <ChevronLeft size={16} />
          {t.back}
        </button>
        <div className="flex flex-1 justify-center gap-2" aria-hidden>
          {WELCOME_PAGES.map((p, i) => (
            <span key={p} className={cn('welcome-dot h-2 rounded-full', i === page ? 'w-6 bg-accent' : 'w-2')} />
          ))}
        </div>
        <button type="button" onClick={next} disabled={blocked} autoFocus={id !== 'place'} className="welcome-primary flex items-center gap-1 rounded-md px-4 py-2 text-sm font-semibold">
          {last ? t.start : t.next}
          {!last && <ChevronRight size={16} />}
        </button>
      </footer>
    </div>
  )
}

const titleOf = (id: (typeof WELCOME_PAGES)[number], t: (typeof WELCOME_TEXT)['ja']): string => t[id].title

function StatusLine({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <div className={cn('welcome-status flex items-start gap-2 rounded-lg px-3 py-2 text-sm', ok ? 'welcome-status-ok' : 'welcome-status-todo')} role="status">
      <span className="mt-0.5 shrink-0">{ok ? <Check size={16} strokeWidth={3} /> : <CircleAlert size={16} />}</span>
      <div>{children}</div>
    </div>
  )
}

function Details({ label, lines }: { label: string; lines: string[] }) {
  return (
    <details className="welcome-details text-sm text-muted">
      <summary className="cursor-pointer select-none">{label}</summary>
      <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 leading-relaxed">
        {lines.map((l) => (
          <li key={l} className="break-all">
            {l}
          </li>
        ))}
      </ul>
    </details>
  )
}

type T = (typeof WELCOME_TEXT)['ja']

function WelcomePage({ t, location }: { t: T; location: AppLocation | null }) {
  return (
    <>
      <p className="leading-relaxed text-muted">{t.welcome.body}</p>
      {location === 'applications' && <StatusLine ok>{usesCtrlAsMod ? t.welcome.installedOther : t.welcome.installed}</StatusLine>}
      {(location === 'disk-image' || location === 'elsewhere') && (
        <StatusLine ok={false}>
          <p className="mb-2">{location === 'disk-image' ? t.welcome.diskImage : t.welcome.elsewhere}</p>
          <div className="flex flex-wrap items-center gap-3">
            <ol className="flex list-decimal flex-col gap-1 pl-5">
              {t.welcome.moveSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <MoveToApplicationsArt />
          </div>
        </StatusLine>
      )}
    </>
  )
}

function PlacePage({ t, lang, vaultPath, suggested }: { t: T; lang: 'ja' | 'en'; vaultPath: string | null; suggested: string | null }) {
  const openSuggestedVault = useApp((s) => s.openSuggestedVault)
  const openVault = useApp((s) => s.openVault)
  const [busy, setBusy] = useState(false)
  const run = async (fn: () => Promise<void>) => {
    setBusy(true)
    try {
      await fn()
    } finally {
      setBusy(false)
    }
  }
  const shown = vaultPath ?? suggested
  return (
    <>
      <p className="leading-relaxed text-muted">{t.place.body}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" autoFocus disabled={busy} onClick={() => void run(openSuggestedVault)} className="welcome-primary rounded-md px-4 py-2 text-sm font-semibold">
          {t.place.suggest}
        </button>
        <button type="button" disabled={busy} onClick={() => void run(openVault)} className="welcome-secondary rounded-md border border-[var(--border)] px-4 py-2 text-sm">
          {t.place.choose}
        </button>
      </div>
      {vaultPath ? <StatusLine ok>{t.place.ready(friendlyPlace(vaultPath, lang))}</StatusLine> : <p className="text-sm text-muted">{t.place.notYet}</p>}
      {shown && <Details label={t.details} lines={t.place.details(shown)} />}
    </>
  )
}

function CapturePage({ t, captureKey, spoken, taken }: { t: T; captureKey: string; spoken: string; taken: boolean | null }) {
  return (
    <>
      <p className="leading-relaxed text-muted">{t.capture.body(captureKey, spoken)}</p>
      {taken === false && <StatusLine ok>{t.capture.ok}</StatusLine>}
      {taken === true && <StatusLine ok={false}>{t.capture.taken}</StatusLine>}
      <Details label={t.details} lines={t.capture.details} />
    </>
  )
}
