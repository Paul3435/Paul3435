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
      const color = (rank + col) % 2 ? '#829d8b' : '#f1e8ce';
      const fill = move.slice(2) === square ? '#eda778' : move.slice(0, 2) === square ? '#efc99d' : color;
      const shape = shapes[piece.toLowerCase()] || '';
      const side = piece === piece.toUpperCase() ? 'white' : 'black';
      picture += `<g transform="translate(${48*col} ${48*rank})"><rect width="48" height="48" fill="${fill}"/><g class="${side}">${shape}</g></g>`;
      col++;
    }
  }
  board.innerHTML = picture;
}

const staff = document.querySelector('#staff');
const path = d => `<path d="${d}" stroke="currentColor" fill="none"/>`;
const text = (x,y,content,style) => `<text x="${x}" y="${y}" class="${style}" fill="currentColor" text-anchor="middle">${content}</text>`;
const line = (x,y,dx,dy) => path(`M${x} ${y}l${dx} ${dy}`);
function note(x, midi, part, half) {
  const pitch = 7 * Math.floor(midi / 12) + [0,0,1,1,2,3,3,4,4,5,5,6][midi % 12];
  const top = part < 2 ? 52 : 158;
  const step = (part < 2 ? 45 : 33) - pitch; // F5 and A3
  const y = top + step*5;
  const dir = part % 2 === 0 ? 1 : -1;
  let markup = '';
  for (let i=-2; i>=step; i-=2) markup+=line(x-10,top+5*i,20,0);
  for (let i=10; i<=step; i+=2) markup+=line(x-10,top+5*i,20,0);
  markup += line(x+dir*6,y,0,-dir*32);
  markup += `<ellipse cx="${x}" cy="${y}" rx="7.1" ry="4.85" fill="currentColor" transform="rotate(-20 ${x} ${y})"/>`;
  if(half) markup+=`<ellipse cx="${x}" cy="${y}" rx="6.1" ry="2.1" fill="#10332f" transform="rotate(-30 ${x} ${y})"/>`;
  return markup;
}
function engrave() {
  let art = '<g class="rules">';
  for (let i=0;i<5;i++) art+=line(8,52+i*10,808,0)+line(8,158+i*10,808,0);
  for (const x of [8,298,486,674,809]) art+=line(x,52,0,146);
  art+='</g><path stroke="currentColor" stroke-width="5" d="M815 52v146"/>';
  art+='<g fill="currentColor" transform="translate(36 82)"><path d="M0 39C16 39 15 28 11 5L3-34C1-44 4-50 9-55C22-33 -9-19 -12-6C-18 17 14 23 19 5C23-12 0-17 -2-2Q-4 4 3 9Q-6-4 6-5C21-7 21 15 6 15C-10 15-14 3-4-10C6-22 26-32 10-59C-6-48 4-29 6-17L12 23C14 35 8 39 0 36Z"/><circle cx="0" cy="32" r="5.6"/></g>';
  art+='<g fill="currentColor" transform="translate(24 168)"><path d="M0 1C0-16 29-14 29 2Q29 19 0 30C18 20 22 10 22 2C22-14 4-12 3 0Z"/><circle cx="5" cy="0" r="5"/><circle cx="36" cy="-5" r="2.5"/><circle cx="36" cy="5" r="2.5"/></g>';
  for (const y of [71,91,177,197]) art+=text(86,y,'4','meter');
  score.forEach(({move,notes},i)=>{
    const x=i<12 ? 132+47*i : 711+63*(i-12);
    art+=`<g class="chord" data-i="${i}"><rect class="cursor" x="${x-19}" y="10" width="38" height="213" rx="4"/>`;
    art+=text(x,253,move,'move');
    notes.forEach((key,part)=>{art+=note(x,key,part,i>=12)});
    art+='</g>';
  });
  staff.innerHTML=art;
}
engrave();
