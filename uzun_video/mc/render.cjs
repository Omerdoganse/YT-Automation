// Kullanım: node render.cjs  (vite sunucusu 9000'de açık olmalı) → output/project/*.png
const {chromium} = require('playwright'); const fs = require('fs');
(async () => {
  fs.rmSync('output', {recursive: true, force: true});
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1600, height: 900}});
  const hatalar = [];
  p.on('pageerror', e => { if (!/Failed to fetch/.test(e.message)) hatalar.push(e.message); });
  p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource|Connection timeout when updating metadata/.test(m.text())) hatalar.push(m.text()); });
  await p.goto('http://127.0.0.1:9000/', {waitUntil: 'networkidle'});
  await p.waitForTimeout(5000);
  await p.evaluate(() => document.fonts.ready);
  if (hatalar.length) { console.log('HATA', hatalar.join('\n')); process.exit(1); }
  const ok = await p.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'RENDER'); if (x) { x.click(); return true; } return false; });
  if (!ok) { console.log('RENDER düğmesi yok'); process.exit(1); }
  const t0 = Date.now(); let last = -1, same = 0;
  while (Date.now() - t0 < 1500000) {
    await p.waitForTimeout(5000);
    let n = 0; try { n = fs.readdirSync('output/project').filter(f => f.endsWith('.png')).length; } catch (e) {}
    same = n === last ? same + 1 : 0; last = n;
    if (n > 0 && same >= 3) break;
  }
  console.log('kare', last, 'sn', Math.round((Date.now() - t0) / 1000), hatalar.length ? 'HATA ' + hatalar.join(' | ') : '');
  await b.close();
})();
