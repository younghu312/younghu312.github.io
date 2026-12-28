const root = document.documentElement;
root.classList.add('js');

// Map bookmarks from the former single-page site to their permanent pages.
if (location.pathname === '/' || location.pathname === '/index.html') {
  const legacy = new Map([
    ['#internships', '/experience/'], ['#experience', '/experience/'],
    ['#research', '/research/'], ['#education', '/education/'],
    ['#about', '/education/#about'], ['#projects', '/projects/']
  ]);
  const redirect = legacy.get(location.hash);
  if (redirect) location.replace(redirect);
}

function applyTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', dark);
}
function restoreTheme() {
  try {
    applyTheme(localStorage.getItem('theme') === 'dark');
  } catch {
    applyTheme(root.dataset.theme === 'dark');
  }
}
restoreTheme();
window.addEventListener('pageshow', restoreTheme);

document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const theme = document.querySelector('.theme-toggle');
  theme.hidden = false;
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    applyTheme(root.dataset.theme !== 'dark');
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // The switch also works when storage is disabled.
    }
  });

  const menu = document.querySelector('.menu-toggle');
  if (menu) {
    menu.hidden = false;
    const open = () => menu.getAttribute('aria-expanded') === 'true';
    const close = () => menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => menu.setAttribute('aria-expanded', !open()));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && open()) {
        close();
        menu.focus();
      }
    });
    for (const type of ['click', 'focusin']) {
      document.addEventListener(type, event => {
        if (!menu.closest('nav').contains(event.target) || (type === 'click' && event.target.closest('a'))) close();
      });
    }
    window.addEventListener('pagehide', close);
    matchMedia('(width <= 48rem)').addEventListener('change', close);
  }
});
