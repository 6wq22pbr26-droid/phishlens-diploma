import * as ort from './vendor/ort.wasm.min.mjs';
import {features, band, reason} from './contract.mjs';
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = chrome.runtime.getURL('vendor/');
let generation = 0;
let session;
const output = document.querySelector('#result');
const active = async () => (await chrome.tabs.query({active:true,currentWindow:true}))[0];
async function scan() {
  const ticket = ++generation;
  output.textContent = 'Checking address…';
  try {
    const tab = await active();
    const vector = features(tab?.url);
    let message = 'Unsupported page. Open an HTTP or HTTPS page.';
    if (vector) {
      session ??= ort.InferenceSession.create(chrome.runtime.getURL('demo.onnx'), {executionProviders:['wasm']});
      const model = await session;
      const {score} = await model.run({x:new ort.Tensor('float32', Float32Array.from(vector), [1,3])});
      const level = band(score.data[0]);
      const action = level === 'Low' ? 'Check the address before signing in.' : 'Open the intended site from a trusted bookmark.';
      message = [level + ' risk.', reason(vector), action].join(' ');
    }
    const current = await active();
    if (ticket === generation && current?.id === tab?.id && current?.url === tab?.url) output.textContent = message;
  } catch {
    if (ticket === generation) { session = undefined; output.textContent = 'Check unavailable. Try again.'; }
  }
}
chrome.tabs.onActivated.addListener(scan);
chrome.tabs.onUpdated.addListener((_id, change) => { if (change.url || change.status === 'loading') scan(); });
document.querySelector('#retry').onclick = scan;
scan();
