/* ---------- data ---------- */
const money = n => "₹" + n.toLocaleString("en-IN", {minimumFractionDigits:2, maximumFractionDigits:2});
const data = {
  totalSales: 920.40, refunds: 0, revenueExGst: 780.00,
  orders: 1, toProcess: 0, customers: 1,
  products: 8, activeProducts: 8,
  districtHeads: 2, villageHeads: 3, activeDH: 2, activeVH: 3,
  pendingIncentives: 80.00, approvedUnpaid: 0, paid: 0,
  priceRequests: 1, lowStock: 0,
  sales30: [{d:"11-12", v:920.40}],
  districts: [{n:"Chennai", v:920.40}],
  villages: [{n:"Ambattur", v:920.40}]
};

const nav = [
  ["Overview", [["Dashboard","grid"]]],
  ["Catalogue", [["Products","box"],["Categories","list"],["Product Pricing","tag"],["DH / VH Incentives","coins"],["GST Rates","percent"],["Inventory","archive"]]],
  ["People", [["District Heads","userCog"],["Village Heads","users"],["Assignments","network"],["Districts & Villages","map"],["Customers","user"],["Referral Codes","ticket"],["Memberships","gift"]]],
  ["Sales", [["Orders","bag"],["Returns","undo"],["Payments","card"],["Invoices","file"]]],
  ["Approvals", [["Incentive Approval","badge"]]]
];

/* ---------- icons ---------- */
const P = {
  store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/><path d="M10 20v-5h4v5"/>',
  bell:'<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 004 0"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  grid:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  list:'<path d="M4 4v16h4M4 8h4M4 14h4"/><rect x="11" y="6" width="9" height="4" rx="1"/><rect x="11" y="14" width="9" height="4" rx="1"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  coins:'<circle cx="8" cy="8" r="5"/><path d="M16 9a5 5 0 11-5 7M6 8h4"/>',
  percent:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
  archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v12h14V8M10 12h4"/>',
  userCog:'<circle cx="8" cy="8" r="4"/><path d="M2 21a6 6 0 0110-4"/><circle cx="18" cy="17" r="2"/><path d="M18 12v1.5M18 20.5V22M13.5 17H15M21 17h1.5"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0114 0M17 4a4 4 0 010 8M22 21a6 6 0 00-4-5.6"/>',
  network:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
  ticket:'<path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v8a2 2 0 00-2 2H5a2 2 0 00-2-2z"/><path d="M13 6v12" stroke-dasharray="2 3"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8S9 8 8 6.5 9 3 12 8zm0 0s3 0 4-1.5S15 3 12 8z"/>',
  bag:'<path d="M5 3h14l1 5H4z"/><path d="M4 8v13h16V8M9 12a3 3 0 006 0"/>',
  undo:'<path d="M3 12a9 9 0 109-9 9 9 0 00-6.5 3L3 8"/><path d="M3 3v5h5"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  file:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  badge:'<circle cx="12" cy="12" r="9"/><path d="M9 9h6M9 12h6M10 9c3 0 4 3 0 4l4 3"/>',
  rupee:'<path d="M6 4h12M6 9h12M6 4c6 0 7 5 2 5M6 9c4 0 7 2 7 6l-7 5"/>',
  cart:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M17 5a3.5 3.5 0 010 7M21.5 20a6 6 0 00-3.5-5.4"/>',
  pkg:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8M7.5 5.5l9 5"/>',
  clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>'
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${P[n]||""}</svg>`;
const hydrate = () => document.querySelectorAll("[data-icon]").forEach(e => e.innerHTML = icon(e.dataset.icon));

/* ---------- sidebar ---------- */
const navEl = document.getElementById("nav");
nav.forEach(([group, items]) => {
  navEl.insertAdjacentHTML("beforeend", `<div class="group">${group}</div>`);
  items.forEach(([label, ic]) => {
    const a = document.createElement("a");
    a.tabIndex = 0;
    a.innerHTML = icon(ic) + label;
    if (label === "Dashboard") a.classList.add("active");
    const pick = () => {
      navEl.querySelectorAll("a").forEach(x => x.classList.remove("active"));
      a.classList.add("active");
      document.getElementById("side").classList.remove("open");
    };
    a.onclick = pick;
    a.onkeydown = e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick());
    navEl.appendChild(a);
  });
});
document.getElementById("menu").onclick = () => document.getElementById("side").classList.toggle("open");

/* ---------- stat cards ---------- */
const stats = [
  {l:"Total sales", v:money(data.totalSales), n:`Net of refunds ${money(data.totalSales - data.refunds)}`, i:"rupee", c:"g"},
  {l:"Revenue (ex-GST)", v:money(data.revenueExGst), n:"", i:"rupee", c:"b"},
  {l:"Total orders", v:data.orders, n:`${data.toProcess} to process`, i:"cart", c:"g"},
  {l:"Customers", v:data.customers, n:"", i:"people", c:"g"},
  {l:"Products", v:data.products, n:`${data.activeProducts} active`, i:"pkg", c:"g"},
  {l:"District / Village heads", v:`${data.districtHeads} / ${data.villageHeads}`, n:`${data.activeDH} / ${data.activeVH} active`, i:"userCog", c:"g"},
  {l:"Pending incentives", v:money(data.pendingIncentives), n:`Approved, unpaid ${money(data.approvedUnpaid)} · Paid ${money(data.paid)}`, i:"badge", c:"a"},
  {l:"Pending price requests", v:data.priceRequests, n:`${data.lowStock} low-stock items`, i:"clip", c:"r"}
];
document.getElementById("stats").innerHTML = stats.map(s => `
  <article class="card stat">
    <div><div class="l">${s.l}</div><div class="v">${s.v}</div><div class="n">${s.n}</div></div>
    <div class="chip ${s.c}">${icon(s.i)}</div>
  </article>`).join("");

/* ---------- charts (inline SVG) ---------- */
const tip = document.getElementById("tip");
const showTip = (e, t) => { tip.textContent = t; tip.style.left = e.clientX + 12 + "px"; tip.style.top = e.clientY + 12 + "px"; tip.style.opacity = 1; };
const hideTip = () => tip.style.opacity = 0;
const fmtAxis = v => v >= 1000 ? "₹" + (v/1000).toFixed(1) + "K" : money(v);

function niceMax(max){ return Math.max(1000, Math.ceil(max/250)*250 + (max % 250 === 0 ? 0 : 0)); }

function grid(W, H, m, ticks, max){
  let s = "";
  ticks.forEach(t => {
    const y = m.t + (H - m.t - m.b) * (1 - t/max);
    s += `<line x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}" stroke="var(--grid)" stroke-dasharray="2 4"/>
          <text x="${m.l - 8}" y="${y + 4}" text-anchor="end">${fmtAxis(t)}</text>`;
  });
  return s;
}

function salesChart(el, pts){
  const W = 1100, H = 300, m = {l:68, r:28, t:16, b:40};
  const max = niceMax(Math.max(...pts.map(p => p.v)));
  const ticks = [0, max*.25, max*.5, max*.75, max];
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const x = i => m.l + iw * (pts.length === 1 ? .5 : i/(pts.length-1));
  const y = v => m.t + ih * (1 - v/max);
  let svg = grid(W, H, m, ticks, max);
  if (pts.length > 1) svg += `<polyline fill="none" stroke="var(--green)" stroke-width="2" points="${pts.map((p,i)=>x(i)+","+y(p.v)).join(" ")}"/>`;
  pts.forEach((p,i) => {
    svg += `<circle cx="${x(i)}" cy="${y(p.v)}" r="3.5" fill="var(--card)" stroke="var(--green)" stroke-width="2" style="cursor:pointer"
      data-t="${p.d}: ${money(p.v)}"/><text x="${x(i)}" y="${H - 14}" text-anchor="middle">${p.d}</text>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sales over the last 30 days">${svg}</svg>`;
}

function barChart(el, rows, label){
  const W = 520, H = 220, m = {l:68, r:16, t:12, b:34};
  const max = niceMax(Math.max(...rows.map(r => r.v)));
  const ticks = [0, max/2, max];
  const iw = W - m.l - m.r, ih = H - m.t - m.b, slot = iw / rows.length, bw = Math.min(56, slot * .6);
  let svg = grid(W, H, m, ticks, max);
  rows.forEach((r,i) => {
    const h = ih * r.v/max, cx = m.l + slot*i + slot/2;
    svg += `<rect x="${cx - bw/2}" y="${m.t + ih - h}" width="${bw}" height="${h}" rx="4" fill="var(--green)" style="cursor:pointer" data-t="${r.n}: ${money(r.v)}"/>
            <text x="${cx}" y="${H - 12}" text-anchor="middle">${r.n}</text>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${svg}</svg>`;
}

function render(){
  salesChart(document.getElementById("salesChart"), data.sales30);
  barChart(document.getElementById("districtChart"), data.districts, "District-wise sales");
  barChart(document.getElementById("villageChart"), data.villages, "Village-wise sales");
  document.querySelectorAll("[data-t]").forEach(n => {
    n.onmousemove = e => showTip(e, n.dataset.t);
    n.onmouseleave = hideTip;
  });
}
render();
hydrate();
document.getElementById("badge").textContent = 2;
