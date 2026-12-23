/* ---------- small shared helpers: icons, dialogs, toast, theme, seeded random ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const I = (d, z = 18) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { chev: '<path d="m6 9 6 6 6-6"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2 19 19M19 5l-2.8 2.8M7.8 16.2 5 19"/>', i: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>', ok: '<path d="m5 12 5 5 9-10"/>', no: '<path d="m6 6 12 12M18 6 6 18"/>', flag: '<path d="M5 21V4h12l-2 4 2 4H5"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>' };
const DAY = 864e5, BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const day0 = (t = Date.now()) => new Date(t).setHours(0, 0, 0, 0), plus = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
const tgl = t => { const d = new Date(t); return `${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`; }, jam = t => { const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`; };
const iso = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }, unIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
const diff = (a, b) => Math.round((day0(b) - day0(a)) / DAY), rel = t => { const n = diff(Date.now(), t); return n === 0 ? 'hari ini' : n === 1 ? 'besok' : n === -1 ? 'kemarin' : n > 0 ? `${n} hari lagi` : `${-n} hari lalu`; };
const sum = a => a.reduce((x, y) => x + y, 0), avg = a => a.length ? sum(a) / a.length : 0, num = n => Math.round(n).toLocaleString('id-ID'), rp = n => 'Rp ' + num(n);
const rnd = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hashS = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const badge = (t, c = 'grey') => `<span class="badge st-${c}"><i></i>${esc(t)}</span>`, opt = (L, v) => L.map(([k, l]) => `<option value="${esc(k)}" ${String(k) === String(v) ? 'selected' : ''}>${esc(l)}</option>`).join('');
const field = (l, inner, o = {}) => `<label class="field ${o.err ? 'err' : ''} ${o.w ? 'w' : ''}"><span class="${o.req ? 'req' : ''}">${l}</span>${inner}${o.err ? `<span class="em">${esc(o.err)}</span>` : o.hint ? `<span class="hint">${o.hint}</span>` : ''}</label>`;
const barRow = (l, pct, v, o = {}) => `<${o.href ? `a href="${o.href}"` : 'div'} class="hb"><span class="hl">${esc(l)}</span><span class="track"><i style="width:${Math.max(0, Math.min(100, pct))}%;${o.c ? `background:var(--h-${o.c})` : ''}"></i>${o.mark != null ? `<em style="left:${Math.min(100, o.mark)}%"></em>` : ''}</span><b>${v}</b></${o.href ? 'a' : 'div'}>`;
const empty = (t, d = '', b = '') => `<div class="empty"><b class="strong">${t}</b>${d ? `<p class="muted">${d}</p>` : ''}${b}</div>`;
// redraw a part without losing keyboard focus
const put = (el, h) => { const a = document.activeElement, k = el.contains(a) && a.dataset?.fk; el.innerHTML = h; if (k) el.querySelector(`[data-fk="${k}"]`)?.focus({ preventScroll: true }); };
let undoF = null, tT, pop = null;
const toast = (m, u) => { undoF = u || null; const e = $('#toast'); e.hidden = false; e.innerHTML = `<span>${esc(m)}</span>${u ? '<button class="link" data-act="undo">Urungkan</button>' : ''}`; clearTimeout(tT); tT = setTimeout(() => { e.hidden = true; }, 7000); };
const dlg = h => { const d = $('#dlg'); d.innerHTML = h; if (!d.open) d.showModal(); }, shut = () => $('#dlg').open && $('#dlg').close();
const parts = () => (location.hash.slice(1) || 'home').split('/');
const topBar = (name, logo, nav, right = '') => { const a = parts()[0]; put($('#top'), `<a class="logo" href="#home">${I(logo, 26)}${name}</a><nav id="nav" aria-label="Utama">${nav.map(([k, l, n, also = []]) => { const on = a === k || also.includes(a); return `<a href="#${k}" ${on ? 'class="on" aria-current="page"' : ''}>${l}${n ? `<span class="n">${n}</span>` : ''}</a>`; }).join('')}</nav><span class="sp"></span>${right}<div class="ddw"><button class="dd" data-act="pop" data-fk="set" aria-haspopup="true" aria-expanded="${!!pop}" aria-label="Pengaturan">${I(IC.gear)}${I(IC.chev, 14)}</button>${pop ? `<div class="pop" role="menu">${densMenu()}<div class="over" style="padding:6px 12px">Tampilan</div>${[['dark', 'Gelap'], ['light', 'Terang']].map(([k, l]) => `<button role="menuitemradio" aria-checked="${(S.theme || 'dark') === k}" data-act="theme" data-k="${k}">${l}</button>`).join('')}<div class="over" style="padding:6px 12px">Data</div><button role="menuitem" data-act="reset">Kembalikan contoh awal</button></div>` : ''}</div>`); };
const applyTheme = () => document.body.classList.toggle('light', S.theme === 'light');
const load = (key, seed, valid) => { try { const s = JSON.parse(localStorage.getItem(key)); if (s?.v === 1 && valid(s)) return s; } catch (e) { } return seed(); };
const keep = key => { try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) { } };
// every change goes through here: save, redraw, and offer undo
const edit = (m, f) => { const was = JSON.stringify(S); f(); save(); draw(); toast(m, () => { S = JSON.parse(was); save(); draw(); }); };
const baseActs = (seed) => ({
  pop: () => { pop = !pop; top_(); }, theme: b => { S.theme = b.dataset.k; pop = null; save(); applyTheme(); top_(); }, undo: () => { undoF?.(); undoF = null; $('#toast').hidden = true; }, shut,
  reset: () => { pop = null; const was = JSON.stringify(S), th = S.theme; S = { ...seed(), theme: th }; save(); location.hash = 'home'; draw(); toast('Contoh awal dikembalikan', () => { S = JSON.parse(was); save(); draw(); }); },
});
const start = ACT => {
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-act]'); if (b) { if (!b.disabled) ACT[b.dataset.act]?.(b); return; } if (pop && !e.target.closest?.('.pop')) { pop = null; top_(); } if (e.target === $('#dlg')) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { pop = null; top_(); } });
  applyTheme(); draw(); save();
};
