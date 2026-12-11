import { useEffect } from 'react'
import { loadCodeLanguages } from '@/editor/plugins'
import { backend } from '@/backend'
import { activeSession, flushActive } from '@/editor/registry'
import { useShortcut } from '@/lib/keyboard'
import { captureShortcutFailed, onOpenVaultRequested, watchAppLifecycle } from '@/lib/platform'
import { useApp } from '@/store/app'
import { activeView } from '@/editor/registry'
import { CommandPalette } from './CommandPalette'
import { findAgain, openFind } from './find-store'
import { Welcome } from './Welcome'
import { useWelcome } from './welcome-store'
import { openPalette, togglePalette } from './palette-store'
import { exportOpenPageHtml } from './export-html'
import { exportOpenPage } from './export-pdf'
import { PageView } from './PageView'
import { Sidebar } from './Sidebar'

/** 起動して落ち着いたら、コードの色付けの言語を読み込んでおく(次に開くページの最初の描画から色が付く) */
const PRELOAD_LANGUAGES_AFTER_MS = 3000

export function App() {
  const status = useApp((s) => s.status)
  const sidebarCollapsed = useApp((s) => s.sidebarCollapsed)
  const init = useApp((s) => s.init)
  const toggleSidebar = useApp((s) => s.toggleSidebar)

  const handleExternalChange = useApp((s) => s.handleExternalChange)
  const welcomeOpen = useWelcome((s) => s.open)

  // First launch (or the notes folder could not be opened): show the welcome guide. When a folder
  // could not be read, start at the page that picks one
  useEffect(() => {
    if (status === 'no-vault' && !useWelcome.getState().open) useWelcome.getState().show(useApp.getState().notice ? 1 : 0)
  }, [status])

  useEffect(() => {
    void init()
  }, [init])

  // 隠す・終了する・後ろに回る前に、未保存の変更を保存する
  useEffect(() => watchAppLifecycle({ save: flushActive, hasUnsaved: () => activeSession()?.isDirty() ?? false }), [])

  // メニューの「保管庫を開く…」
  useEffect(() => onOpenVaultRequested(() => useApp.getState().openVault()), [])

  // クイックキャプチャのホットキーを登録できなかったら知らせる(アプリはそのまま使える)
  useEffect(() => {
    void captureShortcutFailed()
      .then((failed) => failed && useApp.getState().warnCaptureShortcut())
      .catch(() => {})
  }, [])

  // 他のアプリでの変更: ツリーを取り直し、開いているページの version を比べる
  useEffect(() => backend().onExternalChange(() => void handleExternalChange()), [handleExternalChange])

  // 起動して落ち着いたら、コードの色付けの言語を読み込んでおく
  useEffect(() => {
    if (status !== 'ready') return
    const id = setTimeout(() => void loadCodeLanguages(), PRELOAD_LANGUAGES_AFTER_MS)
    return () => clearTimeout(id)
  }, [status])

  const newPage = useApp((s) => s.newPage)
  // Keyboard shortcuts of the notes screen are off while the welcome guide covers it
  const active = status === 'ready' && !welcomeOpen
  useShortcut({ key: '\\', mod: true }, toggleSidebar)
  // 新規ページ(開いているページと同じフォルダ) / 子ページ
  useShortcut({ key: 'n', mod: true }, () => void newPage('sibling'), active)
  useShortcut({ key: 'n', mod: true, shift: true }, () => void newPage('child'), active)
  // コマンドパレット。⌘P(ページへ移動)も同じパレットを開く
  useShortcut({ key: 'k', mod: true }, togglePalette, active)
  useShortcut({ key: 'p', mod: true }, openPalette, active)
  // ⌘F: ページを開いていればページの中を探す。開いていなければ保管庫全体を探す(パレット)
  useShortcut({ key: 'f', mod: true }, () => (activeView() ? openFind() : openPalette()), active)
  useShortcut({ key: 'g', mod: true }, () => findAgain(1), active)
  useShortcut({ key: 'g', mod: true, shift: true }, () => findAgain(-1), active)
  useShortcut({ key: 'e', mod: true, shift: true }, exportOpenPage, active)
  useShortcut({ key: 'h', mod: true, shift: true }, exportOpenPageHtml, active)

  if (status === 'loading') return null
  // No notes folder yet: the welcome guide is the whole window (it stays open after a folder is chosen)
  if (status === 'no-vault') return <Welcome />

  return (
    <div className="relative flex h-full overflow-hidden">
      <Sidebar collapsed={sidebarCollapsed} />
      <PageView />
      <CommandPalette />
      {welcomeOpen && <Welcome />}
    </div>
  )
}
