/* NOЎTAG beat shop front end. Prices here are for display only: the server decides. 21 Dec 2026 */
{
const TERMS = '2026-12-21';
const L = { mp3: ['MP3', 30, 'MP3 file. Up to 100,000 streams and 100,000 video views.', 'Files on screen and by email right after payment.'], wav: ['WAV', 40, 'WAV file, best quality for your release.', ''], stems: ['Stems', 60, 'Every instrument as its own track, plus the WAV.', ''], ex: ['Exclusive', 180, 'Stems and WAV. The beat leaves the shop and only you can use it.', ''] };
const LATER = 'Files by email within 24 hours after payment.';
const $ = q => document.querySelector(q), au = $('#au'), d = $('#d'), S = $('#d .s'), bar = $('#bar');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let B = [], cfg = null, cart = [], lic = 'mp3', ok = false, cur = null, busy = false, view = '', apple = null, google = null, sdk = null, msg = '';
const of = id => B.find(b => b.id == id), playing = () => cur && !au.paused;
const total = () => { const n = cart.length; return L[lic][1] * (lic == 'ex' ? n : n - Math.floor(n / 3)) };
const th = (b, t = 'button') => `<${t} class="th" ${t == 'button' ? `data-play="${b.id}" aria-label="Play ${esc(b.name)}"` : ''} style="background-image:url(${b.id}.jpg)">${t == 'button' ? '<i></i>' : ''}</${t}>`;

async function api(body) {
  const r = await fetch(SHOP_API, { method: 'POST', body: JSON.stringify(body) });   // text/plain on purpose: no CORS preflight
  const j = await r.json(); if (j.error) { const e = Error(j.error); e.pub = j.error; e.retry = j.retry; throw e } return j;
}
const script = src => new Promise((y, n) => { const s = document.createElement('script'); s.src = src; s.onload = y; s.onerror = () => n(Error(src)); document.head.append(s) });

function draw() {
  $('#list').innerHTML = B.map(b => `<div class="r ${cur == b.id && playing() ? 'on' : ''}">${th(b)}<button class="m" data-play="${b.id}"><b>${esc(b.name)}</b><span>${esc(b.type)}</span><span>${b.bpm} bpm</span></button><button class="buy ${cart.includes(b.id) ? 'in' : ''}" data-buy="${b.id}" aria-label="Buy ${esc(b.name)}">${cart.includes(b.id) ? 'In cart' : '<small>from</small> $30'}</button></div>`).join('');
  const b = cur && of(cur); bar.hidden = !b && !cart.length;
  bar.firstElementChild.innerHTML = cart.length ? `<div class="m"><b>${cart.length} beat${cart.length > 1 ? 's' : ''}</b><span>${cart.length % 3 == 2 && lic != 'ex' ? 'Pick one more, it is free' : 'Ready when you are'}</span></div><button class="buy" data-open>Pay $${total()}</button>` : b ? `<div class="${playing() ? 'on' : ''}" style="display:flex">${th(b)}</div><div class="m"><b>${esc(b.name)}</b><span>${esc(b.type)}</span></div><button class="buy" data-buy="${b.id}">Buy $30</button>` : '';
}
function sheet() {
  const n = cart.length; if (!n) { d.close(); return } view = 'cart';
  S.innerHTML = `<div class="t"><h2>Your beat${n > 1 ? 's' : ''}</h2><button class="x" data-x>Close</button></div>` +
    cart.map((id, i) => { const b = of(id), free = lic != 'ex' && i % 3 == 2; return `<div class="r">${th(b, 'span')}<div class="m"><b>${esc(b.name)}</b><span>${free ? 'Free with your deal' : esc(b.type)}</span></div><button class="x" data-rm="${b.id}" aria-label="Remove ${esc(b.name)}">Remove</button></div>` }).join('') +
    `<div class="lic">${Object.entries(L).map(([k, l]) => `<button class="${k == lic ? 'on' : ''}" data-l="${k}" aria-pressed="${k == lic}">${l[0]}<b>$${l[1]}</b></button>`).join('')}</div><p class="g">${L[lic][2]}</p>` +
    (lic != 'ex' ? `<button class="deal" data-more>${n % 3 == 2 ? '<b>Pick one more, it is free</b>' : n % 3 == 1 ? 'Add 2 more beats, <b>pay for 1</b>' : 'Your free beat is in. <b>Add more</b>'}</button>` : '') +
    `<div class="sum"><span>Total</span><span>$${total()}</span></div>
 <label class="ck"><input type="checkbox" id="ok" ${ok ? 'checked' : ''}><span>I accept the <a href="#" data-terms>license and terms</a>. Send my files now: I know that I lose the 14-day right to cancel once I get them.</span></label>
 <div class="msg" id="msg" role="alert" ${msg ? '' : 'hidden'}>${esc(msg)}</div>
 <div class="pay" id="pay"><div id="ap"></div><div id="gp"></div><div id="pp"></div><div id="cc"></div></div>
 <p class="n">No account needed. ${L[lic][3] || LATER}</p>`;
  if (!d.open) d.showModal(); buttons();
}
const say = t => { msg = t; const m = $('#msg'); if (m) { m.textContent = t; m.hidden = !t; if (t) m.scrollIntoView({ block: 'nearest' }) } };
const setBusy = v => { busy = v; for (const e of S.querySelectorAll('.lic,.deal,.r,.ck,#ap,#gp')) e.classList.toggle('wait', v) };
function agreed() {
  if (ok) return true;
  const c = $('.ck'); c.classList.remove('bad'); void c.offsetWidth; c.classList.add('bad'); c.scrollIntoView({ block: 'center' }); say('Tick the box above first, then pay.'); return false;
}
const snap = () => ({ items: [...cart], lic, amount: total().toFixed(2) });
async function create(s, method) {
  const o = await api({ a: 'create', items: s.items, lic: s.lic, accepted: ok, terms: TERMS, method });
  if (o.amount !== s.amount) { const e = Error('Price changed'); e.pub = 'The price has changed. Reload the page and try again.'; throw e } return o;
}
async function capture(o, extra = {}) {
  for (let i = 0; ; i++) try { return await api({ a: 'capture', id: o.id, key: o.key, ...extra }) }       // safe to repeat: the server charges once
  catch (e) { if (e.pub || i == 2) throw e; await new Promise(r => setTimeout(r, 1500 * (i + 1))) }
}
const fail = e => { console.error(e); setBusy(false); say(e.pub || 'The payment did not go through. Try again or pick another way to pay.') };

/* PayPal + card buttons are PayPal's own, Apple/Google show only where the phone supports them */
function buttons() {
  if (!cfg) return;
  if (!cfg.ready || !sdk) { say(sdk === false || !cfg.ready ? 'Checkout is closed right now. Come back a bit later.' : ''); return }
  let o;
  for (const [src, el, method, color] of [[paypal.FUNDING.PAYPAL, '#pp', 'paypal', 'gold'], [paypal.FUNDING.CARD, '#cc', 'card', 'black']]) {
    const b = paypal.Buttons({ fundingSource: src, style: { height: 54, borderRadius: 12, color, ...(method == 'paypal' ? { label: 'pay' } : {}) },
      onClick: (x, a) => agreed() ? (say(''), a.resolve()) : a.reject(),
      createOrder: async () => { setBusy(true); try { o = await create(snap(), method); return o.id } catch (e) { fail(e); throw e } },
      onApprove: async (x, a) => { wait(); try { const r = await capture(o); setTimeout(() => done(r)) } catch (e) { if (e.retry && a.restart) { unwait(); setBusy(false); say(e.pub); return a.restart() } back(e) } },
      onCancel: () => setBusy(false), onError: fail });
    if (b.isEligible()) b.render(el);
  }
  if (apple) { $('#ap').innerHTML = '<apple-pay-button buttonstyle="white" type="buy" locale="en"></apple-pay-button>'; $('#ap').firstChild.onclick = payApple }
  if (google) $('#gp').append(google.client.createButton({ buttonColor: 'white', buttonType: 'buy', buttonSizeMode: 'fill', buttonRadius: 12, buttonLocale: 'en', onClick: payGoogle }));
}
function payApple() {
  if (busy || !agreed()) return; say(''); const s = snap(), P = paypal.Applepay();
  const ses = new ApplePaySession(4, { countryCode: apple.countryCode, merchantCapabilities: apple.merchantCapabilities, supportedNetworks: apple.supportedNetworks, currencyCode: 'USD', requiredShippingContactFields: ['email', 'name'], requiredBillingContactFields: ['postalAddress'], total: { label: 'NOYTAG', type: 'final', amount: s.amount } });
  ses.onvalidatemerchant = e => P.validateMerchant({ validationUrl: e.validationURL, displayName: 'NOYTAG' }).then(r => ses.completeMerchantValidation(r.merchantSession)).catch(x => { ses.abort(); fail(x) });
  ses.oncancel = () => setBusy(false);
  ses.onpaymentauthorized = async e => {
    const c = e.payment.shippingContact || {};
    try {
      const o = await create(s, 'applepay');
      await P.confirmOrder({ orderId: o.id, token: e.payment.token, billingContact: e.payment.billingContact });
      const r = await capture(o, { email: c.emailAddress, name: [c.givenName, c.familyName].filter(Boolean).join(' ') });
      ses.completePayment(ApplePaySession.STATUS_SUCCESS); done(r);
    } catch (x) { ses.completePayment(ApplePaySession.STATUS_FAILURE); fail(x) }
  };
  setBusy(true); ses.begin();
}
let gs = null;
async function payGoogle() {
  if (busy || !agreed()) return; say(''); gs = snap(); setBusy(true);
  try {
    await google.client.loadPaymentData({ apiVersion: 2, apiVersionMinor: 0, allowedPaymentMethods: google.cfg.allowedPaymentMethods, merchantInfo: google.cfg.merchantInfo, emailRequired: true, callbackIntents: ['PAYMENT_AUTHORIZATION'],
      transactionInfo: { countryCode: google.cfg.countryCode || 'PL', currencyCode: 'USD', totalPriceStatus: 'FINAL', totalPrice: gs.amount, totalPriceLabel: 'Total' } });
  } catch (e) { setBusy(false); if (e.statusCode != 'CANCELED') fail(e) }
}
async function googleAuth(p) {
  try {
    const G = paypal.Googlepay(), o = await create(gs, 'googlepay'), r = await G.confirmOrder({ orderId: o.id, paymentMethodData: p.paymentMethodData });
    const info = ((p.paymentMethodData || {}).info || {}).billingAddress || {}, extra = { email: p.email, name: info.name };
    const fin = async () => { wait(); try { done(await capture(o, extra)) } catch (e) { back(e) } };
    if (r.status == 'PAYER_ACTION_REQUIRED') setTimeout(() => G.initiatePayerAction({ orderId: o.id }).then(fin, back)); // bank check opens after Google's sheet closes
    else if (r.status == 'APPROVED') await fin(); else throw Error('google ' + r.status);
    return { transactionState: 'SUCCESS' };
  } catch (e) { fail(e); return { transactionState: 'ERROR', error: { intent: 'PAYMENT_AUTHORIZATION', reason: 'OTHER_ERROR', message: 'Payment failed. Try again.' } } }
}
/* PayPal's buttons must stay in the page until its callback ends, so the sheet is hidden, not removed */
function wait() { view = 'wait'; S.classList.add('w8'); S.insertAdjacentHTML('beforeend', '<div class="wm"><h2>Getting your files</h2><p class="g">A few seconds. Keep this page open.</p></div>') }
function unwait() { view = 'cart'; S.classList.remove('w8'); $('.wm')?.remove() }
function back(e) { unwait(); fail(e) }
function done(r) {
  setBusy(false); S.classList.remove('w8'); view = 'done';
  if (r.pending) S.innerHTML = `<div class="t"><h2>Almost there</h2><button class="x" data-x>Close</button></div><p>${esc(r.message)}</p>`;
  else S.innerHTML = `<div class="t"><h2>It's yours</h2><button class="x" data-x>Close</button></div><p class="g">${esc(r.license)} license, $${esc(r.total)} paid. Order ${esc(r.order)}</p>` +
    r.items.map(i => `<h3>${esc(i.name)}</h3>` + (i.later ? '<p class="g">Files come by email within 24 hours.</p>' : i.links.filter(l => /^https:\/\/drive\.google\.com\//.test(l.u)).map(l => `<a class="dl" href="${esc(l.u)}" target="_blank" rel="noopener">Download ${esc(l.t)}</a>`).join(''))).join('') +
    `<p class="n">${r.mail ? 'We also emailed you the order' + (r.license == 'Exclusive' ? '. The signed contract follows within 24 hours.' : ' and your license. Check spam too.') : 'Save your order number and write to us to get the license by email.'}</p>`;
  if (!d.open) d.showModal(); cart = []; ok = false; msg = ''; draw();
}
function terms() {
  const s = cfg && cfg.seller || {}, who = [s.name, s.address, s.tax && 'Tax no. ' + s.tax, s.email].filter(Boolean).map(esc).join(', '); view = 'terms';
  S.innerHTML = `<div class="t"><h2>Terms</h2><button class="x" data-back>Back</button></div>
 <h3>Who sells</h3><p class="g">${who || 'NOЎTAG. Test shop: seller details are added before launch.'}</p>
 <h3>What you get</h3><p class="g">The files and rights of the license you picked, for 10 years, worldwide. Leases are non-exclusive: the same beat can be sold to other artists. MP3 covers up to 100,000 streams and 100,000 video views, WAV and Stems have no limit. Credit "Prod. by NOЎTAG". The song's publishing is shared 50/50. No Content ID registration. The full license comes with your order.</p>
 <h3>Price and payment</h3><p class="g">Prices are in US dollars and final. Every 3rd lease in an order is free. PayPal handles the payment, we never see your card.</p>
 <h3>Delivery</h3><p class="g">MP3: on screen and by email right after payment. Other files: at once if they are ready, otherwise by email within 24 hours.</p>
 <h3>Right to cancel</h3><p class="g">In the EU you normally have 14 days to cancel an online purchase. You ask us to deliver at once, so this right ends when you get the files. Until then you can cancel by email.</p>
 <h3>Something is wrong</h3><p class="g">Broken or wrong file? Write to us and we fix it or refund you. We answer complaints within 14 days. Your legal consumer rights stay in place.</p>
 <h3>Your data</h3><p class="g">We use your name and email to deliver the order and keep sales records. No newsletter unless you ask for it. <a href="https://www.iubenda.com/privacy-policy/57844855" target="_blank" rel="noopener">Privacy policy</a></p>`;
  if (!d.open) d.showModal();
}
document.addEventListener('click', e => {
  if (e.target == d && !busy && view != 'wait') return d.close();
  const t = e.target.closest('[data-play],[data-buy],[data-open],[data-x],[data-rm],[data-l],[data-more],[data-terms],[data-back],#how'); if (!t) return; const D = t.dataset;
  if (D.play) { if (cur == D.play && !au.paused) au.pause(); else { if (cur != D.play) { cur = D.play; au.src = cur + '.mp3' } au.play().catch(() => { }) } draw() }
  else if (D.buy) { if (!cart.includes(D.buy)) cart.push(D.buy); msg = ''; draw(); sheet() }
  else if ('open' in D) sheet(); else if ('x' in D || 'more' in D) { if (!busy) d.close() }
  else if (D.rm) { if (busy) return; cart = cart.filter(i => i != D.rm); draw(); sheet() }
  else if (D.l) { if (busy) return; lic = D.l; draw(); sheet() }
  else if ('terms' in D || t.id == 'how') { e.preventDefault(); if (!busy) terms() }
  else if ('back' in D) cart.length ? sheet() : d.close();
});
document.addEventListener('change', e => { if (e.target.id == 'ok') { ok = e.target.checked; if (ok) say('') } });
d.addEventListener('cancel', e => { if (busy || view == 'wait') e.preventDefault() });
for (const x of ['play', 'pause', 'ended']) au.addEventListener(x, draw);

(async () => {
  B = await (await fetch('beats.json')).json(); draw();
  try { cfg = await (await fetch(SHOP_API + '?a=config')).json() } catch { cfg = { ready: false } }
  $('#test').hidden = cfg.mode == 'live';
  if (cfg.off) { B = B.filter(b => !cfg.off.includes(b.id)); cart = cart.filter(of); draw() }
  if (cfg.ready) try {
    await script(window.SHOP_SDK || `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(cfg.clientId)}&currency=USD&intent=capture&components=buttons,applepay,googlepay,funding-eligibility&enable-funding=card&disable-funding=paylater`); sdk = true;
  } catch { sdk = false }
  if (d.open && view == 'cart') sheet();
  if (!sdk) return;
  await Promise.allSettled([
    (async () => { if (!window.ApplePaySession || !ApplePaySession.canMakePayments()) return; await script('https://applepay.cdn-apple.com/jsapi/1.latest/apple-pay-sdk.js'); const c = await paypal.Applepay().config(); if (c.isEligible) apple = c })(),
    (async () => { if (!paypal.Googlepay) return; if (!window.google?.payments) await script('https://pay.google.com/gp/p/js/pay.js'); const c = await paypal.Googlepay().config(); if (c.isEligible === false) return;
      const client = new window.google.payments.api.PaymentsClient({ environment: cfg.mode == 'live' ? 'PRODUCTION' : 'TEST', paymentDataCallbacks: { onPaymentAuthorized: googleAuth } });
      if ((await client.isReadyToPay({ apiVersion: 2, apiVersionMinor: 0, allowedPaymentMethods: c.allowedPaymentMethods })).result) google = { client, cfg: c } })()]);
  if (d.open && view == 'cart' && !busy) sheet();
})();
}
