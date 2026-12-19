import './style.css';

const app = document.querySelector('#app');
app.innerHTML = `
<div class="shell">
  <aside class="sidebar">
    <a class="brand" href="#"><span class="brand-mark">01</span><span>Ai01 <b>CLO</b><small>SHORTS STUDIO</small></span></a>
    <div class="side-label">WORKSPACE</div>
    <button class="nav active"><span>✦</span> Create video</button>
    <button class="nav" id="libraryNav"><span>▣</span> My projects</button>
    <div class="side-bottom"><div class="avatar">A</div><div><b>Creator workspace</b><small>Free starter</small></div></div>
  </aside>
  <main class="main">
    <header class="topbar"><div><div class="eyebrow">AI CREATION WORKSPACE</div><h1>Make your next <em>viral moment.</em></h1></div><div class="top-actions"><span class="status"><i></i> Studio ready</span><button class="help" id="helpBtn">? Help</button></div></header>
    <section class="intro"><div><h2>Turn a video into a Short</h2><p>Bring your own footage, shape the moment, then add a voice and soundtrack.</p></div><span class="pill">9:16 VERTICAL</span></section>
    <section class="grid">
      <div class="left-col">
        <div class="panel source-panel">
          <div class="panel-head"><div><span class="step">01</span><h3>Choose your source</h3></div><span class="tiny">VIDEO INPUT</span></div>
          <label class="field-label" for="youtubeUrl">YouTube link <span>Optional reference</span></label>
          <div class="url-row"><input id="youtubeUrl" placeholder="https://www.youtube.com/watch?v=..." /><button id="checkUrl" class="secondary">Check link</button></div>
          <div class="notice">Use videos you created or have permission to edit. A link alone cannot be downloaded here — upload the original video file below.</div>
          <label class="upload" for="videoFile"><span class="upload-icon">↑</span><b>Upload your video</b><small>MP4, WebM or MOV · processed in your browser</small><span class="browse">Choose file</span></label>
          <input id="videoFile" type="file" accept="video/*" hidden />
          <div class="file-name" id="fileName">No video selected</div>
        </div>
        <div class="panel auto-panel">
          <div class="panel-head"><div><span class="step">AI</span><h3>Create multiple Shorts</h3></div><span class="tiny">CLIP PLANNER</span></div>
          <p class="micro">Create a set of draft clip ranges from your uploaded video. This starter spaces clips across the video; real AI highlight detection needs a connected analysis service.</p>
          <div class="time-grid"><label>Number of Shorts<select id="clipCount"><option>3</option><option selected>5</option><option>8</option><option>10</option></select></label><label>Length per Short<select id="clipLength"><option value="15">15 seconds</option><option value="30" selected>30 seconds</option><option value="45">45 seconds</option><option value="60">60 seconds</option></select></label></div>
          <button class="primary full" id="generateClips">✦ Create clip suggestions</button>
          <div id="clipSuggestions" class="clip-suggestions"><span class="micro">Upload a video, then create your clip suggestions.</span></div>
        </div>
        <div class="panel">
          <div class="panel-head"><div><span class="step">02</span><h3>Clip settings</h3></div><span class="tiny">SHORTS EDITOR</span></div>
          <div class="preview-wrap"><div class="preview" id="previewBox"><video id="video" playsinline></video><div class="preview-empty" id="previewEmpty"><span>▶</span><b>Your preview appears here</b><small>Upload a video to get started</small></div><div class="caption-preview" id="captionPreview"></div><div class="preview-tag">9:16 PREVIEW</div></div></div>
          <div class="time-grid"><label>Start time <input id="startTime" type="number" min="0" step=".1" value="0"></label><label>End time <input id="endTime" type="number" min="1" step=".1" value="30"></label></div>
          <div class="field-label">Caption text</div><textarea id="captionText" rows="2" placeholder="Add a hook or short caption..."></textarea>
          <div class="range-row"><label for="fontSize">Caption size</label><input id="fontSize" type="range" min="18" max="48" value="30"><b id="fontSizeValue">30 px</b></div>
          <div class="btn-row"><button class="secondary" id="playBtn">▶ Preview clip</button><button class="primary" id="exportBtn">Export short <span>↗</span></button></div>
          <div class="progress" id="progress"><div></div></div><p class="micro" id="exportStatus">Export runs locally in your browser. Keep this tab open while it renders.</p>
        </div>
      </div>
      <div class="right-col">
        <div class="panel">
          <div class="panel-head"><div><span class="step">03</span><h3>AI voice</h3></div><span class="tiny">NARRATION</span></div>
          <label class="field-label" for="voiceText">What should the voice say?</label>
          <textarea id="voiceText" rows="4" placeholder="Write your narration here..."></textarea>
          <div class="two-fields"><label>Voice<select id="voiceSelect"><option value="">Default voice</option></select></label><label>Speed<select id="voiceRate"><option value="0.85">Slow</option><option value="1" selected>Normal</option><option value="1.15">Fast</option><option value="1.3">Very fast</option></select></label></div>
          <button class="secondary full" id="speakBtn">◖ Preview AI-style voice</button>
          <p class="micro">Uses voices available on your device. This is a narration preview, not a downloadable AI voice service.</p>
        </div>
        <div class="panel">
          <div class="panel-head"><div><span class="step">04</span><h3>Sound & music</h3></div><span class="tiny">AUDIO LAYERS</span></div>
          <label class="field-label">Background music</label>
          <label class="audio-upload" for="musicFile"><span>♫</span><div><b id="musicName">Add a music file</b><small>MP3, WAV, M4A or OGG</small></div><strong>＋</strong></label>
          <input id="musicFile" type="file" accept="audio/*" hidden />
          <div class="range-row"><label for="musicVolume">Music volume</label><input id="musicVolume" type="range" min="0" max="100" value="35"><b id="volumeValue">35%</b></div>
          <label class="field-label">Sound effects</label>
          <label class="audio-upload" for="sfxFile"><span>✧</span><div><b id="sfxName">Add a sound effect</b><small>Choose an audio file</small></div><strong>＋</strong></label>
          <input id="sfxFile" type="file" accept="audio/*" hidden />
          <p class="micro">Use music and effects you own or are licensed to use. Audio files are not uploaded to a server.</p>
        </div>
        <div class="panel export-panel"><div class="export-icon">✦</div><div><b>Ready for Shorts</b><p>Vertical preview · captions · local export</p></div><span class="ready">READY</span></div>
      </div>
    </section>
    <footer>Ai01 CLO <span>Made for creators · Your files stay on your device</span></footer>
  </main>
</div>
<div class="toast" id="toast"></div>
`;

const $ = id => document.getElementById(id);
const video = $('video');
let videoUrl = '', musicUrl = '', sfxUrl = '', exporting = false;

function toast(message) {
  const el = $('toast'); el.textContent = message; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3000);
}
function validYoutube(value) {
  try { const u = new URL(value); return ['youtube.com','www.youtube.com','youtu.be','m.youtube.com'].includes(u.hostname); }
  catch { return false; }
}
$('checkUrl').onclick = () => {
  const value = $('youtubeUrl').value.trim();
  toast(validYoutube(value) ? 'Link looks valid. Upload the video file you are authorized to edit.' : 'Enter a valid YouTube video URL.');
};
$('videoFile').onchange = e => {
  const file = e.target.files[0]; if (!file) return;
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  videoUrl = URL.createObjectURL(file); video.src = videoUrl; video.load();
  $('fileName').textContent = file.name; $('previewEmpty').style.display = 'none';
};
video.onloadedmetadata = () => {
  $('endTime').value = Math.min(30, video.duration).toFixed(1);
  $('endTime').max = video.duration;
  $('startTime').max = video.duration;
  toast(`Video loaded · ${video.duration.toFixed(1)} seconds`);
};
$('generateClips').onclick = () => {
  if (!videoUrl || !Number.isFinite(video.duration)) { toast('Upload a video first.'); return; }
  const count = Number($('clipCount').value), length = Number($('clipLength').value);
  if (video.duration < length) { toast(`Your video must be at least ${length} seconds long.`); return; }
  const maxStart = Math.max(0, video.duration - length);
  const starts = count === 1 ? [0] : Array.from({length: count}, (_, i) => maxStart * i / (count - 1));
  $('clipSuggestions').innerHTML = starts.map((start, i) => {
    const end = Math.min(video.duration, start + length);
    return `<div class="clip-suggestion"><div><b>Short ${i + 1}</b><small>${start.toFixed(1)}s – ${end.toFixed(1)}s</small></div><button class="secondary" data-clip="${i}">Use clip</button></div>`;
  }).join('');
  $('clipSuggestions').querySelectorAll('[data-clip]').forEach(button => button.onclick = () => {
    const start = starts[Number(button.dataset.clip)];
    $('startTime').value = start.toFixed(1); $('endTime').value = Math.min(video.duration, start + length).toFixed(1);
    video.currentTime = start; toast(`Short ${Number(button.dataset.clip) + 1} loaded in the editor.`);
  });
  toast(`${count} clip suggestions created.`);
};
$('captionText').oninput = () => $('captionPreview').textContent = $('captionText').value;
$('fontSize').oninput = e => { $('fontSizeValue').textContent = `${e.target.value} px`; $('captionPreview').style.fontSize = `${e.target.value}px`; };
$('musicFile').onchange = e => {
  const f=e.target.files[0]; if(!f)return; if(musicUrl)URL.revokeObjectURL(musicUrl);
  musicUrl=URL.createObjectURL(f); $('musicName').textContent=f.name; toast('Music added to your project.');
};
$('sfxFile').onchange = e => {
  const f=e.target.files[0]; if(!f)return; if(sfxUrl)URL.revokeObjectURL(sfxUrl);
  sfxUrl=URL.createObjectURL(f); $('sfxName').textContent=f.name; toast('Sound effect added.');
};
$('musicVolume').oninput=e=>$('volumeValue').textContent=`${e.target.value}%`;

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  $('voiceSelect').innerHTML = '<option value="">Default voice</option>' + voices.map((v,i)=>`<option value="${i}">${v.name} · ${v.lang}</option>`).join('');
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
$('speakBtn').onclick=()=>{
  const text=$('voiceText').value.trim();
  if(!text){toast('Write a narration first.');return;}
  if(!('speechSynthesis' in window)){toast('Voice preview is not supported by this browser.');return;}
  speechSynthesis.cancel(); const utterance=new SpeechSynthesisUtterance(text);
  const voices=speechSynthesis.getVoices(), index=$('voiceSelect').value;
  if(index!=='' && voices[index])utterance.voice=voices[index];
  utterance.rate=Number($('voiceRate').value); speechSynthesis.speak(utterance);
};
$('playBtn').onclick=async()=>{
  if(!videoUrl){toast('Upload a video first.');return;}
  const start=Math.max(0,Number($('startTime').value)||0), end=Math.min(video.duration,Number($('endTime').value)||video.duration);
  if(end<=start){toast('End time must be after start time.');return;}
  video.currentTime=start; await video.play();
  const stop=()=>{if(video.currentTime>=end){video.pause();video.removeEventListener('timeupdate',stop);}};
  video.addEventListener('timeupdate',stop); toast('Playing selected clip.');
};
$('exportBtn').onclick=async()=>{
  if(exporting)return;
  if(!videoUrl){toast('Upload a video before exporting.');return;}
  const start=Math.max(0,Number($('startTime').value)||0), end=Math.min(video.duration,Number($('endTime').value)||video.duration);
  if(end<=start){toast('Please check your clip start and end times.');return;}
  if(!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream){toast('This browser does not support local video export. Try the latest Chrome.');return;}
  exporting=true; $('exportBtn').disabled=true; $('progress').classList.add('show'); $('exportStatus').textContent='Preparing your video...';
  const canvas=document.createElement('canvas'); canvas.width=720; canvas.height=1280;
  const ctx=canvas.getContext('2d'); const stream=canvas.captureStream(30);
  let audioContext, sourceNode, destination;
  try {
    video.pause(); video.currentTime=start;
    await new Promise(resolve=>{if(video.readyState>=2)resolve();else video.oncanplay=resolve;});
    // Keep original video audio when browser exposes it.
    if (video.captureStream) {
      const original=video.captureStream(); original.getAudioTracks().forEach(t=>stream.addTrack(t));
    }
    const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)) || '';
    const recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined), chunks=[];
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const done=new Promise((resolve,reject)=>{recorder.onstop=resolve;recorder.onerror=reject;});
    const caption=$('captionText').value.trim(), font=Number($('fontSize').value);
    let raf;
    const draw=()=>{
      const vw=video.videoWidth||16, vh=video.videoHeight||9, scale=Math.max(canvas.width/vw,canvas.height/vh);
      const w=vw*scale,h=vh*scale; ctx.fillStyle='#000';ctx.fillRect(0,0,720,1280);
      ctx.drawImage(video,(720-w)/2,(1280-h)/2,w,h);
      if(caption){
        ctx.font=`800 ${font}px Arial`;ctx.textAlign='center';ctx.textBaseline='middle';
        const words=caption.split(/\s+/);let lines=[],line='';
        for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>630&&line){lines.push(line);line=word;}else line=test;}
        if(line)lines.push(line);
        const lineH=font*1.2, y=1060-(lines.length-1)*lineH/2;
        lines.forEach((l,i)=>{ctx.lineWidth=7;ctx.strokeStyle='rgba(0,0,0,.88)';ctx.strokeText(l,360,y+i*lineH,650);ctx.fillStyle='#fff';ctx.fillText(l,360,y+i*lineH,650);});
      }
      if(!video.paused && !video.ended) raf=requestAnimationFrame(draw);
    };
    recorder.start(250); await video.play(); draw();
    $('exportStatus').textContent='Rendering your short... keep this tab open.';
    const timer=setInterval(()=>{const pct=Math.min(98,Math.round((video.currentTime-start)/(end-start)*100));$('progress').firstElementChild.style.width=pct+'%';},250);
    await new Promise(resolve=>{const check=()=>{if(video.currentTime>=end||video.ended){video.pause();cancelAnimationFrame(raf);clearInterval(timer);resolve();}else requestAnimationFrame(check);};check();});
    recorder.stop(); await done; stream.getTracks().forEach(t=>t.stop());
    const blob=new Blob(chunks,{type:recorder.mimeType||'video/webm'}), url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='ai01-clo-short.webm';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    $('progress').firstElementChild.style.width='100%';$('exportStatus').textContent='Export complete. Your video has been saved as a WebM file.';
    toast('Your Short is exported!');
  } catch(err) {
    console.error(err); $('exportStatus').textContent='Export failed. Try a shorter clip or another browser.'; toast('Export failed. Please try again.');
  } finally { exporting=false; $('exportBtn').disabled=false; }
};
$('helpBtn').onclick=()=>toast('Upload a video you own, create clip suggestions, then use each range in the editor.');
$('libraryNav').onclick=()=>toast('Projects are kept in this browser session in this starter version.');
