// Cushion Funding Check: runs entirely in the browser. Nothing is sent anywhere.
(() => {
  const Q = [
    { id: "time", q: "How long has your business been operating?", o: [
      ["Not started yet", 0], ["Under 6 months", 1], ["6–12 months", 2], ["1–2 years", 3], ["2+ years", 4]] ,
      gap: { max: 2, t: "Time in business", d: "Most lenders want 6–24 months of history. Use the time to build the other pieces so you're ready on day one." } },
    { id: "rev", q: "About how much does the business bring in a month?", hint: "Deposits into the business, before expenses.", o: [
      ["Under $5,000", 0], ["$5,000–$10,000", 1], ["$10,000–$25,000", 2], ["$25,000–$80,000", 3], ["Over $80,000", 4]],
      gap: { max: 1, t: "Steady revenue", d: "Lenders read your bank statements. Run every sale through one business account so your real revenue shows." } },
    { id: "entity", q: "How is the business set up?", o: [
      ["Not registered yet", 0], ["Sole proprietor / DBA", 1], ["LLC or corporation", 4]],
      gap: { max: 1, t: "Legal entity", d: "An LLC or corporation separates you from the business and is the first thing lenders check." } },
    { id: "bank", q: "Do you have an EIN and a business bank account?", o: [
      ["Neither yet", 0], ["One of them", 2], ["Both", 4]],
      gap: { max: 2, t: "EIN and business bank account", d: "The EIN is free from the IRS. A business account gives you the statements every lender asks for." } },
    { id: "credit", q: "Roughly where is your personal credit score?", hint: "A range is fine. This check never pulls your credit.", o: [
      ["Under 580", 0], ["580–649", 1], ["650–699", 2], ["700+", 4], ["I don't know", 1]],
      gap: { max: 1, t: "Personal credit", d: "New businesses lean on the owner's credit. Paying down card balances below 30% is often the fastest lift. Check your free reports at annualcreditreport.com." } },
    { id: "bizcredit", q: "Does the business have its own credit file?", hint: "For example a D-U-N-S number or vendor accounts that report.", o: [
      ["No", 0], ["Just started", 2], ["Yes, with accounts reporting", 4]],
      gap: { max: 0, t: "Business credit file", d: "A D-U-N-S number plus 3–5 vendor accounts that report payments builds a business score separate from yours." } },
    { id: "docs", q: "Could you hand a lender a profit & loss statement and 3 months of business bank statements today?", o: [
      ["No", 0], ["Some of it", 2], ["Yes", 4]],
      gap: { max: 2, t: "Lender document pack", d: "A simple P&L, 3–6 months of statements and a one-page plan cut approval time and improve offers." } },
    { id: "mca", q: "Has anyone offered you a cash advance paid back daily or weekly?", hint: "Often called an MCA or \"revenue-based funding\".", o: [
      ["No", 4], ["Yes, but I didn't take it", 3], ["Yes, I have one now", 1]], gap: null },
    { id: "need", q: "How much funding are you looking for?", o: [
      ["Under $10,000", 4], ["$10,000–$50,000", 3], ["$50,000–$150,000", 2], ["Over $150,000", 1]], gap: null }
  ];

  const $ = s => document.querySelector(s);
  const qbox = $("#qbox"), next = $("#next"), back = $("#back"), prog = $("#prog"), qcount = $("#qcount");
  const quiz = $("#quiz"), result = $("#result");
  const ans = {};
  let i = 0;

  function render() {
    const item = Q[i];
    qbox.innerHTML = "";
    const lg = document.createElement("legend"); lg.className = "sr"; lg.textContent = item.q; qbox.append(lg);
    const qp = document.createElement("p"); qp.className = "q"; qp.textContent = item.q; qp.setAttribute("aria-hidden", "true"); qbox.append(qp);
    if (item.hint) { const h = document.createElement("p"); h.className = "hint"; h.textContent = item.hint; qbox.append(h); }
    const wrap = document.createElement("div"); wrap.className = "opts";
    item.o.forEach(([label], k) => {
      const l = document.createElement("label"); l.className = "opt";
      const r = document.createElement("input"); r.type = "radio"; r.name = item.id; r.value = k;
      if (ans[item.id] === k) r.checked = true;
      r.addEventListener("change", () => { ans[item.id] = k; next.disabled = false; });
      l.append(r, document.createTextNode(label)); wrap.append(l);
    });
    qbox.append(wrap);
    qcount.textContent = `Question ${i + 1} of ${Q.length}`;
    prog.style.width = `${(i / Q.length) * 100}%`;
    back.style.visibility = i ? "visible" : "hidden";
    next.textContent = i === Q.length - 1 ? "See my result" : "Next";
    next.disabled = ans[item.id] === undefined;
  }

  function score() {
    let pts = 0, max = 0;
    Q.forEach(item => {
      if (item.id === "need") return;
      const top = Math.max(...item.o.map(o => o[1]));
      pts += item.o[ans[item.id]][1]; max += top;
    });
    let pct = Math.round((pts / max) * 100);
    const needPts = Q[8].o[ans.need][1];            // bigger asks need a stronger file
    if (needPts <= 2) pct = Math.max(0, pct - (3 - needPts) * 4);
    return pct;
  }

  function show() {
    const pct = score();
    const tier = pct >= 75 ? ["Funding ready", "You look ready to talk to lenders. A short readiness review makes sure your file shows it."]
      : pct >= 45 ? ["Almost there", "You have a real base. Two or three fixes could move you to better offers than a costly cash advance."]
      : ["Build the foundation", "Not yet, and that's normal. Most of what holds you back can be fixed in 60–90 days without borrowing a dollar."];
    const gaps = Q.filter(q => q.gap)
      .map(q => ({ ...q.gap, v: q.o[ans[q.id]][1] }))
      .filter(g => g.v <= g.max)
      .sort((a, b) => a.v - b.v).slice(0, 3);

    result.innerHTML = "";
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    result.append(el("p", "tier-name", tier[0]), el("p", null, tier[1]));
    const sc = el("div", "score"); const bar = el("div", "bar"); const fill = el("i"); fill.style.width = pct + "%"; bar.append(fill);
    sc.append(bar, el("b", null, pct + "/100")); result.append(sc);

    if (gaps.length) {
      result.append(el("h3", null, "What's holding you back"));
      const ul = el("ul", "gaps");
      gaps.forEach(g => { const li = el("li"); li.append(el("b", null, g.t), el("span", null, g.d)); ul.append(li); });
      result.append(ul);
    }
    if (ans.mca === 2) result.append(el("p", "alert", "You have a daily or weekly cash advance now. Before adding any new funding, add up what it really costs per year: we'll show you how on a free call. Avoid taking a second advance to pay the first."));

    const act = el("div", "actions");
    const a1 = el("a", "btn", pct >= 75 ? "Book a free readiness review" : "Book a free 20-min call"); a1.href = "#book"; a1.dataset.soon = "";
    const a2 = el("a", "btn ghost", "See the ebooks"); a2.href = "ebooks.html";
    const a3 = el("button", "btn ghost", "Retake"); a3.type = "button"; a3.addEventListener("click", reset);
    act.append(a1, a2, a3); result.append(act);
    result.append(el("p", "fine", "This is an estimate from your answers, not a credit decision or an offer. Lenders decide and set terms. Your answers stayed in your browser."));

    quiz.hidden = true; result.hidden = false; result.focus({preventScroll:true}); result.scrollIntoView({block:"start"});
  }

  function reset() { for (const k in ans) delete ans[k]; i = 0; result.hidden = true; quiz.hidden = false; render(); }

  next.addEventListener("click", () => { if (ans[Q[i].id] === undefined) return; if (i < Q.length - 1) { i++; render(); } else show(); });
  back.addEventListener("click", () => { if (i) { i--; render(); } });

  render();
})();
