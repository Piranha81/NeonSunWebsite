const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');

function enableSelector() {
  const controls = hero.querySelector('.controls');
  const buttons = [...controls.querySelectorAll('.switch button')];
  const slides = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  if (!slides.every(slide => slide && 'inert' in slide)) return;

  const images = slides.map(slide => slide.querySelector('img'));
  let current = 0;
  let exchange = [];

  function settle() {
    exchange.forEach(animation => animation.cancel());
    exchange = [];
    hero.classList.remove('exchanging');
  }

  // Translate outside the perspective projection so the last pose is edge-on.
  function pose(side, distance, depth, angle, layer) {
    return {
      transform: 'translateX(clamp(-' + distance + 'px, ' + side * distance / 12 + 'vw, ' + distance + 'px)) ' +
        'perspective(900px) translateZ(' + depth + 'px) rotateY(' + side * angle + 'deg)',
      visibility: 'visible',
      zIndex: layer
    };
  }

  function move() {
    if (reduced.matches || !Element.prototype.animate) return;
    if (exchange.length) {
      // Reverse both tracks at the current playhead, even on repeated input.
      exchange.forEach(animation => animation.reverse());
      return;
    }

    hero.classList.add('exchanging');
    exchange = images.map((image, i) => {
      const side = i ? 1 : -1;
      const frames = [
        pose(side, 0, 0, 0, 2),
        pose(side, 185, -210, 54, 1),
        pose(side, 262, -500, 90, 0)
      ];
      return image.animate(i === current ? frames.reverse() : frames, {
        duration: 840, easing: 'ease-in-out', fill: 'both'
      });
    });
    exchange[0].onfinish = settle;
  }

  function select(index) {
    if (current === index) return;
    current = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      slides[i].inert = i !== index;
    });
    move();
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  reduced.addEventListener('change', settle);
  slides[1].inert = true;
  controls.hidden = false;
}

function enableRibbon() {
  if (!Element.prototype.animate || !CSS.supports('d', 'path("M0 0 L1 1")') ||
      !('IntersectionObserver' in window)) return;

  const paths = [...hero.querySelectorAll('.mesh path')];
  let visible = false;
  let waves = [];

  function wave(path, index) {
    const rest = path.getAttribute('d');
    const layer = index / (paths.length - 1);
    // Sample one periodic wave across the existing Bézier control points.
    const frames = Array.from({ length: 33 }, (_, step) => {
      const phase = (step % 32) * Math.PI / 16;
      const curve = rest.replace(/(\d+) (-?\d+)/g, (_, x, y) => {
        const roll = 43 * Math.sin(x / 190 - phase + layer * 1.3);
        const fold = 17 * Math.cos(x / 104 - 2 * phase - layer);
        return x + ' ' + (Number(y) + roll + fold).toFixed(2);
      });
      return { d: 'path("' + curve + '")' };
    });
    return path.animate(frames, { duration: 16000, iterations: Infinity });
  }

  function sync() {
    if (reduced.matches) {
      waves.forEach(animation => animation.cancel());
      waves = [];
      return;
    }
    const running = visible && !document.hidden;
    if (running && !waves.length) waves = paths.map(wave);
    waves.forEach(animation => running ? animation.play() : animation.pause());
  }

  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
  sync();
}

enableSelector();
enableRibbon();
