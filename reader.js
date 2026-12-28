// Find a horizontal run of letters near the top of an upright card.
// The recognition step uses only the title, independent of the artwork.
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const key = text => text.toLowerCase().replace(/[^a-z0-9]/g,'');
const median = values => values.sort((a,b)=>a-b)[Math.floor(values.length/2)];

function canvas(w,h) {
  const image = document.createElement('canvas');
  image.width = Math.round(w);
  image.height = Math.round(h);
  return image.getContext('2d',{willReadFrequently:true});
}

// Produce both dark-on-light and light-on-dark stroke masks. The integral
// image makes the local background estimate independent of the window size.
function strokes(gray,w,h,threshold) {
  const stride = w+1;
  const sums = new Int32Array(stride*(h+1));
  for (let y=0;y<h;y++) {
    let row = 0;
    for (let x=0;x<w;x++) {
      row += gray[y*w+x];
      sums[(y+1)*stride+x+1] = sums[y*stride+x+1]+row;
    }
  }
  const r = Math.max(4,Math.round(w*.009));
  const mask = new Int8Array(gray.length);
  for (let y=r;y<h-r;y++) {
    const top=(y-r)*stride, bottom=(y+r)*stride;
    for (let x=r;x<w-r;x++) {
      const mean = (sums[bottom+x+r] - sums[bottom+x-r] - sums[top+x+r] + sums[top+x-r])/(4*r*r);
      const delta = gray[y*w+x]-mean;
      mask[y*w+x] = delta < -threshold ? -1 : delta > threshold ? 1 : 0;
    }
  }
  return mask;
}

function components(mask,w) {
  const boxes=[];
  const stack=new Int32Array(mask.length);
  const directions=[-1,1,-w,w];
  for (let i=0;i<mask.length;i++) {
    const ink=mask[i];
    if (!ink) continue;
    let count=0, size=1, x1=w,x2=0,y1=mask.length,y2=0;
    stack[0]=i;
    mask[i]=0;
    while (size) {
      const j=stack[--size];
      count++;
      const x=j%w, y=(j/w)|0;
      x1=Math.min(x1,x); x2=Math.max(x2,x);
      y1=Math.min(y1,y); y2=Math.max(y2,y);
      for (const d of directions) {
        const next=j+d;
        if (mask[next]===ink) {
          stack[size++]=next;
          mask[next]=0;
        }
      }
    }
    const width=x2-x1+1,h=y2-y1+1;
    if (h < w*.009 || h>w*.053 || width<h*.08 || width>h*2.2 || count<width*h*.12) continue;
    boxes.push({x1,x2,y1,y2,h,ink,x:(x1+x2)/2,y:(y1+y2)/2});
  }
  return boxes;
}

// Group adjacent components, then estimate the baseline using the median
// slope of separated letter pairs. Descenders shouldn't tilt the whole crop.
function lines(boxes,w,h,gapLimit) {
  const rows=[];
  for(const box of boxes.sort((a,b)=>a.x1-b.x1)) {
    let best, cost=Infinity;
    for(let i=rows.length-1;i>=Math.max(0,rows.length-100);i--) {
      const row=rows[i], last=row.at(-1);
      const gap=box.x1-last.x2, dy=Math.abs(box.y-last.y);
      if (last.ink!==box.ink || gap< -box.h*.35 || gap>Math.max(box.h,last.h)*gapLimit ||
        dy>Math.max(last.h,box.h)*.62 || box.h<last.h*.45 || last.h<box.h*.45) continue;
      const distance=Math.abs(gap)+dy*2;
      if(distance<cost){best=row; cost=distance;}
    }
    if(best) best.push(box);
    else rows.push([box]);
  }
  const result=[];
  for (const row of rows) {
    const first=row[0], last=row.at(-1), width=last.x2-first.x1;
    if(row.length<3 || first.x1>w*.48 || first.y<h*.035 || width<w*.043) continue;
    const height=median(row.map(b=>b.h));
    const slopes=[];
    for(const a of row) for(const b of row) {
      if(b.x-a.x>width*.33) slopes.push((b.y2-a.y2)/(b.x-a.x));
    }
    const slope=clamp(median(slopes) || 0,-.38,.38);
    const center=median(row.map(b=>b.y-slope*(b.x-first.x1)));
    const error=median(row.map(b=>Math.abs(b.y-center-slope*(b.x-first.x1))))/height;
    if (width/height/row.length<.4 || error>.35) continue;
    const score=Math.min(14,row.length)*height/(1+error*6) * (first.ink===-1?1.12:1);
    result.push({x:first.x1,y:center,slope,width,height,ink:first.ink,score});
  }
  return result.sort((a,b)=>b.score-a.score);
}

function prepare(image) {
  const iw=image.videoWidth || image.width, ih=image.videoHeight || image.height;
  const scale=Math.min(1040/iw,1500/ih,2);
  const w=Math.round(iw*scale), h=Math.round(ih*scale*.38);
  const ctx=canvas(w,h);
  ctx.drawImage(image,0,0,w,ih*scale);
  const data=ctx.getImageData(0,0,w,h).data;
  const gray=new Uint8Array(w*h);
  for(let i=0;i<gray.length;i++) gray[i]=(data[4*i]+2*data[4*i+1]+data[4*i+2])>>2;
  return {source:ctx.canvas,gray};
}

function cropTitle(source,line,wide=false) {
  const {x,y,slope,width,height,ink}=line;
  const scale=25/height;
  const extraLeft=wide?Math.min(260,x*scale):0;
  const ctx=canvas(Math.min(2000,width*scale+36+(wide?extraLeft+300:0)),68);
  ctx.fillStyle=ink<0?'white':'black';
  ctx.fillRect(0,0,ctx.canvas.width,68);
  ctx.setTransform(scale,-slope*scale,0,scale,18+extraLeft-scale*x,34-scale*(y-x*slope));
  ctx.drawImage(source,0,0);
  const pixels=ctx.getImageData(0,0,ctx.canvas.width,68);
  const data=pixels.data;
  for(let i=0;i<data.length;i+=4) {
    const gray=(data[i]+data[i+1]*2+data[i+2])/4;
    data[i]=data[i+1]=data[i+2]=ink<0?gray:(255-gray)*1.85;
  }
  ctx.putImageData(pixels,0,0);
  return ctx.canvas;
}

export async function startOCR(onError) {
  const root=new URL('./assets/ocr/',import.meta.url).href;
  const {default: Tesseract}=await import('./assets/ocr/tesseract.esm.min.js');
  // Probe for WebAssembly SIMD with an i8x16.splat instruction. Download
  // only one of the two bundled Tesseract cores, including on older phones.
  const simd=WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]));
  const worker=await Tesseract.createWorker('eng',1,{
    workerPath:root+'worker.min.js', workerBlobURL:false,
    corePath:root+'tesseract-core-'+(simd?'simd-':'')+'lstm.wasm.js',
    langPath:root, errorHandler:onError
  });
  await worker.setParameters({tessedit_pageseg_mode:'7',user_defined_dpi:'200'});
  return worker;
}

function distance(a,b) {
  const row=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++) {
    let old=row[0]++;
    for(let j=1;j<=b.length;j++) {
      const prior=row[j];
      row[j]=Math.min(old+(a[i-1]===b[j-1]?0:1),prior+1,row[j-1]+1);
      old=prior;
    }
  }
  return row[b.length];
}

function match(text,names) {
  const word=key(text);
  if(word.length<3 || word.length>48) return [];
  const found=[];
  for(const name of names) {
    for(const part of name.split(' // ')) {
      const target=key(part);
      // Wide crops can include a frame edge or a mana symbol.
      const embedded=target.length>=6 && word.includes(target) && word.length<=target.length+5;
      const fragment=word.length>=8 && target.includes(word) && word.length>target.length*.5;
      if(!embedded && !fragment && Math.abs(target.length-word.length)>word.length*.32) continue;
      const score=target===word ? 1 : embedded ? .94 : fragment ? .79 :
        1-distance(word,target)/Math.max(word.length,target.length);
      if(score>=.72 && (target.length>=6 || score===1)) found.push({name,score});
    }
  }
  return found.sort((a,b)=>b.score-a.score);
}

// Only decisive reads can trigger a search. A fuzzy result with weak OCR,
// a short name or a close runner-up stays a suggestion for the player.
export async function readCard(image,names,worker,{active=()=>true,thorough=true,dim=false}={}) {
  const {source,gray}=prepare(image);
  try {
    return await recognize(source,gray,names,worker,active,thorough,dim);
  } finally {
    // Release the backing store between frames on memory-limited phones.
    source.width=0;
  }
}

async function recognize(source,gray,names,worker,active,thorough,dim) {
  const {width:w,height:h}=source;
  const results=new Map();
  const sorted=()=>[...results.values()].sort((a,b)=>b.score-a.score || b.confidence-a.confidence).slice(0,3);
  for(const threshold of thorough?[30,16,46]:[dim?16:30]) {
    if (!active()) return [];
    const candidates=lines(components(strokes(gray,w,h,threshold),w),w,h,threshold===30?1.6:1.1);
    const tries=thorough ? 4 : 2;
    for(const line of candidates.slice(0,tries)) {
      for(const wide of [false,true]) {
        if(!active()) return [];
        if(wide && (!thorough || line.width>source.width*.6)) continue;
        const crop=cropTitle(source,line,wide);
        const {data:{text,confidence}}=await worker.recognize(crop);
        crop.width=0;
        const hits=match(text,names);
        for(const {name,score} of hits) {
          if (score<.87 && confidence<32) continue;
          const old=results.get(name);
          if(!old || old.score<score || old.score===score && old.confidence<confidence) {
            results.set(name,{name,score,confidence});
          }
        }
        const best=sorted();
        if(best[0]?.score>=.92 && best[0].confidence>=55 && best[0].score-(best[1]?.score||0)>.1) return best;
      }
    }
    if(sorted()[0]?.score>=.88) break;
  }
  return sorted();
}

export function confident([first,second]) {
  return first && key(first.name).length>=5 && first.score>=.88 && first.confidence>=50 &&
    first.score-(second?.score||0)>.1;
}
