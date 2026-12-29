/* ==========================================================
   Shayantan Mitra — Data Analyst Portfolio
   To add a new project, append an object to PROJECTS below.
   No HTML or CSS edits are required.
   ========================================================== */

const PROJECTS = [
  {
    title: "MSP Gap Tracker",
    date: "Dec 2026",
    image: "assets/msp.png",
    imageAlt: "MSP Gap Tracker Power BI overview dashboard showing below-MSP records by crop, shortfall, year, and month",
    problem:
      "The government sets a Minimum Support Price (MSP) for crops, but farmers often sell in mandis at lower prices. Analysts need to know which crops, states, months, and mandis are affected most and where attention should go first.",
    solution:
      "Cleaned 5 years of raw Agmarknet mandi prices (2021–2025, 1,942,867 FAQ-grade records) in MySQL using views and window functions, compared every price with seasonal MSP, and built a 3-page Power BI dashboard with a what-if price-lift parameter.",
    finding:
      "33.5% of records sold below MSP (Maize 47.9%, Paddy 45.0%); a simulated 5% price lift cuts below-MSP records to 24.4%.",
    tools: ["MySQL 8", "Power BI", "DAX", "What-If Parameter"],
    github: "https://github.com/Dairanji/msp-gap-tracker"
  },
  {
    title: "Receivables Ageing MIS Dashboard",
    date: "Dec 2026",
    image: "assets/receivables.png",
    imageAlt: "Receivables Ageing MIS Excel dashboard displaying KPI cards, ageing buckets, top customers, and payment delay charts",
    problem:
      "A raw 50,000-row invoice export could not answer how much money is outstanding or overdue, who holds the largest balances, or who pays late — and contained 1,161 duplicate rows, 6 non-invoice documents, mixed date formats, and 4,197 spellings across 1,098 customers.",
    solution:
      "Cleaned 48,833 valid USD invoice rows in Power Query, added ageing and payment-delay columns in an Excel table, and built six SUMIFS/COUNTIFS/AVERAGEIFS KPI cards and five PivotCharts on one dashboard sheet (as of 22 May 2020).",
    finding:
      "$270.5M of $280.9M open receivables (96.3%) is past due; one customer (KRAFT, CCU013) drives 26.6% of all late payment days.",
    tools: ["Excel", "Power Query", "PivotTables", "PivotCharts"],
    github: "https://github.com/Dairanji/Receivables-Ageing-MIS-Excel-Dashboard"
  },
  {
    title: "Sales Performance MIS",
    date: "Dec 2026",
    image: "assets/sales.jpg",
    imageAlt: "Sales Performance MIS Power BI one-page dashboard showing KPIs, monthly sales with flagged Oct-Dec 2017 period, category chart, and on-time delivery",
    problem:
      "Sales figures sat in a flat order-line file. Managers needed one page to check month-over-month sales, profit, margin, and on-time delivery, spot categories or shipping modes needing attention, and flag source-data problems clearly.",
    solution:
      "Cleaned 178,396 order lines (63,629 orders, Jan 2015 – Dec 2017) in Power Query and built a single-page Power BI report with a date table, DAX previous-month comparison windows, 7 KPIs, and 4 slicers.",
    finding:
      "42.7% of order lines arrived on time (First Class 0%); flagged a source-data structural break from Oct 2017 directly on the chart.",
    tools: ["Power BI", "DAX", "Power Query", "Data Modelling"],
    github: "https://github.com/Dairanji/powerbi-sales-performance-mis"
  },
  {
    title: "Call Center Dialer Operations & MIS Dashboard",
    date: "Dec 2026",
    image: "assets/callcenter.png",
    imageAlt: "Call Center Dialer Operations and MIS Excel dashboard showing offered, handled, and abandoned calls, connect rate, abandon rate, and AHT",
    problem:
      "Call records sit as thousands of raw rows, making it hard for a manager to quickly see how many calls came in, how many were answered or dropped, and where volume is concentrated.",
    solution:
      "Cleaned 10,000 practice call records (Jan 2021 – Dec 2026) in Power Query and built a single-sheet Excel dashboard with 14 PivotTables, 6 KPI cards, 6 PivotCharts, and 5 slicers.",
    finding:
      "2,805,813 offered calls tracked: 94.68% connect rate, 5.32% abandon rate (flagged above 5%), and 9.00-minute average handle time.",
    tools: ["Excel", "Power Query", "PivotTables", "PivotCharts"],
    github: "https://github.com/Dairanji/Call-Center-MIS-Excel-Dashboard"
  }
];

/* ==========================================================
   Freelance Websites Built
   To add a new website, append an object to FREELANCE_SITES below.
   These are kept separate from PROJECTS and do not change its count.
   ========================================================== */

const FREELANCE_SITES = [
  {
    name: "Loknath Security",
    image: "assets/web1.png",
    imageAlt: "Loknath Security website homepage screenshot",
    description:
      "Design and development of a manpower consultancy website with a career portal and an admin side.",
    tech: ["Node.js", "Vue.js", "MongoDB", "Web Hosting"],
    url: "https://www.loknathsecurity.com/"
  },
  {
    name: "Omollie's",
    image: "assets/web2.png",
    imageAlt: "Omollie's cafe website homepage screenshot",
    description: "Design and development of a cafe website.",
    tech: ["HTML5", "CSS", "Web Hosting"],
    url: "https://www.omollies.in/"
  }
];

/* ---------- Render Projects ---------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("project-count");

  if (countEl) {
    countEl.textContent = String(PROJECTS.length);
  }
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  PROJECTS.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    // Screenshot button (opens lightbox)
    const shotBtn = document.createElement("button");
    shotBtn.type = "button";
    shotBtn.className = "project-shot-btn";
    shotBtn.setAttribute("aria-label", `Open larger view of ${project.title} screenshot`);

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt || `${project.title} dashboard screenshot`;
    img.loading = "lazy";
    img.decoding = "async";

    const hint = document.createElement("span");
    hint.className = "shot-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Expand";

    shotBtn.append(img, hint);
    shotBtn.addEventListener("click", () => {
      openLightbox(project.image, img.alt, project.title, shotBtn);
    });

    // Body
    const body = document.createElement("div");
    body.className = "project-body";

    const head = document.createElement("div");
    head.className = "project-head";

    const title = document.createElement("h3");
    title.textContent = project.title;
    head.appendChild(title);

    if (project.date) {
      const date = document.createElement("span");
      date.className = "project-date";
      date.textContent = project.date;
      head.appendChild(date);
    }

    // Tools
    const toolsList = document.createElement("ul");
    toolsList.className = "tool-list";
    toolsList.setAttribute("aria-label", "Tools used");
    (project.tools || []).forEach((tool) => {
      const li = document.createElement("li");
      li.textContent = tool;
      toolsList.appendChild(li);
    });

    // Problem
    const problemP = document.createElement("p");
    problemP.className = "project-detail";
    const problemLabel = document.createElement("strong");
    problemLabel.textContent = "Problem: ";
    problemP.append(problemLabel, document.createTextNode(project.problem));

    // Solution
    const solutionP = document.createElement("p");
    solutionP.className = "project-detail";
    const solutionLabel = document.createElement("strong");
    solutionLabel.textContent = "Solution: ";
    solutionP.append(solutionLabel, document.createTextNode(project.solution));

    body.append(head, toolsList, problemP, solutionP);

    // Optional key finding
    if (project.finding) {
      const findingP = document.createElement("p");
      findingP.className = "project-finding";
      findingP.textContent = project.finding;
      body.appendChild(findingP);
    }

    // GitHub link
    if (project.github) {
      const footer = document.createElement("div");
      footer.className = "project-footer";

      const link = document.createElement("a");
      link.className = "repo-link";
      link.href = project.github;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View on GitHub \u2197";

      footer.appendChild(link);
      body.appendChild(footer);
    }

    card.append(shotBtn, body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

/* ---------- Render Freelance Websites ---------- */
function renderFreelanceSites() {
  const grid = document.getElementById("freelance-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  FREELANCE_SITES.forEach((site) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    // Screenshot button (reuses existing lightbox)
    const shotBtn = document.createElement("button");
    shotBtn.type = "button";
    shotBtn.className = "project-shot-btn";
    shotBtn.setAttribute("aria-label", `Open larger view of ${site.name} screenshot`);

    const img = document.createElement("img");
    img.src = site.image;
    img.alt = site.imageAlt || `${site.name} website screenshot`;
    img.loading = "lazy";
    img.decoding = "async";

    const hint = document.createElement("span");
    hint.className = "shot-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Expand";

    shotBtn.append(img, hint);
    shotBtn.addEventListener("click", () => {
      openLightbox(site.image, img.alt, site.name, shotBtn);
    });

    // Body
    const body = document.createElement("div");
    body.className = "project-body";

    const head = document.createElement("div");
    head.className = "project-head";

    const title = document.createElement("h3");
    title.textContent = site.name;
    head.appendChild(title);

    const techList = document.createElement("ul");
    techList.className = "tool-list";
    techList.setAttribute("aria-label", "Technologies used");
    (site.tech || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      techList.appendChild(li);
    });

    const descP = document.createElement("p");
    descP.className = "project-detail";
    descP.textContent = site.description;

    body.append(head, techList, descP);

    if (site.url) {
      const footer = document.createElement("div");
      footer.className = "project-footer";

      const link = document.createElement("a");
      link.className = "visit-btn";
      link.href = site.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Visit Site \u2197";

      footer.appendChild(link);
      body.appendChild(footer);
    }

    card.append(shotBtn, body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
let lastFocusedEl = null;

function openLightbox(src, alt, caption, triggerEl) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lastFocusedEl = triggerEl || document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = caption;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = lightbox.querySelector(".lightbox-close");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

function initLightbox() {
  if (!lightbox) return;
  lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox-src");
      const caption = trigger.getAttribute("data-lightbox-caption") || "";
      const img = trigger.querySelector("img");
      openLightbox(src, img ? img.alt : caption, caption, trigger);
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    setMenu(!isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) setMenu(false);
  });
}

/* ---------- Active Section Highlight ---------- */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Gentle Scroll Reveal ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Copy Email Button ---------- */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied!";
      } catch {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        btn.textContent = "Copied!";
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    });
  });
}

/* ---------- Back to Top (Navbar Brand & Footer Link) ---------- */
function initBackToTop() {
  const triggers = document.querySelectorAll(".brand, .back-to-top");
  if (!triggers.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");

  triggers.forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      if (nav && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
      document.querySelectorAll(".site-nav a.active").forEach((a) => a.classList.remove("active"));
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });
}

/* ---------- Footer Year ---------- */
function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ---------- Init ---------- */
renderProjects();
renderFreelanceSites();
initLightbox();
initMobileNav();
initActiveNav();
initBackToTop();
initScrollReveal();
initCopyButtons();
setYear();
