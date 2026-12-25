(() => {
  const DEFAULTS = {
    hero: [
      { type: "image", src: "assets/images/hero-1.jpg", poster: "", link: "#catalog", active: true }
    ],
    vouchers: [
      { code: "NIPOON10", discount: 10, type: "percent", active: true }
    ],
    cards: {
      vip_welcome: {
        image: "assets/images/vip-welcome.jpg",
        title: "VIP Welcome",
        subtext: "Extra savings on your first Nipoon Clothing order."
      },
      lightning_drops: {
        image: "assets/images/lightning-drops.jpg",
        title: "Lightning Drops",
        subtext: "Limited 220+ GSM & 300 GSM oversized drops."
      }
    }
  };

  const STORAGE_KEYS = {
    hero: "nipoon_hero_slides_v1",
    vouchers: "nipoon_vouchers_v1",
    cards: "nipoon_promo_cards_v1"
  };

  const sb = (window.supabase && window.SUPABASE_URL && window.SUPABASE_ANON_KEY)
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY)
    : null;

  let heroState = [];
  let voucherState = [];

  const el = (id) => document.getElementById(id);

  function setStatus(id, msg, kind = "") {
    const node = el(id);
    if (!node) return;
    node.textContent = msg;
    node.className = `admin-status ${kind}`.trim();
  }

  async function loadSetting(key, fallback) {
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
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return structuredClone(fallback);
  }

  async function saveSetting(key, value) {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
    if (!sb) return { cloud: false };
    const { error } = await sb
      .from("site_settings")
      .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });
    if (error) throw error;
    return { cloud: true };
  }

  function renderHero() {
    const list = el("heroList");
    list.innerHTML = "";
    heroState.forEach((slide, idx) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `
        <img class="thumb" src="${slide.type === "video" ? (slide.poster || "") : (slide.src || "")}" alt="">
        <select data-k="type">
          <option value="image" ${slide.type === "image" ? "selected" : ""}>Image</option>
          <option value="video" ${slide.type === "video" ? "selected" : ""}>Video</option>
        </select>
        <input type="text" class="grow" data-k="src" placeholder="Image or video URL/path" value="${slide.src || ""}">
        <input type="text" class="grow" data-k="poster" placeholder="Poster image (for video)" value="${slide.poster || ""}">
        <input type="text" class="narrow" data-k="link" placeholder="#link" value="${slide.link || ""}">
        <label class="chk"><input type="checkbox" data-k="active" ${slide.active !== false ? "checked" : ""}> Active</label>
        <button type="button" class="secondary" data-act="up" ${idx === 0 ? "disabled" : ""}>&uarr;</button>
        <button type="button" class="secondary" data-act="down" ${idx === heroState.length - 1 ? "disabled" : ""}>&darr;</button>
        <button type="button" class="danger" data-act="del">Remove</button>
      `;

      row.querySelectorAll("[data-k]").forEach((input) => {
        const sync = () => {
          const k = input.dataset.k;
          slide[k] = input.type === "checkbox" ? input.checked : input.value.trim();
          const thumb = row.querySelector(".thumb");
          thumb.src = slide.type === "video" ? (slide.poster || "") : (slide.src || "");
        };
        input.addEventListener("input", sync);
        input.addEventListener("change", sync);
      });

      row.querySelector('[data-act="up"]')?.addEventListener("click", () => {
        [heroState[idx - 1], heroState[idx]] = [heroState[idx], heroState[idx - 1]];
        renderHero();
      });
      row.querySelector('[data-act="down"]')?.addEventListener("click", () => {
        [heroState[idx + 1], heroState[idx]] = [heroState[idx], heroState[idx + 1]];
        renderHero();
      });
      row.querySelector('[data-act="del"]')?.addEventListener("click", () => {
        heroState.splice(idx, 1);
        renderHero();
      });

      list.appendChild(row);
    });
  }

  function renderVouchers() {
    const list = el("voucherList");
    list.innerHTML = "";
    voucherState.forEach((v, idx) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `
        <input type="text" class="narrow" data-k="code" placeholder="CODE" value="${v.code || ""}">
        <input type="number" class="narrow" data-k="discount" min="0" step="1" placeholder="Amt" value="${v.discount ?? 10}">
        <select data-k="type">
          <option value="percent" ${v.type === "percent" ? "selected" : ""}>% Off</option>
          <option value="fixed" ${v.type === "fixed" ? "selected" : ""}>LKR Off</option>
        </select>
        <label class="chk"><input type="checkbox" data-k="active" ${v.active !== false ? "checked" : ""}> Active</label>
        <button type="button" class="danger" data-act="del">Remove</button>
      `;

      row.querySelectorAll("[data-k]").forEach((input) => {
        const sync = () => {
          const k = input.dataset.k;
          if (input.type === "checkbox") v[k] = input.checked;
          else if (input.type === "number") v[k] = Number(input.value || 0);
          else v[k] = input.value.trim().toUpperCase();
        };
        input.addEventListener("input", sync);
        input.addEventListener("change", sync);
      });

      row.querySelector('[data-act="del"]')?.addEventListener("click", () => {
        voucherState.splice(idx, 1);
        renderVouchers();
      });

      list.appendChild(row);
    });
  }

  function fillCards(cards) {
    document.querySelectorAll(".promo-card-form").forEach((form) => {
      const key = form.dataset.card;
      const data = cards?.[key] || {};
      const imgInput = form.querySelector('[data-field="image"]');
      const titleInput = form.querySelector('[data-field="title"]');
      const subInput = form.querySelector('[data-field="subtext"]');
      const preview = form.querySelector(".promo-preview");

      imgInput.value = data.image || "";
      titleInput.value = data.title || "";
      subInput.value = data.subtext || "";

      const updatePreview = () => {
        const src = imgInput.value.trim();
        if (src) {
          preview.src = src;
          preview.style.display = "block";
        } else {
          preview.style.display = "none";
        }
      };
      imgInput.addEventListener("input", updatePreview);
      updatePreview();
    });
  }

  function readCards() {
    const out = {};
    document.querySelectorAll(".promo-card-form").forEach((form) => {
      const key = form.dataset.card;
      out[key] = {
        image: form.querySelector('[data-field="image"]').value.trim(),
        title: form.querySelector('[data-field="title"]').value.trim(),
        subtext: form.querySelector('[data-field="subtext"]').value.trim()
      };
    });
    return out;
  }

  async function init() {
    heroState = await loadSetting("hero", DEFAULTS.hero);
    voucherState = await loadSetting("vouchers", DEFAULTS.vouchers);
    const cards = await loadSetting("cards", DEFAULTS.cards);

    renderHero();
    renderVouchers();
    fillCards(cards);

    el("heroAdd").addEventListener("click", () => {
      heroState.push({ type: "image", src: "", poster: "", link: "#catalog", active: true });
      renderHero();
    });

    el("heroSave").addEventListener("click", async () => {
      try {
        const res = await saveSetting("hero", heroState);
        setStatus("heroStatus", res.cloud ? "Saved to Supabase." : "Saved locally (localStorage).", "ok");
      } catch (e) {
        setStatus("heroStatus", `Save failed: ${e.message}`, "err");
      }
    });

    el("heroReset").addEventListener("click", async () => {
      heroState = structuredClone(DEFAULTS.hero);
      renderHero();
      await saveSetting("hero", heroState);
      setStatus("heroStatus", "Reset to default.", "ok");
    });

    el("voucherAdd").addEventListener("click", () => {
      voucherState.push({ code: "", discount: 10, type: "percent", active: true });
      renderVouchers();
    });

    el("voucherSave").addEventListener("click", async () => {
      try {
        const cleaned = voucherState.filter((v) => v.code);
        const res = await saveSetting("vouchers", cleaned);
        setStatus("promoStatus", res.cloud ? "Vouchers saved to Supabase." : "Vouchers saved locally.", "ok");
      } catch (e) {
        setStatus("promoStatus", `Save failed: ${e.message}`, "err");
      }
    });

    el("voucherReset").addEventListener("click", async () => {
      voucherState = structuredClone(DEFAULTS.vouchers);
      renderVouchers();
      await saveSetting("vouchers", voucherState);
      setStatus("promoStatus", "Vouchers reset to default.", "ok");
    });

    el("bannersSave").addEventListener("click", async () => {
      try {
        const res = await saveSetting("cards", readCards());
        setStatus("promoStatus", res.cloud ? "Cards saved to Supabase." : "Cards saved locally.", "ok");
      } catch (e) {
        setStatus("promoStatus", `Save failed: ${e.message}`, "err");
      }
    });

    el("bannersReset").addEventListener("click", async () => {
      fillCards(DEFAULTS.cards);
      await saveSetting("cards", DEFAULTS.cards);
      setStatus("promoStatus", "Cards reset to default.", "ok");
    });
  }

  init();
})();
