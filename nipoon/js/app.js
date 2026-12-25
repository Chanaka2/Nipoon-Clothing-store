/* ==========================================================================
   NIPOON CLOTHING | app.js
   - Hero slider (#heroSlides) driven by site_settings.hero_banners
   - VIP Welcome Card + Lightning Drops Card (data-promo-* attributes)
   - Promo vouchers (NIPOON15, WELCOME20, VIP25 by default)
   - Product colour gallery helpers (getActiveImage, renderPdpGallery)
   Every DOM lookup is guarded, so a missing element never throws.
   Storage: Supabase public.site_settings + localStorage fallback.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Settings keys ---------- */
  var TABLE = 'site_settings';
  var KEYS = {
    hero:     { db: 'hero_banners',   ls: 'nipoon_hero_banners'   },
    vouchers: { db: 'promo_vouchers', ls: 'nipoon_promo_vouchers' },
    banners:  { db: 'promo_banners',  ls: 'nipoon_promo_banners'  }
  };
  var LS_APPLIED = 'nipoon_applied_promo';

  /* ---------- Defaults ---------- */
  var DEFAULT_HERO = [
    { type: 'image', src: 'assets/images/hero-shein-archive.jpg', poster: '', alt: 'Shein Archive' },
    { type: 'image', src: 'assets/images/hero-gold-bundle.jpg',   poster: '', alt: 'Gold Bundle' },
    { type: 'video', src: 'assets/videos/hero-campaign.mp4',      poster: 'assets/images/hero-shein-archive.jpg', alt: 'Campaign video' }
  ];
  var DEFAULT_VOUCHERS = [
    { code: 'NIPOON15',  type: 'percent', value: 15, active: true },
    { code: 'WELCOME20', type: 'percent', value: 20, active: true },
    { code: 'VIP25',     type: 'percent', value: 25, active: true }
  ];
  var DEFAULT_BANNERS = {
    vip_welcome: {
      image: 'assets/images/vip-welcome.jpg',
      title: 'VIP Welcome',
      subtext: 'Join the VIP list for exclusive early access.'
    },
    lightning_drops: {
      image: 'assets/images/lightning-drops.jpg',
      title: 'Lightning Drops',
      subtext: 'Limited pieces. Gone in a flash.'
    }
  };

  /* ---------- Utilities ---------- */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ---------- Supabase client (flexible lookup) ---------- */
  var _client = null;
  function getClient() {
    if (_client) return _client;
    var cands = [window.supabaseClient, window.sb, window.supabase];
    for (var i = 0; i < cands.length; i++) {
      if (cands[i] && typeof cands[i].from === 'function') { _client = cands[i]; return _client; }
    }
    var cfg = window.NIPOON_CLOUD || window.CLOUD_CONFIG || window.cloudConfig || window.CLOUD || {};
    var url = cfg.supabaseUrl || cfg.SUPABASE_URL || cfg.url || window.SUPABASE_URL;
    var key = cfg.supabaseAnonKey || cfg.SUPABASE_ANON_KEY || cfg.anonKey || cfg.key || window.SUPABASE_ANON_KEY;
    if (url && key && window.supabase && typeof window.supabase.createClient === 'function') {
      try { _client = window.supabase.createClient(url, key); window.supabaseClient = _client; return _client; }
      catch (e) { /* ignore */ }
    }
    return null;
  }

  /* ---------- Load (localStorage first for instant paint, then Supabase) ---------- */
  function readLocal(k, fallback) {
    try {
      var raw = localStorage.getItem(k.ls);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return clone(fallback);
  }

  function fetchCloud(k, fallback) {
    var c = getClient();
    if (!c) return Promise.resolve(readLocal(k, fallback));
    return c.from(TABLE).select('value').eq('key', k.db).maybeSingle()
      .then(function (res) {
        if (!res.error && res.data && res.data.value) {
          try { localStorage.setItem(k.ls, JSON.stringify(res.data.value)); } catch (e) {}
          return res.data.value;
        }
        return readLocal(k, fallback);
      })
      .catch(function () { return readLocal(k, fallback); });
  }

  /* ==========================================================================
     HERO SLIDER
     ========================================================================== */
  var hero = { slides: [], index: 0, timer: null, signature: '' };

  function injectHeroStyles() {
    if (document.getElementById('nipoon-hero-style')) return;
    var st = document.createElement('style');
    st.id = 'nipoon-hero-style';
    st.textContent =
      '#heroSlides{position:relative;overflow:hidden}' +
      '#heroSlides .hero-slide{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;transition:opacity .6s ease;pointer-events:none}' +
      '#heroSlides .hero-slide.active{opacity:1;pointer-events:auto}' +
      '#heroSlides .hero-slide img,#heroSlides .hero-slide video{width:100%;height:100%;object-fit:cover;object-position:center;display:block}';
    document.head.appendChild(st);
  }

  function normalizeHero(list) {
    var arr = Array.isArray(list) && list.length ? list : DEFAULT_HERO;
    var out = arr.map(function (s) {
      return {
        type: s && s.type === 'video' ? 'video' : 'image',
        src: (s && s.src) || '',
        poster: (s && s.poster) || '',
        alt: (s && s.alt) || ''
      };
    }).filter(function (s) { return s.src; });
    return out.length ? out : clone(DEFAULT_HERO);
  }

  function showSlide(n) {
    var host = document.getElementById('heroSlides');
    if (!host) return;
    var nodes = host.querySelectorAll('.hero-slide');
    if (!nodes.length) return;
    hero.index = (n + nodes.length) % nodes.length;
    Array.prototype.forEach.call(nodes, function (node, i) {
      var active = i === hero.index;
      node.classList.toggle('active', active);
      node.setAttribute('aria-hidden', active ? 'false' : 'true');
      var v = node.querySelector('video');
      if (v) {
        if (active) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); }
      }
    });
    $all('#heroDots [data-dot]').forEach(function (d, i) {
      d.classList.toggle('active', i === hero.index);
      d.setAttribute('aria-current', i === hero.index ? 'true' : 'false');
    });
  }

  function startHeroTimer() {
    if (hero.timer) clearInterval(hero.timer);
    if (hero.slides.length < 2) return;
    hero.timer = setInterval(function () { showSlide(hero.index + 1); }, 6000);
  }

  function renderHero(list) {
    var host = document.getElementById('heroSlides');
    if (!host) return;
    var slides = normalizeHero(list);
    var sig = JSON.stringify(slides);
    if (sig === hero.signature) return; // nothing changed, avoid flicker
    hero.signature = sig;
    hero.slides = slides;
    injectHeroStyles();

    host.innerHTML = '';
    slides.forEach(function (s, i) {
      var wrap = document.createElement('div');
      wrap.className = 'hero-slide' + (i === 0 ? ' active' : '');
      wrap.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
      if (s.type === 'video') {
        var v = document.createElement('video');
        v.src = s.src;
        if (s.poster) v.poster = s.poster;
        v.muted = true;
        v.defaultMuted = true;
        v.loop = true;
        v.autoplay = i === 0;
        v.playsInline = true;
        v.preload = 'metadata';
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        v.setAttribute('aria-label', s.alt || 'Hero video');
        wrap.appendChild(v);
      } else {
        var img = document.createElement('img');
        img.src = s.src;
        img.alt = s.alt || '';
        if (i > 0) img.loading = 'lazy';
        wrap.appendChild(img);
      }
      host.appendChild(wrap);
    });

    var dots = document.getElementById('heroDots');
    if (dots) {
      dots.innerHTML = '';
      slides.forEach(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-dot', String(i));
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        if (i === 0) b.className = 'active';
        dots.appendChild(b);
      });
    }

    hero.index = 0;
    showSlide(0);
    startHeroTimer();
  }

  function wireHeroControls() {
    var prev = document.getElementById('heroPrev');
    var next = document.getElementById('heroNext');
    var dots = document.getElementById('heroDots');
    if (prev) prev.addEventListener('click', function () { showSlide(hero.index - 1); startHeroTimer(); });
    if (next) next.addEventListener('click', function () { showSlide(hero.index + 1); startHeroTimer(); });
    if (dots) dots.addEventListener('click', function (e) {
      var d = e.target.closest('[data-dot]');
      if (!d) return;
      showSlide(+d.getAttribute('data-dot'));
      startHeroTimer();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (hero.timer) clearInterval(hero.timer); }
      else startHeroTimer();
    });
  }

  /* ==========================================================================
     VIP WELCOME CARD + LIGHTNING DROPS CARD
     Markup hooks:  data-promo-img="vip_welcome|lightning_drops"
                    data-promo-title="..."   data-promo-sub="..."
     ========================================================================== */
  function applyBanners(b) {
    Object.keys(DEFAULT_BANNERS).forEach(function (k) {
      var d = Object.assign({}, DEFAULT_BANNERS[k], (b && b[k]) || {});
      $all('[data-promo-img="' + k + '"]').forEach(function (el) { if (d.image) el.src = d.image; });
      $all('[data-promo-title="' + k + '"]').forEach(function (el) { el.textContent = d.title; });
      $all('[data-promo-sub="' + k + '"]').forEach(function (el) { el.textContent = d.subtext; });
    });
  }

  /* ==========================================================================
     PROMO VOUCHERS
     ========================================================================== */
  function describeVoucher(v) {
    return v.type === 'percent' ? v.value + '% off' : v.value + ' off';
  }

  var PROMO = {
    vouchers: [],
    find: function (code) {
      var c = String(code || '').trim().toUpperCase();
      if (!c) return null;
      for (var i = 0; i < this.vouchers.length; i++) {
        var v = this.vouchers[i];
        if (v.active && String(v.code).toUpperCase() === c) return v;
      }
      return null;
    },
    discount: function (code, subtotal) {
      var v = this.find(code);
      var base = Number(subtotal) || 0;
      if (!v) return 0;
      var amt = v.type === 'percent' ? base * (Number(v.value) / 100) : Number(v.value);
      return Math.min(base, Math.max(0, amt));
    },
    applied: function () {
      try { return localStorage.getItem(LS_APPLIED) || ''; } catch (e) { return ''; }
    }
  };
  window.NIPOON_PROMO = PROMO;

  function renderVoucherChips() {
    var box = document.getElementById('promoVoucherChips');
    if (!box) return;
    box.innerHTML = '';
    PROMO.vouchers.filter(function (v) { return v.active; }).forEach(function (v) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'promo-chip';
      chip.setAttribute('data-code', v.code);
      chip.title = describeVoucher(v);
      chip.textContent = v.code;
      box.appendChild(chip);
    });
  }

  function wirePromoInput() {
    var input = document.getElementById('promoCodeInput');
    var btn = document.getElementById('promoApplyBtn');
    var msg = document.getElementById('promoMessage');
    var chips = document.getElementById('promoVoucherChips');

    function say(text, ok) {
      if (!msg) return;
      msg.textContent = text;
      msg.style.color = ok ? '#1a7f37' : '#b42318';
    }

    function apply(code) {
      var v = PROMO.find(code);
      if (v) {
        try { localStorage.setItem(LS_APPLIED, v.code); } catch (e) {}
        if (input) input.value = v.code;
        say(v.code + ' applied: ' + describeVoucher(v) + '.', true);
        document.dispatchEvent(new CustomEvent('nipoon:promo-applied', { detail: v }));
      } else {
        try { localStorage.removeItem(LS_APPLIED); } catch (e) {}
        say('That code is not valid.', false);
        document.dispatchEvent(new CustomEvent('nipoon:promo-cleared'));
      }
    }

    if (btn && input) {
      var saved = PROMO.applied();
      if (saved) input.value = saved;
      btn.addEventListener('click', function () { apply(input.value); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); apply(input.value); }
      });
    }
    if (chips) {
      chips.addEventListener('click', function (e) {
        var c = e.target.closest('[data-code]');
        if (!c) return;
        if (input) input.value = c.getAttribute('data-code');
        apply(c.getAttribute('data-code'));
      });
    }
  }

  /* ==========================================================================
     PRODUCT COLOUR GALLERY HELPERS
     products.colors = [{ name, hex, image }, ...]
     Skipped if your page already defines these globals.
     ========================================================================== */
  var state = (window.state = window.state || {});
  state.selectedColors = state.selectedColors || {};

  if (typeof window.getActiveImage !== 'function') {
    window.getActiveImage = function (p) {
      if (!p) return '';
      var colors = Array.isArray(p.colors) ? p.colors : [];
      var sel = state.selectedColors[p.id];
      var c = null;
      for (var i = 0; i < colors.length; i++) { if (colors[i] && colors[i].name === sel) { c = colors[i]; break; } }
      if (!c) c = colors[0];
      return (c && c.image) || p.image || '';
    };
  }

  if (typeof window.renderPdpGallery !== 'function') {
    window.renderPdpGallery = function (p) {
      var thumbs = document.getElementById('pdpGalleryThumbs');
      var main = document.getElementById('pdpMainImage');
      if (!p || !thumbs) return;
      var colors = (Array.isArray(p.colors) ? p.colors : []).filter(function (c) { return c && c.image; });
      if (main) main.src = window.getActiveImage(p);
      thumbs.innerHTML = '';
      colors.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pdp-thumb' + (state.selectedColors[p.id] === c.name ? ' active' : '');
        b.setAttribute('aria-label', c.name || 'Colour');
        var im = document.createElement('img');
        im.src = c.image;
        im.alt = c.name || '';
        b.appendChild(im);
        b.addEventListener('click', function () {

         state.selectedColors[p.id] = c.name;
          if (main) main.src = c.image;
          Array.prototype.forEach.call(thumbs.children, function (t) { t.classList.remove('active'); });
          b.classList.add('active');
        });
        thumbs.appendChild(b);
      });
    };
  }

  /* ==========================================================================
     INIT
     ========================================================================== */
  function init() {
    wireHeroControls();
    wirePromoInput();

    // 1) Instant paint from the local copy
    PROMO.vouchers = readLocal(KEYS.vouchers, DEFAULT_VOUCHERS);
    renderHero(readLocal(KEYS.hero, DEFAULT_HERO));
    applyBanners(readLocal(KEYS.banners, DEFAULT_BANNERS));
    renderVoucherChips();

    // 2) Refresh from Supabase
    fetchCloud(KEYS.hero, DEFAULT_HERO).then(renderHero);
    fetchCloud(KEYS.banners, DEFAULT_BANNERS).then(applyBanners);
    fetchCloud(KEYS.vouchers, DEFAULT_VOUCHERS).then(function (v) {
      PROMO.vouchers = Array.isArray(v) ? v : clone(DEFAULT_VOUCHERS);
      renderVoucherChips();
    });
  }

  // Live update when admin saves in another tab of the same browser
  window.addEventListener('storage', function (e) {
    if (e.key === KEYS.hero.ls)     renderHero(readLocal(KEYS.hero, DEFAULT_HERO));
    if (e.key === KEYS.banners.ls)  applyBanners(readLocal(KEYS.banners, DEFAULT_BANNERS));
    if (e.key === KEYS.vouchers.ls) {
      PROMO.vouchers = readLocal(KEYS.vouchers, DEFAULT_VOUCHERS);
      renderVoucherChips();
    }
  });

 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
