/**
 * Rob 12/6: a new RCG upload fails closed on "not measured" (video.af-resolution, video.af-av-sync).
 * RCG renders nothing, so the file is the only source. Vercel ships ffmpeg but no ffprobe, so the shared
 * measureVideoFile (@hskrg/social/server) reads size and each stream's length with ffmpeg alone, and the
 * build ships that binary with the staff API (same as Pavilion's Generate video).
 *
 * These tests run the REAL measurement (real ffmpeg, ffprobe pointed at nothing), not a mocked fact.
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, describe, test } from 'node:test'
import type { RobSocialPostRow } from '@hskrg/rcg'
import type { SocialPreflightPost } from '@hskrg/social'
import { measureVideoFile } from '@hskrg/social/server'
import { rcgPreflight } from './preflight'
import { measuredRcgOpts } from './preflight-testing'

const root = join(__dirname, '..', '..', '..')
const NOW = new Date('2026-12-09T12:00:00.000Z')
const NEW_UPLOAD_CREATED_AT = '2026-12-08T15:00:00.000Z'

/** The binary the build ships: bin/ffmpeg (staged), else the ffmpeg-static package. */
function shippedFfmpeg(): string {
  const staged = join(root, 'bin', 'ffmpeg')
  if (existsSync(staged)) return staged
  return createRequire(join(root, 'package.json'))('ffmpeg-static') as string
}

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_new',
    network: 'youtube',
    format: 'short',
    caption: 'How referrals work\nA short on referrals. #Shorts #Referrals #AI',
    title: 'How referrals work',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: ['https://platform.hskrg.com/api/rob-media/v.mp4'],
    coverUrl: '',
    scheduledAt: '2026-12-10T15:00:00.000Z',
    createdAt: NEW_UPLOAD_CREATED_AT,
    status: 'held',
    ...over,
  }) as RobSocialPostRow

describe('RCG measures an uploaded video with ffmpeg alone', () => {
  const saved = { ffprobe: process.env.FFPROBE_PATH, ffmpeg: process.env.SOCIAL_FFMPEG_PATH }
  let dir = ''
  const files: Record<'synced' | 'drifted', string> = { synced: '', drifted: '' }

  before(() => {
    const ffmpeg = shippedFfmpeg()
    dir = mkdtempSync(join(tmpdir(), 'rcg-up-'))
    const make = (name: 'synced' | 'drifted', videoSec: number, audioSec: number) => {
      files[name] = join(dir, `${name}.mp4`)
      const r = spawnSync(ffmpeg, ['-v', 'error', '-y', '-f', 'lavfi', '-i', `testsrc=d=${videoSec}:s=1080x1920:r=24`, '-f', 'lavfi', '-i', `sine=d=${audioSec}`, '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', files[name]])
      assert.equal(r.status, 0, String(r.stderr))
    }
    make('synced', 6, 6)
    make('drifted', 10, 5)
    process.env.FFPROBE_PATH = join(dir, 'there-is-no-ffprobe-on-vercel')
    process.env.SOCIAL_FFMPEG_PATH = ffmpeg
  })
  after(() => {
    for (const [k, v] of [['FFPROBE_PATH', saved.ffprobe], ['SOCIAL_FFMPEG_PATH', saved.ffmpeg]] as const) {
      if (v === undefined) delete process.env[k]
      else process.env[k] = v
    }
    rmSync(dir, { recursive: true, force: true })
  })

  const preflightWith = (file: string) => {
    const p = row()
    const opts = measuredRcgOpts(p)
    return rcgPreflight(p, [], {
      ...opts,
      now: () => NOW,
      // The real measurement of a real file (the production gatherer does this for the attached URL).
      gatherFacts: async (post: SocialPreflightPost) => ({ ...(await opts.gatherFacts(post)), videoFile: await measureVideoFile(file) }),
    })
  }
  const outcome = (rec: Awaited<ReturnType<typeof rcgPreflight>>, id: string) => ({
    held: rec.review.find((r) => r.checkId === id),
    passed: rec.requiredPassed?.includes(id) === true,
  })

  test('the file is measured: size and both stream lengths, no ffprobe', async () => {
    const f = await measureVideoFile(files.synced)
    assert.ok(f)
    assert.equal(f.tool, 'ffmpeg')
    assert.deepEqual([f.width, f.height], [1080, 1920])
    assert.ok(f.videoStreamSec !== null && Math.abs(f.videoStreamSec - 6) < 0.25, String(f.videoStreamSec))
    assert.ok(f.audioStreamSec !== null && Math.abs(f.audioStreamSec - 6) < 0.25, String(f.audioStreamSec))
  })

  test('a new in-spec upload passes video.af-resolution and video.af-av-sync (measured, not "not measured")', async () => {
    const rec = await preflightWith(files.synced)
    for (const id of ['video.af-resolution', 'video.af-av-sync']) {
      const o = outcome(rec, id)
      assert.equal(o.held, undefined, `${id} should not hold: ${JSON.stringify(o.held)}`)
      assert.equal(o.passed, true, id)
    }
  })

  test('a new upload whose audio ends 5 s before its video holds on av-sync with the measured gap (a real fail, not not-measured)', async () => {
    const rec = await preflightWith(files.drifted)
    const o = outcome(rec, 'video.af-av-sync')
    assert.ok(o.held, 'av-sync must hold')
    assert.doesNotMatch(JSON.stringify(o.held), /not measur/i)
    assert.equal(outcome(rec, 'video.af-resolution').passed, true)
  })

  test('a file that cannot be read stays "not measured" and holds (fail closed, never a silent pass)', async () => {
    const p = row()
    const opts = measuredRcgOpts(p)
    const rec = await rcgPreflight(p, [], { ...opts, now: () => NOW, gatherFacts: async (post: SocialPreflightPost) => ({ ...(await opts.gatherFacts(post)), videoFile: await measureVideoFile(join(dir, 'missing.mp4')) }) })
    for (const id of ['video.af-resolution', 'video.af-av-sync']) assert.ok(rec.review.some((r) => r.checkId === id), `${id} holds`)
  })
})

describe('the build ships the binary that measurement needs', () => {
  const read = (f: string) => readFileSync(join(root, f), 'utf8')
  test('ffmpeg-static is a dependency, staged into bin/ffmpeg at build and traced into /api/staff', () => {
    const pkg = JSON.parse(read('package.json'))
    assert.ok(pkg.dependencies['ffmpeg-static'], 'ffmpeg-static dependency')
    assert.match(pkg.scripts.build, /stage-ffmpeg-bin\.mjs.*next build/)
    assert.ok(existsSync(join(root, 'scripts', 'stage-ffmpeg-bin.mjs')))
    const cfg = read('next.config.ts')
    assert.match(cfg, /"ffmpeg-static"/)
    assert.match(cfg, /"\/api\/staff\/\*\*": \["\.\/bin\/ffmpeg"\]/)
    assert.match(read('.gitignore'), /^bin\/ffmpeg$/m)
  })
  test('the Run preflight / Approve route has the long function limit the measurement budget needs', () => {
    assert.match(read('app/api/staff/social/route.ts'), /export const maxDuration = 300/)
  })
})
