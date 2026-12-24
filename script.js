(() => {
  const body = document.body;
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const mobileTabbar = document.querySelector(".mobile-tabbar");
  const main = document.querySelector("main");
  const footer = document.querySelector(".site-footer");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     01. Header Scroll State
     ========================================================================== */
  const setHeaderState = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  /* ==========================================================================
     02. Mobile Menu
     ========================================================================== */
  let menuOpen = false;

  const setMenu = (open, returnFocus = true) => {
    menuOpen = open;
    body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.inert = !open;
    mobileTabbar.inert = open;
    if (main) main.inert = open;
    if (footer) footer.inert = open;
    if (open) {
      const firstLink = mobileMenu.querySelector(".menu-nav a");
      if (firstLink) setTimeout(() => firstLink.focus(), prefersReducedMotion ? 0 : 300);
    } else if (returnFocus) { menuToggle.focus({ preventScroll: true }); }
  };

  menuToggle.addEventListener("click", () => setMenu(!menuOpen));
  document.querySelector(".brand").addEventListener("click", () => { if (menuOpen) setMenu(false, false); });
  mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (window.innerWidth > 900 && menuOpen) setMenu(false, false); });

  /* ==========================================================================
     03. Mobile Quick Navigation
     ========================================================================== */
  const mobileTabs = [...document.querySelectorAll(".mobile-tab")];
  const tabSections = mobileTabs
    .map(tab => document.querySelector(tab.getAttribute("href")))
    .filter(Boolean);

  const setActiveTab = (section) => {
    mobileTabs.forEach(tab => {
      const active = tab.getAttribute("href") === `#${section.id}`;
      tab.classList.toggle("is-active", active);
      if (active) tab.setAttribute("aria-current", "location");
      else tab.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && mobileTabs.length) {
    const tabObserver = new IntersectionObserver(entries => {
      const visibleSections = entries.filter(entry => entry.isIntersecting);
      if (!visibleSections.length) return;
      const activeSection = visibleSections.reduce((closest, entry) =>
        Math.abs(entry.boundingClientRect.top) < Math.abs(closest.boundingClientRect.top) ? entry : closest
      );
      setActiveTab(activeSection.target);
    }, { rootMargin: "-18% 0px -65% 0px", threshold: 0 });
    tabSections.forEach(section => tabObserver.observe(section));
  }

  mobileTabs.forEach(tab => tab.addEventListener("click", () => {
    const section = document.querySelector(tab.getAttribute("href"));
    if (section) setActiveTab(section);
    if (menuOpen) setMenu(false, false);
  }));

  /* ==========================================================================
     04. Reveal on Scroll (Batch Staggered)
     ========================================================================== */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      let batchIndex = 0;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.setProperty("--delay", `${Math.min(batchIndex++, 5) * 65}ms`);
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    revealElements.forEach(el => observer.observe(el));
  } else { revealElements.forEach(el => el.classList.add("is-visible")); }

  /* Image Loading */
  document.querySelectorAll(".work-media img, .journal-media img, .about-image img, .hero-bg img, .interlude-bg img").forEach(img => {
    const show = () => img.classList.add("is-loaded");
    img.complete ? show() : img.addEventListener("load", show, { once: true });
  });

  /* ==========================================================================
     04. Gallery Filtering (FLIP Layout + Sliding Pill)
     ========================================================================== */
  const filtersContainer = document.querySelector(".filters");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const workCards = [...document.querySelectorAll(".work-card")];

  const setFilter = (filter) => {
    let activeBtn = null;
    filterButtons.forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
      if (active) activeBtn = btn;
    });
    if (filtersContainer && activeBtn) {
      window.MotionSuite?.syncSlidingPill(filtersContainer, activeBtn);
    }
    const apply = () => {
      workCards.forEach(card => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.hidden = !visible;
      });
    };
    if (window.MotionSuite?.flipFilter) {
      window.MotionSuite.flipFilter(workCards, apply);
    } else {
      apply();
    }
  };

  filterButtons.forEach(btn => btn.addEventListener("click", () => setFilter(btn.dataset.filter)));

  /* ==========================================================================
     05. Lightbox
     ========================================================================== */
  const lightbox = document.querySelector("#lightbox");
  const lightboxImg = document.querySelector("#lightbox-img");
  const lightboxTitle = document.querySelector("#lightbox-title");
  const lightboxMeta = document.querySelector("#lightbox-meta");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.querySelector(".lightbox-prev");
  const lightboxNext = document.querySelector(".lightbox-next");
  const lightboxCounter = document.querySelector("#lightbox-counter");
  const lightboxOverlay = document.querySelector(".lightbox-overlay");
  const lightboxLike = lightbox.querySelector(".like-btn");
  const lightboxComment = lightbox.querySelector(".comment-btn");

  const lightboxContent = lightbox?.querySelector(".lightbox-content");

  let visibleCards = [];
  let currentIndex = 0;
  let lastTrigger = null;

  const getVisibleCards = () => workCards.filter(card => !card.hidden);

  const renderLightbox = (dir = null) => {
    const card = visibleCards[currentIndex];
    if (!card) return;
    const link = card.querySelector(".work-link");
    const src = link?.dataset.full;
    const title = card.querySelector(".work-title")?.textContent || "";
    const cat = card.querySelector(".work-cat")?.textContent || "";
    const loc = card.querySelector(".work-location")?.textContent || "";
    const likeSource = card.querySelector(".like-btn");
    const commentSource = card.querySelector(".comment-btn");

    if (lightboxContent) {
      lightboxContent.classList.remove("is-dir-next", "is-dir-prev");
      if (dir && !prefersReducedMotion) {
        void lightboxContent.offsetWidth;
        lightboxContent.classList.add(dir === "next" ? "is-dir-next" : "is-dir-prev");
      }
    }
    
    lightbox.classList.add("is-loading");
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxMeta.textContent = `${cat} · ${loc}`;
    lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;
    lightboxPrev.hidden = visibleCards.length < 2;
    lightboxNext.hidden = visibleCards.length < 2;
    lightboxLike.dataset.id = card.dataset.id;
    lightboxLike.classList.toggle("is-liked", likeSource?.classList.contains("is-liked") || false);
    lightboxLike.setAttribute("aria-label", likeSource?.getAttribute("aria-label") || "Like photo");
    lightboxLike.querySelector(".like-icon").innerHTML = likeSource?.querySelector(".like-icon")?.innerHTML || "";
    lightboxLike.querySelector(".like-count").textContent = likeSource?.querySelector(".like-count")?.textContent || "0";
    lightboxComment.dataset.id = card.dataset.id;
    lightboxComment.querySelector(".comment-count").textContent = commentSource?.querySelector(".comment-count")?.textContent || "";
    
    const done = () => lightbox.classList.remove("is-loading");
    lightboxImg.onload = done;
    lightboxImg.onerror = done;
    if (lightboxImg.complete) done();
  };

  const openLightbox = (card) => {
    visibleCards = getVisibleCards();
    currentIndex = visibleCards.indexOf(card);
    if (currentIndex === -1) return;
    lastTrigger = card.querySelector(".work-link") || document.activeElement;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    body.classList.add("lightbox-open");
    setTimeout(() => lightboxClose.focus(), prefersReducedMotion ? 0 : 60);
  };

  const closeLightbox = () => {
    if (!lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open", "is-loading");
    lightboxContent?.classList.remove("is-dir-next", "is-dir-prev");
    lightbox.setAttribute("aria-hidden", "true");
    body.classList.remove("lightbox-open");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  };

  const showPrev = () => {
    if (visibleCards.length < 2) return;
    currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
    renderLightbox("prev");
  };
  const showNext = () => {
    if (visibleCards.length < 2) return;
    currentIndex = (currentIndex + 1) % visibleCards.length;
    renderLightbox("next");
  };

  workCards.forEach(card => {
    const link = card.querySelector(".work-link");
    link?.addEventListener("click", e => { e.preventDefault(); openLightbox(card); });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", showPrev);
  lightboxNext.addEventListener("click", showNext);
  lightboxOverlay?.addEventListener("click", closeLightbox);

  /* ==========================================================================
     06. Article Reader Modal
     ========================================================================== */
  const articles = {
    "prepare-portrait": {
      title: "Making room for a portrait to feel like you",
      meta: "Portraits · Feb 2026 · 6 min read",
      image: "assets/images/about.jpg",
      alt: "Photographer adjusting a portrait session in soft natural light",
      body: `
        <p>Most people arrive at a portrait session with a list of things they do not want: not too posed, not too serious, not that angle. I love that list. It tells me where the edges are. But the photographs we remember are rarely made at the edges — they are made in the small, unguarded middle.</p>
        <p>Here is what actually helps.</p>
        <h3>Bring something to do</h3>
        <p>A camera is easier to forget when your hands are busy. Bring a book, a cup of coffee, a guitar, your dog. The session does not have to begin with you looking into a lens. Sometimes it begins with you laughing at how badly the coffee is spilling.</p>
        <h3>Wear what you already love</h3>
        <p>Trends photograph like trends. A favourite jumper photographs like you. Choose textures and tones that feel like your ordinary life, then let the light do the rest.</p>
        <blockquote>Comfort is not the opposite of beauty. Most of the time, it is the doorway.</blockquote>
        <h3>Give yourself ten minutes</h3>
        <p>The first ten minutes are always a little strange. That is normal. We will shoot through it, look at a frame or two together, and settle into a rhythm. By the end, the camera is usually the least interesting thing in the room.</p>
        <p>If you take one thing away: you do not need to perform. You need to arrive, breathe, and let the hour be yours.</p>
      `
    },
    "coastal-fog": {
      title: "Chasing fog on the Oregon coast",
      meta: "Field Notes · Jan 2026 · 4 min read",
      image: "assets/images/salt-wind.jpg",
      alt: "Waves meeting a pale shoreline under soft coastal light",
      body: `
        <p>The forecast said rain. The coast said nothing at all, which is its way of warning you that the good light is hiding somewhere behind the grey.</p>
        <p>I drove north before sunrise with two rolls of film and a thermos that leaked. By the time I parked, the headlands had disappeared. There was only the sound of water and the pale suggestion of a horizon.</p>
        <h3>Shoot the weather, not around it</h3>
        <p>Fog compresses a landscape. It removes the things you thought you came for — the wide view, the postcard composition — and replaces them with layers, texture, and a kind of quiet intimacy. You stop describing a place and start describing a feeling.</p>
        <blockquote>Some mornings the coast gives you nothing but grey. That is usually when it gives you everything.</blockquote>
        <p>I made eleven frames that morning. Nine of them are fog and nothing else. Two have a single figure walking a dog along the tideline, small enough to be a comma in the sentence. Those are the ones I kept.</p>
      `
    },
    "shooting-film": {
      title: "Why I still shoot 35mm in a digital world",
      meta: "Process · Dec 2025 · 5 min read",
      image: "assets/images/forest.jpg",
      alt: "Sunbeams falling through a quiet forest canopy",
      body: `
        <p>I own a very good digital camera. I use it for most commissions, because it is fast, forgiving, and the files are ready before I leave the car park. So why do I still carry a 35mm body on nearly every personal shoot?</p>
        <h3>Because film counts</h3>
        <p>Thirty-six frames is a finite number. When a roll runs out, the thinking stops and the next roll begins. That limit changes the way I move: I wait longer, look harder, and stop making pictures just because the shutter is there.</p>
        <h3>Because the delay is a gift</h3>
        <p>With digital, the picture arrives instantly and the judgement arrives with it. With film, there is a gap — a week, sometimes two — between the moment and the evidence. By the time the scans come back, I have forgotten what I expected. I can see what is actually there.</p>
        <blockquote>Film does not make a photograph better. It makes me slower, and slower is often the point.</blockquote>
      `
    },
    "alpine-light": {
      title: "Waiting out the weather in the high country",
      meta: "Field Notes · Nov 2025 · 4 min read",
      image: "assets/images/alpine.jpg",
      alt: "Distant alpine peaks beneath a changing sky",
      body: `
        <p>The forecast promised a clean western horizon. Instead, clouds gathered on the ridgeline and kept every summit hidden. It would have been easy to pack the camera away before the walk was finished.</p>
        <h3>Stay for the change</h3>
        <p>Mountain weather moves at a different speed than any plan. Sheltered behind a stand of stone pines, I watched the pressure in the sky shift from hour to hour until a narrow band of light appeared beneath the cloud.</p>
        <p>The photograph lasted less than thirty seconds. The wait made it feel earned.</p>
        <blockquote>A weather window is not a promise. It is an invitation to pay attention.</blockquote>
      `
    },
    "after-rain": {
      title: "After the rain, the world feels newly edited",
      meta: "Observations · Oct 2025 · 3 min read",
      image: "assets/images/after-rain.jpg",
      alt: "Street and landscape details after a passing rain shower",
      body: `
        <p>Rain has a way of clearing both the sky and the frame. People disappear indoors, traffic slows, and surfaces begin holding onto the briefest bits of light.</p>
        <h3>Look at the ground</h3>
        <p>The most useful view after a storm is often below eye level. Wet pavements mirror signs, windows, leaves, and passing people. Small reflections can turn an ordinary path into a second composition.</p>
        <p>I walk for the first fifteen minutes with my camera lowered. It changes the rhythm and keeps me from looking only for obvious subjects.</p>
      `
    },
    "working-dark": {
      title: "Learning to make a frame without adding light",
      meta: "Low Light · Sep 2025 · 5 min read",
      image: "assets/images/dark-coast.jpg",
      alt: "Rocky coastline beneath a dark and atmospheric sky",
      body: `
        <p>At blue hour, the landscape is nearly gone. Rather than restore it with light, I try to understand what can still be described by silhouette, distance, and exposure.</p>
        <h3>Protect the shadow</h3>
        <p>The details we rescue in a dark frame are often less interesting than the quiet that remains. I expose for the brightest useful plane, let the foreground fall away, and trust the viewer to fill in the rest.</p>
        <h3>Keep the horizon alive</h3>
        <p>A straight, level horizon gives an image a clear point of contact. Once the sea and sky become close in tone, that small line of definition can carry the whole photograph.</p>
        <blockquote>The darkest part of the frame should not always explain itself.</blockquote>
      `
    }
  };

  const reader = document.querySelector("#reader");
  const readerClose = document.querySelector(".reader-close");
  const readerOverlay = document.querySelector(".reader-overlay");
  const readerTitle = document.querySelector("#reader-title");
  const readerMeta = document.querySelector("#reader-meta");
  const readerImg = document.querySelector("#reader-img");
  const readerBody = document.querySelector("#reader-body");
  const articleLinks = [...document.querySelectorAll("[data-article]")];
  let lastReaderTrigger = null;

  const closeReader = () => {
    if (!reader?.classList.contains("is-open")) return;
    reader.classList.remove("is-open");
    reader.setAttribute("aria-hidden", "true");
    body.classList.remove("reader-open");
    if (lastReaderTrigger) lastReaderTrigger.focus({ preventScroll: true });
  };

  const openReader = (key, trigger) => {
    const article = articles[key];
    if (!reader || !article) return;
    readerTitle.textContent = article.title;
    readerMeta.textContent = article.meta;
    readerImg.src = article.image;
    readerImg.alt = article.alt;
    readerBody.innerHTML = article.body;
    lastReaderTrigger = trigger;
    reader.querySelector(".reader-panel")?.scrollTo(0, 0);
    reader.classList.add("is-open");
    reader.setAttribute("aria-hidden", "false");
    body.classList.add("reader-open");
    setTimeout(() => readerClose.focus(), prefersReducedMotion ? 0 : 60);
  };

  articleLinks.forEach(link => link.addEventListener("click", e => { e.preventDefault(); openReader(link.dataset.article, link); }));
  readerClose?.addEventListener("click", closeReader);
  readerOverlay?.addEventListener("click", closeReader);
  reader?.addEventListener("click", e => { if (e.target === reader) closeReader(); });

  /* ==========================================================================
     07. Scroll Progress Bar
     ========================================================================== */
  const progressBar = document.querySelector("#scroll-progress-bar");
  if (progressBar) {
    let raf = null;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, max > 0 ? window.scrollY / max : 0))})`;
      raf = null;
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
  }

  /* ==========================================================================
     08. Animated Counters
     ========================================================================== */
  const counters = [...document.querySelectorAll("[data-count]")];
  const animate = (el) => {
    const target = +el.dataset.count;
    if (!Number.isFinite(target)) return;
    const dur = 1600, start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (counters.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counters.forEach(el => { el.textContent = el.dataset.count; });
    } else {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          counterObserver.unobserve(entry.target);
        });
      }, { threshold: 0.5 });
      counters.forEach(counter => counterObserver.observe(counter));
    }
  }

  /* ========================================================================
     09. Hero slideshow and parallax
     ======================================================================== */
  const hero = document.querySelector(".hero");
  const heroSlides = hero ? [...hero.querySelectorAll(".hero-slide")] : [];
  const heroDots = hero ? [...hero.querySelectorAll(".hero-dot")] : [];
  let heroIndex = 0;
  let heroTimer = null;

  const showHeroSlide = (index) => {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === heroIndex);
    });
    heroDots.forEach((dot, dotIndex) => {
      const active = dotIndex === heroIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
  };

  const startHeroSlideshow = () => {
    if (prefersReducedMotion || heroSlides.length < 2 || document.hidden) return;
    clearInterval(heroTimer);
    heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 5000);
  };

  heroDots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
      showHeroSlide(dotIndex);
      startHeroSlideshow();
    });
  });

  if (hero && heroSlides.length) {
    showHeroSlide(0);
    startHeroSlideshow();

    hero.addEventListener("mouseenter", () => clearInterval(heroTimer));
    hero.addEventListener("mouseleave", startHeroSlideshow);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearInterval(heroTimer);
      else startHeroSlideshow();
    });

    const heroBg = hero.querySelector(".hero-bg");
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover && !prefersReducedMotion && heroBg) {
      let targetX = 0, targetY = 0, curX = 0, curY = 0;
      let targetRx = 0, targetRy = 0, curRx = 0, curRy = 0;
      let pointerRaf = null;

      const stepHeroParallax = () => {
        curX += (targetX - curX) * 0.09;
        curY += (targetY - curY) * 0.09;
        curRx += (targetRx - curRx) * 0.09;
        curRy += (targetRy - curRy) * 0.09;

        heroBg.style.setProperty("--hero-x", `${curX.toFixed(2)}px`);
        heroBg.style.setProperty("--hero-y", `${curY.toFixed(2)}px`);
        heroBg.style.setProperty("--hero-rx", `${curRx.toFixed(3)}deg`);
        heroBg.style.setProperty("--hero-ry", `${curRy.toFixed(3)}deg`);

        if (
          Math.abs(targetX - curX) > 0.05 ||
          Math.abs(targetY - curY) > 0.05 ||
          Math.abs(targetRx - curRx) > 0.005 ||
          Math.abs(targetRy - curRy) > 0.005
        ) {
          pointerRaf = requestAnimationFrame(stepHeroParallax);
        } else {
          pointerRaf = null;
        }
      };

      const startStep = () => {
        if (!pointerRaf) pointerRaf = requestAnimationFrame(stepHeroParallax);
      };

      hero.addEventListener("pointermove", event => {
        const bounds = hero.getBoundingClientRect();
        const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
        const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
        targetX = nx * -44;
        targetY = ny * -32;
        targetRy = nx * 3.0;
        targetRx = ny * -2.2;
        startStep();
      });

      hero.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
        targetRx = 0;
        targetRy = 0;
        startStep();
      });
    }
  }

  /* ==========================================================================
     09. Keyboard Navigation
     ========================================================================== */
  const trap = (e, els) => {
    if (!els.length) return;
    const first = els[0], last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  const focusable = (root) => [...root.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")].filter(el => !el.hidden && el.offsetParent !== null);

  document.addEventListener("keydown", e => {
    if (lightbox?.classList.contains("is-open")) {
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); showPrev(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); showNext(); }
      else if (e.key === "Tab") trap(e, focusable(lightbox));
      return;
    }
    if (reader?.classList.contains("is-open")) {
      if (e.key === "Escape") { e.preventDefault(); closeReader(); }
      else if (e.key === "Tab") trap(e, focusable(reader));
      return;
    }
    if (menuOpen) {
      if (e.key === "Escape") { e.preventDefault(); setMenu(false); }
      else if (e.key === "Tab") trap(e, [menuToggle, ...mobileMenu.querySelectorAll("a, button")].filter(el => el.offsetParent !== null));
    }
  });
})();
