import { create } from 'zustand'

/** The welcome guide (shown on first launch, and again from the command palette) */
type WelcomeState = {
  open: boolean
  page: number
  show(page?: number): void
  go(page: number): void
  close(): void
}

export const useWelcome = create<WelcomeState>()((set) => ({
  open: false,
  page: 0,
  show: (page = 0) => set({ open: true, page }),
  go: (page) => set({ page }),
  close: () => set({ open: false, page: 0 }),
}))

export const WELCOME_PAGES = ['welcome', 'place', 'write', 'find', 'capture'] as const
export type WelcomePage = (typeof WELCOME_PAGES)[number]
