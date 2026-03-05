(() => {
  'use strict';

  const LANG_KEY = 'portfolio_lang';
  const state = {
    lang: 'en',
    baselineCaptured: false,
    typingTimer: 0,
    typingEl: null,
    baseline: {
      dataKeys: {},
      services: {},
      text: {},
      heroProfile: [],
      footer: []
    }
  };

  const arabic = {
    dataKeys: {
      'nav.about': 'نبذة',
      'nav.skills': 'المهارات',
      'nav.services': 'الخدمات',
      'nav.assistant': 'المساعد الذكي',
      'nav.features': 'المزايا',
      'nav.metrics': 'المؤشرات',
      'nav.contact': 'التواصل',
      'skills.eyebrow': 'المهارات التقنية',
      'skills.title': 'حزمة هندسية عالية الأداء',
      'skills.languages': 'لغات البرمجة',
      'skills.tools': 'الأدوات والتقنيات',
      'skills.specializations': 'التخصصات',
      'skills.secureWeb': 'هندسة ويب آمنة',
      'skills.aiWorkflows': 'دمج تدفقات الذكاء الاصطناعي',
      'skills.cyber': 'معمارية بأولوية للأمن السيبراني',
      'metrics.eyebrow': 'مؤشرات الأثر',
      'metrics.title': 'نتائج تنفيذ قابلة للقياس',
      'metrics.projects': 'المشاريع المنجزة',
      'metrics.performance': 'أنظمة محسّنة الأداء',
      'metrics.secure': 'هياكل آمنة',
      'metrics.satisfaction': 'رضا العملاء (%)'
    },
    text: {
      '.hero .eyebrow': 'طرابلس، ليبيا | هندسة أنظمة آمنة',
      '.hero-title': 'مهندس برمجيات | مطور ويب وتطبيقات | شغوف بالذكاء الاصطناعي والأمن السيبراني',
      '.hero-actions .primary-btn': 'عرض الخدمات',
      '.hero-actions .secondary-btn': 'وظّفني',
      '.hero-actions .ghost-btn': 'تحميل السيرة الذاتية',
      '.hero-contact a:first-child': 'مراسلة عبر Gmail',
      '.hero-contact a:last-child': 'تواصل عبر واتساب',
      '.hero-panel h2': 'الملف الهندسي',
      '#about .section-heading .eyebrow': 'نبذة',
      '#about .section-heading h2': 'هندسة أنظمة رقمية آمنة وقابلة للتوسع',
      '#about .about-copy p:nth-of-type(1)': 'أنا يوسف الساعدي، مهندس برمجيات ومطور ويب وتطبيقات، أركز على بناء منتجات رقمية آمنة وقابلة للتوسع وذكية. يجمع عملي بين هندسة ويب حديثة وتجربة مستخدم دقيقة وممارسات أمن سيبراني عملية.',
      '#about .about-copy p:nth-of-type(2)': 'أصمم وأنفذ حلولاً بمستوى مؤسسي مع تركيز صارم على القابلية للصيانة والأداء وثقة المستخدم، من واجهات احترافية إلى تدفقات تطبيقية منظمة بعمق.',
      '#services .section-heading .eyebrow': 'الخدمات الاحترافية',
      '#services .section-heading h2': 'حزمة خدمات تفاعلية فاخرة',
      '#contact .section-heading .eyebrow': 'التواصل',
      '#contact .section-heading h2': 'لنقم ببناء منتج رقمي آمن',
      '#contact .contact-card:nth-child(1) h3': 'البريد الإلكتروني',
      '#contact .contact-card:nth-child(2) h3': 'واتساب',
      '#contact .contact-card:nth-child(3) h3': 'الموقع',
      '#contact .contact-card:nth-child(3) .mono': 'متاح للمشاريع المحلية والعمل عن بُعد',
      '#interface .section-heading .eyebrow': 'واجهة ثنائية النمط',
      '#interface .section-heading h2': 'وضع فاخر + طرفية سيبرانية مخفية',
      '#openTerminal': 'الدخول إلى الطرفية',
      '.mode-hint': 'اختصار مخفي: Ctrl + Shift + Y',
      '#workflow .section-heading .eyebrow': 'مسار توظيف ذكي',
      '#workflow .section-heading h2': 'من الفكرة إلى الإنتاج',
      '#workflow .workflow-cta': 'ابدأ ملخص المشروع',
      '#advanced .section-heading .eyebrow': 'مزايا متقدمة',
      '#advanced .section-heading h2': 'عرض تفاعلي بمستوى مؤسسي',
      '.site-footer p:nth-child(2)': 'يتوفر وضع الطرفية المخفي عبر اختصار لوحة المفاتيح.'
    },
    heroProfile: [
      { label: 'التركيز:', value: 'بنى برمجية متكاملة وآمنة' },
      { label: 'التنفيذ:', value: 'تطبيقات ويب عالية الأداء' },
      { label: 'المجال:', value: 'أتمتة مدعومة بالذكاء الاصطناعي والأمن السيبراني' },
      { label: 'الإطلاق:', value: 'جاهز للنشر على GitHub Pages وNetlify' }
    ],
    typingLines: ['مرحباً، أنا يوسف الساعدي.', 'أبني أنظمة رقمية آمنة وذكية وعالية الأداء.'],
    serviceToggleClosed: 'عرض النطاق التقني',
    serviceToggleOpen: 'إخفاء النطاق التقني',
    orderNow: 'اطلب الآن',
    copy: 'نسخ',
    copyEmail: 'نسخ البريد',
    copyPhone: 'نسخ الرقم',
    copied: 'تم النسخ',
    copyFailed: 'فشل النسخ',
    navMenu: 'القائمة',
    toggleLabel: 'EN',
    services: {
      'website-design': {
        title: 'تصميم مواقع احترافية',
        description: 'مواقع متجاوبة فاخرة مصممة للسرعة والثقة والتحويل.',
        details: 'بنية HTML دلالية، ونظام CSS عالي الأداء، وتجربة استخدام تراعي الوصول، وهيكلة موجهة للتحويل.'
      },
      'software-dev': {
        title: 'تطوير برمجيات مخصصة',
        description: 'أنظمة برمجية مخصصة لتشغيل الأعمال والأتمتة والتحول الرقمي.',
        details: 'نمذجة نطاق الأعمال، وبنية JavaScript معيارية، ومنطق تدفقات آمن، وتصميم قابل للتوسع.'
      },
      uiux: {
        title: 'تصميم واجهات وتجربة مستخدم للويب والتطبيقات',
        description: 'أنظمة UI/UX متقدمة لمنتجات الويب والهواتف.',
        details: 'تحليل تدفقات الاستخدام، وبناء هرميات مكونات، وحالات تفاعل محسنة للاستخدام المؤسسي.'
      },
      'qr-systems': {
        title: 'أنظمة توليد QR Code',
        description: 'حلول QR موجهة للعملاء والعمليات للمنتجات والفعاليات والوصول الآمن.',
        details: 'واجهات توليد ديناميكية، ومنطق ترميز مضبوط، وتكامل تشغيلي قابل للتتبع.'
      },
      'business-card': {
        title: 'تصميم كروت أعمال',
        description: 'تصميم بطاقات هوية احترافية بطابع عصري جاهز للطباعة.',
        details: 'تكوين بصري قائم على الطباعة، وتخطيطات آمنة للطباعة، ووضوح قوي للهوية البصرية.'
      },
      'clinic-systems': {
        title: 'أنظمة إدارة العيادات',
        description: 'حلول رقمية لإدارة المواعيد والسجلات وتحسين كفاءة التشغيل.',
        details: 'واجهات طبية منظمة، ومنطق أدوار واضح، وأدوات تشغيل يومية موثوقة.'
      },
      'pos-systems': {
        title: 'أنظمة نقاط البيع (كاشير)',
        description: 'أنظمة كاشير قوية لإدارة المبيعات والمخزون وتتبع العمليات.',
        details: 'واجهة دفع سريعة، وتزامن للمخزون، ولوحات تقارير تدعم اتخاذ القرار.'
      },
      'digital-solutions': {
        title: 'حلول رقمية مخصصة للأعمال',
        description: 'تحويل أفكار الأعمال إلى منتجات رقمية متكاملة باحترافية.',
        details: 'اكتشاف المنتج، وتخطيط خارطة الطريق، وخطة تنفيذ دقيقة مع جودة عالية.'
      }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    detachLegacyHandlers();
    captureBaseline();
    initTypingElement();
    setupLanguage();
    setupServiceToggles();
    setupCopyButtons();
    setupSkillBars();
    setupCounters();
    setupServiceTilt();
    setupNeuralCanvas();
    setupParticles();
    setupCustomCursor();
    optimizeMedia();
  });

  function detachLegacyHandlers() {
    replaceNodes('.service-toggle');
    replaceNodes('.copy-btn');
  }

  function replaceNodes(selector) {
    document.querySelectorAll(selector).forEach((node) => {
      const clone = node.cloneNode(true);
      node.replaceWith(clone);
    });
  }

  function captureBaseline() {
    if (state.baselineCaptured) return;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) state.baseline.dataKeys[key] = node.textContent.trim();
    });

    const selectors = [
      '.hero .eyebrow', '.hero-title', '.hero-actions .primary-btn', '.hero-actions .secondary-btn', '.hero-actions .ghost-btn',
      '.hero-contact a:first-child', '.hero-contact a:last-child', '.hero-panel h2', '#about .section-heading .eyebrow',
      '#about .section-heading h2', '#about .about-copy p:nth-of-type(1)', '#about .about-copy p:nth-of-type(2)',
      '#services .section-heading .eyebrow', '#services .section-heading h2', '#contact .section-heading .eyebrow',
      '#contact .section-heading h2', '#contact .contact-card:nth-child(1) h3', '#contact .contact-card:nth-child(2) h3',
      '#contact .contact-card:nth-child(3) h3', '#contact .contact-card:nth-child(3) .mono', '#interface .section-heading .eyebrow',
      '#interface .section-heading h2', '#openTerminal', '.mode-hint', '#workflow .section-heading .eyebrow',
      '#workflow .section-heading h2', '#workflow .workflow-cta', '#advanced .section-heading .eyebrow',
      '#advanced .section-heading h2', '.site-footer p:nth-child(2)'
    ];

    selectors.forEach((selector) => {
      const node = document.querySelector(selector);
      if (node) state.baseline.text[selector] = node.textContent.trim();
    });

    document.querySelectorAll('.service-card').forEach((card) => {
      const key = card.getAttribute('data-service');
      if (!key) return;
      state.baseline.services[key] = {
        title: card.querySelector('h3')?.textContent?.trim() || '',
        description: card.querySelector(':scope > p')?.textContent?.trim() || '',
        details: card.querySelector('.service-details')?.textContent?.trim() || ''
      };
    });

    document.querySelectorAll('.hero-panel li').forEach((li) => {
      const label = li.querySelector('span')?.textContent?.trim() || '';
      const full = li.textContent?.trim() || '';
      state.baseline.heroProfile.push({ label, value: full.replace(label, '').trim() });
    });

    document.querySelectorAll('.site-footer p').forEach((p) => state.baseline.footer.push(p.textContent.trim()));

    state.baselineCaptured = true;
  }

  function setupLanguage() {
    const toggle = document.getElementById('languageToggle');
    const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    const saved = localStorage.getItem(LANG_KEY);
    const detected = saved === 'ar' || saved === 'en' ? saved : (browserLang.toLowerCase().startsWith('ar') ? 'ar' : 'en');
    applyLanguage(detected, true);

    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const next = state.lang === 'en' ? 'ar' : 'en';
      applyLanguage(next, false);
    });
  }

  function applyLanguage(lang, initial) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    localStorage.setItem(LANG_KEY, state.lang);

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    if (!initial) {
      document.body.classList.add('lang-switching');
      window.setTimeout(() => document.body.classList.remove('lang-switching'), 260);
    }

    restoreEnglish();
    if (state.lang === 'ar') applyArabic();

    applyServiceToggleLabels();
    applyCopyButtonLabels();
    startTyping();

    const menu = document.getElementById('mobileNavToggle');
    if (menu) {
      menu.textContent = state.lang === 'ar' ? arabic.navMenu : 'Menu';
      menu.setAttribute('aria-label', menu.textContent);
    }

    const toggle = document.getElementById('languageToggle');
    if (toggle) {
      toggle.textContent = state.lang === 'ar' ? arabic.toggleLabel : 'AR';
    }
  }

  function restoreEnglish() {
    Object.entries(state.baseline.dataKeys).forEach(([key, value]) => {
      const node = document.querySelector(`[data-i18n="${key}"]`);
      if (node) node.textContent = value;
    });

    Object.entries(state.baseline.text).forEach(([selector, value]) => {
      const node = document.querySelector(selector);
      if (node) node.textContent = value;
    });

    document.querySelectorAll('.service-card').forEach((card) => {
      const key = card.getAttribute('data-service');
      const payload = key ? state.baseline.services[key] : null;
      if (!payload) return;
      const title = card.querySelector('h3');
      const desc = card.querySelector(':scope > p');
      const details = card.querySelector('.service-details');
      const order = card.querySelector('.order-btn');
      if (title) title.textContent = payload.title;
      if (desc) desc.textContent = payload.description;
      if (details) details.textContent = payload.details;
      if (order) order.textContent = 'Order Now';
    });

    applyHeroProfile(state.baseline.heroProfile);
    setCopyButtons('Copy', 'Copy Email', 'Copy Phone');
  }

  function applyArabic() {
    Object.entries(arabic.dataKeys).forEach(([key, value]) => {
      const node = document.querySelector(`[data-i18n="${key}"]`);
      if (node) node.textContent = value;
    });

    Object.entries(arabic.text).forEach(([selector, value]) => {
      const node = document.querySelector(selector);
      if (node) node.textContent = value;
    });

    applyHeroProfile(arabic.heroProfile);

    document.querySelectorAll('.service-card').forEach((card) => {
      const key = card.getAttribute('data-service');
      const payload = key ? arabic.services[key] : null;
      if (!payload) return;
      const title = card.querySelector('h3');
      const desc = card.querySelector(':scope > p');
      const details = card.querySelector('.service-details');
      const order = card.querySelector('.order-btn');
      if (title) title.textContent = payload.title;
      if (desc) desc.textContent = payload.description;
      if (details) details.textContent = payload.details;
      if (order) order.textContent = arabic.orderNow;
    });

    setCopyButtons(arabic.copy, arabic.copyEmail, arabic.copyPhone);
  }

  function applyHeroProfile(items) {
    const rows = document.querySelectorAll('.hero-panel li');
    rows.forEach((row, index) => {
      const item = items[index];
      if (!item) return;
      row.textContent = '';
      const span = document.createElement('span');
      span.textContent = item.label;
      row.appendChild(span);
      row.append(` ${item.value}`);
    });
  }

  function initTypingElement() {
    const old = document.getElementById('typingText');
    if (!old) return;
    const replacement = old.cloneNode(false);
    old.replaceWith(replacement);
    state.typingEl = replacement;
  }

  function startTyping() {
    if (!state.typingEl) return;
    if (state.typingTimer) window.clearTimeout(state.typingTimer);

    const lines = state.lang === 'ar'
      ? arabic.typingLines
      : ["Hi, I'm Yosef Elsead.", 'I build secure, intelligent, and high-performance digital systems.'];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.typingEl.textContent = lines[0];
      return;
    }

    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const line = lines[lineIndex];
      state.typingEl.textContent = line.slice(0, charIndex);

      if (!deleting && charIndex < line.length) {
        charIndex += 1;
        state.typingTimer = window.setTimeout(tick, 52);
        return;
      }
      if (!deleting) {
        deleting = true;
        state.typingTimer = window.setTimeout(tick, 1200);
        return;
      }
      if (charIndex > 0) {
        charIndex -= 1;
        state.typingTimer = window.setTimeout(tick, 30);
        return;
      }
      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
      state.typingTimer = window.setTimeout(tick, 250);
    };

    tick();
  }

  function setupServiceToggles() {
    document.querySelectorAll('.service-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const detailsId = btn.getAttribute('aria-controls');
        const details = detailsId ? document.getElementById(detailsId) : null;
        if (!details) return;
        const next = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(next));
        details.hidden = !next;
        btn.closest('.service-card')?.classList.toggle('open', next);
        applyServiceToggleLabels();
      });
    });
    applyServiceToggleLabels();
  }

  function applyServiceToggleLabels() {
    document.querySelectorAll('.service-toggle').forEach((btn) => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      if (state.lang === 'ar') {
        btn.textContent = expanded ? arabic.serviceToggleOpen : arabic.serviceToggleClosed;
      } else {
        btn.textContent = expanded ? 'Hide technical scope' : 'View technical scope';
      }
    });
  }

  function setupCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy') || document.getElementById(btn.getAttribute('data-copy-target') || '')?.value || '';
        if (!value) return;
        const ok = await copyText(value);
        btn.textContent = ok ? (state.lang === 'ar' ? arabic.copied : 'Copied') : (state.lang === 'ar' ? arabic.copyFailed : 'Copy failed');
        window.setTimeout(() => applyCopyButtonLabels(), 1300);
      });
    });
    applyCopyButtonLabels();
  }

  function setCopyButtons(defaultLabel, emailLabel, phoneLabel) {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      const value = btn.getAttribute('data-copy') || '';
      if (btn.getAttribute('data-copy-target') === 'qrInput') btn.dataset.label = defaultLabel;
      else if (value.includes('@')) btn.dataset.label = emailLabel;
      else btn.dataset.label = phoneLabel;
    });
  }

  function applyCopyButtonLabels() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.textContent = btn.dataset.label || (state.lang === 'ar' ? arabic.copy : 'Copy');
    });
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.top = '-9999px';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }

  function setupSkillBars() {
    const bars = document.querySelectorAll('.skill-bar');
    if (!bars.length) return;
    const fill = () => bars.forEach((bar) => {
      const target = Math.max(0, Math.min(100, Number(bar.getAttribute('data-progress') || '0')));
      const el = bar.querySelector('.skill-fill');
      if (el) el.style.transform = `scaleX(${target / 100})`;
    });

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fill();
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fill();
          obs.disconnect();
        }
      });
    }, { threshold: 0.35 });

    const section = document.getElementById('skills');
    if (section) observer.observe(section);
  }

  function setupCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const animate = (counter) => {
      const target = Number(counter.getAttribute('data-target') || '0');
      const suffix = counter.getAttribute('data-suffix') || '';
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        counter.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const run = () => counters.forEach((counter) => animate(counter));

    if (!('IntersectionObserver' in window)) {
      run();
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          run();
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });

    const section = document.getElementById('metrics');
    if (section) observer.observe(section);
  }

  function setupServiceTilt() {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.service-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width;
        const y = (event.clientY - r.top) / r.height;
        card.style.setProperty('--tilt-y', `${(x - 0.5) * 8}deg`);
        card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  function setupNeuralCanvas() {
    const canvas = document.getElementById('neuralCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let nodes = [];

    const init = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(12, Math.min(30, Math.round((w * h) / 80000)));
      nodes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        ctx.fillStyle = 'rgba(180, 215, 255, 0.58)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist > 150) continue;
          ctx.strokeStyle = `rgba(90, 163, 255, ${(1 - dist / 150) * 0.25})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    init();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
    window.addEventListener('resize', () => {
      cancelAnimationFrame(raf);
      init();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
    }, { passive: true });
  }

  function setupParticles() {
    const layer = document.getElementById('particleLayer');
    if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const count = window.innerWidth < 760 ? 10 : 18;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.style.setProperty('--x', `${Math.round((i / count) * 100 + Math.random() * 8)}%`);
      p.style.setProperty('--size', `${Math.random() * 2 + 1.4}px`);
      p.style.setProperty('--duration', `${Math.random() * 8 + 12}s`);
      p.style.setProperty('--delay', `${Math.random() * 8}s`);
      p.style.setProperty('--drift', `${Math.random() * 40 - 20}px`);
      frag.appendChild(p);
    }
    layer.appendChild(frag);
  }

  function setupCustomCursor() {
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;

    document.body.classList.add('cursor-enabled');

    window.addEventListener('pointermove', (event) => {
      x = event.clientX;
      y = event.clientY;
    });

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      ring.style.transform = `translate3d(${rx - 17}px, ${ry - 17}px, 0)`;
      requestAnimationFrame(loop);
    };

    loop();
  }

  function optimizeMedia() {
    document.querySelectorAll('img').forEach((img, index) => {
      if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
      if (!img.getAttribute('fetchpriority')) img.setAttribute('fetchpriority', index === 0 ? 'high' : 'low');
    });
  }
})();
