// Official date boundaries: EU 90 days to certificate, GB 3 calendar months.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const scope = {window:{}, Date};
vm.runInNewContext(fs.readFileSync('trip-plan.js','utf8'), scope);
const plan = scope.window.PTTripPlan;
const today = new Date(2026,0,1);
for (const id of ['fr','de']) {
  const country = {id, leadDays:122, timeline:[{d:-92,t:'sample',dateField:'blood'},{d:-2,t:'certificate',minAfterBlood:90},{d:0,t:'departure'}]};
  const state = {titer:true,blood:'2026-01-31',dep:'2026-05-01'};
  assert.equal(plan.iso(plan.earliest(country,state,today)), '2026-05-01');
  const result = plan.project(country,state,today);
  assert.equal(plan.iso(result.steps.find(x=>x.t==='sample').date), '2026-01-31');
  assert.equal(plan.iso(result.steps.find(x=>x.t==='certificate').date), '2026-05-01');
  const later = plan.project(country,{...state,dep:'2026-05-10'},today);
  assert.equal(plan.iso(later.steps.find(x=>x.t==='certificate').date), '2026-05-08');
  assert.equal(result.tooSoon, false);
  assert.equal(plan.project(country,{...state,dep:'2026-04-30'},today).tooSoon, true);
}
assert.equal(plan.iso(plan.earliest({id:'gb',leadDays:122},{titer:true,blood:'2026-01-31'},today)), '2026-04-30');
assert.equal(plan.iso(plan.earliest({id:'cn',leadDays:60},{titer:true,blood:'2025-12-20'},today)), '2026-01-01');
assert.equal(plan.iso(plan.earliest({id:'jp',leadDays:210},{titer:true,blood:'2026-01-01'},today)), '2026-06-30');
const {airlines} = JSON.parse(fs.readFileSync('data.json','utf8'));
const asiana = airlines.find(airline=>airline.id==='oz');
const koreanAir = airlines.find(airline=>airline.id==='ke');
assert.equal(plan.airlineAvailable(asiana,'2026-12-16'), true);
for (const departure of ['2026-12-17','2027-01-01','','2026-12-32']) {
  assert.equal(plan.airlineAvailable(asiana,departure), false);
  assert.equal(plan.airlineAvailable(koreanAir,departure), true);
}
console.log('PASS: EU certificate/90-day boundary, month-end, later departure, GB months, China no invented wait, Japan unchanged.');
