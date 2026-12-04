/**
 * The desks RCG has for parity with AuraFlux, Business Rocket and Pavilion but no data for
 * (PLAT-871 line 10c): Customers, Website chat and Customer Support (SMS). robertcgregory.com is
 * me personally: it sells nothing, has no checkout or customer login, no chat widget and no
 * phone line. Each desk says so, says what it would show, and lists exactly what it would take.
 * Nothing here is made up, and nothing says "Connecting soon".
 *
 * Discounts is NOT here on purpose: on the other brands it is Stripe promo codes for their
 * checkout. RCG has no checkout, so that desk is listed on PLAT-871 for a decision, not built.
 */
export type MirrorDesk = {
  id: 'customers' | 'chat' | 'sms'
  title: string
  /** What the other brands use this desk for, in one line. */
  elsewhere: string
  /** Why it is empty here. */
  empty: string
  /** What the desk would show once it has something behind it. */
  wouldShow: string[]
  /** What it would take, in the order to do it. */
  needs: string[]
  /** Where the nearest real thing is today. */
  meanwhile: { label: string; href: string; note: string }[]
}

export const RCG_MIRROR_DESKS: Record<MirrorDesk['id'], MirrorDesk> = {
  customers: {
    id: 'customers',
    title: 'Customers',
    elsewhere: 'On the other brands this is the list of customer builds and marketing clients, with a way into each one.',
    empty: 'I have no customers. robertcgregory.com sells nothing: there is no checkout, no plan and no customer login, so there is nobody to list.',
    wouldShow: ['Everyone who bought from me or holds an account with me.', 'What each one bought, when, and its status.', 'A way to open each customer and see their history.'],
    needs: ['Something to sell on robertcgregory.com (a product or service with a price).', 'A checkout for it and a customer record table (a migration).', 'Then the shared Customers screen (@hskrg/customers-staff, not vendored today).'],
    meanwhile: [
      { label: 'Pool', href: '/staff/pool', note: 'The people and companies I may write to about a referral program.' },
      { label: 'Nurture sequences', href: '/staff/nurture-sequences', note: 'The people who opted in to my emails.' },
    ],
  },
  chat: {
    id: 'chat',
    title: 'Website chat',
    elsewhere: 'On the other brands this is the inbox for visitors who open the chat box on the company site.',
    empty: 'There is no chat box on robertcgregory.com, so no visitor can start a chat and there are no chats to answer.',
    wouldShow: ['Open chats from visitors on my site, newest first.', 'Each conversation, with my replies.', 'Who is on the site now and what page they are on.'],
    needs: ['The shared chat box on robertcgregory.com (@hskrg/chat and @hskrg/chat-staff, not vendored today).', 'Five chat tables for RCG: conversations, messages, visitors, presence and settings (a migration).', 'My decision on who answers and when; a chat box nobody answers is worse than none.'],
    meanwhile: [{ label: 'Messages', href: '/staff/messages', note: 'Email to my mailbox, once the mailbox is set.' }],
  },
  sms: {
    id: 'sms',
    title: 'Customer Support',
    elsewhere: 'On the other brands this is the shared text message inbox for leads and customers, on the operator phone lines.',
    empty: 'I have no text message line and no form that collects a phone number, so there are no texts to read or answer.',
    wouldShow: ['Texts from leads and customers, grouped by person.', 'My replies, and which line each text came in on.', 'Opt-outs (STOP), so nobody who left is texted again.'],
    needs: ['A phone number for RCG on the text provider the other brands use (Telnyx), with its registration.', 'A place where people give me their number with consent wording (I have none today).', 'Message tables for RCG (a migration) and the shared inbox screen (@hskrg/sms-staff, not vendored today).'],
    meanwhile: [{ label: 'Messages', href: '/staff/messages', note: 'Email to my mailbox, once the mailbox is set.' }],
  },
}

/** Discounts, for the decision on PLAT-871. Not a page. */
export const RCG_DISCOUNTS_DECISION = {
  elsewhere: 'Stripe promo codes and coupons for that brand\'s checkout.',
  whyNot: 'RCG has no checkout and no Stripe account of its own, so a promo code would discount nothing.',
  wouldTake: ['Something to sell on robertcgregory.com.', 'A Stripe account and checkout for RCG.', 'Then the Discounts desk (a Stripe key on RCG and the promo code routes the other brands have).'],
} as const
