// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { BackendError, setBackend } from '@/backend'
import { MOCK_SUGGESTED_VAULT, MockBackend } from '@/backend/mock'
import { useApp } from '@/store/app'
import { App } from '../App'
import { useWelcome } from '../welcome-store'

const initialState = useApp.getState()
beforeEach(() => useApp.setState(initialState, true))
afterEach(cleanup)

describe('first launch: welcome guide', () => {
  const lang = (value: string) => vi.spyOn(navigator, 'language', 'get').mockReturnValue(value)
  afterEach(() => {
    vi.restoreAllMocks()
    useWelcome.getState().close()
  })

  it('walks through five pages and waits for a notes folder before going past the second', async () => {
    lang('en-US')
    setBackend(new MockBackend({ vault: null }))
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'Welcome to Jot' })).toBeTruthy()
    expect(await screen.findByText('Jot is in your Applications folder')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByRole('heading', { name: 'Choose where your notes live' })).toBeTruthy()
    expect(screen.getByText('Not chosen yet')).toBeTruthy()
    expect((screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('"Create it for me" opens the suggested folder without a dialog and shows a check', async () => {
    lang('en-US')
    const mock = new MockBackend({ vault: null })
    const dialog = vi.spyOn(mock, 'openVault')
    setBackend(mock)
    render(<App />)
    await screen.findByRole('heading', { name: 'Welcome to Jot' })
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.click(screen.getByRole('button', { name: 'Create it for me' }))
    expect(await screen.findByText('Notes are saved in: Documents › Jot')).toBeTruthy()
    expect(useApp.getState().status).toBe('ready')
    expect(useApp.getState().vaultPath).toBe(MOCK_SUGGESTED_VAULT)
    expect(dialog).not.toHaveBeenCalled()
    // The guide stays on top of the notes until the last page
    for (const title of ['Write', 'Find', 'Jot something down fast']) {
      fireEvent.click(screen.getByRole('button', { name: 'Next' }))
      expect(screen.getByRole('heading', { name: title })).toBeTruthy()
    }
    expect(screen.getByText('This shortcut is ready')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Start writing' }))
    expect(useWelcome.getState().open).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('follows a Japanese system language', async () => {
    lang('ja-JP')
    setBackend(new MockBackend({ vault: null }))
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'Jot へようこそ' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '次へ' }))
    fireEvent.click(screen.getByRole('button', { name: 'おすすめの場所に作る' }))
    expect(await screen.findByText('ここに保存します: 書類 › Jot')).toBeTruthy()
    expect(screen.getByText('くわしく見る（開発者向け）')).toBeTruthy()
  })

  it('"Choose a folder…" still opens the folder dialog', async () => {
    lang('en-US')
    const mock = new MockBackend({ vault: null })
    const dialog = vi.spyOn(mock, 'openVault')
    setBackend(mock)
    render(<App />)
    await screen.findByRole('heading', { name: 'Welcome to Jot' })
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.click(screen.getByRole('button', { name: 'Choose a folder…' }))
    await waitFor(() => expect(useApp.getState().status).toBe('ready'))
    expect(dialog).toHaveBeenCalledOnce()
  })

  it('when the notes folder cannot be read, says so and starts at the page that picks one', async () => {
    lang('en-US')
    const mock = new MockBackend()
    const listTree = vi.spyOn(mock, 'listTree').mockRejectedValueOnce(new BackendError('io', '読み込めません'))
    setBackend(mock)
    render(<App />)
    expect(await screen.findByText('保管庫を開けませんでした')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Choose where your notes live' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'もう一度試す' }))
    await waitFor(() => expect(useApp.getState().status).toBe('ready'))
    expect(listTree).toHaveBeenCalledTimes(2)
  })

  it('when the folder cannot be opened, shows a notice and stays on the guide', async () => {
    lang('en-US')
    const mock = new MockBackend({ vault: null })
    vi.spyOn(mock, 'openSuggestedVault').mockRejectedValueOnce(new BackendError('io', '権限がありません'))
    setBackend(mock)
    render(<App />)
    await screen.findByRole('heading', { name: 'Welcome to Jot' })
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.click(screen.getByRole('button', { name: 'Create it for me' }))
    expect(await screen.findByText('フォルダを開けませんでした')).toBeTruthy()
    expect(useApp.getState().status).toBe('no-vault')
  })

  it('does not open by itself when a notes folder is already set up', async () => {
    setBackend(new MockBackend())
    render(<App />)
    await waitFor(() => expect(useApp.getState().status).toBe('ready'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('ページが1つもない', () => {
  it('案内を出し、新規ページを作成できる', async () => {
    setBackend(new MockBackend({ empty: true }))
    render(<App />)
    expect(await screen.findByText('まだページがありません')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '新規ページを作成' }))
    await waitFor(() => expect(useApp.getState().page?.path).toBeTruthy())
    expect(screen.queryByText('まだページがありません')).toBeNull()
  })

  it('最後のページを削除したら、案内に戻る', async () => {
    const mock = new MockBackend({ empty: true })
    setBackend(mock)
    render(<App />)
    await screen.findByText('まだページがありません')
    const meta = await mock.createPage(null, 'ひとつだけ')
    await useApp.getState().refreshTree()
    await useApp.getState().openPage(meta.path)
    await waitFor(() => expect(screen.queryByText('まだページがありません')).toBeNull())
    await useApp.getState().deletePage(meta.path)
    expect(await screen.findByText('まだページがありません')).toBeTruthy()
  })
})
