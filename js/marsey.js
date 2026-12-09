/* ==========================================================================
   MARSEY — Coreografía de Transiciones, Carrusel Continuo y Modal Fluido
   ========================================================================== */
(function initMarsey() {
  const data = window.MARSEY_DATA;
  if (!data) return;

  const modelsTrack = document.getElementById('modelsTrack');
  const productsTrack = document.getElementById('productsTrack');
  const filterPills = document.getElementById('filterPills');
  const searchInput = document.getElementById('catalogSearch');
  const catalogCounter = document.getElementById('catalogCounter');
  const modal = document.getElementById('productModal');
  const header = document.querySelector('.site-header');

  let state = { category: 'Todos', query: '' };

  function formatCRC(amount) {
    return '₡' + Number(amount || 0).toLocaleString('es-CR');
  }

  function waUrl(productName) {
    const phone = data.meta.whatsapp || '50672161394';
    const text = encodeURIComponent(
      `Hola Marsey, quiero asesoría y disponibilidad en Costa Rica para: ${productName}`
    );
    return `https://wa.me/${phone}?text=${text}`;
  }

  function openModalById(prodId) {
    const p = data.productos.find((x) => x.id === prodId) || data.productos[0];
    if (!p || !modal) return;
    document.getElementById('modalImg').src = p.imagen;
    document.getElementById('modalImg').alt = p.nombre;
    document.getElementById('modalZone').textContent = `${p.categoria} · ${p.zona}`;
    document.getElementById('modalTitle').textContent = p.nombre;
    document.getElementById('modalDesc').textContent = p.descripcion;
    document.getElementById('modalPrice').textContent = `${formatCRC(p.precio_crc)} · ${p.presentacion}`;
    document.getElementById('modalBenefits').innerHTML = (p.beneficios || [])
      .map((b) => `<li>${b}</li>`)
      .join('');
    document.getElementById('modalWaBtn').href = waUrl(p.nombre);
    modal.classList.add('open');
  }

  function closeModal() {
    modal?.classList.remove('open');
  }

  document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  // Full-screen zoom lightbox (100% -> 320%) with pan & wheel support
  const lb = document.getElementById('lightboxOverlay');
  const lbImg = document.getElementById('lightboxImg');
  const lbStage = document.getElementById('lbStage');
  const lbZoomLevel = document.getElementById('lbZoomLevel');
  let lbScale = 1.5;

  function applyLightboxZoom(nextScale) {
    lbScale = Math.max(1, Math.min(3.5, Number(nextScale.toFixed(2))));
    if (lbImg) {
      lbImg.style.height = `${Math.round(88 * lbScale)}vh`;
    }
    if (lbZoomLevel) {
      lbZoomLevel.textContent = `${Math.round(lbScale * 100)}%`;
    }
  }

  function openLightbox(src, altText) {
    if (!src || !lb || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = altText || 'Vista ampliada SEYTÚ';
    const initialZoom = window.innerWidth < 640 ? 1.55 : 1.85;
    applyLightboxZoom(initialZoom);
    lb.classList.add('open');
    if (lbStage) {
      requestAnimationFrame(() => {
        lbStage.scrollLeft = Math.max(0, (lbStage.scrollWidth - lbStage.clientWidth) / 2);
        lbStage.scrollTop = 0;
      });
    }
  }

  function closeLightbox() {
    lb?.classList.remove('open');
  }

  document.getElementById('modalImgWrap')?.addEventListener('click', () => {
    const img = document.getElementById('modalImg');
    openLightbox(img?.src, img?.alt);
  });
  document.getElementById('modalZoomBtn')?.addEventListener('click', () => {
    const img = document.getElementById('modalImg');
    openLightbox(img?.src, img?.alt);
  });

  // Also allow zooming any page of the interactive magazine flipbook
  ['flipLeftImg', 'flipRightImg'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.cursor = 'zoom-in';
      el.title = 'Toca para ampliar con zoom';
      el.addEventListener('click', () => openLightbox(el.src, el.alt));
    }
  });

  document.getElementById('lbZoomIn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    applyLightboxZoom(lbScale + 0.4);
  });
  document.getElementById('lbZoomOut')?.addEventListener('click', (e) => {
    e.stopPropagation();
    applyLightboxZoom(lbScale - 0.4);
  });
  document.getElementById('lbZoomReset')?.addEventListener('click', (e) => {
    e.stopPropagation();
    applyLightboxZoom(1);
  });
  document.getElementById('lbClose')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  lbImg?.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    applyLightboxZoom(lbScale < 2 ? 2.4 : 1);
  });

  lbStage?.addEventListener('wheel', (e) => {
    if (!lb?.classList.contains('open')) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    applyLightboxZoom(lbScale + delta);
  }, { passive: false });

  // Click-and-drag panning inside zoomed lightbox
  if (lbStage) {
    let isDragging = false;
    let startX = 0, startY = 0, startScrollLeft = 0, startScrollTop = 0;
    lbStage.addEventListener('mousedown', (e) => {
      if (e.target === lbStage) { closeLightbox(); return; }
      isDragging = true;
      lbStage.classList.add('dragging');
      startX = e.pageX;
      startY = e.pageY;
      startScrollLeft = lbStage.scrollLeft;
      startScrollTop = lbStage.scrollTop;
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      lbStage.scrollLeft = startScrollLeft - (e.pageX - startX);
      lbStage.scrollTop = startScrollTop - (e.pageY - startY);
    });
    window.addEventListener('mouseup', () => {
      isDragging = false;
      lbStage.classList.remove('dragging');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb?.classList.contains('open')) closeLightbox();
      else closeModal();
    } else if (lb?.classList.contains('open') && (e.key === '+' || e.key === '=')) {
      applyLightboxZoom(lbScale + 0.4);
    } else if (lb?.classList.contains('open') && e.key === '-') {
      applyLightboxZoom(lbScale - 0.4);
    }
  });

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  // Scroll-reveal observer (sections + tablet 3D rise + progress bars)
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal, .tablet-frame').forEach((el) => io.observe(el));

  // Seamless continuous auto-scrolling marquee (duplicates items for infinite loop)
  if (modelsTrack) {
    const cardsHtml = data.modelos_editoriales
      .map(
        (m) => `
      <button type="button" class="model-card" data-prod="${m.id}">
        <img src="${m.imagen}" alt="${m.nombre}" width="600" height="800" />
        <div class="model-scrim">
          <span class="model-badge">${m.destacado}</span>
          <div class="model-meta">
            <small>${m.etiqueta}</small>
            <h3>${m.nombre}</h3>
            <p>${m.subtitulo}</p>
          </div>
        </div>
      </button>
    `
      )
      .join('');
    modelsTrack.innerHTML = cardsHtml + cardsHtml;
    modelsTrack.querySelectorAll('.model-card').forEach((card) => {
      card.addEventListener('click', () => openModalById(card.dataset.prod));
    });

    const toggleBtn = document.getElementById('modelsToggle');
    toggleBtn?.addEventListener('click', () => {
      const paused = modelsTrack.classList.toggle('paused');
      toggleBtn.textContent = paused ? '▶' : '⏸';
      toggleBtn.setAttribute('aria-label', paused ? 'Reanudar carrusel' : 'Pausar carrusel');
    });
  }

  // Scalable 93-product carousel
  function renderProducts() {
    if (!productsTrack) return;
    const q = state.query.trim().toLowerCase();
    const list = data.productos.filter((p) => {
      const matchCat =
        state.category === 'Todos' ||
        (state.category === 'Hombres' ? p.aptoHombres === true : p.categoria === state.category);
      const matchQ =
        !q ||
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        p.zona.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (catalogCounter) {
      catalogCounter.textContent = `Mostrando ${list.length} de ${data.productos.length} productos oficiales SEYTÚ Costa Rica (precios oficiales en ₡)`;
    }

    productsTrack.innerHTML = list
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-media" data-prod="${p.id}">
          ${
            p.visualType === 'men-clean'
              ? `<div class="men-clean-visual"><small>SEYTÚ · LÍNEA HOMBRES</small><strong>${p.nombre}</strong><span style="font-size:0.78rem;color:#E5D4FA;">${p.presentacion}</span></div>`
              : `<img src="${p.imagen}" alt="${p.nombre}" width="500" height="500" loading="lazy" />`
          }
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-zone">${p.categoria} · ${p.zona}</span>
          <h3>${p.nombre}</h3>
          <p>${p.descripcion}</p>
          <div class="product-foot">
            <span class="product-price">${formatCRC(p.precio_crc)}</span>
            <button type="button" class="btn btn-orchid" data-prod="${p.id}">Ver detalle</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    productsTrack.scrollLeft = 0;
    productsTrack.querySelectorAll('[data-prod]').forEach((el) => {
      el.addEventListener('click', () => openModalById(el.dataset.prod));
    });
  }

  // Filter pills (exact official SEYTÚ CR lines + Hombres unisex)
  if (filterPills) {
    const cats = ['Todos', 'Cuidado Facial', 'Maquillaje', 'Capilar', 'Corporal', 'System', 'Kits'];
    filterPills.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="filter-pill ${cat === 'Todos' ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
      )
      .join('');
    filterPills.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        filterPills.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        state.category = pill.dataset.cat;
        renderProducts();
      });
    });
  }

  // Tablet tabs with smooth crossfade
  const conceptList = document.querySelector('.concept-list');
  document.querySelectorAll('.tablet-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tablet-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      if (conceptList) {
        conceptList.style.opacity = '0.35';
        setTimeout(() => { conceptList.style.opacity = '1'; }, 180);
      }
      const cat = tab.dataset.cat;
      if (cat && cat !== 'Todos') {
        state.category = cat;
        document.querySelectorAll('.filter-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.cat === cat);
        });
        renderProducts();
      }
    });
  });

  // All clickeable hero/tablet/mini-pack elements open product modal
  document.querySelectorAll('[data-open-prod]').forEach((el) => {
    el.addEventListener('click', () => openModalById(el.dataset.openProd));
  });

  // Smooth accordion + gentle auto-cycle like Aurelle timeline (pauses on hover/click)
  const stepItems = [...document.querySelectorAll('.step-item')];
  let stepPaused = false;
  let stepIdx = 0;
  function activateStep(idx) {
    stepIdx = idx % stepItems.length;
    stepItems.forEach((el, i) => {
      const open = i === stepIdx;
      el.classList.toggle('active', open);
      el.querySelector('.step-trigger')?.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  stepItems.forEach((item, i) => {
    item.querySelector('.step-trigger')?.addEventListener('click', () => {
      stepPaused = true;
      activateStep(i);
    });
  });
  document.querySelector('.steps-list')?.addEventListener('mouseenter', () => { stepPaused = true; });
  document.querySelector('.steps-list')?.addEventListener('mouseleave', () => { stepPaused = false; });
  if (stepItems.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!stepPaused) activateStep(stepIdx + 1);
    }, 4200);
  }

  // Product carousel arrows (avanza exactamente un bloque completo sin cortar tarjetas)
  function getCatalogPageStep() {
    if (!productsTrack) return 370;
    const gap = parseFloat(getComputedStyle(productsTrack).columnGap || '21.6') || 21.6;
    return productsTrack.clientWidth + gap;
  }
  document.getElementById('productsPrev')?.addEventListener('click', () => {
    productsTrack?.scrollBy({ left: -getCatalogPageStep(), behavior: 'smooth' });
  });
  document.getElementById('productsNext')?.addEventListener('click', () => {
    productsTrack?.scrollBy({ left: getCatalogPageStep(), behavior: 'smooth' });
  });

  searchInput?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderProducts();
  });

  // ------------------------------------------------------------------------
  // BLOQUE VARIATIONS 3x3 AUTO-ANIMADO (Se cambian ellas solas + clic)
  // ------------------------------------------------------------------------
  const varGrid = document.getElementById('varGrid3x3');
  const varFeatured = document.getElementById('varFeatured');
  const varMainImg = document.getElementById('varMainImg');
  const varHookLabel = document.getElementById('varHookLabel');
  const varHookQuote = document.getElementById('varHookQuote');
  const varMiniPills = document.getElementById('varMiniPills');
  const varTagTop = document.getElementById('varTagTop');

  if (varGrid && varFeatured) {
    const variations = [
      {
        prodId: 'sy-primer-facial',
        tag: 'ORIGINAL · ZONA T',
        label: 'RUTINA 01',
        quote: '“3 razones por las que dejé las bases pesadas en clima húmedo.”',
        pills: ['SOFÍA', 'PRIMER FACIAL', 'COSTA RICA'],
        img: 'images/editorial/retrato-primer-1.webp'
      },
      {
        prodId: 'sy-suero-hidratacion',
        tag: 'HIDRATACIÓN AM/PM',
        label: 'RUTINA 02',
        quote: '“Por fin un suero con ácido hialurónico que se absorbe al instante.”',
        pills: ['CAMILA', 'SUERO LAVANDA', 'ROSTRO'],
        img: 'images/editorial/hero-serum-lavanda.webp'
      },
      {
        prodId: 'sy-maquillaje-up',
        tag: 'WATERPROOF CR',
        label: 'RUTINA 03',
        quote: '“A prueba de lluvia, sudor y 12 horas seguidas sin retoques.”',
        pills: ['VALERIA', 'BASE UP+', 'WATERPROOF'],
        img: 'images/models/model-seytu-3.webp'
      },
      {
        prodId: 'sy-tonico-hidratante',
        tag: 'LIMPIEZA SUAVE',
        label: 'RUTINA 04',
        quote: '“El paso de 10 segundos que equilibró mi piel mixta.”',
        pills: ['LUCÍA', 'TÓNICO FACIAL', 'ALOE VERA'],
        img: 'images/models/model-seytu-1.webp'
      },
      {
        prodId: 'sy-crema-dia',
        tag: 'BARRERA DIARIA',
        label: 'RUTINA 05',
        quote: '“Hidratación ligera que protege sin dejar sensación grasosa.”',
        pills: ['ANDREA', 'CREMA DÍA', 'BOTÁNICO'],
        img: 'images/models/model-seytu-2.webp'
      },
      {
        prodId: 'sy-omniplus-gel',
        tag: 'PIEL SENSIBLE',
        label: 'RUTINA 06',
        quote: '“Calma, regenera e hidrata zonas sensibles con extractos herbales.”',
        pills: ['OMNIPLUS GEL', 'ALOE VERA', 'HERBAL'],
        img: 'images/models/model-seytu-4.webp'
      },
      {
        prodId: 'sy-labial-mate',
        tag: 'COLOR INTENSO',
        label: 'RUTINA 07',
        quote: '“Labial mate aterciopelado con vitamina E que no reseca.”',
        pills: ['MARIANA', 'LABIAL MATE', 'ARGÁN'],
        img: 'images/models/model-seytu-5.webp'
      },
      {
        prodId: 'sy-shampoo-especial',
        tag: 'ACABADO SEDA',
        label: 'RUTINA 08',
        quote: '“Textura luminosa pensada para el calor tropical de Costa Rica.”',
        pills: ['ELENA', 'CUIDADO DIARIO', 'SIN PARABENOS'],
        img: 'images/editorial/retrato-primer-2.webp'
      },
      {
        prodId: 'sy-suero-hidratacion',
        tag: 'PIEL RADIANTE',
        label: 'RUTINA 09',
        quote: '“Tu rutina limpia SEYTÚ armada en menos de 2 minutos.”',
        pills: ['MARSEY', '82 PRODUCTOS', 'ENVÍO 24H'],
        img: 'images/models/model-camila.webp'
      }
    ];

    varGrid.innerHTML = variations
      .map(
        (v, idx) => `
      <button type="button" class="var-tile ${idx === 0 ? 'active-tile' : ''}" data-vidx="${idx}">
        <img src="${v.img}" alt="${v.label}" width="220" height="230" />
      </button>
    `
      )
      .join('');

    let activeVarIdx = 0;
    let currentProdId = variations[0].prodId;

    function selectVariation(idx) {
      const v = variations[idx % variations.length];
      activeVarIdx = idx % variations.length;
      currentProdId = v.prodId;

      varFeatured.classList.add('swapping');
      varGrid.querySelectorAll('.var-tile').forEach((tile, i) => {
        tile.classList.toggle('active-tile', i === activeVarIdx);
      });

      // Highlight matching bottom switch pill
      const pills = document.querySelectorAll('.var-switch-pill');
      pills.forEach((p, i) => p.classList.toggle('active', i === activeVarIdx % pills.length));

      setTimeout(() => {
        varMainImg.src = v.img;
        varTagTop.textContent = v.tag;
        varHookLabel.textContent = v.label;
        varHookQuote.textContent = v.quote;
        varMiniPills.innerHTML = v.pills.map((t) => `<span>${t}</span>`).join('');
        varFeatured.classList.remove('swapping');
      }, 220);
    }

    // TRUE FLIP ANIMATION (750ms): tiles physically glide across the 3x3 grid
    // (some moving right, some left, some diagonally) exactly like Aurelle!
    let flipBusy = false;
    function shuffleGridTiles(shift) {
      if (flipBusy) return;
      flipBusy = true;
      const tiles = [...varGrid.querySelectorAll('.var-tile')];

      // 1. FIRST: measure current screen positions of all 9 tiles
      const firstRects = new Map(tiles.map((t) => [t, t.getBoundingClientRect()]));

      // 2. LAST: reorder DOM nodes with a visible multi-direction permutation
      const perm = [
        [2, 0, 1, 5, 3, 4, 8, 6, 7],
        [3, 4, 5, 6, 7, 8, 0, 1, 2],
        [1, 2, 0, 4, 5, 3, 7, 8, 6],
        [6, 7, 8, 0, 1, 2, 3, 4, 5],
        [4, 8, 0, 1, 2, 6, 7, 3, 5]
      ][shift % 5];

      const ordered = perm.map((idx) => tiles[idx]).filter(Boolean);
      ordered.forEach((t) => varGrid.appendChild(t));

      // 3. INVERT: place each tile back at its old position immediately
      ordered.forEach((t) => {
        const first = firstRects.get(t);
        const last = t.getBoundingClientRect();
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        t.style.transition = 'none';
        t.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });

      // Force layout reflow
      void varGrid.offsetWidth;

      // 4. PLAY: smoothly glide all 9 tiles to their new slots over 780ms
      ordered.forEach((t) => {
        t.style.transition = 'transform 780ms cubic-bezier(0.22, 1, 0.36, 1), border-color 350ms ease, box-shadow 350ms ease';
        t.style.transform = 'translate3d(0, 0, 0)';
      });

      setTimeout(() => {
        ordered.forEach((t) => {
          t.style.transition = '';
          t.style.transform = '';
        });
        flipBusy = false;
      }, 820);
    }

    varGrid.querySelectorAll('.var-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        selectVariation(Number(tile.dataset.vidx));
      });
    });

    varFeatured.addEventListener('click', () => openModalById(currentProdId));

    document.querySelectorAll('.var-switch-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const mode = Number(pill.dataset.mode);
        cycleStep += 1;
        selectVariation(mode);
        shuffleGridTiles(cycleStep);
      });
    });

    // Auto-cycle every 4.2 seconds (unhurried, clearly visible gliding motion)
    let varPaused = false;
    let cycleStep = 0;
    const varSection = document.getElementById('variaciones');
    varSection?.addEventListener('mouseenter', () => { varPaused = true; });
    varSection?.addEventListener('mouseleave', () => { varPaused = false; });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => {
        if (varPaused) return;
        cycleStep += 1;
        const nextIdx = cycleStep % variations.length;
        selectVariation(nextIdx);
        shuffleGridTiles(cycleStep);
      }, 4200);
    }
  }

  // Final split advisory form -> WhatsApp
  let selectedLine = 'Cuidado Facial';
  document.querySelectorAll('#wlPills .wl-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#wlPills .wl-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedLine = btn.dataset.line;
    });
  });
  document.getElementById('marseyLeadForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('wlName')?.value.trim() || 'Cliente';
    const city = document.getElementById('wlCity')?.value.trim() || 'Costa Rica';
    const goal = document.getElementById('wlGoal')?.value.trim() || 'Asesoría de rutina';
    const phone = data.meta.whatsapp || '50672161394';
    const msg = encodeURIComponent(
      `Hola Marsey! Soy ${name} (${city}). Me interesa la línea ${selectedLine}. Mi objetivo: ${goal}.`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener');
  });

  // Scroll-linked subtle parallax/scale on the Tablet + auto-highlight concept cards
  const tabletEl = document.querySelector('.tablet-frame');
  const conceptCards = [...document.querySelectorAll('.concept-card')];
  if (tabletEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const rect = tabletEl.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh && rect.bottom > 0) {
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const tilt = (0.5 - progress) * 7;
        const scale = 0.96 + Math.sin(progress * Math.PI) * 0.04;
        tabletEl.style.transform = `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }
    }, { passive: true });

    let cIdx = 0;
    setInterval(() => {
      conceptCards.forEach((c, i) => c.classList.toggle('highlight-step', i === cIdx));
      cIdx = (cIdx + 1) % conceptCards.length;
    }, 2600);
  }

  // Interactive Official SEYTÚ Magazine Flipbook (48 pages: pag-04..pag-51)
  const flipLeftImg = document.getElementById('flipLeftImg');
  const flipRightImg = document.getElementById('flipRightImg');
  const flipLeftWrap = document.getElementById('flipLeftWrap');
  const flipRightWrap = document.getElementById('flipRightWrap');
  const flipCounter = document.getElementById('flipCounter');
  const flipTabs = document.getElementById('flipTabs');

  if (flipLeftImg && flipRightImg && data.catalogo_paginas) {
    let spreadStart = 4; // 4..50 (even numbers)

    function renderSpread(targetPage) {
      let p = Math.max(4, Math.min(50, targetPage));
      if (p % 2 !== 0) p -= 1;
      spreadStart = p;
      const rightP = Math.min(51, p + 1);

      flipLeftWrap?.classList.add('turning');
      flipRightWrap?.classList.add('turning');
      setTimeout(() => {
        flipLeftImg.src = `images/catalogo/pag-${String(p).padStart(2, '0')}.webp`;
        flipRightImg.src = `images/catalogo/pag-${String(rightP).padStart(2, '0')}.webp`;
        if (flipCounter) flipCounter.textContent = `Páginas ${p} – ${rightP} de 51 (Guía Oficial SEYTÚ CR)`;
        flipLeftWrap?.classList.remove('turning');
        flipRightWrap?.classList.remove('turning');
      }, 180);
    }

    if (flipTabs && data.catalogo_secciones) {
      flipTabs.innerHTML = data.catalogo_secciones
        .map(
          (s, i) =>
            `<button type="button" class="flip-tab ${i === 0 ? 'active' : ''}" data-page="${s.pagina}">${s.nombre}</button>`
        )
        .join('');
      flipTabs.querySelectorAll('.flip-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          flipTabs.querySelectorAll('.flip-tab').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderSpread(Number(btn.dataset.page));
        });
      });
    }

    document.getElementById('flipPrevBtn')?.addEventListener('click', () => renderSpread(spreadStart - 2));
    document.getElementById('flipNextBtn')?.addEventListener('click', () => renderSpread(spreadStart + 2));
  }

  renderProducts();
})();
