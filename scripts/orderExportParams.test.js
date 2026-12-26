const assert = require('assert')
const { validateOrderExportDates, buildOrderExportParams } = require('../src/api/orderExportParams')

for (const [startTime, endTime, valid] of [
  ['2026-08-01', '2026-09-30', true],
  ['2026-08-01 00:00:00', '2026-09-30 23:59:59', true],
  ['2026-08-01', '2026-10-01', false],
  ['2026-07-31', '2026-09-29', true],
  ['2026-07-31', '2026-09-30', false],
  ['2026-12-01', '2027-01-31', true],
  ['2026-08-02', '2026-08-01', false],
  ['', '2026-08-01', false],
  ['2026-02-30', '2026-03-01', false],
]) {
  assert.strictEqual(!validateOrderExportDates({ startTime, endTime }), valid, `${startTime} - ${endTime}`)
}
const model = {
 startTime: '2026-08-01',
endTime: '2026-08-31',
platform: '0',
isInApp: false,
  RoleCode: '00123',
userId: 7,
resDepId: 10,
page: 3,
pageSize: 50,
Account: ''
}
const params = buildOrderExportParams(model, false)
assert.strictEqual(params.platform, '0')
assert.strictEqual(params.isInApp, false)
assert.strictEqual(params.RoleCode, '00123')
assert.strictEqual(params.userId, 7)
assert.strictEqual(params.resDepId, 10)
assert.strictEqual(params.OnlyMine, false)
assert.ok(!('page' in params) && !('pageSize' in params) && !('Account' in params))
const mine = buildOrderExportParams(model, true)
assert.strictEqual(mine.OnlyMine, true)
assert.ok(!('userId' in mine) && !('resDepId' in mine))
assert.strictEqual(model.userId, 7)
console.log('Order export date and filter checks passed')
