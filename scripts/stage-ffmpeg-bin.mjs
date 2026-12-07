#!/usr/bin/env node
/**
 * Copy ffmpeg-static's binary into bin/ffmpeg so Next.js file tracing can
 * ship it with the preflight (Run preflight / Approve) serverless function, which measures an uploaded video with ffmpeg.
 */
import { chmodSync, copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const destDir = join(root, 'bin')
const dest = join(destDir, 'ffmpeg')
const req = createRequire(join(root, 'package.json'))

function resolveSource() {
  try {
    const p = req('ffmpeg-static')
    if (p && existsSync(p)) return p
  } catch {
    /* run install below */
  }
  return null
}

let src = resolveSource()
if (!src) {
  const installJs = join(root, 'node_modules', 'ffmpeg-static', 'install.js')
  if (!existsSync(installJs)) {
    console.error('stage-ffmpeg-bin: ffmpeg-static is not installed (npm i ffmpeg-static)')
    process.exit(1)
  }
  const run = spawnSync(process.execPath, [installJs], { cwd: root, stdio: 'inherit' })
  if (run.status !== 0) {
    console.error('stage-ffmpeg-bin: ffmpeg-static install.js failed')
    process.exit(run.status || 1)
  }
  src = resolveSource()
}

if (!src || !existsSync(src)) {
  console.error('stage-ffmpeg-bin: ffmpeg binary missing after install')
  process.exit(1)
}

mkdirSync(destDir, { recursive: true })
copyFileSync(src, dest)
chmodSync(dest, 0o755)
const mb = statSync(dest).size / 1e6
console.log(`stage-ffmpeg-bin: ${dest} (${mb.toFixed(1)} MB)`)
