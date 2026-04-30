/* ═══════════════════════════════════════════
   SPACE EXPLORER — explore.js
   Interactive Space Viewer with pan & zoom
   Enhanced Edition
═══════════════════════════════════════════ */

// ── Object Data ───────────────────────────
const spaceObjects = [
  {
    id: 0,
    title: 'Andromeda Galaxy',
    category: 'Galaxy',
    badge: 'M31',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/800px-Andromeda_Galaxy_%28with_h-alpha%29.jpg',
    fallback: 'https://images.unsplash.com/photo-1503152394-c571994fd383?w=700&q=80',
    meta: ['📍 Andromeda Constellation', '📏 2.537 Mly', '⭐ 1 trillion stars'],
    desc: 'The nearest major galaxy to us. Visible to the naked eye as a fuzzy patch. In ~4.5 billion years it will collide with the Milky Way to form a new elliptical galaxy called "Milkomeda".',
    facts: [
      { label: 'Type', value: 'Spiral SA(s)b' },
      { label: 'Diameter', value: '220,000 light-years' },
      { label: 'Distance', value: '2.537 million ly' },
      { label: 'Stars', value: '~1 trillion' },
    ]
  },
  {
    id: 1,
    title: 'Eagle Nebula — Pillars of Creation',
    category: 'Nebula',
    badge: 'M16',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/600px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
    fallback: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=700&q=80',
    meta: ['📍 Serpens Constellation', '📏 7,000 ly', '📅 Hubble 1995'],
    desc: 'The famous "Pillars of Creation" — a region of active star formation in the Eagle Nebula. Gas and dust columns 4–5 light-years tall serve as nurseries for new stellar systems.',
    facts: [
      { label: 'Type', value: 'Diffuse nebula' },
      { label: 'Pillar Height', value: '4–5 light-years' },
      { label: 'Distance', value: '7,000 light-years' },
      { label: 'Telescope', value: 'Hubble / JWST' },
    ]
  },
  {
    id: 2,
    title: 'Hellas Planitia — Mars Impact Basin',
    category: 'Crater',
    badge: 'Mars',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Hellas_Planitia_MOLA_zoom_64.jpg/600px-Hellas_Planitia_MOLA_zoom_64.jpg',
    fallback: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=700&q=80',
    meta: ['📍 Southern Mars', '📏 2,300 km diameter', '⬇️ −8.2 km depth'],
    desc: 'The largest impact crater on Mars — one of the deepest basins in the Solar System. Formed by a giant meteorite impact about 4 billion years ago. Air pressure here is twice as high as at Mars\' surface.',
    facts: [
      { label: 'Diameter', value: '2,300 km' },
      { label: 'Depth', value: '−8.2 km' },
      { label: 'Age', value: '~4 billion years' },
      { label: 'Planet', value: 'Mars' },
    ]
  },
  {
    id: 3,
    title: 'Crab Nebula',
    category: 'Supernova Remnant',
    badge: 'M1',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/600px-Crab_Nebula.jpg',
    fallback: 'https://images.unsplash.com/photo-1484600899469-230e8d1d59c0?w=700&q=80',
    meta: ['📍 Taurus Constellation', '📏 6,523 ly', '💥 Explosion: July 4, 1054'],
    desc: 'Remnant of a supernova that exploded 970 years ago — in 1054 CE. The explosion was observed by Chinese, Japanese and European astronomers. At its center is a pulsar — a neutron star rotating 30 times per second.',
    facts: [
      { label: 'Type', value: 'Supernova remnant' },
      { label: 'Size', value: '11 × 7 light-years' },
      { label: 'Distance', value: '6,523 light-years' },
      { label: 'Pulsar Rate', value: '30 rotations/sec' },
    ]
  },
  {
    id: 4,
    title: 'NGC 1300 Galaxy',
    category: 'Galaxy',
    badge: 'NGC 1300',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/NGC_1300_HST.tif/lossy-page1-800px-NGC_1300_HST.tif.jpg',
    fallback: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=700&q=80',
    meta: ['📍 Eridanus Constellation', '📏 61 Mly', '📸 Hubble, 2004'],
    desc: 'A classic barred spiral galaxy — one of the best examples of SBbc-type galaxies. Hubble captured one of its most detailed images in 2004. A supermassive black hole is presumably located at the galaxy\'s center.',
    facts: [
      { label: 'Type', value: 'Barred spiral' },
      { label: 'Diameter', value: '110,000 light-years' },
      { label: 'Distance', value: '61 million ly' },
      { label: 'Constellation', value: 'Eridanus' },
    ]
  },
  {
    id: 5,
    title: 'Horsehead Nebula',
    category: 'Dark Nebula',
    badge: 'Barnard 33',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Horsehead_Nebula.jpg/600px-Horsehead_Nebula.jpg',
    fallback: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=700&q=80',
    meta: ['📍 Orion Constellation', '📏 1,375 ly', '📅 Discovered 1888'],
    desc: 'One of the most recognizable nebulae in the sky. The dark cloud resembles a horse\'s head and is actually a dense cloud of gas and dust blocking the light from the emission nebula behind it.',
    facts: [
      { label: 'Type', value: 'Dark nebula' },
      { label: 'Size', value: '3.5 light-years' },
      { label: 'Distance', value: '1,375 light-years' },
      { label: 'Discovered', value: 'Williamina Fleming, 1888' },
    ]
  },
  {
    id: 6,
    title: 'Whirlpool Galaxy',
    category: 'Galaxy',
    badge: 'M51',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Messier51_sRGB.jpg/600px-Messier51_sRGB.jpg',
    fallback: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=700&q=80',
    meta: ['📍 Canes Venatici', '📏 23 Mly', '🌀 Interacting galaxy'],
    desc: 'A grand-design spiral galaxy interacting with its companion galaxy NGC 5195. Its prominent and well-defined spiral structure makes it one of the most photogenic galaxies in the sky.',
    facts: [
      { label: 'Type', value: 'Spiral SA(s)bc' },
      { label: 'Diameter', value: '76,000 light-years' },
      { label: 'Distance', value: '23 million ly' },
      { label: 'Companion', value: 'NGC 5195' },
    ]
  },
  {
    id: 7,
    title: 'Orion Nebula',
    category: 'Emission Nebula',
    badge: 'M42',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/600px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',
    fallback: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=700&q=80',
    meta: ['📍 Orion Constellation', '📏 1,344 ly', '👁️ Visible to naked eye'],
    desc: 'The brightest nebula in the sky and visible to the naked eye. A stellar nursery where new stars are being born. Contains approximately 700 stars at various stages of formation.',
    facts: [
      { label: 'Type', value: 'Diffuse nebula' },
      { label: 'Size', value: '24 light-years' },
      { label: 'Distance', value: '1,344 light-years' },
      { label: 'Young Stars', value: '~700 systems' },
    ]
  },
  {
    id: 8,
    title: 'Sombrero Galaxy',
    category: 'Galaxy',
    badge: 'M104',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/M104_ngc4594_sombrero_galaxy_hi-res.jpg/600px-M104_ngc4594_sombrero_galaxy_hi-res.jpg',
    fallback: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=700&q=80',
    meta: ['📍 Virgo Constellation', '📏 31.1 Mly', '🎩 Distinctive shape'],
    desc: 'Named for its resemblance to a Mexican sombrero hat. Features a prominent dust lane and a supermassive black hole at its center with a mass of 1 billion solar masses.',
    facts: [
      { label: 'Type', value: 'Spiral SA(s)a' },
      { label: 'Diameter', value: '49,000 light-years' },
      { label: 'Distance', value: '31.1 million ly' },
      { label: 'Black Hole', value: '1 billion M☉' },
    ]
  },
  {
    id: 9,
    title: 'Betelgeuse',
    category: 'Red Supergiant',
    badge: 'α Ori',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Betelgeuse_captured_by_ALMA.jpg/600px-Betelgeuse_captured_by_ALMA.jpg',
    fallback: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=700&q=80',
    meta: ['📍 Orion Constellation', '📏 548 ly', '🔴 Red supergiant'],
    desc: 'One of the largest known stars — if placed at the center of our Solar System, its surface would extend beyond Mars\' orbit. Expected to explode as a supernova within the next 100,000 years.',
    facts: [
      { label: 'Type', value: 'Red supergiant' },
      { label: 'Radius', value: '764 × Sun' },
      { label: 'Distance', value: '548 light-years' },
      { label: 'Brightness', value: '90,000–150,000 L☉' },
    ]
  },
  {
    id: 10,
    title: 'Ring Nebula',
    category: 'Planetary Nebula',
    badge: 'M57',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/M57_The_Ring_Nebula.JPG/600px-M57_The_Ring_Nebula.JPG',
    fallback: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=700&q=80',
    meta: ['📍 Lyra Constellation', '📏 2,283 ly', '💍 Ring-shaped'],
    desc: 'A planetary nebula formed by a dying Sun-like star that has shed its outer layers. The central white dwarf is extremely hot, reaching temperatures of about 100,000 K.',
    facts: [
      { label: 'Type', value: 'Planetary nebula' },
      { label: 'Size', value: '~1 light-year' },
      { label: 'Distance', value: '2,283 light-years' },
      { label: 'Age', value: '~1,610 years' },
    ]
  },
  {
    id: 11,
    title: 'Jupiter\'s Great Red Spot',
    category: 'Atmospheric Storm',
    badge: 'Jupiter',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Jupiter%27s_Great_Red_Spot_-_Juno_closeup.png/600px-Jupiter%27s_Great_Red_Spot_-_Juno_closeup.png',
    fallback: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=700&q=80',
    meta: ['📍 Jupiter', '📏 16,350 km wide', '🌀 Anticyclonic storm'],
    desc: 'A persistent high-pressure region producing an anticyclonic storm on Jupiter. It has been continuously observed since 1830, though it may have existed for over 350 years. Wind speeds reach up to 432 km/h.',
    facts: [
      { label: 'Type', value: 'Anticyclonic storm' },
      { label: 'Width', value: '16,350 km' },
      { label: 'Wind Speed', value: 'Up to 432 km/h' },
      { label: 'Age', value: '>188 years observed' },
    ]
  }
];

// ── Viewer State ──────────────────────────
const state = {
  scale: 1,
  minScale: 0.5,
  maxScale: 12,
  translateX: 0,
  translateY: 0,
  isDragging: false,
  startX: 0,
  startY: 0,
  startTranslateX: 0,
  startTranslateY: 0,
};

const viewer     = document.getElementById('spaceViewer');
const canvas     = document.getElementById('viewerCanvas');
const zoomLevel  = document.getElementById('zoomLevel');
const zoomInBtn  = document.getElementById('zoomIn');
const zoomOutBtn = document.getElementById('zoomOut');
const resetBtn   = document.getElementById('resetView');
const coords     = document.getElementById('coordsDisplay');
const fovDisplay = document.getElementById('fovDisplay');
const minimapVP  = document.getElementById('minimapVP');
const viewerGrid = document.getElementById('viewerGrid');
const zoomHint   = document.getElementById('zoomHint');

// ── Star Field Animation ──────────────────
const starFieldCanvas = document.getElementById('starField');
const starCtx = starFieldCanvas?.getContext('2d');
let stars = [];
let animationFrame;

function initStarField() {
  if (!starFieldCanvas || !starCtx) return;
  
  starFieldCanvas.width = window.innerWidth;
  starFieldCanvas.height = window.innerHeight;
  
  stars = [];
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * starFieldCanvas.width,
      y: Math.random() * starFieldCanvas.height,
      size: Math.random() * 1.5,
      brightness: Math.random(),
      twinkleSpeed: 0.01 + Math.random() * 0.02
    });
  }
}

function animateStars() {
  if (!starFieldCanvas || !starCtx) return;
  
  starCtx.clearRect(0, 0, starFieldCanvas.width, starFieldCanvas.height);
  
  stars.forEach(star => {
    star.brightness += star.twinkleSpeed;
    if (star.brightness > 1 || star.brightness < 0) {
      star.twinkleSpeed *= -1;
    }
    
    starCtx.beginPath();
    starCtx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, star.brightness))})`;
    starCtx.fill();
  });
  
  animationFrame = requestAnimationFrame(animateStars);
}

// Toggle star field
document.getElementById('layerStars')?.addEventListener('change', e => {
  if (e.target.checked) {
    initStarField();
    animateStars();
    starFieldCanvas.style.opacity = '1';
  } else {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    starFieldCanvas.style.opacity = '0';
  }
});

// ── Transform apply ───────────────────────
function applyTransform() {
  canvas.style.transform = `translate(${state.translateX}px, ${state.translateY}px) scale(${state.scale})`;
  zoomLevel.textContent = `×${state.scale.toFixed(1)}`;
  
  // Update FOV
  const baseFOV = 3.2;
  const fov = (baseFOV / state.scale).toFixed(2);
  if (fovDisplay) fovDisplay.textContent = `FOV: ${fov}°`;

  // Minimap viewport
  const vpW = Math.min(100, 100 / state.scale);
  const vpH = Math.min(100, 100 / state.scale);
  const vpX = 50 - vpW / 2 - (state.translateX / viewer.offsetWidth) * vpW;
  const vpY = 50 - vpH / 2 - (state.translateY / viewer.offsetHeight) * vpH;

  if (minimapVP) {
    minimapVP.style.width  = `${vpW}%`;
    minimapVP.style.height = `${vpH}%`;
    minimapVP.style.left   = `${Math.max(0, Math.min(100 - vpW, vpX))}%`;
    minimapVP.style.top    = `${Math.max(0, Math.min(100 - vpH, vpY))}%`;
  }
}

function zoom(delta, cx, cy) {
  const prevScale = state.scale;
  state.scale = Math.min(state.maxScale, Math.max(state.minScale, state.scale * delta));

  // Zoom toward cursor
  const scaleRatio = state.scale / prevScale;
  const rect = viewer.getBoundingClientRect();
  const ox = (cx ?? rect.left + rect.width / 2)  - rect.left;
  const oy = (cy ?? rect.top  + rect.height / 2) - rect.top;

  state.translateX = ox - scaleRatio * (ox - state.translateX);
  state.translateY = oy - scaleRatio * (oy - state.translateY);

  applyTransform();
}

function resetView() {
  state.scale = 1;
  state.translateX = 0;
  state.translateY = 0;
  applyTransform();
}

// ── Zoom controls ─────────────────────────
zoomInBtn?.addEventListener('click',  () => zoom(1.4));
zoomOutBtn?.addEventListener('click', () => zoom(1 / 1.4));
resetBtn?.addEventListener('click',   resetView);

// Wheel zoom
viewer?.addEventListener('wheel', e => {
  e.preventDefault();
  const delta = e.deltaY < 0 ? 1.12 : 1 / 1.12;
  zoom(delta, e.clientX, e.clientY);
  hideHint();
}, { passive: false });

// ── Pan ───────────────────────────────────
viewer?.addEventListener('mousedown', e => {
  if (e.button !== 0) return;
  state.isDragging = true;
  state.startX = e.clientX;
  state.startY = e.clientY;
  state.startTranslateX = state.translateX;
  state.startTranslateY = state.translateY;
  viewer.style.cursor = 'grabbing';
  hideHint();
});

window.addEventListener('mousemove', e => {
  if (!state.isDragging) return;
  state.translateX = state.startTranslateX + (e.clientX - state.startX);
  state.translateY = state.startTranslateY + (e.clientY - state.startY);
  applyTransform();
  updateCoords(e.clientX, e.clientY);
});

window.addEventListener('mouseup', () => {
  state.isDragging = false;
  if (viewer) viewer.style.cursor = 'grab';
});

// Touch
let lastTouchDist = null;
viewer?.addEventListener('touchstart', e => {
  if (e.touches.length === 1) {
    state.isDragging = true;
    state.startX = e.touches[0].clientX;
    state.startY = e.touches[0].clientY;
    state.startTranslateX = state.translateX;
    state.startTranslateY = state.translateY;
  }
}, { passive: true });

viewer?.addEventListener('touchmove', e => {
  if (e.touches.length === 2) {
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    if (lastTouchDist) {
      zoom(dist / lastTouchDist);
    }
    lastTouchDist = dist;
  } else if (e.touches.length === 1 && state.isDragging) {
    state.translateX = state.startTranslateX + (e.touches[0].clientX - state.startX);
    state.translateY = state.startTranslateY + (e.touches[0].clientY - state.startY);
    applyTransform();
  }
}, { passive: true });

viewer?.addEventListener('touchend', () => {
  state.isDragging = false;
  lastTouchDist = null;
});

// ── Coords update ─────────────────────────
function updateCoords(mx, my) {
  if (!viewer || !coords) return;
  const rect = viewer.getBoundingClientRect();
  const px = (mx - rect.left) / rect.width;
  const py = (my - rect.top) / rect.height;

  // Fake RA/Dec based on position
  const ra_h = Math.floor(px * 24);
  const ra_m = Math.floor((px * 24 - ra_h) * 60);
  const ra_s = Math.floor(Math.random() * 60);
  const dec_d = Math.floor(py * 90 - 45);
  const dec_m = Math.floor(Math.random() * 60);

  coords.textContent = `RA: ${String(ra_h).padStart(2,'0')}h ${String(ra_m).padStart(2,'0')}m ${String(ra_s).padStart(2,'0')}s · Dec: ${dec_d >= 0 ? '+' : ''}${dec_d}° ${String(dec_m).padStart(2,"0")}' 00"`;
}

// ── Grid toggle ───────────────────────────
document.getElementById('layerGrid')?.addEventListener('change', e => {
  viewerGrid?.classList.toggle('show', e.target.checked);
});

// ── Labels toggle ─────────────────────────
document.getElementById('layerLabels')?.addEventListener('change', e => {
  document.querySelectorAll('.space-pin').forEach(pin => {
    pin.style.display = e.target.checked ? '' : 'none';
  });
});

// ── IR toggle ─────────────────────────────
document.getElementById('layerIR')?.addEventListener('change', e => {
  const img = document.getElementById('spaceImg');
  if (img) {
    img.style.filter = e.target.checked
      ? 'hue-rotate(200deg) brightness(.9) sepia(.4)'
      : '';
  }
});

// ── Zoom hint ─────────────────────────────
let hintVisible = true;
function hideHint() {
  if (!hintVisible || !zoomHint) return;
  hintVisible = false;
  zoomHint.style.opacity = '0';
  setTimeout(() => zoomHint.style.display = 'none', 300);
}

// ── Object Info Modal ─────────────────────
const overlay   = document.getElementById('infoOverlay');
const infoClose = document.getElementById('infoClose');

function openInfo(idx) {
  const obj = spaceObjects[idx];
  if (!obj || !overlay) return;

  // Fill modal
  const img = document.getElementById('infoImg');
  img.src = obj.image;
  img.onerror = () => { img.src = obj.fallback; };

  document.getElementById('infoBadge').textContent    = obj.badge;
  document.getElementById('infoCategory').textContent = obj.category;
  document.getElementById('infoTitle').textContent    = obj.title;
  document.getElementById('infoDesc').textContent     = obj.desc;

  const meta = document.getElementById('infoMeta');
  meta.innerHTML = obj.meta.map(m => `<span>${m}</span>`).join('');

  const facts = document.getElementById('infoFacts');
  facts.innerHTML = obj.facts.map(f => `
    <div class="info-fact">
      <span>${f.label}</span>
      <strong>${f.value}</strong>
    </div>
  `).join('');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// Pin clicks
document.querySelectorAll('.space-pin').forEach(pin => {
  pin.addEventListener('click', e => {
    e.stopPropagation();
    openInfo(parseInt(pin.dataset.idx));
  });
});

// Object list clicks
document.querySelectorAll('.obj-item').forEach(item => {
  item.addEventListener('click', () => {
    openInfo(parseInt(item.dataset.pin));
  });
});

// Close modal
infoClose?.addEventListener('click', () => {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
});
overlay?.addEventListener('click', e => {
  if (e.target === overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── Region filter ─────────────────────────
document.querySelectorAll('.region-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.region-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const region = btn.dataset.region;
    let visibleCount = 0;
    
    document.querySelectorAll('.obj-item').forEach(item => {
      const category = item.dataset.category;
      if (region === 'all' || category === region) {
        item.style.display = '';
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });
    
    // Update count
    const objCount = document.getElementById('objCount');
    if (objCount) objCount.textContent = visibleCount;
  });
});

// ── Sidebar search ────────────────────────
document.getElementById('searchInput')?.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  let visibleCount = 0;
  
  document.querySelectorAll('.obj-item').forEach(item => {
    const name = item.querySelector('strong').textContent.toLowerCase();
    if (name.includes(q)) {
      item.style.display = '';
      visibleCount++;
    } else {
      item.style.display = 'none';
    }
  });
  
  const objCount = document.getElementById('objCount');
  if (objCount) objCount.textContent = visibleCount;
});

// ── Online indicator animation ────────────
const statusDot = document.querySelector('.status-dot');
if (statusDot) {
  setInterval(() => {
    statusDot.style.animation = 'none';
    setTimeout(() => statusDot.style.animation = 'pulse 2s ease-in-out infinite', 10);
  }, 3000);
}

// ── Init ──────────────────────────────────
window.addEventListener('resize', () => {
  if (starFieldCanvas) {
    starFieldCanvas.width = window.innerWidth;
    starFieldCanvas.height = window.innerHeight;
  }
});

applyTransform();
