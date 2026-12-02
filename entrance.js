(() => {
  const field = document.getElementById('field');
  const slider = document.getElementById('stage');
  const state = document.getElementById('state');
  const enter = document.getElementById('enter');
  const announce = document.getElementById('announcement');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const last = Number(slider.max);
  const frames = Array.from({length: last + 1}, (_, i) =>
    'fields/' + String(i).padStart(2, '0') + '.webp');
  let timer;
  let navigating = false;
  let current = Number(slider.value);
  function paint(i) {
    current = i;
    field.src = frames[i];
    slider.value = i;
    state.textContent = i < 16 ? 'Mixed state' : i < 27 ? 'Domains emerging' : 'Coarsening';
    field.alt = 'Illustrative concentration field · ' + state.textContent;
    slider.setAttribute('aria-valuetext', state.textContent + ', frame ' + (i + 1) + ' of ' + frames.length);
  }
  function stop() { window.clearTimeout(timer); }
  function finish() {
    if (navigating) window.location.assign(enter.href);
  }
  function play(toProfile) {
    stop();
    navigating = toProfile;
    if (toProfile && reduced.matches) { finish(); return; }
    paint(0);
    if (toProfile) {
      enter.textContent = 'Enter profile now';
      announce.textContent = 'Playing phase separation. Your academic profile will open in five seconds.';
    }
    function next() {
      if (current < last) {
        paint(current + 1);
        timer = window.setTimeout(next, 108);
      } else {
        timer = window.setTimeout(finish, 500);
      }
    }
    timer = window.setTimeout(next, 150);
  }
  function manual() {
    stop(); navigating = false;
    enter.textContent = 'Start the experiment';
    announce.textContent = '';
  }
  enter.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || navigating) return;
    event.preventDefault(); play(true);
  });
  document.querySelector('.scrub').hidden = false;
  slider.addEventListener('input', () => { manual(); paint(Number(slider.value)); });
  document.getElementById('replay').addEventListener('click', () => { manual(); play(false); });
  window.addEventListener('pagehide', manual);
  frames.forEach(src => { const image = new Image(); image.src = src; });
})();
