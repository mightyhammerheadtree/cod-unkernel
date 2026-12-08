// Build first; CHROMIUM_PATH must name an installed Chromium executable.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
const port = 18137;
const server = spawn(process.execPath, ['serve.mjs', String(port)], { stdio: ['ignore', 'pipe', 'inherit'] });
let browser;
try {
  await new Promise((resolve, reject) => {
    server.stdout.once('data', resolve);
    server.once('error', reject);
    server.once('exit', code => reject(new Error(`Server exited: ${code}`)));
  });
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  context.on('page', p => p.on('pageerror', e => errors.push(e.message)));
  await page.goto(`http://127.0.0.1:${port}/test.html`);
  const popupPromise = context.waitForEvent('page');
  await page.locator('button').click();
  const popup = await popupPromise;
  await popup.waitForSelector('.direct-shell');
  assert.equal(popup.url(), 'about:blank');
  assert.match(await popup.locator('.statusline').innerText(), /mocked/);
  await popup.evaluate(() => {
    const enc = new TextEncoder();
    window.__codDirect.setTestTransport(async (url, init = {}) => {
      const path = new URL(url).pathname;
      const fixtures = {
        '/': ['text/html', '<link rel="stylesheet" href="/style.css"><script src="/app.js"></script><h1>Home</h1><a id="next" href="/next">Next</a><form action="/submit" method="post"><input name="a" value="b"><button>Go</button></form><div id="api"></div><script>fetch("/api").then(r=>r.text()).then(t=>document.querySelector("#api").textContent=t)</script>'],
        '/style.css': ['text/css', 'h1 { color: rgb(1, 2, 3); }'],
        '/app.js': ['text/javascript', 'document.addEventListener("DOMContentLoaded",()=>{document.body.dataset.app="yes"})'],
        '/api': ['text/plain', 'api-ok'],
        '/next': ['text/html', '<h1>Next page</h1>'],
        '/submit': ['text/html', '<h1>Submitted '+new TextDecoder().decode(init.body)+'</h1>'],
      };
      const [type, body] = fixtures[path];
      return { status: 200, statusText: 'OK', headers: [['content-type', type]], body: enc.encode(body), url };
    });
    window.__codDirect.navigate('https://test.local/');
  });
  const frame = popup.frameLocator('iframe.page');
  await frame.locator('#api').waitFor({state:'attached'});
  await popup.waitForFunction(() => document.querySelector('iframe.page') !== null);
  // Assertions retry by waiting in the relevant frame, not arbitrary sleeps.
  const child = popup.frames().find(f => f !== popup.mainFrame());
  await child.waitForFunction(() => document.querySelector('#api')?.textContent === 'api-ok');
  assert.equal(await frame.locator('h1').innerText(), 'Home');
  assert.equal(await frame.locator('body').getAttribute('data-app'), 'yes');
  assert.equal(await frame.locator('h1').evaluate(el => getComputedStyle(el).color), 'rgb(1, 2, 3)');
  await frame.locator('form button').click();
  await child.waitForFunction(() => document.querySelector('h1')?.textContent === 'Submitted a=b');
  await popup.getByRole('button', { name: 'Back', exact: true }).click();
  await child.waitForFunction(() => document.querySelector('h1')?.textContent === 'Home');
  await frame.locator('#next').click();
  await child.waitForFunction(() => document.querySelector('h1')?.textContent === 'Next page');
  assert.equal(await popup.locator('.address input').inputValue(), 'https://test.local/next');
  assert.equal(await popup.locator('iframe.page').getAttribute('sandbox').then(s => s.includes('allow-same-origin')), false);
  assert.deepEqual(errors, []);
  console.log('PASS: direct popup, sandbox, HTML, CSS, classic JS, bridge fetch, POST form, back and link navigation (mocked transport)');
} finally {
  await browser?.close();
  server.kill();
}
