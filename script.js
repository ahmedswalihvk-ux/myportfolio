/* =========================================================
   Ahmed Swalih — Portfolio interactions
   Vanilla JS, no dependencies.
   ========================================================= */

"use strict";

/* ---------- Project data (sample content) ---------- */
const PROJECTS = [
  {
    id: "novadesk",
    title: "NovaDesk",
    cat: "ai",
    catLabel: "AI App",
    year: "2025",
    img: "assets/novadesk.jpg",
    blurb: "An AI support copilot that reads a company's docs and answers customer tickets with citations, so agents stop digging for answers.",
    metrics: [["−62%", "first-response time"], ["1.2M", "tickets handled"]],
    tags: ["Next.js", "Python", "FastAPI", "OpenAI", "pgvector"],
    role: "Solo developer",
    timeline: "6 weeks",
    challenge: "The support team answered the same 200 questions every week. Answers lived in PDFs, old tickets and help docs, and new agents took months to get fast.",
    approach: "I built a retrieval pipeline that chunks docs and past tickets into pgvector. A FastAPI service ranks the best passages, then an LLM writes a reply with links to the source. An eval set of 300 real tickets blocks any change that drops accuracy. Agents review, edit and send from a clean Next.js inbox.",
    results: [["−62%", "first-response time"], ["87%", "drafts sent with small edits"], ["3 wks", "to full team rollout"]]
  },
  {
    id: "pulseboard",
    title: "Pulseboard",
    cat: "web",
    catLabel: "Web App",
    year: "2025",
    img: "assets/pulseboard.jpg",
    blurb: "A real-time analytics dashboard for product teams. Live events, funnels and retention, without a slow query in sight.",
    metrics: [["10M", "events per day"], ["140 ms", "p95 dashboard load"]],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Stripe"],
    role: "Lead full stack developer",
    timeline: "8 weeks",
    challenge: "The old dashboard timed out on large accounts, and the bill for a third-party analytics tool was eating the margin.",
    approach: "Events land in a small ingest service and roll up every minute into Postgres. The UI streams updates over WebSockets, and Redis caches hot queries. Billing runs on Stripe with usage-based plans. I kept every query under 50 ms with good indexes and pre-aggregated tables.",
    results: [["10M", "events processed per day"], ["140 ms", "p95 dashboard load"], ["−41%", "infrastructure cost"]]
  },
  {
    id: "lumen",
    title: "Lumen Studio",
    cat: "ai",
    catLabel: "AI App",
    year: "2024",
    img: "assets/lumen.jpg",
    blurb: "A content workspace where marketing teams draft, edit and score posts with several AI models from one clean editor.",
    metrics: [["8,000", "users in 90 days"], ["4.1×", "faster first drafts"]],
    tags: ["React", "Node.js", "LangGraph", "Claude", "Vercel AI SDK"],
    role: "Full stack developer",
    timeline: "10 weeks",
    challenge: "Writers jumped between five AI tools and lost track of prompts, versions and brand voice.",
    approach: "I built a streaming editor with model switching, saved brand voices and a review flow. LangGraph runs multi-step writing jobs in the background, and a credit system keeps AI cost under control. Every generation is logged so teams can compare quality.",
    results: [["8,000", "users in 90 days"], ["4.1×", "faster first drafts"], ["38%", "trial-to-paid conversion"]]
  },
  {
    id: "swiftcart",
    title: "SwiftCart",
    cat: "web",
    catLabel: "Web App",
    year: "2024",
    img: "assets/swiftcart.jpg",
    blurb: "A headless storefront for a growing home-goods brand. Instant search, one-page checkout and an admin the team actually likes.",
    metrics: [["+28%", "checkout conversion"], ["0.9 s", "storefront load on 4G"]],
    tags: ["Next.js", "Shopify API", "Tailwind CSS", "Stripe"],
    role: "Full stack developer",
    timeline: "5 weeks",
    challenge: "The old theme was slow on phones and checkout had four steps. Most shoppers left before they paid.",
    approach: "I rebuilt the storefront in Next.js with server components, edge caching and image optimization. Search is instant, checkout fits on one page, and the admin pulls orders and stock into one view. I set up A/B tests to prove each change.",
    results: [["+28%", "checkout conversion"], ["0.9 s", "storefront load on 4G"], ["−35%", "cart abandonment"]]
  },
  {
    id: "atlas",
    title: "Atlas CRM",
    cat: "ai",
    catLabel: "AI App",
    year: "2023",
    img: "assets/atlas.jpg",
    blurb: "A lightweight CRM for small sales teams. It records call notes, remembers every detail and drafts the follow-up email for you.",
    metrics: [["3 hrs", "saved per rep each week"], ["2×", "faster follow-ups"]],
    tags: ["Next.js", "OpenAI", "Drizzle ORM", "PostgreSQL"],
    role: "Solo developer",
    timeline: "7 weeks",
    challenge: "Reps hated updating the CRM. Notes stayed in notebooks, and follow-ups went out late or never.",
    approach: "Atlas reads call notes, extracts next steps and writes a ready-to-send follow-up in the rep's tone. A simple pipeline view and reminders keep deals moving. Guardrails stop the AI from inventing prices or promises.",
    results: [["3 hrs", "saved per rep each week"], ["2×", "faster follow-ups"], ["94%", "weekly active reps"]]
  },
  {
    id: "shipnote",
    title: "ShipNote",
    cat: "web",
    catLabel: "Web App",
    year: "2023",
    img: "assets/shipnote.jpg",
    blurb: "A small tool that turns merged pull requests into clear, ready-to-post release notes. Connect GitHub, pick a version, publish.",
    metrics: [["30 s", "to draft a release"], ["400+", "developers onboarded"]],
    tags: ["Node.js", "GitHub API", "Claude", "Vercel Cron"],
    role: "Solo developer",
    timeline: "3 weeks",
    challenge: "Release notes were written by hand from a list of commits. They were late, inconsistent and nobody read them.",
    approach: "ShipNote groups merged pull requests by type, rewrites them in plain language and keeps a changelog page up to date. A cron job checks for new releases, and one click posts to Slack, Discord or the public changelog.",
    results: [["30 s", "to draft a release"], ["−90%", "time spent on notes"], ["400+", "developers onboarded"]]
  }
];

/* ---------- Small helpers ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Render project cards ---------- */
const workGrid = document.getElementById("workGrid");

function renderProjects() {
  if (!workGrid) return;
  workGrid.innerHTML = PROJECTS.map((p, i) => `
    <article class="project reveal" data-cat="${p.cat}" data-id="${p.id}" style="--d:${(i % 2) * 90}ms">
      <div class="project-media" data-cat="${p.cat}">
        <img src="${p.img}" alt="${p.title} project preview" loading="lazy" />
        <span class="project-cat">${p.catLabel}</span>
      </div>
      <div class="project-body">
        <div class="project-top">
          <h3>${p.title}</h3>
          <span class="project-year">${p.year}</span>
        </div>
        <p class="project-blurb">${p.blurb}</p>
        <ul class="project-metrics">
          ${p.metrics.map((m) => `<li class="metric"><strong>${m[0]}</strong><span>${m[1]}</span></li>`).join("")}
        </ul>
        <ul class="project-tags">
          ${p.tags.map((t) => `<li>${t}</li>`).join("")}
        </ul>
        <button class="project-link" type="button" data-open="${p.id}">View case study <span class="arr" aria-hidden="true">↗</span></button>
      </div>
    </article>
  `).join("");

  // Hide broken images so the gradient fallback shows through.
  workGrid.querySelectorAll(".project-media img").forEach((img) => {
    img.addEventListener("error", () => img.classList.add("is-missing"), { once: true });
  });
}

renderProjects();

/* ---------- Stagger delays for reveal groups ---------- */
document.querySelectorAll(".services, .stack-grid, .process-grid, .quote-grid").forEach((grid) => {
  Array.from(grid.children).forEach((el, i) => {
    if (el.classList.contains("reveal")) el.style.setProperty("--d", `${i * 80}ms`);
  });
});

/* ---------- Scroll reveal ---------- */
const revealEls = Array.from(document.querySelectorAll(".reveal"));

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.remove("reveal", "in"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => {
    revealObserver.observe(el);
    // Remove the animation classes after the rise, so hover transforms work again.
    el.addEventListener("animationend", (e) => {
      if (e.animationName === "rise") {
        el.classList.remove("reveal", "in");
        el.style.removeProperty("--d");
      }
    });
  });
}

/* ---------- Typed role line ---------- */
const typedEl = document.getElementById("typed");
const phrases = [
  "Full Stack Developer",
  "AI App Developer",
  "Next.js + Python builder",
  "Problem solver who ships"
];

if (typedEl) {
  if (reduceMotion) {
    typedEl.textContent = phrases[0];
  } else {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const word = phrases[phraseIndex];
      typedEl.textContent = word.slice(0, charIndex);
      let delay = deleting ? 38 : 70;

      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;
      } else {
        charIndex += deleting ? -1 : 1;
      }
      window.setTimeout(type, delay);
    };
    window.setTimeout(type, 500);
  }
}

/* ---------- Animated stat counters ---------- */
const counters = Array.from(document.querySelectorAll(".stat-num"));

function animateCount(el) {
  const target = parseFloat(el.dataset.count || "0");
  const decimals = target % 1 !== 0 ? 1 : 0;
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toFixed(decimals);
    }
  };
  requestAnimationFrame(tick);
}

if (reduceMotion) {
  counters.forEach((el) => { el.textContent = el.dataset.count || "0"; });
} else if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => counterObserver.observe(el));
} else {
  counters.forEach(animateCount);
}

/* ---------- Nav: scrolled state, mobile menu ---------- */
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));

function closeMenu() {
  if (!nav) return;
  nav.classList.remove("menu-open");
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
}

function updateNav() {
  if (!nav) return;
  nav.classList.toggle("scrolled", window.scrollY > 24);
  if (window.scrollY < 300) navLinks.forEach((a) => a.classList.remove("active"));
}

updateNav();
window.addEventListener("scroll", updateNav, { passive: true });

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("menu-open") && !nav.contains(e.target)) closeMenu();
  });
}

/* ---------- Active nav link on scroll ---------- */
const sections = Array.from(document.querySelectorAll("main section[id]"));

if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Project filters ---------- */
const filterBtns = Array.from(document.querySelectorAll(".filter"));
const projectCards = workGrid ? Array.from(workGrid.querySelectorAll(".project")) : [];

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("is-hidden", !show);
    });
  });
});

/* ---------- Case study modal ---------- */
const modal = document.getElementById("caseModal");

if (modal) {
  const els = {
    cat: modal.querySelector(".modal-cat"),
    title: modal.querySelector(".modal-title"),
    summary: modal.querySelector(".modal-summary"),
    challenge: modal.querySelector(".m-challenge"),
    approach: modal.querySelector(".m-approach"),
    results: modal.querySelector(".modal-results"),
    tags: modal.querySelector(".modal-tags"),
    role: modal.querySelector(".m-role"),
    timeline: modal.querySelector(".m-timeline")
  };

  const openCase = (id) => {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    els.cat.textContent = `${p.catLabel} · ${p.year}`;
    els.title.textContent = p.title;
    els.summary.textContent = p.blurb;
    els.challenge.textContent = p.challenge;
    els.approach.textContent = p.approach;
    els.results.innerHTML = p.results
      .map((r) => `<li><strong>${r[0]}</strong><span>${r[1]}</span></li>`)
      .join("");
    els.tags.innerHTML = p.tags.map((t) => `<li>${t}</li>`).join("");
    els.role.textContent = p.role;
    els.timeline.textContent = p.timeline;
    document.documentElement.classList.add("modal-open");
    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    // Always open the case study at the top.
    const inner = modal.querySelector(".modal-inner");
    if (inner) inner.scrollTop = 0;
    requestAnimationFrame(() => {
      if (inner) inner.scrollTop = 0;
    });
  };

  const closeCase = () => {
    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
    document.documentElement.classList.remove("modal-open");
  };

  if (workGrid) {
    workGrid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open]");
      if (trigger) openCase(trigger.dataset.open);
    });
  }
  modal.querySelector(".modal-close").addEventListener("click", closeCase);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCase();
  });
  modal.addEventListener("close", () => {
    document.documentElement.classList.remove("modal-open");
  });
}

/* ---------- Copy email ---------- */
const copyBtn = document.getElementById("copyEmail");

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    const original = copyBtn.innerHTML;
    let ok = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        ok = true;
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        ta.remove();
      }
    } catch (err) {
      ok = false;
    }

    copyBtn.textContent = ok ? "Copied ✓" : email;
    window.setTimeout(() => {
      copyBtn.innerHTML = original;
    }, 2000);
  });
}

/* ---------- Cursor spotlight ---------- */
const spot = document.getElementById("spotlight");

if (spot && !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let tx = window.innerWidth / 2;
  let ty = 220;
  let cx = tx;
  let cy = ty;
  let raf = null;

  const loop = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    spot.style.transform = `translate(${cx - 350}px, ${cy - 350}px)`;
    if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      spot.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(loop);
    },
    { passive: true }
  );
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
