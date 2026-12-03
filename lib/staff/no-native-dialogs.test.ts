/**
 * PLAT-851 follow-up (permanent): RCG Staff and public site UI never use
 * window.confirm / prompt / alert. They block the tab (Claude's browser automation froze on them).
 * Use an in-page dialog (the shared desk packages ship in-page-dialog.ts) instead.
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const root = join(import.meta.dirname, '..', '..')
const NATIVE = /(?<![A-Za-z0-9_.])window\.(?:confirm|prompt|alert)\(|(?<![A-Za-z0-9_.])(?:alert|prompt)\(/

function files(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...files(p))
    else if (/\.tsx?$/.test(name) && !/\.test\./.test(name)) out.push(p)
  }
  return out
}

test('no native browser dialogs in app/ or components/', () => {
  const hits: string[] = []
  for (const dir of ['app', 'components']) {
    for (const f of files(join(root, dir))) {
      readFileSync(f, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (NATIVE.test(line) && !/^\s*(\*|\/\/)/.test(line)) hits.push(`${f.slice(root.length + 1)}:${i + 1}: ${line.trim()}`)
        })
    }
  }
  assert.deepEqual(hits, [])
})

test('vendored Staff desk packages carry the in-page dialog, not native ones', () => {
  for (const pkg of ['social-staff', 'outbound-staff', 'blog-staff', 'brand-kit', 'workspace-mail']) {
    const dist = join(root, 'vendor', '@hskrg', pkg, 'dist')
    const js = readdirSync(dist).filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(dist, f), 'utf8')).join('\n')
    assert.equal(/window\.(confirm|prompt)\(/.test(js), false, pkg)
  }
})
