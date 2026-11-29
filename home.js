// Cushion home: stage slider, lender-file switcher, 30-day agenda, entrances.
(() => {
  const $ = s => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const swap = (els, fn) => {            // 200ms crossfade
    if (reduce) { fn(); return; }
    els.forEach(e => e.classList.add("fade-out"));
    setTimeout(() => { fn(); els.forEach(e => e.classList.remove("fade-out")); }, 200);
  };

  // ---- stages ----
  const STAGES = [
    { clause: "First, see where you stand", note: "Nine questions show your funding tier and the three gaps lenders would see first.", score: 38, tier: "Build the foundation" },
    { clause: "Then set up the foundation", note: "An LLC, an EIN and a business bank account, with the same name and address everywhere lenders look.", score: 61, tier: "Almost there" },
    { clause: "Then build business credit", note: "A D-U-N-S number and vendor accounts that report, paid early, give the business a file of its own.", score: 79, tier: "Funding ready" },
    { clause: "Then meet lenders ready", note: "A profit & loss, three months of statements and a one-page plan. You decide who to talk to.", score: 94, tier: "Funding ready" }
  ];
  const range = $("#stage");
  if (range) {
    const clause = $("#stage-clause"), note = $("#stage-note");
    const setStage = (i, animate = true) => {
      const s = STAGES[i];
      const apply = () => { clause.textContent = s.clause; note.textContent = s.note; };
      animate ? swap([clause, note], apply) : apply();
      $("#file-score").textContent = s.score;
      $("#file-bar").style.width = s.score + "%";
      $("#file-tier").textContent = s.tier;
      document.querySelectorAll("#file-list li").forEach(li => li.classList.toggle("on", +li.dataset.at <= i));
      document.querySelectorAll(".h-stage-names li").forEach((li, k) => li.classList.toggle("on", k === i));
      range.style.setProperty("--fill", (i / 3 * 100) + "%");
    };
    range.addEventListener("input", () => setStage(+range.value));
    setStage(0, false);
  }

  // ---- lender file ----
  const DOCS = {
    pl: { color: "#F8CFDF", fact: "Lenders read profit, not just sales. A simple year-to-date P&L answers their first question.",
      html: `<h3>Profit &amp; loss</h3><p class="sub">Jan 1 to Nov 30, 2026 · example</p><table>
      <tr><td>Revenue</td><td>$142,600</td></tr><tr><td>Cost of goods</td><td>−$61,300</td></tr>
      <tr><td>Gross profit</td><td>$81,300</td></tr><tr><td>Operating expenses</td><td>−$52,900</td></tr>
      <tr class="tot"><td>Net profit</td><td>$28,400</td></tr></table>` },
    bank: { color: "#E1DDFB", fact: "Statements show real revenue. Sales that never reach the business account are invisible to a lender.",
      html: `<h3>Business bank statements</h3><p class="sub">Last three months · example</p><table>
      <tr><td>September deposits</td><td>$12,480</td></tr><tr><td>October deposits</td><td>$13,920</td></tr>
      <tr><td>November deposits</td><td>$14,150</td></tr><tr><td>Overdraft days</td><td>0</td></tr>
      <tr class="tot"><td>Average per month</td><td>$13,517</td></tr></table>` },
    plan: { color: "#FCE4EE", fact: "One page: what the money is for, how it earns, and how it gets repaid.",
      html: `<h3>One-page plan</h3><p class="sub">Example</p><ul>
      <li><b>Amount:</b> $18,000</li><li><b>For:</b> a second oven and three months of ingredients</li>
      <li><b>Why it pays:</b> doubles weekend capacity; wholesale orders waiting</li>
      <li><b>Repayment:</b> about $560 a month, about 4% of average deposits</li></ul>` },
    credit: { color: "#E7E3F8", fact: "A business credit file is separate from your personal score, and it's built one paid-early invoice at a time.",
      html: `<h3>Business credit file</h3><p class="sub">Example</p><table>
      <tr><td>D-U-N-S number</td><td>Issued</td></tr><tr><td>Vendor accounts reporting</td><td>4</td></tr>
      <tr><td>Paid early</td><td>11 of 11</td></tr><tr><td>Oldest account</td><td>7 months</td></tr></table>` },
    entity: { color: "#F2F0FB", fact: "The same legal name, address and phone on every filing. Mismatches slow approvals down.",
      html: `<h3>Entity papers</h3><p class="sub">Example checklist</p><table>
      <tr><td>LLC articles</td><td>Filed Mar 2026</td></tr><tr><td>EIN letter</td><td>On file</td></tr>
      <tr><td>Business licence</td><td>Current</td></tr><tr><td>Registered agent</td><td>Yes</td></tr></table>` }
  };
  const doc = $("#doc"), fact = $("#doc-fact"), shape = $(".h-pack-shape");
  const tabs = document.querySelectorAll(".h-pack-list [role=tab]");
  const showDoc = (k, animate = true) => {
    const d = DOCS[k];
    const apply = () => { doc.innerHTML = d.html; fact.textContent = d.fact; };
    animate ? swap([doc, fact], apply) : apply();
    shape.style.color = d.color;
    tabs.forEach(t => t.setAttribute("aria-selected", String(t.dataset.doc === k)));
  };
  tabs.forEach(t => t.addEventListener("click", () => showDoc(t.dataset.doc)));
  if (doc) showDoc("pl", false);

  // ---- 30-day agenda ----
  const D = [
    ["Wed Dec 2","Make your Money 2027 folder","List every account by name, no numbers"],["Thu Dec 3","Pull your credit reports","Free from all three bureaus"],
    ["Fri Dec 4","Dispute errors","File online and save the confirmation"],["Sat Dec 5","Know your net worth","Your January 1 baseline"],
    ["Sun Dec 6","Debt list, sorted by rate","Balance, APR, minimum, due date"],["Mon Dec 7","Separate business and personal","Open a business account if needed"],
    ["Tue Dec 8","Business snapshot","2026 revenue, expenses, money owed"],["Wed Dec 9","Subscription sweep","Three months of statements"],
    ["Thu Dec 10","Call one bill provider","Ask for a better rate"],["Fri Dec 11","Ask about your card APR","Call your highest-rate card"],
    ["Sat Dec 12","Find the fees","Overdraft, maintenance, late, ATM"],["Sun Dec 13","Autopay every minimum","A missed payment costs the most"],
    ["Mon Dec 14","Freeze your credit","Free at all three bureaus"],["Tue Dec 15","Lock down logins","Two-factor sign-in everywhere"],
    ["Wed Dec 16","Gather 2026 receipts","Photos, sorted by month"],["Thu Dec 17","Mileage and home office","Rebuild from your calendar"],
    ["Fri Dec 18","Contractor list for 1099s","Collect missing W-9s now"],["Sat Dec 19","Estimated taxes check","Plan the Jan 15 payment"],
    ["Sun Dec 20","Year-end retirement questions","Ask your plan or a planner before Dec 31"],["Mon Dec 21","Charity and medical receipts","In case you itemize"],
    ["Tue Dec 22","Book your tax help","Preparer or software"],["Wed Dec 23","Emergency fund check","Months of expenses saved"],
    ["Thu Dec 24","Insurance review","Gaps and duplicates"],["Fri Dec 25","Rest day","Write down one money win"],
    ["Sat Dec 26","Beneficiaries","Retirement and life insurance"],["Sun Dec 27","Holiday spending recap","Add it to your debt list"],
    ["Mon Dec 28","Business basics","Licences and matching details"],["Tue Dec 29","Write your 2027 budget","One page"],
    ["Wed Dec 30","Set three money goals","Save, pay off, build"],["Thu Dec 31","Lock in January","A monthly 30-minute money date"]
  ];
  const WEEKS = [["Week one","Dec 2–8",0,7],["Week two","Dec 9–15",7,14],["Week three","Dec 16–22",14,21],["Week four","Dec 23–31",21,30]];
  const weeksEl = $(".h-weeks"), days = $("#days");
  if (weeksEl && days) {
    const showWeek = w => {
      const [, , a, b] = WEEKS[w];
      days.innerHTML = D.slice(a, b).map(([t, x, n]) => `<div class="h-day"><time>${t}</time><div><b>${x}</b><span>${n}</span></div></div>`).join("");
      weeksEl.querySelectorAll("button").forEach((btn, k) => btn.setAttribute("aria-selected", String(k === w)));
    };
    WEEKS.forEach(([name, range], k) => {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "tab");
      b.innerHTML = `${name}<small>${range}</small>`; b.addEventListener("click", () => showWeek(k)); weeksEl.append(b);
    });
    // open on the current week during December 2026, otherwise week one
    const now = new Date(), start = new Date("2026-12-02T00:00:00");
    const w = Math.min(3, Math.max(0, Math.floor((now - start) / 864e5 / 7)));
    showWeek(now >= start ? w : 0);
  }

  // ---- entrances: heading, then text, then picture, staggered ----
  if (!reduce && "IntersectionObserver" in window) {
    const groups = document.querySelectorAll("main > section:not(.h-hero)");
    groups.forEach(sec => {
      const parts = sec.querySelectorAll("h2, h2 + p, .h-file, .h-tile, .h-doc, .h-day, details, .h-close-main, .h-close-side, .h-mark svg, .h-mark-name, .h-weeks, .h-reset-head .h-btn, .h-pack-list ul");
      parts.forEach((el, k) => { el.classList.add("rv"); el.style.transitionDelay = (k * 70) + "ms"; });
    });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.querySelectorAll(".rv").forEach(el => el.classList.add("in")); io.unobserve(e.target); }
    }), { threshold: .12 });
    groups.forEach(g => io.observe(g));
    // hero entrance
    document.querySelectorAll(".h-card-body > *, .h-panel").forEach((el, k) => {
      el.classList.add("rv"); el.style.transitionDelay = (k * 80) + "ms";
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
    });
  }
})();
