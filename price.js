const FIELD = { normal: 'trend', holo: 'trend', reverse: 'trend-holo' }
const read = (market, field) => market && Number.isFinite(market[field]) && market[field] > 0 ? { value: market[field], unit: market.unit, updated: market.updated } : null
export const priceOf = (record, variant) => {
  const entry = record.variants_detailed?.find((v) => v.type === variant && v.size === 'standard' && !v.stamp?.length && !v.foil)
  return read(entry?.pricing?.cardmarket, FIELD[variant]) ?? read(record.pricing?.cardmarket, FIELD[variant])
}
