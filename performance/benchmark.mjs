import { performance } from 'node:perf_hooks';
import worker from '../_worker.js';
import {strict as assert} from 'node:assert';
const base='https://ekidoko.com/compare/';
const inputs = ['', '?x=1&x=2#hash', '?q=%2F+%3A%3F%23', '?q=東京駅&n=4',
                '?q='+('x%20'.repeat(900))].map(q=>new Request('https://example.org/path'+q));
function run(items,loops) {
  const times=[];
  global.gc?.();
  const t=process.cpuUsage();
  let high=0;
  for(let i=0;i<15;i++) {
    const start=performance.now();
    for(let j=0;j<loops;j++)worker.fetch(items[j%items.length]);
    times.push((performance.now()-start)/loops);
    high=Math.max(high,process.memoryUsage().heapUsed);
  }
  const cpu=process.cpuUsage(t);
  return {median_ms:+times.sort((a,b)=>a-b)[7].toFixed(6),cpu_ms:+((cpu.user+cpu.system)/1000/loops/times.length).toFixed(6),
          sampled_heap:high};
}
for(const input of inputs) {
  const r=worker.fetch(input);
  assert.equal(r.headers.get('location'),base+new URL(input.url).search);
}
console.log(JSON.stringify({normal:run(inputs.slice(0,4),1000),long:run(inputs.slice(4),500)}));
