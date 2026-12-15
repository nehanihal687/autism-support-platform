/* Autism Support Platform — demo prototype (sample data, stored in this browser only) */
(() => {
"use strict";

const KEY = "asp-demo-v1";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);

/* ---------- dates ---------- */
const DAY = 864e5;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = d => { const z = new Date(d); z.setMinutes(z.getMinutes() - z.getTimezoneOffset()); return z.toISOString().slice(0, 10); };
const rel = n => iso(new Date(today().getTime() + n * DAY));
const parse = s => new Date(s + "T00:00:00");
const fmtD = s => parse(s).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const fmtDL = s => parse(s).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const daysFrom = s => Math.round((parse(s) - today()) / DAY);
const myF = () => S.follow.filter(f => !f.forOther);
const inr = n => n === 0 ? "Free" : "₹" + n.toLocaleString("en-IN");

/* ---------- reference data ---------- */
const CATS = {
  Speech: { c: "#6d5a9c", k: "plum" },
  Social: { c: "#1f6f6b", k: "teal" },
  Behaviour: { c: "#e07a5f", k: "coral" },
  Sensory: { c: "#c08a1e", k: "sun" },
  Motor: { c: "#2f7d4f", k: "ok" },
  "Sleep & eating": { c: "#3d5860", k: "" }
};
const FREQ = ["First time", "Sometimes", "Often"];

const PROS = [
  { id: "p1", name: "Dr. Kavya Reddy", role: "Developmental paediatrician", spec: "Paediatrics", exp: 12, area: "Banjara Hills", city: "Hyderabad", langs: ["Telugu", "English", "Hindi"], mode: "In-person & online", fee: 800, low: "", next: 3, reg: "State Medical Council registration" },
  { id: "p2", name: "Ms. Farah Siddiqui", role: "Speech-language therapist", spec: "Speech therapy", exp: 8, area: "Tolichowki", city: "Hyderabad", langs: ["Urdu", "Hindi", "English"], mode: "In-person & online", fee: 600, low: "Sliding scale on request", next: 2, reg: "RCI registration" },
  { id: "p3", name: "Mr. Ravi Teja Naidu", role: "Occupational therapist", spec: "Occupational therapy", exp: 6, area: "Kukatpally", city: "Hyderabad", langs: ["Telugu", "English"], mode: "In-person", fee: 500, low: "", next: 4, reg: "Professional council registration" },
  { id: "p4", name: "Dr. Meera Iyer", role: "Clinical psychologist", spec: "Psychology", exp: 15, area: "", city: "Online", langs: ["Tamil", "English", "Hindi"], mode: "Online", fee: 1200, low: "", next: 6, reg: "RCI registration" },
  { id: "p5", name: "Dr. Sandeep Rao", role: "Child & adolescent psychiatrist", spec: "Psychiatry", exp: 18, area: "Secunderabad", city: "Hyderabad", langs: ["Telugu", "English"], mode: "In-person", fee: 1500, low: "", next: 14, reg: "State Medical Council registration" },
  { id: "p6", name: "Government Early Intervention Centre", role: "Multi-disciplinary early intervention (public)", spec: "Centre", exp: 0, area: "District hospital campus", city: "Hyderabad", langs: ["Telugu", "Hindi", "English"], mode: "In-person", fee: 0, low: "Free public service", next: 10, reg: "Government facility", centre: true },
  { id: "p7", name: "Ms. Anjali Deshmukh", role: "Behaviour therapist", spec: "Behaviour therapy", exp: 7, area: "", city: "Online", langs: ["Marathi", "Hindi", "English"], mode: "Online", fee: 700, low: "", next: 1, reg: "Certification verified" },
  { id: "p8", name: "Sunrise Child Development Centre", role: "Speech, OT & special education", spec: "Centre", exp: 9, area: "Hanamkonda", city: "Warangal", langs: ["Telugu", "English"], mode: "In-person & online", fee: 400, low: "Sliding scale on request", next: 5, reg: "Clinical staff verified", centre: true }
];
const proById = id => PROS.find(p => p.id === id);
const ME_PRO = "p1";

const ARTICLES = [
  { id: "a1", tag: "First steps", k: "teal", t: "Noticed something different? What to do next", d: "A calm, practical guide for the first weeks after you notice a difference.", body: `
    <p>Many parents notice something before anyone else does: a word that has not come yet, a strong reaction to a sound, play that looks different from other children. Noticing is not the same as knowing. It is a reason to look a little closer.</p>
    <h5>What helps right now</h5>
    <ul><li><b>Write it down.</b> Short, dated notes are more useful to a professional than memory. Note what happened, where, and how often.</li>
    <li><b>Start with your paediatrician.</b> They can check general development and hearing, and refer you on if needed.</li>
    <li><b>Ask about early intervention.</b> Support can begin before, and without, any formal diagnosis.</li>
    <li><b>Look after yourself.</b> Uncertainty is tiring. You do not need to have every answer today.</li></ul>
    <h5>What this platform will not do</h5>
    <p>It will not tell you whether your child is autistic. Only a qualified professional can assess that, in person.</p>` },
  { id: "a2", tag: "Who's who", k: "plum", t: "Paediatrician, psychologist, therapist: who does what?", d: "Understand the roles so you can choose the right first appointment.", body: `
    <ul><li><b>Developmental paediatrician:</b> looks at overall development and health; often the first stop.</li>
    <li><b>Child psychiatrist / clinical psychologist:</b> carries out detailed developmental and behavioural assessment.</li>
    <li><b>Speech-language therapist:</b> supports communication, understanding and, where relevant, eating and swallowing.</li>
    <li><b>Occupational therapist:</b> supports daily-living skills, motor skills and sensory needs.</li>
    <li><b>Behaviour therapist / special educator:</b> works on learning, routines and skills at home and in school.</li></ul>
    <p>In the directory, every listing shows qualification and registration checks, fees and languages, so you can compare before you book.</p>` },
  { id: "a3", tag: "Visit prep", k: "coral", t: "Getting the most from a first consultation", d: "What to bring, what to ask, and how a pre-visit summary helps.", body: `
    <ul><li>Share your <b>pre-visit summary</b> a day or two before, so the professional arrives prepared.</li>
    <li>Bring earlier reports, the vaccination card and a list of medicines, if any.</li>
    <li>Write down your top three questions. It is easy to forget them in the room.</li>
    <li>Ask what the <b>agreed next steps</b> are, and when to come back. They will appear in your follow-up list.</li></ul>` },
  { id: "a4", tag: "Language", k: "sun", t: "Talking about autism without blame", d: "Autism is a difference in how the brain develops. Nobody caused it.", body: `
    <p>Professionals we spoke with described parents who blame themselves, or feel defensive when an evaluation is suggested. Autism is a natural neurodevelopmental difference. It is not caused by parenting, and it is not a disease to be “cured”.</p>
    <ul><li>Focus on what your child needs, and what they are good at.</li>
    <li>Use simple, accurate words with family members.</li>
    <li>Support is about helping your child thrive, not about changing who they are.</li></ul>` },
  { id: "a5", tag: "Affordability", k: "ok", t: "Lower-cost and public options in India", d: "Where to look when private therapy fees are hard to manage.", body: `
    <ul><li><b>District Early Intervention Centres (DEICs)</b> under the Rashtriya Bal Swasthya Karyakram offer screening and early intervention through public hospitals.</li>
    <li><b>National institutes</b> for persons with disabilities offer assessment and therapy services, often at low cost.</li>
    <li><b>Online sessions</b> can reduce travel time and cost, and widen the choice of professionals.</li>
    <li>Some therapists and centres offer a <b>sliding scale</b>. Our directory shows this where they have told us.</li></ul>
    <p>Ask about the <b>UDID (Unique Disability ID)</b> card, which can help with access to schemes and benefits.</p>` },
  { id: "a6", tag: "Your data", k: "", t: "Your child's record: who can see it", d: "You decide what is shared, with whom, and for how long.", body: `
    <ul><li>Your observations are private to your family account by default.</li>
    <li>A professional sees a summary only after you choose to share it, and you can withdraw access at any time.</li>
    <li>We collect only what the service needs, with verifiable parental consent, in line with the Digital Personal Data Protection Act, 2023.</li>
    <li>You can download or delete your data from <b>Privacy &amp; consent</b>.</li></ul>` }
];

/* ---------- seed state ---------- */
function seed() {
  const obs = [
    [-3, "Speech", "Used two words together: “more juice”.", "First time", true],
    [-5, "Sensory", "Covered ears and cried when the mixer grinder started; settled after about 5 minutes away from the kitchen.", "Often", true],
    [-7, "Social", "Looked up when called by name, twice during play.", "Sometimes", false],
    [-9, "Behaviour", "Lined up toy cars along the sofa for about 20 minutes; upset when his sister moved one.", "Often", true],
    [-10, "Sleep & eating", "Ate only rice and curd today; pushed away the new vegetable.", "Often", false],
    [-12, "Motor", "Climbed the stairs holding the railing, alternating feet.", "First time", false],
    [-14, "Speech", "Repeated a line from a cartoon several times during bath time.", "Sometimes", false],
    [-16, "Social", "Played next to his cousin rather than with him; smiled when the cousin laughed.", "Sometimes", false],
    [-19, "Sensory", "Walked on tiptoes for most of the park visit.", "Sometimes", false],
    [-21, "Sleep & eating", "Took about 90 minutes to fall asleep; woke once at 2 am.", "Sometimes", false],
    [-24, "Behaviour", "Moved from park to home calmly when shown a photo of the house first.", "First time", true],
    [-27, "Speech", "Pointed at the fan to show me, then looked at my face.", "First time", false]
  ].map(([d, cat, text, freq, star]) => ({ id: uid(), date: rel(d), cat, text, freq, star }));

  const ishaanSnap = {
    child: { name: "Ishaan", age: "4 yrs 1 mo" }, parent: "Rahul", generated: rel(-1), weeks: 4,
    counts: { Speech: 3, Social: 4, Behaviour: 2, Sensory: 1 },
    key: [{ date: rel(-4), cat: "Social", text: "Joined a turn-taking game with two other children for 10 minutes.", freq: "First time" }, { date: rel(-9), cat: "Speech", text: "Asked “where papa?” at the door.", freq: "Sometimes" }],
    questions: "Is he ready for a regular pre-school classroom?"
  };

  return {
    role: "parent",
    child: { name: "Aarav", age: "3 yrs 2 mo", dob: rel(-1160) },
    parent: { name: "Priya", phone: "+91 98•••• ••210" },
    obs,
    appts: [
      { id: "ap1", pro: "p1", date: rel(3), time: "10:30 am", mode: "In-person", family: "Priya (Aarav, 3 yrs)", status: "upcoming", snap: null, mine: true },
      { id: "ap0", pro: "p2", date: rel(-18), time: "4:00 pm", mode: "Online", family: "Priya (Aarav, 3 yrs)", status: "completed", snap: null, mine: true },
      { id: "ap2", pro: "p1", date: rel(1), time: "11:15 am", mode: "Online", family: "Rahul (Ishaan, 4 yrs)", status: "upcoming", snap: ishaanSnap, mine: false },
      { id: "ap3", pro: "p1", date: rel(5), time: "9:45 am", mode: "In-person", family: "Lakshmi (Diya, 2 yrs 6 mo)", status: "upcoming", snap: null, mine: false }
    ],
    follow: [
      { id: uid(), from: "Ms. Farah Siddiqui", text: "At snack time, pause for about 5 seconds and wait for a sign or word for “more” before giving.", due: "Daily", done: false },
      { id: uid(), from: "Ms. Farah Siddiqui", text: "For two weeks, note which sounds cause distress and how long it lasts.", due: rel(-4), done: false },
      { id: uid(), from: "Ms. Farah Siddiqui", text: "Try a picture card for the bath-time routine.", due: rel(-10), done: true },
      { id: uid(), from: "Platform reminder", text: "Bring earlier reports and the vaccination card to the visit with Dr. Kavya Reddy.", due: rel(3), done: false }
    ],
    sumOpts: { weeks: 4, cats: Object.keys(CATS), onlyStar: false, questions: "He covers his ears a lot. Is this something an OT can help with?\nHow can we encourage more two-word phrases?" },
    whatsapp: true,
    plan: "free",
    preorder: false,
    walkOpen: true,
    research: false
  };
}

let S;
function load() {
  try { const raw = localStorage.getItem(KEY); S = raw ? JSON.parse(raw) : seed(); } catch (e) { S = seed(); }
  if (!S || !S.obs) S = seed();
  // the parent's upcoming visit starts with the summary shared so the pro view has content
  if (!S._init) { const a = S.appts.find(x => x.id === "ap1"); if (a) a.snap = buildSnap(); S._init = true; save(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable: keep in memory */ } }

/* ---------- summary snapshot ---------- */
function buildSnap(opts = S.sumOpts) {
  const from = rel(-7 * opts.weeks);
  const list = S.obs.filter(o => o.date >= from && opts.cats.includes(o.cat)).sort((a, b) => b.date.localeCompare(a.date));
  const counts = {};
  list.forEach(o => counts[o.cat] = (counts[o.cat] || 0) + 1);
  const key = (opts.onlyStar ? list.filter(o => o.star) : list.filter(o => o.star || o.freq === "Often")).slice(0, 8)
    .map(({ date, cat, text, freq }) => ({ date, cat, text, freq }));
  return { child: { name: S.child.name, age: S.child.age }, parent: S.parent.name, generated: rel(0), weeks: opts.weeks, counts, key, total: list.length, questions: opts.questions };
}

function summaryDoc(snap, forPro) {
  const total = snap.total ?? Object.values(snap.counts).reduce((a, b) => a + b, 0);
  const cats = Object.entries(snap.counts);
  const qs = (snap.questions || "").split("\n").map(s => s.trim()).filter(Boolean);
  return `<article class="summary-doc">
    <header>
      <div><span class="eyebrow">Pre-visit summary</span><h2 style="margin-top:4px">${esc(snap.child.name)}, ${esc(snap.child.age)}</h2>
      <div class="meta" style="color:var(--muted);font-size:14px">Prepared by ${esc(snap.parent)} (parent) · ${fmtDL(snap.generated)}</div></div>
      <div style="text-align:right"><span class="chip teal">Last ${snap.weeks} weeks</span><div style="font-size:13px;color:var(--muted);margin-top:6px">${total} observations</div></div>
    </header>
    <h5>Observations by area</h5>
    <div class="mini-bars">${cats.length ? cats.map(([c, n]) => `<div><b style="color:${CATS[c]?.c || "inherit"}">${n}</b><span>${esc(c)}</span></div>`).join("") : `<div style="grid-column:1/-1">No observations in this period.</div>`}</div>
    <h5>Key observations (marked important or seen often)</h5>
    ${snap.key.length ? `<ul>${snap.key.map(o => `<li><b>${fmtD(o.date)} · ${esc(o.cat)}</b> (${esc(o.freq.toLowerCase())}): ${esc(o.text)}</li>`).join("")}</ul>` : `<p style="color:var(--muted)">None selected.</p>`}
    ${qs.length ? `<h5>Parent's questions for this visit</h5><ul>${qs.map(q => `<li>${esc(q)}</li>`).join("")}</ul>` : ""}
    <p class="disclaimer">This summary is a parent's record of home observations, shared by the parent's choice${forPro ? "" : ". It can be withdrawn at any time"}. It is not a diagnosis or a clinical assessment.</p>
  </article>`;
}

/* ---------- icons ---------- */
const I = {
  home: '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>',
  pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
  ok: '<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  wa: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/>'
};
const ic = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* ---------- nav ---------- */
const NAV = {
  parent: [["home", "Home", "home"], ["tracker", "Concern tracker", "pen"], ["guidance", "Guidance", "book"], ["directory", "Find a professional", "search"], ["summary", "Pre-visit summary", "doc"], ["visits", "Visits", "cal"], ["followups", "Follow-ups", "check"], ["plans", "Plans", "card"], ["privacy", "Privacy & consent", "shield"]],
  pro: [["phome", "Today", "home"], ["inbox", "Shared summaries", "inbox"], ["listing", "My listing", "user"], ["pplan", "Practice plan", "card"]]
};

function route() {
  const h = location.hash.replace(/^#\/?/, "");
  const [role, page, arg] = h.split("/");
  if (role === "parent" || role === "pro") { S.role = role; save(); return { role, page: page || (role === "pro" ? "phome" : "home"), arg }; }
  return { role: S.role, page: S.role === "pro" ? "phome" : "home" };
}
const go = (page, arg) => { location.hash = `#/${S.role}/${page}${arg ? "/" + arg : ""}`; };

function renderNav(r) {
  $$(".role-switch button").forEach(b => b.classList.toggle("on", b.dataset.role === r.role));
  const openF = myF().filter(f => !f.done).length;
  const shared = S.appts.filter(a => a.pro === ME_PRO && a.snap && a.status === "upcoming").length;
  $("#navList").innerHTML = NAV[r.role].map(([id, label, icon]) => {
    const cnt = id === "followups" && openF ? `<span class="count">${openF}</span>` : id === "inbox" && shared ? `<span class="count">${shared}</span>` : "";
    return `<button class="${r.page === id ? "on" : ""}" data-go="${id}">${ic(icon)}<span>${label}</span>${cnt}</button>`;
  }).join("");
}

/* ---------- shared bits ---------- */
const head = (title, sub, right = "") => `<div class="topbar"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${right}</div>`;
const whoParent = () => `<div class="who"><div class="avatar" style="width:32px;height:32px;background:var(--coral);font-size:13px">P</div>${esc(S.parent.name)} · parent of ${esc(S.child.name)}</div>`;
const whoPro = () => `<div class="who"><div class="avatar" style="width:32px;height:32px;background:var(--teal);font-size:13px">KR</div>Dr. Kavya Reddy <span class="chip ok" style="margin-left:4px">✓ Verified</span></div>`;
const catChip = c => `<span class="chip ${CATS[c]?.k || ""}">${esc(c)}</span>`;
const initials = n => n.replace(/^(Dr\.|Ms\.|Mr\.)\s*/, "").split(" ").map(w => w[0]).slice(0, 2).join("");
const proColor = id => ["#1f6f6b", "#6d5a9c", "#e07a5f", "#c08a1e", "#3d5860", "#2f7d4f", "#b5523a", "#2c8c86"][PROS.findIndex(p => p.id === id) % 8];

function obsRow(o, withDel) {
  return `<div class="li"><span class="cat-dot" style="background:${CATS[o.cat]?.c}"></span>
    <div class="grow"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${catChip(o.cat)}<span class="meta">${fmtD(o.date)} · ${esc(o.freq)}</span>${o.star ? `<span style="color:var(--sun)" title="Marked important">${ic("star", 15)}</span>` : ""}</div>
    <p style="margin-top:6px">${esc(o.text)}</p></div>
    ${withDel ? `<div style="display:flex;gap:4px"><button class="btn btn-ghost btn-sm" data-star="${o.id}" title="Mark important" aria-label="Mark important" style="padding:6px 9px;${o.star ? "color:var(--warn)" : ""}">${ic("star", 15)}</button><button class="btn btn-ghost btn-sm" data-del="${o.id}" title="Delete" aria-label="Delete" style="padding:6px 9px">${ic("trash", 15)}</button></div>` : ""}
  </div>`;
}

function addForm(compact) {
  return `<form id="obsForm" class="form-grid">
    <div class="field full"><label>Area</label><div class="seg" id="catSeg">${Object.keys(CATS).map((c, i) => `<button type="button" data-v="${c}" class="${i === 0 ? "on" : ""}">${c}</button>`).join("")}</div></div>
    <div class="field full"><label for="obsText">What did you notice?</label><textarea class="input" id="obsText" required placeholder="e.g. Said “bye-bye” and waved when grandma left" ${compact ? 'style="min-height:70px"' : ""}></textarea></div>
    <div class="field"><label>How often?</label><div class="seg" id="freqSeg">${FREQ.map((f, i) => `<button type="button" data-v="${f}" class="${i === 0 ? "on" : ""}">${f}</button>`).join("")}</div></div>
    <div class="field"><label for="obsDate">Date</label><input type="date" class="input" id="obsDate" value="${rel(0)}" max="${rel(0)}"></div>
    <div class="field full" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <label style="display:flex;gap:8px;align-items:center;font-weight:500;cursor:pointer"><input type="checkbox" id="obsStar" style="width:18px;height:18px;accent-color:var(--teal)"> Mark as important for the next visit</label>
      <button class="btn btn-primary" type="submit">Save observation</button>
    </div>
  </form>`;
}
function bindAddForm() {
  const f = $("#obsForm"); if (!f) return;
  $$(".seg", f).forEach(seg => seg.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", seg).forEach(x => x.classList.remove("on")); b.classList.add("on"); }));
  f.addEventListener("submit", e => {
    e.preventDefault();
    const text = $("#obsText").value.trim(); if (!text) return;
    S.obs.unshift({ id: uid(), date: $("#obsDate").value || rel(0), cat: $("#catSeg .on").dataset.v, freq: $("#freqSeg .on").dataset.v, text, star: $("#obsStar").checked });
    S.obs.sort((a, b) => b.date.localeCompare(a.date));
    save(); toast("Observation saved to " + S.child.name + "'s record"); render();
  });
}

/* ---------- PARENT PAGES ---------- */
const P = {};

P.home = () => {
  const up = S.appts.filter(a => a.mine && a.status === "upcoming").sort((a, b) => a.date.localeCompare(b.date))[0];
  const monthObs = S.obs.filter(o => o.date >= rel(-30)).length;
  const openF = myF().filter(f => !f.done);
  const days = new Set(S.obs.filter(o => o.date >= rel(-13)).map(o => o.date)).size;
  let ns;
  if (up) {
    const p = proById(up.pro), d = daysFrom(up.date);
    ns = `<span class="chip" style="background:rgba(255,255,255,.18);color:#fff">Your next step</span>
      <h3>Visit with ${esc(p.name)} ${d === 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`}</h3>
      <p>${fmtDL(up.date)}, ${up.time} · ${up.mode}. ${up.snap ? "✓ Your pre-visit summary is shared." : "Your pre-visit summary is not shared yet."}</p>
      <button class="btn btn-sm" data-go="${up.snap ? "visits" : "summary"}">${up.snap ? "View visit details" : "Prepare and share summary"}</button>`;
  } else {
    ns = `<span class="chip" style="background:rgba(255,255,255,.18);color:#fff">Your next step</span>
      <h3>Choose a professional for a first conversation</h3>
      <p>Compare verified specialists by fee, language and availability.</p>
      <button class="btn btn-sm" data-go="directory">Find a professional</button>`;
  }
  const walk = `<div class="panel span-12" style="background:var(--sun-soft);border-color:#f0dcae">
    <div class="panel-head" style="margin:0"><h3>Presenter walkthrough: the connected journey in 6 clicks</h3><button class="btn btn-ghost btn-sm" id="walkT">${S.walkOpen ? "Hide" : "Show"}</button></div>
    ${S.walkOpen ? `<ol style="margin:12px 0 0;padding-left:20px;display:grid;gap:6px;color:#5a4210">
      <li><b>Record:</b> add an observation below or in <a href="#/parent/tracker">Concern tracker</a>.</li>
      <li><b>Understand:</b> open an article in <a href="#/parent/guidance">Guidance</a>.</li>
      <li><b>Connect:</b> filter and book in <a href="#/parent/directory">Find a professional</a>, sharing the summary.</li>
      <li><b>Prepare:</b> preview what the professional sees in <a href="#/parent/summary">Pre-visit summary</a>.</li>
      <li><b>Switch to Professional</b> (top left): open Aarav's summary and add agreed next steps.</li>
      <li><b>Follow up:</b> switch back to Parent; the steps appear in <a href="#/parent/followups">Follow-ups</a>.</li></ol>` : ""}
  </div>`;
  return head(`Good morning, ${esc(S.parent.name)}`, `Here is where things stand for ${esc(S.child.name)} (${esc(S.child.age)}).`, whoParent()) + `
  <div class="dash">
    ${walk}
    <div class="panel next-step span-7">${ns}</div>
    <div class="span-5" style="display:grid;grid-template-columns:1fr 1fr;gap:18px">
      <div class="panel kpi"><b>${monthObs}</b><span>observations in the last 30 days</span></div>
      <div class="panel kpi"><b>${openF.length}</b><span>open follow-ups</span></div>
      <div class="panel kpi"><b>${days}</b><span>days logged in the last 2 weeks</span></div>
      <div class="panel kpi"><b>${S.appts.filter(a => a.mine && a.snap).length}</b><span>summaries shared</span></div>
    </div>
    <div class="panel span-6"><div class="panel-head"><h3>Quick add</h3><span class="chip">Takes about 20 seconds</span></div>${addForm(true)}</div>
    <div class="panel span-6"><div class="panel-head"><h3>Recent observations</h3><button class="btn btn-ghost btn-sm" data-go="tracker">See all</button></div>
      <div class="list">${S.obs.slice(0, 4).map(o => obsRow(o)).join("")}</div></div>
    <div class="panel span-12"><div class="panel-head"><h3>Open follow-ups</h3><button class="btn btn-ghost btn-sm" data-go="followups">Manage</button></div>
      ${openF.length ? openF.slice(0, 3).map(f => `<div class="check"><input type="checkbox" data-done="${f.id}" aria-label="Mark done"><div><div class="t">${esc(f.text)}</div><div class="meta" style="font-size:13px;color:var(--muted)">From ${esc(f.from)}${f.due ? " · " + (f.due.length === 10 ? "due " + fmtD(f.due) : f.due) : ""}</div></div></div>`).join("") : `<p class="empty">All caught up.</p>`}
    </div>
  </div>`;
};

P.tracker = r => {
  const filt = r.arg || "All";
  const list = S.obs.filter(o => filt === "All" || o.cat === filt);
  const from = rel(-27);
  const counts = Object.keys(CATS).map(c => [c, S.obs.filter(o => o.cat === c && o.date >= from).length]);
  const max = Math.max(1, ...counts.map(x => x[1]));
  return head("Concern tracker", `Short, dated notes on ${esc(S.child.name)}'s milestones and behaviour. Private to your family unless you share a summary.`, whoParent()) + `
  <div class="dash">
    <div class="panel span-7"><div class="panel-head"><h3>Add an observation</h3></div>${addForm()}</div>
    <div class="panel span-5"><div class="panel-head"><h3>Last 4 weeks by area</h3></div>
      <div style="display:grid;gap:12px">${counts.map(([c, n]) => `<div><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:5px"><span>${c}</span><b>${n}</b></div><div class="bar"><i style="width:${n / max * 100}%;background:${CATS[c].c}"></i></div></div>`).join("")}</div>
      <p style="font-size:13px;color:var(--muted);margin-top:16px">Counts show what you recorded, not how often something happens. They are not a score.</p>
    </div>
    <div class="panel span-12">
      <div class="panel-head"><h3>All observations <span style="color:var(--muted);font-weight:500">(${list.length})</span></h3>
        <div class="seg" id="filtSeg">${["All", ...Object.keys(CATS)].map(c => `<button type="button" class="${c === filt ? "on" : ""}" data-filter="${c}">${c}</button>`).join("")}</div></div>
      <div class="list">${list.length ? list.map(o => obsRow(o, true)).join("") : `<p class="empty">No observations in this area yet.</p>`}</div>
    </div>
  </div>`;
};

P.guidance = r => {
  const a = r.arg && ARTICLES.find(x => x.id === r.arg);
  if (a) setTimeout(() => openArticle(a), 0);
  return head("Guidance", "Plain-language information, reviewed by our clinical adviser. Respectful, practical and free.", whoParent()) + `
  <div class="articles">${ARTICLES.map(x => `<button class="panel article" data-art="${x.id}"><span class="chip ${x.k}">${x.tag}</span><h3>${x.t}</h3><p>${x.d}</p><div class="reviewed">${ic("ok", 14)} Clinically reviewed (sample)</div></button>`).join("")}</div>
  <div class="boundary" style="margin-top:22px">${ic("shield", 20)}<span>This information supports your conversations with professionals. It does not diagnose and is not a substitute for clinical advice. In an emergency, call 112.</span></div>`;
};
function openArticle(a) {
  modal(`<span class="chip ${a.k}">${a.tag}</span><h2 style="margin-top:10px">${a.t}</h2><div class="summary-doc" style="box-shadow:none;border:0;padding:0;margin-top:10px">${a.body}</div>
    <div class="reviewed" style="margin-top:18px">${ic("ok", 14)} Reviewed by clinical adviser · sample content for the prototype</div>
    <div class="modal-actions"><button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" data-close data-go="directory">Find a professional</button></div>`);
}

const DF = { q: "", spec: "All", city: "All", lang: "All", mode: "All", max: 1500, low: false, sort: "fee" };
P.directory = () => {
  const specs = ["All", ...new Set(PROS.map(p => p.spec))];
  const cities = ["All", ...new Set(PROS.map(p => p.city))];
  const langs = ["All", ...new Set(PROS.flatMap(p => p.langs))].sort((a, b) => a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b));
  const sel = (id, opts, v, lbl) => `<select class="input" id="${id}" aria-label="${lbl}">${opts.map(o => `<option ${o === v ? "selected" : ""} value="${o}">${o === "All" ? lbl + ": all" : o}</option>`).join("")}</select>`;
  return head("Find a professional", "Every listing is checked for qualification and registration. Order is set only by the filters you choose: no paid ranking.", whoParent()) + `
  <div class="panel" style="margin-bottom:18px">
    <div class="filters" style="margin:0">
      <input class="input search" id="fq" placeholder="Search name, speciality or area" value="${esc(DF.q)}">
      ${sel("fspec", specs, DF.spec, "Speciality")}
      ${sel("fcity", cities, DF.city, "Location")}
      ${sel("flang", langs, DF.lang, "Language")}
      ${sel("fmode", ["All", "In-person", "Online"], DF.mode, "Mode")}
    </div>
    <div class="filters" style="margin:14px 0 0">
      <label style="display:flex;align-items:center;gap:10px;font-size:14px;flex:1;min-width:240px">Max fee <input type="range" id="fmax" min="0" max="1500" step="100" value="${DF.max}" style="flex:1;accent-color:var(--teal)"><b id="fmaxL" style="min-width:64px">${inr(DF.max)}</b></label>
      <label style="display:flex;gap:8px;align-items:center;font-size:14px;cursor:pointer"><input type="checkbox" id="flow" ${DF.low ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--teal)"> Lower-cost options only</label>
      <select class="input" id="fsort" aria-label="Sort"><option value="fee" ${DF.sort === "fee" ? "selected" : ""}>Sort: lowest fee</option><option value="next" ${DF.sort === "next" ? "selected" : ""}>Sort: soonest available</option><option value="exp" ${DF.sort === "exp" ? "selected" : ""}>Sort: most experience</option></select>
    </div>
  </div>
  <div id="proList"></div>`;
};
function drawPros() {
  const el = $("#proList"); if (!el) return;
  const q = DF.q.toLowerCase();
  let list = PROS.filter(p =>
    (!q || [p.name, p.role, p.area, p.city, p.spec].join(" ").toLowerCase().includes(q)) &&
    (DF.spec === "All" || p.spec === DF.spec) && (DF.city === "All" || p.city === DF.city) &&
    (DF.lang === "All" || p.langs.includes(DF.lang)) &&
    (DF.mode === "All" || p.mode.toLowerCase().includes(DF.mode.toLowerCase())) &&
    p.fee <= DF.max && (!DF.low || p.low || p.fee <= 500));
  list.sort((a, b) => DF.sort === "fee" ? a.fee - b.fee : DF.sort === "next" ? a.next - b.next : b.exp - a.exp);
  el.innerHTML = `<p style="color:var(--muted);font-size:14px;margin-bottom:12px">${list.length} of ${PROS.length} verified listings · sample data</p>` + (list.length ? `<div class="pro-grid">${list.map(p => `
    <div class="panel pro">
      <div class="pro-top"><div class="avatar" style="background:${proColor(p.id)}">${p.centre ? ic("home", 20) : initials(p.name)}</div><div><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="chip ok">${ic("ok", 13)} ${esc(p.reg)}</span>${p.low ? `<span class="chip sun">${esc(p.low)}</span>` : ""}</div>
      <div class="pro-facts">
        <div><small>Fee per session</small><b>${inr(p.fee)}</b></div>
        <div><small>Next available</small>${p.next === 1 ? "Tomorrow" : `In ${p.next} days`}</div>
        <div><small>Location</small>${p.city === "Online" ? "Online only" : esc((p.area ? p.area + ", " : "") + p.city)}</div>
        <div><small>Languages</small>${esc(p.langs.join(", "))}</div>
      </div>
      <div style="font-size:13.5px;color:var(--ink-2)">${esc(p.mode)}${p.exp ? ` · ${p.exp} yrs experience` : ""}</div>
      <div class="actions"><button class="btn btn-primary btn-sm" data-book="${p.id}">Book a visit</button></div>
    </div>`).join("")}</div>` : `<div class="panel empty">No listings match. Try widening the fee or location.</div>`);
}
function bindDirectory() {
  const upd = () => {
    DF.q = $("#fq").value; DF.spec = $("#fspec").value; DF.city = $("#fcity").value; DF.lang = $("#flang").value; DF.mode = $("#fmode").value;
    DF.max = +$("#fmax").value; DF.low = $("#flow").checked; DF.sort = $("#fsort").value; $("#fmaxL").textContent = inr(DF.max); drawPros();
  };
  ["#fq", "#fspec", "#fcity", "#flang", "#fmode", "#fmax", "#flow", "#fsort"].forEach(s => $(s)?.addEventListener("input", upd));
  drawPros();
}

function openBooking(pid) {
  const p = proById(pid);
  const days = [p.next, p.next + 1, p.next + 2, p.next + 4];
  const times = ["9:30 am", "11:00 am", "2:30 pm", "5:00 pm"];
  modal(`<button class="close" data-close aria-label="Close">×</button>
    <span class="eyebrow">Book a visit</span><h2 style="margin-top:6px">${esc(p.name)}</h2>
    <p style="color:var(--muted)">${esc(p.role)} · ${inr(p.fee)} per session, paid directly to the professional</p>
    <div class="field" style="margin-top:18px"><label>Day</label><div class="slots" id="bDay">${days.map((d, i) => `<button type="button" data-v="${rel(d)}" class="${i === 0 ? "on" : ""}">${fmtDL(rel(d)).replace(/,? \d{4}$/, "")}</button>`).join("")}</div></div>
    <div class="field" style="margin-top:14px"><label>Time</label><div class="slots" id="bTime">${times.map((t, i) => `<button type="button" data-v="${t}" class="${i === 1 ? "on" : ""}">${t}</button>`).join("")}</div></div>
    ${p.mode.includes("&") ? `<div class="field" style="margin-top:14px"><label>Mode</label><div class="slots" id="bMode"><button type="button" class="on" data-v="In-person">In-person</button><button type="button" data-v="Online">Online</button></div></div>` : ""}
    <div class="panel" style="margin-top:18px;background:var(--teal-soft);border-color:transparent;display:flex;gap:14px;align-items:flex-start">
      <label class="toggle"><input type="checkbox" id="bShare" checked><span></span></label>
      <div><b>Share my pre-visit summary with ${esc(p.name)}</b><p style="font-size:14px;color:var(--ink-2);margin-top:2px">Last ${S.sumOpts.weeks} weeks of ${esc(S.child.name)}'s observations and your questions. You can withdraw it any time.</p></div>
    </div>
    <p style="font-size:13px;color:var(--muted);margin-top:14px">The platform takes no commission on bookings.</p>
    <div class="modal-actions"><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="bConfirm">Confirm booking</button></div>`);
  $$("#layer .slots").forEach(seg => seg.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", seg).forEach(x => x.classList.remove("on")); b.classList.add("on"); }));
  $("#bConfirm").onclick = () => {
    const a = { id: uid(), pro: pid, date: $("#bDay .on").dataset.v, time: $("#bTime .on").dataset.v, mode: $("#bMode .on")?.dataset.v || p.mode, family: `${S.parent.name} (${S.child.name}, 3 yrs)`, status: "upcoming", snap: $("#bShare").checked ? buildSnap() : null, mine: true };
    S.appts.push(a);
    S.follow.push({ id: uid(), from: "Platform reminder", text: `Visit with ${p.name}: ${fmtD(a.date)}, ${a.time}. Note any questions in your summary beforehand.`, due: a.date, done: false });
    save(); closeModal(); toast(`Booked with ${p.name}${a.snap ? " · summary shared" : ""}`); go("visits");
  };
}

P.summary = () => {
  const o = S.sumOpts, snap = buildSnap();
  const upcoming = S.appts.filter(a => a.mine && a.status === "upcoming");
  return head("Pre-visit summary", "Choose what goes in. Preview exactly what the professional will see. Share only if and when you want to.", whoParent()) + `
  <div class="dash">
    <div class="span-5" style="display:grid;gap:18px;align-content:start">
      <div class="panel">
        <h3>What to include</h3>
        <div class="field" style="margin-top:14px"><label>Period</label><div class="seg" id="sWeeks">${[2, 4, 8].map(w => `<button type="button" data-v="${w}" class="${o.weeks === w ? "on" : ""}">Last ${w} weeks</button>`).join("")}</div></div>
        <div class="field" style="margin-top:14px"><label>Areas</label><div class="seg" id="sCats">${Object.keys(CATS).map(c => `<button type="button" data-v="${c}" class="${o.cats.includes(c) ? "on" : ""}">${c}</button>`).join("")}</div></div>
        <label style="display:flex;gap:8px;align-items:center;margin-top:14px;cursor:pointer;font-size:15px"><input type="checkbox" id="sStar" ${o.onlyStar ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--teal)"> Key observations: only ones I marked important</label>
        <div class="field" style="margin-top:14px"><label for="sQ">My questions for the visit (one per line)</label><textarea class="input" id="sQ">${esc(o.questions)}</textarea></div>
      </div>
      <div class="panel">
        <h3>Share with</h3>
        <div class="list" style="margin-top:8px">${upcoming.length ? upcoming.map(a => { const p = proById(a.pro); return `
          <div class="li" style="align-items:center"><div class="grow"><b>${esc(p.name)}</b><div class="meta">${fmtD(a.date)}, ${a.time} · ${a.snap ? `shared ${fmtD(a.snap.generated)}` : "not shared"}</div></div>
          ${a.snap ? `<button class="btn btn-ghost btn-sm" data-share="${a.id}">Update</button><button class="btn btn-ghost btn-sm" data-revoke="${a.id}">Withdraw</button>` : `<button class="btn btn-primary btn-sm" data-share="${a.id}">Share</button>`}</div>`; }).join("") : `<p style="color:var(--muted);margin-top:6px">No upcoming visits. <a href="#/parent/directory">Find a professional</a>.</p>`}</div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost" id="sPrint">Print or save as PDF</button></div>
    </div>
    <div class="span-7"><div id="sPrev">${summaryDoc(snap)}</div></div>
  </div>`;
};
function bindSummary() {
  const o = S.sumOpts;
  const redraw = () => { save(); $("#sPrev").innerHTML = summaryDoc(buildSnap()); };
  $("#sWeeks").onclick = e => { const b = e.target.closest("button"); if (!b) return; o.weeks = +b.dataset.v; $$("#sWeeks button").forEach(x => x.classList.toggle("on", x === b)); redraw(); };
  $("#sCats").onclick = e => { const b = e.target.closest("button"); if (!b) return; const c = b.dataset.v; o.cats = o.cats.includes(c) ? o.cats.filter(x => x !== c) : [...o.cats, c]; b.classList.toggle("on"); redraw(); };
  $("#sStar").onchange = e => { o.onlyStar = e.target.checked; redraw(); };
  $("#sQ").oninput = e => { o.questions = e.target.value; redraw(); };
  $("#sPrint").onclick = () => window.print();
}

P.visits = () => {
  const mine = S.appts.filter(a => a.mine).sort((a, b) => b.date.localeCompare(a.date));
  return head("Visits", "Upcoming and past appointments, with what you shared.", whoParent()) + `
  <div class="dash">${mine.map(a => { const p = proById(a.pro); const d = daysFrom(a.date); return `
    <div class="panel span-6">
      <div class="pro-top"><div class="avatar" style="background:${proColor(p.id)}">${p.centre ? ic("home", 20) : initials(p.name)}</div><div><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div>
      <span class="chip ${a.status === "upcoming" ? "teal" : ""}" style="margin-left:auto">${a.status === "upcoming" ? (d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`) : "Completed"}</span></div>
      <div class="pro-facts" style="margin-top:14px"><div><small>When</small>${fmtDL(a.date)}, ${a.time}</div><div><small>Mode · fee</small>${esc(a.mode)} · ${inr(p.fee)}</div></div>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;align-items:center">
        ${a.status === "upcoming" ? (a.snap ? `<span class="chip ok">✓ Summary shared</span><button class="btn btn-ghost btn-sm" data-viewsnap="${a.id}">View what they see</button><button class="btn btn-ghost btn-sm" data-revoke="${a.id}">Withdraw</button>` : `<span class="chip sun">Summary not shared</span><button class="btn btn-primary btn-sm" data-share="${a.id}">Share summary</button>`) + `<button class="btn btn-ghost btn-sm" data-cancel="${a.id}">Cancel visit</button>` : `<button class="btn btn-ghost btn-sm" data-go="followups">See agreed next steps</button>`}
      </div>
    </div>`; }).join("")}
    <div class="panel span-12" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><b>Need another appointment?</b><p style="color:var(--muted)">Compare fees, languages and online options.</p></div><button class="btn btn-primary" data-go="directory">Find a professional</button></div>
  </div>`;
};

P.followups = () => {
  const open = myF().filter(f => !f.done), done = myF().filter(f => f.done);
  const row = f => `<div class="check ${f.done ? "done" : ""}"><input type="checkbox" data-done="${f.id}" ${f.done ? "checked" : ""} aria-label="Mark done"><div class="grow"><div class="t">${esc(f.text)}</div><div style="font-size:13px;color:var(--muted);margin-top:2px">From ${esc(f.from)}${f.due ? " · " + (f.due.length === 10 ? (f.due < rel(0) && !f.done ? `<span style="color:var(--coral)">was due ${fmtD(f.due)}</span>` : "due " + fmtD(f.due)) : esc(f.due)) : ""}</div></div></div>`;
  const nextOpen = open[0];
  return head("Follow-ups", "Agreed next steps from your visits, in one list, with gentle reminders.", whoParent()) + `
  <div class="dash">
    <div class="panel span-7"><div class="panel-head"><h3>To do <span style="color:var(--muted);font-weight:500">(${open.length})</span></h3></div>${open.length ? open.map(row).join("") : `<p class="empty">All caught up. Nice work.</p>`}
      ${done.length ? `<h3 style="margin-top:22px;font-size:15px;color:var(--muted)">Done (${done.length})</h3>${done.map(row).join("")}` : ""}</div>
    <div class="span-5" style="display:grid;gap:18px;align-content:start">
      <div class="panel"><div style="display:flex;gap:14px;align-items:flex-start"><label class="toggle"><input type="checkbox" id="waT" ${S.whatsapp ? "checked" : ""}><span></span></label><div><b>WhatsApp reminders</b><p style="font-size:14px;color:var(--ink-2)">A short nudge for open steps and upcoming visits, sent to ${esc(S.parent.phone)}.</p></div></div>
        ${S.whatsapp && nextOpen ? `<div style="margin-top:16px;background:#e7f5ec;border-radius:14px;padding:14px"><div style="font-size:12px;color:var(--muted);margin-bottom:6px;display:flex;gap:6px;align-items:center">${ic("wa", 14)} Preview · 7:30 pm</div><div style="background:#fff;border-radius:10px 10px 10px 2px;padding:10px 12px;font-size:14px;box-shadow:0 1px 1px rgba(0,0,0,.06)">Hi ${esc(S.parent.name)} 👋 Gentle reminder for ${esc(S.child.name)}: “${esc(nextOpen.text.length > 90 ? nextOpen.text.slice(0, 88) + "…" : nextOpen.text)}” Reply DONE when finished.</div></div>` : ""}
      </div>
      <div class="panel"><h3>Log progress on a step</h3><p style="font-size:14px;color:var(--ink-2);margin-top:6px">Steps often ask you to notice something. Add it to the tracker so it appears in your next summary.</p><button class="btn btn-ghost btn-sm" style="margin-top:12px" data-go="tracker">Open concern tracker</button></div>
    </div>
  </div>`;
};

P.plans = () => `${head("Plans", "Essential help never depends on payment. Prices shown are test prices for the pilot.", whoParent())}
  <div class="dash">
    <div class="panel span-6 price-card ${S.plan === "free" ? "hl" : ""}"><span class="chip">Current plan</span><h3 style="margin-top:12px;font-size:22px">Free core</h3><div class="amt">₹0</div>
      <ul><li>Concern tracker</li><li>Clinically reviewed guidance</li><li>Verified directory with visible fees</li><li>Pre-visit summary and sharing</li><li>Booking and follow-ups</li></ul></div>
    <div class="panel span-6 price-card hl" style="border-color:var(--teal)"><span class="chip teal">Optional</span><h3 style="margin-top:12px;font-size:22px">Family Plus</h3><div class="amt">₹99<small> / month</small></div>
      <ul><li>Detailed summaries with trends over time</li><li>Access for up to 4 caregivers (e.g. grandparents, nanny)</li><li>Extended reminders and routines</li></ul>
      <div style="margin-top:auto;padding-top:18px">${S.preorder ? `<span class="chip ok">✓ You pre-ordered Family Plus. Thank you!</span><button class="btn btn-ghost btn-sm" id="unPre" style="margin-left:8px">Cancel (full refund)</button>` : `<button class="btn btn-primary" id="preBtn">Pre-order with full refund option</button>`}</div></div>
    <div class="panel span-12" style="background:var(--sun-soft);border-color:#f0dcae"><b>Why a pre-order?</b> Our questionnaire could not prove that families will pay (hypothesis H3 was not validated). A real, refundable pre-order is the payment test in our pilot. In this demo no money is taken.</div>
  </div>`;

P.privacy = () => {
  const shared = S.appts.filter(a => a.mine && a.snap && a.status === "upcoming");
  return head("Privacy & consent", "Your child's record belongs to your family. Here is exactly who can see what.", whoParent()) + `
  <div class="dash">
    <div class="panel span-7"><h3>Who can see ${esc(S.child.name)}'s summary</h3>
      <div class="list" style="margin-top:8px">${shared.length ? shared.map(a => { const p = proById(a.pro); return `<div class="li" style="align-items:center"><div class="avatar" style="background:${proColor(p.id)};width:36px;height:36px;font-size:13px">${initials(p.name)}</div><div class="grow"><b>${esc(p.name)}</b><div class="meta">Summary of last ${a.snap.weeks} weeks · shared ${fmtD(a.snap.generated)} · for visit on ${fmtD(a.date)}</div></div><button class="btn btn-ghost btn-sm" data-revoke="${a.id}">Withdraw</button></div>`; }).join("") : `<p class="empty">Nobody. Your observations are private.</p>`}</div>
      <p style="font-size:14px;color:var(--muted);margin-top:12px">Professionals never see your full tracker, only the summary you choose to share.</p></div>
    <div class="span-5" style="display:grid;gap:18px;align-content:start">
      <div class="panel"><h3>Consent settings</h3>
        <div style="display:flex;gap:14px;margin-top:14px"><label class="toggle"><input type="checkbox" checked disabled><span></span></label><div><b>Verified parental consent</b><p style="font-size:14px;color:var(--ink-2)">Given ${fmtD(rel(-40))} via OTP. Required to keep a child's record.</p></div></div>
        <div style="display:flex;gap:14px;margin-top:14px"><label class="toggle"><input type="checkbox" checked disabled><span></span></label><div><b>Share only when I choose</b><p style="font-size:14px;color:var(--ink-2)">Always on. Nothing is shared automatically.</p></div></div>
        <div style="display:flex;gap:14px;margin-top:14px"><label class="toggle"><input type="checkbox" id="resT" ${S.research ? "checked" : ""}><span></span></label><div><b>Anonymised research use</b><p style="font-size:14px;color:var(--ink-2)">Off by default. No ads, no sale of data, ever.</p></div></div>
      </div>
      <div class="panel"><h3>Your data</h3><div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" id="dlData">Download my data</button><button class="btn btn-ghost btn-sm" id="delData" style="color:#b5523a">Delete everything</button></div></div>
      <div class="boundary" style="margin:0">${ic("shield", 20)}<span>Designed for the Digital Personal Data Protection Act, 2023: verifiable parental consent, minimum data, no tracking or targeted advertising directed at children.</span></div>
    </div>
  </div>`;
};

/* ---------- PRO PAGES ---------- */
const PR = {};
const myAppts = () => S.appts.filter(a => a.pro === ME_PRO && a.status === "upcoming").sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

PR.phome = () => {
  const ap = myAppts();
  const sent = S.follow.filter(f => f.from === proById(ME_PRO).name).length;
  return head("Good morning, Dr. Reddy", "Your upcoming consultations and what families have shared.", whoPro()) + `
  <div class="dash">
    <div class="panel kpi span-4"><b>${ap.length}</b><span>upcoming consultations</span></div>
    <div class="panel kpi span-4"><b>${ap.filter(a => a.snap).length} / ${ap.length}</b><span>families shared a pre-visit summary</span></div>
    <div class="panel kpi span-4"><b>${sent}</b><span>next steps you've sent to families</span></div>
    <div class="panel span-12"><div class="panel-head"><h3>Upcoming</h3></div>
      <div class="list">${ap.map(a => { const d = daysFrom(a.date); return `<div class="li" style="align-items:center">
        <div style="width:72px;flex:none"><b style="font-family:var(--serif);font-size:20px">${fmtD(a.date)}</b><div class="meta">${a.time}</div></div>
        <div class="grow"><b>${esc(a.family)}</b><div class="meta">${esc(a.mode)} · ${d === 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`}</div></div>
        ${a.snap ? `<span class="chip ok">✓ Summary shared</span><button class="btn btn-primary btn-sm" data-go="inbox" data-arg="${a.id}">Open</button>` : `<span class="chip">No summary shared</span>`}
      </div>`; }).join("") || `<p class="empty">No upcoming consultations.</p>`}</div></div>
    <div class="panel span-12" style="background:var(--teal-soft);border-color:transparent"><b>Why this matters:</b> in our research, 5 of 5 professionals named missing home behaviour history as a major challenge. Summaries arrive before the visit so consultation time goes further.</div>
  </div>`;
};

PR.inbox = r => {
  const ap = myAppts().filter(a => a.snap);
  const cur = ap.find(a => a.id === r.arg) || ap[0];
  const mineSteps = cur ? S.follow.filter(f => f.apptId === cur.id) : [];
  return head("Shared summaries", "Parent-controlled records, shared before the visit. Read-only; parents can withdraw access.", whoPro()) + (ap.length ? `
  <div class="dash">
    <div class="panel span-4" style="align-self:start"><h3>Inbox</h3><div class="list" style="margin-top:8px">${ap.map(a => `<button class="li" data-go="inbox" data-arg="${a.id}" style="width:100%;border-left:0;border-right:0;border-bottom:0;background:${a === cur ? "var(--teal-soft)" : "transparent"};text-align:left;cursor:pointer;padding:12px;border-radius:10px"><div class="grow"><b>${esc(a.snap.child.name)}, ${esc(a.snap.child.age)}</b><div class="meta">Visit ${fmtD(a.date)}, ${a.time}</div></div></button>`).join("")}</div></div>
    <div class="span-8" style="display:grid;gap:18px">
      ${summaryDoc(cur.snap, true)}
      <div class="panel"><div class="panel-head"><h3>Agreed next steps for ${esc(cur.snap.child.name)}'s family</h3><span class="chip teal">Sent to the parent's follow-up list</span></div>
        ${mineSteps.length ? `<div style="margin-bottom:12px">${mineSteps.map(f => `<div class="check"><span style="color:var(--teal)">${ic("ok", 18)}</span><div>${esc(f.text)}<div style="font-size:13px;color:var(--muted)">${f.done ? "✓ Marked done by parent" : "Open"} · ${f.due.length === 10 ? "due " + fmtD(f.due) : esc(f.due)}</div></div></div>`).join("")}</div>` : ""}
        <form id="stepForm" class="form-grid">
          <div class="field full"><label for="stepT">Next step</label><input class="input" id="stepT" required placeholder="e.g. Start OT assessment for sensory needs; book with an OT near home"></div>
          <div class="field"><label for="stepD">Due / frequency</label><select class="input" id="stepD"><option value="${rel(7)}">In 1 week</option><option value="${rel(14)}">In 2 weeks</option><option value="Daily">Daily</option><option value="${rel(30)}">Before next review</option></select></div>
          <div class="field" style="align-self:end"><button class="btn btn-primary" type="submit">Send to family</button></div>
        </form>
        <div class="seg" style="margin-top:12px">${["Book an OT sensory assessment", "Keep logging sound reactions for 2 more weeks", "Review again in 6 weeks"].map(s => `<button type="button" data-quick="${esc(s)}">+ ${s}</button>`).join("")}</div>
      </div>
    </div>
  </div>` : `<div class="panel empty">No summaries shared with you yet.</div>`);
};
function bindInbox(r) {
  const f = $("#stepForm"); if (!f) return;
  const ap = myAppts().filter(a => a.snap); const cur = ap.find(a => a.id === r.arg) || ap[0];
  const send = text => {
    S.follow.push({ id: uid(), from: proById(ME_PRO).name, text, due: $("#stepD").value, done: false, apptId: cur.id, forOther: !cur.mine });
    save(); toast(cur.mine ? `Sent to ${S.parent.name}'s follow-up list` : "Sent to the family's follow-up list"); render();
  };
  f.onsubmit = e => { e.preventDefault(); const t = $("#stepT").value.trim(); if (t) send(t); };
  $$("[data-quick]").forEach(b => b.onclick = () => send(b.dataset.quick));
}

PR.listing = () => {
  const p = proById(ME_PRO);
  return head("My listing", "This is how families see you. Position in results depends only on the filters they choose.", whoPro()) + `
  <div class="dash">
    <div class="panel pro span-6">
      <div class="pro-top"><div class="avatar" style="background:${proColor(p.id)}">${initials(p.name)}</div><div><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="chip ok">${ic("ok", 13)} ${esc(p.reg)}</span></div>
      <div class="pro-facts"><div><small>Fee per session</small><b>${inr(p.fee)}</b></div><div><small>Next available</small>In ${p.next} days</div><div><small>Location</small>${esc(p.area + ", " + p.city)}</div><div><small>Languages</small>${esc(p.langs.join(", "))}</div></div>
      <div style="font-size:13.5px;color:var(--ink-2)">${esc(p.mode)} · ${p.exp} yrs experience</div>
    </div>
    <div class="panel span-6"><h3>Verification</h3>
      ${[["Qualification documents", "Checked " + fmtD(rel(-60))], ["Registration (State Medical Council)", "Checked " + fmtD(rel(-60))], ["Identity", "Checked " + fmtD(rel(-60))], ["Periodic re-check", "Due " + fmtD(rel(120))]].map(([a, b], i) => `<div class="check"><span style="color:${i < 3 ? "var(--ok)" : "var(--warn)"}">${ic(i < 3 ? "ok" : "cal", 18)}</span><div><b style="font-weight:600">${a}</b><div style="font-size:13px;color:var(--muted)">${b}</div></div></div>`).join("")}
    </div>
    <div class="panel span-12" style="display:flex;gap:10px;flex-wrap:wrap"><span class="chip ok">✓ No paid ranking</span><span class="chip ok">✓ No commission on bookings</span><span class="chip">Fees shown to families exactly as you set them</span></div>
  </div>`;
};

PR.pplan = () => head("Practice plan", "Software for professionals and therapy centres. Test price for the pilot.", whoPro()) + `
  <div class="dash">
    <div class="panel span-7 price-card hl"><span class="chip coral">Current: pilot trial</span><h3 style="margin-top:12px;font-size:22px">Practice software</h3><div class="amt">₹999<small> / month</small></div>
      <ul><li>Verified listing in the directory</li><li>Parent-shared pre-visit summaries before each consultation</li><li>Scheduling and reminders</li><li>Agreed next steps sent straight to families</li><li>Summaries can be printed alongside your own records</li></ul></div>
    <div class="panel span-5"><h3>How the platform earns</h3>
      <div class="list" style="margin-top:8px">
        <div class="li"><div class="grow"><b>Professional subscriptions</b><div class="meta">40 × ₹999 ≈ ₹39,960 a month</div></div></div>
        <div class="li"><div class="grow"><b>Family Plus (optional)</b><div class="meta">₹99 a month; core stays free</div></div></div>
        <div class="li"><div class="grow"><b>CSR &amp; institutional sponsorship</b><div class="meta">Supports early operations</div></div></div>
        <div class="li"><div class="grow"><b style="color:#b5523a">Never</b><div class="meta">Paid ranking or referral commission</div></div></div>
      </div></div>
  </div>`;

/* ---------- modal / toast ---------- */
function modal(html) {
  $("#layer").innerHTML = `<div class="modal-bg" id="mbg"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  $("#mbg").addEventListener("click", e => { if (e.target.id === "mbg" || e.target.closest("[data-close]")) { const g = e.target.closest("[data-go]"); closeModal(); if (g) go(g.dataset.go); } });
}
function closeModal() { $("#layer").innerHTML = ""; if (/\/guidance\//.test(location.hash)) history.replaceState(null, "", "#/parent/guidance"); }
let tt;
function toast(msg) {
  $$(".toast").forEach(t => t.remove());
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t);
  clearTimeout(tt); tt = setTimeout(() => t.remove(), 2800);
}
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- render ---------- */
function render() {
  const r = route();
  renderNav(r);
  const pages = r.role === "pro" ? PR : P;
  const fn = pages[r.page] || pages[r.role === "pro" ? "phome" : "home"];
  $("#main").innerHTML = fn(r);
  bindAddForm();
  if (r.page === "directory") bindDirectory();
  if (r.page === "summary") bindSummary();
  if (r.page === "inbox") bindInbox(r);
  $("#side").classList.remove("open");
  document.title = (r.role === "pro" ? "Professional" : "Parent") + " · Autism Support Platform demo";
}

document.addEventListener("click", e => {
  const t = e.target.closest("[data-go],[data-del],[data-star],[data-book],[data-art],[data-share],[data-revoke],[data-cancel],[data-viewsnap],[data-filter],#walkT,#preBtn,#unPre,#dlData,#delData");
  if (!t || t.closest("#layer")) return;
  const d = t.dataset;
  if (d.go) { go(d.go, d.arg); return; }
  if (d.del) { S.obs = S.obs.filter(o => o.id !== d.del); save(); toast("Observation deleted"); render(); return; }
  if (d.star) { const o = S.obs.find(x => x.id === d.star); o.star = !o.star; save(); render(); return; }
  if (d.book) { openBooking(d.book); return; }
  if (d.art) { openArticle(ARTICLES.find(a => a.id === d.art)); return; }
  if (d.filter) { go("tracker", d.filter === "All" ? "" : d.filter); return; }
  if (d.share) { const a = S.appts.find(x => x.id === d.share); a.snap = buildSnap(); save(); toast(`Summary shared with ${proById(a.pro).name}`); render(); return; }
  if (d.revoke) { const a = S.appts.find(x => x.id === d.revoke); a.snap = null; save(); toast(`Access withdrawn from ${proById(a.pro).name}`); render(); return; }
  if (d.cancel) { const a = S.appts.find(x => x.id === d.cancel); S.appts = S.appts.filter(x => x !== a); save(); toast("Visit cancelled"); render(); return; }
  if (d.viewsnap) { const a = S.appts.find(x => x.id === d.viewsnap); modal(`<button class="close" data-close aria-label="Close">×</button><p style="color:var(--muted);margin-bottom:14px">Exactly what ${esc(proById(a.pro).name)} sees:</p>${summaryDoc(a.snap)}`); return; }
  if (t.id === "walkT") { S.walkOpen = !S.walkOpen; save(); render(); return; }
  if (t.id === "preBtn") {
    modal(`<span class="eyebrow">Payment test</span><h2 style="margin-top:6px">Pre-order Family Plus</h2><p style="margin-top:10px;color:var(--ink-2)">₹99 a month, starting when Family Plus launches. You can cancel before launch for a <b>full refund</b>. The free core stays free either way.</p><p style="margin-top:10px;font-size:14px;color:var(--muted)">Demo only: no payment is taken.</p><div class="modal-actions"><button class="btn btn-ghost" data-close>Not now</button><button class="btn btn-primary" id="preOk">Pre-order for ₹99</button></div>`);
    $("#preOk").onclick = () => { S.preorder = true; save(); closeModal(); toast("Pre-order recorded. Thank you!"); render(); };
    return;
  }
  if (t.id === "unPre") { S.preorder = false; save(); toast("Pre-order cancelled · full refund"); render(); return; }
  if (t.id === "dlData") {
    const blob = new Blob([JSON.stringify({ child: S.child, observations: S.obs, visits: S.appts.filter(a => a.mine), followups: myF() }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "my-family-data.json"; a.click(); URL.revokeObjectURL(a.href); return;
  }
  if (t.id === "delData") {
    modal(`<h2>Delete everything?</h2><p style="margin-top:10px;color:var(--ink-2)">In the real service this permanently deletes ${esc(S.child.name)}'s record. In this demo it resets the sample data.</p><div class="modal-actions"><button class="btn btn-ghost" data-close>Keep my data</button><button class="btn btn-coral" id="delOk">Delete</button></div>`);
    $("#delOk").onclick = () => { reset(); closeModal(); toast("Data deleted · demo reset"); };
  }
});
document.addEventListener("change", e => {
  if (e.target.dataset?.done) { const f = S.follow.find(x => x.id === e.target.dataset.done); f.done = e.target.checked; save(); if (f.done) toast("Nice. Marked as done."); render(); }
  if (e.target.id === "waT") { S.whatsapp = e.target.checked; save(); render(); }
  if (e.target.id === "resT") { S.research = e.target.checked; save(); }
});

$$(".role-switch button").forEach(b => b.onclick = () => { S.role = b.dataset.role; save(); location.hash = `#/${S.role}/${S.role === "pro" ? "phome" : "home"}`; });
$("#menuBtn").onclick = () => $("#side").classList.toggle("open");
function reset() { S = seed(); S._init = false; save(); load(); location.hash = "#/parent/home"; render(); }
$("#resetBtn").onclick = () => { reset(); toast("Demo data reset"); };
addEventListener("hashchange", render);

load();
render();
})();
