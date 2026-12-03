/* X-A.R.V.I.S website · product showcase
   Live product tour, feature marquee, the "why" scroll story, a day without / with
   the platform, blind spots, the stack builder and the comparison matrix.
   Runs before main.js so its reveal targets are picked up by main.js's observer.
   Feature titles below must match js/catalog.js; unknown ones are dropped with a warning. */
(() => {
  "use strict";

  const CATALOG = window.XARVIS_CATALOG || [];
  const C = window.XARVIS || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const slug = (s) => String(s).toLowerCase().replace(/[™&]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const icon = (name) => `<span class="ms" aria-hidden="true">${esc(String(name || "widgets").replace(/_filled$/, ""))}</span>`;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ---------------- Catalogue lookups ---------------- */
  const feat = new Map();
  CATALOG.forEach((m) => m.sections.forEach((s) => s.items.forEach((it) => { if (!feat.has(it.title)) feat.set(it.title, { item: it, module: m }); })));
  const TOTAL = CATALOG.reduce((n, m) => n + m.sections.reduce((k, s) => k + s.items.length, 0), 0);
  const modColor = (title) => (C.modules && C.modules[title] && C.modules[title].color) || "var(--accent)";
  const known = (list, where) => list.filter((t) => feat.has(t) || (console.warn(`[showcase] unknown feature "${t}" in ${where}`), false));
  const fchip = (t) => {
    const f = feat.get(t); if (!f) return "";
    return `<a class="fchip" href="#f/${slug(t)}" style="--c:${modColor(f.module.title)}" title="${esc(f.module.title)}">${icon(f.item.icon)}<span>${esc(t)}</span></a>`;
  };

  /* Timers that die together when a tour scene changes */
  function timers() {
    const ids = [], hooks = [];
    return {
      every(ms, fn) { ids.push(setInterval(fn, ms)); },
      after(ms, fn) { ids.push(setTimeout(fn, ms)); },
      onClear(fn) { hooks.push(fn); },
      clear() { ids.forEach((i) => { clearInterval(i); clearTimeout(i); }); ids.length = 0; hooks.splice(0).forEach((f) => f()); }
    };
  }
  function tween(T, to, dur, fn, from = 0) {
    if (reduced) { fn(to); return; }
    let alive = true; if (T) T.onClear(() => { alive = false; });
    const t0 = performance.now();
    const step = (t) => { if (!alive) return; const p = Math.min(1, (t - t0) / dur); fn(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* =========================================================
     DATA
     ========================================================= */
  const TOOLS = [
    { name: "SIEM console", icon: "monitor_heart", covers: ["SIEM Overview", "Monitoring Hub", "Log Investigation", "Security Posture"] },
    { name: "EDR console", icon: "shield", covers: ["Endpoint Detection & Response", "Endpoint Forensics", "Threat Hunting"] },
    { name: "Ticketing / ITSM", icon: "confirmation_number", covers: ["Service Desk", "SLA Management", "Problem Management", "Escalation Matrix", "Action Tracker"] },
    { name: "Incident tracker", icon: "emergency", covers: ["Incident Dashboard", "Incident Queue", "Approvals", "Incident Metrics & Templates", "Asset & Identity Incidents"] },
    { name: "Threat intel platform", icon: "travel_explore", covers: ["Threat Advisories", "Threat Profiles", "Intel Sources", "Feed Health", "IOC Extractor", "Breach Intelligence"] },
    { name: "Vulnerability scanner", icon: "bug_report", covers: ["VM Posture Overview", "XVAPT Assessments", "Launch Assessment", "Findings", "AI Patch Remediation"] },
    { name: "Attack surface tool", icon: "radar", covers: ["X-RADAR Attack Surface", "Discovery Targets"] },
    { name: "SAST / DAST tools", icon: "code", covers: ["Static Code Analysis (SAST)", "Dynamic App Testing (DAST)", "Attack Simulation"] },
    { name: "Malware sandbox", icon: "science", covers: ["Malware Sandbox", "File & Artifact Analysis", "Packet Capture Analyzer"] },
    { name: "GRC spreadsheets", icon: "table_chart", covers: ["Compliance Posture", "Risk Register", "Control Validation", "Frameworks & Standards", "Evidence Locker", "Audit Engagements", "IAM Access Review"] },
    { name: "Policy folders", icon: "folder_open", covers: ["Policy Library", "Audit Policy Generator", "Audit Standards Generator"] },
    { name: "BI & slide decks", icon: "bar_chart", covers: ["Report Center", "Report Builder", "Analytics Workbench", "Weekly Reports", "SOC Reports", "Executive Summary"] },
    { name: "Wiki", icon: "menu_book", covers: ["SOP Library", "Knowledge Transfer Vault", "Documentation Assistant"] },
    { name: "Generic AI chat", icon: "chat", covers: ["X-A.R.V.I.S™ AI Workspace", "AI Agents", "AI Root Cause Analysis", "Email Composer", "Document Generator"] },
    { name: "SOAR / automation", icon: "account_tree", covers: ["Workflow Automation", "AI Playbooks"] },
    { name: "Roster & leave sheets", icon: "calendar_month", covers: ["Shift Roster", "Leave & Attendance", "Shift Handover", "Employee Directory", "On-Call & Contacts"] },
    { name: "Project tracker", icon: "view_kanban", covers: ["Project Portfolio", "Task Board", "Capacity Planner", "Resource Utilization", "Project Costing"] },
    { name: "Asset inventory", icon: "inventory_2", covers: ["Managed Devices", "Servers", "Agent Inventory", "Tamper Protection"] }
  ].map((t) => ({ ...t, covers: known(t.covers, t.name) }));

  const REASONS = [
    { icon: "layers", title: "Consolidate the stack", text: "Retire the patchwork of consoles, spreadsheets and chat threads. Incidents, assets, findings, controls and people share one data model, so context never gets lost in a hand-off.", proof: `${CATALOG.length} modules · ${TOTAL} features · one login`, wide: true },
    { icon: "bolt", title: "Real-time, not refresh", text: "WebSocket streams drive the radar, endpoint tracking, smoke tests and dashboards.", proof: "Targets under 200 ms end to end" },
    { icon: "psychology", title: "AI that does the work", text: "Drafts root cause, playbooks, reports, IOC extraction and patch advice, then hands it to a human to approve.", proof: "Cerebras · Google Gemma · local Ollama" },
    { icon: "verified_user", title: "Zero-trust inside", text: "Every endpoint checks who is calling and a named permission before it runs anything.", proof: "37 role templates · SoD rules" },
    { icon: "fact_check", title: "Always audit-ready", text: "Controls are validated continuously and evidence is sealed as it is collected, with an export for the auditor.", proof: "NIST 800-53 · CSF 2.0 · CIS v8 · ISO 27001 · SOC 2 · PCI DSS · HIPAA" },
    { icon: "devices", title: "Agent included", text: "A hardened Windows agent for inventory, logs, hunts, forensics, patching and host isolation, protected against tampering.", proof: "Tamper protection · offline queue" },
    { icon: "diversity_3", title: "One truth, every role", text: "L1 to CISO, CEO and COO dashboards read the same live data. Nobody waits for a slide deck.", proof: "7 role dashboards" },
    { icon: "groups", title: "Runs the team too", text: "Rosters, leave, handovers, projects, capacity, costing and certifications sit next to the work they affect.", proof: "Workforce & Delivery module" },
    { icon: "dns", title: "Your infrastructure", text: "The backend and database run on your own servers. AI can run fully local when data must not leave.", proof: "Self-hosted · optional local AI" },
    { icon: "rocket_launch", title: "Ships constantly", text: "New capability lands every few days and reaches every desk through delta auto-updates with checksum verification. The platform you buy keeps getting better.", proof: `${(C.releases || []).reduce((n, r) => n + (r.count || 0), 0) || 264} releases in 12 months`, wide: true }
  ];

  const DAY = [
    { time: "08:00", title: "Shift starts", tools: 6, without: "Scroll last night's chat to guess what is still open. Log in to six consoles one by one.", with: "The handover already lists every open incident. The L1 dashboard shows the queue.", feats: ["Shift Handover", "L1 Analyst Dashboard"] },
    { time: "09:14", title: "An alert fires", tools: 3, without: "Alert in the SIEM, ticket typed by hand in another tool, asset owner found in a spreadsheet.", with: "The alert becomes an incident with asset, owner and SLA attached automatically.", feats: ["Incident Queue", "SLA Management", "Asset & Identity Incidents"] },
    { time: "10:30", title: "Investigation", tools: 4, without: "Copy IOCs between the threat feed, the EDR and a sandbox. Evidence goes to a shared drive.", with: "Hunt, detonate and enrich from the incident itself, then isolate the host in one action.", feats: ["Threat Hunting", "Malware Sandbox", "Endpoint Forensics"] },
    { time: "13:00", title: "The auditor calls", tools: 3, without: "Two days of screenshots and spreadsheets to prove one control works.", with: "Controls are validated continuously; sealed evidence exports in a click.", feats: ["Control Validation", "Evidence Locker"] },
    { time: "16:00", title: "Leadership wants numbers", tools: 4, without: "Export CSVs from four tools and rebuild the same slide deck again.", with: "CISO and CEO dashboards are live, and the weekly report is already scheduled.", feats: ["CISO Dashboard", "Weekly Reports", "Report Center"] },
    { time: "18:00", title: "Root cause & handover", tools: 2, without: "Root cause written from memory. What was learned stays in one person's head.", with: "AI drafts the root cause, the fix becomes an SOP, and the handover writes itself.", feats: ["AI Root Cause Analysis", "SOP Library", "Shift Handover"] }
  ].map((d) => ({ ...d, feats: known(d.feats, d.title) }));

  const GAPS = [
    { icon: "visibility_off", title: "Shadow assets nobody scans", text: "Internet-facing services that were never added to the scanner are the first thing an attacker finds.", fix: "X-RADAR Attack Surface" },
    { icon: "timer_off", title: "Alerts that age past SLA", text: "In a busy queue, a breached SLA is noticed after the customer complains, not before.", fix: "SLA Management" },
    { icon: "trending_down", title: "Controls that drift", text: "A control that passed last year's audit can quietly fail the week after.", fix: "Continuous Compliance Monitoring" },
    { icon: "person_remove", title: "Knowledge that walks out", text: "When an engineer leaves, the runbooks in their head leave too.", fix: "Knowledge Transfer Vault" },
    { icon: "smart_toy", title: "AI used without oversight", text: "Staff paste incident data into public chat tools with no record of what was shared.", fix: "AI Usage & Credits" },
    { icon: "phonelink_erase", title: "Agents quietly removed", text: "An attacker's first move is often to uninstall the endpoint agent. Would anyone notice?", fix: "Tamper Protection" },
    { icon: "manage_accounts", title: "Access nobody reviews", text: "Joiners get access, movers keep it, leavers are forgotten.", fix: "IAM Access Review" },
    { icon: "key_off", title: "Credentials already leaked", text: "Your staff's passwords may already be in a breach dump that your tools never check.", fix: "Breach Intelligence" }
  ].filter((g) => known([g.fix], g.title).length);

  const MATRIX = [
    ["Security monitoring", "Separate SIEM console", "SIEM Overview"],
    ["Incident response with SLAs", "Separate ticketing tool", "Incident Queue"],
    ["Threat intelligence", "Intel subscription + feeds", "Threat Advisories"],
    ["Attack surface discovery", "Separate ASM product", "X-RADAR Attack Surface"],
    ["Vulnerability assessment", "Scanner + spreadsheets", "XVAPT Assessments"],
    ["Application security testing", "Separate SAST and DAST tools", "Static Code Analysis (SAST)"],
    ["Compliance evidence", "Screenshots in shared drives", "Evidence Locker"],
    ["Risk register", "Spreadsheet", "Risk Register"],
    ["Reporting and dashboards", "BI tool + manual decks", "Report Center"],
    ["AI co-pilot and playbooks", "Ungoverned public chat", "X-A.R.V.I.S™ AI Workspace"],
    ["Endpoint agent", "Separate EDR / RMM agent", "Agent Inventory"],
    ["Shift rosters and handovers", "Chat threads and sheets", "Shift Handover"],
    ["Projects and capacity", "Separate project tool", "Capacity Planner"],
    ["SOPs and knowledge", "A wiki that drifts", "SOP Library"],
    ["One access model for all of it", "Different in every tool", "Roles & Permissions"],
    ["One audit trail for all of it", "Per tool, if at all", "Audit Trail"]
  ].filter((r) => known([r[2]], r[0]).length);

  /* =========================================================
     TOUR SCENES
     ========================================================= */
  function sCommand(el, T) {
    const kpis = [["Open incidents", 37, "emergency", "danger", (v) => v, "▲ 4 today"], ["Mean time to respond", 42, "timer", "", (v) => `${v} min`, "▼ 18% vs last week"], ["Risk score", 68, "speed", "warn", (v) => `${v}/100`, "▼ 3 pts"], ["Protected assets", 1284, "devices", "ok", (v) => v.toLocaleString(), "+12 this week"]];
    el.innerHTML = `<div class="sc sc-cmd">
      <div class="kpis">${kpis.map(([l, , ic, tone, , t], i) => `<div class="kpi ${tone}" style="--i:${i}"><span class="kpi-ic">${icon(ic)}</span><span class="kpi-l">${l}</span><b class="kpi-v">0</b><span class="kpi-t">${t}</span></div>`).join("")}</div>
      <div class="cmd-row">
        <div class="pnl chart"><div class="pnl-h">Alert volume · last 30 min <span class="tag">LIVE</span></div>
          <svg viewBox="0 0 300 110" preserveAspectRatio="none"><defs><linearGradient id="scg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".45"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs><path class="area" fill="url(#scg)"/><path class="line"/></svg></div>
        <div class="pnl sev"><div class="pnl-h">By severity</div>${["Critical", "High", "Medium", "Low"].map((s, i) => `<div class="sev-r s${i}"><span>${s}</span><i><b></b></i><em>0</em></div>`).join("")}</div>
      </div>
      <div class="pnl feed"><div class="pnl-h">Live events</div><ul class="evs"></ul></div></div>`;
    $$(".kpi-v", el).forEach((b, i) => tween(T, kpis[i][1], 1400, (v) => { b.textContent = kpis[i][4](Math.round(v)); }));
    let pts = Array.from({ length: 31 }, (_, i) => 50 + 26 * Math.sin(i / 4) + rnd(-10, 10));
    const line = $(".line", el), area = $(".area", el);
    const draw = () => { const d = pts.map((y, i) => `${i ? "L" : "M"}${i * 10},${(110 - y).toFixed(1)}`).join(""); line.setAttribute("d", d); area.setAttribute("d", `${d}L300,110L0,110Z`); };
    draw(); T.every(900, () => { pts.shift(); pts.push(clamp(pts[pts.length - 1] + rnd(-18, 18), 12, 98)); draw(); });
    const sev = [6, 14, 11, 6];
    T.after(250, () => $$(".sev-r", el).forEach((r, i) => { $("b", r).style.width = `${(sev[i] / 16) * 100}%`; tween(T, sev[i], 1200, (v) => { $("em", r).textContent = Math.round(v); }); }));
    const evs = [["warning", "danger", "Impossible-travel sign-in", "identity"], ["shield", "ok", "Malware quarantined on FIN-LT-0231", "edr"], ["public", "warn", "New exposed service discovered", "x-radar"], ["policy", "ok", "Control AC-2 validated", "grc"], ["bug_report", "warn", "Critical finding on web-app-02", "vapt"], ["mail", "danger", "Phishing reported by 3 users", "email"], ["sync", "ok", "Threat feed synced: 412 new IOCs", "intel"], ["lock", "ok", "Host isolated by L2 analyst", "response"]];
    const ul = $(".evs", el); let k = 0;
    const push = () => { const [ic, tone, txt, src] = evs[k++ % evs.length]; const li = document.createElement("li"); li.className = `ev ${tone}`; li.innerHTML = `${icon(ic)}<span>${esc(txt)}</span><em>${src} · now</em>`; ul.prepend(li); while (ul.children.length > 3) ul.lastChild.remove(); };
    push(); push(); T.every(1500, push);
  }

  function sIncident(el, T) {
    const rows = [
      ["INC-2041", "Credential stuffing on VPN", "critical", "vpn-gw-01", 14 * 60 + 32],
      ["INC-2040", "Malware beacon from laptop", "high", "FIN-LT-0231", 48 * 60],
      ["INC-2039", "Suspicious mailbox rule", "medium", "mbx-ops", 3 * 3600],
      ["INC-2038", "Unpatched internet web server", "high", "web-app-02", 2 * 3600 + 610],
      ["INC-2037", "Port scan from partner range", "low", "edge-fw", 8 * 3600]
    ];
    const states = ["New", "Triaged", "Investigating", "Contained"];
    el.innerHTML = `<div class="sc sc-inc">
      <div class="inc-top"><div class="pnl-h">Incident queue <span class="tag">5 open</span></div><div class="seg"><span class="on">All</span><span>Mine</span><span>Breaching SLA</span></div></div>
      <div class="inc-t"><div class="inc-h"><span>ID</span><span>Incident</span><span>Severity</span><span class="hide-s">Asset</span><span>SLA</span><span>Status</span></div><div class="inc-b"></div></div>
      <div class="inc-flow">${states.map((s, i) => `<span data-i="${i}">${s}</span>`).join('<i class="ms chev" aria-hidden="true">chevron_right</i>')}</div>
      <div class="toast" hidden>${icon("verified")}<span>INC-2041 contained · approved by SOC Manager</span></div></div>`;
    const fmt = (s) => s >= 3600 ? `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m` : `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    const body = $(".inc-b", el);
    const rowEl = (r, st = "New", fresh = false) => { const d = document.createElement("div"); d.className = `inc-r${fresh ? " fresh" : ""}`; d.dataset.sla = r[4]; d.innerHTML = `<span class="mono">${r[0]}</span><span class="t">${esc(r[1])}</span><span><i class="sv ${r[2]}">${r[2]}</i></span><span class="mono hide-s">${r[3]}</span><span class="mono sla">${fmt(r[4])}</span><span><i class="st">${st}</i></span>`; return d; };
    rows.forEach((r, i) => { const d = rowEl(r, i ? pickState(i) : "New"); d.style.animationDelay = `${i * 90}ms`; body.appendChild(d); });
    function pickState(i) { return ["New", "Triaged", "Investigating", "Triaged", "New"][i]; }
    const focus = body.firstChild; focus.classList.add("focus");
    T.every(1000, () => $$(".inc-r", body).forEach((r) => { if (r.classList.contains("done")) return; const s = Math.max(0, +r.dataset.sla - 1); r.dataset.sla = s; $(".sla", r).textContent = fmt(s); r.classList.toggle("hot", s < 15 * 60); }));
    const flow = $$(".inc-flow span[data-i]", el); let st = 0; flow[0].classList.add("on");
    T.every(1700, () => {
      if (st >= 3) return; st++;
      $(".st", focus).textContent = states[st]; $(".st", focus).className = `st s${st}`;
      flow.forEach((f, i) => f.classList.toggle("on", i <= st));
      if (st === 3) { focus.classList.add("done"); const t = $(".toast", el); t.hidden = false; }
    });
    T.after(3200, () => { const d = rowEl(["INC-2042", "Ransom note on file share", "critical", "fs-02", 15 * 60], "New", true); focus.after(d); if (body.children.length > 5) body.lastChild.remove(); });
  }

  function sIntel(el, T) {
    const adv = [["Ransomware group targeting VPN appliances", "critical"], ["Leaked credentials mention your domain", "high"], ["Phishing kit imitating file-share sign-in", "medium"], ["Exploit published for a web framework you run", "high"], ["Botnet infrastructure rotated", "low"], ["Typosquatted package in a public registry", "medium"]];
    el.innerHTML = `<div class="sc sc-intel">
      <div class="radar"><div class="rings"></div><div class="sweep"></div><div class="blips"></div><div class="radar-c">${icon("radar")}</div></div>
      <div class="intel-r">
        <div class="istats"><div><b class="n1">0</b><span>IOCs today</span></div><div><b class="n2">0</b><span>Matched in your estate</span></div><div><b class="n3">0</b><span>Healthy feeds</span></div></div>
        <div class="pnl-h">Advisories</div><ul class="adv"></ul>
        <div class="ioc mono"><span>IOC extractor</span><em class="ioc-t"></em></div>
      </div></div>`;
    let n1 = 0;
    tween(T, 4126, 1500, (v) => { n1 = Math.round(v); $(".n1", el).textContent = n1.toLocaleString(); });
    tween(T, 7, 1500, (v) => { $(".n2", el).textContent = Math.round(v); });
    tween(T, 23, 1500, (v) => { $(".n3", el).textContent = `${Math.round(v)}/23`; });
    T.after(1600, () => T.every(600, () => { n1 += Math.ceil(rnd(1, 9)); $(".n1", el).textContent = n1.toLocaleString(); }));
    const blips = $(".blips", el);
    T.every(650, () => {
      const a = rnd(0, Math.PI * 2), r = rnd(12, 46), b = document.createElement("i");
      b.className = `blip ${["critical", "high", "medium", "low"][Math.floor(rnd(0, 4))]}`;
      b.style.left = `${50 + Math.cos(a) * r}%`; b.style.top = `${50 + Math.sin(a) * r}%`;
      blips.appendChild(b); T.after(3200, () => b.remove());
    });
    const ul = $(".adv", el); let k = 0;
    const push = () => { const [t, sv] = adv[k++ % adv.length]; const li = document.createElement("li"); li.innerHTML = `<i class="sv ${sv}">${sv}</i><span>${esc(t)}</span>`; ul.prepend(li); while (ul.children.length > 3) ul.lastChild.remove(); };
    push(); T.every(1800, push);
    const iocs = ["hxxp://files-share[.]top/login", "203.0.113.x", "sha256:9f2c…e41a", "update-svc[.]net", "bad-macro.docm"]; let j = 0;
    const iocT = $(".ioc-t", el);
    T.every(1200, () => { iocT.textContent = iocs[j++ % iocs.length]; iocT.classList.remove("pop"); void iocT.offsetWidth; iocT.classList.add("pop"); });
  }

  function sRadar(el, T) {
    const N = { inet: [8, 50, "public", "Internet"], gw: [32, 22, "vpn_lock", "VPN gateway"], web: [32, 78, "language", "Web portal"], app: [58, 50, "dns", "App server"], mail: [58, 12, "mail", "Mail relay"], db: [86, 36, "database", "Customer DB"], bk: [86, 82, "backup", "Backups"] };
    const E = [["inet", "gw"], ["inet", "web"], ["web", "app"], ["gw", "app"], ["gw", "mail"], ["app", "db"], ["app", "bk"]];
    const PATH = new Set(["inet-web", "web-app", "app-db"]);
    el.innerHTML = `<div class="sc sc-radar">
      <div class="graph"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${E.map(([a, b]) => `<line class="edge" data-k="${a}-${b}" x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" vector-effect="non-scaling-stroke"/>`).join("")}</svg>
        ${Object.entries(N).map(([k, [x, y, ic, l]]) => `<div class="node${k === "db" ? " jewel" : ""}" data-k="${k}" style="left:${x}%;top:${y}%">${icon(ic)}<span>${l}</span></div>`).join("")}</div>
      <div class="radar-side">
        <div class="risk"><span>Path risk</span><b class="rv">0</b><i><em></em></i></div>
        <div class="disc mono">Discovering<span class="dc">0</span>assets</div>
        <div class="fix" hidden><div class="pnl-h">${icon("auto_awesome")}Best fix</div><p>Patch the critical finding on <b>App server</b>. Breaks 3 attack paths to Customer DB.</p><span class="btn-s">Apply fix</span></div>
      </div></div>`;
    const keys = Object.keys(N); let i = 0;
    T.every(380, () => {
      if (i >= keys.length) return;
      const k = keys[i++]; $(`.node[data-k="${k}"]`, el).classList.add("on"); $(".dc", el).textContent = i;
      E.forEach(([a, b]) => { const on = (x) => $(`.node[data-k="${x}"]`, el).classList.contains("on"); if (on(a) && on(b)) $(`.edge[data-k="${a}-${b}"]`, el).classList.add("on"); });
    });
    const setRisk = (v) => { $(".rv", el).textContent = Math.round(v); $(".risk em", el).style.width = `${v}%`; $(".risk", el).classList.toggle("bad", v > 50); };
    T.after(3000, () => { PATH.forEach((k) => $(`.edge[data-k="${k}"]`, el).classList.add("hot")); ["inet", "web", "app", "db"].forEach((k) => $(`.node[data-k="${k}"]`, el).classList.add("hot")); tween(T, 87, 900, setRisk); });
    T.after(4300, () => { $(".fix", el).hidden = false; });
    T.after(6000, () => {
      $(".btn-s", el).classList.add("pressed");
      PATH.forEach((k) => { const e = $(`.edge[data-k="${k}"]`, el); e.classList.remove("hot"); if (k === "web-app") e.classList.add("cut"); });
      $$(".node.hot", el).forEach((n) => n.classList.remove("hot")); $(`.node[data-k="app"]`, el).classList.add("fixed");
      tween(T, 23, 1000, setRisk, 87);
    });
  }

  function sAI(el, T) {
    const q = "Why did INC-2041 happen, and how do we stop it happening again?";
    const answer = [
      ["p", "<b>Root cause:</b> a password reused from a third-party breach let the attacker through VPN sign-in. MFA was not enforced for the contractor group."],
      ["li", "No rate limit on the VPN sign-in page"],
      ["li", "The breach alert was never linked to the account"],
      ["p", "<b>Recommended:</b> enforce MFA for contractors, rate-limit sign-ins and reset the 14 exposed accounts."]
    ];
    el.innerHTML = `<div class="sc sc-ai"><div class="chat">
      <div class="msg me"><span class="av">SA</span><div class="bub"><span class="typed"></span><i class="caret"></i></div></div>
      <div class="msg bot" hidden><span class="av">${icon("auto_awesome")}</span><div class="bub"><div class="think"><i></i><i></i><i></i></div><div class="ans"></div>
        <div class="srcs" hidden>${["Incident timeline", "VPN logs", "Breach Intelligence"].map((s) => `<span>${icon("link")}${s}</span>`).join("")}</div></div></div>
      <div class="pb" hidden><div class="pb-h">${icon("account_tree")}<b>Playbook drafted</b><em>Contain credential stuffing · 6 steps</em></div><div class="pb-steps">${["Block source IPs", "Force reset 14 accounts", "Enforce MFA for contractors", "Rate-limit VPN sign-in", "Notify account owners", "Open RCA review"].map((s, i) => `<span style="--i:${i}">${i + 1}. ${s}</span>`).join("")}</div><div class="pb-a"><span class="btn-s ghost">Review</span><span class="btn-s">Run with approval</span></div></div>
    </div><div class="composer">${icon("attach_file")}<span>Ask X-A.R.V.I.S anything…</span>${icon("send")}</div></div>`;
    const typed = $(".typed", el); let c = 0;
    T.every(28, () => { if (c <= q.length) typed.textContent = q.slice(0, c++); });
    T.after(q.length * 28 + 300, () => { $(".caret", el).remove(); $(".msg.bot", el).hidden = false; });
    T.after(q.length * 28 + 1300, () => {
      $(".think", el).remove();
      const ans = $(".ans", el); let ul = null;
      const words = []; answer.forEach(([tag, html], bi) => { const tokens = html.split(/(?<=\s)/); tokens.forEach((t, ti) => words.push([bi, tag, t, ti === 0])); });
      let w = 0, cur = null;
      T.every(32, () => {
        if (w >= words.length) { if (!$(".srcs", el).hidden) return; $(".srcs", el).hidden = false; T.after(500, () => { $(".pb", el).hidden = false; }); return; }
        const [, tag, t, first] = words[w++];
        if (first) { if (tag === "li") { if (!ul) { ul = document.createElement("ul"); ans.appendChild(ul); } cur = document.createElement("li"); ul.appendChild(cur); } else { ul = null; cur = document.createElement("p"); ans.appendChild(cur); } cur.dataset.src = ""; }
        cur.dataset.src += t; cur.innerHTML = cur.dataset.src.replace(/<b>([^<]*)$/, "<b>$1</b>");
      });
    });
  }

  function sGRC(el, T) {
    const fw = [["ISO 27001", 92], ["SOC 2", 88], ["NIST CSF 2.0", 81], ["PCI DSS 4.0", 76]];
    const ctrls = [["AC-2", "Account management", "ok"], ["IA-2", "Multi-factor authentication", "ok"], ["CM-6", "Configuration settings", "ok"], ["SI-2", "Flaw remediation · 2 findings open", "warn"], ["AU-6", "Audit record review", "ok"]];
    const R = 34, L = 2 * Math.PI * R;
    el.innerHTML = `<div class="sc sc-grc">
      <div class="rings4">${fw.map(([n], i) => `<div class="ring" style="--i:${i}"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="${R}" class="bg"/><circle cx="40" cy="40" r="${R}" class="fg" stroke-dasharray="${L}" stroke-dashoffset="${L}"/></svg><b>0%</b><span>${n}</span></div>`).join("")}</div>
      <div class="grc-row"><div class="pnl ctrls"><div class="pnl-h">Control validation <span class="tag">CONTINUOUS</span></div>${ctrls.map(([id, t]) => `<div class="ctrl"><span class="mono">${id}</span><span class="t">${t}</span><i class="ms cs">progress_activity</i></div>`).join("")}</div>
      <div class="pnl ev"><div class="pnl-h">Evidence locker</div><div class="evn"><b class="evc">0</b><span>items sealed</span></div><div class="hash mono"></div></div></div>
      <div class="toast" hidden>${icon("lock")}<span>Evidence sealed · SHA-256 · auditor pack ready</span></div></div>`;
    $$(".ring", el).forEach((r, i) => T.after(i * 160, () => tween(T, fw[i][1], 1600, (v) => { $(".fg", r).setAttribute("stroke-dashoffset", L * (1 - v / 100)); $("b", r).textContent = `${Math.round(v)}%`; })));
    $$(".ctrl", el).forEach((c, i) => T.after(900 + i * 650, () => { const s = ctrls[i][2]; c.classList.add(s); $(".cs", c).textContent = s === "ok" ? "check_circle" : "error"; }));
    let n = 0; tween(T, 128, 3800, (v) => { n = Math.round(v); $(".evc", el).textContent = n; });
    const hx = "0123456789abcdef"; T.every(110, () => { $(".hash", el).textContent = Array.from({ length: 40 }, () => hx[Math.floor(Math.random() * 16)]).join(""); });
    T.after(4500, () => { $(".toast", el).hidden = false; });
  }

  function sFleet(el, T) {
    const N = 48, bad = 19;
    el.innerHTML = `<div class="sc sc-fleet">
      <div class="fleet-l"><div class="fstats"><span><b class="f1">0</b>online</span><span class="a"><b class="f2">0</b>alerts</span><span class="i"><b class="f3">0</b>isolated</span></div>
        <div class="grid48">${Array.from({ length: N }, (_, i) => `<i class="dev${i % 17 === 5 ? " off" : ""}" data-i="${i}">${icon(i % 5 === 0 ? "dns" : "laptop_windows")}</i>`).join("")}</div></div>
      <div class="pnl dpanel"><div class="pnl-h">Device</div><div class="dp-empty">${icon("touch_app")}Select a device</div>
        <div class="dp" hidden><h5>FIN-LT-0231</h5><dl><dt>OS</dt><dd>Windows 11 Pro</dd><dt>User</dt><dd>finance-07</dd><dt>Agent</dt><dd>Healthy · tamper-protected</dd></dl>
        <div class="dp-alert">${icon("warning")}Encoded PowerShell launched by an Office macro</div><span class="btn-s danger iso-btn">${icon("lan")}Isolate host</span><div class="dp-ok" hidden>${icon("lock")}Isolated · forensics collecting</div></div></div></div>`;
    const devs = $$(".dev", el), online = devs.filter((d) => !d.classList.contains("off")).length;
    tween(T, online, 900, (v) => { $(".f1", el).textContent = Math.round(v); });
    T.every(260, () => { const d = devs[Math.floor(Math.random() * N)]; if (d.classList.contains("off") || +d.dataset.i === bad) return; d.classList.remove("beat"); void d.offsetWidth; d.classList.add("beat"); });
    const target = devs[bad];
    T.after(2000, () => { target.classList.add("alert"); $(".f2", el).textContent = 1; });
    T.after(2900, () => { target.classList.add("sel"); $(".dp-empty", el).hidden = true; $(".dp", el).hidden = false; });
    T.after(4800, () => { $(".iso-btn", el).classList.add("pressed"); });
    T.after(5300, () => { target.classList.remove("alert"); target.classList.add("iso"); $(".iso-btn", el).hidden = true; $(".dp-ok", el).hidden = false; $(".f2", el).textContent = 0; $(".f3", el).textContent = 1; $(".f1", el).textContent = online - 1; });
  }

  function sReport(el, T) {
    const bars = [42, 55, 38, 61, 47, 33, 29];
    const summary = "Incidents fell 18% week over week and mean time to respond improved to 42 minutes. Two critical findings remain open on internet-facing assets; both have owners and due dates.";
    el.innerHTML = `<div class="sc sc-report"><div class="doc">
      <div class="doc-h"><svg viewBox="0 0 64 64"><use href="#mark"/></svg><div><b>Weekly SOC Report</b><span>Week 49 · auto-generated</span></div><span class="tag">PDF</span></div>
      <div class="doc-k">${[["Incidents", "61"], ["MTTR", "42m"], ["SLA met", "97%"]].map(([l, v], i) => `<div style="--i:${i}"><span>${l}</span><b>${v}</b></div>`).join("")}</div>
      <div class="doc-c">${bars.map((b, i) => `<i style="--h:${b}%;--i:${i}"><em>${["M", "T", "W", "T", "F", "S", "S"][i]}</em></i>`).join("")}</div>
      <div class="doc-s"><span class="ai-tag">${icon("auto_awesome")}AI summary</span><p class="sum"></p></div></div>
      <div class="sched" hidden>${icon("schedule_send")}<div><b>Every Monday 09:00</b><span>CISO, SOC Manager · PDF + email</span></div><em class="sent">${icon("check_circle")}Delivered</em></div></div>`;
    T.after(200, () => el.querySelector(".doc").classList.add("on"));
    const p = $(".sum", el); let c = 0;
    T.after(1500, () => T.every(16, () => { if (c <= summary.length) p.textContent = summary.slice(0, c += 2); }));
    T.after(1500 + summary.length * 8 + 600, () => { $(".sched", el).hidden = false; });
    T.after(1500 + summary.length * 8 + 1800, () => { $(".sched", el).classList.add("done"); });
  }

  function sTeam(el, T) {
    const people = [["AK", 0, 8], ["RS", 6, 14], ["MJ", 8, 16], ["PL", 14, 22], ["DN", 22, 30]];
    const cards = [["Patch web-app-02", 0], ["Q4 access review", 0], ["Tune VPN alert rule", 1], ["Write SOP: ransomware", 1], ["Onboard new analyst", 2]];
    el.innerHTML = `<div class="sc sc-team">
      <div class="pnl roster"><div class="pnl-h">Shift roster · today</div>${people.map(([n, a, b], i) => `<div class="rr"><span class="av">${n}</span><i><b style="--a:${(a / 24) * 100}%;--w:${(Math.min(b, 24) - a) / 24 * 100}%;--i:${i}"></b>${b > 24 ? `<b style="--a:0%;--w:${((b - 24) / 24) * 100}%;--i:${i}"></b>` : ""}</i></div>`).join("")}<div class="now"></div></div>
      <div class="kanban">${["To do", "In progress", "Done"].map((c, i) => `<div class="col" data-c="${i}"><div class="pnl-h">${c}</div></div>`).join("")}</div>
      <div class="handover">${icon("swap_horiz")}<div><b>Handover · Night → Day</b><span>3 open incidents attached automatically · 1 escalation</span></div><em>${icon("done_all")}Acknowledged</em></div></div>`;
    const cols = $$(".col", el);
    const els = cards.map(([t, c]) => { const d = document.createElement("div"); d.className = "kc"; d.innerHTML = `<span>${t}</span><i>${["AK", "RS", "MJ", "PL", "DN"][Math.floor(Math.random() * 5)]}</i>`; cols[c].appendChild(d); d.dataset.c = c; return d; });
    const flip = (node, to) => { const a = node.getBoundingClientRect(); to.appendChild(node); const b = node.getBoundingClientRect(); node.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) rotate(-3deg)` }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" }); };
    let k = 0; const order = [2, 0, 3, 1];
    T.every(1500, () => { if (k >= order.length) return; const n = els[order[k++]]; const c = Math.min(2, +n.dataset.c + 1); n.dataset.c = c; flip(n, cols[c]); });
    T.after(2400, () => $(".handover", el).classList.add("on"));
    T.after(5200, () => $(".handover", el).classList.add("ack"));
  }

  const SCENES = [
    { icon: "space_dashboard", title: "Morning command view", sub: "Posture, KPIs and live events", module: "Home", crumb: "Home › Global Command Center", text: "Every role lands on a live view of posture, incidents and risk. Leadership sees the same numbers as the SOC, without waiting for a report.", feats: ["Global Command Center", "CISO Dashboard", "Executive Summary", "Operations Dashboard"], render: sCommand },
    { icon: "emergency", title: "Alert becomes incident", sub: "Triage with the SLA on the clock", module: "Security Operations", crumb: "Security Operations › Incident Queue", text: "Alerts land in one queue with severity, asset and SLA attached. Analysts triage, get approvals and contain without leaving the screen.", feats: ["Incident Queue", "SLA Management", "Approvals", "Asset & Identity Incidents"], render: sIncident },
    { icon: "travel_explore", title: "Threat intel, live", sub: "Advisories, IOCs and breach data", module: "Threat & Exposure Management", crumb: "Threat & Exposure › Threat Intelligence", text: "Feeds, advisories and breach intelligence stream in. IOCs are extracted automatically and matched against your own estate.", feats: ["Threat Advisories", "IOC Extractor", "Breach Intelligence", "Feed Health"], render: sIntel },
    { icon: "hub", title: "Attack path found", sub: "X-RADAR maps the way in", module: "Threat & Exposure Management", crumb: "Threat & Exposure › X-RADAR", text: "X-RADAR discovers exposed assets, chains them into the path an attacker would take, and ranks the single fix that breaks it.", feats: ["X-RADAR Attack Surface", "Discovery Targets", "Findings", "AI Patch Remediation"], render: sRadar },
    { icon: "auto_awesome", title: "AI co-pilot answers", sub: "Root cause and playbook in seconds", module: "AI Studio", crumb: "AI Studio › AI Workspace", text: "Ask in plain language. The AI reads the incident, timeline and logs, drafts the root cause and turns the fix into a playbook for a human to approve.", feats: ["X-A.R.V.I.S™ AI Workspace", "AI Root Cause Analysis", "AI Playbooks", "Workflow Automation"], render: sAI },
    { icon: "policy", title: "Audit-ready, always", sub: "Controls validated continuously", module: "Governance, Risk & Compliance", crumb: "GRC › Compliance Posture", text: "Controls are tested continuously across frameworks, evidence is sealed as it is collected, and the posture is ready whenever the auditor asks.", feats: ["Compliance Posture", "Control Validation", "Evidence Locker", "Continuous Compliance Monitoring"], render: sGRC },
    { icon: "devices", title: "Endpoint contained", sub: "Spot it, isolate it, collect evidence", module: "Assets & Infrastructure", crumb: "Assets › Agent Inventory", text: "The agent streams health from every device. When one turns suspicious, open it and isolate it from the network in one action while forensics collects.", feats: ["Agent Inventory", "Endpoint Forensics", "Managed Devices", "Tamper Protection"], render: sFleet },
    { icon: "insights", title: "The report writes itself", sub: "Built, summarised, scheduled", module: "Reports & Knowledge", crumb: "Reports › Report Center", text: "Reports pull live data, the AI writes the summary, and the schedule delivers it to the right people every week.", feats: ["Report Center", "Report Builder", "Weekly Reports", "SOC Reports"], render: sReport },
    { icon: "groups", title: "The team, in sync", sub: "Roster, delivery and handover", module: "Workforce & Delivery", crumb: "Workforce › Shift Handover", text: "Rosters, delivery and handovers live next to the incidents they affect, so nothing falls between shifts.", feats: ["Shift Roster", "Shift Handover", "Task Board", "Capacity Planner"], render: sTeam }
  ].map((s) => ({ ...s, feats: known(s.feats, s.title) }));

  /* =========================================================
     TOUR CONTROLLER
     ========================================================= */
  function initTour() {
    const tabs = $("#tourTabs"), screen = $("#tourScreen"), cap = $("#tourCap"), rail = $("#appRail"), crumb = $("#tourCrumb"), tour = $(".tour"), win = $("#appWin");
    if (!tabs) return;
    const DUR = 9500;
    tabs.innerHTML = SCENES.map((s, i) => `<button class="tour-tab" role="tab" aria-selected="false" data-i="${i}" style="--c:${modColor(s.module)}"><span class="tt-ic">${icon(s.icon)}</span><span class="tt-tx"><b>${esc(s.title)}</b><em>${esc(s.sub)}</em></span><span class="tp"><b></b></span></button>`).join("");
    tabs.style.setProperty("--dur", `${DUR}ms`);
    rail.innerHTML = CATALOG.map((m) => `<i data-m="${esc(m.title)}" style="--c:${modColor(m.title)}" title="${esc(m.title)}">${icon(m.icon)}</i>`).join("");
    const T = timers(); let cur = -1, visible = false, hover = false;
    const setPaused = () => tour.classList.toggle("paused", !visible || hover || document.hidden);
    function show(i) {
      if (i === cur) return; cur = i; T.clear();
      const s = SCENES[i];
      $$(".tour-tab", tabs).forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", String(k === i)); const b = $(".tp b", t); b.style.animation = "none"; void b.offsetWidth; b.style.animation = ""; });
      const tab = $$(".tour-tab", tabs)[i]; if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: tab.offsetLeft - 16, behavior: reduced ? "auto" : "smooth" });
      $$("i", rail).forEach((r) => r.classList.toggle("on", r.dataset.m === s.module));
      crumb.textContent = s.crumb;
      win.style.setProperty("--c", modColor(s.module));
      screen.classList.remove("in"); void screen.offsetWidth;
      s.render(screen, T); screen.classList.add("in");
      cap.innerHTML = `<div class="cap-in"><span class="cap-n mono">${String(i + 1).padStart(2, "0")} / ${String(SCENES.length).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="chips">${s.feats.map(fchip).join("")}</div></div>`;
    }
    tabs.addEventListener("click", (e) => { const b = e.target.closest(".tour-tab"); if (b) show(+b.dataset.i); });
    tabs.addEventListener("keydown", (e) => {
      if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(e.key)) return; e.preventDefault();
      const n = (cur + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + SCENES.length) % SCENES.length; show(n); $$(".tour-tab", tabs)[n].focus();
    });
    if (!reduced) tabs.addEventListener("animationend", (e) => { if (e.target.closest(".tour-tab.on") && e.animationName === "tp") show((cur + 1) % SCENES.length); });
    const stage = $(".tour-stage");
    stage.addEventListener("pointerenter", () => { hover = true; setPaused(); });
    stage.addEventListener("pointerleave", () => { hover = false; setPaused(); });
    document.addEventListener("visibilitychange", setPaused);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; setPaused(); if (visible && cur < 0) show(0); }, { threshold: 0.25 }).observe(tour);
    if (reduced) tour.classList.add("static");
    setPaused();
  }

  /* =========================================================
     FEATURE MARQUEE
     ========================================================= */
  function initMarquee() {
    const host = $("#marquee"); if (!host) return;
    const all = []; CATALOG.forEach((m) => m.sections.forEach((s) => s.items.forEach((it) => all.push({ it, m }))));
    const rows = [[], [], []]; all.forEach((x, i) => rows[i % 3].push(x));
    host.innerHTML = rows.map((r, ri) => `<div class="mq-row"><div class="mq-track">${[0, 1].map((k) => r.map(({ it, m }) => `<a class="mq-item" href="#f/${slug(it.title)}" style="--c:${modColor(m.title)}"${k ? ' tabindex="-1" aria-hidden="true"' : ""}>${icon(it.icon)}<span>${esc(it.title)}</span></a>`).join("")).join("")}</div></div>`).join("");
    if (reduced) { host.classList.add("static"); return; }
    const state = $$(".mq-track", host).map((el, i) => ({ el, dir: i % 2 ? 1 : -1, x: i % 2 ? -400 : 0, half: 0, hover: false }));
    state.forEach((s) => { s.el.parentElement.addEventListener("pointerenter", () => { s.hover = true; }); s.el.parentElement.addEventListener("pointerleave", () => { s.hover = false; }); });
    const measure = () => state.forEach((s) => { s.half = s.el.scrollWidth / 2; });
    measure(); addEventListener("resize", measure); document.fonts && document.fonts.ready.then(measure);
    let vel = 0, lastY = scrollY, visible = false, last = performance.now();
    addEventListener("scroll", () => { vel += (scrollY - lastY) * 0.06; lastY = scrollY; }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
    const loop = (t) => {
      const dt = Math.min(48, t - last) / 16.67; last = t;
      vel *= 0.9; const v = clamp(vel, -14, 14);
      if (visible) state.forEach((s) => {
        const speed = s.hover ? 0.08 : 0.55 + Math.abs(v) * 0.9;
        s.x += s.dir * speed * dt * (v < -0.5 ? -1 : 1);
        if (s.half) { if (s.x <= -s.half) s.x += s.half; if (s.x > 0) s.x -= s.half; }
        s.el.style.transform = `translate3d(${s.x}px,0,0) skewX(${(-v * 0.8).toFixed(2)}deg)`;
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* =========================================================
     CONVERGENCE SCROLL STORY
     ========================================================= */
  function initConverge() {
    const sec = $("#why"), stage = $("#convStage"), core = $("#convCore"), svg = $("#convLines"); if (!sec) return;
    const steps = $$(".conv-step", sec), bar = $("#convBar"), n = TOOLS.length;
    $("#convCount").textContent = n; steps[0].innerHTML = `<span class="conv-num">${n}</span> tools. ${n} logins. ${n} versions of the truth.`;
    const counter = document.createElement("div"); counter.className = "conv-counter"; counter.innerHTML = `<b>${n}</b><span>separate tools</span>`; core.appendChild(counter);
    const chips = TOOLS.map((t, i) => {
      const d = document.createElement("div"); d.className = "tool";
      d.innerHTML = `<span class="tool-in" style="animation-delay:${-i * 0.37}s">${icon(t.icon)}<span>${esc(t.name)}</span><i class="ms lk" aria-hidden="true">key</i></span>`;
      stage.appendChild(d);
      return { el: d, a: (i / n) * Math.PI * 2 + rnd(-0.12, 0.12) - Math.PI / 2, r: 0.72 + ((i * 7) % 5) * 0.07, delay: ((i * 5) % n) / n };
    });
    const mods = CATALOG.map((m, i) => { const d = document.createElement("div"); d.className = "cmod"; d.style.setProperty("--c", modColor(m.title)); const tag = (C.modules && C.modules[m.title] && C.modules[m.title].tag) || m.title; d.innerHTML = `${icon(m.icon)}<span class="full">${esc(m.title)}</span><span class="short">${esc(tag)}</span>`; stage.appendChild(d); return { el: d, a: (i / CATALOG.length) * Math.PI * 2 - Math.PI / 2 }; });
    svg.innerHTML = chips.map(() => `<line vector-effect="non-scaling-stroke"/>`).join("");
    const lines = $$("line", svg);
    let W = 0, H = 0, cx = 0, cy = 0;
    const layout = () => { const r = stage.getBoundingClientRect(); W = r.width; H = r.height; cx = W / 2; cy = H * (W < 700 ? 0.38 : 0.4); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); update(); };
    let lastP = -1;
    function update() {
      const r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
      const p = reduced ? 1 : clamp(-r.top / Math.max(1, total), 0, 1);
      if (Math.abs(p - lastP) < 0.0005 && lastP >= 0 && W) return; lastP = p;
      const mob = W < 700, rx = W * (mob ? 0.27 : 0.4), ry = H * (mob ? 0.3 : 0.29);
      const broken = clamp((p - 0.1) / 0.12, 0, 1), absorb = clamp((p - 0.3) / 0.42, 0, 1);
      let left = 0;
      chips.forEach((c, i) => {
        const sx = cx + Math.cos(c.a) * rx * c.r, sy = cy + Math.sin(c.a) * ry * c.r;
        const local = clamp((absorb - c.delay * 0.6) / 0.4, 0, 1), e = ease(local);
        const x = lerp(sx, cx, e), y = lerp(sy, cy, e);
        if (local < 1) left++;
        c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) scale(${(1 - 0.75 * e).toFixed(3)})`;
        c.el.style.opacity = local >= 1 ? 0 : (1 - e * 0.5).toFixed(3);
        c.el.classList.toggle("pulled", local > 0);
        const ln = lines[i];
        if (absorb <= 0) {
          const nx = chips[(i + 1) % n], nxX = cx + Math.cos(nx.a) * rx * nx.r, nxY = cy + Math.sin(nx.a) * ry * nx.r;
          ln.setAttribute("x1", sx); ln.setAttribute("y1", sy); ln.setAttribute("x2", nxX); ln.setAttribute("y2", nxY);
          ln.setAttribute("class", "broken"); ln.style.opacity = (broken * 0.9).toFixed(2);
        } else {
          ln.setAttribute("x1", x); ln.setAttribute("y1", y); ln.setAttribute("x2", cx); ln.setAttribute("y2", cy);
          ln.setAttribute("class", "pull"); ln.style.opacity = local >= 1 ? 0 : (0.25 + 0.6 * Math.min(1, local * 3)).toFixed(2);
        }
      });
      const done = clamp((p - 0.74) / 0.2, 0, 1);
      core.style.transform = `translate(-50%,-50%) scale(${(0.85 + absorb * 0.25 + done * 0.1).toFixed(3)})`;
      core.style.left = `${cx}px`; core.style.top = `${cy}px`;
      core.style.setProperty("--glow", (absorb * 0.8 + done * 0.4).toFixed(2));
      const cnt = Math.max(1, left); $("b", counter).textContent = cnt; $("span", counter).textContent = left ? (cnt === 1 ? "tool left" : "separate tools") : "platform";
      if (!left) $("b", counter).textContent = "1";
      mods.forEach((m, i) => {
        const t = ease(clamp(done * 1.6 - (i / mods.length) * 0.6, 0, 1));
        const R = Math.min(W * 0.42, H * 0.36) * 1.2;
        const x = cx + Math.cos(m.a) * (mob ? W * 0.3 : R * 1.25) * t, y = cy + Math.sin(m.a) * (mob ? H * 0.26 : R * 0.62) * t;
        m.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) scale(${(0.4 + 0.6 * t).toFixed(3)})`;
        m.el.style.opacity = t.toFixed(3);
      });
      const idx = p < 0.12 ? 0 : p < 0.3 ? 1 : p < 0.72 ? 2 : 3;
      steps.forEach((s, i) => s.classList.toggle("on", i === idx));
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
      sec.classList.toggle("broken", absorb <= 0 && broken > 0.3);
    }
    if (reduced) sec.classList.add("static");
    let ticking = false;
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; const r = sec.getBoundingClientRect(); if (r.bottom > -100 && r.top < innerHeight + 100) update(); }); } }, { passive: true });
    addEventListener("resize", () => { lastP = -1; layout(); });
    layout();
  }

  /* =========================================================
     REASONS
     ========================================================= */
  function renderReasons() {
    const box = $("#reasons"); if (!box) return;
    box.innerHTML = REASONS.map((r, i) => `<article class="card reason tilt${r.wide ? " wide" : ""}" style="transition-delay:${(i % 3) * 70}ms"><span class="r-num mono">${String(i + 1).padStart(2, "0")}</span><div class="ico">${icon(r.icon)}</div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p><div class="r-proof">${icon("verified")}<span>${esc(r.proof)}</span></div></article>`).join("");
  }

  /* =========================================================
     A DAY WITHOUT / WITH
     ========================================================= */
  function initDay() {
    const host = $("#day"); if (!host) return;
    host.innerHTML = DAY.map((d, i) => `<article class="moment" style="--i:${i}"><div class="m-in">
      <div class="face f-without"><header><time class="mono">${d.time}</time><span class="m-tools">${icon("apps")}${d.tools} tools</span></header><h4>${esc(d.title)}</h4><p>${esc(d.without)}</p><span class="m-tag">${icon("hourglass_top")}Manual · slow</span></div>
      <div class="face f-with"><header><time class="mono">${d.time}</time><span class="m-tools">${icon("check_circle")}1 platform</span></header><h4>${esc(d.title)}</h4><p>${esc(d.with)}</p><div class="chips">${d.feats.map(fchip).join("")}</div></div>
    </div></article>`).join("");
    const sumTools = DAY.reduce((n, d) => n + d.tools, 0), handoffs = DAY.reduce((n, d) => n + d.tools - 1, 0);
    const M = [
      ["apps", "Consoles opened", sumTools, 1, ""],
      ["swap_horiz", "Manual hand-offs between tools", handoffs, 0, ""],
      ["folder_copy", "Places evidence lives", 5, 1, ""],
      ["monitoring", "Leadership sees the numbers", "Weekly", "Live", "text"]
    ];
    const score = $("#dayScore");
    score.innerHTML = `<div class="ds-grid">${M.map(([ic, l], i) => `<div class="metric" data-i="${i}">${icon(ic)}<span class="ml">${l}</span><b class="mv">–</b><i class="mbar"><em></em></i></div>`).join("")}</div><p class="ds-note">Counted from the example day above.</p>`;
    const setMode = (mode, user) => {
      if (user) host.dataset.touched = "1";
      host.dataset.mode = mode; $(".without-sec").dataset.mode = mode;
      $$(".ds-opt").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
      M.forEach(([, , a, b, kind], i) => {
        const el = $(`.metric[data-i="${i}"]`, score), v = mode === "with" ? b : a, mv = $(".mv", el);
        el.classList.toggle("good", mode === "with");
        if (kind === "text") { mv.textContent = v; $("em", el).style.width = mode === "with" ? "100%" : "18%"; return; }
        const max = Math.max(a, b) || 1, from = parseInt(mv.textContent, 10) || 0;
        tween(null, v, 900, (x) => { mv.textContent = Math.round(x); }, from);
        $("em", el).style.width = `${Math.max(3, (v / max) * 100)}%`;
      });
    };
    $$(".ds-opt").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode, true)));
    setMode("without");
    if (!reduced) {
      const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); setTimeout(() => { if (!host.dataset.touched) setMode("with"); }, 3800); }, { threshold: 0.45 });
      io.observe(host);
    }
  }

  function renderGaps() {
    const box = $("#gaps"); if (!box) return;
    box.innerHTML = GAPS.map((g, i) => `<article class="gap" style="transition-delay:${(i % 4) * 60}ms"><div class="gap-ic">${icon(g.icon)}</div><h4>${esc(g.title)}</h4><p>${esc(g.text)}</p><div class="gap-fix"><span>Closed by</span>${fchip(g.fix)}</div></article>`).join("");
  }

  /* =========================================================
     STACK BUILDER
     ========================================================= */
  function initStack() {
    const tools = $("#stackTools"), out = $("#stackOut"); if (!tools) return;
    const pre = new Set([0, 2, 5, 9, 11, 15]);
    tools.innerHTML = `<div class="st-h"><b>Your current stack</b><span><button class="lnk" data-all="1">Select all</button> · <button class="lnk" data-all="0">Clear</button></span></div>` +
      TOOLS.map((t, i) => `<button class="tool-opt" aria-pressed="${pre.has(i)}" data-i="${i}">${icon(t.icon)}<span>${esc(t.name)}</span><i class="ms tick" aria-hidden="true">check</i></button>`).join("");
    out.innerHTML = `<div class="so-top"><div><b class="so-n so-tools">0</b><span>tools replaced</span></div><div><b class="so-n so-feats">0</b><span>features take over</span></div><div><b class="so-n so-mods">0</b><span>modules</span></div></div>
      <div class="so-bars"></div><div class="so-list chips"></div>`;
    const nums = { tools: 0, feats: 0, mods: 0 };
    const render = () => {
      const on = $$(".tool-opt", tools).filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => TOOLS[+b.dataset.i]);
      const fs = [...new Set(on.flatMap((t) => t.covers))];
      const byMod = new Map(); fs.forEach((t) => { const m = feat.get(t).module.title; byMod.set(m, (byMod.get(m) || 0) + 1); });
      const max = Math.max(1, ...byMod.values());
      [["tools", on.length], ["feats", fs.length], ["mods", byMod.size]].forEach(([k, v]) => { const el = $(`.so-n.so-${k}`, out), from = nums[k]; nums[k] = v; tween(null, v, 700, (x) => { el.textContent = Math.round(x); }, from); });
      $(".so-bars", out).innerHTML = [...byMod.entries()].sort((a, b) => b[1] - a[1]).map(([m, c]) => `<div class="so-m" style="--c:${modColor(m)}"><span>${esc(m)}</span><i><em style="width:${(c / max) * 100}%"></em></i><b>${c}</b></div>`).join("") || `<p class="so-empty">${icon("touch_app")}Pick the tools your team uses today.</p>`;
      $(".so-list", out).innerHTML = fs.map(fchip).join("");
    };
    tools.addEventListener("click", (e) => {
      const all = e.target.closest("[data-all]");
      if (all) { $$(".tool-opt", tools).forEach((b) => b.setAttribute("aria-pressed", all.dataset.all === "1" ? "true" : "false")); render(); return; }
      const b = e.target.closest(".tool-opt"); if (!b) return;
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); render();
    });
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); render(); } }, { threshold: 0.2 }).observe(out);
  }

  /* =========================================================
     COMPARISON MATRIX
     ========================================================= */
  function renderMatrix() {
    const box = $("#matrix"); if (!box) return;
    box.innerHTML = `<div class="mx-row mx-head" role="row"><span role="columnheader">Capability</span><span role="columnheader">${icon("link_off")}Patchwork of point tools</span><span role="columnheader" class="mx-x"><svg viewBox="0 0 64 64"><use href="#mark"/></svg>X-A.R.V.I.S</span></div>` +
      MATRIX.map(([cap, w, f], i) => { const m = feat.get(f).module.title; return `<div class="mx-row" role="row" style="--i:${i}"><span role="cell" class="mx-cap">${esc(cap)}</span><span role="cell" class="mx-no">${icon("remove")}${esc(w)}</span><span role="cell" class="mx-yes"><i class="stamp">${icon("check")}</i><a href="#f/${slug(f)}" style="--c:${modColor(m)}">${esc(f)}</a><em>${esc(m)}</em></span></div>`; }).join("") +
      `<div class="mx-row mx-foot" role="row"><span role="cell">Total</span><span role="cell" class="mx-no">${MATRIX.length} capabilities, many products, many logins</span><span role="cell" class="mx-yes"><i class="stamp">${icon("done_all")}</i><b>One platform, one login</b></span></div>`;
  }

  /* =========================================================
     HERO ROLES
     ========================================================= */
  function initRoles() {
    const el = $("#heroRoles"); if (!el) return;
    const roles = ["SOC analysts", "threat hunters", "CISOs", "auditors", "IT admins", "engineers", "team leads", "executives"];
    if (reduced) { el.textContent = roles.slice(0, 4).join(", ") + " and more"; return; }
    let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      const old = el.firstElementChild; i = (i + 1) % roles.length;
      const nu = document.createElement("span"); nu.textContent = roles[i]; nu.className = "enter"; el.appendChild(nu);
      if (old) { old.classList.add("leave"); setTimeout(() => old.remove(), 700); }
    }, 2200);
  }

  function init() {
    initTour(); initMarquee(); renderReasons(); initDay(); renderGaps(); initStack(); renderMatrix(); initRoles();
    requestAnimationFrame(initConverge);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
