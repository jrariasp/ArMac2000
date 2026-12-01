const toggle = document.querySelector('.theme');
let saved; try { saved = localStorage.getItem('armac-theme'); } catch {}
function setTheme(dark) { document.body.classList.toggle('dark', dark); toggle.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'); toggle.setAttribute('aria-pressed', String(dark)); }
setTheme(saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
toggle.addEventListener('click', () => { const dark = !document.body.classList.contains('dark'); setTheme(dark); try { localStorage.setItem('armac-theme', dark ? 'dark' : 'light'); } catch {} });
const links = [...document.querySelectorAll('nav a')];
const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) { links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id)); } }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
document.querySelectorAll('main[id], section[id]').forEach(section => observer.observe(section));
