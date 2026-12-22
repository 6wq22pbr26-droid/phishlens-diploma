import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as ort from '../extension/vendor/ort.wasm.min.mjs';
import {features, band, reason} from '../extension/contract.mjs';
ort.env.wasm.numThreads = 1;
const model = await ort.InferenceSession.create(fs.readFileSync('extension/demo.onnx'), {executionProviders:['wasm']});
const rows = JSON.parse(fs.readFileSync('tests/oracle.json'));
let maxError = 0;
for (const row of rows) {
  const {score} = await model.run({x:new ort.Tensor('float32',Float32Array.from(row.x),[1,3])});
  maxError = Math.max(maxError, Math.abs(score.data[0] - row.score));
  assert.equal(band(score.data[0]),row.band);
}
assert.equal(rows.length,60);
assert.ok(maxError < 0.00001);
assert.deepEqual(features('http://a-b-c-d-e-f.test/'+'x'.repeat(100)),[1,4,1]);
assert.equal(features('chrome://settings'),null);
assert.equal(features('broken'),null);
assert.deepEqual([0,.349999,.35,.749999,.75,1].map(band),['Low','Low','Moderate','Moderate','High','High']);
for(const invalid of [NaN,Infinity,2,-1]) assert.throws(()=>band(invalid));
assert.equal(reason([0,0,0]),'No positive contribution.');
console.log(JSON.stringify({engine:process.version,platform:process.platform,arch:process.arch,matchedBands:rows.length,maxError,contractChecks:'passed'},null,2));
