/* ==========================================================================
   GANESH ENTERPRISES — Borade-Inspired UI + Hero Cutout Cycling & Motion
   ========================================================================== */

'use strict';

const PRODUCTS = [
  // Foam & Bubble (7)
  {
    id: 'white-epe-foam-sheet',
    name: 'White EPE Foam Sheet',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-01',
    image: './assets/img/white-epe-foam-sheet.jpg',
    desc: 'Closed-cell expanded polyethylene foam sheets engineered for non-abrasive surface protection and component interleaving.',
    specs: [['MATERIAL', 'Virgin Closed-Cell EPE'], ['THICKNESS', '2mm – 25mm'], ['APPLICATION', 'Surface Interleaving']]
  },
  {
    id: 'epe-foam-roll',
    name: 'EPE Foam Roll',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-02',
    image: './assets/img/epe-foam-roll.jpg',
    desc: 'Flexible continuous EPE foam rolls for high-volume wrapping of machined parts, appliances, and export goods.',
    specs: [['THICKNESS', '1mm – 12mm'], ['ROLL WIDTH', '1m / 1.25m / Custom'], ['SUPPLY', 'Wholesale Rolls']]
  },
  {
    id: 'epf-foam-roll',
    name: 'EPF Foam Roll',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-03',
    image: './assets/img/epf-foam-roll.jpg',
    desc: 'High-density EPF foam rolls and custom die-cut inserts for heavy-duty shock absorption in transit.',
    specs: [['GRADE', 'High-Density Cushioning'], ['FORM', 'Rolls & Inserts'], ['FEATURE', 'Moisture Resistant']]
  },
  {
    id: 'anti-static-bubble-roll',
    name: 'Anti-Static Bubble Roll',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-04',
    image: './assets/img/anti-static-bubble-roll.jpg',
    desc: 'Pink ESD-safe air bubble wrap formulated to dissipate static charges around PCBs and electronic assemblies.',
    specs: [['ESD PROTECTION', 'Pink Anti-Static'], ['BUBBLE SIZE', '10mm Standard'], ['SECTOR', 'Electronics & Cleanroom']]
  },
  {
    id: 'air-bubble-bag',
    name: 'Air Bubble Bag',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-05',
    image: './assets/img/air-bubble-bag.jpg',
    desc: 'Pre-formed double-layer air bubble pouches for rapid, repeatable packing on assembly lines.',
    specs: [['CONSTRUCTION', '2-Layer / 3-Layer'], ['SIZES', 'Custom & Standard'], ['BENEFIT', 'Fast Line Packing']]
  },
  {
    id: 'bubble-roll',
    name: 'Bubble Roll',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-06',
    image: './assets/img/bubble-roll.jpg',
    desc: 'Clear heavy-duty air bubble cushioning rolls offering reliable void-fill and impact protection.',
    specs: [['CLARITY', 'Virgin Clear LDPE'], ['WIDTH', '1m / 1.5m'], ['LENGTH', '50m / 100m']]
  },
  {
    id: 'angle-board',
    name: 'Angle Board',
    category: 'foam-bubble',
    catLabel: 'FOAM & BUBBLE',
    sku: 'GE-FB-07',
    image: './assets/img/angle-board.jpg',
    desc: 'Laminated kraft paperboard edge protectors that prevent strapping damage and stabilize stacked pallets.',
    specs: [['PROFILE', 'L-Section Edge Guard'], ['STRENGTH', 'High Crush Resistance'], ['USE', 'Pallet Corners']]
  },

  // Corrugated & Paper (5)
  {
    id: 'corrugated-paper-roll-2ply',
    name: '2 Ply Corrugated Paper Roll',
    category: 'corrugated-paper',
    catLabel: 'CORRUGATED & PAPER',
    sku: 'GE-CP-01',
    image: './assets/img/corrugated-paper-roll-2ply.jpg',
    desc: 'Flexible fluted kraft paper roll for wrapping cylindrical components, pipes, furniture, and export crates.',
    specs: [['FLUTE', '2-Ply Flexible Kraft'], ['RECYCLABLE', '100% Eco Kraft'], ['ROLL WIDTH', 'Up to 60 inches']]
  },
  {
    id: 'corrugated-box-3ply',
    name: '3 Ply Corrugated Box',
    category: 'corrugated-paper',
    catLabel: 'CORRUGATED & PAPER',
    sku: 'GE-CP-02',
    image: './assets/img/corrugated-box-3ply.jpg',
    desc: 'High-burst-factor 3-ply RSC shipping cartons built for reliable stacking and safe B2B freight transit.',
    specs: [['PLY', '3-Ply Kraft'], ['STYLE', 'RSC / Custom'], ['SUPPLY', 'Bulk Plant Lots']]
  },
  {
    id: 'a4-paper',
    name: 'A4 Paper (JK Max, JK Easy Copier, JK Sparkle, JK Copier)',
    category: 'corrugated-paper',
    catLabel: 'CORRUGATED & PAPER',
    sku: 'GE-CP-03',
    image: './assets/img/a4-paper.jpg',
    desc: 'Genuine JK Paper A4 copier reams across JK Max, JK Easy Copier, JK Sparkle, and JK Copier grades.',
    specs: [['BRAND', 'JK Paper (4 Grades)'], ['WEIGHT', '70 / 75 GSM'], ['PACK', '500 Sheets / Ream']]
  },
  {
    id: 'rubber-band',
    name: 'Rubber Band',
    category: 'corrugated-paper',
    catLabel: 'CORRUGATED & PAPER',
    sku: 'GE-CP-04',
    image: './assets/img/rubber-band.jpg',
    desc: 'High-elasticity natural latex industrial rubber bands for bundling, sorting, and warehouse dispatch.',
    specs: [['MATERIAL', 'Natural Latex'], ['PACKING', '1 kg / Bulk Bags'], ['COLORS', 'Multi-Color / Natural']]
  },
  {
    id: 'box-file',
    name: 'Box File',
    category: 'corrugated-paper',
    catLabel: 'CORRUGATED & PAPER',
    sku: 'GE-CP-05',
    image: './assets/img/box-file.jpg',
    desc: 'Rigid lever-arch box files for plant QC documentation, GST ledgers, and corporate archiving.',
    specs: [['MECHANISM', 'Steel Lever Arch'], ['SIZE', 'Foolscap / A4'], ['FINISH', 'Laminated Spine']]
  },

  // Films, Tapes & Strapping (10)
  {
    id: 'ldpe-stretch-film',
    name: 'LDPE Stretch Film / Stretch Film Roll',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-01',
    image: './assets/img/ldpe-stretch-film.jpg',
    desc: 'High-puncture-resistance LDPE stretch wrap for tight, dust-proof pallet unitization.',
    specs: [['THICKNESS', '23 Micron Standard'], ['ELONGATION', 'Up to 250%'], ['GRADE', 'Manual & Machine']]
  },
  {
    id: 'stretch-film-6inch',
    name: '6-inch Stretch Film Roll',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-02',
    image: './assets/img/stretch-film-6inch.jpg',
    desc: 'Narrow 6-inch bundling stretch film mini-rolls ideal for pipes, extrusions, and small hardware packs.',
    specs: [['WIDTH', '6 Inch (150mm)'], ['CLING', 'Self-Adhering Clear'], ['USE', 'Hand Bundling']]
  },
  {
    id: 'ld-bag',
    name: 'LD Bag',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-03',
    image: './assets/img/ld-bag.jpg',
    desc: 'Clear virgin LDPE polybags offering clean moisture and dust protection for components and consumables.',
    specs: [['MATERIAL', 'Virgin LDPE'], ['GAUGE', 'Custom Micron'], ['SEAL', 'Heat-Sealable']]
  },
  {
    id: 'bopp-brown-tape',
    name: 'BOPP Brown Tape',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-04',
    image: './assets/img/bopp-brown-tape.jpg',
    desc: 'High-tack acrylic adhesive brown BOPP carton sealing tape for corrugated shipping boxes.',
    specs: [['WIDTH', '48mm / 72mm'], ['ADHESIVE', 'Acrylic PSA'], ['COLOR', 'Kraft Brown']]
  },
  {
    id: 'bopp-transparent-tape',
    name: 'BOPP Transparent Tape',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-05',
    image: './assets/img/bopp-transparent-tape.jpg',
    desc: 'Crystal-clear BOPP packaging tape for clean carton sealing and label over-lamination.',
    specs: [['WIDTH', '48mm / 72mm'], ['CLARITY', 'High-Transparency'], ['CORE', '76mm Industrial']]
  },
  {
    id: 'pvc-insulation-tape',
    name: 'PVC Insulation Tape',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-06',
    image: './assets/img/pvc-insulation-tape.jpg',
    desc: 'Flame-retardant electrical PVC insulation tape in multiple phase-coding colors.',
    specs: [['DIELECTRIC', 'High Voltage Rated'], ['COLORS', '6 Phase Colors'], ['FEATURE', 'Flame Retardant']]
  },
  {
    id: 'masking-tape',
    name: 'Masking Tape',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-07',
    image: './assets/img/masking-tape.jpg',
    desc: 'Crepe-paper industrial masking tape engineered for paint booths, powder coating, and clean removal.',
    specs: [['BACKING', 'Crepe Paper'], ['PEEL', 'Residue-Free'], ['WIDTHS', '12mm – 48mm']]
  },
  {
    id: 'foam-insulation-tape',
    name: 'Foam Insulation Tape',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-08',
    image: './assets/img/foam-insulation-tape.jpg',
    desc: 'Closed-cell EPDM/EVA single-sided adhesive foam tape for HVAC gasketing and vibration damping.',
    specs: [['MATERIAL', 'Closed-Cell Foam'], ['BACKING', 'High-Tack PSA'], ['USE', 'HVAC & Sealing']]
  },
  {
    id: 'strapping-strips',
    name: 'Strapping Strips / Packing Strip',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-09',
    image: './assets/img/strapping-strips.jpg',
    desc: 'High-tensile polypropylene strapping coils for manual, semi-automatic, and automatic box strapping.',
    specs: [['WIDTH', '9mm / 12mm / 15mm'], ['MATERIAL', 'Virgin / Semi-Virgin PP'], ['TYPE', 'Auto & Manual']]
  },
  {
    id: 'packaging-clips',
    name: 'Packaging Clips',
    category: 'films-tapes',
    catLabel: 'FILMS & TAPES',
    sku: 'GE-FT-10',
    image: './assets/img/packaging-clips.jpg',
    desc: 'Galvanized serrated steel strapping seals for secure high-tension manual PP/PET strap crimping.',
    specs: [['MATERIAL', 'Galvanized Steel'], ['GRIP', 'Serrated Teeth'], ['SIZE', '12mm / 16mm / 19mm']]
  },

  // Plastic Sheets (3)
  {
    id: 'acrylic-sheet',
    name: 'Acrylic Sheet',
    category: 'acrylic-lexan',
    catLabel: 'ACRYLIC & LEXAN',
    sku: 'GE-AL-01',
    image: './assets/img/acrylic-sheet.jpg',
    desc: 'Optical-clarity PMMA acrylic sheets for machine covers, signage, displays, and architectural fabrication.',
    specs: [['TRANSMISSION', '92% Optical Clarity'], ['THICKNESS', '2mm – 20mm'], ['FINISH', 'Clear & Colored']]
  },
  {
    id: 'tilara-acrylic-sheet',
    name: 'Tilara Acrylic Sheet',
    category: 'acrylic-lexan',
    catLabel: 'ACRYLIC & LEXAN',
    sku: 'GE-AL-02',
    image: './assets/img/tilara-acrylic-sheet.jpg',
    desc: 'Genuine Tilara acrylic sheets with factory protective masking—ideal for laser cutting and CNC routing.',
    specs: [['BRAND', 'Tilara'], ['WEATHERING', 'UV-Stabilized'], ['SHEET SIZE', '8×4 ft & Cut-to-Size']]
  },
  {
    id: 'lexan-polycarbonate-sheet',
    name: 'Lexan Polycarbonate Sheet',
    category: 'acrylic-lexan',
    catLabel: 'ACRYLIC & LEXAN',
    sku: 'GE-AL-03',
    image: './assets/img/lexan-polycarbonate-sheet.jpg',
    desc: 'Virtually unbreakable Lexan polycarbonate sheets engineered for high-impact machine safety guards and industrial glazing.',
    specs: [['BRAND', 'Lexan Polycarbonate'], ['IMPACT', '250× Glass Strength'], ['TEMP RANGE', '-40°C to +120°C']]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initMobileDrawer();
  initScrollSpy();
  initHeroStage(prefersReducedMotion);
  initSectorShowcase();
  renderProducts('all');
  renderCatalogGrid('all');
  initFilterTabs();
  initNavFilters();
  initProductModal();
  initContactPageForm();
  initScrollAndMotion(prefersReducedMotion);
});

function initMobileDrawer() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('mobileClose');
  const backdrop = document.getElementById('mobileBackdrop');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) closeBtn?.focus();
    else toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  backdrop?.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

function initScrollSpy() {
  const sections = ['home', 'about', 'products', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const links = document.querySelectorAll('[data-nav-section]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('data-nav-section') === id));
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
  );

  sections.forEach((s) => observer.observe(s));
}

function initHeroStage(prefersReducedMotion) {
  const stage = document.getElementById('heroStage');
  if (!stage) return;

  const imgs = Array.from(stage.querySelectorAll('.hero-product-only__img'));
  const bgImgs = Array.from(document.querySelectorAll('.hero-bg-layer .hero-bg-photo'));
  if (!imgs.length) return;

  let activeIdx = 0;

  const nextItem = () => {
    const prev = imgs[activeIdx];
    const prevBg = bgImgs[activeIdx];
    activeIdx = (activeIdx + 1) % imgs.length;
    const next = imgs[activeIdx];
    const nextBg = bgImgs[activeIdx];

    prev.classList.remove('is-active');
    prev.classList.add('is-exiting');
    setTimeout(() => prev.classList.remove('is-exiting'), 750);

    next.classList.remove('is-exiting');
    next.classList.add('is-active');

    if (prevBg) prevBg.classList.remove('is-active');
    if (nextBg) nextBg.classList.add('is-active');
  };

  let timer = setInterval(nextItem, 2800);

  stage.addEventListener('mouseenter', () => clearInterval(timer));
  stage.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(nextItem, 2800);
  });

  if (!prefersReducedMotion && !window.matchMedia('(pointer: coarse)').matches) {
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
      stage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      stage.style.transform = '';
    });
  }

  // Interactive background spotlight & subtle parallax across the hero section
  const heroFrame = document.querySelector('.hero-frame');
  const mouseGlow = document.getElementById('heroMouseGlow');
  if (heroFrame && mouseGlow && !window.matchMedia('(pointer: coarse)').matches) {
    heroFrame.addEventListener('mousemove', (e) => {
      const r = heroFrame.getBoundingClientRect();
      mouseGlow.style.left = `${e.clientX - r.left}px`;
      mouseGlow.style.top = `${e.clientY - r.top}px`;
    });
  }
}

function renderProducts(filter) {
  const track = document.getElementById('productsGrid');
  if (!track) return;

  const baseList = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  // Ensure enough cards for wide screens, then duplicate 2x for seamless -50% marquee loop
  let halfSet = [...baseList];
  while (halfSet.length < 8) {
    halfSet = halfSet.concat(baseList);
  }
  const loopList = [...halfSet, ...halfSet];

  // Consistent scroll speed regardless of category item count
  track.style.setProperty('--marquee-dur', `${Math.max(22, halfSet.length * 3.2)}s`);

  track.innerHTML = loopList.map((p) => `
    <article class="prod-card" tabindex="0" data-product-id="${p.id}">
      <div class="prod-card__media">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="prod-card__body">
        <div class="prod-card__meta mono-label">
          <span>${p.catLabel}</span>
          <span>${p.sku}</span>
        </div>
        <h3 class="prod-card__title">${p.name}</h3>
        <div class="prod-card__foot">
          <span>VIEW SPECS</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </article>
  `).join('');

  track.querySelectorAll('.prod-card').forEach((card) => {
    const open = () => openProductModal(card.getAttribute('data-product-id'));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

const SECTORS_DATA = [
  {
    badge: '01 // AUTOMOTIVE & EV',
    title: 'Automotive & EV Ancillaries',
    desc: 'Non-abrasive EPE foam sheets, angle boards, and PP strapping for painted body panels and machined parts.',
    tags: 'EPE FOAM • ANGLE BOARD • STRAPPING',
    img: './assets/img/epe-foam-roll.jpg'
  },
  {
    badge: '02 // ELECTRONICS & ESD',
    title: 'Electronics & Cleanrooms',
    desc: 'Pink anti-static bubble rolls, air bubble bags, and virgin LD polybags preventing static discharge.',
    tags: 'ANTI-STATIC BUBBLE • BUBBLE BAG • LD BAG',
    img: './assets/img/anti-static-bubble-roll.jpg'
  },
  {
    badge: '03 // SAFETY GLAZING',
    title: 'Machinery & Safety Glazing',
    desc: 'Virtually unbreakable Lexan Polycarbonate and Tilara Acrylic sheets for CNC enclosures & safety guards.',
    tags: 'LEXAN PC • TILARA ACRYLIC',
    img: './assets/img/lexan-polycarbonate-sheet.jpg'
  },
  {
    badge: '04 // LOGISTICS & 3PL',
    title: 'Warehousing & 3PL Logistics',
    desc: 'High-cling LDPE stretch film, 6-inch bundling rolls, 3-ply cartons, and high-tack BOPP sealing tapes.',
    tags: 'STRETCH FILM • BOPP TAPE • 3-PLY BOX',
    img: './assets/img/ldpe-stretch-film.jpg'
  },
  {
    badge: '05 // ELECTRICAL & HVAC',
    title: 'Electrical & HVAC Panels',
    desc: 'Flame-retardant PVC insulation tapes, closed-cell foam tapes, and residue-free masking tapes.',
    tags: 'PVC TAPE • FOAM TAPE • MASKING',
    img: './assets/img/pvc-insulation-tape.jpg'
  },
  {
    badge: '06 // CORPORATE ADMIN',
    title: 'Corporate & Plant Admin',
    desc: 'JK Max, Easy Copier, Sparkle & Copier A4 paper reams, lever-arch box files, and rubber bands.',
    tags: 'JK A4 PAPER • BOX FILE • RUBBER BAND',
    img: './assets/img/a4-paper.jpg'
  }
];

function initSectorShowcase() {
  const wrap = document.getElementById('sectorShowcase');
  if (!wrap) return;
  const tabs = wrap.querySelectorAll('.sector-tab');
  const img = document.getElementById('sectorImg');
  const badge = document.getElementById('sectorBadge');
  const title = document.getElementById('sectorTitle');
  const desc = document.getElementById('sectorDesc');
  const tags = document.getElementById('sectorTags');

  const activate = (idx) => {
    const s = SECTORS_DATA[idx];
    if (!s) return;
    tabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(img, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
    }
    img.src = s.img;
    img.alt = s.title;
    badge.textContent = s.badge;
    title.textContent = s.title;
    desc.textContent = s.desc;
    tags.textContent = s.tags;
  };

  tabs.forEach((tab) => {
    const idx = Number(tab.getAttribute('data-sector'));
    tab.addEventListener('mouseenter', () => activate(idx));
    tab.addEventListener('click', () => activate(idx));
  });
}

function renderCatalogGrid(filter) {
  const grid = document.getElementById('productsCatalogGrid');
  if (!grid) return;

  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  grid.innerHTML = list.map((p) => `
    <article class="prod-card" tabindex="0" data-product-id="${p.id}">
      <div class="prod-card__media">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="prod-card__body">
        <div class="prod-card__meta mono-label">
          <span>${p.catLabel}</span>
          <span>${p.sku}</span>
        </div>
        <h3 class="prod-card__title">${p.name}</h3>
        <div class="prod-card__foot">
          <span>VIEW SPECS</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.prod-card').forEach((card) => {
    const open = () => openProductModal(card.getAttribute('data-product-id'));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function initContactPageForm() {
  const form = document.getElementById('contactQuoteForm');
  const select = document.getElementById('qProduct');
  if (select) {
    PRODUCTS.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = `${p.name} (${p.sku})`;
      select.appendChild(opt);
    });
  }
  if (!form) return;

  const successBox = document.getElementById('quoteSuccess');
  const successMsg = document.getElementById('quoteSuccessMsg');
  const waBtn = document.getElementById('waDispatchBtn');
  const mailBtn = document.getElementById('mailDispatchBtn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const name = data.get('name').toString().trim();
    const company = data.get('company').toString().trim();
    const phone = data.get('phone').toString().trim();
    const product = data.get('product').toString().trim();
    const quantity = data.get('quantity').toString().trim();

    const message =
      `Hello Ganesh Enterprises,\nBulk Quote Inquiry:\n` +
      `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nProduct: ${product}\nQuantity: ${quantity}`;

    if (successMsg) successMsg.textContent = `Prepared inquiry for ${product} (${company}).`;
    if (waBtn) waBtn.href = `https://wa.me/919850470093?text=${encodeURIComponent(message)}`;
    if (mailBtn) mailBtn.href = `mailto:ganeshent121@gmail.com?subject=${encodeURIComponent('Bulk Quote: ' + product)}&body=${encodeURIComponent(message)}`;
    if (successBox) successBox.hidden = false;
  });
}

function initFilterTabs() {
  const btns = document.querySelectorAll('.filter-btn');
  const marquee = document.getElementById('productsMarquee');
  const toggleBtn = document.getElementById('productsMarqueeToggle');

  if (toggleBtn && marquee) {
    toggleBtn.addEventListener('click', () => {
      const paused = marquee.classList.toggle('is-paused');
      toggleBtn.textContent = paused ? 'PLAY' : 'PAUSE';
      toggleBtn.setAttribute('aria-label', paused ? 'Play product marquee' : 'Pause product marquee');
    });
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      const filter = btn.getAttribute('data-filter');
      renderProducts(filter);
      renderCatalogGrid(filter);
    });
  });
}

function initNavFilters() {
  document.querySelectorAll('[data-nav-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const f = link.getAttribute('data-nav-filter');
      document.querySelector(`.filter-btn[data-filter="${f}"]`)?.click();
    });
  });
}

function initProductModal() {
  const modal = document.getElementById('productModal');
  const closeBtn = document.getElementById('closeProductModal');
  if (!modal) return;

  closeBtn?.addEventListener('click', () => modal.close());

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    modal.addEventListener('click', (e) => {
      if (e.target !== modal) return;
      const r = modal.getBoundingClientRect();
      const inside = r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right;
      if (!inside) modal.close();
    });
  }
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  const modal = document.getElementById('productModal');
  if (!p || !modal) return;

  document.getElementById('modalProductImg').src = p.image;
  document.getElementById('modalProductImg').alt = p.name;
  document.getElementById('modalProductMeta').textContent = `${p.catLabel} // ${p.sku}`;
  document.getElementById('modalProductTitle').textContent = p.name;
  document.getElementById('modalProductDesc').textContent = p.desc;

  document.getElementById('modalProductSpecs').innerHTML = p.specs
    .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
    .join('');

  document.getElementById('modalQuoteBtn').onclick = () => {
    modal.close();
    const msg = `Hello Ganesh Enterprises, I would like a bulk quote for ${p.name} (${p.sku}).`;
    window.open(`https://wa.me/919850470093?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  modal.showModal();
}

function initScrollAndMotion(prefersReducedMotion) {
  const bar = document.getElementById('scrollProgressBar');
  const topBtn = document.getElementById('backToTopBtn');
  const headerOverlay = document.getElementById('headerOverlay');
  const updateProgress = () => {
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) {
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, top / max)) : 0})`;
    }
    if (topBtn) {
      topBtn.hidden = top < 350;
    }
    if (headerOverlay) {
      headerOverlay.classList.toggle('is-scrolled', top > 40);
    }
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  topBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (typeof ScrollTrigger !== 'undefined') lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    initTitleTextAnimations();

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
}

/* Split headings into words/chars (preserving child spans like .text-red) and animate with GSAP */
function splitElementChars(el) {
  const wrapTextNode = (node) => {
    const frag = document.createDocumentFragment();
    const parts = node.textContent.split(/(\s+)/);
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
      } else {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'split-word';
        for (const ch of part) {
          const charSpan = document.createElement('span');
          charSpan.className = 'split-char';
          charSpan.textContent = ch;
          wordSpan.appendChild(charSpan);
        }
        frag.appendChild(wordSpan);
      }
    });
    return frag;
  };

  Array.from(el.childNodes).forEach((child) => {
    if (child.nodeType === Node.TEXT_NODE) {
      child.replaceWith(wrapTextNode(child));
    } else if (child.nodeType === Node.ELEMENT_NODE) {
      Array.from(child.childNodes).forEach((sub) => {
        if (sub.nodeType === Node.TEXT_NODE) {
          sub.replaceWith(wrapTextNode(sub));
        }
      });
    }
  });

  return el.querySelectorAll('.split-char');
}

function initTitleTextAnimations() {
  // Hero entrance: pill, 3D split-char title ("Ganesh Enterprises"), subtitle, buttons & metrics
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const chars = splitElementChars(heroTitle);
    gsap.set(heroTitle, { perspective: 500 });
    gsap.fromTo(
      chars,
      { opacity: 0, y: '90%', rotateX: -50 },
      {
        opacity: 1,
        y: '0%',
        rotateX: 0,
        duration: 0.95,
        ease: 'back.out(1.6)',
        stagger: 0.024,
        clearProps: 'transform'
      }
    );

    // Interactive mouse-touch wave animation on "Ganesh Enterprises"
    chars.forEach((ch, idx) => {
      ch.addEventListener('mouseenter', () => {
        ch.classList.add('is-hovered');
        gsap.to(ch, {
          y: -12,
          scale: 1.22,
          rotateZ: idx % 2 === 0 ? -4 : 4,
          duration: 0.28,
          ease: 'back.out(2)'
        });
        // Subtle neighbor ripple
        [chars[idx - 1], chars[idx + 1]].forEach((nb) => {
          if (nb) gsap.to(nb, { y: -5, scale: 1.08, duration: 0.25, ease: 'power2.out' });
        });
      });

      ch.addEventListener('mouseleave', () => {
        ch.classList.remove('is-hovered');
        gsap.to(ch, {
          y: 0,
          scale: 1,
          rotateZ: 0,
          duration: 0.45,
          ease: 'elastic.out(1, 0.5)'
        });
        [chars[idx - 1], chars[idx + 1]].forEach((nb) => {
          if (nb && !nb.matches(':hover')) {
            gsap.to(nb, { y: 0, scale: 1, duration: 0.35, ease: 'power2.out' });
          }
        });
      });
    });
  }

  gsap.from('.hero-pill, .hero-sub, .hero-btns, .hero-metrics-bar', {
    y: 26,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.18,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  // Subtle hero text parallax on scroll down
  const heroLeft = document.querySelector('.hero-left');
  if (heroLeft) {
    gsap.to(heroLeft, {
      y: -36,
      opacity: 0.85,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-frame',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // All main section headings: 3D character split reveal on scroll
  document.querySelectorAll('.section-heading').forEach((heading) => {
    const chars = splitElementChars(heading);
    gsap.set(heading, { perspective: 450 });
    gsap.fromTo(
      chars,
      { opacity: 0, y: '85%', rotateX: -45 },
      {
        opacity: 1,
        y: '0%',
        rotateX: 0,
        duration: 0.9,
        ease: 'back.out(1.5)',
        stagger: 0.018,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: heading,
          start: 'top 92%',
          once: true
        }
      }
    );
  });

  // Section tags, lead paragraphs, and bento/gallery/row/step titles on scroll
  gsap.utils.toArray('.section-tag, .about-lead, .bento-card h3, .gallery-card__cap h3, .row-main h3, .process-step-item h3').forEach((el) => {
    gsap.from(el, {
      y: 20,
      opacity: 0,
      duration: 0.65,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true
      }
    });
  });
}
