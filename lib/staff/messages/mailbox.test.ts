import assert from 'node:assert/strict'
import { test } from 'node:test'
import { handleWorkspaceMail, type ImapClientLike, type ImapFetched } from '@hskrg/workspace-mail/server'
import { rcgMailConfig, rcgMailDeps, type RcgMailTransports } from './mailbox'

const ENV = { RCG_MAILBOX_EMAIL: 'Rob@RobertCGregory.com', RCG_MAILBOX_APP_PASSWORD: 'abcd efgh ijkl mnop', RCG_MAILBOX_IMAP_HOST: 'imap.example.com', RCG_MAILBOX_SMTP_HOST: 'smtp.example.com' }
const ME = 'rob@robertcgregory.com'
const THEM = 'founder@startup.io'

type Row = { uid: number; from: string; to: string; subject: string; date: string; text: string; id: string; irt?: string }
const BOXES: Record<string, Row[]> = {
  INBOX: [{ uid: 5, from: THEM, to: ME, subject: 'Contract role?', date: '2026-11-16T14:00:00Z', text: 'Are you open to a contract role?', id: '<q@startup.io>' }],
  Sent: [{ uid: 9, from: ME, to: THEM, subject: 'Re: Contract role?', date: '2026-11-16T16:00:00Z', text: 'Yes, happy to talk.', id: '<a@robertcgregory.com>', irt: '<q@startup.io>' }],
}

function fakeImap(): ImapClientLike {
  let open = ''
  const rows = (range: string | number[]) => (Array.isArray(range) ? BOXES[open]!.filter((r) => range.includes(r.uid)) : BOXES[open]!)
  const fetched = (r: Row, q: Record<string, unknown>): ImapFetched => ({
    uid: r.uid,
    flags: new Set(['\\Seen']),
    envelope: { date: r.date, subject: r.subject, messageId: r.id, inReplyTo: r.irt, from: [{ address: r.from }], to: [{ address: r.to }] },
    source: q.source ? new TextEncoder().encode(JSON.stringify(r)) : undefined,
  })
  return {
    get mailbox() {
      return open ? { exists: BOXES[open]!.length } : false
    },
    list: async () => [{ path: 'INBOX', name: 'INBOX' }, { path: 'Sent', name: 'Sent', specialUse: '\\Sent' }],
    status: async () => ({ messages: 1, unseen: 0 }),
    getMailboxLock: async (p) => ((open = p), { release: () => void (open = '') }),
    fetch: async function* (range, q) {
      for (const r of rows(range)) yield fetched(r, q)
    },
    search: async (q) => BOXES[open]!.filter((r) => JSON.stringify(q).includes(THEM)).map((r) => r.uid),
    messageFlagsAdd: async () => true,
    messageFlagsRemove: async () => true,
    messageMove: async () => true,
    messageCopy: async () => true,
    messageDelete: async () => true,
    mailboxCreate: async (p) => ({ path: p }),
    append: async () => ({ uid: 1 }),
    logout: async () => true,
  }
}

const transports = (sent: string[]): RcgMailTransports => ({
  connect: async () => fakeImap(),
  parse: async (src) => {
    const r = JSON.parse(new TextDecoder().decode(src)) as Row
    return { messageId: r.id, inReplyTo: r.irt, subject: r.subject, date: new Date(r.date), from: { value: [{ address: r.from }] }, to: { value: [{ address: r.to }] }, text: r.text, attachments: [] }
  },
  smtpSend: async (cfg, i) => void sent.push(`${cfg.email} -> ${i.envelope.to.join(',')}`),
})

test('config: email lowercased, app-password spaces removed, Gmail hosts by default; missing = not connected', () => {
  assert.deepEqual(rcgMailConfig({ RCG_MAILBOX_EMAIL: 'Rob@RobertCGregory.com', RCG_MAILBOX_APP_PASSWORD: 'ab cd' }), {
    email: ME,
    password: 'abcd',
    name: 'Rob Gregory',
    imapHost: 'imap.gmail.com',
    smtpHost: 'smtp.gmail.com',
  })
  assert.equal(rcgMailConfig({}), null)
})

test('not connected: status says how to connect, in first person', async () => {
  const r = await handleWorkspaceMail(rcgMailDeps({}), { method: 'GET', query: { op: 'status' } })
  const json = (r as unknown as { json: { connected: boolean; setupHint: string } }).json
  assert.equal(json.connected, false)
  assert.match(json.setupHint, /^My mailbox is not connected/)
  assert.doesNotMatch(json.setupHint, /\bwe\b/i)
})

test('PERMANENT: Messages shows my sent reply in the thread', async () => {
  const deps = rcgMailDeps(ENV, transports([]))
  const list = (await handleWorkspaceMail(deps, { method: 'GET', query: { op: 'list' } })) as unknown as { json: { threads: { id: string }[] } }
  const t = (await handleWorkspaceMail(deps, { method: 'GET', query: { op: 'thread', id: list.json.threads[0]!.id } })) as unknown as { json: { thread: { messages: { direction: string; text: string }[] } } }
  assert.deepEqual(t.json.thread.messages.map((m) => [m.direction, m.text]), [
    ['in', 'Are you open to a contract role?'],
    ['out', 'Yes, happy to talk.'],
  ])
})

test('a reply goes out from my mailbox over SMTP', async () => {
  const sent: string[] = []
  const deps = rcgMailDeps(ENV, transports(sent))
  const list = (await handleWorkspaceMail(deps, { method: 'GET', query: { op: 'list' } })) as unknown as { json: { threads: { id: string }[] } }
  const r = await handleWorkspaceMail(deps, { method: 'POST', body: { op: 'send', mode: 'reply', threadId: list.json.threads[0]!.id, html: 'Tuesday works.' } })
  assert.equal(r.status, 200)
  assert.deepEqual(sent, [`${ME} -> ${THEM}`])
})

// PLAT-871: Messages switches on by env.
import { buildStaffShell } from '@hskrg/staff-app'
import { rcgSettingsChecks } from '@/lib/site/health'
import { rcgShell } from '../desks'
import { RCG_STAFF_MODULES, rcgMailboxSet, rcgStaffBrand, rcgStaffModules } from '../rcg-brand'

const MAIL_ENV = { RCG_MAILBOX_EMAIL: 'rob@example.com', RCG_MAILBOX_APP_PASSWORD: 'abcd efgh ijkl mnop' }

test('PLAT-871: Messages is off with no mailbox env and on when both names are set', () => {
  assert.equal(rcgShell({}).desks.some((d) => d.id === 'messages'), false)
  assert.deepEqual(rcgStaffModules({}), RCG_STAFF_MODULES)
  for (const partial of [{ RCG_MAILBOX_EMAIL: 'rob@example.com' }, { RCG_MAILBOX_APP_PASSWORD: 'x' }, { RCG_MAILBOX_EMAIL: 'not-an-address', RCG_MAILBOX_APP_PASSWORD: 'x' }, { RCG_MAILBOX_EMAIL: 'rob@example.com', RCG_MAILBOX_APP_PASSWORD: '   ' }]) {
    assert.equal(rcgMailboxSet(partial), false)
    // The switch and the mailbox agree: never a desk that is on with no mailbox behind it.
    assert.equal(rcgMailConfig(partial), null)
    assert.equal(rcgShell(partial).desks.some((d) => d.id === 'messages'), false)
  }
  assert.equal(rcgMailboxSet(MAIL_ENV), true)
  assert.ok(rcgMailConfig(MAIL_ENV))
  const on = rcgShell(MAIL_ENV)
  const desk = on.desks.find((d) => d.id === 'messages')
  assert.ok(desk)
  assert.deepEqual(desk!.pages.map((p) => p.href), ['/staff/messages'])
  // Every other desk is unchanged by the switch.
  assert.deepEqual(on.desks.map((d) => d.id).filter((id) => id !== 'messages').sort(), rcgShell({}).desks.map((d) => d.id).sort())
  // The browser builds the same shell from the module list the layout hands it.
  const mods = rcgStaffModules(MAIL_ENV)
  assert.ok(buildStaffShell(rcgStaffBrand(mods), { owner: true, modules: mods }).desks.some((d) => d.id === 'messages'))
})

test('PLAT-871: Health names the missing mailbox setting and never shows a value', () => {
  const row = (env: Record<string, string>) => rcgSettingsChecks(env).find((c) => c.id === 'mailbox')!
  assert.equal(row({}).ok, false)
  assert.match(row({}).detail, /Missing: RCG_MAILBOX_EMAIL and RCG_MAILBOX_APP_PASSWORD \(a Google app password\)\./)
  assert.match(row({ RCG_MAILBOX_EMAIL: 'rob@example.com' }).detail, /Missing: RCG_MAILBOX_APP_PASSWORD/)
  assert.doesNotMatch(row({ RCG_MAILBOX_EMAIL: 'rob@example.com' }).detail, /RCG_MAILBOX_EMAIL and/)
  const ok = row(MAIL_ENV)
  assert.equal(ok.ok, true)
  assert.doesNotMatch(JSON.stringify(rcgSettingsChecks(MAIL_ENV)), /abcd|rob@example\.com/)
})
