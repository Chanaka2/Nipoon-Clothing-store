(() => {
  const STORAGE_KEYS = {
    hero: "nipoon_hero_slides_v1",
    vouchers: "nipoon_vouchers_v1",
    cards: "nipoon_promo_cards_v1"
  };

  const sb = (window.supabase && window.SUPABASE_URL && window.SUPABASE_ANON_KEY)
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY)
    : null;

  async function readKey(key) {
    if (sb) {
      const { data, error } = await sb
        .from("site_settings")
        .select("value")
        .eq("key", key)
        .maybeSingle();
      if (!error && data && data.value != null) return data.value;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS[key]);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function renderHero(slides) {
    const wrap = document.getElementById("heroSlides");
    const dotsWrap = document.getElementById("heroDots");
    if (!wrap || !Array.isArray(slides)) return;

    const activeSlides = slides.filter((s) => s.active !== false && s.src);
    if (!activeSlides.length) return;

    let current = 0;
    const render = () => {
      wrap.innerHTML = activeSlides.map((s, i) => {
        const media = s.type === "video"
          ? `<video src="${s.src}" poster="${s.poster || ""}" muted loop playsinline autoplay></video>`
          : `<img src="${s.src}" alt="Hero slide ${i + 1}">`;
        return `<div class="hero-slide ${i === current ? "is-active" : ""}" style="display:${i === current ? "block" : "none"}">${s.link ? `<a href="${s.link}">${media}</a>` : media}</div>`;
      }).join("");

      if (dotsWrap) {
        dotsWrap.innerHTML = activeSlides.map((_, i) =>
          `<button type="button" data-dot="${i}" aria-pressed="${i === current}">${i + 1}</button>`
        ).join("");
        dotsWrap.querySelectorAll("[data-dot]").forEach((btn) => {
          btn.addEventListener("click", () => { current = Number(btn.dataset.dot); render(); });
        });
      }
    };

    document.getElementById("heroPrev")?.addEventListener("click", () => {
      current = (current - 1 + activeSlides.length) % activeSlides.length;
      render();
    });
    document.getElementById("heroNext")?.addEventListener("click", () => {
      current = (current + 1) % activeSlides.length;
      render();
    });

    render();
  }

  function renderCards(cards) {
    if (!cards) return;
    Object.entries(cards).forEach(([key, cfg]) => {
      const img = document.querySelector(`[data-promo-img="${key}"]`);
      const title = document.querySelector(`[data-promo-title="${key}"]`);
      const sub = document.querySelector(`[data-promo-sub="${key}"]`);
      if (img && cfg.image) img.src = cfg.image;
      if (title && cfg.title != null) title.textContent = cfg.title;
      if (sub && cfg.subtext != null) sub.textContent = cfg.subtext;
    });
  }

  function initVouchers(vouchers) {
    const chips = document.getElementById("promoVoucherChips");
    const input = document.getElementById("promoCodeInput");
    const btn = document.getElementById("promoApplyBtn");
    const msg = document.getElementById("promoMessage");
    const list = Array.isArray(vouchers) ? vouchers.filter((v) => v.active !== false) : [];

    if (chips) {
      chips.innerHTML = list.map((v) =>
        `<button type="button" class="voucher-chip" data-code="${v.code}">${v.code}</button>`
      ).join("");
      chips.querySelectorAll("[data-code]").forEach((chip) => {
        chip.addEventListener("click", () => {
          if (input) input.value = chip.dataset.code;
          btn?.click();
        });
      });
    }

    btn?.addEventListener("click", () => {
      const code = (input?.value || "").trim().toUpperCase();
      const found = list.find((v) => v.code === code);
      if (!found) {
        if (msg) msg.textContent = "Invalid or expired voucher code.";
        window.dispatchEvent(new CustomEvent("nipoon:voucher", { detail: null }));
        return;
      }
      if (msg) msg.textContent = `Applied ${found.code} (${found.type === "percent" ? found.discount + "% off" : "LKR " + found.discount + " off"})`;
      window.dispatchEvent(new CustomEvent("nipoon:voucher", { detail: found }));
    });
  }

  async function boot() {
    const [hero, cards, vouchers] = await Promise.all([
      readKey("hero"),
      readKey("cards"),
      readKey("vouchers")
    ]);
    renderHero(hero);
    renderCards(cards);
    initVouchers(vouchers);
  }

  boot();
})();
