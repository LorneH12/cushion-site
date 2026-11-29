// Launch links. Fill these in when the accounts exist; until then the buttons say "Opening soon".
// Public links only: never put keys or passwords here.
window.CUSHION_BOOKING = "";   // e.g. https://cal.com/cushion/funding-check
window.CUSHION_PROGRAM = "";   // Stripe payment link for the Program (only sent after a call)
window.CUSHION_CONTACT = "";   // business email, once the domain is live

// Ebook checkout links (Payhip product pages). The bundle is its own Payhip product.
window.CUSHION_BUY = {
  ccl: "",      // Credit Card Liquidation: Cashing In On Your Credit
  bank: "",     // How to Become the Bank
  bundle: ""    // Both ebooks
};

// Prices in US dollars. "separate" is what both books cost bought one by one (shown struck through on the bundle).
window.CUSHION_PRICES = { ccl: 29, bank: 27, bundle: 39, separate: 56 };

// Sales, in order. The site shows the one running now (by the visitor's clock) and goes back
// to regular prices when none is. Payhip prices or coupons must match each window.
// Preview any of them with ?sale=weekend, ?sale=cyber or ?sale=off.
window.CUSHION_SALES = [
  { id: "weekend", name: "Weekend flash sale",
    start: "2026-11-28T00:00:00-05:00", end: "2026-11-29T23:59:59-05:00",   // ends 11:59 pm ET Sunday
    prices: { ccl: 2, bank: 2, bundle: 3 },
    bar: "Weekend flash sale: every ebook just $2, both for $3. Ends tonight." },
  { id: "cyber", name: "Cyber Monday",
    start: "2026-11-30T00:00:00-05:00", end: "2026-11-30T23:59:59-05:00",   // ends 11:59 pm ET Monday
    prices: { ccl: 17, bank: 17, bundle: 24 },
    bar: "Cyber Monday: both ebooks for $24 (save $32)." }
];
