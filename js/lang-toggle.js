(function () {
  var STORAGE_KEY = "portfolio-lang";
  var root = document.documentElement;

  var COPY = {
    en: {
      toggleAria: "Ganti ke Bahasa Indonesia",
      navAria: "Main navigation",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      navLinks: {
        ".E0kJGG_introduction": "Introduction",
        "#github-contributions": "GitHub",
        ".E0kJGG_experience": "Experience",
        ".E0kJGG_work": "Selected Work",
        ".E0kJGG_cta": "Contact"
      },
      role: "Backend & DevOps Engineer",
      bio1Before: "Based in Jakarta, I build multi node ",
      bio1After: " clusters for containerized workloads, role based full stack web applications, and automated UI and E2E testing pipelines.",
      bio2: "Along the way, I've completed certifications in AWS DevOps Engineer Professional, Microsoft AZ 400, and SAP Fiori.",
      bio3Lead: "Open to new roles. ",
      bio3Find: "Find me on Instagram at",
      bio3Note: "say hi!",
      bio3DmBubble: "Click to send a DM",
      bio3Or: " or email me at ",
      bio3MailBubble: "Click to send",
      expHeading: "Experience",
      workHeading: "Selected Work",
      lockAria: "Case study not public",
      exp: {
        "exp-trigger-ipti": {
          role: "Technical Lead",
          date: "Aug 2026 - Present",
          bullets: [
            "Architected Windows jump host (RDP/SSH) isolation and inter-VM routing across Linux subnets.",
            "Deployed a multi-node MicroK8s cluster with Ready nodes across Calico CNI, CoreDNS, and API Server.",
            "Configured non-root cluster permissions and standardized Kubeconfig files for container workloads."
          ]
        },
        "exp-trigger-fuomo": {
          role: "Quality Assurance",
          date: "Aug 2026 - Nov 2026",
          bullets: [
            "Built UI/E2E test automation using Page Object Model, Git hooks, and dependency mapping.",
            "Designed positive, negative, and boundary test cases across web modules.",
            "Validated staging releases with product and engineering teams."
          ]
        },
        "exp-trigger-cakra": {
          role: "Full Stack Web Developer Intern",
          date: "May 2026 - Jul 2026",
          bullets: [
            "Architected and documented an end-to-end LMS across frontend and backend.",
            "Maintained core web infrastructure, shipping 5+ weekly updates and bug fixes.",
            "Integrated Google Analytics, Search Console, Ads reporting, and routine DB backups."
          ]
        },
        "exp-trigger-bsmr": {
          role: "Database Administrator",
          date: "Sep 2024 - Sep 2025",
          bullets: [
            "Maintained data integrity and IT support across BNSP registration, archiving, and reports.",
            "Built monitoring dashboards and data summaries for internal decisions.",
            "Automated manual reporting workflows and pipelines for faster, accurate output."
          ]
        }
      },
      projects: {
        ilmuprogram: {
          title: "Ilmuprogram - Building a web portal",
          desc: "Built the community portal replacing Google Forms with PDP-compliant signup, 8 chapter pages, and QR check-in."
        },
        mirov: {
          title: "Mirov - Building an internal workspace",
          desc: "Built BSMR's internal workspace with color-coded notes, custom CSV/Excel tables, 3 access roles, and activity history."
        },
        injourney: {
          title: "Integration Cache Layer for InJourney Airports",
          descBefore: "API cache layer, write idempotency ledger, and admin studio for SAP and HCIS integrations. Private case study, happy to share ",
          linkText: "over a call."
        },
        "al-azhar": {
          title: "Academic & CBT Portal for Al Azhar Jaya Indonesia",
          descBefore: "Role-based SDIT/SMPIT portals, CBT exam approval, and academic, tahfidz, and SPP tracking. Private case study, happy to share ",
          linkText: "over a call."
        }
      },
      ctaHeading: "LET'S CONNECT.",
      ctaDesc: "Need a web app, automated system, or technical review for your idea? My inbox is always open.",
      ctaPrimary: "Book an intro call",
      ctaSecondary: "Send an email",
      footerUpdatedPrefix: "last updated ",
      footerDate: "12 December 2026",
      footerCredit: "Designed and built by Wildan Rizky Wijaya"
    },
    id: {
      toggleAria: "Switch to English",
      navAria: "Navigasi utama",
      menuOpen: "Buka menu",
      menuClose: "Tutup menu",
      navLinks: {
        ".E0kJGG_introduction": "Pengantar",
        "#github-contributions": "GitHub",
        ".E0kJGG_experience": "Pengalaman",
        ".E0kJGG_work": "Karya Pilihan",
        ".E0kJGG_cta": "Kontak"
      },
      role: "Backend & DevOps Engineer",
      bio1Before: "Berbasis di Jakarta, saya membangun klaster ",
      bio1After: " multi-node untuk workload container, aplikasi web full stack berbasis role, serta pipeline pengujian UI dan E2E otomatis.",
      bio2: "Selain itu, saya juga telah meraih sertifikasi AWS DevOps Engineer Professional, Microsoft AZ 400, dan SAP Fiori.",
      bio3Lead: "Terbuka untuk peran baru. ",
      bio3Find: "Sapa di Instagram",
      bio3Note: "halo!",
      bio3DmBubble: "Klik untuk kirim DM",
      bio3Or: " atau email saya di ",
      bio3MailBubble: "Klik untuk kirim email",
      expHeading: "Pengalaman",
      workHeading: "Karya Pilihan",
      lockAria: "Studi kasus tidak publik",
      exp: {
        "exp-trigger-ipti": {
          role: "Technical Lead",
          date: "Agu 2026 - Sekarang",
          bullets: [
            "Merancang isolasi Windows jump host (RDP/SSH) dan routing antar-VM di seluruh subnet Linux.",
            "Mendeploy klaster MicroK8s multi-node dengan node Ready di seluruh Calico CNI, CoreDNS, dan API Server.",
            "Mengatur izin klaster non-root dan menstandardisasi file Kubeconfig untuk workload container."
          ]
        },
        "exp-trigger-fuomo": {
          role: "Quality Assurance",
          date: "Agu 2026 - Nov 2026",
          bullets: [
            "Membangun otomatisasi pengujian UI/E2E menggunakan Page Object Model, Git hooks, dan pemetaan dependensi.",
            "Merancang skenario uji positif, negatif, dan boundary di berbagai modul web.",
            "Memvalidasi rilis staging bersama tim produk dan engineering."
          ]
        },
        "exp-trigger-cakra": {
          role: "Full Stack Web Developer Intern",
          date: "Mei 2026 - Jul 2026",
          bullets: [
            "Merancang dan mendokumentasikan LMS end-to-end di sisi frontend maupun backend.",
            "Memelihara infrastruktur web inti dengan merilis 5+ pembaruan dan perbaikan bug per minggu.",
            "Mengintegrasikan Google Analytics, Search Console, pelaporan Ads, serta backup database rutin."
          ]
        },
        "exp-trigger-bsmr": {
          role: "Database Administrator",
          date: "Sep 2024 - Sep 2025",
          bullets: [
            "Menjaga integritas data dan dukungan IT untuk pendaftaran, pengarsipan, dan pelaporan BNSP.",
            "Membangun dashboard pemantauan dan ringkasan data untuk pengambilan keputusan internal.",
            "Mengotomatiskan alur pelaporan manual dan pipeline data agar output lebih cepat dan akurat."
          ]
        }
      },
      projects: {
        ilmuprogram: {
          title: "Ilmuprogram - Membangun portal web",
          desc: "Membangun portal komunitas pengganti Google Forms dengan pendaftaran patuh PDP, 8 halaman chapter, dan check-in QR."
        },
        mirov: {
          title: "Mirov - Membangun workspace internal",
          desc: "Membangun workspace internal BSMR dengan catatan berkode warna, tabel CSV/Excel kustom, 3 role akses, dan riwayat aktivitas."
        },
        injourney: {
          title: "Integration Cache Layer untuk InJourney Airports",
          descBefore: "Lapisan cache API, ledger idempotency penulisan, dan admin studio untuk integrasi SAP dan HCIS. Studi kasus privat, siap dibagikan ",
          linkText: "lewat panggilan."
        },
        "al-azhar": {
          title: "Portal Akademik & CBT untuk Al Azhar Jaya Indonesia",
          descBefore: "Portal SDIT/SMPIT berbasis role, persetujuan ujian CBT, serta pelacakan akademik, tahfidz, dan SPP. Studi kasus privat, siap dibagikan ",
          linkText: "lewat panggilan."
        }
      },
      ctaHeading: "MARI TERHUBUNG.",
      ctaDesc: "Butuh aplikasi web, sistem otomatis, atau review teknis untuk ide Anda? Kotak masuk saya selalu terbuka.",
      ctaPrimary: "Jadwalkan panggilan",
      ctaSecondary: "Kirim email",
      footerUpdatedPrefix: "terakhir diperbarui ",
      footerDate: "12 Desember 2026",
      footerCredit: "Dirancang dan dibangun oleh Wildan Rizky Wijaya"
    }
  };

  function getLang() {
    return root.getAttribute("data-lang") === "id" ? "id" : "en";
  }

  function syncButton(lang) {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    var isId = lang === "id";
    var c = COPY[lang];
    btn.setAttribute("aria-pressed", isId ? "true" : "false");
    btn.setAttribute("aria-label", c.toggleAria);
    btn.setAttribute("title", c.toggleAria);
    btn.setAttribute("data-active-lang", lang);
  }

  function setHeadingWithTrailingSpan(headingEl, spanSelector, text) {
    if (!headingEl) return;
    var span = headingEl.querySelector(spanSelector);
    if (!span) {
      headingEl.textContent = text;
      return;
    }
    headingEl.textContent = "";
    headingEl.appendChild(document.createTextNode(text));
    headingEl.appendChild(span);
  }

  function setButtonIconLabel(btn, text) {
    if (!btn) return;
    var svg = btn.querySelector("svg");
    if (!svg) {
      btn.textContent = text;
      return;
    }
    btn.textContent = "";
    btn.appendChild(svg);
    btn.appendChild(document.createTextNode(text));
  }

  function applyContent(lang, refreshAnimations) {
    var c = COPY[lang];
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    syncButton(lang);

    // Nav & menu button
    var nav = document.getElementById("main-navigation");
    if (nav) {
      nav.setAttribute("aria-label", c.navAria);
      var links = nav.querySelectorAll("a[data-section-sel]");
      links.forEach(function (a) {
        var sel = a.getAttribute("data-section-sel");
        if (sel && c.navLinks[sel]) {
          a.textContent = c.navLinks[sel];
          a.setAttribute("data-label", c.navLinks[sel]);
        }
      });
    }
    var menuBtn = document.querySelector(".E0kJGG_menuButton");
    if (menuBtn) {
      var isOpen = menuBtn.getAttribute("data-open") === "true";
      menuBtn.setAttribute("aria-label", isOpen ? c.menuClose : c.menuOpen);
    }

    // Role & Biography
    var roleEl = document.querySelector(".E0kJGG_profileRole");
    if (roleEl) roleEl.textContent = c.role;

    var bios = document.querySelectorAll(".E0kJGG_biography > p");
    if (bios[0]) {
      var circle = bios[0].querySelector(".rd-circle");
      if (circle) {
        bios[0].textContent = "";
        bios[0].appendChild(document.createTextNode(c.bio1Before));
        bios[0].appendChild(circle);
        bios[0].appendChild(document.createTextNode(c.bio1After));
      }
    }
    if (bios[1]) {
      bios[1].textContent = c.bio2;
    }
    if (bios[2]) {
      var underline = bios[2].querySelector(".rd-underline");
      var links3 = bios[2].querySelectorAll("a.E0kJGG_emailLink");
      var br = bios[2].querySelector("br.bio-mobile-br");
      var igLink = links3[0];
      var mailLink = links3[1];
      if (underline && igLink && mailLink) {
        var uSvg = underline.querySelector("svg");
        underline.textContent = "";
        underline.appendChild(document.createTextNode(c.bio3Find));
        if (uSvg) underline.appendChild(uSvg);

        var noteEl = igLink.querySelector(".rd-note");
        if (noteEl) noteEl.textContent = c.bio3Note;
        var igBubble = igLink.querySelector(".HqwuyW_bubble");
        if (igBubble) igBubble.textContent = c.bio3DmBubble;

        var mailBubble = mailLink.querySelector(".HqwuyW_bubble");
        if (mailBubble) mailBubble.textContent = c.bio3MailBubble;

        bios[2].textContent = "";
        bios[2].appendChild(document.createTextNode(c.bio3Lead));
        bios[2].appendChild(underline);
        bios[2].appendChild(document.createTextNode(" "));
        bios[2].appendChild(igLink);
        bios[2].appendChild(document.createTextNode(","));
        if (br) bios[2].appendChild(br);
        bios[2].appendChild(document.createTextNode(c.bio3Or));
        bios[2].appendChild(mailLink);
        bios[2].appendChild(document.createTextNode("."));
      }
    }

    // Experience section
    setHeadingWithTrailingSpan(document.getElementById("experience-heading"), ".rd-compass", c.expHeading);
    Object.keys(c.exp).forEach(function (triggerId) {
      var trigger = document.getElementById(triggerId);
      var data = c.exp[triggerId];
      if (!trigger || !data) return;
      var roleNode = trigger.querySelector(".E0kJGG_expRole");
      var dateNode = trigger.querySelector(".E0kJGG_expDate");
      if (roleNode) roleNode.textContent = data.role;
      if (dateNode) dateNode.textContent = data.date;
      var item = trigger.closest(".E0kJGG_experienceItem");
      if (item) {
        var bullets = item.querySelectorAll(".E0kJGG_expBullets li");
        bullets.forEach(function (li, idx) {
          if (data.bullets[idx]) li.textContent = data.bullets[idx];
        });
      }
    });

    // Selected Work section
    setHeadingWithTrailingSpan(document.getElementById("selected-work"), ".rd-folder", c.workHeading);
    Object.keys(c.projects).forEach(function (projId) {
      var article = document.getElementById(projId);
      var pdata = c.projects[projId];
      if (!article || !pdata) return;
      var h3 = article.querySelector(".E0kJGG_projectHeading h3");
      var desc = article.querySelector(".E0kJGG_projectDescription");
      var lockBadge = article.querySelector(".E0kJGG_lockBadge");
      if (lockBadge) lockBadge.setAttribute("aria-label", c.lockAria);
      if (h3) h3.textContent = pdata.title;
      if (desc) {
        if (pdata.linkText) {
          var mailAnchor = desc.querySelector("a.E0kJGG_emailLink");
          desc.textContent = "";
          desc.appendChild(document.createTextNode(pdata.descBefore));
          if (mailAnchor) {
            mailAnchor.textContent = pdata.linkText;
            desc.appendChild(mailAnchor);
          }
        } else {
          desc.textContent = pdata.desc;
        }
      }
    });

    // CTA section
    setHeadingWithTrailingSpan(document.getElementById("cta-heading"), ".rd-wave", c.ctaHeading);
    var ctaDesc = document.querySelector(".E0kJGG_ctaDescription");
    if (ctaDesc) ctaDesc.textContent = c.ctaDesc;
    setButtonIconLabel(document.querySelector(".E0kJGG_ctaPrimary"), c.ctaPrimary);
    setButtonIconLabel(document.querySelector(".E0kJGG_ctaSecondary"), c.ctaSecondary);

    // Footer
    var lastUpdated = document.querySelector(".E0kJGG_lastUpdated");
    if (lastUpdated) {
      var timeEl = lastUpdated.querySelector("time");
      if (timeEl) {
        timeEl.textContent = c.footerDate;
        lastUpdated.textContent = "";
        lastUpdated.appendChild(document.createTextNode(c.footerUpdatedPrefix));
        lastUpdated.appendChild(timeEl);
      }
    }
    var creditEl = document.querySelector(".E0kJGG_footerCredit");
    if (creditEl) creditEl.textContent = c.footerCredit;

    if (refreshAnimations) {
      if (typeof window.__srBlurRefresh === "function") window.__srBlurRefresh();
      if (typeof window.__srRandRefresh === "function") window.__srRandRefresh();
    }
  }

  var initialLang = getLang();
  syncButton(initialLang);
  if (initialLang === "id") {
    applyContent("id", false);
  }

  var navEl = document.getElementById("main-navigation");
  if (navEl && typeof MutationObserver !== "undefined") {
    new MutationObserver(function () {
      syncButton(getLang());
    }).observe(navEl, { childList: true, subtree: true });
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    var btn = target && target.closest ? target.closest("#lang-toggle") : null;
    if (!btn) return;
    var next = getLang() === "id" ? "en" : "id";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (err) {}
    applyContent(next, true);
  });
})();
