// =========================================================
// 1. FAMILY DATA REPOSITORY (SINGLE SOURCE OF TRUTH)
// =========================================================
const familyProfiles = {
  baba_sanyaolu: {
    initials: 'E.S.',
    role: 'Generation I · Father',
    name: 'Baba Ebenezer Sanyaolu',
    subtitle: 'Paternal Patriarch',
    bio: 'Father to Funmilayo, Abosede, and Elizabeth. A respected family patriarch in Abeokuta whose values of integrity, diligence, and community standing laid the foundation for the Sanyaolu daughters.',
    photoUrl: ''
  },
  mama_abidemi: {
    initials: 'A.S.',
    role: 'Generation I · Mother',
    name: 'Mama Abidemi Sanyaolu',
    subtitle: 'née Akamo (In Loving Memory)',
    bio: 'Beloved mother of Funmilayo, Abosede, and Elizabeth. Though she passed away when her youngest daughter Elizabeth was only four months old, her gentle grace and memory remained an enduring spiritual anchor throughout Funmilayo’s life.',
    photoUrl: ''
  },
  mama_igbore: {
    initials: 'J.O.',
    role: 'Generation I · Maternal Guardian',
    name: 'Juliana Ebunoluwa Obadimu',
    subtitle: 'Mama',
    bio: 'Following the passing of Mama Abidemi, Juliana Ebunoluwa Obadimu, a widowed mother of three, walked to Ijeun and carried young Funmilayo on her back to Oke Igbore, then returned for Abosede and the youngest daughter. She raised them with unwavering love and discipline, even arranging a Nanny for Elizabeth when Funmilayo entered primary school. Juliana considered stopping her businesses to support the family emotionally, while Funmilayo’s determined trading eventually became part of the household’s story and resilience.',
    photoUrl: ''
  },
  dad_musa: {
    initials: 'A.M.',
    role: 'Generation II · Husband',
    name: 'Engr. Dr. (Chief) Adekunle Ibrahim Musa',
    subtitle: 'The Olunla of Ilugunland · NSE Abeokuta Chairman',
    bio: 'A distinguished traditional titleholder, academic, and professional engineer. He serves as Senior Lecturer (Assistant Professor) at Olabisi Onabanjo University and currently as Chairman of the Nigerian Society of Engineers (NSE), Abeokuta Branch. He is a Fellow of the Nigerian Society of Engineers (FNSE) and a Fellow of the Nigerian Institution of Mechanical Engineers (FNIMechE), among other professional bodies. He met Funmilayo in September 2000 on the first day of school resumption at St. James Primary School, Ijeun Titun. Married in 2002, their partnership has stood for over two decades as a model of devotion, wisdom, and shared leadership.',
    bioHtml: 'A distinguished traditional titleholder, academic, and professional engineer. He serves as Senior Lecturer (Assistant Professor) at <a href="https://main.oouagoiwoye.edu.ng/" target="_blank" rel="noopener">Olabisi Onabanjo University</a> and currently as Chairman of the <a href="https://nse.org.ng/" target="_blank" rel="noopener">Nigerian Society of Engineers (NSE)</a>, Abeokuta Branch. He is a Fellow of the Nigerian Society of Engineers (FNSE) and a Fellow of the <a href="https://nimechehq.org/" target="_blank" rel="noopener">Nigerian Institution of Mechanical Engineers (FNIMechE)</a>, among other professional bodies. He met Funmilayo in September 2000 on the first day of school resumption at St. James Primary School, Ijeun Titun. Married in 2002, their partnership has stood for over two decades as a model of devotion, wisdom, and shared leadership.',
    photoUrl: ''
  },
  mummy_sewa: {
    initials: 'A.A.',
    role: 'Generation II · Younger Sister',
    name: 'Abosede Abisoye Adeoye',
    subtitle: 'née Sanyaolu · “Mummy Sewa”',
    bio: 'Funmilayo’s younger sister and lifelong confidante. Together with her sisters, she helped nurture their baby sister after their mother’s early passing, sharing an unbreakable sisterly bond rooted in Abeokuta.',
    photoUrl: ''
  },
  sulaimon_mom: {
    initials: 'B.S.',
    role: 'Generation II · Eldest Sister',
    name: 'Bukola Ajoke Sodeinde',
    subtitle: '“Mummy Sulaimon” · Maternal sister · Eldest daughter of Mama Abidemi',
    bio: 'Funmilayo’s eldest sister on their mother’s side, affectionately known as “Mummy Sulaimon.” Born to Mama Abidemi Sanyaolu (née Akamo), she is the firstborn among the daughters and holds a cherished place in the family’s maternal branch.',
    photoUrl: ''
  },
  mummy_emerald: {
    initials: 'E.O.',
    role: 'Generation II · Youngest Sister',
    name: 'Elizabeth Oluwatoyin Oladayiye',
    subtitle: 'née Sanyaolu · “Mummy Emerald”',
    bio: 'The youngest daughter, only four months old when their mother passed away, Elizabeth grew up under the watchful care of her sisters. Decades later, residing in the United Kingdom, she invited Funmilayo to join her, fulfilling an unforgettable tour across Manchester, Shipley, Huddersfield, and Bradford.',
    photoUrl: ''
  },
  son_ayomide: {
    initials: 'A.T.',
    role: 'Generation III · First Son',
    name: 'Ayomide Temidayo Musa',
    subtitle: 'B.Eng Mechanical Engineering (2023) · Bells University of Technology, Ota',
    bio: 'The eldest son of the Musa household, carrying forward the scholarly dedication, resilience, and family values instilled by his mother and father. He earned a B.Eng in Mechanical Engineering in 2023 from Bells University of Technology, Ota, and is currently studying Industrial and Production Engineering (MSc) at the University of Ibadan, having completed his final internal defense.',
    bioHtml: 'The eldest son of the Musa household, carrying forward the scholarly dedication, resilience, and family values instilled by his mother and father. He earned a B.Eng in Mechanical Engineering in 2023 from <a href="https://www.bellsuniversity.edu.ng/" target="_blank" rel="noopener">Bells University of Technology, Ota</a>, and is currently studying Industrial and Production Engineering (MSc) at the <a href="https://ui.edu.ng/content/home" target="_blank" rel="noopener">University of Ibadan</a>, having completed his final internal defense.',
    photoUrl: ''
  },
  son_ayoyemi: {
    initials: 'A.T.',
    role: 'Generation III · Second Son',
    name: 'Ayoyemi Temiloluwa Musa',
    subtitle: 'B.Eng Electrical and Electronics Engineering (First Class, 2026)',
    bio: 'Second son of the family, raised amidst his mother’s inspiring journey from classroom teacher to Super Head Teacher I and MSc scholar. He earned a First Class B.Eng in Electrical and Electronics Engineering in 2026 from Osun State University (UNIOSUN), continuing the family’s tradition of excellence.',
    bioHtml: 'Second son of the family, raised amidst his mother’s inspiring journey from classroom teacher to Super Head Teacher I and MSc scholar. He earned a First Class B.Eng in Electrical and Electronics Engineering in 2026 from <a href="https://uniosun.edu.ng/" target="_blank" rel="noopener">Osun State University (UNIOSUN)</a>, continuing the family’s tradition of excellence.',
    photoUrl: ''
  },
  son_ayokunle: {
    initials: 'A.T.',
    role: 'Generation III · Third Son',
    name: 'Ayokunle Temitayo Musa',
    subtitle: 'aka “Isaac” · Turning 10 · Head Boy, Emmanuel Kiddies Academy',
    bio: 'Youngest of the three Musa brothers, affectionately known as “Isaac,” and a co-celebrant of this golden jubilee as he turns ten. He serves as head boy of Emmanuel Kiddies Academy, already showing the leadership and promise of his family.',
    celebrant: true,
    photoUrl: ''
  }
};

// =========================================================
// 2. VIEW SWITCHING & NAVIGATION
// =========================================================
function switchView(viewName) {
  const views = ['matrix', 'journey', 'tributes'];
  views.forEach(v => {
    const navBtn = document.getElementById(`nav-${v}`);
    if (navBtn) navBtn.classList.toggle('is-active', v === viewName);
  });

  const target = document.getElementById(`view-${viewName}`);
  if (!target) return;

  const current = views
    .map(v => document.getElementById(`view-${v}`))
    .find(section => section && !section.classList.contains('hidden'));

  const revealTarget = () => {
    target.classList.remove('hidden');
    target.classList.add('view-in');
    setTimeout(() => target.classList.remove('view-in'), 520);
    target.querySelectorAll('.reveal:not(.reveal-in)').forEach(el => el.classList.add('reveal-in'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!current || current === target) {
    revealTarget();
    return;
  }

  current.classList.add('view-out');
  setTimeout(() => {
    current.classList.add('hidden');
    current.classList.remove('view-out');
    revealTarget();
  }, 200);
}

// =========================================================
// BIRTHDAY BALLOONS
// =========================================================
function launchBalloons(count = 20) {
  const layer = document.getElementById('balloon-layer');
  if (!layer) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = ['#A68246', '#C5A467', '#D9B36C', '#8FA882', '#C98B8B', '#B7C7D6', '#E7D7B8'];

  for (let i = 0; i < count; i++) {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const size = 26 + Math.random() * 26;
    balloon.style.width = `${size}px`;
    balloon.style.height = `${size * 1.22}px`;
    balloon.style.left = `${Math.random() * 96}vw`;
    balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.animationDuration = `${6 + Math.random() * 4}s`;
    balloon.style.animationDelay = `${Math.random() * 1.6}s`;
    balloon.style.setProperty('--drift', `${Math.random() * 90 - 45}px`);
    layer.appendChild(balloon);
    balloon.addEventListener('animationend', () => balloon.remove());
  }
}

// Open a celebrant's story/view and celebrate with balloons
function openCelebrant(viewName) {
  launchBalloons(24);
  switchView(viewName);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  if (!menu) return;
  const isOpen = menu.classList.contains('mm-open');

  if (!isOpen) {
    menu.classList.remove('hidden');
    menu.setAttribute('aria-hidden', 'false');
    void menu.offsetWidth; // force reflow so the transition runs
    menu.classList.add('mm-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  } else {
    menu.classList.remove('mm-open');
    menu.setAttribute('aria-hidden', 'true');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!menu.classList.contains('mm-open')) menu.classList.add('hidden');
    }, 340);
  }
}

function menuNavigate(viewName) {
  toggleMobileMenu();
  setTimeout(() => switchView(viewName), 220);
}

// =========================================================
// 4. PROFILE DRAWER LOGIC
// =========================================================
let activeDrawerProfileId = null;

function openProfileDrawer(profileId) {
  const profile = familyProfiles[profileId];
  if (!profile) return;

  activeDrawerProfileId = profileId;
  document.getElementById('drawer-role').textContent = profile.role;
  document.getElementById('drawer-name').textContent = profile.name;
  document.getElementById('drawer-subtitle').textContent = profile.subtitle;
  const bioEl = document.getElementById('drawer-bio');
  if (profile.bioHtml) { bioEl.innerHTML = profile.bioHtml; } else { bioEl.textContent = profile.bio; }

  const imgEl = document.getElementById('drawer-photo-img');
  const initEl = document.getElementById('drawer-initials');

  if (profile.photoUrl) {
    imgEl.src = profile.photoUrl;
    imgEl.classList.remove('hidden');
    initEl.classList.add('hidden');
  } else {
    imgEl.classList.add('hidden');
    initEl.textContent = profile.initials;
    initEl.classList.remove('hidden');
  }

  document.getElementById('profile-drawer-backdrop').classList.remove('hidden');
  document.getElementById('profile-drawer').classList.remove('translate-x-full');
  document.getElementById('profile-drawer').setAttribute('aria-hidden', 'false');

  if (profile.celebrant) launchBalloons(24);
}

function closeProfileDrawer() {
  document.getElementById('profile-drawer-backdrop').classList.add('hidden');
  document.getElementById('profile-drawer').classList.add('translate-x-full');
  document.getElementById('profile-drawer').setAttribute('aria-hidden', 'true');
  activeDrawerProfileId = null;
}

// =========================================================
// 5. DEFAULT IMAGES (loaded from assets/images/ if present)
// =========================================================
// Drop files into assets/images/ using these exact names and they
// appear automatically. Any slot you upload at runtime overrides them.
// Drop files into assets/images/ using these exact base names (any of
// .png, .jpg, .jpeg) and they appear automatically. Runtime uploads override.
const defaultImages = {
  'hero-portrait': 'assets/images/hero-portrait',
  'chapter-1': 'assets/images/chapter-1',
  'chapter-1b': 'assets/images/chapter-1b',
  'chapter-2': 'assets/images/chapter-2',
  'chapter-3': 'assets/images/chapter-3',
  'chapter-4': 'assets/images/chapter-4',
  'chapter-5': 'assets/images/chapter-5',
  baba_sanyaolu: 'assets/images/baba-sanyaolu',
  mama_abidemi: 'assets/images/mama-abidemi',
  mama_igbore: 'assets/images/mama-igbore',
  dad_musa: 'assets/images/dad-musa',
  mummy_sewa: 'assets/images/mummy-sewa',
  sulaimon_mom: 'assets/images/mummy-sulaimon',
  mummy_emerald: 'assets/images/mummy-emerald',
  son_ayomide: 'assets/images/son-ayomide',
  son_ayoyemi: 'assets/images/son-ayoyemi',
  son_ayokunle: 'assets/images/son-ayokunle'
};

function tryLoadImage(basePath, onLoad) {
  const exts = ['jpg', 'jpeg', 'png'];
  (function attempt(idx) {
    if (idx >= exts.length) return;
    const ext = exts[idx];
    const probe = new Image();
    probe.onload = () => onLoad(`${basePath}.${ext}`);
    probe.onerror = () => attempt(idx + 1);
    probe.src = `${basePath}.${ext}`;
  })(0);
}

function initDefaultImages() {
  Object.entries(defaultImages).forEach(([key, path]) => {
    tryLoadImage(path, loadedPath => {
      if (key.startsWith('chapter') || key === 'hero-portrait') {
        const imgEl = document.getElementById(`img-${key}`);
        const placeholderEl = document.getElementById(`placeholder-${key}`);
        if (imgEl) {
          imgEl.src = loadedPath;
          imgEl.classList.remove('hidden');
          if (placeholderEl) placeholderEl.classList.add('hidden');
        }
        if (key === 'hero-portrait') {
          const celebThumb = document.getElementById('thumb-funmilayo');
          if (celebThumb) {
            celebThumb.innerHTML = `<img src="${loadedPath}" alt="Funmilayo Musa" class="w-full h-full object-cover" style="object-position:50% 28%" />`;
          }
        }
      } else if (familyProfiles[key]) {
        familyProfiles[key].photoUrl = loadedPath;
        const thumbContainer = document.getElementById(`thumb-${key}`);
        if (thumbContainer) {
          thumbContainer.innerHTML = `<img src="${loadedPath}" alt="${familyProfiles[key].name}" class="w-full h-full object-cover" style="object-position:50% 28%" />`;
        }
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initDefaultImages);

// =========================================================
// 8. PROGRESSIVE IMAGE REVEAL (fade in on load)
// =========================================================
document.addEventListener('load', (e) => {
  if (e.target && e.target.tagName === 'IMG') {
    e.target.classList.add('is-loaded');
  }
}, true);

// =========================================================
// 9. SCROLL REVEAL (subtle, respects reduced motion)
// =========================================================
function initScrollReveal() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '#view-matrix .space-y-12 > div, #view-journey article, #tributes-container > div'
  );
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img').forEach(img => {
    if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
  });
  initScrollReveal();
  setTimeout(() => launchBalloons(22), 450);
});

// =========================================================
// 10. KEYBOARD: ESC CLOSES MENU / PROFILE DRAWER
// =========================================================
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const menu = document.getElementById('mobile-menu');
  if (menu && menu.classList.contains('mm-open')) toggleMobileMenu();
  const drawer = document.getElementById('profile-drawer');
  if (drawer && !drawer.classList.contains('translate-x-full')) closeProfileDrawer();
});

// =========================================================
// 11. SHARE: COPY LINK
// =========================================================
function copyShareLink() {
  const url = 'https://funmilayomusa.online/';
  const btn = document.getElementById('copy-share-btn');
  const show = () => {
    if (!btn) return;
    const original = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = original; }, 1800);
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    show();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(show).catch(fallback);
  } else {
    fallback();
  }
}
