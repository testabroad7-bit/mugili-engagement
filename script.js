/**
 * Mugili Engagement — Interactive Digital Invitation
 * Pure Vanilla JS (No frameworks or external animation libraries)
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     CONFIGURATION
     ------------------------------------------------------------------------ */
  const CONFIG = {
    // Target: 4 January 2027, 11:00 AM IST (Asia/Kolkata = UTC+05:30)
    targetTimestamp: Date.parse("2027-01-04T11:00:00+05:30"),
    musicPath: "assets/music/echoes_of_lumen-krishna-flute-596320.mp3",
    rsvpBaseUrl: "https://wa.me/919652173474",
    // Set your live production URL once deployed (e.g., "https://mugili-engagement.netlify.app")
    // Used as fallback only when previewing locally so local dev URLs are never shared.
    deployedUrl: "",
    petalCountMobile: 11,
    petalCountDesktop: 17
  };

  /* ------------------------------------------------------------------------
     BILINGUAL CONTENT (ENGLISH & TELUGU)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    en: {
      docTitle: "Mugili Engagement — Akhila & Aniketh | 4 January 2027",
      curtainKicker: "Shubh Vivaha Nischay",
      curtainTitle: "Mugili Engagement",
      curtainDate: "4 January 2027 · 11:00 AM IST",
      openBtn: "Open Invitation",
      curtainHint: "Tap to unveil the invitation",
      auspiciousMantra: "|| Shree Ganeshaya Namah ||",
      welcomeTitle: "Welcome to Mugili's Engagement",
      welcomeSubtitle:
        "With the blessings of elders and the warmth of our loved ones, we joyfully invite you to witness the sacred beginning of a lifelong bond.",
      coupleEyebrow: "The Betrothed Couple",
      coupleCaption: "Two hearts united in grace, tradition, and love",
      imageFallback: "Couple Illustration: Akhila & Aniketh",
      brideLabel: "Bride",
      brideLineage: "D/O Mr. Nagurao and Mrs. Laxmi Bai.",
      groomLabel: "Groom",
      groomLineage: "S/O Mr. Laxman and Mrs. Anitha.",
      muhurthamEyebrow: "Auspicious Moment",
      muhurthamHeading: "Engagement Muhurtham",
      muhurthamDate: "Monday, 4 January 2027",
      muhurthamTime: "Muhurtham: 11:00 AM IST",
      cdDays: "Days",
      cdHours: "Hours",
      cdMinutes: "Minutes",
      cdSeconds: "Seconds",
      countdownCelebration:
        "Shubh Muhurtham! The engagement celebration of Akhila & Aniketh has begun!",
      venueEyebrow: "Celebration Venue",
      venueHeading: "Where We Gather",
      venueNote: "We eagerly await your graceful presence at the ceremony.",
      getDirections: "Get Directions",
      familyEyebrow: "With Warm Regards",
      familyHeading: "Our Family Invites You",
      invitedByHeading: "Invited by",
      brothersHeading: "Brothers",
      sisterHeading: "Sister",
      grandparentsHeading: "Grandparents",
      rsvpEyebrow: "Confirm & Share",
      rsvpHeading: "RSVP & Blessings",
      rsvpDescription:
        "Kindly let us know of your presence. Both families can be contacted at +91 96521 73474.",
      rsvpBtn: "RSVP via WhatsApp",
      shareBtn: "Share Invitation",
      contactLabel: "Family Contact:",
      closingQuote:
        "Your presence and blessings will make our celebration even more special.",
      closingSignoff: "With love and blessings, the Mugili family.",
      musicPaused: "Play Music",
      musicPlaying: "Pause Music",
      musicMissing: "Music Unavailable",
      musicMissingToast:
        "The instrumental audio could not be loaded. Check that the MP3 is in assets/music and try again.",
      musicBlockedToast:
        "Please tap Play Music again to start the instrumental audio.",
      rsvpPrefill:
        "Namaste! We are delighted to RSVP for the engagement ceremony of Akhila & Aniketh on 4 January 2027 at 11:00 AM IST. Looking forward to blessing the couple!",
      shareTitle: "Mugili Engagement — Akhila & Aniketh",
      shareBody:
        "With great joy, we invite you to celebrate the engagement of Akhila and Aniketh on 4 January 2027 at 11:00 AM.\n\nVenue: Yeddur Potpaly (B), Nirmal, Telangana.\n\nYour presence and blessings mean a lot to our families."
    },
    te: {
      docTitle: "ముగిలి వారి నిశ్చితార్థం — అఖిల & అనికేత్ | 4 జనవరి 2027",
      curtainKicker: "శుభ నిశ్చితార్థ వేడుక",
      curtainTitle: "ముగిలి వారి నిశ్చితార్థం",
      curtainDate: "4 జనవరి 2027 · ఉదయం 11:00 గం||లకు (భారత కాలమానం)",
      openBtn: "ఆహ్వానాన్ని తెరవండి",
      curtainHint: "ఆహ్వానాన్ని చూడటానికి ఇక్కడ నొక్కండి",
      auspiciousMantra: "|| శ్రీ గణేశాయ నమః ||",
      welcomeTitle: "ముగిలి వారి నిశ్చితార్థ మహోత్సవానికి సుస్వాగతం",
      welcomeSubtitle:
        "పెద్దల ఆశీస్సులతో, బంధుమిత్రుల ప్రేమాభిమానాల మధ్య రెండు మనసులు ఒక్కటయ్యే శుభ సందర్భానికి మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము.",
      coupleEyebrow: "కాబోయే వధూవరులు",
      coupleCaption: "సంప్రదాయం, అనురాగం మరియు ప్రేమతో ముడిపడుతున్న రెండు హృదయాలు",
      imageFallback: "వధూవరుల చిత్రం: Akhila & Aniketh",
      brideLabel: "వధువు",
      brideLineage: "Mr. Nagurao మరియు Mrs. Laxmi Bai గార్ల కుమార్తె.",
      groomLabel: "వరుడు",
      groomLineage: "Mr. Laxman మరియు Mrs. Anitha గార్ల పుత్రుడు.",
      muhurthamEyebrow: "శుభ సమయం",
      muhurthamHeading: "నిశ్చితార్థ ముహూర్తం",
      muhurthamDate: "సోమవారం, 4 జనవరి 2027",
      muhurthamTime: "ముహూర్తం: ఉదయం 11:00 గం||లకు (భారత కాలమానం)",
      cdDays: "రోజులు",
      cdHours: "గంటలు",
      cdMinutes: "నిమిషాలు",
      cdSeconds: "సెకన్లు",
      countdownCelebration:
        "శుభ ముహూర్తం! అఖిల మరియు అనికేత్ నిశ్చితార్థ వేడుక ప్రారంభమైంది!",
      venueEyebrow: "వేడుక స్థలం",
      venueHeading: "వేడుక జరిగే ప్రదేశం",
      venueNote: "మీ రాక కోసం మా కుటుంబం ఆనందంగా ఎదురుచూస్తోంది.",
      getDirections: "దిశలను చూడండి",
      familyEyebrow: "సాదర ఆహ్వానంతో",
      familyHeading: "మా కుటుంబం మిమ్మల్ని ఆహ్వానిస్తోంది",
      invitedByHeading: "ఆహ్వానితులు",
      brothersHeading: "సోదరులు",
      sisterHeading: "సోదరి",
      grandparentsHeading: "తాతయ్య & నాయనమ్మ",
      rsvpEyebrow: "సంప్రదించండి & పంచుకోండి",
      rsvpHeading: "హాజరు నిర్ధారణ & ఆశీస్సులు",
      rsvpDescription:
        "మీ రాకను దయచేసి మాకు తెలియజేయండి. రెండు కుటుంబాలను +91 96521 73474 నంబర్ ద్వారా సంప్రదించవచ్చు.",
      rsvpBtn: "వాట్సాప్ ద్వారా తెలియజేయండి",
      shareBtn: "ఆహ్వానాన్ని పంచుకోండి",
      contactLabel: "కుటుంబ సంప్రదింపు నంబర్:",
      closingQuote:
        "మీ రాక మరియు ఆశీస్సులు మా ఆనందాన్ని మరింత పెంచుతాయి.",
      closingSignoff: "ప్రేమ మరియు ఆశీస్సులతో, ముగిలి కుటుంబం.",
      musicPaused: "సంగీతం వినండి",
      musicPlaying: "సంగీతం ఆపండి",
      musicMissing: "సంగీత ఫైల్ లేదు",
      musicMissingToast:
        "సంగీత ఫైల్‌ను లోడ్ చేయలేకపోయాము. MP3 assets/music ఫోల్డర్‌లో ఉందో చూసి మళ్లీ ప్రయత్నించండి.",
      musicBlockedToast:
        "సంగీతం ప్రారంభించడానికి దయచేసి మళ్లీ నొక్కండి.",
      rsvpPrefill:
        "నమస్కారం! 4 జనవరి 2027 ఉదయం 11:00 గంటలకు జరిగే Akhila మరియు Aniketh నిశ్చితార్థ వేడుకకు మేము హాజరవుతున్నాము. వధూవరులకు మా ఆశీస్సులు!",
      shareTitle: "ముగిలి వారి నిశ్చితార్థం — అఖిల & అనికేత్",
      shareBody:
        "4 జనవరి 2027 ఉదయం 11:00 గంటలకు జరిగే Akhila మరియు Aniketh నిశ్చితార్థ వేడుకకు మిమ్మల్ని ఆనందంగా ఆహ్వానిస్తున్నాము.\n\nవేదిక: Yeddur Potpaly (B), Nirmal, Telangana.\n\nమీ రాక మరియు ఆశీస్సులు మా కుటుంబాలకు ఎంతో ఆనందాన్నిస్తాయి."
    }
  };

  /* ------------------------------------------------------------------------
     APPLICATION STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  let currentLang = "en";
  let musicState = "paused"; // "paused" | "playing" | "missing"
  let audioSourceAttached = false;
  let countdownTimerId = null;
  let toastTimerId = null;
  let petalAnimId = null;
  let scrollObserver = null;

  const dom = {
    html: document.documentElement,
    body: document.body,
    curtainOverlay: document.getElementById("curtain-overlay"),
    openBtn: document.getElementById("open-invitation-btn"),
    langEnBtn: document.getElementById("lang-en"),
    langTeBtn: document.getElementById("lang-te"),
    musicToggle: document.getElementById("music-toggle"),
    musicStatusText: document.getElementById("music-status-text"),
    bgMusic: document.getElementById("bg-music"),
    toast: document.getElementById("toast"),
    coupleImg: document.getElementById("couple-illustration"),
    coupleImgFallback: document.getElementById("couple-image-fallback"),
    cdDays: document.getElementById("cd-days"),
    cdHours: document.getElementById("cd-hours"),
    cdMinutes: document.getElementById("cd-minutes"),
    cdSeconds: document.getElementById("cd-seconds"),
    cdGrid: document.getElementById("countdown-grid"),
    cdCelebration: document.getElementById("countdown-celebration"),
    rsvpBtn: document.getElementById("rsvp-whatsapp-btn"),
    shareBtn: document.getElementById("share-btn"),
    petalCanvas: document.getElementById("petal-canvas")
  };

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    if (toastTimerId) {
      clearTimeout(toastTimerId);
    }
    toastTimerId = setTimeout(function () {
      dom.toast.hidden = true;
    }, 4200);
  }

  function getShareableUrl() {
    const { protocol, hostname, origin, pathname } = window.location;
    const isHttp = protocol === "http:" || protocol === "https:";
    const isLocalHost =
      !hostname ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]" ||
      hostname.endsWith(".local");

    if (isHttp && !isLocalHost) {
      return origin + pathname;
    }

    if (CONFIG.deployedUrl && CONFIG.deployedUrl.startsWith("http")) {
      return CONFIG.deployedUrl;
    }

    return "";
  }

  /* ------------------------------------------------------------------------
     LANGUAGE SWITCHING (ENGLISH / TELUGU)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang === "te" ? "te" : "en";

    dom.html.setAttribute("lang", currentLang);
    document.title = dict.docTitle;

    // Update active state on language buttons
    const isTe = currentLang === "te";
    dom.langEnBtn.classList.toggle("is-active", !isTe);
    dom.langTeBtn.classList.toggle("is-active", isTe);
    dom.langEnBtn.setAttribute("aria-pressed", String(!isTe));
    dom.langTeBtn.setAttribute("aria-pressed", String(isTe));

    // Translate all marked elements
    const nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    // Keep music button label aligned with current playback state
    updateMusicUI();

    // Update prefilled WhatsApp RSVP link
    if (dom.rsvpBtn) {
      dom.rsvpBtn.href =
        CONFIG.rsvpBaseUrl + "?text=" + encodeURIComponent(dict.rsvpPrefill);
    }
  }

  function initLanguageSwitcher() {
    if (dom.langEnBtn) {
      dom.langEnBtn.addEventListener("click", function () {
        applyLanguage("en");
      });
    }
    if (dom.langTeBtn) {
      dom.langTeBtn.addEventListener("click", function () {
        applyLanguage("te");
      });
    }
    applyLanguage("en");
  }

  /* ------------------------------------------------------------------------
     OPENING CURTAINS ANIMATION
     ------------------------------------------------------------------------ */
  function openCurtains() {
    if (!dom.curtainOverlay || dom.curtainOverlay.classList.contains("is-opening")) {
      return;
    }

    // Start music synchronously from this user gesture so browsers allow playback.
    if (musicState !== "playing") {
      toggleMusic();
    }

    dom.curtainOverlay.classList.add("is-opening");
    dom.body.classList.remove("curtain-locked");

    const delay = reducedMotionQuery.matches ? 20 : 1350;
    setTimeout(function () {
      dom.curtainOverlay.classList.add("is-hidden");
      dom.curtainOverlay.setAttribute("aria-hidden", "true");
      triggerInitialReveals();
    }, delay);
  }

  function initCurtains() {
    if (dom.openBtn) {
      dom.openBtn.addEventListener("click", openCurtains);
    }
  }

  /* ------------------------------------------------------------------------
     COUPLE ILLUSTRATION GRACEFUL FALLBACK
     ------------------------------------------------------------------------ */
  function initCoupleImage() {
    if (!dom.coupleImg) return;
    dom.coupleImg.addEventListener("error", function () {
      dom.coupleImg.hidden = true;
      if (dom.coupleImgFallback) {
        dom.coupleImgFallback.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     LIVE COUNTDOWN TIMER (4 JAN 2027 · 11:00 AM IST)
     ------------------------------------------------------------------------ */
  function updateCountdown() {
    const remainingMs = Math.max(0, CONFIG.targetTimestamp - Date.now());

    if (remainingMs === 0) {
      dom.cdDays.textContent = "00";
      dom.cdHours.textContent = "00";
      dom.cdMinutes.textContent = "00";
      dom.cdSeconds.textContent = "00";
      if (dom.cdCelebration) {
        dom.cdCelebration.hidden = false;
      }
      if (countdownTimerId) {
        clearInterval(countdownTimerId);
        countdownTimerId = null;
      }
      return;
    }

    const totalSeconds = Math.floor(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    dom.cdDays.textContent = String(days).padStart(2, "0");
    dom.cdHours.textContent = String(hours).padStart(2, "0");
    dom.cdMinutes.textContent = String(minutes).padStart(2, "0");
    dom.cdSeconds.textContent = String(seconds).padStart(2, "0");
  }

  function initCountdown() {
    updateCountdown();
    countdownTimerId = setInterval(updateCountdown, 1000);
  }

  /* ------------------------------------------------------------------------
     SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ------------------------------------------------------------------------ */
  function revealAllImmediately() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function triggerInitialReveals() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.classList.add("is-visible");
        if (scrollObserver) {
          scrollObserver.unobserve(el);
        }
      }
    });
  }

  function initScrollReveal() {
    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      revealAllImmediately();
      return;
    }

    scrollObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      scrollObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     BACKGROUND MUSIC PLAYER (USER-INITIATED, GRACEFUL MISSING-FILE HANDLING)
     ------------------------------------------------------------------------ */
  function updateMusicUI() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    if (!dom.musicToggle || !dom.musicStatusText) return;

    dom.musicToggle.classList.toggle("is-playing", musicState === "playing");
    dom.musicToggle.setAttribute("aria-pressed", String(musicState === "playing"));

    if (musicState === "playing") {
      dom.musicStatusText.textContent = dict.musicPlaying;
      dom.musicToggle.setAttribute("aria-label", dict.musicPlaying);
    } else if (musicState === "missing") {
      dom.musicStatusText.textContent = dict.musicMissing;
      dom.musicToggle.setAttribute("aria-label", dict.musicMissing);
    } else {
      dom.musicStatusText.textContent = dict.musicPaused;
      dom.musicToggle.setAttribute("aria-label", dict.musicPaused);
    }
  }

  function handleMissingAudio() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    musicState = "missing";
    updateMusicUI();
    showToast(dict.musicMissingToast);
  }

  function toggleMusic() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    if (!dom.bgMusic) return;

    if (musicState === "missing") {
      showToast(dict.musicMissingToast);
      return;
    }

    if (musicState === "playing") {
      dom.bgMusic.pause();
      musicState = "paused";
      updateMusicUI();
      return;
    }

    // Attach audio source lazily on first user tap so missing assets never trigger load errors
    if (!audioSourceAttached) {
      audioSourceAttached = true;
      dom.bgMusic.src = CONFIG.musicPath;
      dom.bgMusic.addEventListener("error", handleMissingAudio, { once: true });
    }

    const playPromise = dom.bgMusic.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          musicState = "playing";
          updateMusicUI();
        })
        .catch(function (err) {
          if (dom.bgMusic.error || (err && err.name === "NotSupportedError")) {
            handleMissingAudio();
          } else {
            musicState = "paused";
            updateMusicUI();
            showToast(dict.musicBlockedToast);
          }
        });
    } else {
      musicState = "playing";
      updateMusicUI();
    }
  }

  function initMusicPlayer() {
    if (dom.musicToggle) {
      dom.musicToggle.addEventListener("click", toggleMusic);
    }
  }

  /* ------------------------------------------------------------------------
     WHATSAPP & WEB SHARE API INVITATION SHARING
     ------------------------------------------------------------------------ */
  function openWhatsAppShare(text) {
    const waUrl = "https://wa.me/?text=" + encodeURIComponent(text);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  function handleShareInvitation() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const shareUrl = getShareableUrl();
    const combinedText = shareUrl
      ? dict.shareBody + "\n\n" + shareUrl
      : dict.shareBody;

    if (navigator.share) {
      const shareData = {
        title: dict.shareTitle,
        text: dict.shareBody
      };
      if (shareUrl) {
        shareData.url = shareUrl;
      }

      navigator.share(shareData).catch(function (err) {
        // Only fall back to WhatsApp if sharing failed (not if user deliberately cancelled)
        if (!err || err.name !== "AbortError") {
          openWhatsAppShare(combinedText);
        }
      });
      return;
    }

    openWhatsAppShare(combinedText);
  }

  function initSharing() {
    if (dom.shareBtn) {
      dom.shareBtn.addEventListener("click", handleShareInvitation);
    }
  }

  /* ------------------------------------------------------------------------
     SUBTLE FLOATING JASMINE & MARIGOLD PETALS (LIGHTWEIGHT CANVAS)
     ------------------------------------------------------------------------ */
  function initPetals() {
    const canvas = dom.petalCanvas;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let petals = [];

    function createPetal(startAtTop) {
      const isMarigold = Math.random() < 0.48;
      return {
        x: Math.random() * width,
        y: startAtTop ? -20 - Math.random() * 80 : Math.random() * height,
        size: isMarigold ? 4.5 + Math.random() * 4.5 : 4 + Math.random() * 3.5,
        speedY: 0.42 + Math.random() * 0.58,
        speedX: (Math.random() - 0.5) * 0.35,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayPhase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.018,
        opacity: isMarigold ? 0.5 + Math.random() * 0.25 : 0.62 + Math.random() * 0.25,
        kind: isMarigold ? "marigold" : "jasmine"
      };
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount =
        width < 640 ? CONFIG.petalCountMobile : CONFIG.petalCountDesktop;
      if (petals.length === 0) {
        for (let i = 0; i < targetCount; i++) {
          petals.push(createPetal(false));
        }
      } else if (petals.length > targetCount) {
        petals.length = targetCount;
      } else {
        while (petals.length < targetCount) {
          petals.push(createPetal(true));
        }
      }
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      if (p.kind === "marigold") {
        // Warm saffron/marigold petal
        ctx.fillStyle = "#E59B28";
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.3, p.size * 0.7, p.size * 0.85, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.85, -p.size * 0.85, -p.size * 0.3, 0, -p.size);
        ctx.fill();
      } else {
        // Creamy white jasmine petal
        ctx.fillStyle = "#FFFDF6";
        ctx.strokeStyle = "rgba(189, 149, 80, 0.35)";
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.45, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    function step() {
      if (document.hidden || reducedMotionQuery.matches) {
        petalAnimId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayPhase += 0.018;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp;
        p.rotation += p.rotSpeed;

        if (p.y > height + 24) {
          petals[i] = createPetal(true);
        } else if (p.x < -24) {
          p.x = width + 18;
        } else if (p.x > width + 24) {
          p.x = -18;
        }

        drawPetal(petals[i]);
      }

      petalAnimId = requestAnimationFrame(step);
    }

    function startPetals() {
      if (reducedMotionQuery.matches || document.hidden || petalAnimId !== null) {
        return;
      }
      resizeCanvas();
      petalAnimId = requestAnimationFrame(step);
    }

    function stopPetals() {
      if (petalAnimId !== null) {
        cancelAnimationFrame(petalAnimId);
        petalAnimId = null;
      }
      ctx.clearRect(0, 0, width, height);
    }

    window.addEventListener("resize", resizeCanvas, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (petalAnimId !== null) {
          cancelAnimationFrame(petalAnimId);
          petalAnimId = null;
        }
      } else {
        updateCountdown();
        startPetals();
      }
    });

    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", function (e) {
        if (e.matches) {
          stopPetals();
          revealAllImmediately();
        } else {
          startPetals();
        }
      });
    }

    window.addEventListener("pagehide", function () {
      stopPetals();
      if (countdownTimerId) {
        clearInterval(countdownTimerId);
        countdownTimerId = null;
      }
      if (scrollObserver) {
        scrollObserver.disconnect();
      }
    });

    startPetals();
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initLanguageSwitcher();
    initCurtains();
    initCoupleImage();
    initCountdown();
    initScrollReveal();
    initMusicPlayer();
    initSharing();
    initPetals();
  });
})();
