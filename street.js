'use strict';
/* Outside: a British terrace, Jumbo's front garden, the playground and the red bus. The pavement is at y = 530 of a 400 x 640 picture that runs on to both sides. */

/* The bus drives to the right, so it shows the side without doors: in Britain it stops at the far pavement. */
const BUS = `<svg class="bus" viewBox="0 0 150 104" aria-hidden="true"><rect x="3" y="4" width="144" height="86" rx="13" fill="#D92B33"/><rect x="3" y="44" width="144" height="7" fill="#FFF3D6"/><path d="M3 76h144v6a8 8 0 0 1-8 8H11a8 8 0 0 1-8-8z" fill="#A81E27"/>
<g fill="#CDEBFA"><rect x="13" y="14" width="24" height="23" rx="4"/><rect x="43" y="14" width="24" height="23" rx="4"/><rect x="73" y="14" width="24" height="23" rx="4"/><path d="M103 14h36c3 0 5 2 5 5v18h-41z"/><rect x="13" y="56" width="24" height="18" rx="4"/><rect x="43" y="56" width="24" height="18" rx="4"/><rect x="73" y="56" width="24" height="18" rx="4"/><path d="M112 56h32v18h-32z"/></g>
<g class="rider"><ellipse cx="74" cy="29" rx="6" ry="7.500" fill="#7F97E6"/><ellipse cx="96" cy="29" rx="6" ry="7.500" fill="#7F97E6"/><circle cx="85" cy="28" r="9.500" fill="#9DB3F4"/><circle cx="81.500" cy="26.500" r="1.500" fill="#2B2350"/><circle cx="88.500" cy="26.500" r="1.500" fill="#2B2350"/><path d="M85 29v7" stroke="#7F97E6" stroke-width="4" stroke-linecap="round"/><path d="M75 23c0-6 4-9 10-9s10 3 10 9z" fill="#E5484D"/></g>
<rect x="140" y="80" width="7" height="6" rx="2" fill="#FFE08A"/><g><circle cx="34" cy="90" r="13" fill="#2B2350"/><circle cx="34" cy="90" r="5" fill="#B7BED2"/><circle cx="116" cy="90" r="13" fill="#2B2350"/><circle cx="116" cy="90" r="5" fill="#B7BED2"/></g></svg>`;
const STOP = `<svg class="stop" viewBox="0 0 44 96" aria-hidden="true"><path d="M22 36v56" stroke="#4A4668" stroke-width="6" stroke-linecap="round"/><rect x="3" y="3" width="38" height="38" rx="9" fill="#2A73CC"/><rect x="10" y="11" width="24" height="18" rx="4" fill="#fff"/><path d="M13 14h8v6h-8zM23 14h8v6h-8z" fill="#2A73CC"/><circle cx="16" cy="31" r="3" fill="#fff"/><circle cx="28" cy="31" r="3" fill="#fff"/></svg>`;

/* Garden flowers: each stands on (0, 0) and is about 50 high. */
const stem = (h, leaf = 1) => `<path d="M0 0V${-h}" stroke="#2F7D4B" stroke-width="4" stroke-linecap="round"/>${leaf ? `<path d="M0-4c-4-12-12-14-15-14 0 8 6 14 15 14zM0-9c4-11 11-13 14-13 0 8-6 13-14 13z" fill="#3E9A5E"/>` : ''}`;
const petals = (n, r, rx, ry, fill, y) => Array.from({ length: n }, (_, k) => `<ellipse cy="${-r}" rx="${rx}" ry="${ry}" fill="${fill}" transform="translate(0 ${y}) rotate(${k * 360 / n})"/>`).join('');
const FLOWERS = {
  tulip: `${stem(30)}<path d="M-11-46l6 5 5-8 5 8 6-5c3 12-1 20-11 20s-14-8-11-20z" fill="#E5484D"/>`,
  daffodil: `${stem(32)}${petals(6, 9, 5, 8, '#FFE36B', -38)}<circle cy="-38" r="7" fill="#F59A23"/>`,
  daisy: `${stem(30)}${petals(9, 10, 3.6, 8, '#fff', -36)}<circle cy="-36" r="6" fill="#FFC42E"/>`,
  sunflower: `${stem(40)}${petals(12, 13, 4, 8, '#FFC42E', -48)}<circle cy="-48" r="10" fill="#7A4A2B"/>`,
  bluebell: `<path d="M0 0C0-22-2-38 9-44" stroke="#2F7D4B" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#6C7FD8"><path d="M4-44h11l3 13-4-3-4 3-4-3-4 3z"/><path d="M-9-34H2l2 12-4-3-3 3-4-3-4 3z"/><path d="M4-26h9l3 11-4-3-3 3-3-3-4 3z"/></g>`,
  poppy: `${stem(32)}<g fill="#E85D4A"><circle cx="-7" cy="-40" r="9"/><circle cx="7" cy="-40" r="9"/><circle cy="-46" r="9"/><circle cy="-34" r="9"/></g><circle cy="-40" r="5" fill="#2B2350"/>`,
  rose: `${stem(30)}<circle cy="-38" r="13" fill="#FF8FB1"/><path d="M-6-38a6 6 0 0 1 12 0 9 9 0 0 1-15 6" fill="none" stroke="#D85C86" stroke-width="3.500" stroke-linecap="round"/>`,
  lavender: `<path d="M0 0v-22M-7 0c0-10-3-14-5-18M7 0c0-10 3-14 5-18" stroke="#2F7D4B" stroke-width="3" fill="none"/><g fill="#9B7BE0"><rect x="-4" y="-50" width="8" height="30" rx="4"/><rect x="-17" y="-42" width="8" height="26" rx="4" transform="rotate(-8 -13 -30)"/><rect x="9" y="-42" width="8" height="26" rx="4" transform="rotate(8 13 -30)"/></g>`,
};
const flowerPic = f => `<svg viewBox="-24 -66 48 70" aria-hidden="true">${FLOWERS[f]}</svg>`;
/* Where the next flower goes: three rows, on both sides of the garden path. */
const PLOTS = [0, 1, 2].flatMap(r => [18, 52, 86, 120, 154, 188, 318, 350, 382].map((x, k) => [x + (r % 2 ? 16 : 0) - (r % 2 && (k === 5 || k === 8) ? 20 : 0), 500 + r * 13]));
const STARS = Array.from({ length: 120 }, (_, k) => [(k * .7549 + .12) % 1 * 420 - 14, (k * .5698 + .35) % 1 * 122 - 76, 5 + k % 3]);   // places for a star, spread evenly; starlight() in app.js picks the free ones

const sash = (x, y, w, h, cls = 'pane') => `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="4" fill="#FFFDF7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="#FFFDF7" stroke-width="5"/><rect x="${x - 11}" y="${y + h + 5}" width="${w + 22}" height="8" rx="3" fill="#FFFDF7"/>`;
const neighbour = (x, wall, door) => `<g transform="translate(${x})"><path d="M0 170h230v320H0z" fill="${wall}"/><path d="M-4 172 22 112h186l26 60z" fill="#6A6480"/><path d="M168 70h34v52h-34z" fill="#B5603F"/><path d="M165 64h40v10h-40z" fill="#93492E"/>${sash(38, 206, 56, 72)}${sash(136, 206, 56, 72)}${sash(38, 346, 70, 74)}<path d="M142 350h52v140h-52z" fill="${door}"/><path d="M136 344h64v8h-64z" fill="#FFFDF7"/><circle cx="184" cy="424" r="3.500" fill="#FFE08A"/><path d="M0 170v320M230 170v320" stroke="#2B2350" stroke-opacity=".12" stroke-width="4"/></g>`;

/* The playground stands where the houses are while it is open: a swing with Jumbo on it, a slide, and trees behind. */
const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 4-5-62H5L9 4z" fill="#8A5A3B"/><g fill="${c}"><circle cy="-94" r="38"/><circle cx="-27" cy="-70" r="25"/><circle cx="27" cy="-72" r="26"/></g></g>`;
const PARK = `<path d="M-1400 424q500-46 1000-30t1000 4 1200-10v160h-3200z" class="lawn"/>${[[-340, 1.5], [-190, 1.2], [-74, 1.6], [40, 1.1], [292, 1.5], [430, 1.1], [540, 1.7], [700, 1.3]].map(([x, s], k) => tree(x, 440, s, k % 2 ? '#58A868' : '#4A9A5C')).join('')}
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M300 516V344M326 516V344" stroke="#F2B632" stroke-width="8"/><path d="M300 376h26M300 408h26M300 440h26M300 472h26" stroke="#F2B632" stroke-width="6"/><path d="M326 356q30 4 36 60t28 92" stroke="#1F5FB0" stroke-width="20"/><path d="M326 352q30 4 36 60t28 92" stroke="#5FA3E8" stroke-width="12"/>
<path d="M62 520 80 224M236 520 218 224" stroke="#A81E27" stroke-width="11"/><path d="M34 524 78 222h142l44 302" stroke="#D92B33" stroke-width="14"/></g>
<g id="swinger"></g><path d="M104 228v204M194 228v204" stroke="#4A4668" stroke-width="5"/><rect x="88" y="428" width="122" height="16" rx="7" fill="#F2B632"/>`;

const STREET = `<svg id="scene" viewBox="20 30 360 560" aria-hidden="true">
<circle class="sun" cx="352" cy="120" r="34"/>
<g class="clouds" fill="#fff"><path d="M-60 66a17 17 0 0 1 0-34 24 24 0 0 1 45-7 19 19 0 0 1 30 14 14 14 0 0 1 0 27z"/><path d="M402 88a14 14 0 0 1 0-28 20 20 0 0 1 38-6 16 16 0 0 1 25 12 12 12 0 0 1 0 22z"/></g>
<path d="M-1400 380Q-900 250-500 330T200 300t600 20 900-20v240h-3100z" class="far"/>
<g id="terrace">${neighbour(-845, '#CFE0F2', '#2F5D8C')}${neighbour(-615, '#FBE3A8', '#7A4B8C')}${neighbour(-385, '#CDE8D2', '#B5403A')}${neighbour(-155, '#F9C9CF', '#2F7D74')}${neighbour(325, '#CFE0F2', '#D8743A')}${neighbour(555, '#FBE3A8', '#2F5D8C')}${neighbour(785, '#F9C9CF', '#3E7D4B')}${neighbour(1015, '#CDE8D2', '#7A4B8C')}
<path d="M75 146h250v344H75z" fill="#CB6A4B"/><path d="M75 146h250v344H75z" fill="url(#bricks)"/><path d="M62 150 200 54l138 96z" fill="#5E5878"/><path d="M62 150 200 54l138 96-9 5L200 66 71 155z" fill="#FFFDF7"/><circle cx="200" cy="116" r="15" fill="#FFFDF7"/><circle cx="200" cy="116" r="10" class="pane"/>
<path d="M258 40h38v78l-38-26z" fill="#B5603F"/><path d="M254 34h46v11h-46z" fill="#93492E"/>
<rect x="112" y="172" width="176" height="128" rx="6" fill="#FFFDF7"/><rect x="121" y="181" width="158" height="110" class="room"/>
<g clip-path="url(#upwin)"><path d="M160 206c0-14 16-22 40-22s40 8 40 22v90h-80z" fill="#A8653F"/><g id="upJumbo"></g><path class="quilt" d="M136 268q64-16 128 0v30H136z" fill="#2FA59B"/><path class="quilt" d="M136 268q64-16 128 0v9q-64-16-128 0z" fill="#FFFDF7"/>
<g class="ted" transform="translate(162 278) scale(1.2)"><circle cx="-12" cy="-22" r="7" fill="#A8653F"/><circle cx="12" cy="-22" r="7" fill="#A8653F"/><circle r="16" cy="-12" fill="#C4804F"/><ellipse cy="10" rx="17" ry="15" fill="#C4804F"/><circle cx="-5" cy="-14" r="2.400" fill="#2B2350"/><circle cx="5" cy="-14" r="2.400" fill="#2B2350"/><ellipse cy="-7" rx="4.500" ry="3.500" fill="#E8B88A"/></g>
<path class="curt" d="M121 181h34c-2 48-8 78-34 110zM279 181h-34c2 48 8 78 34 110z" fill="#E85D4A"/><path class="curtshut" d="M121 181h80v110h-80zM199 181h80v110h-80z" fill="#C94638"/></g>
<rect x="102" y="297" width="196" height="11" rx="4" fill="#FFFDF7"/>
<g class="zzz" fill="#fff" font-family="Fredoka" font-weight="600"><text x="244" y="214" font-size="22">z</text><text x="258" y="194" font-size="30">z</text><text x="277" y="168" font-size="40">z</text></g>
${sash(100, 352, 84, 78)}<path d="M100 352h84v14q-42 16-84 0z" fill="#FFFDF7" opacity=".9"/>
<path d="M216 336h80v154h-80z" fill="#FFFDF7"/><path d="M225 346h62v144h-62z" fill="#F2B632"/><path d="M232 384a24 24 0 0 1 48 0z" class="pane"/><path d="M256 360v24M239 367l17 17M273 367l-17 17" stroke="#FFFDF7" stroke-width="3"/><path d="M233 396h20v28h-20zM259 396h20v28h-20zM233 442h20v36h-20zM259 442h20v36h-20z" fill="#DDA01E"/><rect x="245" y="429" width="22" height="7" rx="3" fill="#FFFDF7"/><circle cx="280" cy="434" r="3.500" fill="#A8653F"/><path d="M206 488h100v9H206z" fill="#E6E3F0"/>
<path d="M-1400 488h3200v42h-3200z" class="lawn"/><g class="fence">${Array.from({ length: 13 }, (_, k) => `<path d="M${2 + k * 16.500} 494v-24l5-6 5 6v24z"/>`).join('')}<path d="M-4 474h214v5H-4z"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${304 + k * 16.500} 494v-24l5-6 5 6v24z"/>`).join('')}<path d="M302 474h100v5H302z"/></g>
<path d="M216 496h80l16 36H200z" fill="#EFE4D2"/><path d="M210 512h92" stroke="#D9CCB6" stroke-width="3"/><g id="garden"></g></g>
<g id="park">${PARK}</g>
<path d="M-1400 -900h3200v1430h-3200z" class="shade"/><g id="stars"></g><g class="moon"><path d="M352 2a28 28 0 1 0 27 36 24 24 0 0 1-27-36z" fill="#FFF3C4"/></g><path d="M-1400 530h3200v28h-3200z" class="pave"/><path d="M-1400 556h3200v8h-3200z" class="kerb"/><path d="M-1400 564h3200v900h-3200z" class="tar"/><path d="M-1400 622h3200" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-dasharray="34 26"/>
<g id="outJumbo"></g><g id="outBus"></g>
</svg>`;
const STREET_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="bricks" width="28" height="20" patternUnits="userSpaceOnUse"><path d="M0 1h28M0 11h28M7 1v10M21 11v10" stroke="#B65A3D" stroke-width="2"/></pattern><clipPath id="upwin"><rect x="121" y="181" width="158" height="110"/></clipPath></defs></svg>`;
