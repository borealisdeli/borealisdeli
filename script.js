// Generate 500 multicolored twinkling stars inside .page-canvas
document.querySelectorAll('.page-canvas').forEach(canvas => {
  const layer = document.createElement('div');
  layer.className = 'stars-layer';
  layer.setAttribute('aria-hidden', 'true');

  const colors = [
    '#FFFFFF', // White (most common)
    '#FFFFFF',
    '#FFF9E6', // Warm white
    '#F29B5B', // Text gradient orange
    '#F7B964', // Text gradient gold
    '#FCE588', // Text gradient yellow
    '#E8C77A', // Classic gold
    '#9EE6FF', // Light blue
    '#C99BFF'  // Soft purple
  ];

  const count = 1300;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    const size = Math.random() * 2.5 + 1.2; // 1.2px to 3.7px
    const color = colors[Math.floor(Math.random() * colors.length)];

    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.background = color;
    s.style.boxShadow = `0 0 ${size * 2.5}px ${color}`;
    s.style.setProperty('--dur', `${(Math.random() * 2.5 + 1.5).toFixed(2)}s`);
    s.style.setProperty('--del', `${(Math.random() * 4).toFixed(2)}s`);

    layer.appendChild(s);
  }
  canvas.prepend(layer);
});

const revealEls = document.querySelectorAll('.feature, .reviews, .tubs-stage, .lattes-stage, .about-crafted, .about-taste');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));