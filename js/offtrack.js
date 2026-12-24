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

const movie = document.querySelector('#movie');
const playButton = document.querySelector('.play');
function showPoster() {
  movie.controls = false;
  playButton.hidden = false;
}
showPoster();
playButton.addEventListener('click', () => {
  playButton.hidden = true;
  movie.controls = true;
  movie.focus({ preventScroll: true });
  movie.play().catch(showPoster);
});
movie.addEventListener('ended', () => {
  movie.load();
  showPoster();
});
