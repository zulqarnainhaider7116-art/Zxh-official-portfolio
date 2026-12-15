/* =========================================================
   ZXH OFFICIAL — MAIN JAVASCRIPT
   ========================================================= */

const isTouch       = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmallScreen = window.innerWidth < 768;
const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY_HERE'; // ← Replace this!

/* =========================================================
   1. THEME TOGGLE
   ========================================================= */
function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (!icon) return;
  const isDark = document.documentElement.classList.contains('dark');
  icon.className = isDark ? 'fa-solid fa-sun text-[11px]' : 'fa-solid fa-moon text-[11px]';
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.toggle('dark');
  try { localStorage.setItem('zxh-theme', isDark ? 'dark' : 'light'); } catch(e) {}
  updateThemeIcon();
  playSynthClick(isDark ? 440 : 660);
  showToast(isDark ? '🌙 Dark mode activated' : '☀️ Light mode activated', 'info', 1600);
}

/* =========================================================
   2. PRELOADER
   ========================================================= */
(function preloader() {
  let percent = 0;
  const loaderPercent = document.getElementById('loader-percent');
  const loaderBar     = document.getElementById('loader-bar');
  const preloaderEl   = document.getElementById('preloader');
  if (!preloaderEl) return;

  const interval = setInterval(() => {
    percent += Math.floor(Math.random() * 14) + 6;
    if (percent >= 100) {
      percent = 100;
      clearInterval(interval);
      setTimeout(() => {
        preloaderEl.classList.add('opacity-0');
        setTimeout(() => { preloaderEl.style.display = 'none'; }, 700);
      }, 250);
    }
    loaderPercent.textContent = percent + '%';
    loaderBar.style.width = percent + '%';
  }, 100);
})();

/* =========================================================
   3. TOAST NOTIFICATIONS
   ========================================================= */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = {
    success: '<i class="fa-solid fa-circle-check" style="color:#39ff14;font-size:18px"></i>',
    error:   '<i class="fa-solid fa-circle-exclamation" style="color:#ff007f;font-size:18px"></i>',
    info:    '<i class="fa-solid fa-circle-info" style="color:#00f0ff;font-size:18px"></i>'
  };
  toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* =========================================================
   4. MOBILE MENU
   ========================================================= */
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (!menu) return;
  const open = menu.classList.toggle('open');
  icon.className = open ? 'fa-solid fa-xmark text-sm' : 'fa-solid fa-bars text-sm';
}

function closeMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (!menu) return;
  menu.classList.remove('open');
  icon.className = 'fa-solid fa-bars text-sm';
}

document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobile-menu');
  const btn  = document.getElementById('menu-btn');
  if (!menu || !btn) return;
  if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) {
    closeMenu();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) closeMenu();
});

/* =========================================================
   5. PROJECTS RENDERING + FILTERING
   ========================================================= */
function renderLangTags(langs) {
  if (!langs || !langs.length) return '';
  return langs.map(l => `
    <span class="lang-tag" data-lang="${l.id}">
      <i class="fa-solid fa-code"></i>${l.name}
    </span>
  `).join('');
}

function renderFeaturedCard(project) {
  return `
    <div class="project-card glass-card rounded-3xl sm:rounded-[36px] p-5 sm:p-8 lg:p-10 border border-white/80 shadow-2xl relative overflow-hidden group"
         data-cat="${project.category}">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div class="lg:col-span-7 order-2 lg:order-1">
          <div class="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
            <span class="px-3 py-1 rounded-full bg-zxh-${project.accent}/20 text-zxh-${project.accent} font-space font-bold text-[10px] sm:text-[11px]">${project.tags[0]}</span>
            <span class="px-3 py-1 rounded-full bg-zxh-lime/20 text-zxh-lime font-space font-bold text-[10px] sm:text-[11px]">🟢 LIVE</span>
          </div>
          <h3 class="font-syne font-black h-project text-slate-900 mb-3 sm:mb-4 group-hover:text-zxh-${project.accent} transition-colors">${project.name}</h3>
          <p class="font-outfit text-slate-700 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">${project.description}</p>

          <div class="flex flex-wrap gap-2 mb-6 sm:mb-7">
            ${renderLangTags(project.langs)}
          </div>

          <a href="${project.link}" target="_blank" rel="noopener"
             class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-zxh-${project.accent} to-zxh-violet text-white font-space font-bold text-[11px] sm:text-xs uppercase hover:shadow-neon-${project.accent} transition-all shadow-md">
            OPEN LIVE APP <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </a>
        </div>
        <div class="lg:col-span-5 order-1 lg:order-2">
          <div class="w-full h-52 sm:h-64 rounded-2xl bg-gradient-to-tr ${project.gradient} p-1 shadow-2xl group-hover:scale-[1.03] transition-transform duration-500">
            <div class="w-full h-full bg-slate-900 rounded-xl flex items-center justify-center overflow-hidden relative">
              <img src="${project.icon}" alt="${project.name} — ZXH Official project preview" loading="lazy" class="w-full h-full object-cover opacity-90">
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMiniCard(project) {
  return `
    <a href="${project.link}" target="_blank" rel="noopener"
       class="mini-project project-card p-5 group" data-cat="${project.category}">
      <div class="w-full h-32 rounded-xl bg-gradient-to-tr ${project.gradient} flex items-center justify-center text-white mb-4 overflow-hidden">
        <img src="${project.icon}" alt="${project.name} — ZXH Official" loading="lazy" class="w-full h-full object-cover">
      </div>
      <span class="font-space text-[9px] font-bold text-zxh-${project.accent} uppercase tracking-wider">${project.tags[0]}</span>
      <h4 class="font-syne font-black text-base text-slate-900 mt-1 mb-2 group-hover:text-zxh-${project.accent} transition-colors">${project.name}</h4>
      <p class="font-outfit text-slate-500 text-xs leading-relaxed mb-3">${project.description}</p>

      <div class="flex flex-wrap gap-1.5 mb-4">
        ${renderLangTags(project.langs)}
      </div>

      <div class="flex items-center justify-between mt-auto pt-4 border-t border-slate-200/60">
        <span class="font-space text-[10px] font-bold text-zxh-${project.accent} flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-zxh-lime animate-pulse"></span> LIVE
        </span>
        <i class="fa-solid fa-arrow-up-right-from-square text-slate-400 group-hover:text-zxh-${project.accent} transition-colors text-xs"></i>
      </div>
    </a>
  `;
}

function renderProjects() {
  const projects = window.ZXH_PROJECTS || [];
  const featuredEl = document.getElementById('featured-projects');
  const miniEl = document.getElementById('more-projects-grid');
  if (!featuredEl || !miniEl) return;

  const featured = projects.filter(p => p.featured);
  const mini = projects.filter(p => !p.featured);

  featuredEl.innerHTML = featured.map(renderFeaturedCard).join('');
  miniEl.innerHTML = mini.map(renderMiniCard).join('');
}

function filterProjects(category) {
  playSynthClick(520);

  // Update active tab
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-filter') === category);
  });

  // Filter all project cards
  let visibleCount = 0;
  document.querySelectorAll('.project-card').forEach(card => {
    const cat = card.getAttribute('data-cat');
    const show = category === 'all' || cat === category;
    card.classList.toggle('hidden-card', !show);
    if (show) visibleCount++;
  });

  // Show/hide "no projects" message
  const noProjects = document.getElementById('no-projects');
  if (noProjects) {
    noProjects.classList.toggle('hidden', visibleCount > 0);
  }

  // Count per section
  const featuredVisible = document.querySelectorAll('#featured-projects .project-card:not(.hidden-card)').length;
  const featuredSection = document.getElementById('featured-projects');
  if (featuredSection) {
    featuredSection.style.display = featuredVisible > 0 ? 'block' : 'none';
  }

  showToast(`Showing: ${category === 'all' ? 'All Projects' : category.toUpperCase()}`, 'info', 1500);
}

/* =========================================================
   6. THREE.JS — LIQUID ORB
   ========================================================= */
(function initThree() {
  if (prefersReduce || typeof THREE === 'undefined') return;

  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isSmallScreen });
  } catch (e) { return; }

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2));

  const detail = isSmallScreen ? 12 : 24;
  const geometry = new THREE.IcosahedronGeometry(3.5, detail);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    emissive: 0x7000ff,
    emissiveIntensity: 0.15,
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0.9,
    ior: 1.5,
    transparent: true,
    opacity: 0.85,
    wireframe: true
  });

  const orb = new THREE.Mesh(geometry, material);
  scene.add(orb);

  const light1 = new THREE.PointLight(0x00f0ff, 2, 100);
  light1.position.set(10, 10, 10); scene.add(light1);
  const light2 = new THREE.PointLight(0xff007f, 2, 100);
  light2.position.set(-10, -10, -10); scene.add(light2);

  function updateCamera() {
    camera.position.z = window.innerWidth < 640 ? 9.5 : (window.innerWidth < 1024 ? 8 : 7);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
  updateCamera();

  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  function onPointerMove(clientX, clientY) {
    targetX = (clientX / window.innerWidth  - 0.5) * 2;
    targetY = (clientY / window.innerHeight - 0.5) * 2;
  }
  window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches[0]) onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      updateCamera();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }, 120);
  });

  let running = true;
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) animate();
  });

  const clock = new THREE.Clock();
  function animate() {
    if (!running) return;
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orb.rotation.x = t * 0.12;
    orb.rotation.y = t * 0.18;
    currentX += (targetX * 1.4 - currentX) * 0.045;
    currentY += (targetY * 1.4 - currentY) * 0.045;
    orb.position.x = currentX;
    orb.position.y = -currentY;
    const s = 1 + Math.sin(t * 0.8) * 0.03;
    orb.scale.set(s, s, s);
    renderer.render(scene, camera);
  }
  animate();
})();

/* =========================================================
   7. SOUND FX
   ========================================================= */
let audioEnabled = true;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function toggleAudio() {
  audioEnabled = !audioEnabled;
  const soundIcon = document.getElementById('sound-icon');
  if (soundIcon) {
    soundIcon.className = audioEnabled ? 'fa-solid fa-volume-high text-[11px]' : 'fa-solid fa-volume-xmark text-[11px]';
  }
  if (audioEnabled) playSynthClick(660);
}

function playSynthClick(freq = 440) {
  if (!audioEnabled || prefersReduce) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) { }
}

if (!isTouch) {
  document.querySelectorAll('button, a').forEach(el => {
    el.addEventListener('click', () => playSynthClick(520));
    el.addEventListener('mouseenter', () => playSynthClick(320));
  });
}

/* =========================================================
   8. FAQ ACCORDION
   ========================================================= */
function toggleFaq(id) {
  const content = document.getElementById('faq-content-' + id);
  const icon    = document.getElementById('faq-icon-' + id);
  if (!content || !icon) return;
  const isOpen  = !content.classList.contains('hidden');

  for (let i = 1; i <= 5; i++) {
    const c = document.getElementById('faq-content-' + i);
    const ic = document.getElementById('faq-icon-' + i);
    if (c) { c.classList.add('hidden'); ic.classList.remove('rotate-180'); }
  }

  if (!isOpen) {
    content.classList.remove('hidden');
    icon.classList.add('rotate-180');
    playSynthClick(440);
  }
}

/* =========================================================
   9. LANGUAGE SWITCHER
   ========================================================= */
let currentLang = 'en';
try { currentLang = localStorage.getItem('zxh-lang') || 'en'; } catch(e) {}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ur' : 'en';
  try { localStorage.setItem('zxh-lang', currentLang); } catch(e) {}
  const label = document.getElementById('lang-label');
  if (label) label.textContent = currentLang.toUpperCase();
  document.documentElement.lang = currentLang === 'ur' ? 'ur' : 'en';
  showToast(currentLang === 'ur' ? '🇵🇰 Urdu mode on' : '🇬🇧 English mode on', 'info', 1500);
  playSynthClick(500);
}

(function initLang() {
  const label = document.getElementById('lang-label');
  if (label) label.textContent = currentLang.toUpperCase();
})();

/* =========================================================
   10. GUESTBOOK
   ========================================================= */
const GB_KEY = 'zxh-guestbook-entries';

function loadGuestbook() {
  let entries = [];
  try { entries = JSON.parse(localStorage.getItem(GB_KEY)) || []; } catch(e) {}
  renderGuestbook(entries);
}

function renderGuestbook(entries) {
  const container = document.getElementById('guestbook-entries');
  const empty = document.getElementById('gb-empty');
  if (!container) return;

  if (!entries.length) {
    container.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }
  if (empty) empty.style.display = 'none';

  container.innerHTML = entries.slice(0, 10).map(e => `
    <div class="gb-entry">
      <div class="flex items-start gap-3">
        <div class="gb-avatar">${e.name.charAt(0).toUpperCase()}</div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <p class="font-syne font-bold text-slate-900 text-sm truncate">${escapeHtml(e.name)}</p>
            ${e.city ? `<span class="font-space text-[10px] text-slate-500">· ${escapeHtml(e.city)}</span>` : ''}
          </div>
          <p class="font-outfit text-slate-600 text-xs sm:text-sm leading-relaxed break-words">${escapeHtml(e.message)}</p>
          <p class="font-space text-[9px] text-slate-400 mt-2">${e.date}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function handleGuestbookSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('gb-name').value.trim();
  const city = document.getElementById('gb-city').value.trim();
  const message = document.getElementById('gb-message').value.trim();
  if (!name || !message) return;

  let entries = [];
  try { entries = JSON.parse(localStorage.getItem(GB_KEY)) || []; } catch(e) {}

  entries.unshift({
    name, city, message,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  });

  try { localStorage.setItem(GB_KEY, JSON.stringify(entries.slice(0, 50))); } catch(e) {}

  renderGuestbook(entries);
  e.target.reset();
  document.getElementById('gb-char-count').textContent = '0 / 220 characters';
  showToast('✨ Thanks for signing! Your message is live.', 'success', 3000);
  playSynthClick(880);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

/* =========================================================
   11. CHATBOT
   ========================================================= */
const CHATBOT_RESPONSES = {
  'services': 'Main yeh services offer karta hoon:\n\n🎨 3D WebGL Web Apps\n⚙️ Single-File PHP Tools\n🤖 Custom Telegram Bots\n🚀 Full-Stack Enterprise Apps\n\nKonsi service ke baare mein detail chahiye?',
  'pricing': 'Pricing packages:\n\n🌱 Starter — $199\n🔥 Professional — $499\n💎 Enterprise — Custom\n\nDetail ke liye Pricing section dekho!',
  'timeline': 'Delivery timeline:\n\n⚡ Starter: 3 din\n🔥 Professional: 5 din\n💎 Enterprise: 1-3 hafte',
  'projects': '40+ live projects hain! 🔥\n\n🎬 Media Downloader\n📺 Official TV\n🎨 AI Image Generator\n🛠️ Toolkit Generator\n\nProjects section mein sab live demos dekho!',
  'contact': 'Contact karne ke liye:\n\n💬 WhatsApp: +92 300 1234567\n📧 Email: official.zxh@gmail.com\n✈️ Telegram: @ZXH_OFFICIAL',
  'greeting': 'Assalam-o-Alaikum! 👋 Kaise madad kar sakta hoon?',
  'default': 'Achha sawal hai! 🤔 Direct WhatsApp pe baat karo — fast reply milega.\n\n💬 wa.me/923001234567'
};

function toggleChatbot() {
  const panel = document.getElementById('chatbot-panel');
  const fab = document.getElementById('chatbot-fab');
  if (!panel) return;
  panel.classList.toggle('hidden');
  fab.classList.toggle('chat-open');
  if (!panel.classList.contains('hidden')) {
    const input = document.getElementById('chat-input');
    if (input) input.focus();
  }
  playSynthClick(600);
}

function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  addChatBubble(msg, 'user');
  input.value = '';
  setTimeout(() => addChatBubble(getBotReply(msg), 'bot'), 700);
}

function sendQuickReply(msg) {
  addChatBubble(msg, 'user');
  setTimeout(() => addChatBubble(getBotReply(msg), 'bot'), 600);
  playSynthClick(520);
}

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('servic') || lower.includes('kya karte')) return CHATBOT_RESPONSES.services;
  if (lower.includes('pric') || lower.includes('cost') || lower.includes('kitna')) return CHATBOT_RESPONSES.pricing;
  if (lower.includes('time') || lower.includes('long') || lower.includes('kab')) return CHATBOT_RESPONSES.timeline;
  if (lower.includes('project') || lower.includes('work') || lower.includes('demo')) return CHATBOT_RESPONSES.projects;
  if (lower.includes('contact') || lower.includes('reach') || lower.includes('rabta')) return CHATBOT_RESPONSES.contact;
  if (lower.match(/^(hi|hello|salam|assalam|hey|aoa)/)) return CHATBOT_RESPONSES.greeting;
  return CHATBOT_RESPONSES.default;
}

function addChatBubble(text, sender) {
  const container = document.getElementById('chat-messages');
  if (!container) return;
  const quickReplies = document.getElementById('chat-quick-replies');
  if (quickReplies && sender === 'user') quickReplies.remove();

  const bubble = document.createElement('div');
  bubble.className = sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot';
  bubble.style.whiteSpace = 'pre-line';
  bubble.textContent = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
  setTimeout(() => { container.scrollTop = container.scrollHeight; }, 100);
}

/* =========================================================
   12. EXIT-INTENT POPUP
   ========================================================= */
let exitShown = false;

function shouldShowExit() {
  if (exitShown) return false;
  try { if (localStorage.getItem('zxh-exit-shown')) return false; } catch(e) {}
  return true;
}

function showExitPopup() {
  if (!shouldShowExit()) return;
  exitShown = true;
  try { localStorage.setItem('zxh-exit-shown', '1'); } catch(e) {}
  const popup = document.getElementById('exit-popup');
  if (!popup) return;
  popup.classList.remove('hidden');
  popup.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeExitPopup(dismissed) {
  const popup = document.getElementById('exit-popup');
  if (!popup) return;
  popup.classList.add('hidden');
  popup.classList.remove('flex');
  document.body.style.overflow = '';
  if (dismissed) showToast('Koi baat nahi! Jab zarurat ho, main yahin hoon. 👋', 'info', 2500);
}

function handleExitForm(e) {
  e.preventDefault();
  closeExitPopup();
  showToast('🎉 Excellent! Check your email for the consultation link.', 'success', 5000);
  playSynthClick(880);
}

if (!isTouch) {
  let exitTimer;
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 50 && !exitShown) {
      clearTimeout(exitTimer);
      exitTimer = setTimeout(showExitPopup, 400);
    }
  });
}

if (isTouch) {
  setTimeout(() => { if (shouldShowExit()) showExitPopup(); }, 45000);
  let fired = false;
  window.addEventListener('scroll', () => {
    if (fired || exitShown) return;
    const scrolled = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
    if (scrolled > 0.7) {
      fired = true;
      setTimeout(() => { if (shouldShowExit()) showExitPopup(); }, 2000);
    }
  }, { passive: true });
}

/* =========================================================
   13. CONTACT FORM (WEB3FORMS)
   ========================================================= */
async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = document.getElementById('submit-btn');
  const submitText = document.getElementById('submit-text');
  const originalText = submitText.innerHTML;

  if (WEB3FORMS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
    submitBtn.disabled = true;
    submitText.innerHTML = 'SENDING... <i class="fa-solid fa-spinner fa-spin ml-2"></i>';
    playSynthClick(880);
    setTimeout(() => {
      showToast('🚀 Demo mode! Get FREE key at web3forms.com', 'success', 5000);
      form.reset();
      submitBtn.disabled = false;
      submitText.innerHTML = originalText;
    }, 1200);
    return;
  }

  submitBtn.disabled = true;
  submitText.innerHTML = 'TRANSMITTING... <i class="fa-solid fa-spinner fa-spin ml-2"></i>';
  playSynthClick(880);

  try {
    const formData = new FormData(form);
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData
    });
    const data = await res.json();
    if (data.success) {
      showToast('🚀 Message sent! ZXH will reply within 24 hours.', 'success', 5000);
      form.reset();
    } else {
      showToast('❌ ' + (data.message || 'Something went wrong.'), 'error', 5000);
    }
  } catch (err) {
    showToast('❌ Network error. Please try again.', 'error', 5000);
  } finally {
    submitBtn.disabled = false;
    submitText.innerHTML = originalText;
  }
}

/* =========================================================
   14. TILT EFFECT (Desktop only)
   ========================================================= */
if (!isTouch && !prefersReduce) {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width  / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      card.style.transform = `perspective(1000px) rotateX(${-y / 22}deg) rotateY(${x / 22}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
}

/* =========================================================
   15. COUNT-UP METRICS
   ========================================================= */
(function countUp() {
  const counters = document.querySelectorAll('.count-up');
  if (!counters.length) return;

  const runCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
})();

/* =========================================================
   16. SMOOTH SCROLL
   ========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = window.innerWidth < 1024 ? 90 : 100;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: prefersReduce ? 'auto' : 'smooth' });
  });
});

/* =========================================================
   17. WHATSAPP TOOLTIP AUTO-HIDE
   ========================================================= */
(function whatsappTooltip() {
  const tip = document.getElementById('whatsapp-tooltip');
  if (!tip) return;
  try {
    if (!sessionStorage.getItem('zxh-wa-tip-shown')) {
      sessionStorage.setItem('zxh-wa-tip-shown', '1');
      setTimeout(() => tip.classList.add('hidden-tip'), 8000);
    } else {
      setTimeout(() => tip.classList.add('hidden-tip'), 3000);
    }
  } catch(e) {
    setTimeout(() => tip.classList.add('hidden-tip'), 8000);
  }

  if (!isTouch) {
    const fab = document.getElementById('whatsapp-fab');
    if (fab) {
      fab.addEventListener('mouseenter', () => tip.classList.remove('hidden-tip'));
    }
  }
})();

/* =========================================================
   18. SCROLL PROGRESS BAR
   ========================================================= */
(function scrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  let ticking = false;
  function update() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = percent + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
})();

/* =========================================================
   19. GSAP ANIMATIONS
   ========================================================= */
(function gsapAnimations() {
  if (prefersReduce || typeof gsap === 'undefined') {
    document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('.hero-title-1', { y: 60, opacity: 0, duration: 1, delay: 0.3 })
    .from('.hero-title-2', { y: 60, opacity: 0, duration: 1 }, '-=0.75')
    .from('.hero-el', { y: 30, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.6')
    .from('.hero-metric', { y: 40, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.4');

  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      }
    );
  });

  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.92 },
      {
        opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });

  gsap.utils.toArray('.stagger-group').forEach(group => {
    gsap.fromTo(group.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 80%', toggleActions: 'play none none none' }
      }
    );
  });

  gsap.utils.toArray('.liquid-blob').forEach(blob => {
    const speed = parseFloat(blob.getAttribute('data-blob-speed')) || 0.2;
    gsap.to(blob, {
      y: () => window.innerHeight * speed * 3,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      }
    });
  });
})();

/* =========================================================
   20. INIT + LIVE THEME SYNC
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  updateThemeIcon();
  renderProjects();
  loadGuestbook();

  // Guestbook character counter
  const ta = document.getElementById('gb-message');
  const counter = document.getElementById('gb-char-count');
  if (ta && counter) {
    ta.addEventListener('input', () => {
      counter.textContent = `${ta.value.length} / 220 characters`;
    });
  }
});

// If DOMContentLoaded already fired (defer scripts)
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  updateThemeIcon();
  renderProjects();
  loadGuestbook();
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('zxh-theme')) {
    document.documentElement.classList.toggle('dark', e.matches);
    updateThemeIcon();
  }
});