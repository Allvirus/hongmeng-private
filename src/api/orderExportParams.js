const parseDate = value => {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:[ T].*)?$/.exec(value || '')
  if (!match) return null
  const [, year, month, day] = match.map(Number)
  const date = new Date(year, month - 1, day)
  return year >= 100 && year < 9999 && date.getFullYear() === year &&
    date.getMonth() === month - 1 && date.getDate() === day ? date : null
}

const validateOrderExportDates = model => {
  if (!model.startTime || !model.endTime) return '请选择导出的支付开始日期和结束日期'
  const start = parseDate(model.startTime)
  const end = parseDate(model.endTime)
  if (!start || !end) return '请选择有效的支付日期范围'
  if (start > end) return '开始日期不能晚于结束日期'
  // Match DateTime.AddMonths(2), including month-end clamping.
  const limit = new Date(start.getFullYear(), start.getMonth() + 2, 1)
  const lastDay = new Date(limit.getFullYear(), limit.getMonth() + 1, 0).getDate()
  limit.setDate(Math.min(start.getDate(), lastDay))
  return end >= limit ? '单次最多导出两个月的数据，请缩小支付日期范围' : ''
}

const buildOrderExportParams = (model, onlyMine) => {
  const params = { ...model, OnlyMine: onlyMine }
  delete params.page
  delete params.pageSize
  if (onlyMine) {
    delete params.userId
    delete params.resDepId
  }
  Object.keys(params).forEach(key => {
    if (params[key] === '' || params[key] === null || params[key] === undefined) delete params[key]
  })
  return params
}

module.exports = { validateOrderExportDates, buildOrderExportParams }
