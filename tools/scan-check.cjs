// Run against a local server from the project root. Optionally pass a JSON
// file mapping local, web-accessible test image paths to card names or null.
const fs = require('node:fs');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:4178/');
    const examples = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : {};
    const scans = await page.evaluate(async () => {
      window.reader = await import('./reader.js');
      window.worker = await reader.startOCR();
      return [...new Set(decks.flatMap(d => d.cards.split('|').slice(0,5)))]
        .map(name => ['assets/cards/' + cards[name].id + '.webp', name]);
    });
    for (const [group, items] of [['scans', scans], ['tilted', scans], ['photos', Object.entries(examples)]]) {
      if (!items.length) continue;
      const stats = { total:items.length, automatic:0, suggested:0, rejected:0, missed:0, wrong:0 };
      for (const [index,[path, expected]] of items.entries()) {
        const result = await page.evaluate(async ({path, tilt}) => {
          const img = new Image();
          img.src = path;
          await img.decode();
          let input = img;
          if (tilt) {
            input = document.createElement('canvas');
            input.width = 960;
            input.height = 1280;
            const ctx = input.getContext('2d');
            ctx.fillStyle = '#474849';
            ctx.fillRect(0,0,960,1280);
            ctx.translate(480,640);
            ctx.rotate(tilt);
            ctx.filter = 'blur(0.8px) brightness(0.82)';
            ctx.drawImage(img,-350,-488,700,976);
          }
          const hits = await reader.readCard(input, Object.keys(cards), worker);
          return { name:hits[0]?.name ?? null, automatic:!!reader.confident(hits) };
        }, {path, tilt:group==='tilted' ? (index%2 ? -.11 : .14) : 0});
        if (result.name === expected) {
          if (!expected) stats.rejected++;
          else stats[result.automatic ? 'automatic' : 'suggested']++;
        } else {
          console.log(group, path, {expected, ...result});
          stats[result.name ? 'wrong' : 'missed']++;
          if (result.automatic) process.exitCode = 1;
        }
      }
      console.log(group, stats);
    }
  } finally {
    await browser.close();
  }
})();
