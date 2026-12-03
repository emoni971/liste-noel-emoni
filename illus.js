/* Illustrations de remplacement (en attendant les photos).
   Direction artistique « objets de vitrine » : formes pleines et douces,
   un plan d'ombre à droite, un liseré de lumière à gauche, une étincelle dorée.
   Toutes dessinées dans un carré 120 × 120. */
(() => {
const C = {
  cr:'#b0263f', crD:'#7d1528', crL:'#d9566b',
  gd:'#e2b05e', gdD:'#b9843a', gdL:'#f7e0a6',
  pn:'#2f7d57', pnD:'#1d5a40', pnL:'#5aa37c',
  ink:'#2f262c', inkD:'#1a1418', inkL:'#56474f',
  iv:'#fffaf2', ivD:'#eadbc4',
  ice:'#d9e7f2', iceD:'#a9c2d8',
  bl:'#f4bfb6', blD:'#df958a', blL:'#fde1db',
  wood:'#b77b52', woodD:'#8d5a3a'
};
const ground = (rx = 34) => `<ellipse cx="60" cy="106" rx="${rx}" ry="5" fill="#3a1220" opacity=".13"/>`;
const spark = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7C.8-2 2-.8 7 0 2 .8.8 2 0 7-.8 2-2 .8-7 0-2-.8-.8-2 0-7Z" fill="${C.gdL}"/>`;

const I = {
sterilisateur: `${ground(30)}
  <rect x="30" y="34" width="60" height="66" rx="13" fill="${C.iv}"/>
  <path d="M70 34h7a13 13 0 0 1 13 13v40a13 13 0 0 1-13 13h-7Z" fill="${C.ivD}"/>
  <rect x="39" y="45" width="42" height="26" rx="7" fill="#7c6fd9"/>
  <rect x="39" y="45" width="42" height="26" rx="7" fill="url(#uvG)"/>
  <rect x="45" y="18" width="6" height="34" rx="3" fill="${C.cr}"/><rect x="57" y="14" width="6" height="38" rx="3" fill="${C.pn}"/><rect x="69" y="20" width="6" height="32" rx="3" fill="${C.gd}"/>
  <path d="M46 20v28M58 16v32M70 22v26" stroke="#fff" stroke-width="1.2" opacity=".5"/>
  <circle cx="60" cy="86" r="4.5" fill="${C.gd}"/><circle cx="58.6" cy="84.6" r="1.4" fill="${C.gdL}"/>
  <path d="M33 46v40" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <defs><radialGradient id="uvG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e3dcff"/><stop offset=".6" stop-color="#a596f5" stop-opacity=".6"/><stop offset="1" stop-color="#7c6fd9" stop-opacity="0"/></radialGradient></defs>
  ${spark(96, 30)}`,

echarpe: `${ground(32)}
  <path d="M28 28C26 54 94 54 92 28H80C80 42 40 42 40 28Z" fill="${C.ink}"/>
  <path d="M80 28H92C93 40 84 47 72 49 77 44 80 37 80 28Z" fill="${C.inkD}"/>
  <path d="M42 44 34 98H52L58 47Z" fill="${C.ink}"/>
  <path d="M62 47 70 100H86L76 44Z" fill="${C.inkD}"/>
  <path d="M40 54 52 56M38 66 51 68M37 78 50 80M36 90 49 92" stroke="${C.inkL}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M66 58 78 56M68 70 80 68M69 82 82 80" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M36 98v6M41 98v6M46 98v6M51 98v6M71 100v5M76 100v5M81 100v5" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M30 30C31 40 42 46 54 47" fill="none" stroke="${C.inkL}" stroke-width="2" stroke-linecap="round"/>
  ${spark(98, 22)}`,

kinesiologie: `${ground(36)}
  <ellipse cx="60" cy="92" rx="40" ry="9" fill="${C.ice}"/><ellipse cx="60" cy="92" rx="28" ry="5" fill="#fff" opacity=".5"/>
  <path d="M60 88C40 88 22 78 18 64 34 62 50 72 60 88Z" fill="${C.blD}"/>
  <path d="M60 88C80 88 98 78 102 64 86 62 70 72 60 88Z" fill="${C.blD}"/>
  <path d="M60 88C44 80 34 62 36 44 50 52 58 70 60 88Z" fill="${C.bl}"/>
  <path d="M60 88C76 80 86 62 84 44 70 52 62 70 60 88Z" fill="${C.blD}"/>
  <path d="M60 30C72 46 72 72 60 88 48 72 48 46 60 30Z" fill="${C.blL}"/>
  <path d="M60 30C72 46 72 72 60 88Z" fill="${C.bl}"/>
  <path d="M56 40C52 52 52 66 56 78" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/>
  <circle cx="60" cy="20" r="2.4" fill="${C.gd}"/><circle cx="48" cy="24" r="1.6" fill="${C.gd}"/><circle cx="72" cy="24" r="1.6" fill="${C.gd}"/>
  ${spark(94, 34)}`,

photo: `${ground(38)}
  <path d="M34 86C20 70 22 50 34 40" fill="none" stroke="${C.cr}" stroke-width="3" stroke-linecap="round"/>
  <rect x="40" y="34" width="26" height="14" rx="3" fill="${C.ink}"/>
  <rect x="24" y="42" width="74" height="52" rx="9" fill="${C.ink}"/>
  <rect x="24" y="56" width="74" height="24" fill="${C.inkL}"/>
  <path d="M82 42h7a9 9 0 0 1 9 9v34a9 9 0 0 1-9 9h-7Z" fill="${C.inkD}"/>
  <rect x="29" y="37" width="9" height="6" rx="2" fill="${C.cr}"/>
  <rect x="78" y="47" width="12" height="7" rx="2" fill="${C.iv}"/>
  <circle cx="60" cy="68" r="21" fill="${C.gd}"/><circle cx="60" cy="68" r="21" fill="none" stroke="${C.gdD}" stroke-width="2"/>
  <circle cx="60" cy="68" r="15" fill="${C.inkD}"/><circle cx="60" cy="68" r="9" fill="#3d4e73"/>
  <circle cx="56" cy="64" r="3.4" fill="#fff" opacity=".85"/><circle cx="64" cy="72" r="1.6" fill="#fff" opacity=".5"/>
  <path d="M27 50v36" stroke="${C.inkL}" stroke-width="2" stroke-linecap="round"/>
  ${spark(100, 28)}`,

bijoux: `${ground(36)}
  <circle cx="48" cy="72" r="22" fill="none" stroke="${C.gd}" stroke-width="10"/>
  <path d="M48 50a22 22 0 0 1 22 22" fill="none" stroke="${C.gdD}" stroke-width="10"/>
  <path d="M30 64a20 20 0 0 1 12-12" fill="none" stroke="${C.gdL}" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="48" cy="48" rx="15" ry="11" fill="${C.gd}"/><path d="M48 37a15 11 0 0 1 15 11H48Z" fill="${C.gdD}"/>
  <ellipse cx="43" cy="44" rx="5" ry="3" fill="${C.gdL}"/>
  <path d="M86 30c0-6 8-6 8 0" fill="none" stroke="${C.gdD}" stroke-width="2"/>
  <path d="M90 34C102 50 100 66 90 66 80 66 78 50 90 34Z" fill="${C.gd}"/>
  <path d="M90 34C102 50 100 66 90 66Z" fill="${C.gdD}"/>
  <ellipse cx="86" cy="52" rx="2.4" ry="5" fill="${C.gdL}"/>
  <circle cx="90" cy="80" r="7" fill="${C.iv}"/><circle cx="88" cy="78" r="2" fill="#fff"/>
  ${spark(24, 30)}`,

sac: `${ground(32)}
  <path d="M46 30C46 18 74 18 74 30" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
  <path d="M32 44Q32 28 60 28Q88 28 88 44V96Q88 102 82 102H38Q32 102 32 96Z" fill="${C.cr}"/>
  <path d="M74 29Q88 33 88 44V96Q88 102 82 102H74Z" fill="${C.crD}"/>
  <path d="M32 50Q60 58 88 50V44Q60 52 32 44Z" fill="${C.crD}"/>
  <rect x="40" y="66" width="40" height="28" rx="7" fill="${C.crD}"/>
  <path d="M44 72H76" stroke="${C.gd}" stroke-width="2" stroke-linecap="round"/><circle cx="76" cy="72" r="2.4" fill="${C.gd}"/>
  <rect x="44" y="52" width="6" height="12" rx="2" fill="${C.gd}"/><rect x="70" y="52" width="6" height="12" rx="2" fill="${C.gd}"/>
  <path d="M35 48v44" stroke="${C.crL}" stroke-width="2" stroke-linecap="round"/>
  ${spark(98, 32)}`,

peignoir: `${ground(36)}
  <path d="M42 26 22 44 18 84 34 86 38 60 40 100H80L82 60 86 86 102 84 98 44 78 26 60 34Z" fill="${C.bl}"/>
  <path d="M60 34 78 26 98 44 102 84 86 86 82 60 80 100H60Z" fill="${C.blD}" opacity=".55"/>
  <path d="M42 26 60 34 78 26 70 24 60 62 50 24Z" fill="${C.iv}"/>
  <path d="M50 24 60 62 70 24 64 22 60 46 56 22Z" fill="${C.blL}"/>
  <path d="M38 66H82" stroke="${C.blD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M60 66 52 84M60 66 68 82" stroke="${C.blD}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="60" cy="66" r="4" fill="${C.blD}"/>
  <path d="M20 84h16M84 84h18" stroke="${C.iv}" stroke-width="5" stroke-linecap="round"/>
  <path d="M26 48 23 78" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  ${spark(100, 26)}`,

coque: `${ground(26)}
  <rect x="36" y="14" width="48" height="90" rx="12" fill="${C.bl}"/>
  <path d="M70 14h2a12 12 0 0 1 12 12v66a12 12 0 0 1-12 12h-2Z" fill="${C.blD}"/>
  <rect x="42" y="20" width="22" height="22" rx="7" fill="${C.blD}"/>
  <circle cx="49" cy="27" r="4.6" fill="${C.inkD}" stroke="${C.gd}" stroke-width="1.6"/><circle cx="57" cy="35" r="4.6" fill="${C.inkD}" stroke="${C.gd}" stroke-width="1.6"/>
  <circle cx="48" cy="26" r="1.2" fill="#fff"/><circle cx="56" cy="34" r="1.2" fill="#fff"/>
  <g transform="translate(60 66)" fill="${C.gd}"><circle r="3"/><circle cx="0" cy="-6" r="3.6"/><circle cx="5.7" cy="-1.9" r="3.6"/><circle cx="3.5" cy="4.9" r="3.6"/><circle cx="-3.5" cy="4.9" r="3.6"/><circle cx="-5.7" cy="-1.9" r="3.6"/><circle r="2.4" fill="${C.gdL}"/></g>
  <path d="M40 98C34 110 54 116 60 104" fill="none" stroke="${C.gd}" stroke-width="2.6" stroke-dasharray="1 4" stroke-linecap="round"/>
  <path d="M39 26v66" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  ${spark(98, 30)}`,

bocaux: `${ground(42)}
  ${[[20,48,30,'#c9553c'],[46,36,42,C.gd],[74,52,26,C.pnL]].map(([x,y,h,c]) => `
  <rect x="${x}" y="${y}" width="26" height="${106-y}" rx="5" fill="${C.ice}" opacity=".9"/>
  <rect x="${x+2}" y="${104-h}" width="22" height="${h}" rx="3" fill="${c}"/>
  <rect x="${x+18}" y="${y+2}" width="6" height="${104-y-2}" rx="3" fill="${C.iceD}" opacity=".7"/>
  <path d="M${x+5} ${y+8}v${92-y-16}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
  <rect x="${x-1}" y="${y-8}" width="28" height="9" rx="3" fill="${C.gd}"/><rect x="${x+16}" y="${y-8}" width="11" height="9" rx="3" fill="${C.gdD}"/>`).join('')}
  ${spark(100, 22)}`,

sudoku: `${ground(32)}
  <rect x="30" y="20" width="56" height="80" rx="4" fill="${C.iv}"/>
  <rect x="30" y="20" width="9" height="80" rx="3" fill="${C.cr}"/>
  <path d="M82 20h4v80h-4Z" fill="${C.ivD}"/>
  ${[0,1,2].map(r => [0,1,2].map(c => {const cols=[C.cr,C.gd,C.pn,C.bl,C.ice,C.gd,C.pn,C.cr,C.bl];return `<rect x="${46+c*12}" y="${34+r*12}" width="10" height="10" rx="2" fill="${cols[r*3+c]}"/>`}).join('')).join('')}
  <path d="M46 78H78M46 86H70" stroke="${C.ivD}" stroke-width="3" stroke-linecap="round"/>
  <g transform="rotate(-38 76 82)"><rect x="70" y="52" width="10" height="50" rx="2" fill="${C.gd}"/><rect x="76" y="52" width="4" height="50" fill="${C.gdD}"/><path d="M70 102h10l-5 11Z" fill="${C.ivD}"/><path d="M73.4 109h3.2L75 113Z" fill="${C.cr}"/></g>
  ${spark(22, 30)}`,

doudoune: `${ground(38)}
  <path d="M44 26 24 38 16 94H32L38 56V100H82V56L88 94H104L96 38 76 26Z" fill="${C.ink}"/>
  <path d="M60 30 76 26 96 38 104 94H88L82 56V100H60Z" fill="${C.inkD}"/>
  ${[44,58,72,86].map(y => `<path d="M38 ${y}Q60 ${y+5} 82 ${y}" stroke="${C.inkD}" stroke-width="2.2" fill="none"/><path d="M40 ${y-8}Q50 ${y-6} 56 ${y-7}" stroke="${C.inkL}" stroke-width="2" stroke-linecap="round" fill="none"/>`).join('')}
  <path d="M20 60 30 62M18 76 30 78M93 62 100 60M95 78 102 76" stroke="${C.inkL}" stroke-width="2" stroke-linecap="round"/>
  <path d="M44 26Q60 36 76 26 70 22 60 24 50 22 44 26Z" fill="${C.inkL}"/>
  <path d="M60 32V100" stroke="${C.gd}" stroke-width="1.6"/>
  <rect x="44" y="80" width="10" height="2" rx="1" fill="${C.inkL}"/><rect x="66" y="80" width="10" height="2" rx="1" fill="${C.inkL}"/>
  ${spark(104, 22)}`,

/* ----- idées en plus ----- */
chaussettes: `${ground(36)}
  <path d="M36 18H56V66Q56 74 62 80L72 90Q78 98 70 104 64 108 56 100L40 84Q36 80 36 72Z" fill="${C.bl}"/>
  <path d="M36 18H56V30H36Z" fill="${C.blD}"/><path d="M36 40H56V46H36Z" fill="${C.cr}"/>
  <path d="M60 82 72 90Q78 98 70 104 64 108 58 102Z" fill="${C.blD}"/>
  <path d="M58 22H80V70Q80 78 86 84L94 92Q100 100 92 104 86 108 80 100L64 86Q58 80 58 74Z" fill="${C.iv}"/>
  <path d="M58 22H80V34H58Z" fill="${C.ivD}"/><path d="M58 44H80V50H58Z" fill="${C.gd}"/>
  <path d="M39 24v40M61 38v34" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
  ${spark(98, 28)}`,

plaid: `${ground(40)}
  <rect x="20" y="74" width="80" height="26" rx="10" fill="${C.cr}"/>
  <rect x="20" y="74" width="80" height="8" rx="4" fill="${C.crL}"/>
  <rect x="24" y="50" width="72" height="26" rx="10" fill="${C.iv}"/>
  <rect x="24" y="50" width="72" height="8" rx="4" fill="#fff"/>
  <rect x="28" y="28" width="64" height="24" rx="10" fill="${C.gd}"/>
  <rect x="28" y="28" width="64" height="7" rx="3.5" fill="${C.gdL}"/>
  ${[34,46,58,70,82].map(x => `<path d="M${x} 38q3 4 6 0M${x} 62q3 4 6 0" stroke="${C.gdD}" stroke-width="1.6" fill="none" opacity=".6"/>`).join('')}
  <path d="M100 82v8M104 82v8M100 94v6" stroke="${C.crD}" stroke-width="2" stroke-linecap="round"/>
  ${spark(102, 20)}`,

the: `${ground(40)}
  <path d="M48 22c-6 6 6 10 0 16M62 18c-6 6 6 10 0 16" fill="none" stroke="${C.iceD}" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="58" cy="96" rx="40" ry="8" fill="${C.ivD}"/><ellipse cx="58" cy="94" rx="38" ry="6" fill="${C.iv}"/>
  <path d="M86 56h6a12 12 0 0 1 0 24h-8" fill="none" stroke="${C.iv}" stroke-width="6"/>
  <path d="M28 46H88V66Q88 92 58 92 28 92 28 66Z" fill="${C.iv}"/>
  <path d="M66 46H88V66Q88 88 66 92Z" fill="${C.ivD}"/>
  <ellipse cx="58" cy="46" rx="30" ry="6" fill="#c98a4b"/><ellipse cx="54" cy="45" rx="14" ry="2.4" fill="#e0aa6d"/>
  <path d="M58 40 36 60" stroke="${C.inkL}" stroke-width="1.2"/><rect x="28" y="58" width="12" height="14" rx="2" fill="${C.cr}"/>
  <path d="M32 52v28" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  ${spark(100, 30)}`,

diffuseur: `${ground(30)}
  <path d="M60 12c-8 6 8 10 0 16M70 8c-8 6 8 10 0 16M50 10c-8 6 8 10 0 16" fill="none" stroke="${C.iceD}" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
  <path d="M54 34h12l4 10H50Z" fill="${C.ivD}"/>
  <path d="M60 42C86 42 92 70 84 84H36C28 70 34 42 60 42Z" fill="${C.iv}"/>
  <path d="M60 42C86 42 92 70 84 84H62C74 70 72 50 60 42Z" fill="${C.ivD}"/>
  <path d="M42 56C38 64 38 72 40 78" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <rect x="32" y="84" width="56" height="16" rx="5" fill="${C.wood}"/><rect x="66" y="84" width="22" height="16" rx="5" fill="${C.woodD}"/>
  <circle cx="60" cy="92" r="2.4" fill="${C.gdL}"/>
  ${spark(96, 40)}`,

gourde: `${ground(22)}
  <rect x="48" y="12" width="24" height="12" rx="4" fill="${C.gd}"/><rect x="62" y="12" width="10" height="12" rx="4" fill="${C.gdD}"/>
  <path d="M46 24H74V30Q84 36 84 48V98Q84 104 78 104H42Q36 104 36 98V48Q36 36 46 30Z" fill="${C.pn}"/>
  <path d="M66 24H74V30Q84 36 84 48V98Q84 104 78 104H66Z" fill="${C.pnD}"/>
  <rect x="36" y="62" width="48" height="14" fill="${C.iv}"/><rect x="66" y="62" width="18" height="14" fill="${C.ivD}"/>
  <path d="M42 44v52" stroke="${C.pnL}" stroke-width="3" stroke-linecap="round"/>
  ${spark(96, 30)}`,

trousse: `${ground(40)}
  <path d="M22 50Q22 40 32 40H88Q98 40 98 50V88Q98 100 86 100H34Q22 100 22 88Z" fill="${C.bl}"/>
  <path d="M74 40H88Q98 40 98 50V88Q98 100 86 100H74Z" fill="${C.blD}"/>
  <path d="M24 50H96" stroke="${C.gd}" stroke-width="3"/><path d="M26 50H94" stroke="${C.gdD}" stroke-width="1" stroke-dasharray="2 2"/>
  <path d="M80 50v18" stroke="${C.gd}" stroke-width="2"/><rect x="76" y="66" width="8" height="12" rx="3" fill="${C.gd}"/>
  <path d="M28 58v32" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
  <path d="M40 74h22" stroke="${C.blD}" stroke-width="2" stroke-linecap="round" opacity=".6"/>
  ${spark(102, 30)}`
};

window.illustration = (id) => `<svg viewBox="0 0 120 120" aria-hidden="true">${I[id] || `${ground()}<rect x="34" y="44" width="52" height="52" rx="6" fill="${C.cr}"/><rect x="34" y="44" width="52" height="14" fill="${C.crD}"/><rect x="56" y="44" width="8" height="52" fill="${C.gd}"/>${spark(96, 30)}`}</svg>`;
})();
