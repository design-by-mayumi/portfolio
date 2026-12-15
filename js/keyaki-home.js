const toggle = document.querySelector('.controls button');
const menu = document.querySelector('#menu');
const controls = document.querySelector('.controls');

function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

function updateControls() {
  const mobile = window.matchMedia('(max-width:767px)').matches;
  const visible = mobile
    ? document.querySelector('header').getBoundingClientRect().bottom <= 0
    : window.scrollY >= window.innerHeight * 0.9;
  document.body.classList.toggle('past', visible);
  if (!visible) setMenu(false);
}

toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
controls.addEventListener('focusout', event => {
  if (!controls.contains(event.relatedTarget)) setMenu(false);
});
window.addEventListener('scroll', updateControls, { passive:true });
window.addEventListener('resize', updateControls);
window.addEventListener('pageshow', updateControls);
updateControls();

const viewer = document.querySelector('#viewer');
const pan = viewer.querySelector('.pan');
const large = pan.querySelector('img');
let lastButton;
document.querySelectorAll('.zoom').forEach(button => {
  button.addEventListener('click', event => {
    viewer.classList.toggle('pointer-open', event.pointerType === 'touch' || event.detail > 0);
    const photo = button.querySelector('img');
    lastButton = button;
    large.src = photo.currentSrc || photo.src;
    large.alt = photo.alt;
    large.className = button.classList.contains('screen') ? 'screen' : 'mockup';
    if (photo.src.endsWith('keyaki-home-mobile-full.png')) large.classList.add('mobile');
    large.width = photo.naturalWidth || Number(photo.getAttribute('width'));
    large.height = photo.naturalHeight || Number(photo.getAttribute('height'));
    document.documentElement.classList.add('viewing');
    viewer.showModal();
    pan.scrollTop = 0;
  });
});
viewer.addEventListener('keydown', () => viewer.classList.remove('pointer-open'));
viewer.addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => {
  document.documentElement.classList.remove('viewing');
  lastButton?.focus({ preventScroll:true });
});
