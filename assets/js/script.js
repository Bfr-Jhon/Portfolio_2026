/* ============================================================
   CONFIGURAÇÃO
============================================================ */
const GH_USER = 'Bfr-Jhon';
 
/* Linguagens de markup/estilo — ignoradas, usam ícone GitHub */
const SKIP_LANGS = new Set(['HTML', 'CSS', 'SCSS', 'Sass', 'Less', 'Markdown', 'MDX']);
 
/* SVGs locais para linguagens principais */
const LANG_ICON = {
  'JavaScript':  './assets/icons/languages/javascript.svg',
  'TypeScript':  './assets/icons/languages/typescript.svg',
  'Java':        './assets/icons/languages/java.svg',
  'Python':      './assets/icons/languages/python.svg',
  'C#':          './assets/icons/languages/csharp.svg',
  'Go':          './assets/icons/languages/go.svg',
  'Kotlin':      './assets/icons/languages/kotlin.svg',
  'PHP':         './assets/icons/languages/php.svg',
  'Swift':       './assets/icons/languages/swift.svg',
  'default':     './assets/icons/languages/github.svg',
};
 
function getLangIcon(lang) {
  if (!lang || SKIP_LANGS.has(lang)) return LANG_ICON['default'];
  return LANG_ICON[lang] || LANG_ICON['default'];
}
 
function getLangLabel(lang) {
  if (!lang || SKIP_LANGS.has(lang)) return null;
  return lang;
}
 
/* ============================================================
   SCROLL REVEAL
============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.08 });
 
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
 
/* ============================================================
   GITHUB API
============================================================ */
async function loadGitHub() {
  try {
    /* Perfil */
    const profileRes = await fetch(`https://api.github.com/users/${GH_USER}`);
    const profile = await profileRes.json();
 
    /* Foto */
    const avatar = document.getElementById('gh-avatar');
    if (avatar && profile.avatar_url) {
      avatar.src = profile.avatar_url;
    }
 
    /* Contadores */
    setCounter('gh-followers', profile.followers);
    setCounter('gh-repos',     profile.public_repos);
 
    /* Repositórios */
    const reposRes = await fetch(
      `https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=30`
    );
    const repos = await reposRes.json();
 
    const filtered = repos
      .filter(r => !r.fork && r.name.toLowerCase() !== GH_USER.toLowerCase())
      .sort((a, b) =>
        (b.stargazers_count - a.stargazers_count) ||
        (new Date(b.updated_at) - new Date(a.updated_at))
      )
      .slice(0, 9);
 
    buildSwiper(filtered);
 
  } catch (err) {
    console.warn('GitHub API falhou — exibindo fallback.', err);
    buildFallback();
  }
}
 
function setCounter(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val ?? '—';
}
 
/* ============================================================
   SWIPER — CARDS DOS PROJETOS
============================================================ */
function buildSwiper(repos) {
  const wrapper = document.getElementById('swiper-wrapper');
  if (!wrapper) return;
 
  const slides = repos.map((repo, i) => {
    const lang      = repo.language;
    const icon      = getLangIcon(lang);
    const langLabel = getLangLabel(lang);
    const desc      = repo.description || 'Sem descrição disponível.';
    const topics    = (repo.topics || []).slice(0, 3);
    const tags      = [langLabel, ...topics].filter(Boolean);
    const tagsHTML  = tags.map(t => `<span class="stack-tag">${t}</span>`).join('');
 
    const demoLink = repo.homepage
      ? `<a href="${repo.homepage}" target="_blank" class="project-link">
           ${svgExternalLink()} Demo
         </a>`
      : '';
 
    return `
      <div class="swiper-slide">
        <div class="project-card">
          <div class="project-image-area">
            <img src="${icon}" alt="${langLabel || 'GitHub'}" loading="lazy"
              onerror="this.src='./assets/icons/languages/github.svg'">
          </div>
          <div class="project-body">
            <span class="project-number">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="project-title">${repo.name}</h3>
            <p class="project-desc">${desc}</p>
            <div class="project-stack">${tagsHTML}</div>
            <div class="project-links">
              <a href="${repo.html_url}" target="_blank" class="project-link">
                ${svgGitHub()} GitHub
              </a>
              ${demoLink}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
 
  wrapper.innerHTML = slides;
  initSwiper();
}
 
function buildFallback() {
  const fallback = [
    {
      num: '01', title: 'API de Autenticação',
      desc: 'Sistema completo com JWT, refresh tokens, controle de permissões e OAuth2.',
      lang: 'TypeScript', tags: ['Node.js', 'NestJS', 'PostgreSQL'],
      gh: 'https://github.com/Bfr-Jhon', demo: ''
    },
    {
      num: '02', title: 'Dashboard Financeiro',
      desc: 'App full-stack para gestão financeira com gráficos interativos e relatórios.',
      lang: 'JavaScript', tags: ['React', 'Node.js', 'MongoDB'],
      gh: 'https://github.com/Bfr-Jhon', demo: ''
    },
    {
      num: '03', title: 'E-commerce Full-Stack',
      desc: 'Plataforma completa com carrinho, pagamentos integrados e painel admin.',
      lang: 'Java', tags: ['Spring', 'Next.js', 'PostgreSQL'],
      gh: 'https://github.com/Bfr-Jhon', demo: ''
    },
  ];
 
  const wrapper = document.getElementById('swiper-wrapper');
  if (!wrapper) return;
 
  wrapper.innerHTML = fallback.map(p => `
    <div class="swiper-slide">
      <div class="project-card">
        <div class="project-image-area">
          <img src="${getLangIcon(p.lang)}" alt="${p.lang}" loading="lazy">
        </div>
        <div class="project-body">
          <span class="project-number">${p.num}</span>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc}</p>
          <div class="project-stack">
            ${[p.lang, ...p.tags].map(t => `<span class="stack-tag">${t}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${p.gh}" target="_blank" class="project-link">${svgGitHub()} GitHub</a>
          </div>
        </div>
      </div>
    </div>`).join('');
 
  initSwiper();
}
 
function initSwiper() {
  new Swiper('.projects-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: false,
    grabCursor: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      600: { slidesPerView: 2 },
      900: { slidesPerView: 3 },
    },
  });
}
 
/* SVGs inline */
function svgGitHub() {
  return `<svg viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`;
}
function svgExternalLink() {
  return `<svg viewBox="0 0 24 24"><path d="M14 3v2H5v14h14v-9h2v10a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1h10zm7 0v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H13V3h8z"/></svg>`;
}
 
/* ============================================================
   VALIDAÇÃO DO FORMULÁRIO
============================================================ */
const form = document.getElementById('formulario');
if (form) {
  form.addEventListener('submit', function (e) {
    let valid = true;
 
    const fields = [
      { id: 'nome',     errId: 'erro-nome',     msg: 'Por favor, informe seu nome.' },
      { id: 'email',    errId: 'erro-email',    msg: 'Informe um e-mail válido.' },
      { id: 'assunto',  errId: 'erro-assunto',  msg: 'Informe o assunto.' },
      { id: 'mensagem', errId: 'erro-mensagem', msg: 'Escreva sua mensagem.' },
    ];
 
    fields.forEach(({ id, errId, msg }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(errId);
      const val   = input.value.trim();
 
      const emailOk = id !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
 
      if (!val || !emailOk) {
        errEl.textContent = msg;
        input.style.borderColor = '#f87171';
        valid = false;
      } else {
        errEl.textContent = '';
        input.style.borderColor = '';
      }
    });
 
    if (!valid) e.preventDefault();
  });
}
 
/* ============================================================
   INIT
============================================================ */
loadGitHub();
 