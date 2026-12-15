const byId = id => document.getElementById(id);
const music = byId('music');
const play = byId('play');
const current = byId('current');
const seek = byId('seek');
const prev = byId('prev');
const next = byId('next');
const clock = seconds => '0:' + String(Math.round(seconds)).padStart(2, '0');
const bars = byId('bars');
bars.innerHTML = waveform.map((h,i) =>
  `<rect x="${4*i+1}" y="${22-h/2}" width="2.3" height="${h}" rx="1.15"/>`
).join('');
let last, lit = 0, frame;
function show(i) {
  if (last === i) return;
  last = i;
  const s = score[i];
  const preview = s || score[1];
  position(preview.position, preview.uci);
  const number = Math.floor(i / 2) + 1;
  current.textContent = s ? number + (i % 2 ? '... ' : '. ') + s.move : 'Advance variation';
  board.setAttribute('aria-label', 'Caro–Kann after ' + (s ? current.textContent : '1. e4 c6'));
  prev.disabled = i < 0;
  next.disabled = i === score.length - 1;
}
function render(t) {
  const end = music.duration || Number(seek.max);
  const i = score.findLastIndex(step => step.start <= t + .015);
  show(i);
  seek.value = t;
  const elapsed = clock(t);
  byId('time').textContent = elapsed;
  seek.setAttribute('aria-valuetext', elapsed + ' of ' + clock(end));
  const count = Math.round(t / end * waveform.length);
  while (lit < count) bars.children[lit++].classList.add('heard');
  while (lit > count) bars.children[--lit].classList.remove('heard');
}
function sync() {
  render(music.currentTime);
  if (!music.paused) frame=requestAnimationFrame(sync);
}
function jump(t) {
  music.currentTime = t;
  render(t);
  if (music.paused) play.setAttribute('aria-label', music.ended ? 'Replay' : 'Play');
}
seek.oninput = () => jump(Number(seek.value));
prev.onclick = () => jump(score[last - 1]?.start || 0);
next.onclick = () => jump(score[last + 1].start);
play.onclick = async () => {
  if (!music.paused) return music.pause();
  if (music.ended) jump(0);
  try { await music.play(); }
  catch { current.textContent = 'MP3 in track notes'; }
};
music.onplay = () => {
  play.setAttribute('aria-label', 'Pause');
  cancelAnimationFrame(frame);
  sync();
};
music.onpause = () => {
  cancelAnimationFrame(frame);
  play.setAttribute('aria-label', music.ended ? 'Replay' : 'Play');
  render(music.currentTime);
};
music.onended = () => {
  play.setAttribute('aria-label', 'Replay');
  render(music.duration);
};
function metadata() {
  seek.max = music.duration;
  byId('length').textContent = clock(music.duration);
}
music.onloadedmetadata = metadata;
if (music.readyState >= 1) metadata();
render(0);
