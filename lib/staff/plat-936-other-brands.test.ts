/**
 * PLAT-936 on RCG Staff (PLAT-876 re-vendor from platform 7cce987e): the other brands' approved kits.
 *
 * - The RCG kit store supplies otherBrandKits (rcg.other_brand_kits), so the shared Approve checks
 *   brand-kit.other-brand-topics. A read error (view not applied, permission) REFUSES the kit.
 * - The RCG Social preflight context passes those kits as brandOtherBrands lines (otherBrandProfileFromKit),
 *   and a read error is otherBrandsError, which Run preflight and Approve refuse on.
 *
 * New exports are read through the module namespace and asserted, so on the base commit every test
 * here fails by assertion (no load error).
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { approveBrandKit, type BrandKit, type BrandOutputJson } from '@hskrg/brand-kit'
import * as kitData from './data/brand-kits'
import * as ctxMod from './data/preflight-context'
import type { Query, Row } from './data/query'

function kit(workspaceId: string, brandName: string, pillars: string[], extra: Partial<BrandOutputJson> = {}): BrandKit {
  const now = new Date().toISOString()
  return {
    id: `kit_${workspaceId.replace(/-/g, '_')}`,
    workspaceId,
    status: workspaceId === 'rob-referrals' ? 'refining' : 'approved',
    title: brandName,
    inputs: { brandName, pitch: `${brandName} pitch.`, competitors: [], vibePreset: 'Bold & Disruptive' },
    followups: [],
    outputMd: 'x',
    outputJson: {
      positioning: { statement: `${brandName} helps its readers.`, uvp: 'Plain.', are: [], areNot: [] },
      vmv: { vision: '', mission: '', values: [] },
      archetype: { name: '', rationale: '', verbal: '', visual: '' },
      icp: { summary: 'People looking for AI data work', pains: [], desires: [], jobs: [], antiPersona: '' },
      voice: { dos: ['plain'], donts: ['hype'], examples: [] },
      growth: { seo: { pillars: pillars.map((name) => ({ name, intent: '', notes: '' })) }, smm: { archetypeBehavior: '', angles: [] }, ads: { hooks: [], landingNotes: '' } },
      tokens: { toneKeywords: ['direct'] },
      ...extra,
    } as BrandOutputJson,
    yamlTokens: null,
    model: null,
    createdBy: null,
    createdAt: now,
    updatedAt: now,
    approvedAt: workspaceId === 'rob-referrals' ? null : now,
  }
}

const row = (k: BrandKit): Row => ({
  id: k.id,
  workspace_id: k.workspaceId,
  status: k.status,
  title: k.title,
  inputs: k.inputs,
  followups: k.followups,
  output_md: k.outputMd,
  output_json: k.outputJson,
  yaml_tokens: k.yamlTokens,
  model: k.model,
  created_by: k.createdBy,
  created_at: k.createdAt,
  updated_at: k.updatedAt,
  approved_at: k.approvedAt,
})

const PAVILION = kit('pavilion', 'Pavilion', ['Staff home', 'Memberships', 'Programs and events'])
const RCG_CLEAN = () => kit('rob-referrals', 'Robert C. Gregory', ['AI data work referrals', 'Paid project roles'])

/** rcg.brand_kits (one RCG kit) and rcg.other_brand_kits (rows, or a Postgres error code). */
function fakeDb(rcg: BrandKit, others: BrandKit[] | { code: string }) {
  let saved = rcg
  const sql: string[] = []
  const q: Query = async (text: string, params: unknown[] = []) => {
    sql.push(text)
    if (/from rcg\.other_brand_kits/.test(text)) {
      if (!Array.isArray(others)) throw Object.assign(new Error(`relation "rcg.other_brand_kits" does not exist`), { code: others.code })
      return { rows: others.map(row) }
    }
    if (/^\s*update rcg\.brand_kits/.test(text)) {
      const p = params as [string, string, string, string, string, string, string | null, string | null, string | null, string | null, string | null]
      saved = { ...saved, status: p[2], title: p[3], inputs: JSON.parse(p[4]), outputMd: p[6], outputJson: p[7] ? JSON.parse(p[7]) : null, approvedAt: p[10] }
      return { rows: [] }
    }
    if (/from rcg\.brand_kits/.test(text)) return { rows: [row(saved)] }
    if (/insert into rcg\.brand_kit_versions/.test(text)) return { rows: [] }
    throw new Error(`unexpected SQL: ${text.slice(0, 60)}`)
  }
  return { q, sql, saved: () => saved }
}

test('PLAT-936: the RCG kit store supplies otherBrandKits from rcg.other_brand_kits (approved, other workspaces only)', async () => {
  const listOther = (kitData as Record<string, unknown>).listOtherBrandKits
  assert.equal(typeof listOther, 'function', 'listOtherBrandKits exists')
  const db = fakeDb(RCG_CLEAN(), [PAVILION, { ...kit('rob-referrals', 'RCG copy', []), status: 'approved' }])
  const store = kitData.rcgBrandKitStore(db.q) as unknown as { otherBrandKits?: (ws: string) => Promise<BrandKit[]> }
  assert.equal(typeof store.otherBrandKits, 'function', 'the store supplies otherBrandKits')
  const others = await store.otherBrandKits!('rob-referrals')
  assert.deepEqual(others.map((k) => [k.workspaceId, k.status]), [['pavilion', 'approved']], 'never RCG itself')
  await assert.rejects(store.otherBrandKits!('br'), /rob-referrals brand kit only/)
})

test('PLAT-936: a registry read error REFUSES the RCG kit at Approve (fail closed, not approved)', async () => {
  const db = fakeDb(RCG_CLEAN(), { code: '42P01' })
  const out = await approveBrandKit(kitData.rcgBrandKitStore(db.q), { workspaceId: 'rob-referrals', kitId: 'kit_rob_referrals', fetch: false })
  assert.equal(out.ok, false)
  assert.match(out.ok ? '' : out.error, /other brands' kits could not be read/)
  assert.notEqual(db.saved().status, 'approved')
  assert.ok(db.sql.some((s) => /rcg\.other_brand_kits/.test(s)), 'the store was asked')
})

test("PLAT-936: with the registry, a clean RCG kit approves and a kit naming another brand is refused", async () => {
  const clean = fakeDb(RCG_CLEAN(), [PAVILION])
  const ok = await approveBrandKit(kitData.rcgBrandKitStore(clean.q), { workspaceId: 'rob-referrals', kitId: 'kit_rob_referrals', fetch: false })
  assert.ok(ok.ok, ok.ok ? '' : ok.error)
  assert.equal(clean.saved().status, 'approved')
  assert.ok(clean.sql.some((s) => /rcg\.other_brand_kits/.test(s)), 'the registry was read')

  const named = fakeDb(kit('rob-referrals', 'Robert C. Gregory', ['AI data work referrals'], { positioning: { statement: 'Pavilion for referral seekers.', uvp: 'x', are: [], areNot: [] } }), [PAVILION])
  const held = await approveBrandKit(kitData.rcgBrandKitStore(named.q), { workspaceId: 'rob-referrals', kitId: 'kit_rob_referrals', fetch: false })
  assert.equal(held.ok, false)
  assert.match(held.ok ? '' : held.error, /other brand/i)
  assert.notEqual(named.saved().status, 'approved')
})

test('PLAT-936: RCG Social preflight gets the other brands as brandOtherBrands lines; a read error is otherBrandsError', async () => {
  const deps = ctxMod.rcgPreflightDeps as unknown as Record<string, unknown>
  assert.equal(typeof deps.loadOtherKits, 'function', 'rcgPreflightDeps.loadOtherKits exists')
  const original = { ...ctxMod.rcgPreflightDeps }
  const noDb: Query = async () => ({ rows: [] })
  try {
    Object.assign(ctxMod.rcgPreflightDeps, { loadKit: async () => null, loadKeywords: async () => new Map(), openaiKey: () => '' })
    deps.loadOtherKits = async () => [PAVILION]
    const ctx = (await ctxMod.rcgPreflightContext(noDb, ['p1'], { measure: 'full' })) as ctxMod.RcgPreflightContext & { otherBrandsError?: string }
    const others = (ctx.brand as { brandOtherBrands?: Array<{ brand: string; terms: string[]; lines: string[] }> }).brandOtherBrands
    assert.ok(others, 'brandOtherBrands is passed')
    assert.equal(others![0].brand, 'pavilion')
    assert.ok(others![0].terms.includes('Pavilion'))
    assert.ok(others![0].lines.includes('Programs and events'), JSON.stringify(others))
    assert.equal(ctx.otherBrandsError, undefined)
    assert.deepEqual((ctxMod.rcgPreflightOptsFor(ctx, 'p1').brand as { brandOtherBrands?: unknown }).brandOtherBrands, others, 'rcgPreflight receives them')

    deps.loadOtherKits = async () => {
      throw Object.assign(new Error('permission denied for view other_brand_kits'), { code: '42501' })
    }
    const failed = (await ctxMod.rcgPreflightContext(noDb, ['p1'], { measure: 'full' })) as ctxMod.RcgPreflightContext & { otherBrandsError?: string }
    assert.match(String(failed.otherBrandsError), /could not be read.*permission denied.*refused/)
    assert.equal((failed.brand as { brandOtherBrands?: unknown }).brandOtherBrands, undefined)
  } finally {
    Object.assign(ctxMod.rcgPreflightDeps, original)
  }
})
