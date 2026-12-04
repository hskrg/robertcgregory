/**
 * PLAT-873 (permanent): one Staff type scale. RCG Staff text is sized in rem, never under 0.75rem
 * (12px at 100%), and follows --staff-font-scale, which the shared shell applies as the root font
 * size only while a Staff page is on screen. My public pages keep their own 1.125rem body.
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { STAFF_FONT_SCALE_DEFAULT, STAFF_FONT_SCALE_VAR, STAFF_SHELL_CSS } from '@hskrg/staff-app'

const root = join(import.meta.dirname, '..', '..')

function files(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...files(p))
    else if (/\.tsx?$/.test(name) && !/\.test\./.test(name)) out.push(p)
  }
  return out
}

test('RCG Staff desk components never size text in px or under the 0.75rem floor', () => {
  const hits: string[] = []
  for (const f of [...files(join(root, 'components', 'staff')), ...files(join(root, 'app', 'staff', '(desk)'))]) {
    const rel = f.slice(root.length + 1)
    // The sign-in screen is not a desk page: no Staff shell, so the scale does not apply there.
    if (rel === 'components/staff/rcg-sign-in-screen.tsx') continue
    readFileSync(f, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        for (const m of line.matchAll(/text-\[(\d*\.?\d+)(px|rem|em)\]/g)) {
          if (m[2] !== 'rem' || Number(m[1]) < 0.75) hits.push(`${rel}:${i + 1}: ${m[0]}`)
        }
        for (const m of line.matchAll(/fontSize\s*:\s*(\d+)/g)) hits.push(`${rel}:${i + 1}: ${m[0]} (use a rem string)`)
      })
  }
  assert.deepEqual(hits, [])
})

test('the scale is one variable in staff.css and the shell applies it to Staff pages only', () => {
  const css = readFileSync(join(root, 'app', 'staff', '(desk)', 'staff.css'), 'utf8')
  assert.equal(STAFF_FONT_SCALE_VAR, '--staff-font-scale')
  assert.match(css, /:root\s*\{\s*--staff-font-scale:\s*[\d.]+%;\s*\}/)
  // staff.css stays loaded after a client navigation to a public page, so it must never set a font size on the root itself.
  assert.equal(/(^|\})\s*(:root|html|body)\s*\{[^}]*font-size/m.test(css), false)
  assert.ok(STAFF_SHELL_CSS.includes(`:root:has(.hsk-staff,[data-staff-scale]){font-size:var(--staff-font-scale,${STAFF_FONT_SCALE_DEFAULT})}`))
})

test('the public site body size is unchanged', () => {
  const css = readFileSync(join(root, 'app', 'globals.css'), 'utf8')
  assert.match(css, /body\s*\{[^}]*font-size:\s*1\.125rem;/)
  assert.equal(css.includes('--staff-font-scale'), false)
})
