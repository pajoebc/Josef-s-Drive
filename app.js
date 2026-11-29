/* Josef's Drive - edit the DATA section to change portfolio content. */
const D = "Nov 29, 2026";
const PH = "Placeholder. Replace with the real document or evidence.";
let n = 0;
const F = (name, desc, kids, o = {}) => ({ id: "n" + ++n, name, kind: "folder", desc, kids, mod: D, ...o });
const X = (name, type, desc, o = {}) => ({ id: "n" + ++n, name, kind: "file", type, desc, ph: true, mod: D, ...o });

const ROOT = [
  F("VirtiumStack", "Role: Lead | Growth & Marketing Strategist. Performance marketing, audience segmentation, campaign strategy, cold outreach copywriting, prospect research, email-list building, client acquisition and growth strategy.", [
    X("VirtiumStack Case Study", "doc", "Case study covering the growth and marketing work. " + PH),
    F("Strategy", "Growth and client acquisition strategy.", [
      X("Growth Strategy", "doc", PH), X("Audience Segmentation", "doc", PH), X("Client Acquisition Plan", "doc", PH)]),
    F("Campaign Reports", "Performance marketing reporting.", [
      X("Campaign Results Summary", "sheet", "Reported results: average CTR 13.6% and average cost per link click ₦4. Conversion and lead figures have not been provided and are not stated.", { ph: false }),
      X("Performance Marketing Report", "pdf", PH)]),
    F("Outreach", "Cold outreach and list building.", [
      X("Cold Outreach Copy", "doc", PH), X("Prospect Research", "sheet", PH), X("Email List Building", "doc", PH)]),
    F("Creative Work", "Ad creative and campaign assets.", [X("Ad Creative Samples", "img", PH)]),
    X("virtiumstack.png", "img", "Logo asset slot. Add assets/virtiumstack.png.", { img: "assets/virtiumstack.png" })
  ], { star: 1 }),
  F("Washr", "Role: Founder & Head of Marketing and Growth. Business building, marketing strategy, growth, demand generation, DTM strategy and calculator implementation as a lead-generation strategy.", [
    X("Washr Case Study", "doc", "Key business result: ₦3.8 million generated within the first 60 days. This is a business-wide figure and not attributed solely to advertising.", { ph: false }),
    F("Business Building", "Building the business.", [X("Business Model Overview", "doc", PH), X("Launch Plan", "doc", PH)]),
    F("Marketing & Growth", "Strategy and demand generation.", [
      X("Marketing Strategy", "doc", PH), X("Demand Generation", "doc", PH), X("DTM Strategy", "doc", PH)]),
    F("Lead Generation", "Calculator as a lead-generation strategy.", [
      X("Calculator Implementation", "doc", PH), X("Calculator Screenshots", "img", PH)]),
    F("Results", "Outcomes and evidence.", [X("First 60 Days Summary", "pdf", "₦3.8 million generated within the first 60 days. Add supporting breakdown here.")]),
    X("washr.png", "img", "Logo asset slot. Add assets/washr.png.", { img: "assets/washr.png" })
  ], { star: 1 }),
  F("Dowslakers", "Role: Marketing and Growth Consultant, Contract Engagement. Started September 2026. Online brand repositioning, online growth strategy, media development and marketing development.", [
    X("Dowslakers Engagement Overview", "doc", "Contract engagement started September 2026. No performance figures are stated. " + PH),
    F("Brand Repositioning", "Online brand repositioning.", [X("Repositioning Brief", "doc", PH)]),
    F("Growth Strategy", "Online growth strategy.", [X("Online Growth Plan", "doc", PH)]),
    F("Media & Marketing Development", "Media and marketing development.", [X("Media Development Notes", "doc", PH), X("Marketing Development Plan", "doc", PH)]),
    X("dowslakers.png", "img", "Logo asset slot. Add assets/dowslakers.png.", { img: "assets/dowslakers.png" })
  ], { star: 1 }),
  X("About Olusesan Josephs", "doc", "Marketing and growth professional, project manager and founder based in Lagos, Nigeria. Contact details: add email here.", { ph: false, img: "assets/profile.jpg", about: 1 })
];

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const I = {
  folder: '<svg viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81l5-4.5M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>',
  drive: '<svg viewBox="0 0 24 24"><path d="M19 3H5L1 10l4 7h14l4-7-4-7zM6.15 5h11.7l2.85 5H3.3l2.85-5zM6.3 15L4.57 12h14.86L17.7 15H6.3z" transform="translate(0 1)"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>',
  user: '<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 8c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm-6 4c.22-.72 3.31-2 6-2 2.7 0 5.8 1.29 6 2H6z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>'
};
const TYPES = {
  doc: ["Document", "#4285f4", "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 14H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"],
  sheet: ["Spreadsheet", "#0f9d58", "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 14h-3v3h-2v-3H8v-2h3v-3h2v3h3v2zm-3-7V3.5L18.5 9H13z"],
  pdf: ["PDF", "#ea4335", "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM9 17H7v-5h2.2c1 0 1.8.7 1.8 1.7S10.2 15.400 9 15.400V17zm5 0h-2v-5h2c1.400 0 2.500 1 2.500 2.500S15.400 17 14 17z"],
  img: ["Image", "#d93025", "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.500 12l4.500 6H5l3.500-4.500z"]
};
const ficon = (t, cls = "fi") => `<svg class="${cls}" viewBox="0 0 24 24" style="color:${TYPES[t][1]}"><path d="${TYPES[t][2]}"/></svg>`;
const icon = (x) => (x.kind === "folder" ? I.folder : ficon(x.type));
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const all = [];
(function walk(list, path) { list.forEach((x) => { x.path = path; all.push(x); if (x.kids) walk(x.kids, [...path, x.id]); }); })(ROOT, []);
const byId = (id) => all.find((x) => x.id === id);

/* ---------- state ---------- */
const S = { sec: "home", path: [], view: "grid", key: "name", dir: 1, q: "", type: "", sel: null, det: false };
try { S.view = localStorage.getItem("jd-view") || (innerWidth < 900 ? "grid" : "grid"); } catch (e) {}
const NAVS = [["home", "Home", I.home], ["drive", "My Drive", I.drive], ["recent", "Recent", I.clock], ["star", "Starred", I.star], ["about", "About me", I.user]];
const SIZE = (x) => (x.kind === "folder" ? "—" : x.ph ? "Placeholder" : "—");

function current() {
  let list;
  if (S.q) list = all.filter((x) => (x.name + " " + x.desc).toLowerCase().includes(S.q.toLowerCase()));
  else if (S.sec === "recent") list = all.filter((x) => x.kind === "file");
  else if (S.sec === "star") list = all.filter((x) => x.star);
  else if (S.sec === "home") list = ROOT;
  else { const p = S.path[S.path.length - 1]; list = p ? byId(p).kids : ROOT; }
  if (S.type) list = list.filter((x) => (S.type === "folder" ? x.kind === "folder" : x.type === S.type));
  return [...list].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "folder" ? -1 : 1;
    const k = S.key === "mod" ? a.mod.localeCompare(b.mod) : a.name.localeCompare(b.name, undefined, { numeric: true });
    return k * S.dir;
  });
}

/* ---------- render ---------- */
function render() {
  $("nav").innerHTML = NAVS.map(([k, l, ic]) => `<button class="nav${S.sec === k && !S.q ? " on" : ""}" data-s="${k}">${ic}${l}</button>`).join("");
  const title = S.q ? "Search results" : { home: "Welcome to Josef’s Drive", recent: "Recent", star: "Starred", about: "About me" }[S.sec];
  let cr = "";
  if (S.sec === "drive" && !S.q) {
    cr = `<button data-p="-1">My Drive</button>` + S.path.map((id, i) => I.chev + `<button data-p="${i}">${esc(byId(id).name)}</button>`).join("");
  } else cr = `<button>${title}</button>`;
  $("crumb").innerHTML = cr;
  const types = [["", "Type"], ["folder", "Folders"], ["doc", "Documents"], ["sheet", "Spreadsheets"], ["pdf", "PDFs"], ["img", "Images"]];
  $("chips").innerHTML = types.slice(1).map(([k, l]) => `<button class="chip${S.type === k ? " on" : ""}" data-t="${k}">${l}</button>`).join("");
  $("sortLbl").textContent = S.key === "name" ? "Name" : "Last modified";
  $("dirIc").style.transform = S.dir < 0 ? "rotate(180deg)" : "";
  $("sortMenu").innerHTML = [["name", "Name"], ["mod", "Last modified"]].map(([k, l]) => `<button data-k="${k}" class="${S.key === k ? "on" : ""}">${l}</button>`).join("") + `<button data-d="1">${S.dir > 0 ? "Descending" : "Ascending"}</button>`;
  $("vList").classList.toggle("on", S.view === "list");
  $("vGrid").classList.toggle("on", S.view === "grid");
  $("infoBtn").classList.toggle("on", S.det);
  const list = current();
  const c = $("content");
  if (S.sec === "about" && !S.q) { c.innerHTML = ""; openDet(ROOT[3]); return; }
  if (!list.length) { c.innerHTML = `<div class="empty">${S.q ? "No results for “" + esc(S.q) + "”" : "This folder is empty"}</div>`; renderDet(); return; }
  if (S.view === "grid") {
    const fo = list.filter((x) => x.kind === "folder"), fi = list.filter((x) => x.kind === "file");
    c.innerHTML = (fo.length ? `<h3>Folders</h3><div class="grid">${fo.map((x) => `<div class="fold${S.sel === x.id ? " sel" : ""}" data-id="${x.id}">${I.folder}<span>${esc(x.name)}</span></div>`).join("")}</div>` : "") +
      (fi.length ? `<h3>Files</h3><div class="grid">${fi.map((x) => `<div class="card${S.sel === x.id ? " sel" : ""}" data-id="${x.id}"><div class="pv">${thumb(x)}</div><div class="ft">${ficon(x.type)}<span>${esc(x.name)}</span></div></div>`).join("")}</div>` : "");
  } else {
    c.innerHTML = `<table class="list"><tr><th>Name</th><th class="hide-m">Owner</th><th class="hide-m">Last modified</th><th class="hide-m">File size</th></tr>${list.map((x) => `<tr class="r${S.sel === x.id ? " sel" : ""}" data-id="${x.id}"><td><div class="nm">${icon(x)}<span>${esc(x.name)}</span></div></td><td class="hide-m">me</td><td class="hide-m">${x.mod}</td><td class="hide-m">${SIZE(x)}</td></tr>`).join("")}</table>`;
  }
  renderDet();
}
function thumb(x) {
  if (x.img) return `<img src="${x.img}" alt="" style="max-width:100%;max-height:100%;object-fit:cover" onerror="this.outerHTML='${ficon(x.type, "").replace("<svg", "<svg width=56 height=56").replace(/'/g, "&#39;").replace(/"/g, "&quot;")}'">`;
  return `<div class="pg"><u></u><u></u><u></u><u></u><u></u><u></u></div>`;
}
function renderDet() {
  const d = $("det"), x = S.sel && byId(S.sel);
  d.classList.toggle("open", S.det && !!x);
  if (!S.det || !x) return;
  const loc = x.path.length ? "My Drive › " + x.path.map((id) => byId(id).name).join(" › ") : "My Drive";
  const sub = x.kind === "folder" ? `<h4>Contains</h4><p>${x.kids.map((k) => esc(k.name)).join("<br>")}</p>` : "";
  d.innerHTML = `<div class="dh">${x.kind === "folder" ? I.folder.replace("<svg", '<svg width="24" height="24" style="color:#5f6368"') : ficon(x.type, "")}<span>${esc(x.name)}</span><button class="ibtn" id="dx" aria-label="Close">${I.x}</button></div>
  <div class="dpv">${x.img ? `<img src="${x.img}" alt="" onerror="this.outerHTML='${icon(x).replace("<svg", "<svg width=64 height=64").replace(/'/g, "&#39;").replace(/"/g, "&quot;")}'">` : icon(x)}</div>
  <div class="db"><h4>About</h4><p>${esc(x.desc)}</p>${x.ph ? '<span class="ph">Placeholder, not yet supplied</span>' : ""}
  ${sub}<h4>Details</h4><dl><dt>Type</dt><dd>${x.kind === "folder" ? "Folder" : TYPES[x.type][0]}</dd><dt>Owner</dt><dd>Olusesan Josephs</dd><dt>Location</dt><dd>${esc(loc)}</dd><dt>Modified</dt><dd>${x.mod}</dd></dl></div>`;
  $("dx").onclick = () => { S.det = false; render(); };
}
function openDet(x) { S.sel = x.id; S.det = true; renderDet(); }

/* ---------- events ---------- */
const side = () => { $("side").classList.remove("open"); $("scrim").classList.remove("open"); };
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-s],[data-p],[data-t],[data-id],[data-k],[data-d]");
  if (!e.target.closest("#sortWrap")) $("sortMenu").classList.remove("open");
  if (!t) return;
  const g = (a) => t.getAttribute(a);
  if (g("data-s")) { S.sec = g("data-s"); S.path = []; S.q = ""; $("q").value = ""; S.type = ""; if (S.sec !== "about") { S.sel = null; S.det = false; } side(); }
  else if (g("data-p") !== null) { S.path = S.path.slice(0, +g("data-p") + 1); S.sel = null; }
  else if (g("data-t") !== null) S.type = S.type === g("data-t") ? "" : g("data-t");
  else if (g("data-k")) { S.key = g("data-k"); }
  else if (g("data-d")) S.dir *= -1;
  else if (g("data-id")) { S.sel = g("data-id"); S.det = true; }
  render();
});
document.addEventListener("dblclick", (e) => {
  const t = e.target.closest("[data-id]"); if (!t) return;
  const x = byId(t.dataset.id);
  if (x.kind === "folder") { S.sec = "drive"; S.q = ""; $("q").value = ""; S.path = [...x.path, x.id]; S.sel = null; S.det = false; render(); }
});
/* Single tap opens folders on touch screens; double click on desktop */
document.addEventListener("click", (e) => {
  if (!matchMedia("(pointer:coarse)").matches) return;
  const t = e.target.closest(".fold,tr.r"); if (!t) return;
  const x = byId(t.dataset.id);
  if (x.kind === "folder") { S.sec = "drive"; S.q = ""; $("q").value = ""; S.path = [...x.path, x.id]; S.sel = null; S.det = false; render(); }
});
$("sortBtn").onclick = (e) => { e.stopPropagation(); $("sortMenu").classList.toggle("open"); };
$("vList").onclick = () => { S.view = "list"; try { localStorage.setItem("jd-view", "list"); } catch (e) {} render(); };
$("vGrid").onclick = () => { S.view = "grid"; try { localStorage.setItem("jd-view", "grid"); } catch (e) {} render(); };
$("infoBtn").onclick = () => { if (!S.sel) S.sel = ROOT[3].id; S.det = !S.det; render(); };
$("aboutTop").onclick = () => { S.sec = "about"; render(); };
$("q").oninput = (e) => { S.q = e.target.value.trim(); S.sec = S.q ? "drive" : S.sec; render(); };
$("menuBtn").onclick = () => { $("side").classList.add("open"); $("scrim").classList.add("open"); };
$("scrim").onclick = side;
const newAction = () => { side(); S.sec = "about"; S.q = ""; render(); };
$("newBtn").onclick = newAction; $("fab").onclick = newAction;
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { S.det = false; side(); render(); } });
render();
