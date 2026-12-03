'use strict'

const path = require('node:path')
const sass = require('sass')

describe('nav-tabs wrapping', () => {
  let css

  beforeAll(() => {
    css = sass.compile(path.join(__dirname, '../_nav.scss'), {
      loadPaths: [path.join(__dirname, '..')]
    }).css
  })

  it('gives wrapped rows their own gap', () => {
    expect(css).toContain('--nav-tabs-row-gap: 0.5rem')
    expect(css).toContain('row-gap: var(--nav-tabs-row-gap)')
    expect(css).toContain('column-gap: 0')
  })

  it('paints the bottom border across the gap between tabs', () => {
    expect(css).toContain('margin-inline-end: var(--nav-gap)')
    expect(css).toContain('width: calc(var(--nav-gap) + 1px)')
    expect(css).toContain('background-color: var(--nav-tabs-border-color)')
    expect(css).toMatch(/\.nav-tabs > \.nav-item:not\(:last-child\) \.nav-link:not\(\.active\)::after/)
  })
})
