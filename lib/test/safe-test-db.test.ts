import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkTestDatabase, skipUnlessSafeTestDb, testDatabaseUrl } from './safe-test-db'

const PROD = 'postgres://u:secretpw@ep-x-pooler.us-east-2.aws.neon.tech/db'
const LOCAL = 'postgres://u:p@localhost:5432/test'

test('PLAT-809: prod DATABASE_URL and no TEST_DATABASE_URL skips', () => {
  const reason = skipUnlessSafeTestDb({ DATABASE_URL: PROD })
  assert.match(String(reason), /TEST_DATABASE_URL unset/)
  assert.throws(() => testDatabaseUrl({ DATABASE_URL: PROD }))
})

test('PLAT-809: NODE_ENV=production skips even with a local URL', () => {
  assert.match(String(skipUnlessSafeTestDb({ NODE_ENV: 'production', TEST_DATABASE_URL: LOCAL })), /production/)
})

test('PLAT-809: prod-host TEST_DATABASE_URL skips, message has host only', () => {
  const r = checkTestDatabase({ TEST_DATABASE_URL: PROD })
  assert.equal(r.ok, false)
  const reason = r.ok ? '' : r.reason
  assert.match(reason, /ep-x-pooler\.us-east-2\.aws\.neon\.tech/)
  assert.doesNotMatch(reason, /secretpw|postgres:\/\//)
  assert.equal(checkTestDatabase({ TEST_DATABASE_URL: 'postgres://u:p@db.abc.neon.tech/db' }).ok, false)
})

test('PLAT-809: local URL is allowed', () => {
  assert.equal(skipUnlessSafeTestDb({ TEST_DATABASE_URL: LOCAL, DATABASE_URL: PROD }), false)
  assert.equal(testDatabaseUrl({ TEST_DATABASE_URL: LOCAL }), LOCAL)
})
