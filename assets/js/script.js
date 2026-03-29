
/* ── SCROLL REVEAL ───────────────────────────────── */
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.08 });
reveals.forEach(el => observer.observe(el));
 
/* ── GITHUB API ──────────────────────────────────── */
const GH_USER = 'Bfr-Jhon';
 
// Linguagens mais comuns nos repos → tags do card
const LANG_COLORS = {
  'JavaScript': '#f1e05a', 'TypeScript': '#3178c6',
  'Java': '#b07219', 'Python': '#3572A5',
  'CSS': '#563d7c', 'HTML': '#e34c26',
  'Shell': '#89e051', 'Go': '#00ADD8'
};
 
async function loadGitHub() {
  try {
    // Perfil
    const profileRes = await fetch(`https://api.github.com/users/${GH_USER}`);
    const profile = await profileRes.json();
 
    const setNum = (id, val) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = val; el.classList.remove('loading-pulse'); el.style = ''; }
    };
    setNum('gh-followers', profile.followers ?? '—');
    setNum('gh-repos', profile.public_repos ?? '—');
    setNum('gh-following', profile.following ?? '—');
 
    // Repositórios
    const reposRes = await fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=12`);
    const repos = await reposRes.json();
 
    // Filtra forks, ordena por stars+updates, pega até 8
    const filtered = repos
      .filter(r => !r.fork && r.name.toLowerCase() !== GH_USER.toLowerCase())
      .sort((a, b) => (b.stargazers_count - a.stargazers_count) || new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 8);
 
    buildSwiper(filtered);
  } catch (e) {
    console.warn('GitHub API falhou, exibindo fallback:', e);
    buildFallback();
  }
}
 
function buildSwiper(repos) {
  const wrapper = document.getElementById('swiper-wrapper');
  if (!wrapper) return;
 
  const svgGH = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`;
  const svgLink = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M14 3v2H5v14h14v-9h2v10a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1h10zm7 0v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H13V3h8z"/></svg>`;
 
  const slides = repos.map((repo, i) => {
    const lang = repo.language || 'Code';
    const desc = repo.description || 'Sem descrição disponível.';
    const tags = [lang, ...(repo.topics || []).slice(0, 3)].filter(Boolean);
    const tagsHTML = tags.map(t => `<span class="stack-tag">${t}</span>`).join('');
    const demoLink = repo.homepage
      ? `<a href="${repo.homepage}" target="_blank" class="project-link">${svgLink} Demo</a>`
      : '';
 
    return `
      <div class="swiper-slide">
        <div class="project-card">
          <div class="project-image-area">
            <span style="font-family:'DM Mono',monospace;font-size:2rem;opacity:0.5">&lt;/&gt;</span>
          </div>
          <span class="project-number">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="project-title">${repo.name}</h3>
          <p class="project-desc">${desc}</p>
          <div class="project-stack">${tagsHTML}</div>
          <div class="project-links">
            <a href="${repo.html_url}" target="_blank" class="project-link">${svgGH} GitHub</a>
            ${demoLink}
          </div>
        </div>
      </div>`;
  }).join('');
 
  wrapper.innerHTML = slides;
  initSwiper();
}
 
function buildFallback() {
  const fallback = [
    { num:'01', title:'API de Autenticação', desc:'Sistema completo de autenticação com JWT, refresh tokens, controle de permissões e integração com OAuth2.', tags:['Node.js','NestJS','PostgreSQL','JWT'], gh:'#', demo:'#' },
    { num:'02', title:'Dashboard Financeiro', desc:'Aplicação full-stack para gestão financeira pessoal com gráficos interativos, categorização automática e relatórios.', tags:['React','TypeScript','Node.js','MongoDB'], gh:'#', demo:'#' },
    { num:'03', title:'E-commerce Full-Stack', desc:'Plataforma completa de e-commerce com carrinho, pagamentos integrados, painel admin e notificações em tempo real.', tags:['Next.js','Java','Spring','PostgreSQL'], gh:'#', demo:'#' },
  ];
  const svgGH = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`;
  const svgLink = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M14 3v2H5v14h14v-9h2v10a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1h10zm7 0v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H13V3h8z"/></svg>`;
  const wrapper = document.getElementById('swiper-wrapper');
  wrapper.innerHTML = fallback.map(p => `
    <div class="swiper-slide">
      <div class="project-card">
        <div class="project-image-area"><span style="font-family:'DM Mono',monospace;font-size:2rem;opacity:0.5">&lt;/&gt;</span></div>
        <span class="project-number">${p.num}</span>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-stack">${p.tags.map(t=>`<span class="stack-tag">${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${p.gh}" class="project-link">${svgGH} GitHub</a>
          <a href="${p.demo}" class="project-link">${svgLink} Demo</a>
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
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      600:  { slidesPerView: 2 },
      900:  { slidesPerView: 3 },
    }
  });
}
 
/* ── FORM VALIDATION ─────────────────────────────── */
document.getElementById('formulario').addEventListener('submit', function(e) {
  let valid = true;
  const fields = [
    { id: 'nome',     errId: 'erro-nome',     msg: 'Por favor, informe seu nome.' },
    { id: 'email',    errId: 'erro-email',    msg: 'Informe um e-mail válido.' },
    { id: 'assunto',  errId: 'erro-assunto',  msg: 'Informe o assunto.' },
    { id: 'mensagem', errId: 'erro-mensagem', msg: 'Escreva sua mensagem.' },
  ];
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const err = document.getElementById(f.errId);
    const val = el.value.trim();
    const emailOk = f.id !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (!val || !emailOk) { err.textContent = f.msg; valid = false; }
    else { err.textContent = ''; }
  });
  if (!valid) e.preventDefault();
});
 
/* ── INIT ─────────────────────────────────────────── */
loadGitHub();
