// Data
const skills = [
  { emoji:"⚙️", title:"Languages & Frameworks", color:"#6aa3ff",
    summary:"Core stack I use daily to architect enterprise back-ends and APIs.",
    items:[["C#",92],[".NET Core / .NET 8",90],["ASP.NET MVC",90],["Web APIs (REST)",88],["Microservices",78],["LINQ & Entity Framework",85]] },
  { emoji:"🎨", title:"Frontend & UI", color:"#b07bff",
    summary:"Building responsive, data-heavy interfaces that don't slow down.",
    items:[["JavaScript / jQuery",88],["HTML5 & CSS3",90],["Bootstrap & Materialize",88],["DevExpress / ag-Grid / DataTables",85],["Figma & UI/UX Design",75],["Responsive Layouts",88]] },
  { emoji:"🗄️", title:"Database & Server", color:"#5fe0d6",
    summary:"Schema design, indexing, and query tuning for high-volume systems.",
    items:[["SQL Server (Design & Optimization)",92],["Stored Procedures & Indexing",90],["RESTful API Design",88],["Swagger / Postman",88],["Crystal Reports",82],["Data Modeling & Normalization",88]] },
  { emoji:"🚀", title:"Tools, DevOps & AI", color:"#6aa3ff",
    summary:"Automation, integration and AI-assisted delivery in my daily flow.",
    items:[["Git & TFS",88],["Azure DevOps (CI/CD)",80],["Hangfire (Job Automation)",88],["SAP Integration",82],["Claude Code & ChatGPT",90],["AI-Driven Development",88]] },
];

const projects = [
  { title:"Business Intelligence & Reporting", emoji:"📊",
    desc:"End-to-end BI platform converting raw transactional data into executive-ready KPIs, drill-down dashboards, and scheduled distribution — built for stakeholders who decide in seconds, not days.",
    tags:["ASP.NET MVC","SQL Server","DevExpress","ag-Grid","Crystal Reports","RBAC","Hangfire"],
    metric:"+40% faster decisions",
    gradient:"linear-gradient(135deg,#6aa3ff,#b07bff)",
    role:"Lead Developer", year:"2024", duration:"8 months", team:"4 engineers",
    problem:"Leadership lacked a single source of truth — operational data was scattered across SAP, internal apps, and Excel exports, making weekly reviews a 2-day exercise.",
    solution:"Designed a normalized analytical schema in SQL Server with indexed views and pre-aggregated fact tables. Built role-aware dashboards with drill-down from KPI → region → branch → SKU, plus a Crystal Reports export pipeline with Hangfire-scheduled email distribution.",
    features:[
      "Normalized star-schema warehouse with indexed views for sub-second KPI queries",
      "Drill-down dashboards across sales, inventory, finance with DevExpress & ag-Grid",
      "Role-based data masking — executives, managers, analysts see scoped views",
      "Hangfire-scheduled Crystal Report exports to PDF/Excel with auto-email distribution",
      "Parameter-driven ad-hoc reporting builder for power users (no code required)",
      "Audit logging of every report export for compliance & traceability",
    ],
    impact:[
      "Cut weekly reporting cycle from 2 days to under 30 minutes",
      "Reduced executive decision time by ~40%",
      "Eliminated 90% of manual Excel consolidation work",
    ],
  },
  { title:"Supply Chain Management System", emoji:"📦",
    desc:"A scalable Supply Chain Management platform unifying procurement, multi-warehouse inventory, vendor coordination and SAP synchronization — engineered for high-volume transactional throughput with full audit traceability.",
    tags:["ASP.NET Core","SQL Server","Hangfire","SAP","REST APIs","Microservices","JWT"],
    metric:"−30% procurement cycle",
    gradient:"linear-gradient(135deg,#b07bff,#5fe0d6)",
    role:"Full-Stack Developer", year:"2023", duration:"12 months", team:"6 engineers",
    problem:"Procurement, inventory and SAP lived in disconnected silos. Stock-outs were frequent, GRN reconciliation was manual, and approvals routinely missed SLAs.",
    solution:"Built a modular ASP.NET Core platform with a multi-warehouse inventory model, two-way SAP sync, a configurable approval workflow engine, and Hangfire-powered automation for nightly reconciliation and SLA notifications.",
    features:[
      "Multi-warehouse inventory with real-time stock reservation, transfers and audit trails",
      "Two-way SAP integration — material masters, POs, GRN, invoice sync via REST",
      "Configurable multi-step approval workflows with delegation, escalation & SLA tracking",
      "Hangfire jobs for nightly reconciliation, low-stock alerts, and reminder emails",
      "Auto-generated PDFs (PO, GRN, Invoice) with digital signatures & email dispatch",
      "Optimized SQL queries & stored procedures handling 100K+ daily transactions",
      "Vendor performance scorecards (on-time delivery, quality, pricing)",
      "Granular RBAC across procurement, warehouse, finance and audit personas",
    ],
    impact:[
      "Reduced end-to-end procurement cycle by ~30%",
      "Cut stock-outs by 55% via real-time reservation & alerts",
      "Saved ~20 person-hours/week on SAP reconciliation",
    ],
  },
  { title:"Vendor Portal", emoji:"🛡️",
    desc:"A secure, externally-facing portal for vendors to self-onboard, acknowledge POs, submit ASNs/invoices and track payments — protected by stateless JWT auth with per-vendor scoped claims.",
    tags:["ASP.NET Web API","JWT","REST","SQL Server","jQuery","Swagger"],
    metric:"1K+ concurrent vendors",
    gradient:"linear-gradient(135deg,#5fe0d6,#6aa3ff)",
    role:"Backend & API Lead", year:"2023", duration:"5 months", team:"3 engineers",
    problem:"Vendor coordination was email-driven — POs got lost, invoice statuses were opaque, and onboarding required manual document chasing across teams.",
    solution:"Designed a hardened public-facing API surface with JWT + refresh-token rotation, granular per-vendor scope claims, and a self-service portal that closes the loop from onboarding to payment visibility.",
    features:[
      "Stateless JWT authentication with refresh-token rotation & per-vendor scope claims",
      "Self-service onboarding — KYC, bank details, GST/PAN validation, compliance checks",
      "Live PO acknowledgement, ASN upload, invoice submission with real-time status",
      "Payment tracking dashboard with maturity dates and remittance advice downloads",
      "Document vault with versioning for contracts, certificates and quality reports",
      "Rate-limited APIs documented in Swagger; load-tested for 1K concurrent vendors",
      "Audit log of every vendor action for compliance & dispute resolution",
    ],
    impact:[
      "Eliminated ~80% of vendor-related email back-and-forth",
      "Reduced vendor onboarding time from 7 days to under 24 hours",
      "Sustained 1K+ concurrent vendor sessions in production",
    ],
  },
];

// Render skills
const skillsRoot = document.getElementById("skills-root");
skills.forEach((s, i) => {
  const card = document.createElement("button");
  card.className = "skill-card" + (i===0 ? " open" : "");
  card.innerHTML = `
    <div class="skill-head">
      <div class="skill-meta">
        <div class="skill-ico" style="background:${s.color}">${s.emoji}</div>
        <div>
          <div class="cat">Category</div>
          <h3>${s.title}</h3>
        </div>
      </div>
      <span class="chev">▾</span>
    </div>
    <div class="skill-body"><div>
      <p>${s.summary}</p>
      ${s.items.map(([n,l]) => `
        <div class="bar">
          <div class="top"><span>${n}</span><span class="lvl">${l}%</span></div>
          <div class="track"><div class="fill" data-w="${l}"></div></div>
        </div>`).join("")}
    </div></div>`;
  card.addEventListener("click", () => {
    const wasOpen = card.classList.contains("open");
    document.querySelectorAll(".skill-card").forEach(c => c.classList.remove("open"));
    if (!wasOpen) {
      card.classList.add("open");
      setTimeout(() => card.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%"), 50);
    }
  });
  skillsRoot.appendChild(card);
});
// Initial fill for first open card
setTimeout(() => document.querySelectorAll(".skill-card.open .fill").forEach(f => f.style.width = f.dataset.w + "%"), 100);

// Render projects
const projRoot = document.getElementById("projects-root");
projects.forEach((p, i) => {
  const art = document.createElement("article");
  art.className = "project";
  art.innerHTML = `
    <div class="pglow" style="background:${p.gradient}"></div>
    <div class="project-inner">
      <div class="project-side">
        <div class="project-ico" style="background:${p.gradient}">${p.emoji}</div>
        <div class="project-num text-gradient">0${i+1}</div>
      </div>
      <div style="min-width:0">
        <div class="project-meta">
          <span class="pill">${p.role}</span>
          <span class="pill">${p.year}</span>
          <span class="pill">${p.duration}</span>
          <span class="pill">${p.team}</span>
        </div>
        <h3>${p.title}</h3>
        <p class="pdesc">${p.desc}</p>
        <div class="ps-grid">
          <div class="ps-card"><div class="lbl">The Problem</div><p>${p.problem}</p></div>
          <div class="ps-card"><div class="lbl">My Solution</div><p>${p.solution}</p></div>
        </div>
        <div class="sec-lbl">Key Features</div>
        <ul class="features">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
        <div class="sec-lbl">Measured Impact</div>
        <div class="impact">${p.impact.map(im => `<div class="i">${im}</div>`).join("")}</div>
        <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </div>
      <div class="project-headline">
        <div class="lbl">Headline Impact</div>
        <div class="v text-gradient">${p.metric}</div>
      </div>
    </div>`;
  projRoot.appendChild(art);
});

// Scroll header
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) header.classList.add("scrolled"); else header.classList.remove("scrolled");
});

// Modal
const modal = document.getElementById("modal");
document.getElementById("ask-btn").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("close-modal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });
document.getElementById("ask-form").addEventListener("submit", e => {
  e.preventDefault();
  const q = new FormData(e.currentTarget).get("q");
  window.location.href = `mailto:imarunumartech@gmail.com?subject=Portfolio question&body=${encodeURIComponent(q)}`;
});

// Fade-up on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }});
}, { threshold: 0.1 });
document.querySelectorAll(".fade-up").forEach(el => io.observe(el));
