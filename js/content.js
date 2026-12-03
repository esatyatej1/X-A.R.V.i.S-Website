/* Hand-written narrative content for the X-A.R.V.I.S website.
   The feature catalogue itself is generated into catalog.js; this file adds
   the story around it: module taglines, engines, personas, FAQ, releases. */

window.XARVIS = {
  version: "26.0.0",
  build: "287",
  released: "3 Dec 2026",

  stats: [
    { value: 11, label: "Product modules", hint: "Top-level areas in the app menu" },
    { value: 155, label: "Features", hint: "Screens a user can open, each permission-gated" },
    { value: 120, suffix: "+", label: "API routers", hint: "FastAPI routers registered in main.py" },
    { value: 75, suffix: "+", label: "Backend services", hint: "Engines, schedulers and integrations" },
    { value: 264, label: "Releases shipped", hint: "From v1.1 (Dec 2025) to v26 (Dec 2026)" },
    { value: 37, label: "Role templates", hint: "Enterprise RBAC catalogue with SoD rules" }
  ],

  pillars: [
    { icon: "bolt", title: "Real-time by default", text: "WebSocket streams drive the radar, endpoint tracking, smoke tests and dashboards, targeting under 200 ms end to end." },
    { icon: "psychology", title: "AI in every workflow", text: "Root cause analysis, report writing, playbooks, IOC extraction, meeting notes and an analyst co-pilot, behind one governed AI layer." },
    { icon: "verified_user", title: "Zero-trust inside", text: "Every endpoint checks the caller and a named permission before it runs. 37 role templates and segregation-of-duties rules keep access tight." },
    { icon: "hub", title: "One pane, whole SOC", text: "Monitoring, incidents, threat intel, VAPT, compliance, reporting, people and delivery live in the same app with shared data." },
    { icon: "devices", title: "Endpoint agent included", text: "A hardened Windows agent streams inventory, logs and activity, runs hunts and forensics, patches, and can isolate a host on command." },
    { icon: "palette", title: "Built to be used all day", text: "Dark and light modes, 15 colour themes, 11 fonts, 0.85x to 1.3x scaling, and a performance mode for low-spec laptops." }
  ],

  /* Keyed by module title in catalog.js */
  modules: {
    "Home": {
      tag: "Command Center",
      color: "#22d3ee",
      lede: "Where every user lands. Live posture, KPIs and role-specific dashboards, from the board room to the L1 analyst queue.",
      highlights: ["Global Command Center with CISO / CEO / COO views", "Dashboards per role: SOC Manager, L3, L2, L1", "Executive Summary and Performance Insights"]
    },
    "Security Operations": {
      tag: "SOC",
      color: "#38bdf8",
      lede: "The daily engine of the SOC: monitor, raise and work incidents, investigate, and run the service desk with SLAs, escalations and on-call.",
      highlights: ["SIEM, EDR, network and global threat map monitoring", "Incident queue, approvals, metrics and templates", "Threat hunting, log investigation, sandbox, IDS, PCAP", "Service desk, SLA, problem, defect and escalation matrix"]
    },
    "Threat & Exposure Management": {
      tag: "Threat & Exposure",
      color: "#f472b6",
      lede: "Know who is coming and where you are exposed. Threat intelligence, research workflows, attack surface discovery, vulnerability management and adversary testing.",
      highlights: ["Breach intel, advisories, threat profiles, feed health", "X-RADAR external attack surface and discovery targets", "XVAPT assessments, findings lifecycle, AI patch remediation", "SAST, DAST and ATT&CK attack simulation"]
    },
    "Governance, Risk & Compliance": {
      tag: "GRC",
      color: "#a78bfa",
      lede: "Prove control. Framework libraries, mapping and validation, continuous compliance, audits with an evidence locker, risk register and policy lifecycle.",
      highlights: ["NIST 800-53, NIST CSF 2.0, CIS v8, ISO 27001, SOC 2, PCI DSS 4.0, HIPAA", "Control mapping, validation and crosswalks", "Evidence locker, audit engagements, IAM access review", "Risk register, cyber resilience, policy library"]
    },
    "Reports & Knowledge": {
      tag: "Reports",
      color: "#fbbf24",
      lede: "Turn activity into answers. Scheduled PDF and Word reports with charts, an analytics workbench, and a versioned SOP and knowledge-transfer library.",
      highlights: ["Report Center with schedules, templates and branding", "Analytics workbench with drill-down and export", "SOP library with four-eyes approval", "Knowledge-transfer video vault with transcription"]
    },
    "AI Studio": {
      tag: "AI",
      color: "#34d399",
      lede: "The X-A.R.V.I.S AI workspace, agents, automation playbooks and a content studio that writes emails, documents, diagrams, RFPs and meeting summaries.",
      highlights: ["X-A.R.V.I.S AI workspace with file attachments", "AI agents and workflow automation", "AI playbooks for repeatable response", "Document, diagram, email, RFP and meeting assistants"]
    },
    "Assets & Infrastructure": {
      tag: "Assets",
      color: "#60a5fa",
      lede: "Every machine the platform knows about: live agent inventory, forensics, desk activity analytics, managed devices, servers and tamper protection.",
      highlights: ["Agent inventory and My Device", "Endpoint forensics with SHA-256 evidence", "Desk activity analytics with focus and after-hours insights", "Managed devices, servers, tamper protection"]
    },
    "Integrations": {
      tag: "Integrations",
      color: "#2dd4bf",
      lede: "Plug in the rest of the stack. A connector catalogue with validation and bulk import, plus a developer portal with docs, API auth, lab setup and code generation.",
      highlights: ["Connector catalogue, install, validate, bulk import", "SIEM and EDR connectors (Splunk, Sentinel, Wazuh, CrowdStrike, Defender, SentinelOne)", "Developer docs and API authentication", "Lab environment setup and code generator"]
    },
    "Workforce & Delivery": {
      tag: "Workforce",
      color: "#fb923c",
      lede: "Run the team behind the SOC: directory, leave, rosters, handovers, projects, tasks, utilisation, capacity, finance, Microsoft 365, chat and certification.",
      highlights: ["Shift roster and handover with open-incident snapshot", "Project portfolio, task board, utilisation, capacity", "Financial overview, project health and costing", "Cyber Range and certifications"]
    },
    "Platform Engineering": {
      tag: "Platform",
      color: "#818cf8",
      lede: "Keep the platform itself honest: API management and test lab, integrity checks, smoke, functional and performance tests, and the release pipeline.",
      highlights: ["Live smoke tests streamed over WebSocket", "Functional and performance test suites", "API Test Lab and integrity verification", "Releases, build pipeline and changelog"]
    },
    "Administration": {
      tag: "Admin",
      color: "#94a3b8",
      lede: "Identity, access and the controls around the platform: users, roles, SSO, settings, AI governance, billing and a full audit trail.",
      highlights: ["Users, roles and permissions, single sign-on", "AI model management, usage and credits", "Subscription, invoices and AI credit purchase", "Audit trail and system logs"]
    }
  },

  engines: [
    { code: "X-RADAR", icon: "radar", name: "Attack Surface Radar", text: "Discovers what you expose to the internet (certificates, DNS, open ports, TLS) and cloud assets in AWS, Azure and GCP, then maps attack paths across them.", tags: ["ASM", "Attack paths", "Cloud discovery"] },
    { code: "X-INTEL", icon: "travel_explore", name: "Threat Intelligence Engine", text: "Fuses live threat feeds, local sightings and breach indicators into scored indicators and actor profiles. Scores are explainable and decay over time. Exports STIX 2.1 and CSV.", tags: ["IOCs", "Actors", "STIX 2.1"] },
    { code: "X-WAR", icon: "swords", name: "Adversary Emulation", text: "Maps 44 MITRE ATT&CK techniques across 6 scenarios against your real controls, detections and telemetry, shows the gaps and turns each gap into a hunt. No live payloads.", tags: ["MITRE ATT&CK", "Coverage", "Gap hunts"] },
    { code: "X-VAPT", icon: "bug_report", name: "Vulnerability Assessment", text: "Runs assessments, tracks every finding through a verified lifecycle, compares runs, retests fixes and sends defects straight to the tracker.", tags: ["Findings", "Retest", "Lifecycle"] },
    { code: "X-HUNT", icon: "manage_search", name: "Threat Hunting", text: "Sends hunt queries to connected endpoints and the central event store, then keeps the results as evidence for the incident.", tags: ["Hunts", "Endpoints", "Evidence"] },
    { code: "X-RCA", icon: "psychology", name: "AI Root Cause Analysis", text: "Reads the incident, timeline and logs and drafts a structured root cause, contributing factors and corrective actions for review.", tags: ["AI", "Incidents", "CAPA"] },
    { code: "X-RESILIENCE", icon: "health_and_safety", name: "Cyber Resilience", text: "Scores recovery readiness and suggests hardening steps, with a rule-based fallback when AI is unavailable.", tags: ["Readiness", "Hardening"] },
    { code: "X-DOC", icon: "description", name: "Documentation Assistant", text: "Answers questions from SOPs, policies and knowledge-transfer material, and cites the exact source for every claim.", tags: ["Search", "Citations", "SOPs"] },
    { code: "X-DIAGRAM", icon: "account_tree", name: "Diagram Generator", text: "Turns a plain-language description into architecture, flow and network diagrams you can export.", tags: ["Diagrams", "Export"] },
    { code: "X-OFFICE", icon: "work", name: "Document Studio", text: "Generates PowerPoint, Word and Excel deliverables from a prompt, using brand templates.", tags: ["PPTX", "DOCX", "XLSX"] },
    { code: "X-E2", icon: "insights", name: "Analytics Core", text: "Powers the analytics workbench: datasets, widgets, drill-down and exports used by reports and dashboards.", tags: ["Datasets", "Widgets"] },
    { code: "AI STUDIO", icon: "auto_awesome", name: "AI Workspace", text: "Chat, agents, playbooks and the content studio on top of a provider layer that load-balances keys and tracks every credit spent.", tags: ["Agents", "Playbooks", "Governance"] }
  ],

  lifecycle: [
    { icon: "sensors", title: "Ingest", text: "Endpoint agents stream Windows events, inventory and activity. Syslog, NetFlow and connectors to Splunk, Sentinel, Wazuh, CrowdStrike, Defender and SentinelOne feed the central event store.", modules: ["SIEM Overview", "Agent Inventory", "Connector Catalog"] },
    { icon: "notifications_active", title: "Detect", text: "Correlation rules, IDS alerts and threat intelligence matches are mapped to MITRE ATT&CK and raised as incidents automatically.", modules: ["Intrusion Detection", "Intel Engines", "Global Threat Map"] },
    { icon: "rule", title: "Triage", text: "The incident queue applies business-hours SLA clocks, approvals and auto-escalation. P1s page the on-call engineer from the shift roster.", modules: ["Incident Queue", "SLA Management", "Escalation Matrix"] },
    { icon: "biotech", title: "Investigate", text: "Hunt across endpoints, search logs, detonate files in the sandbox, analyse packets and collect forensic evidence with SHA-256 hashes.", modules: ["Threat Hunting", "Log Investigation", "Malware Sandbox", "Endpoint Forensics"] },
    { icon: "shield", title: "Respond", text: "Isolate a host, kill a process, push a patch with rollback, or run an AI playbook. Every action is permission-gated and audited.", modules: ["AI Playbooks", "AI Patch Remediation", "Approvals"] },
    { icon: "summarize", title: "Learn & report", text: "AI root cause analysis, scheduled reports, SOP updates and compliance evidence close the loop so the next incident is shorter.", modules: ["AI Root Cause Analysis", "Report Center", "SOP Library", "Evidence Locker"] }
  ],

  security: [
    { icon: "key", title: "JWT authentication", text: "OAuth2 bearer tokens with 24-hour expiry, kept in the OS secure store on the client, never in plain preferences." },
    { icon: "pin", title: "Multi-factor (TOTP)", text: "Authenticator-app MFA, plus a pattern login option and single sign-on through SAML." },
    { icon: "admin_panel_settings", title: "Per-endpoint RBAC", text: "Every route depends on the current user and a named permission. The client hides what the server would refuse." },
    { icon: "groups", title: "37 role templates", text: "From L1 analyst to CISO, with a 46-title designation ladder, role recommendations and access reviews." },
    { icon: "balance", title: "Segregation of duties", text: "SoD rules flag toxic permission combinations, and approvals like SOP publishing need four eyes." },
    { icon: "lock_person", title: "Tamper protection", text: "Per-device uninstall passwords (hash only on the server), a watchdog, a hardened Windows service and a lockout after repeated failures." },
    { icon: "speed", title: "Rate limiting", text: "SlowAPI protects authentication and expensive endpoints from abuse." },
    { icon: "history", title: "Full audit trail", text: "User actions, agent commands and system events are written to audit and system logs you can search." },
    { icon: "policy", title: "Self-testing", text: "Bandit SAST, secret scanning, smoke and functional suites and a security-scan workflow run against the platform itself." }
  ],

  agent: {
    lede: "A lightweight Python agent, built into a Windows executable and kept alive by a Windows service, connects each machine to the platform over a WebSocket.",
    abilities: [
      { icon: "inventory_2", title: "Inventory", text: "Full and delta hardware and software inventory, posture and patch level." },
      { icon: "receipt_long", title: "Log forwarding", text: "Batches Windows event logs into the central SecOps event store." },
      { icon: "search", title: "Hunts", text: "Runs hunt queries locally and returns matches as evidence." },
      { icon: "fingerprint", title: "Forensics", text: "Collects autoruns, DNS cache, files and more, hashed with SHA-256." },
      { icon: "block", title: "Containment", text: "Isolate or release a host and kill a process on command." },
      { icon: "system_update_alt", title: "Patching", text: "Installs patches with progress, health probes and rollback." },
      { icon: "monitoring", title: "Desk activity", text: "App usage and focus time, queued offline and uploaded idempotently." },
      { icon: "update", title: "Self-update", text: "Receives remote update pushes and reports install results." }
    ],
    feed: [
      ["agent_init", "WS-FIN-014 connected, agent v1.6"],
      ["heartbeat", "cpu 12% mem 48% disk 61%"],
      ["agent_inventory_delta", "+2 apps, -1 service"],
      ["log_batch", "250 Windows events forwarded"],
      ["patch_inventory", "3 updates pending (1 critical)"],
      ["hunt_result", "hunt #482: 0 matches"],
      ["command_result", "isolate_host: ok"],
      ["patch_progress", "KB-cumulative 64%"],
      ["patch_result", "installed, health probe passed"],
      ["update_progress", "agent update verified"],
      ["heartbeat", "cpu 9% mem 47% disk 61%"]
    ]
  },

  ai: {
    providers: [
      { name: "Cerebras", text: "Primary provider. Fast inference with multi-key load balancing and rate limiting." },
      { name: "Google AI (Gemma)", text: "Low-latency Gemma models with retry, key hedging and model fallback." },
      { name: "Ollama (local)", text: "Run models on your own hardware when data must not leave the network." }
    ],
    uses: ["Analyst co-pilot chat with file attachments", "AI root cause analysis", "Playbooks and workflow automation", "IOC extraction from reports", "Patch remediation advice", "Report, email, document and diagram writing", "RFP drafting and content intelligence", "Meeting capture, transcription and summaries", "Voice assistant with speech-to-text and neural TTS", "Cited answers over SOPs and policies"],
    governance: ["Model management per feature", "Usage and credit tracking per user", "Budgets and credit packages", "Every AI call logged"]
  },

  stack: [
    { layer: "Desktop client", items: ["Flutter 3 (Dart)", "Provider", "Isar", "Dio", "web_socket_channel", "fl_chart", "flutter_animate", "window_manager", "tray_manager", "flutter_secure_storage", "Google Fonts"] },
    { layer: "API & engines", items: ["Python 3.9+", "FastAPI", "Uvicorn / Gunicorn", "Pydantic", "PyJWT", "PyOTP", "SlowAPI", "httpx", "asyncpg", "ReportLab", "python-docx", "python-pptx", "matplotlib"] },
    { layer: "Data", items: ["PostgreSQL 14+", "JSONB + GIN indexes", "asyncpg pool", "psycopg2 pool", "Redis cache", "Isar (client)"] },
    { layer: "AI", items: ["Cerebras", "Google Gemma", "Ollama", "faster-whisper", "Edge neural TTS"] },
    { layer: "Endpoint", items: ["Python agent (PyInstaller)", ".NET Windows Service", "Inno Setup installer", "Watchdog task"] },
    { layer: "Security & QA", items: ["Bandit", "Gitleaks", "Trivy", "OSV", "OWASP ZAP", "Cuckoo Sandbox", "Scapy", "Locust", "pytest"] },
    { layer: "Integrations", items: ["Microsoft Graph / M365", "Teams", "Splunk", "Microsoft Sentinel", "Wazuh", "CrowdStrike", "Defender", "SentinelOne", "Sophos XDR", "Okta", "Entra ID", "AWS / Azure / GCP", "MISP / TAXII", "Apprise", "Firecrawl"] },
    { layer: "Delivery", items: ["GitHub Actions", "Secure remote access", "Delta auto-updates", "Daily secure backup"] }
  ],

  personas: [
    {
      id: "everyone", icon: "person", title: "Every user",
      summary: "You use X-A.R.V.I.S for your own work: your device, your time, your team and the AI assistant.",
      steps: ["Sign in with your username, password and authenticator code.", "Open Settings to pick dark or light mode, a colour theme, font and text size.", "Check My Device and My Desk Activity to see what the platform knows about your machine and time.", "Apply for leave, check your shift roster and read the shift handover.", "Ask the X-A.R.V.I.S AI Workspace anything, or attach a document for it to read."],
      modules: ["My Device", "My Desk Activity", "Leave & Attendance", "Shift Roster", "X-A.R.V.I.S™ AI Workspace", "Team Chat", "Certifications"]
    },
    {
      id: "leaders", icon: "workspace_premium", title: "Executives",
      summary: "CISO, CEO and COO views built from live data, never invented: risk, SLA, patching, compliance, delivery and cost.",
      steps: ["Open the Global Command Center and switch to your CISO, CEO or COO view.", "Change the range between 7, 30 and 90 days.", "Read the Executive Summary for a board-ready narrative.", "Check Compliance Posture and the Risk Register for audit readiness.", "Schedule a weekly report from Report Center to land in your inbox."],
      modules: ["Global Command Center", "CISO Dashboard", "CEO Dashboard", "COO Dashboard", "Executive Summary", "Compliance Posture", "Report Center"]
    },
    {
      id: "analysts", icon: "shield_person", title: "SOC analysts",
      summary: "L1 to L3. Work the queue, investigate, respond and hand over cleanly at the end of the shift.",
      steps: ["Start on your L1, L2 or L3 dashboard to see only your workload.", "Pick up incidents from the Incident Queue and watch the SLA clock.", "Pivot to Log Investigation, Threat Hunting or the Malware Sandbox.", "Contain with host isolation or a playbook, then run AI Root Cause Analysis.", "Write your Shift Handover: open incidents are attached automatically."],
      modules: ["L1 Analyst Dashboard", "Incident Queue", "Threat Hunting", "Log Investigation", "Malware Sandbox", "AI Root Cause Analysis", "Shift Handover"]
    },
    {
      id: "engineers", icon: "terminal", title: "Security engineers",
      summary: "Find and fix exposure before attackers do: attack surface, vulnerabilities, code and adversary coverage.",
      steps: ["Review the external attack surface in X-RADAR and add discovery targets.", "Launch an XVAPT assessment and triage findings.", "Scan code with SAST and running apps with DAST.", "Run an attack simulation to see ATT&CK coverage gaps.", "Use AI Patch Remediation and send defects to the tracker."],
      modules: ["X-RADAR Attack Surface", "Launch Assessment", "Findings", "Static Code Analysis (SAST)", "Dynamic App Testing (DAST)", "Attack Simulation", "AI Patch Remediation"]
    },
    {
      id: "grc", icon: "gavel", title: "GRC & auditors",
      summary: "Frameworks, controls, evidence and policies in one place, validated continuously instead of once a year.",
      steps: ["Open the GRC Dashboard for framework scores.", "Browse Frameworks & Standards and the control libraries.", "Map and validate controls, then watch Continuous Compliance Monitoring.", "Collect proof in the Evidence Locker and run IAM Access Reviews.", "Publish policies and track attestations in the Policy Library."],
      modules: ["GRC Dashboard", "Frameworks & Standards", "Control Validation", "Continuous Compliance Monitoring", "Evidence Locker", "IAM Access Review", "Policy Library"]
    },
    {
      id: "admins", icon: "manage_accounts", title: "Administrators",
      summary: "Own identity, access, devices, AI spend and the health of the platform.",
      steps: ["Create users and assign a role template that fits their designation.", "Review Roles & Permissions for segregation-of-duties conflicts.", "Configure single sign-on and platform settings.", "Set device tamper protection and watch Managed Devices.", "Manage AI models, usage and credits; check the Audit Trail."],
      modules: ["Users", "Roles & Permissions", "Single Sign-On", "Platform Settings", "Tamper Protection", "AI Model Management", "Audit Trail"]
    },
    {
      id: "testers", icon: "fact_check", title: "Testers & QA",
      summary: "Verify the platform before every release, from a single screen inside the app.",
      steps: ["Open QA Overview for the current quality status.", "Run Smoke Tests and watch results stream in live.", "Run Functional and Performance Tests for deeper checks.", "Use the API Test Lab to call any endpoint with your own token.", "Run Integrity Verification and log defects in the Defect Tracker."],
      modules: ["QA Overview", "Smoke Tests", "Functional Tests", "Performance Tests", "API Test Lab", "Integrity Verification", "Defect Tracker"]
    },
    {
      id: "developers", icon: "code", title: "Developers",
      summary: "Extend the platform safely. Read the Developers section below for setup, the code map and the house rules.",
      steps: ["Run the backend in WSL2 and the Flutter app on Windows.", "Read the conventions: theme-coupled UI, async database access, a permission on every route.", "Add a router in backend/routers and register it in main.py.", "Add a screen and register it in navigation_config.dart.", "Run the smoke and functional tests before you open a pull request."],
      modules: ["Developer Docs", "API Authentication", "Lab Environment Setup", "Code Generator", "API Management", "Build Pipeline", "Changelog"]
    }
  ],

  devTabs: [
    {
      id: "run", title: "Run locally",
      intro: "X-A.R.V.I.S runs as three tiers: the Flutter desktop app on Windows, the FastAPI backend in WSL2 (Ubuntu), and PostgreSQL in WSL2.",
      blocks: [
        { label: "1. Prerequisites", lang: "text", code: "Windows 10/11 with WSL2 (Ubuntu)\nFlutter SDK 3.x with Windows desktop enabled\nPython 3.9+ and PostgreSQL 14+ inside WSL\nRedis (optional, for caching)" },
        { label: "2. Backend (WSL)", lang: "bash", code: "cd <repo>/backend\npython3 -m venv venv && source venv/bin/activate\npip install -r requirements.txt\n# create backend/.env with DB credentials, JWT secret and AI keys\nuvicorn main:app --host 127.0.0.1 --port <port> --reload" },
        { label: "3. Database (WSL)", lang: "bash", code: "sudo service postgresql start\npsql -U postgres -d <database> -f ../database/<latest_structure>.sql\n# most module tables are also created on startup by ensure_*_schema()" },
        { label: "4. Desktop app (Windows)", lang: "powershell", code: "cd <repo>\\frontend\nflutter pub get\nflutter run -d windows" },
        { label: "Shortcut", lang: "powershell", code: "START_ALL.bat   # starts the WSL backend and the Flutter app together" }
      ]
    },
    {
      id: "map", title: "Project map",
      intro: "Where things live in the repository.",
      tree: [
        ["frontend/", "Flutter desktop app"],
        ["  lib/main.dart", "App entry, providers, window and tray setup"],
        ["  lib/utils/navigation_config.dart", "The whole menu: modules, sections, screens, permissions"],
        ["  lib/providers/", "SettingsProvider, AuthProvider, NavigationProvider, UpdateProvider"],
        ["  lib/secops/ · lib/screens/te/ · lib/screens/grc/", "Module screens"],
        ["  lib/widgets/", "Shared UI: nav shell, glass cards, charts"],
        ["backend/", "FastAPI service"],
        ["  main.py", "App entry: registers routers, starts schedulers and schema checks"],
        ["  routers/", "120+ feature routers (incidents, xvapt, grc, report_center ...)"],
        ["  services/", "75+ engines and integrations (secops_engine, te_engine, grc_service ...)"],
        ["  tests/", "pytest suites"],
        ["agent/", "Endpoint agent (Python, built to an .exe)"],
        ["service/", ".NET Windows Service that keeps the agent running"],
        ["database/", "PostgreSQL schema and backup scripts"],
        ["Website/", "This website"],
        [".github/workflows/", "Release build, security scan, daily secure backup"]
      ]
    },
    {
      id: "rules", title: "House rules",
      intro: "Every change follows these rules. They are enforced in review.",
      rules: [
        ["Never hardcode colours", "Use Theme.of(context).colorScheme or SettingsProvider.themeColor so all 15 themes and both modes work."],
        ["Use the theme's text styles", "Theme.of(context).textTheme with the user's chosen font and scale."],
        ["No placeholders in the UI", "Ship complete screens with real data, or say clearly that data is unavailable. No 'TODO' or 'coming soon'."],
        ["Every route is protected", "Add Depends(get_current_user) or require_permission(\"...\") before any logic runs."],
        ["Async database access", "Async endpoints use asyncpg (get_db_context). Never call psycopg2 or requests inside an async def."],
        ["Respect motion and performance", "Loop decorative animations with loopIfMotion, poll with periodicWhenVisible, blur with AdaptiveBackdropFilter."],
        ["Register navigation", "New screens go in navigation_config.dart with a permission and a description."],
        ["Don't fight the OS", "The app uses window_manager and tray_manager. Don't bypass their lifecycle."],
        ["Jobs that notify ship guarded", "Anything that emails, pages or posts must ignore records created before go-live."]
      ]
    },
    {
      id: "add", title: "Add a feature",
      intro: "The shortest safe path from idea to a screen in the menu.",
      blocks: [
        { label: "1. Backend router", lang: "python", code: "# backend/routers/my_feature.py\nfrom fastapi import APIRouter, Depends\nfrom routers.users import require_permission\nfrom database import get_db_context\n\nrouter = APIRouter(prefix=\"/api/my-feature\", tags=[\"My Feature\"])\n\n@router.get(\"/summary\")\nasync def summary(user=Depends(require_permission(\"my_feature_view\"))):\n    async with get_db_context() as db:\n        rows = await db.fetch(\"SELECT status, count(*) FROM my_table GROUP BY 1\")\n    return {\"items\": [dict(r) for r in rows]}" },
        { label: "2. Register it", lang: "python", code: "# backend/main.py\nfrom routers import my_feature\napp.include_router(my_feature.router)" },
        { label: "3. Add it to the menu", lang: "dart", code: "// frontend/lib/utils/navigation_config.dart\nNavigationItem(\n  title: 'My Feature',\n  icon: Icons.insights_outlined,\n  screen: const MyFeatureScreen(),\n  permission: 'my_feature_view',\n  type: NavItemType.item,\n  subtitle: \"Reporting\",\n  description: \"One sentence that explains what this screen is for.\",\n)," },
        { label: "4. Refresh this website", lang: "bash", code: "python Website/tools/build_catalog.py   # the module explorer updates itself" }
      ]
    },
    {
      id: "test", title: "Testing",
      intro: "Quality gates that run before a release ships.",
      rules: [
        ["Smoke suite", "Platform-wide checks across every module, streamed live to the QA screen over WebSocket."],
        ["Functional tests", "End-to-end checks of key workflows through the real API."],
        ["Performance tests", "Load scenarios with Locust against hot endpoints."],
        ["pytest", "Unit suites under backend/tests (RBAC catalogue, desk analytics, reports, router auth ...)."],
        ["Static analysis", "Bandit SAST and secret scanning on the platform's own code."],
        ["CI workflows", "Release build, security scan and backup workflows in GitHub Actions."],
        ["Safe testing", "Write paths that email or page real people are tested offline or with stubs, never against the shared live database."]
      ]
    }
  ],

  releases: [
    { v: "1", date: "Dec 2025", count: 1, note: "First tracked build: device details from installed machines, restart tracking." },
    { v: "4", date: "Dec 2025", count: 29, note: "Changelog and What's New, Isar local cache, glassmorphism." },
    { v: "5–7", date: "Dec 2025", count: 11, note: "Delta updates, version hygiene, unified Cerebras AI, connector automation." },
    { v: "8", date: "Dec 2025 – Feb 2026", count: 117, note: "Security connectors workflow, API testing with AI, key load balancing." },
    { v: "9–11", date: "Feb 2026", count: 9, note: "Request logging, Meeting Bot, desk data scheduler, new themes." },
    { v: "12", date: "Feb – Mar 2026", count: 20, note: "Async state tracking, unified AI token accounting." },
    { v: "13–16", date: "Mar 2026", count: 8, note: "In-app platform help, multi-assign projects, SAST endpoints." },
    { v: "18", date: "Mar 2026", count: 9, note: "World clock and command-center time zones." },
    { v: "19", date: "Jun 2026", count: 21, note: "24 AI-powered modules flagged, chat file attachments." },
    { v: "20", date: "Aug 2026", count: 4, note: "Redesigned notification center." },
    { v: "21", date: "Nov 2026", count: 8, note: "New entry experience: mesh backdrop, 3D grid, HUD login." },
    { v: "22–25", date: "Dec 2026", count: 26, note: "Hardened agent, endpoint forensics, beta test plans, live smoke suite." },
    { v: "26", date: "3 Dec 2026", count: 1, note: "27 SecOps modules, role dashboards, designation ladder, workforce suite." }
  ],

  latest: [
    "27 Security Operations modules launched (SO-01 to SO-27)",
    "Global Threat Map click-through into Log Investigation, pre-filtered by IP",
    "Agent v1.5: host isolation, process kill, Windows event forwarding",
    "Approval SLA, auto-escalation, P1 paging and reminders with time-based safety guards",
    "Create Defect straight from SAST, DAST and XVAPT findings",
    "46-title security designation ladder (L1 to CISO) with server-side validation",
    "CISO, CEO and COO dashboards with role-based access",
    "Tiered dashboards for L1, L2, L3 and SOC Manager",
    "Employee Directory billing exports; approved leave reduces available hours",
    "Shift Handover workflow with an open-incident snapshot"
  ],

  themes: [
    ["cyan", "#00BCD4", "#22d3ee"], ["blue", "#2196F3", "#60a5fa"], ["purple", "#9C27B0", "#c084fc"],
    ["green", "#4CAF50", "#4ade80"], ["orange", "#FF9800", "#fb923c"], ["pink", "#E91E63", "#f472b6"],
    ["amber", "#FFC107", "#fbbf24"], ["indigo", "#3F51B5", "#818cf8"], ["red", "#F44336", "#f87171"],
    ["teal", "#009688", "#2dd4bf"], ["lime", "#CDDC39", "#d9f99d"], ["light_blue", "#03A9F4", "#38bdf8"],
    ["deep_purple", "#673AB7", "#a78bfa"], ["deep_orange", "#FF5722", "#fb7c54"], ["blue_grey", "#607D8B", "#94a3b8"]
  ],

  fonts: ["Inter", "Roboto", "Lato", "Poppins", "Montserrat", "Outfit", "Urbanist", "Manrope", "DM Sans", "Public Sans", "Sen", "Sakana"],

  faq: [
    ["What is X-A.R.V.I.S?", "Xtended AI for Risk, Vigilance, Infra & Security. It is a desktop platform that puts security operations, threat and exposure management, compliance, reporting, AI and team operations into one application with shared data and one access model."],
    ["Who is it for?", "Security operations centres and the people around them: analysts, engineers, GRC teams, managers, executives, administrators and everyone whose device or time the platform supports."],
    ["Is it a web app?", "No. The client is a Windows desktop app built with Flutter. It talks to a FastAPI backend over REST and WebSockets. The backend and PostgreSQL run in WSL2 or on a Linux server."],
    ["Why can't I see a module?", "Every screen needs a permission. Your role decides what appears in the menu, and the server refuses anything your role does not allow. Ask an administrator to review your role."],
    ["Does the AI see my data?", "AI calls go through one provider layer that logs usage and credits. Administrators choose the provider per feature, including a local Ollama option that keeps data on your own hardware."],
    ["What does the endpoint agent collect?", "Hardware and software inventory, patch state, Windows event logs, and desk activity such as which app is in focus. Window titles are used only to score productivity and are never returned by the API. Admins can pause collection per machine."],
    ["How are updates delivered?", "The app checks for new versions and downloads a package with resume support, verifies it, asks for elevation and then installs. Admins can push updates to devices remotely."],
    ["Where do I report a bug?", "Use the Defect Tracker in Service Management, or the Beta Test Plans in QA. Include the module, steps and the version shown in Settings."],
    ["How do I keep this website up to date?", "Run python Website/tools/build_catalog.py after changing the app's menu. The module explorer is generated from the app's own navigation config."]
  ],

  glossary: [
    ["SOC", "Security Operations Centre: the team that monitors, detects and responds to threats."],
    ["SIEM", "Security Information and Event Management: central log collection and correlation."],
    ["EDR / XDR", "Endpoint (or extended) detection and response tools on machines."],
    ["IOC", "Indicator of compromise, such as a malicious IP, domain or file hash."],
    ["ASM", "Attack Surface Management: discovering what you expose to the internet."],
    ["VAPT", "Vulnerability Assessment and Penetration Testing."],
    ["SAST / DAST", "Static (source code) and dynamic (running app) security testing."],
    ["MITRE ATT&CK", "A public catalogue of attacker tactics and techniques."],
    ["RCA", "Root Cause Analysis: why an incident happened and how to stop it recurring."],
    ["GRC", "Governance, Risk and Compliance."],
    ["RBAC", "Role-Based Access Control: permissions granted through roles."],
    ["SoD", "Segregation of Duties: no single person holds conflicting powers."],
    ["SLA", "Service Level Agreement: the time allowed to respond or resolve."],
    ["KEV / EPSS", "CISA's Known Exploited Vulnerabilities list and the Exploit Prediction Scoring System."],
    ["STIX / TAXII", "Standard formats and transport for sharing threat intelligence."]
  ]
};
