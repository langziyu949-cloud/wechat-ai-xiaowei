import { describe, expect, it } from 'vitest'
import { getDemoResponse } from './data'

describe('getDemoResponse', () => {
  it('returns the matching demo response', () => {
    const result = getDemoResponse('message')
    expect(result.title).toBe('消息已为你整理好')
  })

  it('marks personal tool generation as a testing capability', () => {
    const result = getDemoResponse('tool')
    expect(result.label).toContain('内测能力')
  })

  it('falls back to the trip example for an unknown id', () => {
    const result = getDemoResponse('unknown')
    expect(result.title).toContain('杭州一日行程')
  })
})
