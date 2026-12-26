// Run locally with Node.js 18+ using node check.mjs.
import assert from 'node:assert/strict';
import {estimate, fiveCases} from './airflow.mjs';

function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-8);
}
// By hand from the square-window example in the DfE workbook.
close(estimate('top', 10, 0.6, 1, 1).coefficient, 0.18718876442140484);
assert.deepEqual(fiveCases().map(x => Math.round(x.volume)), [1537, 1994, 2130, 0, 1744]);
assert.equal(estimate('side', 0, 2.4).volume, 0);
assert.equal(estimate('top', 30, 0).volume, 0);
for (const kind of ['side','top']) {
  let previous = 0;
  for (let degrees = 10; degrees <= 90; degrees++) {
    const base = estimate(kind, degrees);
    assert.ok(base.volume > previous);
    previous = base.volume;
    close(base.volume * 2, estimate(kind, degrees, 2.4).volume);
    close(base.volume * 4, estimate(kind, degrees, 0.6, 1.8, 2.4).volume);
  }
}
for (const invalid of [['tilt',30],['top',5],['top',91],['top',NaN],
   ['side',30,-1],['top',30,0.6,0],['top',30,0.6,1,1,0]]) {
  assert.throws(() => estimate(...invalid), RangeError);
}
for (const r of fiveCases()) {
  console.log(r.kind, r.angle, r.coefficient.toFixed(4),
    r.effectiveArea.toFixed(3), Math.round(r.volume));
}
