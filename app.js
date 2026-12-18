/* ==========================================================================
   АРТ-СТУДИЯ «ДВЕРНОЙ & ОКОННЫЙ МИР» (Магнитогорск)
   Dark Luxury Interactive Engine:
   - Weighted Cursor Ring + Spotlight Card Borders + Magnetic Buttons
   - Scroll Progress Bar + Staggered Blur-In Reveals
   - Full-Bleed Hero Scene Switcher (Real VK Doors)
   - Showroom Macro Texture Loupe + Room Lighting Switcher (Day/Evening/Arch)
   - Asymmetric Bento Lookbook (16 Real VK Objects) + Dark Glass Lightbox
   - Model-Linked Configurator + Photo Upload + On-Demand Yandex Map
   ========================================================================== */

(() => {
  'use strict';

  const fmtRub = (n) => `${Math.round(n).toLocaleString('ru-RU')}\u00A0₽`;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const CHECK_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;

  if (!reducedMotion) document.documentElement.classList.add('js-anim');

  /* ------------------------------------------------------------------------
     0. 16 Verified Real Objects from vk.ru/dverielen
     ------------------------------------------------------------------------ */
  const WORKS = [
    {
      id: 'ili',
      cat: 'interior',
      catLabel: 'Эмаль · Фрамуга',
      title: 'Дверь «Или» с фрамугой',
      factory: 'Фабрика «Аэлита»',
      sub: 'Широкий проём с распашными остеклёнными полотнами и верхней фрамугой.',
      img: './img/vk/ili.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'enamel'
    },
    {
      id: 'infiniti',
      cat: 'interior',
      catLabel: 'Молдинг 6 мм',
      title: 'Коллекция «Инфинити»',
      factory: 'Фабрика «Аэлита»',
      sub: 'Т-образный алюминиевый молдинг 6 мм в золоте, чёрном или серебре.',
      img: './img/vk/infiniti.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'pvc'
    },
    {
      id: 'hidden',
      cat: 'interior',
      catLabel: 'Скрытый монтаж',
      title: 'Скрытая дверь «Аэлита»',
      factory: 'Фабрика «Аэлита»',
      sub: 'Короб скрытого монтажа заподлицо со стеной — полотно растворяется в интерьере.',
      img: './img/vk/hidden.jpg',
      price: 'Монтаж от 5 000 ₽',
      calcCat: 'interior',
      calcFinish: 'hidden'
    },
    {
      id: 'demand',
      cat: 'interior',
      catLabel: 'Фрезеровка · Молдинг',
      title: 'Коллекция «Дэманд»',
      factory: 'Фабрика «Аэлита»',
      sub: 'Графитовое полотно с фрезеровкой и тонким металлическим молдингом.',
      img: './img/vk/demand.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'pvc'
    },
    {
      id: 'sochi-panel',
      cat: 'panels',
      catLabel: 'Замена панели',
      title: 'Накладка «Сочи» и портал',
      factory: 'Внутренняя панель входной двери',
      sub: 'Обновление стальной двери без демонтажа коробки в цвет межкомнатных полотен.',
      img: './img/vk/sochi-panel.jpg',
      price: 'от 5 000 ₽',
      calcCat: 'panel',
      calcFinish: 'enamel'
    },
    {
      id: 'svetly',
      cat: 'entrance',
      catLabel: 'пос. Светлый',
      title: 'Две металл. двери и группа',
      factory: 'Реальный объект в пос. Светлый',
      sub: 'Комплексная установка двух металлических дверей и светлой входной группы.',
      img: './img/vk/svetly.jpg',
      price: 'от 18 000 ₽',
      calcCat: 'entrance',
      calcFinish: 'standard'
    },
    {
      id: 'thermo',
      cat: 'entrance',
      catLabel: 'Входная Термо',
      title: 'Входная дверь «Термо»',
      factory: 'Серия с терморазрывом',
      sub: 'Установлена в частном доме — защищает от промерзания в уральские морозы.',
      img: './img/vk/thermo.jpg',
      price: 'По проёму',
      calcCat: 'entrance',
      calcFinish: 'thermo'
    },
    {
      id: 'entrance-graphite',
      cat: 'entrance',
      catLabel: 'Металл · Графит',
      title: 'Входная металлическая',
      factory: 'Стандарт и нестандарт',
      sub: 'Геометрическая фрезеровка в цвете графит. Нестандартные размеры от 18 000 ₽.',
      img: './img/vk/entrance-graphite.jpg',
      price: 'от 18 000 ₽',
      calcCat: 'entrance',
      calcFinish: 'standard'
    },
    {
      id: 'imola1',
      cat: 'interior',
      catLabel: 'Шпон · Дуб',
      title: '«Имола 1», дуб янтарный',
      factory: 'Натуральный шпон',
      sub: 'Классическая филёнка с выраженной текстурой янтарного дуба.',
      img: './img/vk/imola1.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'veneer'
    },
    {
      id: 'milana',
      cat: 'interior',
      catLabel: 'Шпон · Орех',
      title: '«Милана», дуб и орех',
      factory: 'Дуб Капри и американский орех',
      sub: 'Радиальная раскладка натурального шпона для современных квартир.',
      img: './img/vk/milana.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'veneer'
    },
    {
      id: 'milana-double',
      cat: 'interior',
      catLabel: 'Инд. заказ',
      title: 'Двустворчатая «Милана»',
      factory: 'Американский орех',
      sub: 'Изготовлена по индивидуальному заказу покупателя в американском орехе.',
      img: './img/vk/milana-double.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'veneer'
    },
    {
      id: 'emma55',
      cat: 'interior',
      catLabel: 'Объект · Эмаль',
      title: '«Эмма 55», Мадлен белый',
      factory: 'Фабрика «Аэлита»',
      sub: 'Реальная установка белых полотен с доборами и наличниками под ключ.',
      img: './img/vk/emma55.jpg',
      price: 'Монтаж от 5 000 ₽',
      calcCat: 'interior',
      calcFinish: 'enamel',
      pos: 'center 35%'
    },
    {
      id: 'compact',
      cat: 'interior',
      catLabel: 'Дверь-книжка',
      title: '«Компакт», осина перламутр',
      factory: 'Складная система',
      sub: 'Стекло белый триплекс и три скрытые петли — экономит место в коридоре.',
      img: './img/vk/compact.jpg',
      price: 'По проёму',
      calcCat: 'interior',
      calcFinish: 'hidden'
    },
    {
      id: 'two-panels',
      cat: 'panels',
      catLabel: 'Замена панелей',
      title: 'Замена двух панелей',
      factory: 'Обновление входных дверей',
      sub: 'Замена декоративных накладок у одного клиента без снятия стальных коробок.',
      img: './img/vk/two-panels.jpg',
      price: 'от 5 000 ₽',
      calcCat: 'panel',
      calcFinish: 'veneer'
    },
    {
      id: 'balcony-roto',
      cat: 'windows',
      catLabel: 'Окна · Roto · Danke',
      title: 'Балконный блок с ламинацией',
      factory: 'Фурнитура Roto, подоконник Danke',
      sub: 'Двусторонняя ламинация под дерево и ручка Roto в матовом золоте.',
      img: './img/vk/balcony-roto.jpg',
      price: 'По замеру',
      calcCat: 'windows',
      calcFinish: 'enamel'
    },
    {
      id: 'veranda',
      cat: 'windows',
      catLabel: 'Остекление',
      title: 'Панорамная веранда',
      factory: 'Окна ПВХ и алюминий',
      sub: 'Остекление и отделка балконов евровагонкой, москитные сетки от 2 дней.',
      img: './img/vk/veranda.jpg',
      price: 'По замеру',
      calcCat: 'windows',
      calcFinish: 'enamel'
    }
  ];

  const WORK_BY_ID = Object.fromEntries(WORKS.map((w) => [w.id, w]));

  /* ------------------------------------------------------------------------
     1. Scroll Progress + Nav Glass State + Staggered Blur-In Reveals
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  const progressBar = document.getElementById('scrollProgressBar');
  const heroEl = document.getElementById('top');
  if (heroEl) requestAnimationFrame(() => heroEl.classList.add('is-ready'));

  const onScroll = () => {
    const y = window.scrollY || 0;
    if (siteNav) siteNav.classList.toggle('is-scrolled', y > 30);
    if (progressBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-shown');
          revObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => revObs.observe(el));
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-shown'));
  }

  /* ------------------------------------------------------------------------
     2. Weighted Cursor Ring + Spotlight Borders + Magnetic Buttons (Desktop)
     ------------------------------------------------------------------------ */
  if (finePointer && !reducedMotion) {
    const ring = document.getElementById('cursorRing');
    if (ring) {
      let cx = -100, cy = -100, tx = -100, ty = -100;
      window.addEventListener('pointermove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
        ring.classList.add('is-visible');
      }, { passive: true });
      window.addEventListener('pointerleave', () => ring.classList.remove('is-visible'));

      const interactiveSel = 'a, button, .stage-frame, .work-img-wrap, label[for]';
      document.addEventListener('pointerover', (e) => {
        if (e.target && e.target.closest(interactiveSel)) ring.classList.add('is-hover');
      });
      document.addEventListener('pointerout', (e) => {
        if (e.target && e.target.closest(interactiveSel)) ring.classList.remove('is-hover');
      });

      const tickCursor = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        requestAnimationFrame(tickCursor);
      };
      requestAnimationFrame(tickCursor);
    }

    // Spotlight border glow on .spot-card
    document.querySelectorAll('.spot-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });
    });

    // Subtle Magnetic Pull on Primary Gold Buttons
    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.14;
        const dy = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (burgerBtn && mobileDrawer) {
    const setDrawer = (open) => {
      mobileDrawer.classList.toggle('is-open', open);
      burgerBtn.setAttribute('aria-expanded', String(open));
      burgerBtn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burgerBtn.addEventListener('click', () => setDrawer(!mobileDrawer.classList.contains('is-open')));
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawer(false);
        burgerBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Full-Bleed Hero Scene Switcher
     ------------------------------------------------------------------------ */
  const HERO_SCENES = [
    { img: './img/door-modern.jpg', alt: 'Графитовая дверь с золотым молдингом в интерьере', pos: '62% center' },
    { img: './img/vk/ili.jpg', alt: 'Распашная дверь Или с фрамугой, фабрика Аэлита', pos: 'center 35%' },
    { img: './img/vk/hidden.jpg', alt: 'Скрытая дверь Аэлита в современном интерьере', pos: 'center 40%' },
    { img: './img/vk/sochi-panel.jpg', alt: 'Входная дверь с белой накладкой Сочи и порталом', pos: 'center 42%' }
  ];
  const heroBgImg = document.getElementById('heroBgImg');
  const sceneBtns = document.querySelectorAll('.scene-btn');

  sceneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.scene);
      const sc = HERO_SCENES[idx];
      if (!sc || !heroBgImg) return;
      heroBgImg.src = sc.img;
      heroBgImg.alt = sc.alt;
      heroBgImg.style.objectPosition = sc.pos;
      sceneBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Showroom: Series + Sub-Models + Macro Loupe + Lighting
     ------------------------------------------------------------------------ */
  const SERIES = {
    enamel: {
      factory: 'АЭЛИТА · «Или», «Эмма 55», «Мэрил 5» · ВФД',
      title: 'Неоклассика, эмаль и фрамуги',
      desc: 'Идеально гладкая матовая эмаль для стандартных и широких проёмов. Делаем распашные двустворчатые полотна, верхние фрамуги и телескопические доборы.',
      priceLabel: 'Подбор, замер и монтаж',
      priceVal: 'Монтаж от 5 000 ₽',
      variants: ['ili', 'emma55'],
      specs: [
        'Оформление широких проёмов с верхней фрамугой и стеклом сатинат',
        'Покрытие Мадлен белый, оттенки эмали и фрезеровка полотна',
        'При покупке от 1 межкомнатной двери — ручка в подарок',
        'Штатные установщики по Магнитогорску и посёлкам'
      ]
    },
    modern: {
      factory: 'АЭЛИТА · «Инфинити» и «Дэманд» · СОЮЗ',
      title: 'Графит и алюминиевый молдинг 6 мм',
      desc: 'Строгая современная геометрия с Т-образным молдингом 6 мм (золото, чёрный или серебро). Износостойкое покрытие не боится влаги и царапин.',
      priceLabel: 'Подбор, замер и монтаж',
      priceVal: 'Расчёт по проёму',
      variants: ['infiniti', 'demand'],
      specs: [
        'Т-образный алюминиевый молдинг 6 мм по всей высоте полотна',
        'Совместимы со скрытыми петлями и бесшумным магнитным замком',
        'Стойкая поверхность для квартир с детьми и животными',
        'Действуют сезонные скидки 10–20% и бесплатная доставка'
      ]
    },
    veneer: {
      factory: 'АЭЛИТА · «Имола 1», «Милана» · ВФД',
      title: 'Натуральный шпон: дуб и орех',
      desc: 'Живой тактильный рисунок дуба янтарного, дуба Капри и американского ореха, включая радиальную раскладку и двустворчатые полотна под заказ.',
      priceLabel: 'Подбор, замер и монтаж',
      priceVal: 'Расчёт по проёму',
      variants: ['imola1', 'milana', 'milana-double'],
      specs: [
        'Натуральный шпон: дуб янтарный, дуб Капри, американский орех',
        'Индивидуальные двустворчатые и нестандартные размеры полотен',
        'Доборы и наличники точно в оттенок выбранного шпона',
        'Наведите курсор на фото слева — лупа покажет текстуру вблизи'
      ]
    },
    hidden: {
      factory: 'АЭЛИТА · Скрытый короб и «Компакт»',
      title: 'Скрытые двери и складные книжки',
      desc: 'Полотна в алюминиевом коробе заподлицо со стеной под покраску или штукатурку, а также компактные двери-книжки на скрытых петлях.',
      priceLabel: 'Монтаж систем под ключ',
      priceVal: 'от 5 000 ₽',
      variants: ['hidden', 'compact'],
      specs: [
        'Короб скрытого монтажа — дверь полностью растворяется в стене',
        'Дверь-книжка «Компакт»: три скрытые петли и стекло триплекс белый',
        'Экономят площадь в узких коридорах и гардеробных',
        'Точный выездной замер и проверка геометрии проёма'
      ]
    },
    entrance: {
      factory: 'Металлические двери · Стандарт, Нестандарт, «Термо»',
      title: 'Входные двери и замена панелей',
      desc: 'Стальные двери нестандартных размеров от 18 000 ₽, тёплые двери «Термо» с терморазрывом для частных домов и замена внутренних накладок от 5 000 ₽.',
      priceLabel: 'Входные двери (нестандарт)',
      priceVal: 'от 18 000 ₽',
      variants: ['thermo', 'entrance-graphite', 'sochi-panel'],
      specs: [
        'Металлические входные двери нестандартных размеров — от 18 000 ₽',
        'Серия «Термо» с терморазрывом — не промерзают зимой в доме',
        'Замена внутренней панели (напр. «Сочи») без демонтажа коробки — от 5 000 ₽',
        'Есть бесплатная доставка и установка штатными мастерами'
      ]
    }
  };

  const srTabs = document.querySelectorAll('.sr-tab');
  const stageFrame = document.getElementById('stageFrame');
  const stageImg = document.getElementById('stageImg');
  const loupeLens = document.getElementById('loupeLens');
  const stageBadge = document.getElementById('stageBadge');
  const stageThumbs = document.getElementById('stageThumbs');
  const specFactory = document.getElementById('specFactory');
  const specTitle = document.getElementById('specTitle');
  const specDesc = document.getElementById('specDesc');
  const specList = document.getElementById('specList');
  const specPriceLbl = document.getElementById('specPriceLbl');
  const specPriceVal = document.getElementById('specPriceVal');
  const studioCalcBtn = document.getElementById('studioCalcBtn');
  const hwChips = document.querySelectorAll('.hw-chip');
  const hwSelected = document.getElementById('hwSelected');
  const lightBtns = document.querySelectorAll('.light-btn');

  let currentVariantId = 'ili';
  let currentHardware = 'Матовая латунь';

  const setStagePhoto = (workId) => {
    const w = WORK_BY_ID[workId];
    if (!w) return;
    currentVariantId = workId;
    if (stageImg) {
      stageImg.src = w.img;
      stageImg.alt = w.title;
      stageImg.style.objectPosition = w.pos || 'center center';
    }
    if (loupeLens) loupeLens.style.backgroundImage = `url('${w.img}')`;
    if (stageBadge) stageBadge.textContent = `Реальное фото · ${w.title}`;
    if (stageThumbs) {
      stageThumbs.querySelectorAll('.thumb-card').forEach((b) => {
        const active = b.dataset.vid === workId;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
  };

  const renderStudio = (key) => {
    const s = SERIES[key];
    if (!s) return;
    if (specFactory) specFactory.textContent = s.factory;
    if (specTitle) specTitle.textContent = s.title;
    if (specDesc) specDesc.textContent = s.desc;
    if (specPriceLbl) specPriceLbl.textContent = s.priceLabel;
    if (specPriceVal) specPriceVal.textContent = s.priceVal;
    if (specList) specList.innerHTML = s.specs.map((t) => `<li>${CHECK_SVG}<span>${t}</span></li>`).join('');
    if (stageThumbs) {
      stageThumbs.style.gridTemplateColumns = `repeat(${s.variants.length}, minmax(0, 1fr))`;
      stageThumbs.innerHTML = s.variants.map((vid) => {
        const w = WORK_BY_ID[vid];
        return `<button type="button" class="thumb-card" data-vid="${vid}" aria-pressed="false">
          <img src="${w.img}" alt="${w.title}" loading="lazy">
          <span>${w.title}</span>
        </button>`;
      }).join('');
      stageThumbs.querySelectorAll('.thumb-card').forEach((b) => {
        b.addEventListener('click', () => setStagePhoto(b.dataset.vid));
      });
    }
    setStagePhoto(s.variants[0]);

    srTabs.forEach((b) => {
      const active = b.dataset.series === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
  };

  srTabs.forEach((b) => b.addEventListener('click', () => renderStudio(b.dataset.series)));

  /* Lighting Atmosphere Switcher */
  lightBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const mode = btn.dataset.light || 'day';
      if (stageFrame) stageFrame.setAttribute('data-light', mode);
      lightBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* Macro Texture Loupe Lens */
  if (stageFrame && loupeLens && finePointer) {
    stageFrame.addEventListener('pointermove', (e) => {
      if (e.target.closest('.stage-bar')) {
        loupeLens.classList.remove('is-active');
        return;
      }
      const r = stageFrame.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const px = (x / r.width) * 100;
      const py = (y / r.height) * 100;
      loupeLens.style.left = `${x - 82}px`;
      loupeLens.style.top = `${y - 82}px`;
      loupeLens.style.backgroundSize = `${r.width * 2.15}px ${r.height * 2.15}px`;
      loupeLens.style.backgroundPosition = `${px}% ${py}%`;
      loupeLens.classList.add('is-active');
    });
    stageFrame.addEventListener('pointerleave', () => loupeLens.classList.remove('is-active'));
  }

  if (stageFrame) {
    stageFrame.addEventListener('click', (e) => {
      if (e.target.closest('.stage-bar')) return;
      openLightbox(currentVariantId);
    });
  }

  hwChips.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentHardware = btn.dataset.hw || 'Матовая латунь';
      if (hwSelected) hwSelected.textContent = currentHardware;
      hwChips.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateCalcUI();
    });
  });

  if (studioCalcBtn) {
    studioCalcBtn.addEventListener('click', () => selectWorkForCalc(currentVariantId));
  }

  /* ------------------------------------------------------------------------
     6. Asymmetric Bento Lookbook (16 Real VK Objects) + Dark Glass Lightbox
     ------------------------------------------------------------------------ */
  const bentoGrid = document.getElementById('bentoGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let activeFilter = 'all';

  const renderLookbook = () => {
    if (!bentoGrid) return;
    const list = activeFilter === 'all' ? WORKS : WORKS.filter((w) => w.cat === activeFilter);
    bentoGrid.classList.toggle('is-editorial', activeFilter === 'all');
    bentoGrid.innerHTML = list.map((w) => `
      <article class="work-tile">
        <div class="work-img-wrap" data-open-lb="${w.id}" role="button" tabindex="0" aria-label="Открыть фото: ${w.title}">
          <img src="${w.img}" alt="${w.title}" loading="lazy" style="${w.pos ? `object-position:${w.pos}` : ''}">
          <span class="work-tag mono">${w.catLabel}</span>
        </div>
        <div class="work-body">
          <div>
            <h3 class="work-title">${w.title}</h3>
            <p class="work-desc">${w.sub}</p>
          </div>
          <div class="work-foot">
            <span class="work-price mono">${w.price}</span>
            <a class="work-pick-btn" href="#calculator" data-pick-work="${w.id}">В расчёт →</a>
          </div>
        </div>
      </article>
    `).join('');

    bentoGrid.querySelectorAll('[data-open-lb]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(el.dataset.openLb));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(el.dataset.openLb); }
      });
    });
    bentoGrid.querySelectorAll('[data-pick-work]').forEach((a) => {
      a.addEventListener('click', () => selectWorkForCalc(a.dataset.pickWork));
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderLookbook();
    });
  });

  /* Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbPrice = document.getElementById('lbPrice');
  const lbCalcBtn = document.getElementById('lbCalcBtn');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let lbIndex = 0;

  const updateLightbox = () => {
    const w = WORKS[lbIndex];
    if (!w) return;
    if (lbImg) { lbImg.src = w.img; lbImg.alt = w.title; }
    if (lbCat) lbCat.textContent = `${w.factory} · ${lbIndex + 1} / ${WORKS.length}`;
    if (lbTitle) lbTitle.textContent = w.title;
    if (lbDesc) lbDesc.textContent = w.sub;
    if (lbPrice) lbPrice.textContent = w.price;
  };

  const openLightbox = (workId) => {
    const idx = WORKS.findIndex((w) => w.id === workId);
    lbIndex = idx >= 0 ? idx : 0;
    updateLightbox();
    if (lightbox) {
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => { lbIndex = (lbIndex - 1 + WORKS.length) % WORKS.length; updateLightbox(); });
  if (lbNext) lbNext.addEventListener('click', () => { lbIndex = (lbIndex + 1) % WORKS.length; updateLightbox(); });
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + WORKS.length) % WORKS.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % WORKS.length; updateLightbox(); }
  });
  if (lbCalcBtn) {
    lbCalcBtn.addEventListener('click', () => {
      const w = WORKS[lbIndex];
      closeLightbox();
      if (w) selectWorkForCalc(w.id);
    });
  }

  /* ------------------------------------------------------------------------
     7. Model-Linked Live Configurator (Zero Fabricated Prices)
     ------------------------------------------------------------------------ */
  const state = {
    category: 'interior',
    finish: 'enamel',
    entType: 'standard',
    qty: 3,
    install: true,
    nonstandard: false,
    pickedWorkId: null,
    photos: []
  };

  const FINISH_LABELS = {
    enamel: 'Матовая эмаль (Аэлита, ВФД)',
    pvc: 'Молдинг 6 мм (Инфинити, Дэманд)',
    veneer: 'Натуральный шпон (Имола, Милана)',
    hidden: 'Скрытая дверь / книжка Компакт'
  };

  const pickedBar = document.getElementById('pickedBar');
  const pickedImg = document.getElementById('pickedImg');
  const pickedName = document.getElementById('pickedName');
  const pickedClear = document.getElementById('pickedClear');

  const catBtns = document.querySelectorAll('[data-cat]');
  const finishBlock = document.getElementById('finishBlock');
  const entranceBlock = document.getElementById('entranceBlock');
  const qtyBlock = document.getElementById('qtyBlock');
  const qtyVal = document.getElementById('qtyVal');
  const finishBtns = document.querySelectorAll('[data-finish]');
  const entBtns = document.querySelectorAll('[data-ent]');
  const installToggle = document.getElementById('installToggle');
  const nonstdToggle = document.getElementById('nonstdToggle');

  const sumTotal = document.getElementById('sumTotal');
  const sumSub = document.getElementById('sumSub');
  const sumLines = document.getElementById('sumLines');
  const clientNote = document.getElementById('clientNote');
  const vkSendBtn = document.getElementById('vkSendBtn');
  const copyCalcBtn = document.getElementById('copyCalcBtn');
  const copyToast = document.getElementById('copyToast');
  const photoInput = document.getElementById('photoInput');
  const photoPreviews = document.getElementById('photoPreviews');

  const selectWorkForCalc = (workId) => {
    const w = WORK_BY_ID[workId];
    if (!w) return;
    state.pickedWorkId = workId;
    state.category = w.calcCat;
    if (w.calcCat === 'interior') state.finish = w.calcFinish;
    if (w.calcCat === 'entrance') state.entType = w.calcFinish;
    updateCalcUI();
  };

  if (pickedClear) pickedClear.addEventListener('click', () => { state.pickedWorkId = null; updateCalcUI(); });

  const buildSummary = () => {
    const lines = [];
    let headline = 'Точный расчёт по каталогу';
    let subline = 'Замер и образцы в салоне на ул. Ленинградской, 6';

    if (state.pickedWorkId && WORK_BY_ID[state.pickedWorkId]) {
      lines.push({ k: 'Выбранная модель', v: WORK_BY_ID[state.pickedWorkId].title });
    }

    if (state.category === 'interior') {
      lines.push({ k: 'Направление', v: 'Межкомнатные двери' });
      lines.push({ k: 'Покрытие', v: FINISH_LABELS[state.finish].split(' (')[0] });
      lines.push({ k: 'Количество проёмов', v: `${state.qty}\u00A0шт.` });
      lines.push({ k: 'Ручка в подарок', v: currentHardware });
      if (state.install) lines.push({ k: 'Установка под ключ', v: 'от 5 000 ₽' });
      if (state.nonstandard) lines.push({ k: 'Нестандартный проём', v: 'учтём на замере' });
      headline = state.install ? 'По каталогу + монтаж от 5 000 ₽' : 'Расчёт по проёму';
      subline = 'Акция: ручка в подарок от 1 двери · скидки 10–20%';
    } else if (state.category === 'entrance') {
      const isThermo = state.entType === 'thermo';
      const installCost = state.install ? 5000 : 0;
      lines.push({ k: 'Входная дверь', v: isThermo ? 'Серия «Термо» (дом)' : 'Металлическая (нестандарт)' });
      lines.push({ k: 'Основа', v: isThermo ? 'по размеру и отделке' : 'от 18 000 ₽' });
      lines.push({ k: 'Фурнитура / панель', v: currentHardware });
      if (state.install) lines.push({ k: 'Монтаж под ключ', v: 'от 5 000 ₽' });
      if (state.nonstandard) lines.push({ k: 'Нестандартный размер', v: 'изготовим по проёму' });
      headline = isThermo
        ? (state.install ? 'По проёму + монтаж от 5 000 ₽' : 'Расчёт по проёму')
        : `от ${fmtRub(18000 + installCost)}`;
      subline = 'Нестандартные размеры · есть бесплатная доставка';
    } else if (state.category === 'panel') {
      const count = Math.max(1, Math.min(state.qty, 3));
      lines.push({ k: 'Услуга', v: 'Замена панели входной двери' });
      lines.push({ k: 'Количество панелей', v: `${count}\u00A0шт.` });
      headline = `от ${fmtRub(5000 * count)}`;
      subline = 'Без демонтажа стальной коробки · подбор в цвет дверей';
    } else {
      lines.push({ k: 'Направление', v: 'Окна ПВХ / балкон / веранда' });
      lines.push({ k: 'Количество конструкций', v: `${state.qty}\u00A0шт.` });
      lines.push({ k: 'Комплектация', v: 'Roto · Danke' });
      if (state.install) lines.push({ k: 'Монтаж и отделка', v: 'под ключ' });
      headline = 'Расчёт после замера';
      subline = 'Окна с ламинацией, балконы евровагонкой, москитные сетки от 2 дней';
    }

    return { lines, headline, subline };
  };

  const buildOrderText = () => {
    const { lines, headline } = buildSummary();
    const out = [
      'Здравствуйте! Заявка с сайта «Дверной & Оконный мир» (Магнитогорск):',
      ...lines.map((l) => `• ${l.k}: ${l.v}`),
      `• Ориентир: ${headline}`
    ];
    const note = clientNote ? clientNote.value.trim() : '';
    if (note) out.push(`• Адрес / комментарий: ${note}`);
    if (state.photos.length) out.push(`• Фото проёма: ${state.photos.length} шт. (пришлю в чат)`);
    return out.join('\n');
  };

  const updateCalcUI = () => {
    if (pickedBar) {
      const w = state.pickedWorkId ? WORK_BY_ID[state.pickedWorkId] : null;
      pickedBar.classList.toggle('is-visible', Boolean(w));
      if (w && pickedImg && pickedName) {
        pickedImg.src = w.img;
        pickedImg.alt = w.title;
        pickedName.textContent = w.title;
      }
    }

    catBtns.forEach((b) => {
      const active = b.dataset.cat === state.category;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    if (finishBlock) finishBlock.style.display = state.category === 'interior' ? 'block' : 'none';
    if (entranceBlock) entranceBlock.style.display = state.category === 'entrance' ? 'block' : 'none';
    if (qtyBlock) qtyBlock.style.display = state.category === 'entrance' ? 'none' : 'flex';
    if (qtyVal) qtyVal.textContent = String(state.qty);

    finishBtns.forEach((b) => {
      const active = b.dataset.finish === state.finish;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    entBtns.forEach((b) => {
      const active = b.dataset.ent === state.entType;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    if (installToggle) {
      installToggle.classList.toggle('is-active', state.install);
      installToggle.setAttribute('aria-pressed', String(state.install));
      installToggle.textContent = state.install ? 'Включено' : 'Без монтажа';
    }
    if (nonstdToggle) {
      nonstdToggle.classList.toggle('is-active', state.nonstandard);
      nonstdToggle.setAttribute('aria-pressed', String(state.nonstandard));
      nonstdToggle.textContent = state.nonstandard ? 'Да' : 'Стандарт';
    }

    const { lines, headline, subline } = buildSummary();
    if (sumTotal) sumTotal.textContent = headline;
    if (sumSub) sumSub.textContent = subline;
    if (sumLines) {
      sumLines.innerHTML = lines.map((l) => `<div class="sum-line"><span>${l.k}</span><strong>${l.v}</strong></div>`).join('');
    }
  };

  catBtns.forEach((b) => b.addEventListener('click', () => { state.category = b.dataset.cat; updateCalcUI(); }));
  finishBtns.forEach((b) => b.addEventListener('click', () => { state.finish = b.dataset.finish; updateCalcUI(); }));
  entBtns.forEach((b) => b.addEventListener('click', () => { state.entType = b.dataset.ent; updateCalcUI(); }));

  document.querySelectorAll('[data-qty-dir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.qty = Math.max(1, Math.min(12, state.qty + Number(btn.dataset.qtyDir)));
      updateCalcUI();
    });
  });

  if (installToggle) installToggle.addEventListener('click', () => { state.install = !state.install; updateCalcUI(); });
  if (nonstdToggle) nonstdToggle.addEventListener('click', () => { state.nonstandard = !state.nonstandard; updateCalcUI(); });

  document.querySelectorAll('[data-jump-cat]').forEach((link) => {
    link.addEventListener('click', () => { state.category = link.dataset.jumpCat; updateCalcUI(); });
  });

  /* Photo upload */
  const renderPhotos = () => {
    if (!photoPreviews) return;
    photoPreviews.innerHTML = '';
    state.photos.forEach((item, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'photo-thumb';
      const img = document.createElement('img');
      img.src = item.url;
      img.alt = `Фото проёма ${idx + 1}`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'photo-thumb-del';
      del.setAttribute('aria-label', `Удалить фото ${idx + 1}`);
      del.textContent = '×';
      del.addEventListener('click', () => {
        URL.revokeObjectURL(item.url);
        state.photos.splice(idx, 1);
        renderPhotos();
      });
      wrap.appendChild(img);
      wrap.appendChild(del);
      photoPreviews.appendChild(wrap);
    });
  };

  if (photoInput) {
    photoInput.addEventListener('change', () => {
      const files = Array.from(photoInput.files || []).slice(0, 4 - state.photos.length);
      files.forEach((f) => {
        if (!f.type.startsWith('image/')) return;
        state.photos.push({ file: f, url: URL.createObjectURL(f) });
      });
      photoInput.value = '';
      renderPhotos();
    });
  }

  let toastTimer = null;
  const showToast = (msg) => {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => copyToast.classList.remove('is-visible'), 4500);
  };

  const copyText = async (txt) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  };

  if (vkSendBtn) {
    vkSendBtn.addEventListener('click', async () => {
      const ok = await copyText(buildOrderText());
      showToast(ok ? 'Заявка скопирована — вставьте её в диалог ВКонтакте (Ctrl+V).' : 'Открываю диалог ВКонтакте.');
    });
  }
  if (copyCalcBtn) {
    copyCalcBtn.addEventListener('click', async () => {
      const ok = await copyText(buildOrderText());
      showToast(ok ? 'Текст заявки скопирован в буфер обмена.' : 'Скопируйте параметры вручную или позвоните в салон.');
    });
  }

  /* On-Demand Interactive Yandex Map */
  const loadMapBtn = document.getElementById('loadMapBtn');
  const mapIframeWrap = document.getElementById('mapIframeWrap');
  if (loadMapBtn && mapIframeWrap) {
    loadMapBtn.addEventListener('click', () => {
      if (!mapIframeWrap.querySelector('iframe')) {
        const iframe = document.createElement('iframe');
        iframe.title = 'Салон Дверной и Оконный мир — г. Магнитогорск, ул. Ленинградская, 6';
        iframe.loading = 'lazy';
        iframe.src = 'https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%B0%D0%B3%D0%BD%D0%B8%D1%82%D0%BE%D0%B3%D0%BE%D1%80%D1%81%D0%BA%2C%20%D1%83%D0%BB.%20%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D0%BA%D0%B0%D1%8F%2C%206&z=16';
        mapIframeWrap.appendChild(iframe);
      }
      mapIframeWrap.classList.add('is-loaded');
    });
  }

  /* Init */
  renderStudio('enamel');
  renderLookbook();
  updateCalcUI();
})();
