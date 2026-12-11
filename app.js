const HOTELS = [
  {
    id: 'ramada-downtown',
    name: 'Ramada by Wyndham Downtown Dubai',
    shortName: 'Ramada Downtown',
    stars: 4,
    starsLabel: '4★ Апарт-отель',
    rating: '9.0 / 10',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 450,
    distanceText: '450 м · 6 мин пешком',
    distanceShort: '450 м',
    modeShort: '6 мин пешком',
    price: 177005,
    priceNote: 'без питания (RO), Pegas Touristik',
    priceBB: 197109,
    priceBBOp: 'SPACE TRAVEL',
    priceHB: 226352,
    meal: 'Без питания (RO) · BB от 197 109 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж Kite Beach',
    pool: 'Открытый подогреваемый бассейн, сауна и тренажёрный зал',
    airport: '15 мин от аэропорта DXB',
    roomHighlight: 'Просторные сьюты от 60 м² с гостиной и балконом',
    badge: 'Ближе всех к башне',
    image: 'images/ramada-downtown.jpg',
    sletatUrl: 'https://sletat.ru/uae/downtown_dubai/ramada_by_wyndham_downtown_dubai/',
    levelTravelUrl: 'https://level.travel/hotels/206964-Ramada_Downtown_Dubai',
    pitch:
      'Буквально в пяти минутах от поющих фонтанов и Бурдж-Халифы. Номера здесь — это полноценные апартаменты с отдельной гостиной и балконом, а из части сьютов башню видно прямо из окна.',
    dadNote:
      'В бюджет 180 тыс. ₽ с перелётом попадает тариф без питания (177 005 ₽, Pegas) — а в номере есть своя кухня и в 5 минутах десятки кафе Dubai Mall. С завтраками BB — от 197 109 ₽.',
    pros: [
      '450 метров до Бурдж-Халифы и поющих фонтанов — можно гулять каждый вечер пешком',
      'Очень просторные апартаменты (от 60 м²) с отдельной гостиной и кухней',
      'Высокий рейтинг гостей 9.0/10 и реальный вид на башню из части сьютов',
      'Бесплатный шаттл до городского пляжа Kite Beach'
    ],
    nuances: [
      'За 177 005 ₽ идёт тариф RO (без питания); с завтраками в отеле цена 197 109 ₽',
      'Отель безалкогольный — но в 3–5 минутах пешком полно ресторанов с барами в центре'
    ]
  },
  {
    id: 'rove-downtown',
    name: 'Rove Downtown Dubai',
    shortName: 'Rove Downtown',
    stars: 4,
    starsLabel: '3★+ (рейтинг 9.5)',
    rating: '9.5 / 10',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 700,
    distanceText: '700 м · 9 мин пешком',
    distanceShort: '700 м',
    modeShort: '9 мин пешком',
    price: 162579,
    priceNote: 'без питания (RO), Amigo S',
    priceBB: 176955,
    priceBBOp: 'Amigo S',
    priceHB: 219284,
    meal: 'RO 162 579 ₽ · Завтраки BB 176 955 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж La Mer / Kite Beach',
    pool: 'Подогреваемый бассейн с прямым видом на Бурдж-Халифу',
    airport: '14 мин от аэропорта DXB',
    roomHighlight: 'Светлые номера 26 м², раздельные кровати Twin',
    badge: 'Хит · 9.5/10',
    image: 'images/rove-downtown.jpg',
    sletatUrl: 'https://sletat.ru/uae/downtown_dubai/rove_downtown/',
    levelTravelUrl: 'https://level.travel/hotels/9066236-Rove_Downtown_Dubai',
    pitch:
      'Один из самых любимых отелей прямо через дорогу от Dubai Mall. С бассейновой террасы открывается открыточный вид на Бурдж-Халифу, внутри всё свежее, чистое и без пафосной наценки.',
    dadNote:
      'Укладывается в 180 тыс. ₽ с перелётом даже с завтраками (176 955 ₽, Amigo S) — и при этом один из самых высоких рейтингов в центре (9.5/10).',
    pros: [
      '9 минут пешком до входа в Dubai Mall и 10 минут до поющих фонтанов',
      'Открытый бассейн с лежаками и прямым видом на Бурдж-Халифу',
      'С перелётом и завтраками BB выходит 176 955 ₽ на двоих (без питания — 162 579 ₽)',
      'Бесплатный трансфер на пляж, своя кофейня и мини-маркет 24/7'
    ],
    nuances: [
      'Номера компактные (26 м²) и без балконов — вариант для тех, кто в номере в основном спит',
      'Очень быстро раскупается на начало марта'
    ]
  },
  {
    id: 'millennium-central',
    name: 'Millennium Central Downtown',
    shortName: 'Millennium Central',
    stars: 4,
    starsLabel: '4★ Классика',
    rating: '8.7 / 10',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 1100,
    distanceText: '1,1 км · 12 мин пешком',
    distanceShort: '1,1 км',
    modeShort: '12 мин пешком',
    price: 148770,
    priceNote: 'завтраки BB или HB, SPACE TRAVEL',
    priceBB: 148770,
    priceBBOp: 'SPACE TRAVEL',
    priceHB: 148770,
    meal: 'Завтраки BB / Полупансион HB 148 770 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на Kite Beach',
    pool: 'Большой открытый бассейн с террасой, сауна и спа',
    airport: '15 мин от аэропорта DXB',
    roomHighlight: 'Классические номера 36 м² напротив Dubai Mall',
    badge: 'Полупансион в бюджете',
    image: 'images/millennium-central.jpg',
    sletatUrl: 'https://sletat.ru/uae/downtown_dubai/millennium_central_downtown_hotel/',
    levelTravelUrl: 'https://level.travel/hotels/9071411-Millennium_Central_Downtown_Hotel_Ex_M_Hotel_Downtown_By_Millennium',
    pitch:
      'Солидный классический городской отель прямо напротив The Dubai Mall. До Бурдж-Халифы можно прогуляться за 12 минут, а вечером отдохнуть у бассейна или заглянуть в бар при отеле.',
    dadNote:
      'Находка по цене: прямо сейчас SPACE TRAVEL отдаёт тур на двоих с перелётом и питанием BB/HB (завтрак + ужин!) всего за 148 770 ₽ — ещё и с собственным спортбаром в отеле.',
    pros: [
      'С перелётом и завтраками (и даже полупансионом HB!) — 148 770 ₽ за двоих (RO — 144 272 ₽)',
      'Буквально через дорогу от The Dubai Mall, 12 минут пешком до Бурдж-Халифы',
      'Полноценные просторные номера 36 м² в спокойном классическом стиле',
      'Есть спортбар, паб, рестораны и подогреваемый бассейн на территории'
    ],
    nuances: [
      'Интерьеры чуть более консервативные, чем в новых дизайнерских башнях',
      'До станции метро пешком далековато — удобнее ходить в центр пешком или брать такси'
    ]
  },
  {
    id: 'damac-maison',
    name: 'DAMAC Maison Canal Views',
    shortName: 'DAMAC Maison 5★',
    stars: 5,
    starsLabel: '5★ Апарт-отель',
    rating: '9.7 / 10',
    district: 'Business Bay / край Downtown',
    category: 'canal',
    categoryLabel: 'У канала · 5★',
    distanceMeters: 1400,
    distanceText: '1,4 км · 5 мин на такси',
    distanceShort: '1,4 км',
    modeShort: '5 мин такси',
    price: 180920,
    priceNote: 'без питания (RO), Online Express',
    priceBB: 211361,
    priceBBOp: 'ICS Travel Group',
    priceHB: null,
    meal: 'RO 180 920 ₽ · Завтраки BB 211 361 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж и в Dubai Mall',
    pool: 'Подогреваемый бассейн у канала, джакузи, сауна и хамам',
    airport: '16 мин от аэропорта DXB',
    roomHighlight: 'Люксы от 50 м² с балконом и кухней',
    badge: 'Топ-рейтинг 9.7/10',
    image: 'images/damac-maison.jpg',
    sletatUrl: 'https://sletat.ru/uae/business_bay/damac_maison_canal_views/',
    levelTravelUrl: 'https://level.travel/hotels/9020651-Damac_Maison_Canal_Views_Hotel',
    pitch:
      'Пятизвёздочные апартаменты с самым высоким рейтингом в подборке (9.7/10) прямо у воды на границе Даунтауна и Business Bay. Светлые люксы с балконами, спа-зоной и шаттлом к Dubai Mall.',
    dadNote:
      'Без питания с перелётом выходит ровно по верхней границе (180 920 ₽, Online Express), а в номере есть своя кухня. Если брать с завтраками отеля — уже 211 361 ₽.',
    pros: [
      'Самый высокий рейтинг гостей в подборке — 9.7/10, уровень 5★',
      'Просторные апартаменты с балконами и видом на Dubai Water Canal',
      'Всего 5 минут на такси или бесплатном шаттле до Бурдж-Халифы и Dubai Mall',
      'Отличная спа-зона: подогреваемый бассейн, сауна, парная и тренажёрный зал'
    ],
    nuances: [
      'В 181 тыс. ₽ входит тариф RO (без питания); завтраки BB поднимают чек до 211 361 ₽',
      'Отель безалкогольный (бары и рестораны у канала в 5 минутах ходьбы)'
    ]
  },
  {
    id: 'rose-rayhaan',
    name: 'Rose Rayhaan by Rotana',
    shortName: 'Rose Rayhaan',
    stars: 4,
    starsLabel: '4★ Небоскрёб',
    rating: '9.0 / 10',
    district: 'Sheikh Zayed Road / DIFC',
    category: 'metro',
    categoryLabel: 'Небоскрёб у метро',
    distanceMeters: 1700,
    distanceText: '1,7 км · 1 остановка метро',
    distanceShort: '1,7 км',
    modeShort: '3 мин метро',
    price: 140433,
    priceNote: 'с завтраками (BB), Sunmar',
    priceBB: 140433,
    priceBBOp: 'Sunmar',
    priceHB: 153631,
    meal: 'Завтраки BB 140 433 ₽ · HB 153 631 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: '12 мин на такси до Jumeirah / La Mer',
    pool: 'Открытый бассейн на террасе, сауна, парная, фитнес',
    airport: '12 мин от аэропорта DXB',
    roomHighlight: '72 этажа (333 м), панорамные окна с видом на башню',
    badge: 'Выгодные BB · 140к',
    image: 'images/rose-rayhaan.jpg',
    sletatUrl: 'https://sletat.ru/uae/bur_dubai/rose_rayhaan_by_rotana/',
    levelTravelUrl: 'https://level.travel/hotels/155227-Rose_Rayhaan_Rotana',
    pitch:
      'Знаменитый 72-этажный небоскрёб сети Rotana на главной магистрали города. Станция метро Financial Centre буквально за углом — одна остановка до Бурдж-Халифы и прямая ветка до Dubai Marina.',
    dadNote:
      'Лучшее сочетание цены с завтраками и удобства: 140 433 ₽ за двоих с перелётом (Sunmar), а полупансион (завтрак + ужин) стоит всего 153 631 ₽!',
    pros: [
      'Отличная живая цена: 140 433 ₽ с завтраками BB или 153 631 ₽ с полупансионом HB (Sunmar)',
      '1 остановка на метро (3 минуты) или 5 минут на такси до Бурдж-Халифы и Dubai Mall',
      'Жизнь в настоящем небоскрёбе высотой 333 метра с панорамными видами',
      'Рейтинг 9.0/10, сильные завтраки сети Rotana и 12 минут до аэропорта DXB'
    ],
    nuances: [
      'Как и вся линейка Rayhaan, отель безалкогольный (рестораны и бары DIFC в 5 минутах ходьбы)',
      'Расположен вдоль крупного проспекта — больше атмосферы мегаполиса, чем набережной'
    ]
  },
  {
    id: 'canal-central',
    name: 'Canal Central Hotel Business Bay',
    shortName: 'Canal Central 5★',
    stars: 5,
    starsLabel: '5★ У канала',
    rating: '9.4 / 10',
    district: 'Business Bay',
    category: 'canal',
    categoryLabel: 'У канала · 5★',
    distanceMeters: 1800,
    distanceText: '1,8 км · 6 мин на такси',
    distanceShort: '1,8 км',
    modeShort: '6 мин такси',
    price: 156402,
    priceNote: 'с завтраками (BB), Sunmar',
    priceBB: 156402,
    priceBBOp: 'Sunmar',
    priceHB: null,
    meal: 'Завтраки BB 156 402 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж и доступ к пляжу партнёрского отеля',
    pool: 'Видовой бассейн на террасе с видом на канал и небоскрёбы',
    airport: '16 мин от аэропорта DXB',
    roomHighlight: 'Современные номера 35–42 м², вид на канал или башню',
    badge: 'Лучшие 5★ за 156к',
    image: 'images/canal-central.jpg',
    sletatUrl: 'https://sletat.ru/uae/business_bay/canal_central_hotel-business_bay/',
    levelTravelUrl: 'https://level.travel/hotels/9077499-Canal_Central_Business_Bay',
    pitch:
      'Полноценная пятизвёздочная гостиница с рейтингом 9.4/10 на набережной канала и эффектной террасой с бассейном. Внутри есть спортбар, стейк-ресторан и кальянная терраса.',
    dadNote:
      'Очень сильный фаворит: настоящие 5 звёзд с завтраками и перелётом из Москвы за 156 402 ₽ (Sunmar) — остаётся приличный запас бюджета на прогулки и Бурдж-Халифу.',
    pros: [
      'Полноценные 5★ с завтраками BB и перелётом на двоих — всего 156 402 ₽ (Sunmar)',
      'Высокий рейтинг 9.4/10 и шикарная терраса с бассейном с видом на город',
      'В отеле есть ресторан-бар с алкоголем (Lilly’s Social House) и вечерняя терраса',
      'Красивая прогулочная набережная вдоль Dubai Water Canal и 6 минут до башни'
    ],
    nuances: [
      'До метро и Бурдж-Халифы удобнее ездить на такси или шаттле (пешком ~22–25 минут)',
      'При заселении стоит попросить этаж повыше с видом на канал / Burj View'
    ]
  },
  {
    id: 'gevora-hotel',
    name: 'Gevora Hotel',
    shortName: 'Gevora Hotel',
    stars: 4,
    starsLabel: '4★ Небоскрёб 75 эт.',
    rating: '8.4 / 10',
    district: 'Sheikh Zayed Road / DIFC',
    category: 'metro',
    categoryLabel: 'Небоскрёб у метро',
    distanceMeters: 1900,
    distanceText: '1,9 км · 1 остановка метро',
    distanceShort: '1,9 км',
    modeShort: '4 мин метро',
    price: 149281,
    priceNote: 'с завтраками (BB), SPACE TRAVEL',
    priceBB: 149281,
    priceBBOp: 'SPACE TRAVEL',
    priceHB: 164542,
    meal: 'Завтраки BB 149 281 ₽ · HB 164 542 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: '12 мин на такси до пляжа Jumeirah',
    pool: 'Бассейн на 12-м этаже + смотровая на крыше 75-го этажа',
    airport: '12 мин от аэропорта DXB',
    roomHighlight: 'Просторные номера от 46 м² в башне 356 метров',
    badge: 'Смотровая 75 этаж',
    image: 'images/gevora-hotel.jpg',
    sletatUrl: 'https://sletat.ru/uae/bur_dubai/gevora_hotel/',
    levelTravelUrl: 'https://level.travel/hotels/9074982-Gevora_Hotel',
    pitch:
      'Легендарная 75-этажная башня с золотым шпилем — один из самых высоких отелей мира (356 м). На самой крыше работает панорамная терраса с видом на Бурдж-Халифу, а номера начинаются от 46 м².',
    dadNote:
      'С перелётом и завтраками выходит 149 281 ₽ (RO — 146 894 ₽, полупансион HB — 164 542 ₽). Огромные номера, метро в 3 минутах и собственная смотровая на крыше.',
    pros: [
      '149 281 ₽ с завтраками BB (или 164 542 ₽ с полупансионом HB, SPACE TRAVEL) при номерах 46+ м²',
      'Панорамная крыша Highest View Lounge на 75-м этаже с видом на Бурдж-Халифу',
      'Станция метро Financial Centre в 3 минутах — 1 остановка до Dubai Mall',
      'Быстрая дорога из аэропорта (12 мин) и рядом Музей Будущего'
    ],
    nuances: [
      'Отель полностью безалкогольный',
      'Из-за масштаба башни утром в час пик бывают небольшие ожидания лифтов'
    ]
  },
  {
    id: 'grand-mercure-business-bay',
    name: 'Grand Mercure Business Bay',
    shortName: 'Grand Mercure Canal',
    stars: 4,
    starsLabel: '4★ (ex. Gulf Court)',
    rating: '9.2 / 10',
    district: 'Business Bay',
    category: 'canal',
    categoryLabel: 'У канала · Лучшая цена',
    distanceMeters: 2100,
    distanceText: '2,1 км · 7 мин на такси',
    distanceShort: '2,1 км',
    modeShort: '7 мин такси',
    price: 142560,
    priceNote: 'с завтраками (BB), FUN&SUN',
    priceBB: 142560,
    priceBBOp: 'FUN&SUN',
    priceHB: null,
    meal: 'RO 135 344 ₽ · Завтраки BB 142 560 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж и к Dubai Mall',
    pool: 'Открытый подогреваемый бассейн, спа, спорт-лаунж',
    airport: '17 мин от аэропорта DXB',
    roomHighlight: 'Свежие номера 34 м² с видом на воду канала',
    badge: 'Лучшая цена · 9.2/10',
    image: 'images/grand-mercure.jpg',
    sletatUrl: 'https://sletat.ru/uae/business_bay/grand_mercure_business_bay/',
    levelTravelUrl: 'https://level.travel/hotels/9077402-Grand_Mercure_Business_Bay_Ex_Gulf_Court_Hotel_Business_Bay',
    pitch:
      'Сбалансированный отель под управлением Accor прямо на берегу канала Business Bay. Минимальный чек в подборке при высоком рейтинге 9.2/10, бассейне, спа и бесплатном шаттле до Dubai Mall.',
    dadNote:
      'Самая выгодная цена: с перелётом и завтраками всего 142 560 ₽ (FUN&SUN), без питания — 135 344 ₽. Отличный вариант, чтобы оставить бюджет на рестораны и экскурсии.',
    pros: [
      'Лучшая цена на двоих с перелётом: 135 344 ₽ (RO) или 142 560 ₽ с завтраками BB (FUN&SUN)',
      'Высокий рейтинг 9.2/10, красивая набережная Dubai Water Canal прямо у входа',
      'В отеле есть спортбар, рестораны и спа — удобно отдыхать вечером на месте',
      '7 минут на такси до Бурдж-Халифы, плюс ходит бесплатный отельный шаттл'
    ],
    nuances: [
      'Самый удалённый из восьмёрки (2,1 км до башни) — расчёт на такси или бесплатный шаттл',
      'Лучше просить номер с видом на канал'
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

  if (picked.length === 1) {
    const h = picked[0];
    return [
      `Пап, давай возьмём этот отель в Дубае на 1–7 марта 2027 (6 ночей, с перелётом из Москвы):`,
      `${h.name} (${h.starsLabel}, рейтинг ${h.rating})`,
      `Район: ${h.district} — ${h.distanceText} до Бурдж-Халифы`,
      `Тур на двоих с перелётом: от ${formatRub(h.price)} (${h.priceNote})`,
      `Ссылка на туры: ${h.sletatUrl}`
    ].join('\n');
  }

  const lines = ['Пап, вот отели в Дубае на 1–7 марта 2027 (6 ночей, с перелётом из Москвы), которые мы выбрали:'];
  picked.forEach((h, i) => {
    const starMark = h.id === state.favoriteId ? ' ★ главный вариант' : '';
    lines.push(`${i + 1}. ${h.name} — ${h.distanceText} до Бурдж-Халифы, от ${formatRub(h.price)} (${h.priceNote})${starMark}`);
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
          <span class="ruler-mode">${h.modeShort} · от ${Math.round(h.price / 1000)}к</span>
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
                <div class="hotel-stars">${h.starsLabel} · ★ ${h.rating}</div>
                <h3 class="hotel-name">${h.name}</h3>
                <p class="hotel-area">${h.district}</p>
              </div>
              <div class="price-box">
                <span class="price-value">от ${formatRub(h.price)}</span>
                <span class="price-caption">${h.priceNote}</span>
              </div>
            </div>

            <p class="hotel-pitch">${h.pitch}</p>

            <div class="specs-grid">
              <div class="spec-item">
                <strong>До Бурдж-Халифы</strong>
                <span>${h.distanceText}</span>
              </div>
              <div class="spec-item">
                <strong>Тарифы с перелётом (2 взр.)</strong>
                <span>${h.meal}</span>
              </div>
              <div class="spec-item">
                <strong>Номера</strong>
                <span>${h.roomHighlight}</span>
              </div>
              <div class="spec-item">
                <strong>Пляж и трансфер</strong>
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
              <a href="${h.sletatUrl}" class="btn btn-subtle" target="_blank" rel="noopener noreferrer" title="Открыть страницу отеля и туры на Слетать.ру">Смотреть туры</a>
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
        <th>Мин. тур с перелётом</th>
        ${picked.map((h) => `<td><strong>${formatRub(h.price)}</strong><br><small>${h.priceNote}</small></td>`).join('')}
      </tr>
      <tr>
        <th>С завтраками (BB)</th>
        ${picked.map((h) => `<td>${h.priceBB ? `${formatRub(h.priceBB)} (${h.priceBBOp})` : '—'}</td>`).join('')}
      </tr>
      <tr>
        <th>Полупансион (HB)</th>
        ${picked.map((h) => `<td>${h.priceHB ? formatRub(h.priceHB) : '—'}</td>`).join('')}
      </tr>
      <tr>
        <th>До Бурдж-Халифы</th>
        ${picked.map((h) => `<td>${h.distanceText}</td>`).join('')}
      </tr>
      <tr>
        <th>Рейтинг и район</th>
        ${picked.map((h) => `<td>★ ${h.rating} · ${h.district}</td>`).join('')}
      </tr>
      <tr>
        <th>Номера</th>
        ${picked.map((h) => `<td>${h.roomHighlight}</td>`).join('')}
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

  el.quickChips.innerHTML = HOTELS.map((h) => {
    const isSingleSelected = state.picks.length === 1 && state.picks[0] === h.id;
    return `
      <button type="button" class="quick-chip ${isSingleSelected ? 'is-selected' : ''}" data-quick="${h.id}">
        ${h.shortName}
      </button>
    `;
  }).join('');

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
          <div class="hotel-stars">${h.starsLabel} · ★ ${h.rating} · ${h.district}</div>
          <h3 id="modal-title">${h.name}</h3>
        </div>
        <div class="price-box">
          <span class="price-value">от ${formatRub(h.price)}</span>
          <span class="price-caption">${h.priceNote}</span>
        </div>
      </div>

      <p class="hotel-pitch">${h.pitch}</p>

      <div class="specs-grid" style="margin-top: 16px;">
        <div class="spec-item">
          <strong>До Бурдж-Халифы</strong>
          <span>${h.distanceText}</span>
        </div>
        <div class="spec-item">
          <strong>Перелёт и даты</strong>
          <span>${h.flight} (${h.airport})</span>
        </div>
        <div class="spec-item">
          <strong>С завтраками (BB)</strong>
          <span>${h.priceBB ? `${formatRub(h.priceBB)} (${h.priceBBOp})` : 'уточнять'}</span>
        </div>
        <div class="spec-item">
          <strong>Полупансион (HB)</strong>
          <span>${h.priceHB ? formatRub(h.priceHB) : 'не представлен в базовой выдаче'}</span>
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
        <a href="${h.sletatUrl}" class="btn btn-subtle" target="_blank" rel="noopener noreferrer">
          Слетать.ру
        </a>
        <a href="${h.levelTravelUrl}" class="btn btn-subtle" target="_blank" rel="noopener noreferrer">
          Level.Travel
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
