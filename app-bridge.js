// Skilleaze CV app bridge. Runs only inside the iOS/Android app (user agent "SkilleazeCVApp").
// On the website it does nothing. The app is a Capacitor shell around this site (repo folder mobile/).
(function () {
  'use strict';
  if (window.__skAppBridge || !/SkilleazeCVApp/.test(navigator.userAgent)) return;
  window.__skAppBridge = true;

  var SITE = 'https://cvbuilder.skilleaze.com';
  var SCHEME = 'com.skilleaze.cvbuilder';
  var cap = function () { return window.Capacitor; };
  var plug = function (n) { var c = cap(); return c && c.Plugins ? c.Plugins[n] : null; };
  var native = function () { var c = cap(); return !!(c && c.isNativePlatform && c.isNativePlatform()); };
  var platform = function () { var c = cap(); return (c && c.getPlatform && c.getPlatform()) || (/Android/i.test(navigator.userAgent) ? 'android' : 'ios'); };

  var root = document.documentElement;
  root.classList.add('sk-app', 'sk-app-' + platform());

  // 1. No buying inside the app: hide prices, trial buttons and the pricing section.
  var css = [
    'html.sk-app #pricing,html.sk-app a[href*="#pricing"],html.sk-app a[href*="trial=1"],',
    'html.sk-app [data-sk-app-hide],html.sk-app .sk-app-hide{display:none!important}',
    'html.sk-app body{-webkit-tap-highlight-color:transparent}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'sk-app-css';
  st.textContent = css;
  (document.head || root).appendChild(st);

  // FAQ answers and lines that talk about prices or the paid trial are hidden too.
  var PRICE_RX = /free trial|\$\s?\d|per month|a month|\/ month|card needed|charged/i;
  function hidePriceTalk() {
    var q = document.querySelectorAll('details, .fine, .how span, [data-p2], [data-p2b], [data-p2o]');
    for (var i = 0; i < q.length; i++) {
      var el = q[i];
      if (el.tagName === 'DETAILS') { if (PRICE_RX.test(el.textContent || '')) el.style.display = 'none'; }
      else if (el.matches('[data-p2],[data-p2b],[data-p2o]')) { var p = el.closest('details,p,li,div'); if (p && p.id !== 'pricing') p.style.display = 'none'; }
      else if (PRICE_RX.test(el.textContent || '')) el.style.display = 'none';
    }
  }

  // Sticky trial bars and short price lines rendered by the builder.
  var BAR_RX = /\/\s?month|days free|free trial|cancel anytime/i;
  function hideBars() {
    if (!document.body) return;
    var SKIP = /^(SCRIPT|STYLE|TEXTAREA|TEMPLATE|NOSCRIPT|X-DC|HELMET|INPUT)$/;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hits = [];
    while ((n = w.nextNode())) {
      var pe = n.parentElement;
      if (!pe || !BAR_RX.test(n.nodeValue || '') || pe.isContentEditable) continue;
      if (SKIP.test(pe.tagName) || pe.closest('script,style,template,textarea,x-dc,helmet,[contenteditable]')) continue;
      if (!pe.getClientRects().length) continue;
      hits.push(pe);
    }
    hits.forEach(function (el) {
      if (!el || el.closest('[data-sk-app-hide]') || el.closest('#sk-app-note')) return;
      var x = el, box = null;
      for (var i = 0; x && x !== document.body && i < 7; i++, x = x.parentElement) {
        var pos = getComputedStyle(x).position;
        if (pos === 'fixed' || pos === 'sticky') { box = x; break; }
      }
      if (!box && (el.textContent || '').length < 160) box = el;
      if (!box) [].forEach.call(el.childNodes, function (t) {
        if (t.nodeType === 3 && BAR_RX.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/[^.!?]*(\/\s?month|days free|free trial|cancel anytime)[^.!?]*[.!?]?/gi, '');
      });
      if (box) box.setAttribute('data-sk-app-hide', '');
    });
  }

  // Checkout is replaced by a short note. Plans are not sold in the app.
  function note() {
    return new Promise(function (res) {
      var o = document.createElement('div');
      o.id = 'sk-app-note';
      o.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:rgba(3,8,24,.72);display:flex;align-items:center;justify-content:center;padding:22px;font-family:Lato,system-ui,sans-serif';
      o.innerHTML = '<div style="width:100%;max-width:400px;background:#0A1638;color:#E6ECF7;border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:26px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px">' +
        '<div style="font-size:19px;font-weight:900;color:#fff">Downloads need an active plan</div>' +
        '<div style="font-size:15px;line-height:1.5;opacity:.9">You can build, edit and check your CV for free here. To download, sign in with the Skilleaze account that has your plan, then tap download again.</div>' +
        '<button style="all:unset;cursor:pointer;align-self:flex-end;background:#fff;color:#042D7C;font-weight:900;border-radius:12px;padding:12px 22px">OK</button></div>';
      o.querySelector('button').onclick = function () { o.remove(); res(false); };
      document.body.appendChild(o);
    });
  }
  ['SKC_PAY', 'SKC_SUBSCRIBE'].forEach(function (k) {
    try { Object.defineProperty(window, k, { configurable: true, get: function () { return note; }, set: function () {} }); } catch (e) {}
  });

  // Buttons and links that start a paid trial are hidden.
  function fixLinks() {
    var a = document.querySelectorAll('a,button');
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute('href') || '';
      if (/[?&]trial=1/.test(h) || /free trial|start (my|your) trial|upgrade|buy now/i.test(a[i].textContent || '')) a[i].setAttribute('data-sk-app-hide', '');
    }
  }

  // 2. Google sign-in opens in the system browser (Google blocks sign-in inside app web views),
  //    then comes back to the app through SCHEME://auth and finishes on the page that started it.
  function patchClient(c) {
    if (!c || !c.auth || c.auth.__skApp) return c;
    var orig = c.auth.signInWithOAuth.bind(c.auth);
    c.auth.signInWithOAuth = function (args) {
      if (!native() || !plug('Browser')) return orig(args);
      args = args || {};
      var o = Object.assign({}, args.options || {});
      var back = location.pathname + location.search;
      try { var r = new URL(o.redirectTo || location.href, location.href); back = r.pathname + r.search; } catch (e) {}
      o.redirectTo = SITE + '/app-auth?next=' + encodeURIComponent(back);
      o.skipBrowserRedirect = true;
      return orig(Object.assign({}, args, { options: o })).then(function (r) {
        if (r && r.data && r.data.url) plug('Browser').open({ url: r.data.url, presentationStyle: 'popover' });
        return r;
      });
    };
    c.auth.__skApp = true;
    return c;
  }
  function patchSupabase() {
    var s = window.supabase;
    if (s && typeof s.createClient === 'function' && !s.__skApp) {
      var make = s.createClient;
      s.createClient = function () { return patchClient(make.apply(this, arguments)); };
      s.__skApp = true;
    }
  }
  patchSupabase();
  var tries = 0, iv = setInterval(function () { patchSupabase(); if (++tries > 60) clearInterval(iv); }, 250);

  function openAuthUrl(url) {
    if (!url || url.indexOf(SCHEME + '://') !== 0) return false;
    var u;
    try { u = new URL(url.replace(SCHEME + '://', 'https://app.local/')); } catch (e) { return false; }
    var B = plug('Browser'); if (B) try { B.close(); } catch (e) {}
    var next = u.searchParams.get('next') || '/ats-cv-builder';
    if (next.charAt(0) !== '/' || next.charAt(1) === '/') next = '/ats-cv-builder';
    var q = new URLSearchParams();
    ['code', 'error', 'error_description'].forEach(function (k) { var v = u.searchParams.get(k); if (v) q.set(k, v); });
    var dest = new URL(next, SITE);
    q.forEach(function (v, k) { dest.searchParams.set(k, v); });
    location.href = dest.toString() + (u.hash || '');
    return true;
  }

  // 3. PDF and Word downloads: save to the phone through the share sheet (Files, Drive, WhatsApp, email).
  var blobs = {};
  var mk = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (b) { var u = mk(b); try { if (b instanceof Blob) blobs[u] = b; } catch (e) {} return u; };
  function toB64(b) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(',')[1] || ''); };
      r.onerror = rej; r.readAsDataURL(b);
    });
  }
  function saveFile(href, name) {
    var F = plug('Filesystem'), S = plug('Share');
    if (!F || !S) return false;
    var get = blobs[href] ? Promise.resolve(blobs[href]) : fetch(href).then(function (r) { return r.blob(); });
    name = String(name || 'Skilleaze-CV').replace(/[\\/:*?"<>|]+/g, '_');
    get.then(toB64).then(function (data) {
      return F.writeFile({ path: name, data: data, directory: 'CACHE' });
    }).then(function (w) {
      return S.share({ title: name, dialogTitle: 'Save or send your file', files: [w.uri] });
    }).catch(function (e) {
      if (e && /cancel/i.test(String(e.message || e))) return;
      alert('Could not save the file. Please try again.');
    });
    return true;
  }
  var click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    var h = this.getAttribute('href') || '';
    if (native() && this.hasAttribute('download') && /^(blob:|data:)/.test(h) && saveFile(h, this.getAttribute('download'))) return;
    return click.apply(this, arguments);
  };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[download]');
    if (!a || !native()) return;
    var h = a.getAttribute('href') || '';
    if (/^(blob:|data:)/.test(h) && saveFile(h, a.getAttribute('download'))) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // 4. Native wiring: back button, status bar, deep links.
  function wire() {
    var App = plug('App');
    if (!App || wire.done) return;
    wire.done = true;
    App.addListener('appUrlOpen', function (d) { openAuthUrl(d && d.url); });
    if (App.getLaunchUrl) App.getLaunchUrl().then(function (d) {
      if (d && d.url && !sessionStorage.getItem('sk_app_launch_' + d.url)) { sessionStorage.setItem('sk_app_launch_' + d.url, '1'); openAuthUrl(d.url); }
    }).catch(function () {});
    App.addListener('backButton', function (d) {
      var open = document.querySelector('[aria-modal="true"],dialog[open]');
      if (d && d.canGoBack) history.back(); else if (!open) App.minimizeApp ? App.minimizeApp() : App.exitApp();
    });
    var SB = plug('StatusBar');
    if (SB) { try { SB.setStyle({ style: 'DARK' }); SB.setBackgroundColor && SB.setBackgroundColor({ color: '#042D7C' }); } catch (e) {} }
  }

  function ready() { hidePriceTalk(); fixLinks(); hideBars(); wire(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  window.addEventListener('load', ready);
  new MutationObserver(function () { clearTimeout(ready.t); ready.t = setTimeout(function () { hidePriceTalk(); fixLinks(); hideBars(); }, 120); })
    .observe(root, { childList: true, subtree: true });
})();
