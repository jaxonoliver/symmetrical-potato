// Phone-size end-to-end checks. Usage: node tools/e2e.cjs http://localhost:8123/index.html
const { chromium, devices } = require('playwright');
const url = process.argv[2] || 'http://localhost:8123/index.html';
const results = [];
const ok = (n, c, x) => { results.push([c ? 'PASS' : 'FAIL', n, x || '']); };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(url); await p.waitForSelector('h1');
  // Path 1
  await p.fill('#q', 'Key Lento');
  await p.waitForSelector('#view h1:text("Search")'); await p.waitForSelector('#view a.card');
  const first = await p.$$eval('#view a.card', (as) => as.filter((a) => a.textContent.includes('Mission')).map((a) => a.querySelector('.t').textContent));
  ok('P1 search by landmark returns missions', first.length > 0, first.slice(0, 3).join(' | '));
  const link = await p.$('#view a.card:has(.tag:text("Mission"))');
  const name = await (await link.$('.t')).textContent();
  await link.click(); await p.waitForSelector('.steps');
  const where = await p.textContent('.box h3:text("Where to go") >> xpath=..');
  const start = await p.textContent('.box.how');
  ok('P1 Where to go and How to start present', where.length > 20 && /How to start/.test(start), name);
  const idx = await p.$$eval('h2,.box h3', (hs) => hs.map((h) => h.textContent));
  ok('P1 order: Where to go, How to start before Before you go', idx.indexOf('Where to go') < idx.indexOf('How to start') && idx.indexOf('How to start') < idx.indexOf('Before you go'), idx.join(' > '));
  const hash = await p.evaluate(() => location.hash);
  await p.check('.steps li:first-child input[type=checkbox]');
  const stored = await p.evaluate(() => localStorage.getItem('leonida-files/v1'));
  ok('P1 step saved to localStorage', /"steps":\{"sm-/.test(stored));
  await p.close();
  const p2 = await ctx.newPage(); await p2.goto(url + hash); await p2.waitForSelector('.steps');
  ok('P1 checkbox still checked after reopening', await p2.isChecked('.steps li:first-child input[type=checkbox]'));
  const tap = await p2.$$eval('.steps .chk', (els) => Math.min(...els.map((e) => e.getBoundingClientRect().height)));
  ok('P1 tap target >= 44px', tap >= 44, tap + 'px');
  const ow = await p2.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  ok('No horizontal scroll on guide', ow);
  await p2.screenshot({ path: process.env.SHOT_DIR ? process.env.SHOT_DIR + '/guide.png' : '/tmp/guide.png' });
  // Spoiler default
  const hidden = await p2.$$eval('.sp', (els) => els.every((e) => getComputedStyle(e.querySelector('.spt')).display === 'none'));
  ok('Spoilers hidden by default', hidden);
  // Path 2
  await p2.goto(url + '#/tricks'); await p2.waitForSelector('#tq');
  await p2.fill('#tq', 'first person phone'); await p2.waitForTimeout(500);
  const tc = await p2.$$eval('#view a.card .t', (e) => e.map((x) => x.textContent));
  ok('P2 filter finds glitch', tc.some((x) => /phone/i.test(x)), tc.join(' | '));
  await p2.click('#view a.card:has-text("via the phone")'); await p2.waitForSelector('h1');
  await p2.selectOption('select#fv', '01.003.000').catch(() => {});
  let page = await p2.textContent('main');
  ok('P2 shows Xbox status', /Xbox not stated|Xbox confirmed/.test(page));
  ok('P2 shows patched / version status', /Patched/.test(page) && /01\.003\.000/.test(page));
  const yt = await p2.$$eval('main a[href*="youtube.com"]', (a) => a.map((x) => x.href));
  ok('P2 source demonstration link', yt.some((h) => h.includes('CJi2DWXxsoQ')), yt.join(' '));
  await p2.click('button[data-bm]'); await p2.goto(url + '#/files'); await p2.waitForSelector('h1');
  const files = await p2.textContent('main');
  ok('P2 bookmark found in My Files', /First-person camera via the phone/.test(files));
  await p2.screenshot({ path: process.env.SHOT_DIR ? process.env.SHOT_DIR + '/files.png' : '/tmp/files.png' });
  ok('No console errors', errs.length === 0, errs.join(' | '));
  // Chapter logic
  await p2.evaluate(() => localStorage.clear());
  await p2.goto(url + '#/'); await p2.waitForSelector('.chs');
  const tabs = await p2.$$eval('#tabs a', (a) => a.map((x) => x.textContent).join(','));
  ok('Tabs are Play,Missions,Tricks,Wiki,Mine', tabs === 'Play,Missions,Tricks,Wiki,Mine', tabs);
  await p2.click('[data-ch="2"]'); await p2.waitForSelector('.chs .btn[aria-pressed=true]');
  await p2.goto(url + '#/missions?f=gone'); await p2.waitForSelector('h2[id]');
  let gone = await p2.textContent('main');
  ok('Ch2: Shirley missions show Gone per source', /Gone per source/.test(gone) && /Rum/.test(gone));
  await p2.goto(url + '#/missions'); await p2.waitForSelector('h2[id]');
  const hs = await p2.$$eval('h2[id]', (h) => h.map((x) => x.id).join(','));
  ok('Missions grouped Ch1..Ch4 then Any', hs === 'grp-1,grp-2,grp-3,grp-4,grp-Any', hs);
  const later = await p2.textContent('main'); ok('Ch2: Chapter 3 missions say "Opens in Chapter 3"', /Opens in Chapter 3/.test(later));
  await p2.goto(url + '#/'); await p2.waitForSelector('.chs');
  await p2.click('[data-ch="4"]'); await p2.waitForTimeout(200);
  const home = await p2.textContent('main'); ok('Home lists Time-limited items under Needs a look', /Needs a look now/.test(home) && /Time-limited/.test(home));
  await p2.click('[data-ch="1"]'); await p2.goto(url + '#/missions?f=gone'); await p2.waitForSelector('h1');
  ok('Ch1: nothing is Gone yet', !/Gone per source/.test(await p2.textContent('main')));
  await p2.goto(url + '#/m/sm-shirley-rum'); await p2.waitForSelector('[data-seen]');
  await p2.click('[data-seen]'); ok('Seen button records it', /Seen today/.test(await p2.textContent('main')));
  await p2.click('[data-act=back]'); 
  // spot-check every route renders
  for (const r of ['#/', '#/missions', '#/missions?view=board', '#/tricks', '#/cheats', '#/trailers', '#/theories', '#/places', '#/chars', '#/vehicles', '#/activities', '#/collect', '#/music', '#/more', '#/wiki', '#/coverage', '#/p/pl-key-lento', '#/c/ch-kirk', '#/t/gl-xbox-quick-resume', '#/search?q=skunk']) {
    await p2.goto(url + r); await p2.waitForSelector('h1'); const t = await p2.textContent('h1');
    ok('route ' + r, !/Not found|Something broke/.test(t), t);
  }
  console.log(results.map((r) => r.join('  ')).join('\n'));
  await b.close();
  process.exit(results.some((r) => r[0] === 'FAIL') ? 1 : 0);
})();
