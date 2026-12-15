const GALLERY_PHOTOS = [
  'photos/g-necklace.jpg',
  'photos/g-pendant.jpg',
  'photos/g-ring.jpg',
  'photos/g-band.jpg',
  'photos/g-earrings.jpg',
  'photos/g-gifts.jpg',
];

const ICONS = {
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/></svg>',
  hand: '<svg viewBox="0 0 24 24"><path d="M12 3l2.2 4.6L19 8.3l-3.5 3.4.8 4.8L12 14.2l-4.3 2.3.8-4.8L5 8.3l4.8-.7z"/><path d="M5 21h14"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M6 3h12l3 5-9 13L3 8z"/><path d="M3 8h18M9 3l3 18M15 3l-3 18"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
};

const COPY = {
  ar: {
    dir: 'rtl',
    skip: 'تخطَّ إلى المحتوى',
    brand: 'الصفوة', brandLatin: 'EL SAFWA',
    langBtn: 'EN',
    navAbout: 'من نحن', navCollections: 'المجموعات', navCraft: 'الصنعة', navContact: 'تواصل', navCta: 'زورونا',
    heroEyebrow: 'ذهب ومجوهرات', heroTitle: 'الصفوة', heroSub: 'قطع من الذهب تُصاغ لتُروى',
    heroText: 'مختارات من أرقى المشغولات الذهبية، بصياغة متقنة وذوق يليق بأجمل لحظاتك.',
    heroCta1: 'اكتشف المجموعات', heroCta2: 'تواصل معنا',
    heroFacts: [
      { b: '٢١ و١٨', s: 'أعيرة مضمونة' },
      { b: 'يدوي', s: 'تشطيب كل قطعة' },
      { b: 'حسب الطلب', s: 'تفصيل وتعديل' },
    ],
    marquee: ['ذهب عيار ٢١', 'ذهب عيار ١٨', 'صياغة يدوية', 'تصميمات حصرية', 'هدايا ومناسبات', 'شبكة وخطوبة'],
    features: [
      { i: 'shield', t: 'ذهب مضمون', d: 'عيار ٢١ و١٨ بضمان الصفوة' },
      { i: 'hand', t: 'صياغة يدوية', d: 'تفاصيل تُشكَّل بأيدي صُنّاع مهرة' },
      { i: 'spark', t: 'تشكيلة متجددة', d: 'موديلات جديدة طوال الموسم' },
    ],
    aboutLabel: 'من نحن', aboutTitle: 'الصفوة… اسم يليق بالذهب',
    aboutP1: 'الصفوة محل ذهب ومجوهرات يجمع بين أصالة الصنعة وذوق العصر. نختار كل قطعة بعناية، من المشغولات اليومية الخفيفة إلى أطقم المناسبات الفخمة.',
    aboutP2: 'هنا الذهب ليس معدنًا فقط، بل ذكرى تُقتنى وهدية تُروى.',
    aboutAlt: 'امرأة ترتدي قلائد ذهبية متعددة',
    badgeBig: '٢١', badgeSmall: 'قيراط · بضمان الصفوة',
    pillars: [
      { b: 'أصالة', s: 'صنعة متوارثة' },
      { b: 'ذوق', s: 'تصميم عصري' },
      { b: 'ثقة', s: 'وزن وعيار قدامك' },
    ],
    galleryLabel: 'من أعمالنا', galleryTitle: 'مجموعات مختارة',
    galleryLead: 'من القطعة اليومية الخفيفة لأطقم المناسبات — كل مجموعة متاحة في المحل بأوزان وأعيرة مختلفة.',
    gallery: [
      { name: 'قلائد', alt: 'قلادة ذهبية داخل كأس كريستال على خلفية داكنة' },
      { name: 'تعليقات', alt: 'تعليقة ذهبية على خلفية سوداء' },
      { name: 'خواتم', alt: 'خاتم ذهب على خلفية سوداء' },
      { name: 'دبل وخطوبة', alt: 'خاتم ذهب بجوار علبته على طاولة خشبية' },
      { name: 'أقراط', alt: 'زوج أقراط ذهبية على سطح عاكس داكن' },
      { name: 'هدايا', alt: 'أقراط ذهبية فاخرة فوق علبة خشبية على حرير' },
    ],
    craftLabel: 'الصنعة', craftTitle: 'من يد الصائغ إلى يدك',
    craftP: 'كل قطعة في الصفوة تمر بمراحل دقيقة: اختيار الخامة، التشكيل، ثم التشطيب اليدوي، حتى تصل إليك كما يجب أن يكون الذهب.',
    craftSteps: [
      { t: 'اختيار الخامة', d: 'ذهب عيار ٢١ و١٨ بيتفحص عياره ووزنه قدامك.' },
      { t: 'التشكيل', d: 'كل تفصيلة بتتشكل بإيد صنايعية مهرة.' },
      { t: 'التشطيب والتفصيل', d: 'تشطيب يدوي لكل قطعة، وتعديل حسب طلبك.' },
    ],
    craftAlt: 'صائغ يشكّل قطعة مجوهرات في الورشة',
    promise: '“الوزن والعيار بيتفحصوا قدامك، وكل قطعة بضمان الصفوة.”', promiseBy: 'وعد الصفوة',
    contactLabel: 'تواصل معنا', contactTitle: 'في انتظارك',
    contactLead: 'شرّفنا في المحل أو ابعتلنا على واتساب، وهنساعدك تختار القطعة المناسبة للمناسبة والميزانية.',
    addressLabel: 'العنوان', address: '١٢ شارع الجمهورية، وسط البلد، القاهرة',
    phoneLabel: 'تليفون وواتساب', phone: '0100 000 0000',
    hoursLabel: 'مواعيد العمل', hours: 'يوميًا من ١٠ صباحًا حتى ١٠ مساءً',
    callBtn: 'اتصل الآن', waBtn: 'راسلنا واتساب',
    footerTag: 'ذهب ومجوهرات بصياغة تليق بلحظاتك.', footerNav: 'روابط', footerVisit: 'زورونا',
    footerBrand: 'الصفوة، ذهب ومجوهرات',
    demoNote: 'نسخة عرض تجريبية: بيانات العنوان والتواصل لحين اعتمادها من المحل.',
    credit: 'الصور عبر Pexels',
    docTitle: 'الصفوة | El Safwa Gold',
  },
  en: {
    dir: 'ltr',
    skip: 'Skip to content',
    brand: 'El Safwa', brandLatin: 'الصفوة',
    langBtn: 'ع',
    navAbout: 'About', navCollections: 'Collections', navCraft: 'Craft', navContact: 'Contact', navCta: 'Visit us',
    heroEyebrow: 'Gold & Jewelry', heroTitle: 'El Safwa', heroSub: 'Gold, crafted to be told',
    heroText: 'A curated selection of fine gold jewelry, finished with care and made for your brightest moments.',
    heroCta1: 'Explore collections', heroCta2: 'Contact us',
    heroFacts: [
      { b: '21k · 18k', s: 'Guaranteed purity' },
      { b: 'By hand', s: 'Every piece finished' },
      { b: 'Bespoke', s: 'Custom & resizing' },
    ],
    marquee: ['21k gold', '18k gold', 'Handcrafted', 'Exclusive designs', 'Gifts & occasions', 'Engagement sets'],
    features: [
      { i: 'shield', t: 'Guaranteed gold', d: '21k and 18k, backed by El Safwa' },
      { i: 'hand', t: 'Handcrafted', d: 'Details shaped by skilled artisans' },
      { i: 'spark', t: 'Always new', d: 'Fresh designs all season' },
    ],
    aboutLabel: 'About us', aboutTitle: 'A name worthy of gold',
    aboutP1: 'El Safwa is a gold and jewelry shop where traditional craft meets modern taste. Every piece is chosen with care, from light everyday wear to statement sets for big occasions.',
    aboutP2: 'Here, gold is not just a metal. It is a keepsake and a story.',
    aboutAlt: 'Woman wearing layered gold necklaces',
    badgeBig: '21k', badgeSmall: 'Backed by El Safwa',
    pillars: [
      { b: 'Heritage', s: 'Inherited craft' },
      { b: 'Taste', s: 'Modern design' },
      { b: 'Trust', s: 'Weighed before you' },
    ],
    galleryLabel: 'Our work', galleryTitle: 'Selected collections',
    galleryLead: 'From light everyday pieces to full occasion sets — every collection is available in store in several weights and karats.',
    gallery: [
      { name: 'Necklaces', alt: 'Gold necklace resting in a crystal glass on a dark background' },
      { name: 'Pendants', alt: 'Gold pendant against a black background' },
      { name: 'Rings', alt: 'Gold ring on a black background' },
      { name: 'Wedding bands', alt: 'Gold ring beside its box on a wooden table' },
      { name: 'Earrings', alt: 'Pair of gold earrings on a dark reflective surface' },
      { name: 'Gifts', alt: 'Ornate gold earrings over a wooden box on silk' },
    ],
    craftLabel: 'Craftsmanship', craftTitle: 'From the jeweler’s hand to yours',
    craftP: 'Every El Safwa piece passes through careful stages: selecting the material, shaping it, then hand-finishing, until it reaches you the way gold should be.',
    craftSteps: [
      { t: 'Choosing the gold', d: '21k and 18k, purity and weight checked in front of you.' },
      { t: 'Shaping', d: 'Every detail formed by skilled hands.' },
      { t: 'Finishing & fitting', d: 'Hand-finished piece by piece, adjusted to your order.' },
    ],
    craftAlt: 'Jeweler crafting a piece at the workbench',
    promise: '“Weighed and tested in front of you — every piece backed by El Safwa.”', promiseBy: 'The El Safwa promise',
    contactLabel: 'Contact', contactTitle: 'We are waiting for you',
    contactLead: 'Visit the shop or message us on WhatsApp, and we will help you find the right piece for the occasion and budget.',
    addressLabel: 'Address', address: '12 El Gomhoreya St, Downtown, Cairo',
    phoneLabel: 'Phone & WhatsApp', phone: '0100 000 0000',
    hoursLabel: 'Opening hours', hours: 'Daily, 10 am to 10 pm',
    callBtn: 'Call now', waBtn: 'WhatsApp us',
    footerTag: 'Gold and jewelry, crafted for your moments.', footerNav: 'Links', footerVisit: 'Visit us',
    footerBrand: 'El Safwa, Gold & Jewelry',
    demoNote: 'Demo preview: address and contact details are placeholders until the shop confirms them.',
    credit: 'Photos via Pexels',
    docTitle: 'El Safwa Gold | الصفوة',
  },
};

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
};

let lang = store.get('safwa-lang') === 'en' ? 'en' : 'ar';
let theme = store.get('safwa-theme') === 'light' ? 'light' : 'dark';
const safwa = document.getElementById('safwa');
const $ = (id) => document.getElementById(id);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const toLatinDigits = (s) => s;

function renderDynamic(c, revealed) {
  const vis = revealed ? ' in' : '';

  const facts = $('heroFacts');
  facts.innerHTML = '';
  c.heroFacts.forEach((f) => {
    const li = el('li');
    li.append(Object.assign(el('strong'), { textContent: f.b }), Object.assign(el('span'), { textContent: f.s }));
    facts.appendChild(li);
  });

  const marquee = $('marquee');
  marquee.innerHTML = '';
  for (let n = 0; n < 2; n++) {
    const run = el('span', 'marquee-run');
    c.marquee.forEach((w) => {
      const item = el('span', 'marquee-item');
      item.textContent = w;
      item.appendChild(el('i', 'dot'));
      run.appendChild(item);
    });
    marquee.appendChild(run);
  }

  const features = $('featuresGrid');
  features.innerHTML = '';
  c.features.forEach((f, i) => {
    const div = el('div', 'feature reveal' + vis);
    div.style.setProperty('--d', (i * 0.12) + 's');
    div.append(el('span', 'feature-ico', ICONS[f.i]), Object.assign(el('h3'), { textContent: f.t }), Object.assign(el('p'), { textContent: f.d }));
    features.appendChild(div);
  });

  const pillars = $('pillars');
  pillars.innerHTML = '';
  c.pillars.forEach((p) => {
    const li = el('li');
    li.append(Object.assign(el('strong'), { textContent: p.b }), Object.assign(el('span'), { textContent: p.s }));
    pillars.appendChild(li);
  });

  const grid = $('galleryGrid');
  grid.innerHTML = '';
  GALLERY_PHOTOS.forEach((src, i) => {
    const info = c.gallery[i];
    const fig = el('figure', 'piece reveal' + vis);
    fig.style.setProperty('--d', ((i % 3) * 0.1) + 's');
    fig.tabIndex = 0;
    fig.setAttribute('role', 'button');
    fig.setAttribute('aria-label', info.name);
    const img = el('img');
    img.src = src; img.alt = info.alt; img.loading = 'lazy'; img.decoding = 'async';
    const cap = el('figcaption');
    const txt = el('div');
    txt.append(Object.assign(el('span', 'piece-num'), { textContent: String(i + 1).padStart(2, '0') }), el('br'), Object.assign(el('span', 'piece-name'), { textContent: info.name }));
    cap.append(txt, el('span', 'piece-more', ICONS.plus));
    fig.append(img, cap);
    fig.addEventListener('click', () => openLightbox(i));
    fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); } });
    grid.appendChild(fig);
  });

  const list = $('craftList');
  list.innerHTML = '';
  c.craftSteps.forEach((s, i) => {
    const li = el('li', 'step reveal' + vis);
    li.style.setProperty('--d', (0.1 + i * 0.12) + 's');
    const body = el('div');
    body.append(Object.assign(el('h3'), { textContent: s.t }), Object.assign(el('p'), { textContent: s.d }));
    li.append(Object.assign(el('span', 'step-n'), { textContent: String(i + 1).padStart(2, '0') }), body);
    list.appendChild(li);
  });
}

function applyLang(revealed) {
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = c.dir;
  safwa.dir = c.dir;
  safwa.lang = lang;
  document.title = c.docTitle;
  document.querySelectorAll('[data-i18n]').forEach((n) => {
    const key = n.getAttribute('data-i18n');
    if (c[key] !== undefined) n.textContent = c[key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((n) => {
    const key = n.getAttribute('data-i18n-alt');
    if (c[key] !== undefined) n.alt = c[key];
  });
  $('langBtn').textContent = c.langBtn;
  renderDynamic(c, revealed);
  if (revealed) observeReveals();
  window.dispatchEvent(new CustomEvent('safwa:dir', { detail: c.dir }));
}

function applyTheme() {
  safwa.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#0b0a08' : '#faf6ec';
}

$('langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  store.set('safwa-lang', lang);
  applyLang(true);
});
$('themeBtn').addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  store.set('safwa-theme', theme);
  applyTheme();
});

/* ---------- mobile menu ---------- */
const burger = $('burger');
const drawer = $('drawer');
function setMenu(open) {
  safwa.classList.toggle('menu-open', open);
  document.body.classList.toggle('lock', open);
  burger.setAttribute('aria-expanded', String(open));
  drawer.setAttribute('aria-hidden', String(!open));
}
burger.addEventListener('click', () => setMenu(!safwa.classList.contains('menu-open')));
drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (window.innerWidth >= 900) setMenu(false); });

/* ---------- header / scroll state ---------- */
const nav = $('nav');
const mbar = $('mbar');
const totop = $('totop');
let lastY = 0;
function onScroll() {
  const y = window.scrollY;
  const heroH = window.innerHeight * 0.6;
  nav.classList.toggle('scrolled', y > 30);
  nav.classList.toggle('hide', y > heroH && y > lastY + 4 && !safwa.classList.contains('menu-open'));
  if (y < lastY - 4) nav.classList.remove('hide');
  const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 140;
  mbar.classList.toggle('show', y > heroH && !nearEnd);
  totop.classList.toggle('show', y > heroH * 2);
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });
totop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* active nav link */
const navLinks = [...document.querySelectorAll('.nav-links a')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['about', 'collections', 'craft', 'contact'].forEach((id) => spy.observe($(id)));

/* ---------- lightbox ---------- */
const lb = $('lightbox');
let lbIndex = 0;
function showLb(i) {
  lbIndex = (i + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  const info = COPY[lang].gallery[lbIndex];
  $('lbImg').src = GALLERY_PHOTOS[lbIndex];
  $('lbImg').alt = info.alt;
  $('lbCap').textContent = info.name;
}
function openLightbox(i) {
  showLb(i);
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  $('lbClose').focus();
}
function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
}
$('lbClose').addEventListener('click', closeLightbox);
$('lbPrev').addEventListener('click', () => showLb(lbIndex - 1));
$('lbNext').addEventListener('click', () => showLb(lbIndex + 1));
lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeLightbox(); setMenu(false); }
  if (!lb.classList.contains('open')) return;
  const rtl = lang === 'ar';
  if (e.key === 'ArrowRight') showLb(lbIndex + (rtl ? -1 : 1));
  if (e.key === 'ArrowLeft') showLb(lbIndex + (rtl ? 1 : -1));
});
let tx = null;
lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', (e) => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1));
  tx = null;
});

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
function observeReveals() {
  document.querySelectorAll('.reveal:not(.in)').forEach((n) => io.observe(n));
}

$('year').textContent = new Date().getFullYear();
safwa.classList.add('js');
applyTheme();
applyLang(false);
observeReveals();
onScroll();

// Safety net: reveal anything already in view if IO was slow.
setTimeout(() => {
  const vh = window.innerHeight;
  document.querySelectorAll('.reveal:not(.in)').forEach((n) => {
    const r = n.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) n.classList.add('in');
  });
}, 1600);
