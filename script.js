// Catalog directories — hardcoded since a static page can't list directories.
const CATALOG = [
  'bokeh_background',
  'color_wave',
  'falling_autumn',
  'liquid_effect',
  'live-clouds',
  'morphing_ball',
  'orrery_animated',
  'sparkling_boxes',
  'toy_particles',
  'tube_cursor',
];

const ROTATION_MS = 60 * 60 * 1000;

const frame = document.getElementById('frame');
let index = 0;
let timer;

function show(i) {
  index = ((i % CATALOG.length) + CATALOG.length) % CATALOG.length;
  frame.src = `catalog/${CATALOG[index]}/index.html`;
}

function scheduleRotation() {
  clearTimeout(timer);
  timer = setTimeout(next, ROTATION_MS);
}

function next() {
  show(index + 1);
  scheduleRotation();
}

function onKeydown(e) {
  if (e.code === 'Space') {
    e.preventDefault();
    next();
  }
}

window.addEventListener('keydown', onKeydown);

// Forward spacebar presses from inside the iframe (same-origin only).
frame.addEventListener('load', () => {
  try {
    frame.contentWindow.addEventListener('keydown', onKeydown);
  } catch (_) {
    // Cross-origin (e.g. file://) — the parent listener covers a focused parent.
  }
});

show(0);
scheduleRotation();
