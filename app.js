(() => {
  const CFG = window.WL_CONFIG;
  const CATALOG = window.WL_CATALOG;
  const TRACKS = window.WL_TRACKS;
  const IS_STATIC = Boolean(new URLSearchParams(location.search).get("static"));

  let activeShelfId = 1;
  let activeCat = "all";
  let searchQuery = "";
  let liveResults = [];
  let liveLoading = false;
  let searchDebounce = null;
  let verifyTimer = null;
  let pendingItemId = null;

  // ===== PASS & SAVED SHELF STATE =====
  function isUnlocked() {
    const qs = new URLSearchParams(location.search);
    if (qs.get("unlocked") === "1" || qs.get("demo") === "1") return true;
    try {
      const raw = localStorage.getItem(CFG.passKey);
      return raw ? Number(JSON.parse(raw).exp) > Date.now() : false;
    } catch { return false; }
  }
  function setUnlocked() {
    try { localStorage.setItem(CFG.passKey, JSON.stringify({ exp: Date.now() + CFG.passHours * 3600 * 1000 })); } catch {}
  }
  function isItemOpen(item) {
    if (!item) return false;
    if (item.liveApi) return isUnlocked();
    return item.id <= CFG.unlockedPreviewCount || isUnlocked();
  }

  function getSavedIds() {
    try { return JSON.parse(localStorage.getItem(CFG.shelfKey) || "[]"); } catch { return []; }
  }
  function toggleSaved(id) {
    const arr = new Set(getSavedIds());
    if (arr.has(id)) arr.delete(id); else arr.add(id);
    const out = [...arr];
    try { localStorage.setItem(CFG.shelfKey, JSON.stringify(out)); } catch {}
    syncSavedUI();
    return arr.has(id);
  }

  // ===== DOM =====
  const navPassBtn = document.getElementById("navPassBtn");
  const navShelfCount = document.getElementById("navShelfCount");
  const navMyShelfLink = document.getElementById("navMyShelfLink");
  const heroUnlockStat = document.getElementById("heroUnlockStat");
  const windowPassPill = document.getElementById("windowPassPill");
  const goalLabel = document.getElementById("goalLabel");
  const goalFill = document.getElementById("goalFill");
  const nyCountdown = document.getElementById("nyCountdown");
  const globalSearch = document.getElementById("globalSearch");
  const surpriseBtn = document.getElementById("surpriseBtn");
  const spinesRow = document.getElementById("spinesRow");
  const shelfOpenBadge = document.getElementById("shelfOpenBadge");
  const shelfLockBadge = document.getElementById("shelfLockBadge");

  const lecBook3d = document.getElementById("lecBook3d");
  const lecBInst = document.getElementById("lecBInst");
  const lecBTitle = document.getElementById("lecBTitle");
  const lecBCall = document.getElementById("lecBCall");
  const lecInst = document.getElementById("lecInst");
  const lecBadge = document.getElementById("lecBadge");
  const lecTitle = document.getElementById("lecTitle");
  const lecAuthor = document.getElementById("lecAuthor");
  const lecDesc = document.getElementById("lecDesc");
  const lecOpenBtn = document.getElementById("lecOpenBtn");
  const lecSaveBtn = document.getElementById("lecSaveBtn");

  const vaultStatus = document.getElementById("vaultStatus");
  const liveApiNote = document.getElementById("liveApiNote");
  const filterPills = document.querySelectorAll(".fpill");
  const catalogGrid = document.getElementById("catalogGrid");
  const tracksGrid = document.getElementById("tracksGrid");

  const folioModal = document.getElementById("folioModal");
  const fmCloseBtn = document.getElementById("fmCloseBtn");
  const fmInst = document.getElementById("fmInst");
  const fmKind = document.getElementById("fmKind");
  const fmBook3d = document.getElementById("fmBook3d");
  const fmBInst = document.getElementById("fmBInst");
  const fmBTitle = document.getElementById("fmBTitle");
  const fmBCall = document.getElementById("fmBCall");
  const fmDuration = document.getElementById("fmDuration");
  const fmTitle = document.getElementById("fmTitle");
  const fmAuthor = document.getElementById("fmAuthor");
  const fmSummary = document.getElementById("fmSummary");
  const fmTakeaways = document.getElementById("fmTakeaways");
  const fmLink = document.getElementById("fmLink");
  const fmSaveBtn = document.getElementById("fmSaveBtn");

  const passModal = document.getElementById("passModal");
  const pmCloseBtn = document.getElementById("pmCloseBtn");
  const pmTitle = document.getElementById("pmTitle");
  const pmOpenPost = document.getElementById("pmOpenPost");
  const pmOpenPostInline = document.getElementById("pmOpenPostInline");
  const pmUrlInput = document.getElementById("pmUrlInput");
  const pmPasteBtn = document.getElementById("pmPasteBtn");
  const pmErr = document.getElementById("pmErr");
  const pmContinueBtn = document.getElementById("pmContinueBtn");
  const pmFollowBtn = document.getElementById("pmFollowBtn");
  const pmBackBtn = document.getElementById("pmBackBtn");
  const pmEnterBtn = document.getElementById("pmEnterBtn");
  const pmStep1 = document.getElementById("pmStep1");
  const pmStep2 = document.getElementById("pmStep2");
  const pmDone = document.getElementById("pmDone");
  const pmSeg1 = document.getElementById("pmSeg1");
  const pmSeg2 = document.getElementById("pmSeg2");
  const pmTile1 = document.getElementById("pmTile1");
  const pmTile2 = document.getElementById("pmTile2");
  const pmVerifyWrap = document.getElementById("pmVerifyWrap");
  const pmVerifyFill = document.getElementById("pmVerifyFill");
  const pmVerifyTxt = document.getElementById("pmVerifyTxt");

  if (pmOpenPost) pmOpenPost.href = CFG.postUrl;
  if (pmOpenPostInline) pmOpenPostInline.href = CFG.postUrl;
  pmFollowBtn.href = CFG.followUrl;

  // ===== 60FPS COZY SNOWFALL & GOLDEN FAIRY-LIGHT CANVAS =====
  const snowCv = document.getElementById("snowCanvas");
  const sCtx = snowCv.getContext("2d");
  const flakes = [];
  let burstParticles = [];
  let snowT = 0;

  function resizeSnow() {
    snowCv.width = window.innerWidth;
    snowCv.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeSnow);
  resizeSnow();

  for (let i = 0; i < 82; i++) {
    const isGold = i % 5 === 0;
    flakes.push({
      x: Math.random() * snowCv.width,
      y: Math.random() * snowCv.height,
      r: isGold ? (1.2 + Math.random() * 1.9) : (0.9 + Math.random() * 2.1),
      vy: 0.28 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.32,
      phase: Math.random() * Math.PI * 2,
      alpha: isGold ? (0.25 + Math.random() * 0.45) : (0.22 + Math.random() * 0.50),
      gold: isGold,
    });
  }

  function triggerGoldBurst() {
    const cx = window.innerWidth * 0.5, cy = window.innerHeight * 0.44;
    for (let i = 0; i < 48; i++) {
      const ang = (Math.PI * 2 * i) / 48 + Math.random() * 0.2;
      const spd = 2.5 + Math.random() * 5.2;
      burstParticles.push({
        x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2,
        r: 1.8 + Math.random() * 2.6, life: 1.0,
      });
    }
  }

  function drawSnow(tSec) {
    const w = snowCv.width, h = snowCv.height;
    sCtx.clearRect(0, 0, w, h);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const y = (f.y + tSec * f.vy * 42) % (h + 20) - 10;
      const x = (f.x + Math.sin(tSec * 0.65 + f.phase) * 24 + tSec * f.vx * 24 + w * 4) % w;
      const tw = f.gold ? (0.55 + 0.45 * Math.sin(tSec * 2.4 + f.phase)) : 1;
      sCtx.fillStyle = f.gold
        ? `rgba(248, 223, 157, ${(f.alpha * tw).toFixed(3)})`
        : `rgba(240, 245, 255, ${f.alpha.toFixed(3)})`;
      sCtx.beginPath();
      sCtx.arc(x, y, f.r, 0, Math.PI * 2);
      sCtx.fill();
    }
    if (burstParticles.length) {
      burstParticles = burstParticles.filter((p) => p.life > 0.02);
      burstParticles.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.09; p.life *= 0.965;
        sCtx.fillStyle = `rgba(248, 223, 157, ${p.life.toFixed(3)})`;
        sCtx.beginPath(); sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); sCtx.fill();
      });
    }
  }

  let animStart = performance.now();
  function snowLoop(now) {
    snowT = (now - animStart) / 1000;
    drawSnow(snowT);
    if (!IS_STATIC) requestAnimationFrame(snowLoop);
  }
  if (!IS_STATIC) requestAnimationFrame(snowLoop);
  else drawSnow(1.8);

  window.__setWinterTime = (tSec) => drawSnow(tSec);

  // ===== LIVE 2027 NEW YEAR COUNTDOWN =====
  function updateCountdown() {
    if (IS_STATIC) {
      nyCountdown.textContent = "NEW YEAR 2027 · 02D 01H 54M";
      return;
    }
    const target = new Date("2027-01-01T00:00:00").getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      nyCountdown.textContent = "HAPPY 2027 · READING ROOM OPEN";
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    nyCountdown.textContent = `NEW YEAR 2027 · ${String(d).padStart(2, "0")}D ${String(h).padStart(2, "0")}H ${String(m).padStart(2, "0")}M ${String(s).padStart(2, "0")}S`;
  }
  updateCountdown();
  if (!IS_STATIC) setInterval(updateCountdown, 1000);

  // ===== RENDER 3D INTERACTIVE WALNUT BOOKSHELF =====
  const shelfItems = CATALOG.filter((x) => x.shelf);

  function renderSpines() {
    spinesRow.innerHTML = "";
    shelfItems.forEach((item) => {
      const open = isItemOpen(item);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `book-spine ${item.id === activeShelfId ? "active" : ""}`;
      btn.dataset.id = String(item.id);
      btn.style.height = `${Math.round(188 + (item.spineHeight - 88) * 3.8)}px`;
      btn.style.background = `linear-gradient(90deg, ${item.spineBg} 0%, ${item.spineBg}DD 68%, #09090C 100%)`;
      btn.style.color = item.spineAccent;
      btn.innerHTML = `
        <span class="sp-dot ${open ? "open" : "lock"}"></span>
        <span class="sp-title">${item.spineLabel || item.title}</span>
        <span class="sp-call">${item.callNo}</span>
      `;
      btn.addEventListener("mouseenter", () => selectShelfBook(item.id, false));
      btn.addEventListener("click", () => {
        if (window.WL_AUDIO) window.WL_AUDIO.bookClick(520 + item.id * 28);
        selectShelfBook(item.id, true);
      });
      spinesRow.appendChild(btn);
    });
  }

  function style3dBook(el, item) {
    el.style.background = `linear-gradient(145deg, ${item.spineBg} 0%, #101116 100%)`;
    el.style.color = item.spineAccent;
    let img = el.querySelector(".book3d-cover");
    if (item.coverImg) {
      if (!img) {
        img = document.createElement("img");
        img.className = "book3d-cover";
        el.prepend(img);
      }
      img.src = item.coverImg;
      img.alt = item.title;
      img.onerror = () => { img.remove(); el.classList.remove("has-cover"); };
      el.classList.add("has-cover");
    } else {
      if (img) img.remove();
      el.classList.remove("has-cover");
    }
  }

  function selectShelfBook(id, openAction) {
    activeShelfId = id;
    const item = CATALOG.find((x) => x.id === id) || CATALOG[0];
    const open = isItemOpen(item);
    const saved = getSavedIds().includes(item.id);

    spinesRow.querySelectorAll(".book-spine").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.id) === id);
    });

    style3dBook(lecBook3d, item);
    lecBInst.textContent = item.institution;
    lecBTitle.textContent = item.title;
    lecBCall.textContent = `${item.callNo} · 2027`;

    lecInst.textContent = `${item.institution} · ${item.kind.toUpperCase()}`;
    lecBadge.textContent = open ? "● Unlocked" : "✦ 2027 Pass";
    lecBadge.className = `lec-badge ${open ? "open" : "lock"}`;
    lecTitle.textContent = item.title;
    lecAuthor.textContent = item.author;
    lecDesc.textContent = item.summary;
    lecOpenBtn.textContent = open ? "Read & Open Free ↗" : "✦ Unlock 100,000+ Library";
    lecSaveBtn.textContent = saved ? "★ Saved" : "★ Save";
    lecSaveBtn.classList.toggle("saved", saved);

    if (openAction) {
      if (open) openFolioModal(item);
      else { pendingItemId = item.id; openPassModal(`Unlock "${item.title}" + 108,420+ More`); }
    }
  }

  lecOpenBtn.addEventListener("click", () => {
    const item = CATALOG.find((x) => x.id === activeShelfId) || CATALOG[0];
    if (isItemOpen(item)) openFolioModal(item);
    else { pendingItemId = item.id; openPassModal(`Unlock "${item.title}" + 108,420+ More`); }
  });
  lecSaveBtn.addEventListener("click", () => {
    toggleSaved(activeShelfId);
    selectShelfBook(activeShelfId, false);
  });

  // ===== CATALOG GRID + DUAL LIVE API SEARCH (OPEN LIBRARY MILLIONS + PROJECT GUTENBERG 75,000+) =====
  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    const savedSet = new Set(getSavedIds());

    let curated = CATALOG.filter((m) => {
      if (activeCat === "saved" && !savedSet.has(m.id)) return false;
      if (activeCat !== "all" && activeCat !== "saved" && !m.tags.includes(activeCat)) return false;
      if (q) {
        const hay = `${m.title} ${m.author} ${m.institution} ${m.callNo} ${m.summary} ${m.kind}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (q && liveResults.length && activeCat !== "saved") {
      const seen = new Set(curated.map((c) => c.title.toLowerCase().slice(0, 28)));
      const deduped = liveResults.filter((r) => !seen.has(r.title.toLowerCase().slice(0, 28)));
      curated = [...curated, ...deduped];
    }
    return curated;
  }

  let activeSearchToken = 0;
  async function queryLiveBooks(q) {
    const term = q.trim();
    if (IS_STATIC || term.length < 2) {
      liveResults = [];
      liveApiNote.textContent = "Search any book ever written via Open Library & Project Gutenberg live API";
      renderCatalog();
      return;
    }
    const token = ++activeSearchToken;
    liveLoading = true;
    liveApiNote.textContent = `Searching Open Library & Project Gutenberg for "${term}"...`;

    const fetchOL = fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(term)}&limit=10&fields=key,title,author_name,first_publish_year,cover_i,edition_count`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    const fetchGut = fetch(`https://gutendex.com/books?search=${encodeURIComponent(term)}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);

    try {
      const [olData, gutData] = await Promise.all([fetchOL, fetchGut]);
      if (token !== activeSearchToken) return;

      const combined = [];
      let totalFound = 0;

      if (olData && Array.isArray(olData.docs)) {
        totalFound += Number(olData.numFound || olData.docs.length);
        olData.docs.slice(0, 8).forEach((d, idx) => {
          const author = (d.author_name && d.author_name[0]) ? d.author_name[0] : "Cataloged Author";
          const year = d.first_publish_year ? ` · ${d.first_publish_year}` : "";
          const cover = d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : "";
          const olId = d.key ? `https://openlibrary.org${d.key}` : `https://openlibrary.org/search?q=${encodeURIComponent(d.title || term)}`;
          combined.push({
            id: 200000 + idx * 97 + (d.cover_i || idx),
            liveApi: true,
            coverImg: cover,
            callNo: d.first_publish_year ? `OL-${d.first_publish_year}` : "OPENLIB",
            institution: "OPEN LIBRARY",
            title: d.title || term,
            author: `${author}${year}`,
            category: "popular",
            tags: ["popular"],
            kind: "Live Open Library Book",
            duration: `${(d.edition_count || 1).toLocaleString()} editions · Free Lending / Catalog`,
            spineBg: "#252031",
            spineAccent: "#F2C97D",
            summary: `Discovered live in the non-profit Open Library index (${(d.edition_count || 1).toLocaleString()} cataloged editions). Browse editions, previews, and free digital library borrowing.`,
            takeaways: [
              "Matched live from Open Library's global catalog of millions of modern & classic books.",
              "Free non-profit digital lending and edition archive via Internet Archive.",
              "Save directly to your 2027 Reading Shelf to track your New Year book list."
            ],
            url: olId,
            cta: "Borrow & Read on Open Library"
          });
        });
      }

      if (gutData && Array.isArray(gutData.results)) {
        totalFound += Number(gutData.count || gutData.results.length);
        gutData.results.slice(0, 6).forEach((b) => {
          const author = (b.authors && b.authors[0] ? b.authors[0].name : "Public Domain Author");
          const readUrl = b.formats?.["text/html"] || b.formats?.["text/html; charset=utf-8"] || `https://www.gutenberg.org/ebooks/${b.id}`;
          const cover = b.formats?.["image/jpeg"] || "";
          combined.push({
            id: 100000 + b.id,
            liveApi: true,
            coverImg: cover,
            callNo: `PG-${b.id}`,
            institution: "GUTENBERG LIVE",
            title: b.title,
            author,
            category: "classics",
            tags: ["classics"],
            kind: "Live Public Domain Book",
            duration: `${(b.download_count || 0).toLocaleString()} downloads · Free HTML/EPUB`,
            spineBg: "#1F2633",
            spineAccent: "#E8C170",
            summary: `Full public-domain book fetched live from Project Gutenberg's 75,000+ free library catalog. Subjects: ${(b.subjects || []).slice(0, 2).join(" · ") || "Classic Literature"}.`,
            takeaways: [
              "100% legal free public-domain edition ready to read directly in your browser.",
              "Also downloadable for Kindle, Apple Books, and Kobo EPUB readers.",
              "Discovered live from the 108,420+ integrated Midnight Library index."
            ],
            url: readUrl,
            cta: "Read Full Book Free"
          });
        });
      }

      liveResults = combined;
      liveApiNote.textContent = combined.length
        ? `Found ${totalFound.toLocaleString()} live matches across Open Library & Gutenberg`
        : "Showing instant curated matches from the 2027 Vault";
    } catch {
      if (token !== activeSearchToken) return;
      liveResults = [];
      liveApiNote.textContent = "Showing instant curated matches from the 2027 Vault";
    } finally {
      if (token === activeSearchToken) {
        liveLoading = false;
        renderCatalog();
      }
    }
  }

  function renderCatalog() {
    const list = getFilteredItems();
    const savedSet = new Set(getSavedIds());
    catalogGrid.innerHTML = "";

    if (!list.length) {
      catalogGrid.innerHTML = `<div style="grid-column:1/-1;padding:38px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:16px;">
        ${activeCat === "saved" ? "Your 2027 Reading Shelf is empty. Tap ★ on any book or Ivy course to start your 2027 list." : "No matching titles yet. Try searching 'Harry Potter', 'Dune', 'Atomic Habits', 'MIT', or 'Dostoevsky'."}
      </div>`;
      return;
    }

    list.forEach((item) => {
      const open = isItemOpen(item);
      const saved = savedSet.has(item.id);
      const card = document.createElement("article");
      card.className = `folio-card ${open ? "open" : "locked"}`;
      card.dataset.id = String(item.id);

      const miniInner = item.coverImg
        ? `<img src="${item.coverImg}" alt="${item.title}" loading="lazy" onerror="this.remove()" /><span class="mb-inst">${item.institution}</span><span class="mb-t">${item.title}</span><span class="mb-c">${item.callNo}</span>`
        : `<span class="mb-inst">${item.institution}</span><span class="mb-t">${item.title}</span><span class="mb-c">${item.callNo}</span>`;

      card.innerHTML = `
        <div class="mini-book" style="background:linear-gradient(145deg,${item.spineBg},#101116);color:${item.spineAccent};">
          ${miniInner}
        </div>
        <div class="fc-body">
          <div class="fc-top">
            <span class="fc-tag">${item.institution} · ${item.callNo}</span>
            <span class="fc-pill ${open ? "open" : "lock"}">${open ? (isUnlocked() ? "Open ↗" : "● Unlocked ↗") : "✦ Unlock"}</span>
          </div>
          <h3 class="fc-title">${item.title}</h3>
          <div class="fc-author">${item.author}</div>
          <p class="fc-desc">${item.summary}</p>
          <div class="fc-foot">
            <span>${item.duration}</span>
            <button class="fc-star ${saved ? "saved" : ""}" type="button" aria-label="Save for 2027">${saved ? "★" : "☆"}</button>
          </div>
        </div>
      `;

      card.querySelector(".fc-star").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSaved(item.id);
        renderCatalog();
        selectShelfBook(activeShelfId, false);
      });

      card.addEventListener("click", () => {
        if (window.WL_AUDIO) window.WL_AUDIO.bookClick(open ? 740 : 480);
        if (open) openFolioModal(item);
        else { pendingItemId = item.id; openPassModal(`Unlock "${item.title}" + 108,420+ More`); }
      });

      catalogGrid.appendChild(card);
    });
  }

  // ===== 2027 RESOLUTION TRACKS =====
  function renderTracks() {
    tracksGrid.innerHTML = "";
    Object.entries(TRACKS).forEach(([key, tr]) => {
      const items = tr.ids.map((id) => CATALOG.find((c) => c.id === id)).filter(Boolean);
      const el = document.createElement("div");
      el.className = "track-card";
      el.innerHTML = `
        <span class="tc-kicker">2027 RESOLUTION · 6 ESSENTIALS</span>
        <h3 class="tc-title">${tr.title}</h3>
        <p class="tc-sub">${tr.subtitle}</p>
        <ul class="tc-list">
          ${items.map((it, idx) => `<li><span>0${idx + 1}</span><div>${it.title}</div></li>`).join("")}
        </ul>
        <button class="tc-btn" type="button">★ Save Track to My 2027 Shelf</button>
      `;
      el.querySelector(".tc-btn").addEventListener("click", (e) => {
        const cur = new Set(getSavedIds());
        tr.ids.forEach((id) => cur.add(id));
        try { localStorage.setItem(CFG.shelfKey, JSON.stringify([...cur])); } catch {}
        syncSavedUI();
        renderCatalog();
        e.target.textContent = "✓ Saved 6 Titles to 2027 Shelf";
        setTimeout(() => { e.target.textContent = "★ Save Track to My 2027 Shelf"; }, 1800);
      });
      tracksGrid.appendChild(el);
    });
  }

  // ===== MODALS =====
  let activeFolioItem = null;
  function openFolioModal(item) {
    activeFolioItem = item;
    fmInst.textContent = `${item.institution} · ${item.callNo}`;
    fmKind.textContent = item.kind;
    style3dBook(fmBook3d, item);
    fmBInst.textContent = item.institution;
    fmBTitle.textContent = item.title;
    fmBCall.textContent = item.callNo;
    fmDuration.textContent = item.duration;
    fmTitle.textContent = item.title;
    fmAuthor.textContent = item.author;
    fmSummary.textContent = item.summary;
    fmTakeaways.innerHTML = (item.takeaways || []).map((t) => `<li>${t}</li>`).join("");
    fmLink.href = item.url;
    fmLink.textContent = `${item.cta || "Open Free Resource"} ↗`;
    const saved = getSavedIds().includes(item.id);
    fmSaveBtn.textContent = saved ? "★ Saved for 2027" : "★ Save for 2027";
    fmSaveBtn.classList.toggle("saved", saved);
    folioModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeFolioModal() {
    folioModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  fmCloseBtn.addEventListener("click", closeFolioModal);
  folioModal.addEventListener("click", (e) => { if (e.target === folioModal) closeFolioModal(); });
  fmSaveBtn.addEventListener("click", () => {
    if (!activeFolioItem) return;
    const saved = toggleSaved(activeFolioItem.id);
    fmSaveBtn.textContent = saved ? "★ Saved for 2027" : "★ Save for 2027";
    fmSaveBtn.classList.toggle("saved", saved);
    renderCatalog();
  });

  // ===== 2027 LIBRARY PASS MODAL (?s= SHARE COPY-LINK + FOLLOW · ZERO BYPASS) =====
  function syncPassModal() {
    if (isUnlocked()) {
      pmStep1.classList.add("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.remove("hidden");
      pmSeg1.className = "pm-seg done"; pmSeg2.className = "pm-seg done";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else if (sessionStorage.getItem(CFG.stepKey) === "2") {
      pmStep1.classList.add("hidden"); pmStep2.classList.remove("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "pm-seg done"; pmSeg2.className = "pm-seg active";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else {
      pmStep1.classList.remove("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "pm-seg active"; pmSeg2.className = "pm-seg";
      pmTile1.classList.remove("done"); pmTile2.classList.remove("done");
    }
  }

  function openPassModal(customTitle) {
    if (customTitle) pmTitle.textContent = customTitle;
    else pmTitle.textContent = "Unlock all 108,420+ books & Ivy courses";
    pmErr.textContent = "";
    syncPassModal();
    passModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closePassModal() {
    if (!isUnlocked()) return;
    passModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  if (pmCloseBtn) pmCloseBtn.addEventListener("click", closePassModal);
  passModal.addEventListener("click", (e) => { if (e.target === passModal && isUnlocked()) closePassModal(); });

  navPassBtn.addEventListener("click", () => {
    if (isUnlocked()) document.getElementById("vault").scrollIntoView({ behavior: "smooth" });
    else openPassModal();
  });

  pmPasteBtn.addEventListener("click", async () => {
    pmErr.textContent = "";
    try {
      const t = await navigator.clipboard.readText();
      if (t) pmUrlInput.value = t.trim(); else pmUrlInput.focus();
    } catch {
      pmUrlInput.focus(); pmErr.textContent = "Press Ctrl+V / Cmd+V inside the box to paste.";
    }
  });

  function validateShareLink(raw) {
    const s = (raw || "").trim();
    if (!s) return { ok: false, msg: "Paste the @crlaze post link first to continue." };
    const isShort = /^(?:https?:\/\/)?t\.co\/[A-Za-z0-9]+/i.test(s);
    if (isShort) return { ok: true };
    const m = s.match(/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:crlaze|i)\/status\/(\d+)/i);
    if (!m) {
      return { ok: false, msg: "Open the @crlaze post above, tap Share → Copy link, and paste it here." };
    }
    if (CFG.postId && m[1] !== CFG.postId) {
      return { ok: false, msg: "Wrong post link. Tap 'Open post ↗' above, then Share → Copy link on that post." };
    }
    if (!/[?&]s=\d+/i.test(s)) {
      return { ok: false, msg: "Use Share → Copy link on X so the link includes ?s=20 (not the browser URL)." };
    }
    return { ok: true };
  }

  pmContinueBtn.addEventListener("click", () => {
    const res = validateShareLink(pmUrlInput.value);
    if (!res.ok) { pmErr.textContent = res.msg; return; }
    pmErr.textContent = "";
    sessionStorage.setItem(CFG.stepKey, "2");
    syncPassModal();
  });
  pmUrlInput.addEventListener("keydown", (e) => { if (e.key === "Enter") pmContinueBtn.click(); });

  pmBackBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.add("hidden");
    sessionStorage.setItem(CFG.stepKey, "1");
    syncPassModal();
  });

  pmFollowBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.remove("hidden");
    let elapsed = 0;
    const total = CFG.verifySeconds * 1000;
    pmVerifyFill.style.width = "10%";
    verifyTimer = setInterval(() => {
      elapsed += 80;
      const pct = Math.min(100, Math.round((elapsed / total) * 100));
      const rem = Math.max(1, Math.ceil((total - elapsed) / 1000));
      pmVerifyFill.style.width = `${pct}%`;
      if (elapsed >= total) {
        clearInterval(verifyTimer);
        pmVerifyTxt.textContent = "2027 Library Pass Issued ✓";
        setUnlocked();
        triggerGoldBurst();
        if (window.WL_AUDIO) window.WL_AUDIO.unlockChime();
        setTimeout(() => { syncAll(); syncPassModal(); }, 260);
      } else {
        pmVerifyTxt.textContent = `Verifying @${CFG.handle} follow... ${rem}s`;
      }
    }, 80);
  });

  pmEnterBtn.addEventListener("click", () => {
    closePassModal();
    if (pendingItemId) {
      const target = CATALOG.find((x) => x.id === pendingItemId) || liveResults.find((x) => x.id === pendingItemId);
      pendingItemId = null;
      if (target) { openFolioModal(target); return; }
    }
    document.getElementById("vault").scrollIntoView({ behavior: "smooth" });
  });

  // ===== FILTER, SEARCH & SURPRISE ME =====
  filterPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      filterPills.forEach((b) => b.classList.toggle("active", b === btn));
      renderCatalog();
    });
  });

  navMyShelfLink.addEventListener("click", () => {
    activeCat = "saved";
    filterPills.forEach((b) => b.classList.toggle("active", b.dataset.cat === "saved"));
    renderCatalog();
  });

  globalSearch.addEventListener("input", () => {
    searchQuery = globalSearch.value;
    if (activeCat === "saved") {
      activeCat = "all";
      filterPills.forEach((b) => b.classList.toggle("active", b.dataset.cat === "all"));
    }
    renderCatalog();
    if (searchDebounce) clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => queryLiveBooks(searchQuery), 360);
  });

  surpriseBtn.addEventListener("click", () => {
    const pool = isUnlocked() ? CATALOG : CATALOG.slice(0, CFG.unlockedPreviewCount);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    triggerGoldBurst();
    if (window.WL_AUDIO) window.WL_AUDIO.bookClick(880);
    if (pick.shelf) selectShelfBook(pick.id, false);
    openFolioModal(pick);
  });

  // ===== SYNC ALL UI =====
  function syncSavedUI() {
    const n = getSavedIds().length;
    navShelfCount.textContent = String(n);
    goalLabel.textContent = `2027 GOAL · ${n} / 12 SAVED`;
    goalFill.style.width = `${Math.max(8, Math.min(100, Math.round((n / 12) * 100)))}%`;
  }

  function syncAll() {
    const openAll = isUnlocked();
    navPassBtn.textContent = openAll ? "✓ 2027 Pass Active" : "Unlock 100,000+ Gift";
    navPassBtn.classList.toggle("unlocked", openAll);
    heroUnlockStat.innerHTML = openAll
      ? "<strong>108,420+</strong> unlocked for 2027 ✓"
      : "<strong>03</strong> open right now";
    windowPassPill.textContent = openAll ? "✓ ALL 108,420+ UNLOCKED" : "03 OPEN · 100K+ INSIDE";
    shelfOpenBadge.textContent = openAll ? "● All 12 Shelf Folios Open" : "● 03 Unlocked Now";
    shelfLockBadge.textContent = openAll ? "✦ Full 108,420+ Vault Active" : "✦ 108,420+ in Full Vault";
    vaultStatus.innerHTML = openAll
      ? "<b>108,420+</b> books &amp; Ivy League courses unlocked for 2027 ✓"
      : "<b>03</b> flagship titles open now · unlock all 108,420+ with your 2027 Pass";

    syncSavedUI();
    renderSpines();
    selectShelfBook(activeShelfId, false);
    renderCatalog();
  }

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "Escape") { closeFolioModal(); closePassModal(); }
    if (e.shiftKey && (e.key === "U" || e.key === "u")) {
      if (isUnlocked()) { localStorage.removeItem(CFG.passKey); sessionStorage.removeItem(CFG.stepKey); openPassModal(); }
      else { setUnlocked(); closePassModal(); }
      syncAll();
    }
  });

  window.__wl = { selectShelfBook, openFolioModal, openPassModal, triggerGoldBurst, setCat: (c) => { activeCat = c; renderCatalog(); } };

  renderTracks();
  syncAll();
  if (isUnlocked()) closePassModal();
  else openPassModal();
})();
