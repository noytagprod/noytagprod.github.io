/* noytagprod.store/beat · one page per beat + list of all beats. 27 Dec 2026. Data: beats.json next to this file. No keys, no secrets. */
(async () => {
const base = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : '';
const root = document.getElementById('nt-beat'); if (!root) return;
const STORE = 'https://noytagprod.store/', IG = 'https://ig.me/m/noytag.prod', TG = 'https://t.me/Noytag_prod';
const LIC = {
  mp3: ['MP3', 30, 'MP3 file. Release it on all platforms, up to 100,000 streams and 100,000 video views.'],
  wav: ['WAV', 40, 'WAV file, best for uploading your song. No limit on streams.'],
  stems: ['Stems', 60, 'Drums, bass and melodies as separate tracks, plus the WAV.'],
  ex: ['Exclusive', 180, 'Stems and WAV. The beat leaves the store and is only yours.'] };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const q = new URLSearchParams(location.search), muted = q.get('mute') === '1';
const style = document.createElement('style');
style.textContent = `
#nt-beat{--v:#6534d6;--l:#8766F1;--g:#A6A0AA;color-scheme:dark;background:#0B0A0E;color:#EBEBEB;font:400 16px/1.45 "Rethink Sans",system-ui,sans-serif;min-height:100vh;text-align:left}
#nt-beat *{box-sizing:border-box;min-width:0;margin:0}
#nt-beat button,#nt-beat input{font:inherit;color:inherit;border:0;background:none;padding:0}#nt-beat button{cursor:pointer;text-align:left}
#nt-beat a{color:inherit;text-decoration:none}#nt-beat :focus-visible{outline:3px solid #B69CFF;outline-offset:2px}
#nt-beat [hidden]{display:none!important}
#nt-beat .w{max-width:1120px;margin:auto;padding:0 16px 56px}
#nt-beat header{display:flex;justify-content:space-between;align-items:center;height:60px}#nt-beat header img{height:30px;display:block}
#nt-beat header a:last-child{color:var(--g);padding:11px 0}
#nt-beat .top{display:grid;gap:18px}
#nt-beat .pic{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;width:100%;display:block}
#nt-beat .pic img,#nt-beat .pic iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}
#nt-beat .play{position:absolute;right:14px;bottom:14px;width:60px;height:60px;border-radius:50%;background:#EBEBEB;display:grid;place-items:center}
#nt-beat .play:after{content:"";border-left:19px solid #0B0A0E;border-block:12px solid transparent;margin-left:5px}
#nt-beat .yt{position:absolute;right:12px;top:12px;max-width:calc(100% - 24px);background:#0B0A0Ed9;color:#EBEBEB;border-radius:8px;padding:5px 9px;font-size:13px;line-height:1.3}
#nt-beat h1{font-size:clamp(34px,10vw,60px);line-height:1;font-weight:800;letter-spacing:-.02em;overflow-wrap:anywhere;color:#fff}
#nt-beat h1.long{font-size:clamp(25px,6.6vw,38px);line-height:1.12}
#nt-beat h2{font-size:22px;line-height:1.2;font-weight:700;color:#fff}
#nt-beat .g{color:var(--g)}#nt-beat .meta{margin-top:8px}
#nt-beat .lic{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:18px 0 10px}
#nt-beat .lic button{border:1px solid #ffffff2b;border-radius:12px;min-height:66px;text-align:center;font-size:14px;padding:8px 2px}
#nt-beat .lic b{display:block;font-size:20px;color:#fff}#nt-beat .lic .on{background:#1D0F29;border-color:var(--l);box-shadow:inset 0 0 0 1px var(--l)}
#nt-beat .what{min-height:47px;color:var(--g)}
#nt-beat .go{display:flex;align-items:center;justify-content:center;width:100%;min-height:58px;border-radius:12px;background:var(--v);color:#fff;font-weight:700;font-size:19px;margin-top:12px;padding:0 14px;text-align:center}
#nt-beat .go:hover{background:#7443e4}#nt-beat .go:active{transform:scale(.985)}
#nt-beat .n{font-size:14.5px;color:var(--g);margin-top:10px}#nt-beat .n a{color:#B69CFF;text-decoration:underline;text-underline-offset:3px}
#nt-beat .ask{background:#15121c;border-radius:14px;padding:16px;margin-top:12px}#nt-beat .ask p{margin:6px 0 0}
#nt-beat .ask .msg{background:#0B0A0E;border-radius:10px;padding:12px;margin-top:12px;color:#fff;user-select:all}
#nt-beat .ask .go.two{background:#1D0F29;box-shadow:inset 0 0 0 1px var(--l);margin-top:8px}
#nt-beat .all{margin-top:44px}#nt-beat .all input{width:100%;height:52px;border-radius:12px;background:#15121c;padding:0 16px;margin:14px 0 6px;font-size:16px;color:#fff}
#nt-beat .all input::placeholder{color:var(--g);opacity:1}
#nt-beat .r{display:flex;align-items:center;gap:14px;padding:10px 0;border-top:1px solid #ffffff14}
#nt-beat .r img{width:96px;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:#15121c;flex:none}
#nt-beat .r div{flex:1}#nt-beat .r b{display:block;font-size:17px;line-height:1.25;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#nt-beat .r span{display:block;color:var(--g);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nt-beat .r i{font-style:normal;color:#B69CFF;flex:none}
#nt-beat .r:hover b{color:#B69CFF}
#nt-beat .more{width:100%;min-height:52px;border-radius:12px;box-shadow:inset 0 0 0 1px #ffffff2b;text-align:center;margin-top:12px}
@media(min-width:860px){#nt-beat .w{padding:0 32px 80px}#nt-beat .top{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:40px;align-items:center;padding-top:20px}#nt-beat .list{display:grid;grid-template-columns:1fr 1fr;column-gap:40px}#nt-beat .all{margin-top:64px}}`;
document.head.append(style);
let B;
try { B = await (await fetch(base + 'beats.json')).json() } catch { root.innerHTML = `<div class="w"><p style="padding:40px 0">Beats did not load. <a class="g" href="${STORE}">Open the store</a></p></div>`; return }
const key = (q.get('b') || q.get('v') || '').toLowerCase(), beat = key && (B.find(b => b.s === key || b.v.toLowerCase() === key) || B.find(b => (b.o || []).includes(key)));   // o = old addresses of the same beat (its first video was deleted)
if (beat && key !== beat.s && key !== beat.v.toLowerCase()) { q.delete('v'); q.set('b', beat.s); history.replaceState(null, '', '?' + q) }
const show = beat && beat.n.length > 22 ? 'long' : '';
const meta = b => [b.b && b.b + ' BPM', b.k, b.t && b.t + ' type'].filter(Boolean).join(' · ');
const thumb = (b, s) => `https://i.ytimg.com/vi/${b.v}/${s}.jpg`;
const ga = (n, p) => { try { window.gtag && gtag('event', n, p) } catch { } };
// 30 Dec 2026: the cookie banner (iubenda) emptied the video of everyone who refused cookies = black window. Now: one line says it is YouTube BEFORE the click, the click = yes for this one video (data-cmp-ab on the iframe). Never drop the line while data-cmp-ab is there
const okYT = () => { try { return JSON.parse(decodeURIComponent(document.cookie.match(/_iub_cs-s?\d+=([^;]*)/)[1])).purposes[3] === true } catch { return false } };
const ext = beat && beat.e === 0;   // e:0 = YouTube forbids this video on other sites (embeddable off): the picture opens YouTube instead of a dead window
const note = ext ? 'Opens on YouTube' : okYT() ? '' : 'YouTube video, may set cookies';
let lic = 'mp3', asked = false;
const FACTS = false;   // 30 Dec 2026: lines «what you get for $30», WAV / stems prices, 2+1. New public text: true only after his ok
root.innerHTML = `<div class="w"><header><a href="${STORE}" aria-label="NOЎTAG, store"><img src="${base}logo.svg" alt="NOЎTAG"></a><a href="${STORE}#beats">Store</a></header>
${beat ? `<section class="top"><a class="pic" ${ext ? `href="https://www.youtube.com/watch?v=${beat.v}" target="_blank" rel="noopener"` : 'role="button" href="#play"'} aria-label="Play ${esc(beat.n)}${note ? ', ' + note : ''}"><img alt="" src="${thumb(beat, 'maxresdefault')}">${note ? `<span class="yt">${note}</span>` : ''}<span class="play"></span></a>
<div><h1 class="${show}">${esc(beat.n)}</h1><p class="g meta">${esc(meta(beat))}</p><div id="nt-buy"></div></div></section>` : key ? '<h1 class="long" style="padding-top:20px">This beat is not here any more</h1><p class="g meta">Find it by name or pick another one below.</p>' : ''}
<section class="all"><h2>${beat ? 'Similar beats' : 'All beats'}</h2><input type="search" placeholder="Name, artist or BPM" aria-label="Search beats"${beat ? ' hidden' : ''}><div class="list"></div><button class="more" hidden>Show more</button></section></div>`;
const $ = s => root.querySelector(s);
if (beat) {
  document.title = `${beat.n} | NOЎTAG`;
  const pic = $('.pic'), im = pic.querySelector('img'), low = () => { if (!im.dataset.l) { im.dataset.l = 1; im.src = thumb(beat, 'hqdefault') } };
  im.onerror = low; im.onload = () => { if (im.naturalWidth < 200) low() }; if (im.complete && im.naturalWidth < 200) low();
  pic.onclick = e => { if (ext) { ga('beat_play', { beat: beat.s }); return } e.preventDefault(); const d = document.createElement('div'); d.className = 'pic'; d.innerHTML = `<iframe data-cmp-ab="1" class="_iub_cs_skip" title="${esc(beat.n)}" allow="autoplay; encrypted-media; fullscreen" src="https://www.youtube-nocookie.com/embed/${beat.v}?autoplay=1&playsinline=1&rel=0${muted ? '&mute=1' : ''}"></iframe>`; pic.replaceWith(d); ga('beat_play', { beat: beat.s }) };
  const buy = () => {
    const el = $('#nt-buy');
    if (beat.c === 'sold') { el.innerHTML = `<p style="margin-top:18px">Sold as an exclusive, this one has an owner now.</p><a class="go" href="${IG}" target="_blank" rel="noopener">Ask for a similar beat</a>`; return }
    if (beat.u || beat.m) {   // one tap: BeatStars share-cart link, the mp3 lease of this beat is already in the cart, no marketplace fee
      el.innerHTML = `<a class="go" data-buy href="${beat.u ? `https://player.beatstars.com/?storeId=151097&load-shared-cart=CCGT${beat.u}PLAYERMR8191702151097` : `https://player.beatstars.com/?storeId=151097&trackId=${beat.i}`}">Buy MP3 lease · $30</a>
<p class="n">${beat.u ? 'Opens your cart with this beat in it. ' : ''}PayPal or card.${beat.c === 'sample' ? ' Contains a sample that is not cleared, you clear it before release.' : ''}</p>
${FACTS ? `<p class="n">You get the MP3 and the license: up to 100,000 streams, 10 years.</p>
<p class="n">Buy 2, get 1 free: <a href="${STORE}#beats">pick them in the store</a></p>
<p class="n">WAV $40, stems $60${beat.c ? '' : ', exclusive $180'}: <a href="${IG}" target="_blank" rel="noopener">write to me</a></p>` : `<p class="n">Need WAV, stems${beat.c ? '' : ' or the exclusive'}? <a href="${IG}" target="_blank" rel="noopener">Write to me</a></p>`}`;
      el.onclick = e => { if (e.target.closest('[data-buy]')) ga('beat_buy', { beat: beat.s, license: 'mp3', way: 'cart' }) };
      return;
    }
    const keys = Object.keys(LIC).filter(k => k !== 'ex' || !beat.c), L = LIC[lic], direct = beat.i && lic !== 'ex' && !(beat.x || []).includes(lic);   // x = licences this beat does not have on BeatStars
    const text = `yo, i want ${beat.n.length > 40 ? '"' + beat.n.slice(0, 60) + '"' : beat.n}${beat.b ? ' (' + beat.b + ' bpm)' : ''}, ${lic === 'ex' ? 'exclusive' : L[0] + ' lease'} $${L[1]}`;
    el.innerHTML = `<div class="lic" style="grid-template-columns:repeat(${keys.length},minmax(0,1fr))">${keys.map(k => `<button data-l="${k}" aria-pressed="${k === lic}" class="${k === lic ? 'on' : ''}">${LIC[k][0]}<b>$${LIC[k][1]}</b></button>`).join('')}</div>
<p class="what">${beat.c === 'sample' ? 'Contains a sample that is not cleared. You clear it before release.' : L[2]}</p>` + (direct
      ? `<a class="go" data-buy href="https://player.beatstars.com/?storeId=151097&trackId=${beat.i}" target="_blank" rel="noopener">Buy ${L[0]} · $${L[1]}</a><p class="n">Card or PayPal on BeatStars. Pick ${L[0]} there. Questions? <a href="${IG}" target="_blank" rel="noopener">Write to me</a></p>`
      : asked ? `<div class="ask"><b>Send me this message</b><p class="g">I reply with a payment link, then you get the files.</p><p class="msg">${esc(text)}</p><a class="go" href="${IG}" data-ig>Copy and open Instagram</a><a class="go two" href="${TG}" data-tg>Copy and open Telegram</a></div>`
      : `<a class="go" role="button" href="#get-${lic}" data-ask>${lic === 'ex' ? 'Ask for the exclusive' : 'Get ' + L[0]} · $${L[1]}</a><p class="n">You message me, I send the payment link and the files.</p>`);
    el.onclick = e => {
      const t = e.target.closest('button,a'); if (!t) return; const D = t.dataset; if ('ask' in D || 'ig' in D || 'tg' in D) e.preventDefault();
      if (D.l) { lic = D.l; buy(); el.querySelector(`[data-l=${lic}]`).focus({ preventScroll: true }) }
      else if ('buy' in D) ga('beat_buy', { beat: beat.s, license: lic, way: 'beatstars' });
      else if ('ask' in D) { asked = true; buy(); el.querySelector('.ask').scrollIntoView({ block: 'start', behavior: 'smooth' }); ga('beat_buy', { beat: beat.s, license: lic, way: 'message' }) }
      else if ('ig' in D || 'tg' in D) { try { navigator.clipboard.writeText(text).catch(() => { }) } catch { } window.open('ig' in D ? IG : TG, '_blank', 'noopener') }
    };
  };
  buy();
}
root.addEventListener('keydown', e => { if (e.key === ' ' && e.target.matches('a[role=button]')) { e.preventDefault(); e.target.click() } });
const inp = $('.all input'), list = $('.list'), more = $('.more'); let lim = 24;
const out = b => b.c !== 'sold' && (b.pv === 'public' || (b.d && Date.parse(b.d) < Date.now()));   // d = YouTube publish time
const pool = beat ? (beat.r || []).map(k => B.find(b => b.s === k)).filter(b => b && out(b)).slice(0, 4) : B.filter(out);   // r = same type, made by similar.py
if (beat && !pool.length) $('.all').hidden = true;
const draw = () => {
  const s = inp.value.trim().toLowerCase(), r = s ? pool.filter(b => (b.n + ' ' + b.t + ' ' + b.b + ' ' + b.k).toLowerCase().includes(s)) : pool;
  list.innerHTML = r.slice(0, lim).map(b => `<a class="r" href="?b=${encodeURIComponent(b.s)}${muted ? '&mute=1' : ''}"><img loading="lazy" alt="" src="${thumb(b, 'mqdefault')}"><div><b>${esc(b.n)}</b><span>${esc(meta(b))}</span></div><i>$30</i></a>`).join('') || '<p class="g" style="padding:14px 0">Nothing found. Try another name.</p>';
  more.hidden = r.length <= lim;
};
inp.oninput = () => { lim = 24; draw() }; more.onclick = () => { lim += 24; draw() }; draw();
})();
