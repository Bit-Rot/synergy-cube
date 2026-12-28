// Defer the recognition engine and language model until a scan is requested.
(() => {
  const dialog = $('#scanner');
  const finder = $('#finder');
  const video = $('#feed');
  const still = $('#still');
  const capture = $('#capture');
  const status = $('#scan-status');
  const choices = $('#suggestions');
  const file = $('#card-file');
  const names = Object.keys(cards);
  let session = 0;
  let engine, idleTimer, frameTimer, cameraTimer;
  const active = id => dialog.open && session === id;

  function withTimeout(task, ms) {
    let timer;
    const limit = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Reader timed out')), ms);
    });
    return Promise.race([task, limit]).finally(() => clearTimeout(timer));
  }

  function dispose() {
    engine?.then(({worker}) => worker.terminate()).catch(() => {});
    engine = null;
  }

  function load() {
    if (!engine) {
      engine = import('./reader.js').then(async reader => {
        const worker = await withTimeout(new Promise((resolve, reject) => {
          reader.startOCR(reject).then(resolve, reject);
        }), 45000);
        return {reader, worker};
      });
    }
    return engine;
  }

  // Opening a file, switching modes or closing invalidates pending async work.
  function stop() {
    session++;
    clearTimeout(frameTimer);
    clearTimeout(cameraTimer);
    clearTimeout(idleTimer);
    for (const track of video.srcObject?.getTracks() || []) track.stop();
    video.srcObject = null;
    choices.replaceChildren();
    return session;
  }

  function close() {
    stop();
    still.width = still.height = 1;
    file.value = '';
    idleTimer = setTimeout(dispose, 60000);
    dialog.close();
  }

  function search(name) {
    close();
    query.value = name;
    update();
    controls.scrollIntoView({block:'start'});
  }

  function suggest(matches) {
    const buttons = matches.map(({name}) => {
      const button = document.createElement('button');
      button.textContent = name;
      button.onclick = () => search(name);
      return button;
    });
    choices.replaceChildren(...buttons);
  }

  function mode(live, ready) {
    capture.disabled = !ready;
    capture.querySelector('span').textContent = live ? 'Scan now' : 'Try camera';
    capture.onclick = live ? freeze : camera;
    finder.classList.toggle('live', live);
    finder.hidden = !live && still.hidden;
  }

  function retry(message) {
    stop();
    status.textContent = message;
    mode(false, true);
  }

  function readerError(id) {
    if (!active(id)) return;
    dispose();
    retry('Couldn’t load the scanner. Check your connection or search by typing.');
  }

  // The preview uses object-fit: cover. Analyze the same centered rectangle.
  function snapshot(target) {
    const ratio = video.clientWidth / video.clientHeight;
    const w = Math.min(video.videoWidth, video.videoHeight * ratio);
    const h = w / ratio;
    if (!w || !h) throw new Error('No video frame');
    target.width = Math.min(1320, Math.round(w));
    target.height = Math.round(target.width / ratio);
    target.getContext('2d').drawImage(video, (video.videoWidth-w)/2,
      (video.videoHeight-h)/2,w,h,0,0,target.width,target.height);
  }

  async function analyze(id) {
    still.hidden = false;
    mode(false, false);
    status.textContent = 'Reading the card name…';
    try {
      const {reader,worker} = await load();
      if (!active(id)) return;
      const matches = await withTimeout(reader.readCard(still,names,worker,{active:()=>active(id)}),15000);
      if (!active(id)) return;
      if (reader.confident(matches)) return search(matches[0].name);
      suggest(matches);
      status.textContent = matches.length ? 'Tap the matching card or try again.' :
        'No clear match. Try an upright English card with less glare on the name.';
      mode(false, true);
    } catch { readerError(id); }
  }

  function freeze() {
    try { snapshot(still); }
    catch { return retry('Camera interrupted. Try again or choose a photo.'); }
    analyze(stop());
  }

  async function watch(id) {
    const frame = document.createElement('canvas');
    let previous, attempts = 0, misses = 0;
    try {
      const {reader,worker} = await load();
      if (!active(id)) return;
      status.textContent = 'Fit one upright card in the frame. Hold still to scan.';
      const tick = async () => {
        if (!active(id)) return;
        try {
          snapshot(frame);
          // Give faint lettering two consecutive chances to confirm, too.
          const hits = await withTimeout(reader.readCard(frame,names,worker,{
            active:()=>active(id), thorough:false, dim:attempts++ % 4 >= 2
          }), 8000);
          if (!active(id)) return;
          const confident = reader.confident(hits);
          if (confident && hits[0].name === previous) return search(previous);
          previous = confident ? hits[0].name : null;
          if (hits.length) {
            misses = 0;
            if (choices.textContent !== hits.map(hit=>hit.name).join('')) suggest(hits);
            status.textContent = confident ? 'Hold steady to confirm…' : 'Tap a match or keep scanning.';
          } else if (++misses >= 4) {
            choices.replaceChildren();
            status.textContent = 'Keep the name sharp and glare-free. Tap Scan now for a closer read.';
          }
          frameTimer = setTimeout(tick, 260);
        } catch { readerError(id); }
      };
      tick();
    } catch { readerError(id); }
  }

  async function camera() {
    const id = stop();
    still.hidden = true;
    mode(true, false);
    status.textContent = 'Allow camera access or choose a photo of one English card.';
    if (!navigator.mediaDevices?.getUserMedia) {
      return retry('Camera unavailable. Choose a photo or open the site over HTTPS.');
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio:false,video:{
        facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}
      }});
      if (!active(id)) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      video.srcObject = stream;
      await video.play();
      if (!active(id)) return;
      cameraTimer = setTimeout(() => {
        if (active(id)) retry('Camera paused to save battery. Tap Try camera to resume.');
      },60000);
      capture.disabled = false;
      status.textContent = 'Preparing the scanner… Keep one upright card in the frame.';
      watch(id);
    } catch (error) {
      if (!active(id)) return;
      retry(error.name === 'NotAllowedError' ?
        'Camera access is off. Allow it in browser settings or choose a photo.' :
        'Camera unavailable. Choose a photo or try again.');
    }
  }

  $('#scan-card').onclick = () => {
    dialog.showModal();
    camera();
  };
  $('#stop-scan').onclick = close;
  dialog.oncancel = event => { event.preventDefault(); close(); };
  $('#choose').onclick = () => {
    retry('Choose a photo of one upright card or restart the camera.');
    file.click();
  };
  file.onchange = async () => {
    const photo = file.files[0];
    if (!photo) return;
    const id = stop();
    file.value = '';
    mode(false, false);
    const url = URL.createObjectURL(photo);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (!active(id)) return;
      const scale = Math.min(1,1600/Math.max(image.width,image.height));
      still.width = Math.round(image.width*scale);
      still.height = Math.round(image.height*scale);
      still.getContext('2d').drawImage(image,0,0,still.width,still.height);
      analyze(id);
    } catch {
      if (active(id)) retry('Couldn’t open that image. Try a JPEG or PNG.');
    } finally { URL.revokeObjectURL(url); }
  };
  document.addEventListener('visibilitychange', () => {
    if (dialog.open && document.hidden && video.srcObject) retry('Camera paused. Tap Try camera to resume.');
  });
  window.addEventListener('pagehide', () => {
    if (dialog.open) close();
    dispose();
  });
})();
