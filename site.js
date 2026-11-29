// Shared behaviour: year, launch links, sale pricing and countdown.
(() => {
  document.querySelectorAll(".yr").forEach(e => e.textContent = new Date().getFullYear());

  // ---- launch links ("Opening soon" until config.js has them) ----
  const links = { "#book": "CUSHION_BOOKING", "#contact": "CUSHION_CONTACT" };
  const soon = a => { if (!a.dataset.orig) a.dataset.orig = a.textContent; a.textContent = "Opening soon. Follow us on Instagram"; a.classList.add("soon"); };
  document.addEventListener("click", e => {
    const buy = e.target.closest("[data-buy]");
    if (buy) {
      const url = (window.CUSHION_BUY || {})[buy.dataset.buy];
      if (url) { buy.href = url; return; }
      e.preventDefault(); soon(buy); return;
    }
    const a = e.target.closest("[data-soon]"); if (!a) return;
    const key = links[a.getAttribute("href")] || links[a.dataset.soon];
    const url = key && window[key];
    if (url) { a.href = key === "CUSHION_CONTACT" ? "mailto:" + url : url; return; }
    e.preventDefault(); soon(a);
  });

  // ---- sales: pick the one running now (or ?sale=<id>|off), fill prices, banner, countdown ----
  const P = window.CUSHION_PRICES || {};
  const sales = window.CUSHION_SALES || [];
  const q = new URLSearchParams(location.search).get("sale");
  const now = Date.now();
  const sale = q === "off" ? null
    : q ? sales.find(x => x.id === q)
    : sales.find(x => now >= Date.parse(x.start) && now <= Date.parse(x.end));
  const $$ = sel => document.querySelectorAll(sel);
  const usd = n => "$" + n;
  document.documentElement.classList.toggle("on-sale", !!sale);
  $$("[data-price]").forEach(el => { const k = el.dataset.price; el.textContent = usd(sale ? sale.prices[k] : P[k]); });
  $$("[data-was]").forEach(el => { const k = el.dataset.was; el.textContent = usd(k === "bundle" ? P.separate : P[k]); });
  $$("[data-save]").forEach(el => { if (sale) el.textContent = usd(P.separate - sale.prices.bundle); });
  $$("[data-sale-name]").forEach(el => { if (sale) el.textContent = sale.name; });
  $$("[data-from]").forEach(el => {
    const p = sale ? sale.prices : P;
    el.textContent = "from " + usd(Math.min(p.ccl, p.bank));
  });
  if (sale) {
    const end = Date.parse(sale.end);
    const endTxt = new Date(end).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York" }) + " ET";
    $$("[data-sale-end]").forEach(e => e.textContent = endTxt);
    const bar = document.getElementById("salebar");
    if (bar) { bar.querySelector("[data-bar-text]").textContent = sale.bar; bar.hidden = false; }
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      if (s === 0 && !q) { location.reload(); return; }
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); s %= 60;
      const t = q && end < Date.now() ? "preview" : `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
      $$("[data-countdown]").forEach(e => e.textContent = t);
    };
    tick(); setInterval(tick, 1000);
  }
})();
