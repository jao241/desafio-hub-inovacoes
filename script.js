const contrastButton = document.querySelector('#contrast');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 650px)');

function setContrast(enabled) {
  document.body.classList.toggle('high-contrast', enabled);
  contrastButton.setAttribute('aria-pressed', String(enabled));
}
try { setContrast(localStorage.getItem('ifba-contrast') === 'true'); } catch (_) { /* Storage is optional. */ }
contrastButton.addEventListener('click', () => {
  const enabled = !document.body.classList.contains('high-contrast');
  setContrast(enabled);
  try { localStorage.setItem('ifba-contrast', String(enabled)); } catch (_) { /* Keep the current setting. */ }
});
function updateMenu() {
  menuButton.hidden = !mobile.matches;
  navigation.hidden = mobile.matches;
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.hidden = expanded;
});
navigation.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) {
    navigation.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }
});
mobile.addEventListener('change', updateMenu);
updateMenu();

const banners = [...document.querySelectorAll('#banner-list > a')];
const bannerControls = document.querySelector('.banner-controls');
const bannerStatus = document.querySelector('#banner-status');
const bannerDots = document.querySelector('.banner-dots');
let bannerIndex = 0;

function showBanner(index) {
  bannerIndex = (index + banners.length) % banners.length;
  banners.forEach((banner, i) => { banner.hidden = i !== bannerIndex; });
  bannerStatus.textContent = `Aviso ${bannerIndex + 1} de ${banners.length}: ${banners[bannerIndex].querySelector('img').alt}`;
  bannerDots.querySelectorAll('button').forEach((button, i) => {
    button.setAttribute('aria-current', String(i === bannerIndex));
  });
}

banners.forEach((banner, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'banner-dot';
  button.setAttribute('aria-label', `Mostrar aviso: ${banner.querySelector('img').alt}`);
  button.addEventListener('click', () => showBanner(index));
  bannerDots.append(button);
});
if (banners.length) {
  showBanner(0);
  bannerControls.hidden = false;
  document.querySelector('#banner-prev').addEventListener('click', () => showBanner(bannerIndex - 1));
  document.querySelector('#banner-next').addEventListener('click', () => showBanner(bannerIndex + 1));
}

document.querySelector('a[href="#servicos"]').addEventListener('click', () => {
  document.querySelector('#servicos').open = true;
});
