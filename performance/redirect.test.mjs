import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../_worker.js';

for (const q of ['', '?', '?x=1&x=2', '?q=新宿駅', '?file=a+b&x=%2B', '?x=%00%0a%0d', '?x=a%2Fb#ignored',
  '?url=https://example.com/path?x=5', '?q=%ZZ&foo=1', '?foo=1#?other', "?a='b'&next=//example.org", '?q='+'%20'.repeat(1500)]) {
  test('redirect query '+q.slice(0,35), () => {
    for (const method of ['GET','HEAD','POST']) {
      const request = new Request('https://example.org/any/path'+q,{method});
      const expected = new URL('https://ekidoko.com/compare/');
      expected.search = new URL(request.url).search;
      const result = worker.fetch(request);
      assert.equal(result.status,301);
      assert.equal(result.headers.get('Cache-Control'),'public, max-age=3600');
      assert.equal(result.headers.get('Location'),expected.toString());
      assert.equal(result.body,null);
    }
  });
}
