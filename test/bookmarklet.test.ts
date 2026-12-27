import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Exercise the actual serialized bookmark, including its URL encoding.
function fixture() {
  const html = readFileSync('index.html', 'utf8');
  const start = html.indexOf('function launchPatchMark()');
  const end = html.indexOf('bookmark.addEventListener', start);
  assert.ok(start > 0 && end > start);
  const link = { href: '' };
  runInNewContext(html.slice(start, end), { document: { querySelector: () => link } });
  assert.match(link.href, /^javascript:/);
  const code = decodeURIComponent(link.href.slice('javascript:'.length));
  let opens = 0;
  const tools: unknown[] = [];
  const scripts: { onload(): void; onerror(): void; src: string }[] = [];
  const alerts: string[] = [];
  const context = {
    location: { protocol: 'http:' }, window: {}, customElements: { get: () => undefined },
    alert: (message: string) => alerts.push(message),
    document: {
      querySelector: () => tools[0],
      createElement: (tag: string) => tag === 'script' ? { remove() {} } :
        { open() { opens++; }, setAttribute() {} },
      head: { append: (script: typeof scripts[number]) => scripts.push(script) },
      body: { append: (tool: unknown) => tools.push(tool) },
    },
  };
  return { run: () => runInNewContext(code, context), tools, scripts, alerts, context, opens: () => opens };
}

test('bookmark coalesces loads and reopens the same picker', () => {
  const f = fixture();
  f.run();
  f.run();
  assert.equal(f.scripts.length, 1);
  assert.match(f.scripts[0].src, /@[a-f0-9]{40}\/dist\/patch-mark\.js$/);
  f.scripts[0].onload();
  f.run();
  assert.equal(f.tools.length, 1);
  assert.equal(f.opens(), 2);
  assert.equal(f.scripts.length, 1);
});

test('bookmark allows retry after failure and respects an existing installation', () => {
  const f = fixture();
  f.run();
  f.scripts[0].onerror();
  assert.equal(f.alerts.length, 1);
  f.run();
  assert.equal(f.scripts.length, 2);
  let opened = false;
  f.tools.push(Object.freeze({ open() { opened = true; } }));
  f.scripts[1].onload();
  assert.ok(opened);
  assert.equal(f.tools.length, 1);
});

test('bookmark avoids non-web contexts', () => {
  const f = fixture();
  f.context.location.protocol = 'file:';
  f.run();
  assert.equal(f.alerts.length, 1);
  assert.equal(f.scripts.length, 0);
});
