const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
require('node:fs').mkdirSync('out', {recursive:true});
const base = process.argv[2] || 'http://127.0.0.1:4178/';
async function test(engine, width) {
  const b=await engine.launch();
  try {
    const p=await b.newPage({viewport:{width, height:844},hasTouch:true,isMobile:true});
    const errors=[];
    p.on('pageerror', e => errors.push(e.message));
    p.on('response', r=>{if(r.status()>=400)errors.push(r.url())});
    p.setDefaultTimeout(3500);
    await p.goto(base);
    const el=s=>p.locator(s);
    const pause=()=>p.waitForTimeout(650);
    const search=async q=>el('#query').fill(q);
    const titles=()=>el('.deck:visible .name').allTextContents();
    await p.waitForTimeout(300);
    assert.equal((await titles()).length,28);
    assert.equal(await el('#advice ul').count(),1);
    assert.equal(await el('#advice li:visible').count(),11);
    assert.equal(await el('#advice li strong').nth(1).textContent(),'Take fixing early.');
    assert.equal(await el('#advice button').count(),0);
    await el('#primer-button').click();
    await p.waitForTimeout(250);
    assert.equal((await el('#advice').boundingBox()).height,0);
    await el('.title').first().tap();
    await pause();
    assert.equal(await el('.deck.open').count(),1);
    assert.equal(await el('.deck.open .strip img').count(),5);
    await el('.deck.open .strip button').first().tap();
    await el('#viewer[open]').waitFor();
    await el('#next').tap();
    assert.equal(await el('#card-name').textContent(),'Goblin Bombardment');
    await p.keyboard.press('ArrowLeft');
    assert.equal(await el('#card-name').textContent(),'Blood Artist');
    await p.waitForTimeout(240);
    await p.screenshot({path:'out/'+width+'-modal.png'});
    await el('#dismiss').tap();
    for(const i of [1,2,1]){
      await el('.title').nth(i).tap();
      await pause();
      assert.equal(await el('.deck.open').count(),1);
      const rect=await el('.deck.open').boundingBox();
      assert.ok(rect.y>=67 && rect.y<600,JSON.stringify(rect));
    }
    await search('ninjutsu');
    assert.ok((await titles()).includes('Ninjas'));
    await search('oops nonesuch');
    assert.equal((await titles()).length,0);
    await el('#reset-all').tap();
    assert.equal((await titles()).length,28);
    await search('Yawgmoth’s Will');
    assert.equal((await titles())[0],'Storm');
    await search('arcbound ravager');
    assert.equal((await titles())[0],'Artifact Aggro');
    await search('Skullclamp');
    await el('.deck:visible .title').first().tap();
    await pause();
    await el('.open .support button').first().tap();
    await el('#scan img').evaluate(img=>img.decode());
    await el('#dismiss').tap();
    await el('#clear').tap();
    assert.equal(await el('#filter, #palette').count(),0);
    // Deny access without asking for a real device. The photo path still runs
    // the production worker on a known card in both engines.
    await p.evaluate(() => {
      Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{
        getUserMedia:async()=>{throw new DOMException('Denied','NotAllowedError')}
      }});
    });
    await el('#scan-card').tap();
    await el('#scanner[open]').waitFor();
    assert.match(await el('#scan-status').textContent(),/access is off/);
    const id=await p.evaluate(()=>cards['Blood Artist'].id);
    await el('#card-file').setInputFiles('assets/cards/'+id+'.webp');
    await el('#scanner').waitFor({state:'hidden',timeout:20000});
    assert.equal(await el('#query').inputValue(),'Blood Artist');
    assert.ok((await titles()).includes('Aristocrats'));
    await el('#clear').tap();
    if(engine===chromium) {
      // Feed the preview an angled card through a real MediaStream.
      await p.evaluate(async()=>{
        const img=new Image();
        img.src='assets/cards/'+cards['Goblin Bombardment'].id+'.webp';
        await img.decode();
        const canvas=document.createElement('canvas');
        canvas.width=960; canvas.height=1280;
        const ctx=canvas.getContext('2d');
        ctx.translate(480,640);
        ctx.rotate(.06);
        navigator.mediaDevices.getUserMedia=async()=>{
          window.testStream=canvas.captureStream(10);
          window.paint=setInterval(()=>ctx.drawImage(img,-380,-530,760,1060),90);
          return window.testStream;
        };
      });
      await el('#scan-card').tap();
      await p.waitForFunction(()=>document.querySelector('#query').value==='Goblin Bombardment',null,{timeout:12000});
      assert.equal(await p.evaluate(()=>{
        clearInterval(window.paint);
        return window.testStream.getVideoTracks()[0].readyState;
      }),'ended');
      await el('#clear').tap();
    }
    assert.equal((await titles()).length,28);
    await p.emulateMedia({reducedMotion:'reduce'});
    const stats=await p.evaluate(async()=>{
      const noResults=[];
      for(const name of Object.keys(cards)){
        query.value=name;
        update();
        if(!document.querySelector('.deck:not([hidden])')) noResults.push(name);
      }
      query.value='';
      update();
      const broken=[];
      for(const e of entries) {
        if(opened!==e) expand(e);
        if(document.querySelectorAll('.deck.open').length!==1) throw Error(e.deck.name);
        const imgs=[...e.panel.querySelectorAll('img')];
        for(const img of imgs){img.loading='eager'; try{await img.decode()}catch{broken.push(img.src)}}
      }
      return {noResults, broken, total:Object.keys(cards).length, width:document.body.scrollWidth};
    });
    console.log(engine.name(),width,stats,errors);
    assert.deepEqual(stats,{noResults:[], broken:[], total:500, width});
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
}
(async()=>{for(const [b,w] of [[webkit,375],[chromium,390],[chromium,1366]]){try{await test(b,w)}catch(e){console.log(e);process.exitCode=1}}})();
