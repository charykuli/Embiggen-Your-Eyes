/* ═══════════════════════════════════════════
   SPACE EXPLORER — discoveries.js
═══════════════════════════════════════════ */

const discData = [
  {
    badge: 'Туманность',
    title: 'Столпы Творения',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/800px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
    fallback: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80',
    desc: 'Регион активного звездообразования в туманности Орла (M16). Колонны из газа и пыли высотой 4–5 световых лет — колыбель новых звёздных систем. Первый снимок Хаббл сделал в 1995 году, а Джеймс Уэбб запечатлел их в 2022 в инфракрасном диапазоне.',
    facts: ['📍 M16 / NGC 6611', '📏 7000 св. лет', '⭐ Зона звездообразования', '📅 Снято: 1995, 2022']
  },
  {
    badge: 'Галактика',
    title: 'Галактика Вертушка (M101)',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/M101_hires_STScI-PRC2006-10a.jpg/800px-M101_hires_STScI-PRC2006-10a.jpg',
    fallback: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800&q=80',
    desc: 'Спиральная галактика в созвездии Большой Медведицы, диаметр которой вдвое больше Млечного Пути. Отличается выраженными спиральными рукавами с зонами активного звездообразования. Расположена в 27 миллионах световых лет от Земли.',
    facts: ['📍 Большая Медведица', '📏 27 млн св. лет', '⭐ 1 трлн звёзд', '📐 170 000 св. лет в диаметре']
  },
  {
    badge: 'Туманность',
    title: 'Туманность Краба (M1)',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/800px-Crab_Nebula.jpg',
    fallback: 'https://images.unsplash.com/photo-1484600899469-230e8d1d59c0?w=800&q=80',
    desc: 'Остаток сверхновой, взорвавшейся в 1054 году и наблюдавшейся астрономами на протяжении 23 дней при дневном свете. В центре находится пульсар — нейтронная звезда, вращающаяся со скоростью 30 оборотов в секунду.',
    facts: ['📍 Созвездие Тельца', '📏 6524 св. лет', '💥 Взрыв: 1054 г. н.э.', '⚡ Пульсар: 30 об/с']
  },
  {
    badge: 'Кратер',
    title: 'Hellas Planitia — Марс',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Hellas_Planitia_MOLA_zoom_64.jpg/800px-Hellas_Planitia_MOLA_zoom_64.jpg',
    fallback: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&q=80',
    desc: 'Крупнейший ударный кратер Марса. Образован гигантским метеоритом около 4 миллиардов лет назад. Атмосферное давление на дне Hellas Planitia вдвое выше, чем на поверхности Марса — это делает её потенциально привлекательным местом для будущих баз.',
    facts: ['📏 2300 км в диаметре', '⬇️ −8.2 км глубина', '🌡️ P атм. × 2', '🕰️ ~4 млрд лет']
  },
  {
    badge: 'Галактика',
    title: 'Галактика Андромеды (M31)',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/800px-Andromeda_Galaxy_%28with_h-alpha%29.jpg',
    fallback: 'https://images.unsplash.com/photo-1503152394-c571994fd383?w=800&q=80',
    desc: 'Ближайшая к нам крупная галактика. Видна невооружённым глазом как размытое пятно размером 3°×1° в ночном небе. Через 4.5 миллиарда лет она столкнётся с Млечным Путём и образует новую эллиптическую галактику.',
    facts: ['📏 2.537 млн св. лет', '⭐ 1 триллион звёзд', '📐 220 000 св. лет', '🔭 Видна невооружённым глазом']
  },
  {
    badge: 'Планета',
    title: 'Земля — Голубой Мрамор',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/The_Blue_Marble.jpg/800px-The_Blue_Marble.jpg',
    fallback: 'https://images.unsplash.com/photo-1446776709462-d6b525b8ff78?w=800&q=80',
    desc: 'Один из самых воспроизводимых фотографий в истории. Снят экипажем Apollo 17 7 декабря 1972 года с расстояния 45 000 км. На снимке виден целый диск Земли, освещённый Солнцем — такое возможно только вблизи Луны.',
    facts: ['📸 Apollo 17, 1972', '📏 45 000 км', '🌍 Наш единственный дом', '💧 71% воды']
  },
  {
    badge: 'Туманность',
    title: 'Большая туманность Ориона (M42)',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/800px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',
    fallback: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800&q=80',
    desc: 'Ближайшая к Земле зона активного звездообразования. В туманности находятся более 700 молодых звёзд в возрасте от 300 000 лет. Видна невооружённым глазом как размытая «звезда» в мече Ориона.',
    facts: ['📍 Созвездие Ориона', '📏 1344 св. лет', '⭐ 700+ молодых звёзд', '🔭 Видна невооружённым глазом']
  },
  {
    badge: 'Кратер',
    title: 'Кратер Тихо — Луна',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Tycho_crater_on_the_Moon.jpg/800px-Tycho_crater_on_the_Moon.jpg',
    fallback: 'https://images.unsplash.com/photo-1446776899648-aa78eefe8ed0?w=800&q=80',
    desc: 'Один из самых ярких и молодых кратеров Луны. Назван в честь астронома Тихо Браге. Световые лучи от кратера простираются на тысячи километров и особенно хорошо видны во время полнолуния.',
    facts: ['📏 85 км в диаметре', '📅 ~108 млн лет', '⛰️ Пик 4.7 км высотой', '💡 Лучи на 1500 км']
  }
];

function openDisc(idx) {
  const data = discData[idx];
  if (!data) return;

  const overlay = document.getElementById('discOverlay');
  const img = document.getElementById('discModalImg');

  img.src = data.img;
  img.onerror = () => { img.src = data.fallback; };
  document.getElementById('discModalBadge').textContent = data.badge;
  document.getElementById('discModalTitle').textContent = data.title;
  document.getElementById('discModalDesc').textContent  = data.desc;

  const factsEl = document.getElementById('discModalFacts');
  factsEl.innerHTML = data.facts.map(f => `<span>${f}</span>`).join('');

  overlay.classList.add('open');
}

// Close modal
document.getElementById('discClose')?.addEventListener('click', () => {
  document.getElementById('discOverlay').classList.remove('open');
});

document.getElementById('discOverlay')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.remove('open');
  }
});

// Category filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.disc-card').forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.opacity = show ? '1' : '0';
      card.style.pointerEvents = show ? '' : 'none';
      setTimeout(() => {
        card.style.display = show ? '' : 'none';
      }, show ? 0 : 300);
    });
  });
});
