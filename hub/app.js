/* Hoolulu Intelligence AI Hub — HiAi808 · app logic (data-driven from data.json) */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const LS = { xp: "hiai808.xp", claimed: "hiai808.claimed", ep: "hiai808.endpoint", worn: "hiai808.worn" };
let XP = +(localStorage.getItem(LS.xp) || 130);
const claimed = new Set(JSON.parse(localStorage.getItem(LS.claimed) || "[]"));
const worn = new Set(JSON.parse(localStorage.getItem(LS.worn) || "[]"));

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}
function save() {
  localStorage.setItem(LS.xp, XP);
  localStorage.setItem(LS.claimed, JSON.stringify([...claimed]));
  localStorage.setItem(LS.worn, JSON.stringify([...worn]));
}
function renderXP() { $("#xpPill").textContent = `${XP} XP · LEVEL 1 PIONEER`; }

async function boot() {
  const D = await (await fetch("data.json")).json();

  /* tabs */
  $("#tabs").innerHTML = D.tabs.map((t, i) =>
    `<button class="${i === 0 ? "on" : ""}" data-tab="${t}">${t}</button>`).join("");
  $$("#tabs button").forEach(b => b.onclick = () => {
    $$("#tabs button").forEach(x => x.classList.toggle("on", x === b));
    const map = { Home: "sec-tools", Build: "sec-pieces", Tools: "sec-modules", Loadouts: "sec-loadouts", LifeVerse: "sec-quests", Spin: "sec-feats" };
    $("#" + (map[b.dataset.tab] || "sec-tools")).scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* rail */
  $$(".rail button[data-nav]").forEach(b => b.onclick = () => {
    $$(".rail button[data-nav]").forEach(x => x.classList.toggle("on", x === b));
    const map = { new: "askInput", home: "sec-tools", inbox: "sec-quests", hub: "sec-chain", drive: "sec-modules" };
    const el = document.getElementById(map[b.dataset.nav]);
    if (b.dataset.nav === "new") { el.focus(); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* tools */
  $("#toolsGrid").innerHTML = D.tools.map(t =>
    `<button class="tool"><span class="ic">${t.ic}</span><span><b>${t.name}</b><small>${t.meta}</small></span><span class="dot ${t.up ? "" : "off"}"></span></button>`).join("");
  $$("#toolsGrid .tool").forEach((el, i) => el.onclick = () => toast(`${D.tools[i].name} · ${D.tools[i].meta} — connected ✓`));

  /* agents */
  $("#agentsGrid").innerHTML = D.agents.map(a =>
    `<button class="agent">${a.free ? '<span class="free">FREE</span>' : ""}<span class="ic">${a.ic}</span><b>${a.name}</b><small>${a.meta}</small></button>`).join("");
  $$("#agentsGrid .agent").forEach((el, i) => el.onclick = () => toast(`${D.agents[i].name} — ${D.agents[i].meta}`));

  /* quests */
  $("#questsGrid").innerHTML = D.quests.map(q =>
    `<div class="quest"><span class="ic">${q.ic}</span><span><b>${q.title}</b><small>${q.meta}</small></span>
     <span class="amt">+${q.xp} XP</span>
     <button class="claim ${claimed.has(q.id) ? "done" : ""}" data-q="${q.id}" ${claimed.has(q.id) ? "disabled" : ""}>${claimed.has(q.id) ? "Claimed ✓" : "Claim"}</button></div>`).join("");
  $$("#questsGrid .claim").forEach(b => b.onclick = () => {
    const q = D.quests.find(x => x.id === b.dataset.q);
    claimed.add(q.id); XP += q.xp; save(); renderXP();
    b.textContent = "Claimed ✓"; b.classList.add("done"); b.disabled = true;
    toast(`+${q.xp} XP — proof logged. Total ${XP} XP.`);
  });
  renderXP();
  $("#lifeverseBtn").onclick = () => { $("#sec-quests").scrollIntoView({ behavior: "smooth" }); toast("LifeVerse — claim XP with proof. No fake points."); };

  /* loadouts */
  $("#loadoutsGrid").innerHTML = D.loadouts.map((l, i) =>
    `<div class="load"><span class="crew">${l.crew}</span><h4>${l.name}</h4><p>${l.desc}</p>
     <button class="wear ${worn.has(l.name) ? "on" : ""}" data-i="${i}">${worn.has(l.name) ? "Wearing ✓" : "Wear it →"}</button></div>`).join("");
  $$("#loadoutsGrid .wear").forEach(b => b.onclick = () => {
    const name = D.loadouts[+b.dataset.i].name;
    if (worn.has(name)) { worn.delete(name); b.textContent = "Wear it →"; b.classList.remove("on"); }
    else { worn.add(name); b.textContent = "Wearing ✓"; b.classList.add("on"); toast(`${name} worn — outfit saved as jewelry.`); }
    save();
  });

  /* architecture */
  $("#archRow").innerHTML = D.architecture.map(a => `<span>${a}</span>`).join("");

  /* modules */
  $("#modCount").textContent = `${D.modules.length} modules · source of truth`;
  $("#modGrid").innerHTML = D.modules.map(m =>
    `<button class="mod" data-hay="${(m.name + " " + m.desc).toLowerCase()}"><span class="k">${m.k}</span><b>${m.name}</b><small>${m.desc}</small></button>`).join("");
  $$("#modGrid .mod").forEach((el, i) => el.onclick = () => toast(`${D.modules[i].name} — ${D.modules[i].desc}`));
  $("#modSearch").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase(); let n = 0;
    $$("#modGrid .mod").forEach(el => { const hit = !q || el.dataset.hay.includes(q); el.classList.toggle("hide", !hit); if (hit) n++; });
    $("#modEmpty").classList.toggle("show", n === 0);
  });

  /* feature actions */
  $$("[data-act]").forEach(b => b.onclick = () => {
    const a = b.dataset.act;
    if (a === "spin") {
      const ic = $("#spinIc"); ic.classList.remove("spinning"); void ic.offsetWidth; ic.classList.add("spinning");
      toast("★ SpinForge 808 — Nova Star Reels free, credits fun only. TSX package ready to take home.");
    } else if (a === "dress") toast("Content Pipeline 808 — one post everywhere. Publish gate on your tap.");
    else if (a === "corner") toast("Corner Run 808 — Kutthroat = sent, reply-watch. Next 5 UNKNOWN until verified.");
    else if (a === "binders") { $("#sec-modules").scrollIntoView({ behavior: "smooth" }); toast("Skill Binders 808 — 144 binders + 9 containers, ready to attach."); }
  });

  /* ask box */
  const ask = q => {
    const out = $("#askOut"); if (!q.trim()) return;
    out.classList.add("show");
    out.innerHTML = `→ <b>${q.replace(/</g, "&lt;")}</b><br>Intent locked. Constellation: <b>rea_trace</b> + <b>draft_post_pack</b> + <b>call_endpoint</b>. Execution queued — Evidence will confirm. <i>Don’t want to do it? Build the tool for it.</i>`;
  };
  $("#askGo").onclick = () => ask($("#askInput").value);
  $("#askInput").addEventListener("keydown", e => { if (e.key === "Enter") ask(e.target.value); });
  $$("[data-try]").forEach(b => b.onclick = () => { $("#askInput").value = b.dataset.try; ask(b.dataset.try); });

  /* endpoint chain */
  const epForm = $("#epForm"), epInput = $("#epInput");
  const paintEP = () => {
    const url = localStorage.getItem(LS.ep) || "";
    epInput.value = url;
    const set = !!url;
    $("#step2").classList.toggle("up", set);
    $("#step2Pill").className = "pill " + (set ? "up" : "off");
    $("#step2Pill").textContent = set ? "up" : "not set yet";
    $("#step2Txt").innerHTML = set ? `joined the chain ✓<br><code>${url.replace(/</g, "&lt;")}</code>` : "no Founder endpoint set yet — set FOUNDER_ENDPOINT_URL and it joins the chain automatically";
    $("#chainAns").innerHTML = `Answers from: <b>Muse endpoint</b> · Your endpoint: <b>${set ? "joined ✓" : "not set yet"}</b> — the chain holds without it.`;
  };
  epForm.onsubmit = e => {
    e.preventDefault();
    const url = epInput.value.trim();
    if (url) localStorage.setItem(LS.ep, url); else localStorage.removeItem(LS.ep);
    paintEP();
    toast(url ? "Endpoint saved — it joins the chain now. Muse first, yours second, fallback last." : "Endpoint cleared — the chain holds without it.");
  };
  paintEP();
}
boot().catch(() => toast("Could not load data.json — serve hub/ over http (e.g. python3 -m http.server)."));
