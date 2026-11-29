// MCA true-cost calculator. Everything runs in the browser.
(() => {
  const $ = id => document.getElementById(id);
  const usd = n => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const usd2 = n => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const PER_YEAR = { daily: 252, weekly: 52, monthly: 12 };
  const PER_MONTH = { daily: 21, weekly: 52 / 12, monthly: 1 };

  // Periodic rate r where net = sum(pay / (1+r)^k), k = 1..n. Bisection on [0, 1].
  function periodicRate(net, pay, n) {
    if (pay * n <= net) return 0;
    let lo = 0, hi = 1;
    const pv = r => { let s = 0, d = 1; for (let k = 1; k <= n; k++) { d /= (1 + r); s += pay * d; } return s; };
    for (let it = 0; it < 200; it++) { const mid = (lo + hi) / 2; if (pv(mid) > net) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }

  function update() {
    const amt = +$("amt").value, fr = +$("fr").value, term = +$("term").value, fee = +$("fee").value || 0, freq = $("freq").value;
    const ok = amt > 0 && fr >= 1 && term > 0 && fee >= 0 && fee < amt;
    const set = (id, v) => { $(id).textContent = v; };
    if (!ok) { ["o-net", "o-back", "o-cost", "o-pay", "o-apr"].forEach(id => set(id, "–")); return; }
    const back = amt * fr, net = amt - fee;
    const n = Math.max(1, Math.round(term * PER_MONTH[freq]));
    const pay = back / n;
    const r = periodicRate(net, pay, n);
    const apr = r * PER_YEAR[freq] * 100;
    set("o-net", usd(net)); set("o-back", usd(back)); set("o-cost", usd(back - net));
    set("o-plabel", { daily: "Each business-day payment", weekly: "Each weekly payment", monthly: "Each monthly payment" }[freq] + ` (×${n})`);
    set("o-pay", usd2(pay));
    set("o-apr", apr >= 1000 ? "over 1,000%" : apr.toFixed(0) + "%");
  }

  $("calc").addEventListener("input", update);
  $("calc").addEventListener("submit", e => e.preventDefault());
  update();
  window.__cushionCalc = { periodicRate };   // exposed for tests
})();
