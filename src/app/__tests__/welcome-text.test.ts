import { describe, expect, it } from 'vitest'
import { friendlyPlace, spokenCaptureKey } from '../welcome-text'

describe('friendlyPlace', () => {
  it('shows the folder and its parent, with Mac folder names in Japanese', () => {
    expect(friendlyPlace('/Users/a/Documents/Jot', 'ja')).toBe('書類 › Jot')
    expect(friendlyPlace('/Users/a/Desktop/notes', 'ja')).toBe('デスクトップ › notes')
    expect(friendlyPlace('/Users/a/Documents/Jot', 'en')).toBe('Documents › Jot')
  })

  it('handles short paths and trailing slashes', () => {
    expect(friendlyPlace('/notes/', 'en')).toBe('notes')
    expect(friendlyPlace('/', 'en')).toBe('/')
  })
})

describe('spokenCaptureKey', () => {
  it('spells out the modifier symbols', () => {
    expect(spokenCaptureKey('ja', false)).toBe('control・option・スペース')
    expect(spokenCaptureKey('en', false)).toBe('Control, Option and Space')
    expect(spokenCaptureKey('en', true)).toBe('Ctrl + Alt + Space')
  })
})
