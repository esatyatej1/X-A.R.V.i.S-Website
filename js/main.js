/* X-A.R.V.I.S website · interaction and motion
   Plain JavaScript, no dependencies, works from file:// and GitHub Pages. */
(() => {
  "use strict";

  const CATALOG = window.XARVIS_CATALOG || [];
  const C = window.XARVIS || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const slug = (s) => String(s).toLowerCase().replace(/[™&]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const icon = (name) => `<span class="ms" aria-hidden="true">${esc(String(name || "widgets").replace(/_filled$/, ""))}</span>`;
  const store = {
    get(k, d) { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };

  /* ---------------- Feature index ---------------- */
  const featureIndex = new Map();
  CATALOG.forEach((m, mi) => m.sections.forEach((s, si) => s.items.forEach((it, ii) => {
    if (!featureIndex.has(it.title)) featureIndex.set(it.title, { mi, si, ii, item: it, module: m, section: s });
  })));
  const modMeta = (m) => (C.modules && C.modules[m.title]) || { tag: m.title, color: "#22d3ee", lede: "", highlights: [] };
  const countFeatures = (m) => m.sections.reduce((n, s) => n + s.items.length, 0);

  /* ---------------- Colour themes ---------------- */
  function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgbToHex(r, g, b) { return "#" + [r, g, b].map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join(""); }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
    if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    return [h * 360, s, l];
  }
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    const f = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
    if (s === 0) return [l * 255, l * 255, l * 255];
    const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255];
  }
  const lum = ([r, g, b]) => { const c = [r, g, b].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };

  const state = { theme: store.get("xa-theme", "cyan"), mode: store.get("xa-mode", "dark"), accentRgb: [34, 211, 238] };

  function applyTheme() {
    const t = (C.themes || []).find((x) => x[0] === state.theme) || ["cyan", "#00BCD4", "#22d3ee"];
    document.documentElement.dataset.theme = state.mode;
    let rgb = hexToRgb(state.mode === "dark" ? t[2] : t[1]);
    if (state.mode === "light") { const [h, s, l] = rgbToHsl(...rgb); rgb = hslToRgb(h, Math.min(1, s * 1.05), Math.min(l, .42)); }
    const [h, s, l] = rgbToHsl(...rgb);
    const rgb2 = hslToRgb(h + 48, Math.min(1, s), l);
    const root = document.documentElement.style;
    root.setProperty("--accent", rgbToHex(...rgb));
    root.setProperty("--accent-2", rgbToHex(...rgb2));
    root.setProperty("--accent-rgb", rgb.map(Math.round).join(", "));
    root.setProperty("--on-accent", lum(rgb) > .32 ? "#021016" : "#ffffff");
    state.accentRgb = rgb.map(Math.round);
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = state.mode === "dark" ? "#04060b" : "#f3f6fb";
    const tb = $("#themeToggle .ms"); if (tb) tb.textContent = state.mode === "dark" ? "light_mode" : "dark_mode";
    $$(".swatch").forEach((b) => b.classList.toggle("active", b.dataset.theme === state.theme));
  }
  applyTheme();

  /* ---------------- Boot sequence ---------------- */
  function boot() {
    const el = $("#boot");
    const seen = sessionStorage.getItem("xa-booted");
    if (reduced || !el) { el && el.remove(); start(); return; }
    document.body.classList.add("booting", "locked");
    const lines = [
      ["ok", "Loading secure kernel"],
      ["ok", `Mounting ${CATALOG.length} modules · ${featureIndex.size} features`],
      ["ok", "Linking 120+ API routers"],
      ["ok", "Syncing threat intelligence feeds"],
      ["ok", "Arming X-engines"],
      ["ok", "Access granted · welcome"]
    ];
    const step = seen ? 70 : 190;
    const box = $("#bootLines"), bar = $("#bootBar");
    lines.forEach(([tag, text], i) => setTimeout(() => {
      const d = document.createElement("div");
      d.innerHTML = `<b>[${tag}]</b> ${esc(text)}`;
      box.appendChild(d);
      bar.style.width = `${((i + 1) / lines.length) * 100}%`;
    }, i * step));
    setTimeout(() => {
      el.classList.add("done");
      document.body.classList.remove("booting", "locked");
      sessionStorage.setItem("xa-booted", "1");
      setTimeout(() => el.remove(), 900);
      start();
    }, lines.length * step + (seen ? 150 : 350));
  }

  /* ---------------- Rendering ---------------- */
  function renderStats() {
    $("#stats").innerHTML = (C.stats || []).map((s) =>
      `<div class="stat"><b><span class="count" data-to="${s.value}">0</span>${s.suffix ? `<em>${esc(s.suffix)}</em>` : ""}</b><span>${esc(s.label)}</span><small>${esc(s.hint)}</small></div>`).join("");
  }

  function renderPillars() {
    const box = $("#pillars"); box.classList.add("stagger");
    box.innerHTML = (C.pillars || []).map((p, i) =>
      `<article class="card tilt" style="transition-delay:${i * 70}ms"><div class="ico">${icon(p.icon)}</div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join("");
  }

  /* Orbit + explorer */
  let currentModule = -1;
  function renderOrbit() {
    const spin = $("#orbitSpin");
    const n = CATALOG.length;
    spin.innerHTML = CATALOG.map((m, i) => {
      const meta = modMeta(m);
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      const r = 43; // percent of the orbit box
      return `<div class="orbit-node" style="left:${50 + Math.cos(a) * r}%;top:${50 + Math.sin(a) * r}%">
        <button type="button" data-mi="${i}" style="--c:${meta.color}" aria-label="${esc(m.title)}">${icon(m.icon)}<span class="orbit-label">${esc(meta.tag)}</span></button></div>`;
    }).join("");
    spin.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-mi]"); if (!b) return;
      selectModule(+b.dataset.mi);
      $("#explorer").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    });
    spin.addEventListener("mouseover", (e) => {
      const b = e.target.closest("button[data-mi]"); if (!b) return;
      const m = CATALOG[+b.dataset.mi];
      $("#orbitCoreTitle").textContent = m.title;
      $("#orbitCoreSub").textContent = `${m.sections.length} sections · ${countFeatures(m)} features`;
    });
    spin.addEventListener("mouseleave", () => updateCore());
  }
  function updateCore() {
    const m = CATALOG[currentModule];
    $("#orbitCoreTitle").textContent = m ? m.title : "X-A.R.V.I.S";
    $("#orbitCoreSub").textContent = m ? `${m.sections.length} sections · ${countFeatures(m)} features` : "Select a module";
  }

  function renderModList() {
    $("#modList").innerHTML = CATALOG.map((m, i) =>
      `<button type="button" class="mod-tab" role="tab" data-mi="${i}" style="--c:${modMeta(m).color}">${icon(m.icon)}<span>${esc(m.title)}</span><em>${countFeatures(m)}</em></button>`).join("");
    $("#modList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-mi]"); if (b) selectModule(+b.dataset.mi);
    });
  }

  function selectModule(mi, opts = {}) {
    const m = CATALOG[mi]; if (!m) return;
    const meta = modMeta(m);
    if (mi !== currentModule) {
      currentModule = mi;
      let k = 0;
      const sections = m.sections.map((s) => `
        <section class="section-block" id="sec-${slug(m.title)}-${slug(s.title)}">
          <header><h4>${icon(s.icon)}${esc(s.title)}</h4><p>${esc(s.desc || "")}</p></header>
          <div class="feat-grid">${s.items.map((it) => `
            <article class="feat" data-feature="${esc(it.title)}" style="--i:${k++}">
              <div class="feat-top">${icon(it.icon)}<h5>${esc(it.title)}</h5></div>
              <p>${esc(it.desc || "")}</p>
              ${it.perm ? `<span class="perm" title="RBAC permission that unlocks this screen">${icon("key")}${esc(it.perm)}</span>` : `<span class="perm">${icon("lock_open")}role-based view</span>`}
            </article>`).join("")}
          </div>
        </section>`).join("");
      const panel = $("#modPanel");
      panel.style.setProperty("--c", meta.color);
      panel.innerHTML = `
        <div class="mod-hero">
          <span class="ms big-ico" aria-hidden="true">${esc(m.icon)}</span>
          <span class="tag">Module ${String(mi + 1).padStart(2, "0")} · ${esc(meta.tag)}</span>
          <h3>${esc(m.title)}</h3>
          <p>${esc(meta.lede)}</p>
          <div class="mod-high">${(meta.highlights || []).map((h) => `<span>${esc(h)}</span>`).join("")}</div>
          <div class="mod-counts"><span><b>${m.sections.length}</b>sections</span><span><b>${countFeatures(m)}</b>features</span><span><b>${new Set(m.sections.flatMap((s) => s.items.map((i) => i.perm).filter(Boolean))).size}</b>permissions</span></div>
        </div>${sections}`;
      $$(".mod-tab").forEach((b) => { const on = +b.dataset.mi === mi; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
      $$(".orbit-node > button").forEach((b) => b.classList.toggle("active", +b.dataset.mi === mi));
      const tab = $(`.mod-tab[data-mi="${mi}"]`);
      if (tab && window.innerWidth <= 980) tab.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      updateCore();
      if (!opts.silent) history.replaceState(null, "", `#m/${slug(m.title)}`);
    }
    if (opts.feature) {
      requestAnimationFrame(() => {
        const f = $$(".feat").find((x) => x.dataset.feature === opts.feature);
        if (!f) return;
        f.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        f.classList.remove("flash"); void f.offsetWidth; f.classList.add("flash");
        history.replaceState(null, "", `#f/${slug(opts.feature)}`);
      });
    }
  }

  function renderEngines() {
    const box = $("#enginesGrid"); box.classList.add("stagger");
    box.innerHTML = (C.engines || []).map((e, i) =>
      `<article class="card engine tilt" style="transition-delay:${(i % 4) * 70}ms"><div class="scan"></div><div class="ico">${icon(e.icon)}</div><div class="ecode">${esc(e.code)}</div><h3>${esc(e.name)}</h3><p>${esc(e.text)}</p><div class="tags">${e.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></article>`).join("");
  }

  function featureChip(title) {
    const f = featureIndex.get(title);
    const color = f ? modMeta(f.module).color : "var(--accent)";
    return `<button type="button" class="chip" data-goto="${esc(title)}" style="--c:${color}">${icon(f ? f.item.icon : "open_in_new")}${esc(title)}</button>`;
  }

  /* Lifecycle story */
  function renderLifecycle() {
    const steps = C.lifecycle || [];
    $("#storySteps").innerHTML = steps.map((s, i) => `
      <li class="story-step" data-i="${i}">
        <span class="num">STAGE ${String(i + 1).padStart(2, "0")}</span>
        <h3>${icon(s.icon)}${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        <div class="chips">${s.modules.map(featureChip).join("")}</div>
      </li>`).join("");

    const svg = $("#pipeline");
    const x = 60, y0 = 40, gap = 88, n = steps.length;
    const yEnd = y0 + gap * (n - 1);
    let html = `<path class="lane" d="M${x} ${y0} V${yEnd}"/><path class="lane-fill" id="laneFill" d="M${x} ${y0} V${yEnd}" stroke-dasharray="${yEnd - y0}" stroke-dashoffset="${yEnd - y0}"/>`;
    steps.forEach((s, i) => {
      const y = y0 + i * gap;
      html += `<g class="node" data-i="${i}"><circle class="halo" cx="${x}" cy="${y}" r="26"/><circle class="bg" cx="${x}" cy="${y}" r="26"/><text class="ico-t" x="${x}" y="${y}">${esc(s.icon)}</text><text class="lbl" x="${x + 46}" y="${y}">${esc(s.title)}</text></g>`;
      // decorative side ticks
      html += `<path d="M${x + 175} ${y} h${30 + (i % 3) * 30}" stroke="var(--line-2)" stroke-dasharray="2 5"/><circle cx="${x + 205 + (i % 3) * 30}" cy="${y}" r="3" fill="var(--line-2)"/>`;
    });
    html += `<circle class="packet" id="packet" cx="${x}" cy="${y0}" r="5"/>`;
    svg.innerHTML = html;

    const fill = $("#laneFill"), packet = $("#packet");
    let active = 0, packetY = y0;
    const setActive = (i) => {
      active = i;
      $$(".story-step").forEach((el) => el.classList.toggle("active", +el.dataset.i === i));
      $$("#pipeline .node").forEach((g) => { const k = +g.dataset.i; g.classList.toggle("on", k <= i); g.classList.toggle("cur", k === i); });
      fill.style.strokeDashoffset = (yEnd - y0) * (1 - i / (n - 1));
      $("#storyBadge").textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
    };
    setActive(0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(+e.target.dataset.i); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    $$(".story-step").forEach((el) => io.observe(el));
    if (!reduced) {
      const loop = () => {
        const target = y0 + active * gap;
        packetY += 2.2; if (packetY > target) packetY = y0;
        packet.setAttribute("cy", packetY.toFixed(1));
        packet.style.opacity = target === y0 ? 0 : 1;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  /* Architecture diagram */
  function renderArchitecture() {
    const box = (id, x, y, w, h, ic, t, s) => `<g class="box" id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/><text class="i" x="${x + 20}" y="${y + 42}">${ic}</text><text class="t" x="${x + 58}" y="${y + 38}">${esc(t)}</text>${s.map((line, i) => `<text class="s" x="${x + 20}" y="${y + 70 + i * 18}">${esc(line)}</text>`).join("")}</g>`;
    const wires = [
      ["w1", "M320 130 C 370 130, 380 130, 430 130", "REST · JWT", 334, 121, false],
      ["w2", "M430 175 C 380 175, 370 175, 320 175", "WebSocket", 340, 196, true],
      ["w3", "M320 315 C 380 315, 380 190, 430 190", "WS telemetry", 330, 262, false],
      ["w4", "M320 475 C 380 475, 380 330, 430 325", "feeds · connectors", 300, 412, false],
      ["w5", "M525 210 L525 260", "", 0, 0, false],
      ["w6", "M735 210 L735 260", "", 0, 0, false],
      ["w7", "M525 370 L525 420", "", 0, 0, false],
      ["w8", "M735 370 L735 420", "", 0, 0, false],
      ["w9", "M830 150 C 880 150, 880 240, 920 240", "asyncpg pool", 838, 176, false],
      ["w10", "M575 370 C 575 398, 880 400, 920 345", "", 0, 0, false],
      ["w11", "M1040 380 L1040 420", "", 0, 0, false],
      ["w12", "M830 475 C 870 475, 870 175, 830 175", "", 0, 0, true]
    ];
    let html = `
      <rect class="zone" x="16" y="40" width="330" height="580" rx="20"/><text class="zone-t" x="36" y="30">TIER 1 · WINDOWS</text>
      <rect class="zone" x="404" y="40" width="452" height="580" rx="20"/><text class="zone-t" x="424" y="30">TIER 2 · APPLICATION (WSL2)</text>
      <rect class="zone" x="896" y="40" width="288" height="580" rx="20"/><text class="zone-t" x="916" y="30">TIER 3 · DATA (WSL2)</text>`;
    wires.forEach(([id, d]) => { html += `<path class="wire" d="${d}"/>`; });
    wires.forEach(([id, d, , , , rev]) => { html += `<path class="wire-a${rev ? " rev" : ""}" id="${id}" d="${d}"/>`; });
    wires.forEach(([, , label, lx, ly]) => { if (label) html += `<text class="wl" x="${lx}" y="${ly}">${esc(label)}</text>`; });
    html += box("bApp", 40, 70, 280, 140, "desktop_windows", "Desktop app", ["Flutter 3 · Provider · Isar", "Dio + auth interceptor", "Secure token storage"]);
    html += box("bAgent", 40, 250, 280, 130, "devices", "Endpoint agents", ["Python agent · Windows Service", "Inventory, logs, hunts, patches"]);
    html += box("bExt", 40, 420, 280, 130, "hub", "External sources", ["Threat feeds · SIEM / EDR", "Microsoft 365 · cloud APIs"]);
    html += box("bApi", 430, 70, 400, 140, "api", "FastAPI gateway", ["120+ routers · Uvicorn", "get_current_user + require_permission", "Rate limits · audit logging"]);
    html += box("bEng", 430, 260, 190, 110, "memory", "Engines", ["SecOps · TE · GRC", "Reports · scans"]);
    html += box("bAi", 640, 260, 190, 110, "auto_awesome", "AI layer", ["Cerebras · Gemma", "Ollama (local)"]);
    html += box("bRedis", 430, 420, 190, 110, "bolt", "Redis", ["Hot-path cache", "Query results"]);
    html += box("bWs", 640, 420, 190, 110, "sensors", "Live hub", ["WebSocket streams", "Agent sessions"]);
    html += box("bPg", 920, 70, 240, 310, "database", "PostgreSQL 14+", ["JSONB + GIN indexes", "asyncpg pool (20)", "psycopg2 pool (sync)", "Cascading foreign keys", "Schemas self-heal", "on startup"]);
    html += box("bBak", 920, 420, 240, 130, "backup", "Backups", ["Daily secure backup", "Structure + data dumps"]);
    if (!reduced) {
      const packets = [["w1", 2.2, 0], ["w2", 2.6, .6], ["w3", 3.2, .3], ["w4", 3.6, 1.1], ["w9", 2.4, .2], ["w10", 3, 1.4], ["w5", 1.6, .5], ["w6", 1.6, 1.2], ["w12", 3.4, .8], ["w11", 1.8, .4]];
      packets.forEach(([id, dur, delay]) => { html += `<circle class="pk" r="4"><animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`; });
    }
    $("#archSvg").innerHTML = html;
  }

  function renderSecurity() {
    const box = $("#secGrid"); box.classList.add("stagger");
    box.innerHTML = (C.security || []).map((s, i) => `<article class="card" style="transition-delay:${i * 50}ms"><div class="ico">${icon(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("");
  }

  /* Agent terminal */
  function renderAgent() {
    const a = C.agent || {};
    $("#agentLede").textContent = a.lede || "";
    const box = $("#abilities"); box.classList.add("stagger");
    box.innerHTML = (a.abilities || []).map((x, i) => `<div class="ability" style="transition-delay:${i * 50}ms">${icon(x.icon)}<div><h4>${esc(x.title)}</h4><p>${esc(x.text)}</p></div></div>`).join("");

    const body = $("#termBody"); const feed = a.feed || []; let k = 0, timer = null;
    const outbound = new Set(["command_result", "hunt_result", "patch_result"]);
    const push = () => {
      const [type, msg] = feed[k % feed.length]; k++;
      const t = new Date(); const ts = t.toISOString().slice(11, 19);
      const line = document.createElement("div"); line.className = "term-line";
      const dir = type === "command_result" ? "⇠" : "⇢";
      line.innerHTML = `<span class="ts">${ts}</span><span class="dir${outbound.has(type) ? " out" : ""}">${dir}</span><span class="ty">${esc(type)}</span>${esc(msg)}`;
      const caret = body.querySelector(".caret-line"); if (caret) caret.remove();
      body.appendChild(line);
      const c = document.createElement("div"); c.className = "term-line caret-line"; c.innerHTML = '<span class="caret"></span>';
      body.appendChild(c);
      while (body.children.length > 18) body.firstChild.remove();
    };
    for (let i = 0; i < 6; i++) push();
    if (reduced) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) timer = setInterval(push, 1100);
      else if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
    }).observe(body);
  }

  function renderAI() {
    const ai = C.ai || {};
    $("#aiProviders").innerHTML = (ai.providers || []).map((p) => `<div class="provider"><b>${esc(p.name)}</b><span>${esc(p.text)}</span></div>`).join("");
    $("#aiUses").innerHTML = (ai.uses || []).map((u) => `<li>${icon("auto_awesome")}${esc(u)}</li>`).join("");
    $("#aiGov").innerHTML = (ai.governance || []).map((u) => `<li>${icon("verified_user")}${esc(u)}</li>`).join("");
    neuralNet($("#neural"));
  }

  /* Personas */
  function renderPersonas() {
    const ps = C.personas || [];
    $("#personaTabs").innerHTML = ps.map((p) => `<button type="button" class="persona-tab" role="tab" data-p="${p.id}">${icon(p.icon)}${esc(p.title)}</button>`).join("");
    const show = (id) => {
      const p = ps.find((x) => x.id === id) || ps[0]; if (!p) return;
      $$(".persona-tab").forEach((b) => { const on = b.dataset.p === p.id; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
      $("#personaPanel").innerHTML = `
        <div class="persona-card"><h3>${icon(p.icon)}${esc(p.title)}</h3><p>${esc(p.summary)}</p><h4>Your first steps</h4>
          <ol class="steps">${p.steps.map((s, i) => `<li style="--i:${i}">${esc(s)}</li>`).join("")}</ol></div>
        <div class="persona-card"><h4>Screens you'll use most</h4><div class="p-mods">${p.modules.map((t) => {
          const f = featureIndex.get(t);
          const color = f ? modMeta(f.module).color : "var(--accent)";
          return `<button type="button" class="p-mod" data-goto="${esc(t)}" style="--c:${color}">${icon(f ? f.item.icon : "widgets")}<span><b>${esc(t)}</b><small>${esc(f ? f.item.desc : "")}</small></span></button>`;
        }).join("")}</div></div>`;
    };
    $("#personaTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) show(b.dataset.p); });
    show(ps[0] && ps[0].id);
    return show;
  }
  let showPersona = () => {};

  /* Developers */
  function highlight(code, lang) {
    let s = esc(code);
    const kw = lang === "dart" ? "const|new|final|return|class" : lang === "python" ? "from|import|async|def|await|return|with|as" : "cd|sudo|python3?|pip|psql|flutter|uvicorn|source|git";
    return s.replace(new RegExp(`(#[^\\n]*|//[^\\n]*)|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')|\\b(${kw})\\b|(@\\w+(?:\\.\\w+)*)`, "g"),
      (m, com, str, k, deco) => com ? `<span class="c">${com}</span>` : str ? `<span class="s">${str}</span>` : k ? `<span class="k">${k}</span>` : `<span class="f">${deco}</span>`);
  }
  function renderDev() {
    $("#techStack").innerHTML = (C.stack || []).map((s) => `<div class="tech-col"><h4>${esc(s.layer)}</h4><div>${s.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");
    const tabs = C.devTabs || [];
    $("#devTabs").innerHTML = tabs.map((t) => `<button type="button" class="dev-tab" role="tab" data-t="${t.id}">${esc(t.title)}</button>`).join("");
    const show = (id) => {
      const t = tabs.find((x) => x.id === id) || tabs[0];
      $$(".dev-tab").forEach((b) => { const on = b.dataset.t === t.id; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
      let html = `<p>${esc(t.intro)}</p>`;
      if (t.blocks) html += `<div class="code-grid">${t.blocks.map((b, i) => `<div class="code"><header><span>${esc(b.label)}<em>${esc(b.lang)}</em></span><button type="button" class="copy" data-copy="${i}">${icon("content_copy")}Copy</button></header><pre><code>${highlight(b.code, b.lang)}</code></pre></div>`).join("")}</div>`;
      if (t.tree) html += `<div class="tree">${t.tree.map(([p, d]) => `<div><b>${esc(p)}</b><span>${esc(d)}</span></div>`).join("")}</div>`;
      if (t.rules) html += `<div class="rules">${t.rules.map(([h, d]) => `<div class="rule">${icon("check_circle")}<div><b>${esc(h)}</b><span>${esc(d)}</span></div></div>`).join("")}</div>`;
      const body = $("#devBody"); body.innerHTML = html;
      body.style.animation = "none"; void body.offsetWidth; body.style.animation = "";
      body.onclick = (e) => {
        const c = e.target.closest("[data-copy]"); if (!c) return;
        const text = t.blocks[+c.dataset.copy].code;
        const done = () => { c.innerHTML = `${icon("check")}Copied`; setTimeout(() => { c.innerHTML = `${icon("content_copy")}Copy`; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
      };
    };
    $("#devTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) show(b.dataset.t); });
    show(tabs[0] && tabs[0].id);
  }

  function renderReleases() {
    const rs = C.releases || []; const max = Math.max(...rs.map((r) => r.count));
    $("#timeline").innerHTML = rs.map((r, i) => `
      <div class="tl-item" tabindex="0" style="--i:${i}">
        <div class="tl-tip"><b>v${esc(r.v)}</b> · ${r.count} release${r.count > 1 ? "s" : ""}<br>${esc(r.note)}</div>
        <span class="tl-count">${r.count}</span>
        <div class="tl-bar" style="height:${Math.max(6, (Math.sqrt(r.count) / Math.sqrt(max)) * 190)}px"></div>
        <span class="tl-v">v${esc(r.v)}</span><span class="tl-d">${esc(r.date)}</span>
      </div>`).join("");
    $("#latestList").innerHTML = (C.latest || []).map((l) => `<li>${icon("check_circle")}${esc(l)}</li>`).join("");
  }

  function renderDesign() {
    $("#swatches").innerHTML = (C.themes || []).map(([name, base, hi]) =>
      `<button type="button" class="swatch" data-theme="${name}" style="--sw:${hi}" aria-label="${name.replace("_", " ")} theme"><span>${name.replace("_", " ")}</span></button>`).join("");
    $("#swatches").addEventListener("click", (e) => {
      const b = e.target.closest("[data-theme]"); if (!b) return;
      state.theme = b.dataset.theme; store.set("xa-theme", state.theme); applyTheme();
    });
    applyTheme();
    $("#fontList").innerHTML = (C.fonts || []).map((f) => `<span>${esc(f)}</span>`).join("");
    const r = $("#scale"), out = $("#scaleOut"), card = $("#designCard");
    r.addEventListener("input", () => { out.textContent = `${(+r.value).toFixed(2)}×`; card.style.fontSize = `${16 * r.value}px`; });
  }

  function renderFaq() {
    $("#faqList").innerHTML = (C.faq || []).map(([q, a], i) => `<details class="reveal" style="--d:${i * 50}ms"><summary>${esc(q)}${icon("add")}</summary><p>${esc(a)}</p></details>`).join("");
    $("#glossary").innerHTML = (C.glossary || []).map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("");
  }

  /* ---------------- Navigation helpers ---------------- */
  function gotoFeature(title) {
    const f = featureIndex.get(title);
    if (!f) return;
    selectModule(f.mi, { feature: title });
  }
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (g) { e.preventDefault(); gotoFeature(g.dataset.goto); }
  });

  function handleHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("m/")) {
      const mi = CATALOG.findIndex((m) => slug(m.title) === h.slice(2));
      if (mi >= 0) { selectModule(mi, { silent: true }); setTimeout(() => $("#explorer").scrollIntoView(), 50); return true; }
    }
    if (h.startsWith("f/")) {
      const t = [...featureIndex.keys()].find((k) => slug(k) === h.slice(2));
      if (t) { setTimeout(() => gotoFeature(t), 50); return true; }
    }
    return false;
  }

  /* ---------------- Command palette ---------------- */
  function buildSearchIndex() {
    const idx = [];
    CATALOG.forEach((m, mi) => {
      const meta = modMeta(m);
      idx.push({ kind: "Module", title: m.title, desc: meta.lede, icon: m.icon, color: meta.color, go: () => { selectModule(mi); $("#explorer").scrollIntoView({ behavior: "smooth" }); } });
      m.sections.forEach((s) => {
        idx.push({ kind: "Section", title: s.title, desc: `${m.title} · ${s.desc || ""}`, icon: s.icon, color: meta.color, go: () => { selectModule(mi); setTimeout(() => { const el = document.getElementById(`sec-${slug(m.title)}-${slug(s.title)}`); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); } });
        s.items.forEach((it) => idx.push({ kind: "Feature", title: it.title, desc: it.desc, perm: it.perm, where: `${m.title} › ${s.title}`, icon: it.icon, color: meta.color, go: () => gotoFeature(it.title) }));
      });
    });
    (C.engines || []).forEach((e) => idx.push({ kind: "Engine", title: `${e.code} · ${e.name}`, desc: e.text, icon: e.icon, go: () => $("#engines").scrollIntoView({ behavior: "smooth" }) }));
    (C.personas || []).forEach((p) => idx.push({ kind: "Guide", title: `Guide for ${p.title}`, desc: p.summary, icon: p.icon, go: () => { showPersona(p.id); $("#guides").scrollIntoView({ behavior: "smooth" }); } }));
    (C.faq || []).forEach(([q, a]) => idx.push({ kind: "FAQ", title: q, desc: a, icon: "help", go: () => { $("#faq").scrollIntoView({ behavior: "smooth" }); const d = $$("#faqList details").find((x) => x.querySelector("summary").textContent.startsWith(q)); if (d) d.open = true; } }));
    (C.devTabs || []).forEach((t) => idx.push({ kind: "Developers", title: t.title, desc: t.intro, icon: "code", go: () => { $(`.dev-tab[data-t="${t.id}"]`).click(); $("#developers").scrollIntoView({ behavior: "smooth" }); } }));
    return idx;
  }

  function initPalette() {
    const pal = $("#palette"), input = $("#paletteInput"), list = $("#paletteResults"), count = $("#paletteCount");
    const idx = buildSearchIndex(); let results = [], sel = 0, lastFocus = null;
    const mark = (text, terms) => {
      let s = esc(text);
      terms.forEach((t) => { if (t.length > 1) s = s.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>"); });
      return s;
    };
    const search = () => {
      const q = input.value.trim().toLowerCase(); const terms = q.split(/\s+/).filter(Boolean);
      if (!terms.length) {
        results = idx.filter((x) => x.kind === "Module" || x.kind === "Guide");
      } else {
        results = idx.map((x) => {
          const t = x.title.toLowerCase(), hay = `${t} ${(x.desc || "").toLowerCase()} ${(x.perm || "").toLowerCase()} ${(x.where || "").toLowerCase()} ${x.kind.toLowerCase()}`;
          if (!terms.every((w) => hay.includes(w))) return null;
          let score = 0;
          if (t === q) score += 100; if (t.startsWith(q)) score += 50; if (t.includes(q)) score += 25;
          terms.forEach((w) => { if (t.includes(w)) score += 10; });
          score += { Module: 6, Feature: 5, Engine: 4, Section: 3, Guide: 2, Developers: 1, FAQ: 0 }[x.kind] || 0;
          return { x, score };
        }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 50).map((r) => r.x);
      }
      sel = 0;
      count.textContent = terms.length ? `${results.length} result${results.length === 1 ? "" : "s"}` : `${featureIndex.size} features indexed`;
      list.innerHTML = results.length ? results.map((r, i) => `<li role="option" data-i="${i}" class="${i === sel ? "sel" : ""}" style="--c:${r.color || "var(--accent)"}">${icon(r.icon)}<div><b>${mark(r.title, terms)}</b><small>${mark(r.where ? `${r.where} — ${r.desc || ""}` : r.desc || "", terms)}${r.perm ? ` · ${mark(r.perm, terms)}` : ""}</small></div><em>${r.kind}</em></li>`).join("")
        : `<li class="empty">No match. Try "incident", "nist", "patch" or a permission name.</li>`;
    };
    const move = (d) => {
      if (!results.length) return;
      sel = (sel + d + results.length) % results.length;
      $$("li", list).forEach((li) => li.classList.toggle("sel", +li.dataset.i === sel));
      const cur = $(`li[data-i="${sel}"]`, list); cur && cur.scrollIntoView({ block: "nearest" });
    };
    const open = (q = "") => { lastFocus = document.activeElement; pal.hidden = false; document.body.classList.add("locked"); input.value = q; search(); input.focus(); };
    const close = () => { pal.hidden = true; document.body.classList.remove("locked"); lastFocus && lastFocus.focus && lastFocus.focus(); };
    const choose = (i) => { const r = results[i]; if (!r) return; close(); setTimeout(() => r.go(), 30); };
    input.addEventListener("input", search);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { e.preventDefault(); choose(sel); }
    });
    list.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) choose(+li.dataset.i); });
    list.addEventListener("mousemove", (e) => { const li = e.target.closest("li[data-i]"); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; $$("li", list).forEach((x) => x.classList.toggle("sel", x === li)); } });
    pal.addEventListener("click", (e) => { if (e.target === pal) close(); });
    document.addEventListener("keydown", (e) => {
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName))) { e.preventDefault(); pal.hidden ? open() : close(); }
      else if (e.key === "Escape" && !pal.hidden) close();
    });
    $("#openPalette").addEventListener("click", () => open());
    $("#ctaSearch").addEventListener("click", () => open());
  }

  /* ---------------- Motion: scroll, reveal, counters ---------------- */
  function splitHeadings() {
    $$(".split").forEach((h) => {
      if (h.dataset.splitDone) return;
      const words = h.textContent.trim().split(/\s+/);
      h.innerHTML = words.map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
      h.dataset.splitDone = "1";
    });
  }

  function countUp(el) {
    const to = +el.dataset.to; if (reduced) { el.textContent = to.toLocaleString(); return; }
    const t0 = performance.now(), dur = 1800;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e).toLocaleString(); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  function initReveal() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$(".count", e.target).forEach(countUp);
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal, .split, .stagger, .timeline, .stats-track, .design-card").forEach((el) => io.observe(el));
  }

  function initNav() {
    const nav = $("#nav"), bar = $("#progress"), hero = $(".hero-content"), cue = $(".scroll-cue");
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      nav.classList.toggle("scrolled", y > 30);
      if (!reduced && y < innerHeight * 1.2) {
        hero.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
        hero.style.opacity = String(Math.max(0, 1 - y / (innerHeight * 0.75)));
        if (cue) cue.style.opacity = String(Math.max(0, 1 - y / 200));
      }
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    const links = $$("#navLinks a");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove("active"));
      const a = map.get(e.target.id === "lifecycle" ? "engines" : e.target.id === "agent" || e.target.id === "ai" ? "security" : e.target.id);
      a && a.classList.add("active");
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$("main section[id]").forEach((s) => io.observe(s));

    $("#themeToggle").addEventListener("click", () => { state.mode = state.mode === "dark" ? "light" : "dark"; store.set("xa-mode", state.mode); applyTheme(); });

    const drawer = $("#drawer"), menu = $("#menuBtn");
    drawer.innerHTML = links.map((a, i) => `<a href="${a.getAttribute("href")}" style="animation-delay:${i * 40}ms">${esc(a.textContent)}</a>`).join("");
    const toggle = (open) => { drawer.hidden = !open; document.body.classList.toggle("locked", open); $(".ms", menu).textContent = open ? "close" : "menu"; };
    menu.addEventListener("click", () => toggle(drawer.hidden));
    drawer.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
  }

  function initPointerFx() {
    if (!finePointer || reduced) { $("#cursorGlow").remove(); return; }
    const glow = $("#cursorGlow"); let gx = -999, gy = -999, tx = -999, ty = -999;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const loop = () => { gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12; glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`; requestAnimationFrame(loop); };
    loop();

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card, .feat");
      if (card) {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--mx", `${x}px`); card.style.setProperty("--my", `${y}px`);
        if (card.classList.contains("tilt")) {
          const rx = ((y / r.height) - .5) * -7, ry = ((x / r.width) - .5) * 7;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        }
      }
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".tilt");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });

    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  function scramble(el) {
    if (!el || reduced) return;
    const final = el.dataset.text, chars = "!<>-_\\/[]{}=+*^?#ABCDEFX01";
    let frame = 0; const total = 34;
    const tick = () => {
      el.textContent = final.split("").map((ch, i) => {
        if (ch === " ") return " ";
        const reveal = (i / final.length) * total * .7;
        return frame >= reveal + 8 ? ch : chars[Math.floor(Math.random() * chars.length)];
      }).join("");
      if (++frame <= total + 8) requestAnimationFrame(tick); else el.textContent = final;
    };
    tick();
  }

  /* ---------------- Hero globe ---------------- */
  function globe() {
    const cv = $("#globe"); const ctx = cv.getContext("2d");
    let w = 0, h = 0, dpr = 1, R = 0, cx = 0, cy = 0, visible = true, rot = 0.6, tilt = 0.32, targetTilt = 0.32, mouseX = 0;
    const N = 1200, pts = [];
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    const stars = Array.from({ length: 140 }, () => [Math.random(), Math.random(), Math.random() * 1.2 + .2, Math.random() * Math.PI * 2]);
    const arcs = []; const ripples = [];
    const resize = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = w > 980;
      R = wide ? Math.min(h * .36, w * .25) : Math.min(w * .42, h * .28);
      cx = wide ? w * .72 : w * .5; cy = wide ? h * .52 : h * .78;
    };
    resize(); addEventListener("resize", resize);
    addEventListener("pointermove", (e) => { mouseX = (e.clientX / innerWidth - .5); targetTilt = .32 + (e.clientY / innerHeight - .5) * .3; }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);

    const project = (p) => {
      const cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(tilt), st = Math.sin(tilt);
      const x = p[0] * cr - p[2] * sr, z = p[0] * sr + p[2] * cr;
      const y = p[1] * ct - z * st, z2 = p[1] * st + z * ct;
      return [cx + x * R, cy + y * R, z2];
    };
    const slerp = (a, b, t) => {
      const d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
      if (d < 1e-4) return a.slice();
      const s = Math.sin(d), k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s;
      return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
    };
    const spawnArc = () => {
      const a = pts[(Math.random() * N) | 0], b = pts[(Math.random() * N) | 0];
      const d = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
      if (d < .5 || d > 2.4) return;
      arcs.push({ a, b, t: 0, speed: .006 + Math.random() * .008, alt: .12 + d * .14, threat: Math.random() < .3, hit: false });
    };
    let last = 0, frame = 0;
    const hudLat = $("#hudLat"), hudLon = $("#hudLon"), hudArcs = $("#hudArcs");

    const draw = (time) => {
      requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      if (time - last < 15) return; last = time; frame++;
      const [ar, ag, ab] = state.accentRgb; const light = state.mode === "light";
      const acc = (a) => `rgba(${ar},${ag},${ab},${a})`;
      ctx.clearRect(0, 0, w, h);

      if (!reduced) { rot += .0016 + mouseX * .004; tilt += (targetTilt - tilt) * .04; }

      // stars
      stars.forEach((s) => {
        const tw = .35 + Math.sin(time * .001 + s[3]) * .3;
        ctx.fillStyle = light ? `rgba(15,23,42,${tw * .25})` : `rgba(200,220,255,${tw * .55})`;
        ctx.fillRect(s[0] * w, s[1] * h, s[2], s[2]);
      });

      // atmosphere
      const g = ctx.createRadialGradient(cx, cy, R * .7, cx, cy, R * 1.45);
      g.addColorStop(0, acc(light ? .10 : .16)); g.addColorStop(.5, acc(light ? .04 : .06)); g.addColorStop(1, acc(0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2); ctx.fill();
      const core = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R);
      core.addColorStop(0, light ? "rgba(255,255,255,.7)" : acc(.10)); core.addColorStop(1, light ? "rgba(255,255,255,.15)" : "rgba(4,6,11,.85)");
      ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = acc(.35); ctx.lineWidth = 1; ctx.stroke();

      // orbit rings
      for (let k = 0; k < 2; k++) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.35 + k * .7);
        ctx.strokeStyle = acc(k ? .14 : .22); ctx.setLineDash(k ? [2, 6] : []);
        ctx.beginPath(); ctx.ellipse(0, 0, R * (1.32 + k * .2), R * (.3 + k * .08), 0, 0, Math.PI * 2); ctx.stroke();
        const sa = time * (k ? -.00035 : .0005);
        const sx = Math.cos(sa) * R * (1.32 + k * .2), sy = Math.sin(sa) * R * (.3 + k * .08);
        ctx.setLineDash([]); ctx.fillStyle = k ? `rgba(${hslToRgb(rgbToHsl(ar, ag, ab)[0] + 48, .8, .65).map(Math.round).join(",")},1)` : acc(1);
        ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
        ctx.restore();
      }

      // dots
      for (let i = 0; i < N; i++) {
        const [x, y, z] = project(pts[i]);
        if (z < -.15) continue;
        const a = z > 0 ? .25 + z * .75 : .08;
        const band = Math.abs(pts[i][1] - Math.sin(time * .0004)) < .03 ? 1 : 0;
        ctx.fillStyle = band ? acc(1) : acc(a * (light ? .9 : .8));
        const s = z > 0 ? 1 + z * 1.1 : .8;
        ctx.fillRect(x - s / 2, y - s / 2, s + band, s + band);
      }

      // arcs
      if (!reduced && frame % 9 === 0 && arcs.length < 14) spawnArc();
      for (let i = arcs.length - 1; i >= 0; i--) {
        const A = arcs[i]; A.t += A.speed;
        const head = Math.min(1, A.t), tail = Math.max(0, A.t - .45);
        if (tail >= 1) { arcs.splice(i, 1); continue; }
        const col = A.threat ? [248, 113, 113] : [ar, ag, ab];
        ctx.lineWidth = 1.6; ctx.lineCap = "round";
        let prev = null;
        for (let s = 0; s <= 24; s++) {
          const t = tail + (head - tail) * (s / 24);
          const p = slerp(A.a, A.b, t); const lift = 1 + Math.sin(Math.PI * t) * A.alt;
          const q = project([p[0] * lift, p[1] * lift, p[2] * lift]);
          if (prev && (q[2] > -.2 || prev[2] > -.2)) {
            ctx.strokeStyle = `rgba(${col.join(",")},${(s / 24) * .95})`;
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
          }
          prev = q;
        }
        if (head < 1 && prev) { ctx.fillStyle = `rgba(${col.join(",")},1)`; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(prev[0], prev[1], 2.4, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; }
        if (head >= 1 && !A.hit) { A.hit = true; ripples.push({ p: A.b, r: 0, col }); }
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]; rp.r += .6; const q = project(rp.p);
        if (rp.r > 22) { ripples.splice(i, 1); continue; }
        if (q[2] < 0) continue;
        ctx.strokeStyle = `rgba(${rp.col.join(",")},${1 - rp.r / 22})`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(q[0], q[1], rp.r, rp.r * (.4 + q[2] * .6), 0, 0, Math.PI * 2); ctx.stroke();
      }

      // radar sweep
      const sweep = (time * .0009) % (Math.PI * 2);
      const sg = ctx.createConicGradient ? ctx.createConicGradient(sweep, cx, cy) : null;
      if (sg) {
        sg.addColorStop(0, acc(light ? .12 : .18)); sg.addColorStop(.08, acc(0)); sg.addColorStop(1, acc(0));
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2); ctx.fill();
      }

      if (frame % 6 === 0) {
        const lon = ((rot * 180 / Math.PI) % 360 + 540) % 360 - 180;
        hudLat.textContent = (tilt * 57.3).toFixed(3); hudLon.textContent = lon.toFixed(3); hudArcs.textContent = arcs.length;
      }
    };
    requestAnimationFrame(draw);

    const clock = $("#hudClock");
    const tickClock = () => { clock.textContent = new Date().toISOString().slice(11, 19) + " UTC"; };
    tickClock(); setInterval(tickClock, 1000);
  }

  /* ---------------- AI neural background ---------------- */
  function neuralNet(host) {
    if (!host) return;
    const cv = document.createElement("canvas"); host.appendChild(cv); const ctx = cv.getContext("2d");
    let w, h, visible = false; const nodes = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .0009, vy: (Math.random() - .5) * .0009 }));
    const pulses = [];
    const resize = () => { const dpr = Math.min(2, devicePixelRatio || 1); w = host.clientWidth; h = host.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); addEventListener("resize", resize);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
    const draw = () => {
      requestAnimationFrame(draw); if (!visible || document.hidden) return;
      const [r, g, b] = state.accentRgb; ctx.clearRect(0, 0, w, h);
      nodes.forEach((n) => { if (!reduced) { n.x += n.vx; n.y += n.vy; } if (n.x < 0 || n.x > 1) n.vx *= -1; if (n.y < 0 || n.y > 1) n.vy *= -1; });
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], c = nodes[j], dx = (a.x - c.x) * w, dy = (a.y - c.y) * h, d = Math.hypot(dx, dy);
        if (d < 120) {
          ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - d / 120) * .35})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(c.x * w, c.y * h); ctx.stroke();
          if (!reduced && Math.random() < .0015) pulses.push({ a, c, t: 0 });
        }
      }
      nodes.forEach((n) => { ctx.fillStyle = `rgba(${r},${g},${b},.8)`; ctx.beginPath(); ctx.arc(n.x * w, n.y * h, 2, 0, Math.PI * 2); ctx.fill(); });
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.t += .03; if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const x = (p.a.x + (p.c.x - p.a.x) * p.t) * w, y = (p.a.y + (p.c.y - p.a.y) * p.t) * h;
        ctx.fillStyle = `rgba(${r},${g},${b},1)`; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      }
    };
    draw();
  }

  /* ---------------- Start ---------------- */
  function start() {
    scramble($(".scramble"));
  }

  function init() {
    renderStats(); renderPillars(); renderOrbit(); renderModList(); renderEngines(); renderLifecycle();
    renderArchitecture(); renderSecurity(); renderAgent(); renderAI(); showPersona = renderPersonas() || showPersona;
    renderDev(); renderReleases(); renderDesign(); renderFaq();
    if (!handleHash()) selectModule(0, { silent: true });
    addEventListener("hashchange", handleHash);
    splitHeadings(); initReveal(); initNav(); initPointerFx(); initPalette(); globe();
    boot();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
