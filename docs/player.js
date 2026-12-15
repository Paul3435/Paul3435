const music = document.getElementById('music');
const play = document.getElementById('play');
const current = document.getElementById('current');
const seek = document.getElementById('seek');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const chords = [...document.querySelectorAll('.chord')];
const start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
let last = -2;
let frame;
function show(i) {
  if (last === i) return;
  last = i;
  const s = score[i];
  position(s ? s.position : start, s?.uci);
  const number = Math.floor(i / 2) + 1;
  current.textContent = s ? number + (i % 2 ? '... ' : '. ') + s.move + '  →  ' + s.uci[2].toUpperCase() : 'Start';
  seek.value = i + 1;
  seek.setAttribute('aria-valuetext', current.textContent);
  prev.disabled = i < 0;
  next.disabled = i === score.length - 1;
  chords.forEach((g, index) => g.classList.toggle('active', index === i));
}
function sync() {
  let i = score.length - 1;
  while (i >= 0 && score[i].start > music.currentTime + 0.015) i--;
  show(i);
  if (!music.paused) frame=requestAnimationFrame(sync);
}
function jump(i) {
  if (i < -1 || i >= score.length) return;
  music.currentTime = score[i]?.start || 0;
  show(i);
  if (music.paused) play.textContent = 'Play';
}
seek.addEventListener('input', () => jump(Number(seek.value) - 1));
prev.onclick = () => jump(last - 1);
next.onclick = () => jump(last + 1);
chords.forEach((g, i) => g.addEventListener('click', () => jump(i)));
play.onclick = async () => {
  if (!music.paused) { music.pause(); return; }
  if (music.ended) jump(-1);
  try { await music.play(); }
  catch { current.textContent = 'Use audio link'; }
};
music.onplay = () => {
  play.textContent = 'Pause';
  cancelAnimationFrame(frame);
  sync();
};
music.onpause = () => {
  cancelAnimationFrame(frame);
  play.textContent = music.ended ? 'Replay' : 'Play';
};
music.onended = () => { play.textContent = 'Replay'; show(score.length - 1); };
show(-1);
