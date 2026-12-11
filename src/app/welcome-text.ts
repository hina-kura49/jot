import CAPTURE_SHORTCUT from '@/capture/shortcut.json'
import type { GuideLanguage } from '@/store/guide'

// Texts of the welcome guide, in Japanese and English (picked from the system language, like the
// getting-started note). The main text avoids developer words; those go under "Details".

export type AppLocation = 'applications' | 'disk-image' | 'elsewhere'

export type WelcomeText = {
  pageOf: (n: number, total: number) => string
  back: string
  next: string
  start: string
  skip: string
  details: string
  welcome: {
    title: string
    body: string
    installed: string
    installedOther: string
    diskImage: string
    elsewhere: string
    moveSteps: string[]
  }
  place: {
    title: string
    body: string
    suggest: string
    choose: string
    ready: (place: string) => string
    notYet: string
    details: (path: string) => string[]
  }
  write: { title: string; body: string; sample: { heading: string; text: string; menu: string[] } }
  find: { title: string; body: (key: string) => string; sample: string }
  capture: {
    title: string
    body: (key: string, spoken: string) => string
    ok: string
    taken: string
    details: string[]
    sample: string
  }
}

const capture = CAPTURE_SHORTCUT.label

export const WELCOME_TEXT: Record<GuideLanguage, WelcomeText> = {
  ja: {
    pageOf: (n, total) => `${n} / ${total}`,
    back: '戻る',
    next: '次へ',
    start: 'はじめる',
    skip: 'あとで',
    details: 'くわしく見る（開発者向け）',
    welcome: {
      title: 'Jot へようこそ',
      body: '思いついたことを、すぐに書きとめるノートのアプリです。書いたノートは、この Mac の中に残ります。',
      installed: 'Jot はアプリケーションのフォルダに入っています',
      installedOther: 'Jot を使う準備ができています',
      diskImage: 'いまは、ダウンロードした入れ物（ディスクイメージ）の中から開いています。このままだと、閉じたあとに Jot が見つからなくなります。',
      elsewhere: 'Jot がアプリケーションのフォルダの外にあります。アプリケーションのフォルダに移すと、いつでも開けます。',
      moveSteps: [
        'Jot を終了します（⌘Q）。',
        'Finder で Jot のアイコンを、左の「アプリケーション」へドラッグします。',
        'Launchpad か「アプリケーション」から、Jot をもう一度開きます。',
      ],
    },
    place: {
      title: 'ノートを置く場所を決める',
      body: 'おすすめの場所（「書類」の中の「Jot」というフォルダ）に、ボタン 1 つで作れます。好きなフォルダを選んでもかまいません。',
      suggest: 'おすすめの場所に作る',
      choose: '自分で選ぶ…',
      ready: (place) => `ここに保存します: ${place}`,
      notYet: 'まだ決まっていません',
      details: (path) => [
        `場所: ${path}`,
        'ノートは 1 枚ずつ Markdown（.md）のファイルです。ほかのエディタや、ターミナルで動く AI エージェントからも同じファイルを開けます。',
        'すでにあるフォルダを選んでも、中のファイルを書きかえたり消したりしません。空のフォルダには、使い方のノートを 1 枚だけ作ります。',
        'あとから変えるときは、メニューの「ファイル › 保管庫を開く…」を使います。',
      ],
    },
    write: {
      title: '書く',
      body: '書いたそばから自動で保存されます。行の頭で「#」と空白を打つと見出しに、「/」を打つとメニューが開きます。',
      sample: { heading: '今日やること', text: '/', menu: ['見出し', 'チェックリスト', '表'] },
    },
    find: {
      title: '探す',
      body: (key) => `${key} を押すと、ノートの名前と中身をまとめて探せます。`,
      sample: '買い物',
    },
    capture: {
      title: 'すぐにメモする',
      body: (key, spoken) => `ほかのアプリを使っている途中でも、${key}（${spoken}）を押すと小さな窓が開きます。書いたことは「Inbox」というノートに足されます。`,
      ok: 'このショートカットが使えます',
      taken: 'ほかのアプリが同じショートカットを使っているため、いまは使えません。そのアプリの設定を変えると使えるようになります。',
      details: [
        `ショートカット: ${capture}（${CAPTURE_SHORTCUT.accelerator}）。Mac の特別な許可は要りません。`,
        '書き込み先は、ノートの場所のいちばん上の Inbox.md です。なければ作ります。',
      ],
      sample: '牛乳を買う',
    },
  },
  en: {
    pageOf: (n, total) => `${n} of ${total}`,
    back: 'Back',
    next: 'Next',
    start: 'Start writing',
    skip: 'Later',
    details: 'Details (for developers)',
    welcome: {
      title: 'Welcome to Jot',
      body: 'A notes app for writing things down the moment you think of them. Your notes stay on this Mac.',
      installed: 'Jot is in your Applications folder',
      installedOther: 'Jot is ready to use',
      diskImage: 'Jot is running from the downloaded disk image. Once you close it, you won’t be able to find Jot again.',
      elsewhere: 'Jot is outside your Applications folder. Move it there so you can always open it.',
      moveSteps: [
        'Quit Jot (⌘Q).',
        'In Finder, drag the Jot icon onto “Applications” in the sidebar.',
        'Open Jot again from Launchpad or Applications.',
      ],
    },
    place: {
      title: 'Choose where your notes live',
      body: 'Jot can make a folder called “Jot” in your Documents folder with one click. You can pick any other folder too.',
      suggest: 'Create it for me',
      choose: 'Choose a folder…',
      ready: (place) => `Notes are saved in: ${place}`,
      notYet: 'Not chosen yet',
      details: (path) => [
        `Location: ${path}`,
        'Each note is a Markdown (.md) file. Other editors, and AI agents in a terminal, can open the same files.',
        'Jot never rewrites or deletes files in a folder you pick. An empty folder gets one getting-started note.',
        'To change it later, use ファイル › 保管庫を開く… (File › Open vault…) in the menu bar.',
      ],
    },
    write: {
      title: 'Write',
      body: 'Everything is saved as you type. Type “#” and a space at the start of a line for a heading, or “/” for a menu.',
      sample: { heading: 'Today', text: '/', menu: ['Heading', 'Checklist', 'Table'] },
    },
    find: {
      title: 'Find',
      body: (key) => `Press ${key} to search the names and the text of all your notes at once.`,
      sample: 'groceries',
    },
    capture: {
      title: 'Jot something down fast',
      body: (key, spoken) => `Even while you’re in another app, press ${key} (${spoken}) and a small window opens. What you type is added to a note called “Inbox”.`,
      ok: 'This shortcut is ready',
      taken: 'Another app is using the same shortcut, so it doesn’t work right now. Change that app’s setting to free it.',
      details: [
        `Shortcut: ${capture} (${CAPTURE_SHORTCUT.accelerator}). No special Mac permission is needed.`,
        'Text goes to Inbox.md at the top of your notes folder; Jot creates it if needed.',
      ],
      sample: 'Buy milk',
    },
  },
}

/** How the capture shortcut is said aloud, for people who don't know the ⌃⌥ symbols */
export const spokenCaptureKey = (lang: GuideLanguage, ctrlAsMod: boolean): string =>
  ctrlAsMod ? CAPTURE_SHORTCUT.accelerator.replaceAll('+', ' + ') : lang === 'ja' ? 'control・option・スペース' : 'Control, Option and Space'

const FOLDER_NAMES: Record<GuideLanguage, Record<string, string>> = {
  ja: { Documents: '書類', Desktop: 'デスクトップ', Downloads: 'ダウンロード' },
  en: {},
}

/**
 * A short, friendly name for a folder: its parent and itself, with well-known Mac folders in the
 * user's language ("/Users/a/Documents/Jot" → "書類 › Jot" or "Documents › Jot").
 */
export function friendlyPlace(path: string, lang: GuideLanguage): string {
  const parts = path.split(/[\\/]+/).filter(Boolean)
  const tail = parts.slice(-2).map((p) => FOLDER_NAMES[lang][p] ?? p)
  return tail.join(' › ') || path
}
