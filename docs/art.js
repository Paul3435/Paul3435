// Original piece silhouettes. All coordinates use a 48-unit square.
const shapes = {
  p: '<path d="M24 9a6 6 0 0 0-3.6 10.8A9 9 0 0 0 17 31Q11 33 11 39H37Q37 33 31 31a9 9 0 0 0-3.4-11.2A6 6 0 0 0 24 9Z"/>',
  r: '<path d="M10 8h6v5h5V8h6v5h5V8h6v10l-5 4v10l4 4v4H11v-4l4-4V22l-5-4Z"/><path class="detail" d="M11 18H37M16 22H32M16 32H32M12 36H36"/>',
  n: '<path d="M12 39Q13 33 20 29Q27 24 25 19L16 26L12 31L6 27L13 16L13 10L18 12L23 6L25 11Q39 13 40 39Z"/><path class="detail" d="M26 13Q36 18 36 35M10 26l1-1M16 18l1-1"/>',
  b: '<path d="M10 39Q18 34 16 31C8 21 17 16 23 11A3 3 0 1 1 25 11C31 16 40 21 32 31Q30 34 38 39Q30 42 24 38Q18 42 10 39Z"/><path class="detail" d="M29 15L22 23M16 28Q24 26 32 28M17 32Q24 30 31 32"/>',
  q: '<path d="M13 30L7 14L18 24L15 10L22 22L24 8L27 22L33 10L30 24L41 14L35 30L36 39Q24 36 12 39Z"/><circle cx="7" cy="14" r="2"/><circle cx="15" cy="10" r="2"/><circle cx="24" cy="7" r="2"/><circle cx="33" cy="10" r="2"/><circle cx="41" cy="14" r="2"/><path class="detail" d="M14 30Q24 27 34 30M14 34Q24 31 34 34"/>',
  k: '<path d="M24 4v11M20 8h8" stroke-width="3"/><path d="M12 31C-1 16 14 12 19 18Q24 6 29 18C34 12 49 16 36 31L35 39Q24 36 13 39Z"/><path class="detail" d="M13 31Q24 27 35 31M13 35Q24 31 35 35M18 18Q23 22 24 27Q25 22 30 18"/>'
};
const board = document.querySelector('#board');
function position(fen, move = '') {
  let picture = '';
  for (const [rank, row] of fen.split('/').entries()) {
    let col = 0;
    for (const piece of row.replace(/[1-8]/g, n => '.'.repeat(Number(n)))) {
      const square = 'abcdefgh'[col] + (8 - rank);
      const color = (rank + col) % 2 ? '#93929b' : '#e5e3e1';
      const fill = move.slice(2) === square ? '#b39afa' : move.slice(0, 2) === square ? '#d0bff8' : color;
      const shape = shapes[piece.toLowerCase()] || '';
      const side = piece === piece.toUpperCase() ? 'white' : 'black';
      picture += `<g transform="translate(${48*col} ${48*rank})"><rect width="48" height="48" fill="${fill}"/><g class="${side}">${shape}</g></g>`;
      col++;
    }
  }
  board.innerHTML = picture;
}
