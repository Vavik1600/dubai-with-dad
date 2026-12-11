const HOTELS = [
  {
    id: 'ramada-downtown',
    name: 'Ramada by Wyndham Downtown Dubai',
    shortName: 'Ramada Downtown',
    stars: 4,
    starsLabel: '4★ Апарт-отель',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 450,
    distanceText: '450 м · 6 мин пешком',
    distanceShort: '450 м',
    modeShort: '6 мин пешком',
    price: 178000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: 'Бесплатный шаттл на пляж Kite Beach',
    pool: 'Открытый подогреваемый бассейн, сауна и тренажёрный зал',
    airport: '15 мин от аэропорта DXB',
    roomHighlight: 'Просторные сьюты от 60 м² с гостиной и балконом',
    badge: 'Ближе всех к башне',
    image: 'images/ramada-downtown.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/ramada_downtown_dubai',
    pitch:
      'Буквально в пяти минутах от поющих фонтанов и Бурдж-Халифы. Номера здесь — это полноценные апартаменты с отдельной гостиной и балконом, а из части сьютов башню видно прямо из окна.',
    dadNote:
      'Плюс для поездки вдвоём с папой: огромные номера с отдельной гостиной и кухней — удобно спокойно посидеть вечером, не теснясь в стандартной комнате.',
    pros: [
      '450 метров до Бурдж-Халифы и поющих фонтанов — можно гулять каждый вечер пешком',
      'Очень просторные номера (от 60 м²), есть балконы с видом на башню',
      'Утром подают сытный шведский стол, рядом десятки ресторанов в Dubai Mall и на бульваре',
      'Бесплатный шаттл до городского пляжа с чистым песком'
    ],
    nuances: [
      'Отель на верхней границе бюджета (около 178 тыс. ₽ за двоих), на март лучше брать заранее',
      'Безалкогольный отель — но в 3–5 минутах пешком полно ресторанов с барами в центре'
    ]
  },
  {
    id: 'rove-downtown',
    name: 'Rove Downtown Dubai',
    shortName: 'Rove Downtown',
    stars: 4,
    starsLabel: '3★+ (уровень 4★)',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 700,
    distanceText: '700 м · 9 мин пешком',
    distanceShort: '700 м',
    modeShort: '9 мин пешком',
    price: 164000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: 'Бесплатный шаттл на пляж La Mer / Kite Beach',
    pool: 'Подогреваемый бассейн с прямым видом на Бурдж-Халифу',
    airport: '14 мин от аэропорта DXB',
    roomHighlight: 'Светлые номера 26 м², раздельные кровати Twin',
    badge: 'Хит по отзывам',
    image: 'images/rove-downtown.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/rove_downtown',
    pitch:
      'Один из самых любимых отелей прямо через дорогу от Dubai Mall. С бассейновой террасы открывается открыточный вид на Бурдж-Халифу, внутри всё свежее, чистое и без пафосной наценки.',
    dadNote:
      'Формально 3★, но по сервису, чистоте и завтракам легко обходит многие городские «четвёрки». Идеальный баланс цены и пешей близости к башне.',
    pros: [
      '9 минут пешком до входа в Dubai Mall и 10 минут до поющих фонтанов',
      'Открытый бассейн с лежаками и прямым видом на Бурдж-Халифу',
      'Отличные завтраки в ресторане The Daily, своя кофейня и мини-маркет 24/7',
      'Бесплатный трансфер на пляж и очень высокий рейтинг гостей (9.2+)'
    ],
    nuances: [
      'Номера компактные (26 м²) и без балконов — вариант для тех, кто в номере в основном спит',
      'Очень быстро раскупается на мартовские праздники'
    ]
  },
  {
    id: 'millennium-central',
    name: 'Millennium Central Downtown',
    shortName: 'Millennium Central',
    stars: 4,
    starsLabel: '4★ Классика',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 1100,
    distanceText: '1,1 км · 12 мин пешком',
    distanceShort: '1,1 км',
    modeShort: '12 мин пешком',
    price: 159000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: 'Шаттл на пляж + 12 мин на такси до Jumeirah Beach',
    pool: 'Большой открытый бассейн с террасой, сауна и спа',
    airport: '15 мин от аэропорта DXB',
    roomHighlight: 'Классические номера 36 м² с большими окнами',
    badge: 'Спокойный центр',
    image: 'images/millennium-central.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/millennium_central_downtown',
    pitch:
      'Солидный классический городской отель в тихой части Даунтауна. До Dubai Mall можно спокойно прогуляться за 12 минут, а вечером отдохнуть у бассейна или заглянуть в бар при отеле.',
    dadNote:
      'Хороший «взрослый» отель без суеты: просторные номера, есть собственный спортбар и рестораны с алкоголем прямо в здании.',
    pros: [
      'Пешая доступность до Dubai Mall и Бурдж-Халифы (12–15 мин) или 4 минуты на такси',
      'Полноценные просторные номера 36 м² в спокойном классическом стиле',
      'Есть спортбар, паб и рестораны на территории, хороший бассейн с подогревом',
      'Отлично попадает в середину бюджета — около 159 тыс. ₽ за двоих'
    ],
    nuances: [
      'Интерьеры чуть более консервативные, чем в новых дизайнерских башнях',
      'До станции метро пешком далековато — удобнее ходить в центр пешком или ездить на такси'
    ]
  },
  {
    id: 'damac-maison',
    name: 'DAMAC Maison Canal Views',
    shortName: 'DAMAC Maison 5★',
    stars: 5,
    starsLabel: '5★ Апарт-отель',
    district: 'Business Bay / край Downtown',
    category: 'canal',
    categoryLabel: 'У канала · 5★',
    distanceMeters: 1400,
    distanceText: '1,4 км · 5 мин на такси',
    distanceShort: '1,4 км',
    modeShort: '5 мин такси',
    price: 174000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: 'Бесплатный шаттл на пляж и в Dubai Mall',
    pool: 'Подогреваемый бассейн, джакузи, сауна и хамам',
    airport: '16 мин от аэропорта DXB',
    roomHighlight: 'Люксы от 50 м² с балконом и видом на канал',
    badge: 'Люксы 5★ у воды',
    image: 'images/damac-maison.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/damac_maison_canal_views',
    pitch:
      'Пятизвёздочные апартаменты прямо у воды на границе Даунтауна и Business Bay. Светлые номера с балконами, спа-зоной и бесплатным шаттлом к Dubai Mall за пять минут.',
    dadNote:
      'Ощущение полноценной «пятёрки» за адекватные деньги: большой номер с балконом, спа с хамамом и спокойная набережная для утреннего кофе.',
    pros: [
      'Уровень 5★ и просторные апартаменты с балконами с видом на Dubai Water Canal',
      'Всего 5 минут на такси или бесплатном шаттле до Бурдж-Халифы и Dubai Mall',
      'Отличная спа-зона: подогреваемый бассейн, сауна, парная и тренажёрный зал',
      'Удобно жить вдвоём: много пространства и тихо по ночам'
    ],
    nuances: [
      'Отель безалкогольный (за бокалом вина или пива — 5 минут пешком до соседних ресторанов у канала)',
      'Пешком до фонтанов идти около 18–20 минут, проще и быстрее доехать за 5 минут на такси'
    ]
  },
  {
    id: 'rose-rayhaan',
    name: 'Rose Rayhaan by Rotana',
    shortName: 'Rose Rayhaan',
    stars: 4,
    starsLabel: '4★ Небоскрёб',
    district: 'Sheikh Zayed Road / DIFC',
    category: 'metro',
    categoryLabel: 'Небоскрёб у метро',
    distanceMeters: 1700,
    distanceText: '1,7 км · 1 остановка метро',
    distanceShort: '1,7 км',
    modeShort: '3 мин метро',
    price: 161000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: '12 мин на такси до Jumeirah / La Mer',
    pool: 'Открытый бассейн на террасе, сауна, парная, фитнес',
    airport: '12 мин от аэропорта DXB',
    roomHighlight: '72 этажа (333 м), панорамные окна в пол',
    badge: 'Метро в 2 минутах',
    image: 'images/rose-rayhaan.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/rose_rayhaan_by_rotana',
    pitch:
      'Знаменитый 72-этажный небоскрёб сети Rotana на главной артерии города. Станция метро Financial Centre буквально за углом — одна остановка до Бурдж-Халифы и прямая ветка до Dubai Marina.',
    dadNote:
      'Очень практичная точка: метро в двух минутах пешком экономит массу времени и денег на такси, а виды с высоких этажей впечатляют сами по себе.',
    pros: [
      '1 остановка на метро (3 минуты) или 5 минут на такси до Бурдж-Халифы и Dubai Mall',
      'Жизнь в настоящем небоскрёбе высотой 333 метра с панорамными видами на город',
      'Рядом деловой квартал DIFC с одними из лучших ресторанов Дубая',
      'Сильные завтраки сети Rotana и удобный быстрый трансфер из аэропорта (12 мин)'
    ],
    nuances: [
      'Как и вся линейка Rayhaan, отель безалкогольный (бары DIFC в 5 минутах ходьбы)',
      'Расположен вдоль крупного проспекта — меньше ощущения «курортной набережной», больше мегаполиса'
    ]
  },
  {
    id: 'canal-central',
    name: 'Canal Central Hotel Business Bay',
    shortName: 'Canal Central 5★',
    stars: 5,
    starsLabel: '5★ У канала',
    district: 'Business Bay',
    category: 'canal',
    categoryLabel: 'У канала · 5★',
    distanceMeters: 1800,
    distanceText: '1,8 км · 6 мин на такси',
    distanceShort: '1,8 км',
    modeShort: '6 мин такси',
    price: 168000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: 'Бесплатный шаттл на пляж La Mer / Kite Beach',
    pool: 'Инфинити-бассейн с террасой и видом на Бурдж-Халифу',
    airport: '16 мин от аэропорта DXB',
    roomHighlight: 'Современные номера 35–42 м², вид на канал или башню',
    badge: 'Лучший вид с бассейна',
    image: 'images/canal-central.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/canal_central_hotel_business_bay',
    pitch:
      'Полноценная пятизвёздочная гостиница на набережной канала с одним из самых фотогеничных бассейнов в Business Bay — отсюда открывается вид сразу на воду и шпиль Бурдж-Халифы.',
    dadNote:
      'Сильный универсал: 5 звёзд, панорамный бассейн, есть бар и ресторан со стейками и кальянной террасой, при этом цена держится около 168 тыс. ₽.',
    pros: [
      'Полноценные 5★ в комфортном бюджете (~168 тыс. ₽ на двоих с перелётом)',
      'Видовой бассейн с террасой и видом на канал и Бурдж-Халифу',
      'В отеле есть ресторан-бар с алкоголем, стейками и вечерней террасой у воды',
      'Красивая прогулочная набережная вдоль Dubai Water Canal и 6 минут до башни'
    ],
    nuances: [
      'До метро и Бурдж-Халифы удобнее ездить на такси или шаттле (пешком ~22–25 минут)',
      'Стоит просить при заселении этаж повыше с видом на канал / Burj View'
    ]
  },
  {
    id: 'gevora-hotel',
    name: 'Gevora Hotel',
    shortName: 'Gevora Hotel',
    stars: 4,
    starsLabel: '4★ Небоскрёб 75 эт.',
    district: 'Sheikh Zayed Road / DIFC',
    category: 'metro',
    categoryLabel: 'Небоскрёб у метро',
    distanceMeters: 1900,
    distanceText: '1,9 км · 1 остановка метро',
    distanceShort: '1,9 км',
    modeShort: '4 мин метро',
    price: 154000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: '12 мин на такси до пляжа Jumeirah',
    pool: 'Бассейн на 12-м этаже + смотровая на крыше 75-го этажа',
    airport: '12 мин от аэропорта DXB',
    roomHighlight: 'Просторные номера от 46 м² в башне 356 метров',
    badge: 'Смотровая на 75 этаже',
    image: 'images/gevora-hotel.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/gevora_hotel',
    pitch:
      'Легендарная 75-этажная башня с золотым шпилем — один из самых высоких отелей мира (356 м). На самой крыше работает панорамная терраса с видом на Бурдж-Халифу, а номера начинаются от 46 м².',
    dadNote:
      'Вау-эффект за очень разумные деньги (154 тыс. ₽): огромные номера, метро в 3 минутах и собственная смотровая площадка на 75-м этаже.',
    pros: [
      'Один из самых выгодных вариантов в подборке (~154 тыс. ₽) при огромной площади номеров (46+ м²)',
      'Панорамная крыша Highest View Lounge на 75-м этаже прямо с видом на Бурдж-Халифу',
      'Станция метро Financial Centre в 3 минутах — 1 остановка до Dubai Mall',
      'Быстрая дорога из аэропорта и удобный выезд на пляж и к Музею Будущего'
    ],
    nuances: [
      'Отель полностью безалкогольный',
      'Из-за популярности и масштаба башни утром бывают небольшие очереди на лифты в час пик'
    ]
  },
  {
    id: 'grand-mercure-business-bay',
    name: 'Grand Mercure Business Bay',
    shortName: 'Grand Mercure Canal',
    stars: 4,
    starsLabel: '4★ (ex. Gulf Court)',
    district: 'Business Bay',
    category: 'canal',
    categoryLabel: 'У канала · Лучшая цена',
    distanceMeters: 2100,
    distanceText: '2,1 км · 7 мин на такси',
    distanceShort: '2,1 км',
    modeShort: '7 мин такси',
    price: 152000,
    meal: 'Завтраки (BB)',
    flight: 'Москва → Дубай, прямой ~5,5 ч',
    beach: 'Бесплатный шаттл на пляж и к Dubai Mall',
    pool: 'Открытый подогреваемый бассейн, спа, спорт-лаунж',
    airport: '17 мин от аэропорта DXB',
    roomHighlight: 'Свежие номера 34 м² с видом на воду канала',
    badge: 'Лучшая цена',
    image: 'images/grand-mercure.jpg',
    bookingUrl: 'https://level.travel/hotels/united_arab_emirates/dubai/gulf_court_hotel_business_bay',
    pitch:
      'Сбалансированный отель под управлением Accor прямо на берегу канала Business Bay. Самый доступный чек в подборке, при этом есть бассейн, спа, спортбар и бесплатный шаттл до Dubai Mall.',
    dadNote:
      'Если хочется сэкономить на отеле и потратить больше на ужины, подъём на Бурдж-Халифу и экскурсии — самый разумный выбор.',
    pros: [
      'Минимальная цена в подборке (~152 тыс. ₽ за двоих с перелётом и завтраками)',
      'Тихая красивая набережная Dubai Water Canal, много номеров с видом на воду',
      'В отеле есть спортбар, рестораны и спа — удобно отдыхать вечером на месте',
      '7 минут на такси до Бурдж-Халифы, плюс ходит бесплатный отельный шаттл'
    ],
    nuances: [
      'Самый удалённый из восьмёрки (2,1 км до башни) — пешком ходить далековато, расчёт на такси/шаттл',
      'Вокруг Business Bay ещё встречаются локальные стройки, лучше просить вид на канал'
    ]
  }
];

const STORAGE_KEY = 'dubai-dad-picks-v1';

const state = {
  filter: 'all',
  sort: 'distance',
  picks: [],
  favoriteId: null,
  format: 'name-only',
  customEdited: false
};

const el = {
  ruler: document.getElementById('distance-ruler'),
  grid: document.getElementById('hotel-grid'),
  compareSection: document.getElementById('compare'),
  compareTable: document.getElementById('compare-table'),
  clearPicksBtn: document.getElementById('clear-picks-btn'),
  quickChips: document.getElementById('quick-chips'),
  pickedSummary: document.getElementById('picked-summary'),
  dadField: document.getElementById('dad-hotel-field'),
  fieldLabel: document.getElementById('field-label'),
  fieldHint: document.getElementById('field-hint'),
  copyTextBtn: document.getElementById('copy-text-btn'),
  copyLinkBtn: document.getElementById('copy-link-btn'),
  shareTgBtn: document.getElementById('share-tg-btn'),
  shareWaBtn: document.getElementById('share-wa-btn'),
  sortSelect: document.getElementById('sort-select'),
  dock: document.getElementById('shortlist-dock'),
  dockCount: document.getElementById('dock-count'),
  dockNames: document.getElementById('dock-names'),
  dockCompareBtn: document.getElementById('dock-compare-btn'),
  navCount: document.getElementById('nav-count'),
  modal: document.getElementById('hotel-modal'),
  modalBody: document.getElementById('modal-body'),
  modalClose: document.getElementById('modal-close'),
  toast: document.getElementById('toast')
};

let toastTimer = null;

function formatRub(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

function getHotel(id) {
  return HOTELS.find((h) => h.id === id);
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2400);
}

function loadState() {
  const hash = window.location.hash || '';
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const hashPicks = params.get('picks');
  const hashFav = params.get('fav');

  if (hashPicks) {
    const valid = hashPicks
      .split(',')
      .map((s) => s.trim())
      .filter((id) => HOTELS.some((h) => h.id === id));
    if (valid.length) {
      state.picks = [...new Set(valid)];
      state.favoriteId = state.picks.includes(hashFav) ? hashFav : null;
      return;
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.picks)) {
      state.picks = saved.picks.filter((id) => HOTELS.some((h) => h.id === id));
      state.favoriteId = state.picks.includes(saved.favoriteId) ? saved.favoriteId : null;
    }
  } catch {
    // Ignore storage errors
  }
}

function persistState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ picks: state.picks, favoriteId: state.favoriteId })
    );
  } catch {
    // Ignore storage errors
  }
}

function buildShareUrl() {
  const base = window.location.origin + window.location.pathname;
  if (!state.picks.length) return base;
  const params = new URLSearchParams();
  params.set('picks', state.picks.join(','));
  if (state.favoriteId) params.set('fav', state.favoriteId);
  return `${base}#${params.toString()}`;
}

function togglePick(id) {
  const idx = state.picks.indexOf(id);
  const hotel = getHotel(id);
  if (idx === -1) {
    state.picks.push(id);
    showToast(`Добавили в выбор: ${hotel.shortName}`);
  } else {
    state.picks.splice(idx, 1);
    if (state.favoriteId === id) state.favoriteId = null;
    showToast(`Убрали из выбора: ${hotel.shortName}`);
  }
  state.customEdited = false;
  persistState();
  renderAll();
}

function setFavorite(id) {
  if (!state.picks.includes(id)) {
    state.picks.push(id);
  }
  state.favoriteId = state.favoriteId === id ? null : id;
  state.customEdited = false;
  const hotel = getHotel(id);
  if (state.favoriteId) {
    showToast(`Главный вариант: ${hotel.name}`);
  }
  persistState();
  renderAll();
}

function selectSingleQuick(id) {
  state.picks = [id];
  state.favoriteId = id;
  state.customEdited = false;
  persistState();
  renderAll();
  el.dadField.focus();
}

function getOrderedPicks() {
  const hotels = state.picks.map(getHotel).filter(Boolean);
  if (state.favoriteId) {
    hotels.sort((a, b) => (a.id === state.favoriteId ? -1 : b.id === state.favoriteId ? 1 : 0));
  }
  return hotels;
}

function buildDadMessage() {
  const picked = getOrderedPicks();
  if (!picked.length) return '';

  if (state.format === 'name-only') {
    if (picked.length === 1) {
      return picked[0].name;
    }
    if (state.favoriteId) {
      const main = picked[0];
      const others = picked.slice(1).map((h) => h.name).join(', ');
      return `${main.name} (запасные: ${others})`;
    }
    return picked.map((h) => h.name).join(' / ');
  }

  // Full format with trip details
  if (picked.length === 1) {
    const h = picked[0];
    return [
      `Пап, давай возьмём этот отель в Дубае на 1–7 марта (6 ночей из Москвы):`,
      `${h.name} (${h.starsLabel})`,
      `Район: ${h.district} — ${h.distanceText} до Бурдж-Халифы`,
      `Ориентир по туру на двоих: ~${formatRub(h.price)} (${h.meal}, перелёт + трансфер)`
    ].join('\n');
  }

  const lines = ['Пап, вот отели в Дубае на 1–7 марта (6 ночей из Москвы), которые мы выбрали:'];
  picked.forEach((h, i) => {
    const starMark = h.id === state.favoriteId ? ' ★ главный вариант' : '';
    lines.push(`${i + 1}. ${h.name} — ${h.distanceText} до Бурдж-Халифы, ~${formatRub(h.price)}${starMark}`);
  });
  return lines.join('\n');
}

function updateMessengerLinks() {
  const text = el.dadField.value.trim();
  const shareText = text || 'Посмотри подборку отелей в Дубае на 1–7 марта';
  const shareUrl = buildShareUrl();

  el.shareTgBtn.href = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
  el.shareWaBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
}

function renderRuler() {
  const byDist = [...HOTELS].sort((a, b) => a.distanceMeters - b.distanceMeters);
  el.ruler.innerHTML = byDist
    .map((h) => {
      const picked = state.picks.includes(h.id);
      return `
        <button type="button" class="ruler-stop ${picked ? 'is-picked' : ''}" data-jump="${h.id}" role="listitem">
          <span class="ruler-dist">${h.distanceShort}</span>
          <span class="ruler-name">${h.shortName}</span>
          <span class="ruler-mode">${h.modeShort}</span>
        </button>
      `;
    })
    .join('');
}

function getVisibleHotels() {
  let list = HOTELS.filter((h) => (state.filter === 'all' ? true : h.category === state.filter));
  if (state.sort === 'distance') {
    list.sort((a, b) => a.distanceMeters - b.distanceMeters);
  } else if (state.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'stars-desc') {
    list.sort((a, b) => b.stars - a.stars || a.distanceMeters - b.distanceMeters);
  }
  return list;
}

function renderGrid() {
  const list = getVisibleHotels();
  el.grid.innerHTML = list
    .map((h) => {
      const isPicked = state.picks.includes(h.id);
      const isFav = state.favoriteId === h.id;
      const cardClass = [
        'hotel-card',
        isPicked ? 'is-picked' : '',
        isFav ? 'is-favorite' : ''
      ]
        .filter(Boolean)
        .join(' ');

      const flagText = isFav ? '★ Главный выбор' : isPicked ? '✓ В нашем списке' : '';

      return `
        <article class="${cardClass}" id="card-${h.id}">
          <div class="card-media">
            <img src="${h.image}" alt="${h.name} — ${h.district}" loading="lazy" />
            <div class="media-badges">
              <span class="badge-distance">${h.distanceText}</span>
              <span class="badge-tag">${h.badge}</span>
            </div>
            ${flagText ? `<span class="badge-picked-flag">${flagText}</span>` : ''}
          </div>

          <div class="card-body">
            <div class="card-top">
              <div>
                <div class="hotel-stars">${h.starsLabel}</div>
                <h3 class="hotel-name">${h.name}</h3>
                <p class="hotel-area">${h.district}</p>
              </div>
              <div class="price-box">
                <span class="price-value">~${formatRub(h.price)}</span>
                <span class="price-caption">ориентир за двоих · 6 ночей</span>
              </div>
            </div>

            <p class="hotel-pitch">${h.pitch}</p>

            <div class="specs-grid">
              <div class="spec-item">
                <strong>До Бурдж-Халифы</strong>
                <span>${h.distanceText}</span>
              </div>
              <div class="spec-item">
                <strong>Питание и вылет</strong>
                <span>${h.meal}, из Москвы</span>
              </div>
              <div class="spec-item">
                <strong>Номера</strong>
                <span>${h.roomHighlight}</span>
              </div>
              <div class="spec-item">
                <strong>Пляж и бассейн</strong>
                <span>${h.beach}</span>
              </div>
            </div>

            <p class="dad-note">${h.dadNote}</p>

            <div class="card-actions">
              <button type="button" class="btn pick-btn ${isPicked ? 'btn-picked' : 'btn-primary'}" data-pick="${h.id}">
                ${isPicked ? 'Выбран (убрать)' : 'Выбрать отель'}
              </button>
              <button type="button" class="fav-btn ${isFav ? 'is-active' : ''}" data-fav="${h.id}" title="Сделать главным фаворитом">
                ${isFav ? '★ Главный' : '☆ Главный'}
              </button>
              <button type="button" class="btn btn-subtle" data-detail="${h.id}">Подробнее</button>
              <a href="${h.bookingUrl}" class="btn btn-subtle" target="_blank" rel="noopener noreferrer" title="Открыть живые цены на Level.Travel">Цены онлайн</a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderCompare() {
  const picked = getOrderedPicks();
  if (picked.length < 2) {
    el.compareSection.hidden = true;
    return;
  }

  el.compareSection.hidden = false;
  el.compareTable.innerHTML = `
    <thead>
      <tr>
        <th>Параметр</th>
        ${picked
          .map(
            (h) => `
            <th>
              <div class="compare-hotel-head">
                <strong>${h.id === state.favoriteId ? '★ ' : ''}${h.name}</strong>
                <button type="button" class="compare-remove" data-pick="${h.id}">Убрать из сравнения</button>
              </div>
            </th>`
          )
          .join('')}
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Цена за двоих</th>
        ${picked.map((h) => `<td><strong>~${formatRub(h.price)}</strong></td>`).join('')}
      </tr>
      <tr>
        <th>До Бурдж-Халифы</th>
        ${picked.map((h) => `<td>${h.distanceText}</td>`).join('')}
      </tr>
      <tr>
        <th>Категория и район</th>
        ${picked.map((h) => `<td>${h.starsLabel}, ${h.district}</td>`).join('')}
      </tr>
      <tr>
        <th>Номера</th>
        ${picked.map((h) => `<td>${h.roomHighlight}</td>`).join('')}
      </tr>
      <tr>
        <th>Бассейн</th>
        ${picked.map((h) => `<td>${h.pool}</td>`).join('')}
      </tr>
      <tr>
        <th>Пляж</th>
        ${picked.map((h) => `<td>${h.beach}</td>`).join('')}
      </tr>
      <tr>
        <th>Нюансы</th>
        ${picked.map((h) => `<td>${h.nuances[0]}</td>`).join('')}
      </tr>
    </tbody>
  `;
}

function renderSendSection() {
  const picked = getOrderedPicks();

  // Quick single-hotel chips
  el.quickChips.innerHTML = HOTELS.map((h) => {
    const isSingleSelected = state.picks.length === 1 && state.picks[0] === h.id;
    return `
      <button type="button" class="quick-chip ${isSingleSelected ? 'is-selected' : ''}" data-quick="${h.id}">
        ${h.shortName}
      </button>
    `;
  }).join('');

  // Picked pills summary
  if (!picked.length) {
    el.pickedSummary.innerHTML =
      '<p class="empty-pick-note">Пока ничего не отмечено. Нажмите «Выбрать отель» на карточках выше или выберите один из отелей кнопками над полем.</p>';
  } else {
    el.pickedSummary.innerHTML = `
      <div class="picked-pills">
        ${picked
          .map(
            (h) => `
            <span class="picked-pill ${h.id === state.favoriteId ? 'is-fav' : ''}">
              ${h.id === state.favoriteId ? '★ ' : ''}${h.name}
              <button type="button" data-pick="${h.id}" aria-label="Убрать ${h.name}">✕</button>
            </span>`
          )
          .join('')}
      </div>
    `;
  }

  el.fieldLabel.textContent =
    state.format === 'name-only'
      ? 'Название выбранного отеля для папы'
      : 'Готовое сообщение с названием отеля и деталями тура';

  el.copyTextBtn.textContent =
    state.format === 'name-only' ? 'Скопировать название' : 'Скопировать сообщение';

  el.dadField.rows = state.format === 'name-only' ? 2 : 5;

  if (!state.customEdited) {
    el.dadField.value = buildDadMessage();
  }

  updateMessengerLinks();
}

function renderDockAndNav() {
  const count = state.picks.length;
  el.navCount.hidden = count === 0;
  el.navCount.textContent = String(count);

  if (count === 0) {
    el.dock.hidden = true;
    return;
  }

  const picked = getOrderedPicks();
  el.dock.hidden = false;
  el.dockCount.textContent = `Выбрано: ${count}`;
  el.dockNames.textContent = picked.map((h) => h.shortName).join(' · ');
  el.dockCompareBtn.hidden = count < 2;
}

function openModal(id) {
  const h = getHotel(id);
  if (!h) return;
  const isPicked = state.picks.includes(h.id);
  const isFav = state.favoriteId === h.id;

  el.modalBody.innerHTML = `
    <img src="${h.image}" alt="${h.name}" class="modal-hero" />
    <div class="modal-content">
      <div class="modal-head">
        <div>
          <div class="hotel-stars">${h.starsLabel} · ${h.district}</div>
          <h3 id="modal-title">${h.name}</h3>
        </div>
        <div class="price-box">
          <span class="price-value">~${formatRub(h.price)}</span>
          <span class="price-caption">тур на двоих · 1–7 марта (6 ночей)</span>
        </div>
      </div>

      <p class="hotel-pitch">${h.pitch}</p>

      <div class="specs-grid" style="margin-top: 16px;">
        <div class="spec-item">
          <strong>До Бурдж-Халифы</strong>
          <span>${h.distanceText}</span>
        </div>
        <div class="spec-item">
          <strong>Перелёт и трансфер</strong>
          <span>${h.flight} (${h.airport})</span>
        </div>
        <div class="spec-item">
          <strong>Бассейн и отдых</strong>
          <span>${h.pool}</span>
        </div>
        <div class="spec-item">
          <strong>Пляж</strong>
          <span>${h.beach}</span>
        </div>
      </div>

      <div class="modal-cols">
        <div class="modal-box">
          <h4>Почему стоит рассмотреть</h4>
          <ul>
            ${h.pros.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-box">
          <h4>Что учесть заранее</h4>
          <ul>
            ${h.nuances.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>

      <p class="dad-note">${h.dadNote}</p>

      <div class="modal-footer">
        <button type="button" class="btn ${isPicked ? 'btn-picked' : 'btn-primary'}" data-modal-pick="${h.id}">
          ${isPicked ? 'Убрать из выбранных' : 'Выбрать этот отель'}
        </button>
        <button type="button" class="btn btn-subtle" data-modal-send="${h.id}">
          Подставить название папе
        </button>
        <a href="${h.bookingUrl}" class="btn btn-subtle" target="_blank" rel="noopener noreferrer">
          Проверить цену на Level.Travel
        </a>
        <button type="button" class="fav-btn ${isFav ? 'is-active' : ''}" data-modal-fav="${h.id}">
          ${isFav ? '★ Главный вариант' : '☆ Сделать главным'}
        </button>
      </div>
    </div>
  `;

  el.modal.showModal();
}

async function copyToClipboard(text, successMsg) {
  if (!text) {
    showToast('Сначала выберите хотя бы один отель или введите название');
    el.dadField.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    el.dadField.select();
    document.execCommand('copy');
    showToast(successMsg);
  }
}

function renderAll() {
  renderRuler();
  renderGrid();
  renderCompare();
  renderSendSection();
  renderDockAndNav();
}

// Event listeners
document.addEventListener('click', (event) => {
  const filterBtn = event.target.closest('[data-filter]');
  if (filterBtn) {
    state.filter = filterBtn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn === filterBtn;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderGrid();
    return;
  }

  const jumpBtn = event.target.closest('[data-jump]');
  if (jumpBtn) {
    const id = jumpBtn.dataset.jump;
    if (state.filter !== 'all') {
      state.filter = 'all';
      document.querySelectorAll('[data-filter]').forEach((btn) => {
        const active = btn.dataset.filter === 'all';
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      renderGrid();
    }
    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  const pickBtn = event.target.closest('[data-pick]');
  if (pickBtn) {
    togglePick(pickBtn.dataset.pick);
    return;
  }

  const favBtn = event.target.closest('[data-fav]');
  if (favBtn) {
    setFavorite(favBtn.dataset.fav);
    return;
  }

  const detailBtn = event.target.closest('[data-detail]');
  if (detailBtn) {
    openModal(detailBtn.dataset.detail);
    return;
  }

  const quickBtn = event.target.closest('[data-quick]');
  if (quickBtn) {
    selectSingleQuick(quickBtn.dataset.quick);
    return;
  }

  const formatBtn = event.target.closest('[data-format]');
  if (formatBtn) {
    state.format = formatBtn.dataset.format;
    state.customEdited = false;
    document.querySelectorAll('[data-format]').forEach((btn) => {
      btn.classList.toggle('active', btn === formatBtn);
    });
    renderSendSection();
    return;
  }

  const modalPick = event.target.closest('[data-modal-pick]');
  if (modalPick) {
    const id = modalPick.dataset.modalPick;
    togglePick(id);
    openModal(id);
    return;
  }

  const modalFav = event.target.closest('[data-modal-fav]');
  if (modalFav) {
    const id = modalFav.dataset.modalFav;
    setFavorite(id);
    openModal(id);
    return;
  }

  const modalSend = event.target.closest('[data-modal-send]');
  if (modalSend) {
    const id = modalSend.dataset.modalSend;
    el.modal.close();
    selectSingleQuick(id);
    document.getElementById('send-dad').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
});

el.sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderGrid();
});

el.clearPicksBtn.addEventListener('click', () => {
  state.picks = [];
  state.favoriteId = null;
  state.customEdited = false;
  persistState();
  renderAll();
  showToast('Список выбранных отелей очищен');
});

el.dadField.addEventListener('input', () => {
  state.customEdited = true;
  updateMessengerLinks();
});

el.copyTextBtn.addEventListener('click', () => {
  const val = el.dadField.value.trim();
  copyToClipboard(
    val,
    state.format === 'name-only' ? 'Название отеля скопировано' : 'Сообщение для папы скопировано'
  );
});

el.copyLinkBtn.addEventListener('click', () => {
  copyToClipboard(buildShareUrl(), 'Ссылка с выбранными отелями скопирована');
});

el.modalClose.addEventListener('click', () => el.modal.close());
el.modal.addEventListener('click', (e) => {
  if (e.target === el.modal) el.modal.close();
});

loadState();
renderAll();
