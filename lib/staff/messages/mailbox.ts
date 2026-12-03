/**
 * RCG Staff Messages (PLAT-851): the shared SHMS-style mailbox over Rob's own Google Workspace
 * mailbox, set by env (RCG never holds the platform referral-mailbox password):
 *   RCG_MAILBOX_EMAIL, RCG_MAILBOX_APP_PASSWORD (Google app password),
 *   optional RCG_MAILBOX_NAME, RCG_MAILBOX_IMAP_HOST (imap.gmail.com), RCG_MAILBOX_SMTP_HOST (smtp.gmail.com).
 * RCG has no outbound store, so there are no campaign chips here; every send is a person's email.
 * Injected transports keep tests free of IMAP/SMTP.
 */
import { createImapProvider, createSaplingGrammar, type ImapClientLike, type ParsedMailLike, type WorkspaceMailDeps } from '@hskrg/workspace-mail/server'

type Env = Record<string, string | undefined>

export type RcgMailConfig = { email: string; name: string; password: string; imapHost: string; smtpHost: string }

export function rcgMailConfig(env: Env = process.env): RcgMailConfig | null {
  const email = String(env.RCG_MAILBOX_EMAIL || '').trim().toLowerCase()
  const password = String(env.RCG_MAILBOX_APP_PASSWORD || '').replace(/\s/g, '')
  if (!email.includes('@') || !password) return null
  return {
    email,
    password,
    name: String(env.RCG_MAILBOX_NAME || 'Rob Gregory').trim(),
    imapHost: String(env.RCG_MAILBOX_IMAP_HOST || 'imap.gmail.com').trim(),
    smtpHost: String(env.RCG_MAILBOX_SMTP_HOST || 'smtp.gmail.com').trim(),
  }
}

export type RcgMailTransports = {
  connect: (cfg: RcgMailConfig) => Promise<ImapClientLike>
  parse: (source: Uint8Array) => Promise<ParsedMailLike>
  smtpSend: (cfg: RcgMailConfig, input: { raw: string; envelope: { from: string; to: string[] } }) => Promise<void>
}

/** Live transports (imapflow, mailparser, nodemailer), loaded only when a request needs them. */
export const liveTransports: RcgMailTransports = {
  connect: async (cfg) => {
    const { ImapFlow } = await import('imapflow')
    const client = new ImapFlow({
      host: cfg.imapHost,
      port: 993,
      secure: true,
      auth: { user: cfg.email, pass: cfg.password },
      logger: false,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 30_000,
    })
    await client.connect()
    return client as unknown as ImapClientLike
  },
  parse: async (source) => {
    const { simpleParser } = await import('mailparser')
    return (await simpleParser(Buffer.from(source))) as unknown as ParsedMailLike
  },
  smtpSend: async (cfg, input) => {
    const nodemailer = (await import('nodemailer')).default
    await nodemailer
      .createTransport({ host: cfg.smtpHost, port: 465, secure: true, auth: { user: cfg.email, pass: cfg.password }, connectionTimeout: 15_000, greetingTimeout: 15_000, socketTimeout: 30_000 })
      .sendMail({ envelope: input.envelope, raw: input.raw })
  },
}

const isGmail = (host: string) => /(^|\.)(gmail|googlemail)\.com$/i.test(host)

export function rcgMailDeps(env: Env = process.env, t: RcgMailTransports = liveTransports): WorkspaceMailDeps {
  const sapling = env.SAPLING_API_KEY?.trim()
  const grammar = sapling ? createSaplingGrammar({ apiKey: sapling, sessionId: 'rcg-staff-mail' }) : undefined
  const cfg = rcgMailConfig(env)
  if (!cfg) {
    return {
      provider: null,
      setupHint: 'My mailbox is not connected yet. Set RCG_MAILBOX_EMAIL and RCG_MAILBOX_APP_PASSWORD (a Google app password) in the RCG Vercel project, then reload.',
      grammar,
    }
  }
  const signature = String(env.RCG_MAILBOX_SIGNATURE || `${cfg.name}\nrobertcgregory.com`)
  return {
    provider: createImapProvider({
      address: cfg.email,
      displayName: cfg.name,
      gmail: isGmail(cfg.imapHost),
      appendSent: !isGmail(cfg.smtpHost),
      connect: () => t.connect(cfg),
      parse: t.parse,
      smtpSend: ({ raw, envelope }) => t.smtpSend(cfg, { raw, envelope }),
      limits: { window: 60, threadMessages: 40, timeoutMs: 25_000 },
    }),
    mailboxLabel: 'Google Workspace',
    grammar,
    signature: { get: async () => signature.replace(/\\n/g, '\n') },
  }
}
