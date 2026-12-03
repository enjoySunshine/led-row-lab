import * as filters from '../src/helpers/unfilter.js'

function sheet(raw, prev) {
  if (typeof filters.selectFilter !== 'function') return 'filter missing'
  const row = filters.selectFilter(raw, prev, 1)
  return row.type + ',' + row.sum
}

const ramp = sheet([10, 20, 30, 40], null)
const flat = sheet([10, 10, 10, 10], [10, 10, 10, 10])
const bend = sheet([0, 180, 100, 255], [255, 100, 180, 0])
const deep = sheet([0, 0, 1, 140], [140, 1, 0, 0])
console.log('ramp', ramp)
console.log('flat', flat)
console.log('bend', bend)
console.log('deep', deep)
if ([ramp, flat, bend, deep].some((line) => String(line).includes('filter missing'))) console.log('filter missing')
