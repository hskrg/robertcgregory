/**
 * PLAT-561: the brand is RCG. No user-facing string in this app (Staff desks, errors, desk log
 * lines) says "Rob Referrals". Internal keys stay: the workspace id rob-referrals and the
 * ROB_REFERRALS_* constants never match this text. Comments may still say it.
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import test from 'node:test'

const ROOT = join(__dirname, '..', '..')
const DIRS = ['app', 'components', 'lib']

function sourceFiles(path: string): string[] {
  if (statSync(path).isFile()) return /\.(ts|tsx)$/.test(path) && !/\.test\.tsx?$/.test(path) ? [path] : []
  return readdirSync(path).flatMap((n) => (n === 'node_modules' ? [] : sourceFiles(join(path, n))))
}

function stripComments(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ''))
    .split('\n')
    .map((l) => (/^\s*(\/\/|--)/.test(l) ? '' : l.replace(/(^|\s)\/\/.*$/, '$1')))
    .join('\n')
}

test('PLAT-561: no user-facing string says "Rob Referrals"', () => {
  const hits: string[] = []
  for (const dir of DIRS) {
    for (const file of sourceFiles(join(ROOT, dir))) {
      stripComments(readFileSync(file, 'utf8'))
        .split('\n')
        .forEach((line, i) => {
          if (/Rob Referrals/.test(line)) hits.push(`${relative(ROOT, file)}:${i + 1}: ${line.trim()}`)
        })
    }
  }
  assert.deepEqual(hits, [], `Say "RCG" (or "RCG Staff") instead:\n${hits.join('\n')}`)
})
