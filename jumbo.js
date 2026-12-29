'use strict';
/* Jumbo, cut from paper. Everything he can wear or hold is a group with data-w; wear(node, 'pj brush') shows the named ones and hides the rest.
   He stands on y = 290 of a 240 wide box, always facing the child. */

const BODY = 'M58 206C58 168 84 146 120 146s62 22 62 60c0 34-22 48-62 48s-62-14-62-48z';
const leg = (x, fill, top = 212, end = 286) => `<rect x="${x}" y="${top}" width="46" height="${end - top}" rx="20" fill="${fill}"/>`;
const legs = (fill, end) => leg(71, fill, 212, end) + leg(123, fill, 212, end);
const nails = (x, y) => `<g fill="#FFFDF7">${[-12, 0, 12].map(d => `<circle cx="${x + d}" cy="${y - Math.abs(d) / 8}" r="4.6"/>`).join('')}</g>`;
/* An arm hangs from the shoulder; the class on the picture turns it. A sleeve is the same line, a little thicker and shorter. */
const ARM = 'M70 182 42 224', SLEEVE = 'M71 180 49 213';
const sleeve = (w, stroke, cuff) => `<g data-w="${w}"><path d="${SLEEVE}" stroke="${stroke}" stroke-width="39"/>${cuff ? `<path d="M50.500 211 48 215" stroke="${cuff}" stroke-width="39" stroke-linecap="butt"/>` : ''}</g>`;
const arm = held => `<g fill="none" stroke-linecap="round"><path d="${ARM}" stroke="#8EA6EE" stroke-width="33"/><g fill="#FFFDF7" stroke="none"><circle cx="30" cy="225" r="4"/><circle cx="35" cy="234" r="4"/><circle cx="45" cy="238" r="4"/></g>
${sleeve('pjtop', 'url(#pjs)')}${sleeve('jumper', '#1E8255', '#166443')}${sleeve('coat', '#FFC42E', '#F0A500')}</g>${held}`;

const JUMBO = `<svg class="jb" viewBox="-30 -24 300 326" aria-hidden="true">
<ellipse class="jb-shade" cx="120" cy="289" rx="76" ry="9" fill="#2B2350" opacity=".16"/>
<g class="jb-all">
<g data-w="bag"><rect x="42" y="140" width="156" height="98" rx="34" fill="#B92F3A"/></g>
<path class="jb-tail" d="M178 226c22 2 30-12 32-28" fill="none" stroke="#7F97E6" stroke-width="8" stroke-linecap="round"/>
<g class="jb-legs">${legs('#7F97E6')}${nails(94, 280)}${nails(146, 280)}
<g data-w="pjlegs">${legs('url(#pjs)', 270)}</g><g data-w="trousers">${legs('#5C6480', 270)}<path d="M120 236v26" stroke="#4A5170" stroke-width="5"/></g>
<g data-w="shoes shoe1"><path d="M66 286c-3-14 6-22 28-22s31 8 28 22c0 4-3 6-7 6H73c-4 0-7-2-7-6z" fill="#2B2350"/><path d="M74 274h40" stroke="#6C62B0" stroke-width="7" stroke-linecap="round"/></g>
<g data-w="shoes"><path d="M118 286c-3-14 6-22 28-22s31 8 28 22c0 4-3 6-7 6h-42c-4 0-7-2-7-6z" fill="#2B2350"/><path d="M126 274h40" stroke="#6C62B0" stroke-width="7" stroke-linecap="round"/></g></g>
<path d="${BODY}" fill="#8EA6EE"/><ellipse cx="120" cy="208" rx="34" ry="28" fill="#B9C8F7"/>
<g clip-path="url(#jbbody)">
<g data-w="pants"><rect x="50" y="206" width="140" height="60" fill="#FFFDF7"/><rect x="50" y="204" width="140" height="9" fill="#E85D4A"/><g fill="#E85D4A"><circle cx="78" cy="226" r="4.500"/><circle cx="100" cy="236" r="4.500"/><circle cx="122" cy="224" r="4.500"/><circle cx="144" cy="236" r="4.500"/><circle cx="164" cy="225" r="4.500"/></g></g>
<g data-w="trousers"><rect x="50" y="210" width="140" height="60" fill="#5C6480"/><rect x="50" y="208" width="140" height="7" fill="#4A5170"/></g>
<g data-w="pjtop pjlegs"><rect x="50" y="222" width="140" height="50" fill="url(#pjs)"/></g>
<g data-w="pjtop"><rect x="50" y="140" width="140" height="92" fill="url(#pjs)"/><path d="M50 232h140" stroke="#C94638" stroke-width="3" opacity=".5"/></g>
<g data-w="jumper"><rect x="50" y="140" width="140" height="92" fill="#1E8255"/><rect x="50" y="224" width="140" height="10" fill="#166443"/></g>
</g>
<g data-w="jumper"><path d="M84 152l14 26 18-14zM156 152l-14 26-18-14z" fill="#FFFDF7"/></g>
<g data-w="coat"><path d="M56 206c0-40 26-61 64-61s64 21 64 61c0 20 2 34 6 46-22 7-46 9-70 9s-48-2-70-9c4-12 6-26 6-46z" fill="#FFC42E"/><path d="M50 250c22 8 46 10 70 10s48-2 70-10" fill="none" stroke="#F0A500" stroke-width="5"/><path d="M120 160v100" stroke="#F0A500" stroke-width="4"/><path d="M72 222h26M142 222h26" stroke="#F0A500" stroke-width="6" stroke-linecap="round"/><path d="M66 158q54 40 108 0l-6-14H72z" fill="#F0A500"/></g>
<g data-w="bag"><path d="M84 154c-4 20-4 44 0 66M156 154c4 20 4 44 0 66" fill="none" stroke="#E5484D" stroke-width="13" stroke-linecap="round"/></g>
<g data-w="book"><path d="M120 252c-14-9-34-10-52-6v-46c18-4 38-3 52 6 14-9 34-10 52-6v46c-18-4-38-3-52 6z" fill="#E5484D"/><path d="M120 246c-13-8-30-9-46-6v-40c16-3 33-2 46 6 13-8 30-9 46-6v40c-16-3-33-2-46 6z" fill="#FFFDF7"/><path d="M120 206v40" stroke="#D9D2C4" stroke-width="3"/><path d="M84 214c9-1 18 0 25 3M84 225c9-1 18 0 25 3" stroke="#C9C2E0" stroke-width="4" stroke-linecap="round" fill="none"/><path d="m144 208 4 9 9 1-7 6 2 10-8-5-9 5 2-10-7-6 10-1z" fill="#FFC42E"/></g>
<g data-w="card"><rect x="76" y="190" width="88" height="76" rx="14" fill="#FFFDF7"/><path d="m120 202 8 17 18 2-13 13 3 18-16-9-16 9 3-18-13-13 18-2z" fill="#FFC42E"/></g>
<g class="jb-head">
<g data-w="coat"><path d="M48 128c-2 34 30 50 72 50s74-16 72-50z" fill="#F0A500"/></g>
<g class="jb-ear jb-l"><ellipse cx="46" cy="101" rx="45" ry="53" fill="#2B2350" opacity=".13"/><ellipse cx="46" cy="96" rx="45" ry="53" fill="#7F97E6"/><ellipse cx="52" cy="98" rx="27" ry="34" fill="#FFB7C5"/></g>
<g class="jb-ear jb-r"><ellipse cx="194" cy="101" rx="45" ry="53" fill="#2B2350" opacity=".13"/><ellipse cx="194" cy="96" rx="45" ry="53" fill="#7F97E6"/><ellipse cx="188" cy="98" rx="27" ry="34" fill="#FFB7C5"/></g>
<circle cx="120" cy="103" r="67" fill="#2B2350" opacity=".13"/><circle cx="120" cy="98" r="67" fill="#9DB3F4"/>
<g data-w="neat"><path d="M106 34c-2-10 8-15 13-5 3-10 16-10 15 2" fill="none" stroke="#6F86D8" stroke-width="7" stroke-linecap="round"/></g>
<g data-w="messy"><path d="M100 38C90 26 84 20 76 18M110 34c-3-16-6-24-14-32M121 33c0-18 4-26 0-38M131 34c4-14 12-20 14-30M141 38c8-10 18-12 24-20" fill="none" stroke="#6F86D8" stroke-width="7" stroke-linecap="round"/></g>
<g data-w="mud" fill="#9A6A4B"><ellipse cx="66" cy="126" rx="9" ry="7"/><ellipse cx="80" cy="138" rx="6" ry="5"/><ellipse cx="172" cy="112" rx="6" ry="5"/><circle cx="96" cy="66" r="4.500"/></g>
<circle cx="72" cy="121" r="12" fill="#FF9DB0" opacity=".8"/><circle cx="168" cy="121" r="12" fill="#FF9DB0" opacity=".8"/>
<g class="jb-eyes"><circle cx="92" cy="94" r="9.500" fill="#2B2350"/><circle cx="148" cy="94" r="9.500" fill="#2B2350"/><circle cx="95.500" cy="90.500" r="3.200" fill="#fff"/><circle cx="151.500" cy="90.500" r="3.200" fill="#fff"/></g>
<path class="jb-shut" d="M82 94q10 8 20 0M138 94q10 8 20 0" fill="none" stroke="#2B2350" stroke-width="4.500" stroke-linecap="round"/>
<path class="jb-smile" d="M140 138q13 10 25-3" fill="none" stroke="#2B2350" stroke-width="4.500" stroke-linecap="round"/>
<path class="jb-yay" d="M72 132h32c0 14-7 21-16 21s-16-7-16-21z" fill="#5B2148"/><g class="jb-oh"><ellipse cx="154" cy="144" rx="10" ry="12" fill="#5B2148"/><ellipse cx="154" cy="151" rx="6" ry="4" fill="#FF7E93"/></g>
<g data-w="brush"><path d="M137 134h34c0 14-8 21-17 21s-17-7-17-21z" fill="#5B2148"/><path d="M139 134h30v7h-30z" fill="#FFFDF7"/></g>
<g class="jb-trunk tr-down"><path d="M120 113c0 31-3 52 3 64s23 13 31 2" fill="none" stroke="#2B2350" stroke-opacity=".13" stroke-width="31" stroke-linecap="round"/><path d="M120 109c0 31-3 52 3 64s23 13 31 2" fill="none" stroke="#8EA6EE" stroke-width="31" stroke-linecap="round"/><path d="M108 128h24M107 144h25M109 160h24" stroke="#7F97E6" stroke-width="4" stroke-linecap="round"/></g>
<g class="jb-trunk tr-up"><path d="M120 109c0 36 10 58 34 54s30-34 30-60c0-18 5-30 15-39" fill="none" stroke="#2B2350" stroke-opacity=".13" stroke-width="31" stroke-linecap="round" transform="translate(0 4)"/><path d="M120 109c0 36 10 58 34 54s30-34 30-60c0-18 5-30 15-39" fill="none" stroke="#8EA6EE" stroke-width="31" stroke-linecap="round"/><path d="M108 126h24M112 146l22-8M146 152l4 22M172 126l22 4" stroke="#7F97E6" stroke-width="4" stroke-linecap="round"/></g>
<g data-w="hairbrush"><path d="M206 66 178 46" stroke="#8C4A2F" stroke-width="12" stroke-linecap="round"/><path d="M186 38c4 6 2 13-4 14L142 40c-6-2-7-9-3-14z" fill="#A65B3B" transform="rotate(8 164 40)"/><path d="M140 44l38 13" stroke="#FFFDF7" stroke-width="9" stroke-dasharray="4 4" transform="rotate(8 164 40)"/></g>
<g data-w="foam" fill="#fff"><circle cx="140" cy="150" r="8"/><circle cx="152" cy="156" r="9"/><circle cx="165" cy="150" r="7"/></g>
<g data-w="beard" fill="#fff" stroke="#CFE6F5" stroke-width="2"><circle cx="78" cy="146" r="14"/><circle cx="98" cy="160" r="16"/><circle cx="142" cy="160" r="16"/><circle cx="163" cy="146" r="14"/><circle cx="120" cy="168" r="17"/><circle cx="120" cy="40" r="15"/><circle cx="103" cy="46" r="11"/><circle cx="138" cy="46" r="11"/></g>
<g data-w="hat"><g class="jb-hat"><path d="M62 70c0-40 24-60 58-60s58 20 58 60z" fill="#E5484D"/><path d="M84 66c2-26 12-42 22-52M156 66c-2-26-12-42-22-52M120 66V10" stroke="#C4353E" stroke-width="5" fill="none"/><rect x="55" y="56" width="130" height="23" rx="11.500" fill="#FFFDF7"/><circle cx="120" cy="4" r="16" fill="#FFFDF7"/></g></g>
<g data-w="panthat"><path d="M54 70c6-32 34-50 66-50s60 18 66 50c-10 12-26 14-38 6-8-12-48-12-56 0-12 8-28 6-38-6z" fill="#FFFDF7"/><path d="M55 72c8-34 34-52 65-52s57 18 65 52" fill="none" stroke="#E85D4A" stroke-width="9" transform="translate(0 -4)"/><g fill="#E85D4A"><circle cx="84" cy="56" r="4.500"/><circle cx="104" cy="44" r="4.500"/><circle cx="136" cy="44" r="4.500"/><circle cx="156" cy="56" r="4.500"/><circle cx="120" cy="58" r="4.500"/></g></g>
<g data-w="bowlhat"><path d="M66 62c0-34 22-52 54-52s54 18 54 52z" fill="#3B8FF0"/><rect x="58" y="54" width="124" height="14" rx="7" fill="#2A73CC"/><rect x="98" y="2" width="44" height="12" rx="6" fill="#2A73CC"/><path d="M84 68v16M156 68v24M140 68v10" stroke="#FFFDF7" stroke-width="8" stroke-linecap="round"/></g>
<g data-w="roll"><rect x="88" y="126" width="66" height="44" rx="10" fill="#FFFDF7"/><path d="M88 136h66M88 160h66" stroke="#DCD6EA" stroke-width="3"/><path d="M146 168c10 12 4 30 16 44l-20 8c-10-16-4-30-10-48z" fill="#FFFDF7"/><path d="M142 190l16-4M144 206l16-5" stroke="#DCD6EA" stroke-width="3"/></g>
<g data-w="flannel"><path d="M150 96c14-8 34-6 42 6 4 16 2 34-8 42-14 4-32 2-38-8-6-14-4-30 4-40z" fill="#5CC4B0"/><path d="M152 108c10-4 24-4 32 2M150 126c10-3 24-2 32 3" stroke="#3BA893" stroke-width="4" stroke-linecap="round" fill="none"/></g>
<g data-w="flannelhat"><path d="M58 34 164 12l22 58-34 8-8-8-10 14-76 14-18-28z" fill="#5CC4B0"/><path d="M66 46l100-21M72 82l106-22" stroke="#3BA893" stroke-width="5" stroke-linecap="round"/><path d="M170 84c0 9-12 9-12 0 0-5 6-12 6-12s6 7 6 12zM78 108c0 8-10 8-10 0 0-4 5-10 5-10s5 6 5 10z" fill="#BFE4FA"/></g>
</g>
<g class="jb-arm jb-al">${arm('<g data-w="suds" fill="#fff" stroke="#CFE6F5" stroke-width="2"><circle cx="34" cy="222" r="12"/><circle cx="48" cy="232" r="13"/><circle cx="30" cy="238" r="9"/></g><g data-w="handshoes" transform="rotate(38 42 224)"><path d="M14 244c-3-16 6-26 28-26s31 10 28 26c0 4-3 6-7 6H21c-4 0-7-2-7-6z" fill="#2B2350"/><path d="M22 232h40" stroke="#6C62B0" stroke-width="7" stroke-linecap="round"/></g>')}</g>
<g transform="translate(240) scale(-1 1)"><g class="jb-arm jb-ar">${arm(`<g data-w="suds" fill="#fff" stroke="#CFE6F5" stroke-width="2"><circle cx="34" cy="222" r="12"/><circle cx="48" cy="232" r="13"/><circle cx="30" cy="238" r="9"/></g>
<g data-w="handshoes" transform="rotate(38 42 224)"><path d="M14 244c-3-16 6-26 28-26s31 10 28 26c0 4-3 6-7 6H21c-4 0-7-2-7-6z" fill="#2B2350"/><path d="M22 232h40" stroke="#6C62B0" stroke-width="7" stroke-linecap="round"/></g>
<g class="held"><g data-w="brush"><path d="M40 226 82 262" stroke="#E5484D" stroke-width="10" stroke-linecap="round"/><path d="M76 268l14-16" stroke="#FFFDF7" stroke-width="13"/></g>
<g data-w="spoon"><path d="M40 226 72 254" stroke="#B7BED2" stroke-width="7" stroke-linecap="round"/><ellipse cx="80" cy="261" rx="14" ry="10" transform="rotate(41 80 261)" fill="#D3D8E6"/></g>
</g>`)}</g></g>
</g></svg>`;

/* Patterns the pictures share. They sit in the page once, because a pattern inside a hidden picture is not drawn. */
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<pattern id="pjs" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#FFF3E6"/><rect width="10" height="20" fill="#E85D4A"/></pattern>
<clipPath id="jbbody"><path d="${BODY}"/></clipPath></defs></svg>`;

function wear(node, what) {
  const on = new Set(what.split(' '));
  node.querySelectorAll('[data-w]').forEach(g => { g.style.display = g.dataset.w.split(' ').some(w => on.has(w)) ? '' : 'none'; });
}
