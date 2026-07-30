(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Sticky nav shadow on scroll
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 8) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Fade-up reveal on scroll
  function initFadeObserver() {
    var fadeEls = document.querySelectorAll(".fade-up:not(.is-visible)");
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      fadeEls.forEach(function (el) { observer.observe(el); });
    } else {
      fadeEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }
  window.initFadeObserver = initFadeObserver;
  initFadeObserver();
})();

/* ===========================================================
   Featured Projects — Dynamic Supabase Fetch & Lightbox Gallery
   =========================================================== */
(function () {
  "use strict";

  var lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  var stage = document.getElementById("lightboxStage");
  var imageEl = document.getElementById("lightboxImage");
  var closeBtn = document.getElementById("lightboxClose");
  var prevBtn = document.getElementById("lightboxPrev");
  var nextBtn = document.getElementById("lightboxNext");
  var captionEl = document.getElementById("lightboxCaption");
  var counterEl = document.getElementById("lightboxCounter");
  var projectGrid = document.getElementById("projectGrid");

  // Dynamic gallery items array
  var gallery = [];

  function supportsWebP() {
    var c = document.createElement("canvas");
    if (!(c.getContext && c.getContext("2d"))) return false;
    return c.toDataURL("image/webp").indexOf("data:image/webp") === 0;
  }
  var webpOK = supportsWebP();

  var currentIndex = 0;
  var lastFocused = null;
  var isZoomed = false;

  function srcFor(i) {
    var item = gallery[i];
    if (!item) return "";
    if (item.fullUrl) return item.fullUrl;
    if (item.webp && item.jpg) return webpOK ? item.webp : item.jpg;
    return item.url || item.jpg || item.webp || "";
  }

  function preload(i) {
    if (i < 0 || i >= gallery.length) return;
    var img = new Image();
    var src = srcFor(i);
    if (src) img.src = src;
  }

  function resetZoom() {
    isZoomed = false;
    imageEl.classList.remove("is-zoomed", "is-panning");
    imageEl.style.transform = "";
  }

  function renderImage(i) {
    var item = gallery[i];
    if (!item) return;
    imageEl.classList.remove("is-visible");
    resetZoom();
    window.setTimeout(function () {
      imageEl.src = srcFor(i);
      imageEl.alt = item.alt || item.title || "";
    }, 90);
    captionEl.textContent = item.alt || item.title || "";
    counterEl.textContent = (i + 1) + " / " + gallery.length;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === gallery.length - 1;
    preload(i - 1);
    preload(i + 1);
  }

  imageEl.addEventListener("load", function () {
    window.requestAnimationFrame(function () {
      imageEl.classList.add("is-visible");
    });
  });

  function onKeydown(e) {
    if (e.key === "Escape") { closeLightbox(); }
    else if (e.key === "ArrowRight") { showNext(); }
    else if (e.key === "ArrowLeft") { showPrev(); }
  }

  function openLightbox(index, triggerEl) {
    if (!gallery || gallery.length === 0) return;
    currentIndex = index;
    lastFocused = triggerEl || document.activeElement;
    renderImage(currentIndex);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    document.addEventListener("keydown", onKeydown);
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onKeydown);
    imageEl.classList.remove("is-visible");
    resetZoom();
    window.setTimeout(function () { imageEl.src = ""; }, 300);
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function showNext() {
    if (currentIndex < gallery.length - 1) {
      currentIndex += 1;
      renderImage(currentIndex);
    }
  }
  function showPrev() {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderImage(currentIndex);
    }
  }

  var defaultDescriptions = [
    "A serene executive retreat combining rich vertical timber slats, quiet acoustic baffling, and curated warm minimalism designed for high-focus modern leadership.",
    "Deep espresso wood cabinetry meets rich honed marble slab backsplashes, creating a tactile culinary environment grounded in architectural permanence.",
    "Sculptural geometric dining architecture framing vibrant emerald velvet upholstery, tailored brass detailing, and ambient architectural lighting.",
    "Warm rosewood cabinetry integrated with custom brass partition screens, balancing confidential functional storage with editorial display space.",
    "An expansive master bedroom suite featuring smoked oak paneling, hidden architectural lighting, and seamless transit into a private walk-in wardrobe.",
    "High-luxury wardrobe design featuring a central natural stone island, bronze-framed glass vitrines, and custom perimeter LED illumination."
  ];

  var defaultLocations = [
    "Dhaka, Bangladesh",
    "Gulshan, Dhaka",
    "Banani, Dhaka",
    "Dhanmondi, Dhaka",
    "Baridhara, Dhaka",
    "Gulshan Avenue, Dhaka"
  ];

  var defaultServices = [
    "Commercial Architecture & Interior",
    "Full-Scope Architectural Interior",
    "Interior Styling & Custom Furniture",
    "Space Planning & Custom Millwork",
    "Master Residence Design",
    "Custom Millwork & Lighting"
  ];

  function bindCardClickHandlers() {
    var triggerElements = document.querySelectorAll(".project-trigger[data-index]");
    triggerElements.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var idx = parseInt(el.getAttribute("data-index"), 10);
        openLightbox(idx, el);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          var idx = parseInt(el.getAttribute("data-index"), 10);
          openLightbox(idx, el);
        }
      });
    });
  }

  function initStaticGallery() {
    var staticArticles = document.querySelectorAll(".project-editorial-item");
    if (staticArticles.length > 0 && gallery.length === 0) {
      gallery = Array.from(staticArticles).map(function (article) {
        var img = article.querySelector(".media-frame img");
        var titleEl = article.querySelector(".project-editorial-title");
        var src = img ? img.src : "";
        var title = titleEl ? titleEl.textContent : "";
        var alt = img ? img.alt : title;
        return {
          url: src,
          fullUrl: src,
          alt: alt,
          title: title
        };
      });
    }
  }

  closeBtn.addEventListener("click", closeLightbox);
  nextBtn.addEventListener("click", showNext);
  prevBtn.addEventListener("click", showPrev);

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target === stage) {
      closeLightbox();
    }
  });

  imageEl.addEventListener("click", function (e) {
    e.stopPropagation();
    isZoomed = !isZoomed;
    imageEl.classList.toggle("is-zoomed", isZoomed);
    imageEl.style.transform = isZoomed ? "scale(2)" : "";
  });

  var touchStartX = 0, touchStartY = 0, touchStartTime = 0, isSwiping = false;

  stage.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1 || isZoomed) { isSwiping = false; return; }
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartTime = Date.now();
    isSwiping = true;
  }, { passive: true });

  stage.addEventListener("touchend", function (e) {
    if (!isSwiping) return;
    isSwiping = false;
    var t = e.changedTouches[0];
    var dx = t.clientX - touchStartX;
    var dy = t.clientY - touchStartY;
    var dt = Date.now() - touchStartTime;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 600) {
      if (dx < 0) { showNext(); } else { showPrev(); }
    }
  }, { passive: true });

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function parseProjectRecord(p) {
    var desc = p.description || "";
    var loc = p.location || "";
    var srv = p.service || "";
    var alt = p.alt_text || "";

    if (p.alt_text && p.alt_text.includes(" ||| ")) {
      var parts = p.alt_text.split(" ||| ");
      alt = parts[0];
      try {
        var meta = JSON.parse(parts[1]);
        if (meta) {
          if (!desc && meta.description) desc = meta.description;
          if (!loc && meta.location) loc = meta.location;
          if (!srv && meta.service) srv = meta.service;
        }
      } catch (e) {}
    }

    return {
      id: p.id,
      title: p.title || "",
      tag: p.tag || "Residential Architecture",
      description: desc,
      location: loc,
      service: srv,
      image_url: p.image_url || "",
      full_image_url: p.full_image_url || p.image_url || "",
      alt_text: alt,
      display_order: p.display_order || 1,
      size_lg: !!p.size_lg
    };
  }

  // Fetch projects directly from Supabase
  async function loadPortfolioFromSupabase() {
    if (!projectGrid) return;

    // First bind static HTML gallery if present
    initStaticGallery();
    bindCardClickHandlers();

    if (!window.supabaseIsConfigured || !window.supabaseClient) {
      return;
    }

    try {
      var res = await window.supabaseClient
        .from('portfolio')
        .select('*')
        .order('display_order', { ascending: true });

      if (res.error) {
        throw res.error;
      }

      var rawProjects = res.data;

      if (!rawProjects || rawProjects.length === 0) {
        return;
      }

      var projects = rawProjects.map(parseProjectRecord);

      // Build gallery array for Lightbox
      gallery = projects.map(function (p) {
        return {
          url: p.image_url,
          fullUrl: p.full_image_url || p.image_url,
          alt: p.alt_text || p.title || 'Portfolio Image',
          title: p.title || ''
        };
      });

      // Render Editorial Project Items HTML
      var html = projects.map(function (p, idx) {
        var title = escapeHtml(p.title || ('Project 0' + (idx + 1)));
        var tag = escapeHtml(p.tag || 'Residential Architecture');
        var altText = escapeHtml(p.alt_text || p.title || 'Portfolio Image');
        var imgSrc = escapeHtml(p.image_url);

        var descText = escapeHtml(
          p.description || defaultDescriptions[idx % defaultDescriptions.length]
        );
        var locText = escapeHtml(
          p.location || defaultLocations[idx % defaultLocations.length]
        );
        var srvText = escapeHtml(
          p.service || defaultServices[idx % defaultServices.length]
        );

        return `
          <article class="project-editorial-item fade-up is-visible" data-index="${idx}">
            <div class="project-editorial-media project-trigger" data-index="${idx}" role="button" tabindex="0" aria-label="View ${title} in lightbox">
              <div class="media-frame">
                <picture>
                  <img src="${imgSrc}" loading="lazy" width="1000" height="750" alt="${altText}">
                </picture>
                <div class="media-hover-overlay">
                  <span class="media-expand-icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </span>
                </div>
              </div>
            </div>
            <div class="project-editorial-content">
              <span class="project-editorial-tag">${tag}</span>
              <h3 class="project-editorial-title">${title}</h3>
              <p class="project-editorial-desc">${descText}</p>
              <div class="project-editorial-meta">
                <div class="meta-item">
                  <span class="meta-label">Location</span>
                  <span class="meta-value">${locText}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Service</span>
                  <span class="meta-value">${srvText}</span>
                </div>
              </div>
              <button type="button" class="btn-editorial-view project-trigger" data-index="${idx}" aria-label="View project details for ${title}">
                <span>View Project</span>
                <svg class="btn-editorial-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
          </article>
        `;
      }).join('');

      projectGrid.innerHTML = html;
      bindCardClickHandlers();
      if (window.initFadeObserver) window.initFadeObserver();

    } catch (err) {
      console.error("Error fetching portfolio from Supabase:", err);
      // Keep static HTML fallback working seamlessly if error occurs
      initStaticGallery();
      bindCardClickHandlers();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadPortfolioFromSupabase();
  });
})();
