const HOTELS = [
  {
    id: 'swissotel-al-murooj',
    name: 'Swissotel Al Murooj Dubai',
    shortName: 'Swissotel 5★',
    stars: 5,
    starsLabel: '5★ Курорт в центре',
    rating: '9.0 / 10',
    district: 'Downtown Dubai',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 500,
    distanceText: '500 м · 6 мин пешком',
    distanceShort: '500 м',
    modeShort: '6 мин пешком',
    price: 162240,
    priceNote: 'с завтраками (BB), SPACE TRAVEL',
    priceBB: 162240,
    priceBBOp: 'SPACE TRAVEL',
    priceHB: null,
    priceHBOp: null,
    meal: 'Завтраки (BB) — 162 240 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж La Mer / Kite Beach',
    pool: 'Большой курортный бассейн в зелёном саду, теннис, спа и сауна',
    airport: '14 мин от аэропорта DXB',
    roomHighlight: 'Просторные номера 40+ м² с видом на сад или небоскрёбы',
    badge: '5★ в 500 м от башни',
    image: 'images/swissotel-al-murooj.jpg',
    sletatUrl: 'https://sletat.ru/uae/downtown_dubai/swissotel_al_murooj_dubai/',
    levelTravelUrl: 'https://level.travel/hotels/155107-Swissotel_Al_Murooj_Dubai',
    pitch:
      'Уникальный пятизвёздочный оазис с пышным зелёным садом и большим бассейном прямо через дорогу от The Dubai Mall и Бурдж-Халифы. Редкое сочетание курортной территории и самого центра.',
    dadNote:
      'Топ-вариант для отдыха с папой: 5 звёзд, 6 минут пешком до башни, тихий зелёный двор, легендарный английский паб Double Decker в отеле — и всё это с перелётом и завтраками за 162 240 ₽.',
    pros: [
      'Всего 500 метров (6 мин пешком) до входа в Dubai Mall и поющих фонтанов',
      'Полноценные 5★ с перелётом и швейцарскими завтраками BB за 162 240 ₽ (SPACE TRAVEL)',
      'Редкая для Даунтауна зелёная парковая территория с большим подогреваемым бассейном',
      'В отеле есть отличный паб Double Decker, рестораны, спа и сауна'
    ],
    nuances: [
      'Отель в классическом стиле — спокойный и основательный, без ультра-футуризма',
      'Полупансион HB на эти даты в базовой выдаче не представлен — в основном завтраки BB'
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
    price: 176955,
    priceNote: 'с завтраками (BB), Amigo S',
    priceBB: 176955,
    priceBBOp: 'Amigo S',
    priceHB: null,
    priceHBOp: null,
    meal: 'Завтраки (BB) — 176 955 ₽',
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
      'Даже с завтраками и перелётом укладывается в бюджет (176 955 ₽, Amigo S) — один из самых высоких рейтингов гостей в центре (9.5/10) и отличные завтраки в ресторане The Daily.',
    pros: [
      '9 минут пешком до входа в Dubai Mall и 10 минут до поющих фонтанов',
      'Открытый бассейн с лежаками и прямым видом на Бурдж-Халифу',
      'Очень высокий рейтинг гостей 9.5/10, вкусные завтраки, кофейня и мини-маркет 24/7',
      'Бесплатный трансфер на пляж и свежие современные номера'
    ],
    nuances: [
      'Номера компактные (26 м²) и без балконов — вариант для тех, кто много гуляет',
      'По цене с завтраками (176 955 ₽) идёт у верхней границы бюджета'
    ]
  },
  {
    id: 'paramount-midtown',
    name: 'Paramount Hotel Midtown',
    shortName: 'Paramount Midtown 5★',
    stars: 5,
    starsLabel: '5★ Небоскрёб',
    rating: '9.5 / 10',
    district: 'Downtown / край Business Bay',
    category: 'walk',
    categoryLabel: 'Пешком до башни',
    distanceMeters: 1000,
    distanceText: '1,0 км · 12 мин пешком',
    distanceShort: '1,0 км',
    modeShort: '12 мин пешком',
    price: 162752,
    priceNote: 'с завтраками (BB), SPACE TRAVEL',
    priceBB: 162752,
    priceBBOp: 'SPACE TRAVEL',
    priceHB: null,
    priceHBOp: null,
    meal: 'Завтраки (BB) — 162 752 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж + 12 мин на такси до Jumeirah',
    pool: 'Знаменитый инфинити-бассейн Malibu Sky на 64-м этаже с видом на башню',
    airport: '15 мин от аэропорта DXB',
    roomHighlight: 'Стильные номера 38 м² с балконом в стиле Голливуда',
    badge: 'Бассейн на 64 этаже',
    image: 'images/paramount-midtown.jpg',
    sletatUrl: 'https://sletat.ru/uae/downtown_dubai/paramount_hotel_midtown/',
    levelTravelUrl: 'https://level.travel/hotels/9119047-Paramount_Hotel_Midtown',
    pitch:
      'Эффектная современная «пятёрка» с рейтингом 9.5/10 всего в километре от Бурдж-Халифы. Главная фишка — панорамный инфинити-бассейн и бар Malibu Sky Lounge на 64-м этаже с головокружительным видом на город.',
    dadNote:
      'Максимум вау-эффекта за 162 752 ₽ с перелётом и завтраками (SPACE TRAVEL): 5 звёзд, просторные номера с балконами, кинотеатр-атмосфера и вид с 64-го этажа.',
    pros: [
      'Знаменитый инфинити-бассейн на 64-м этаже с панорамой на Бурдж-Халифу и закат',
      'Полноценные 5★ с перелётом и завтраками BB за 162 752 ₽ на двоих',
      'Рейтинг гостей 9.5/10, свежий отель, номера с балконами и классные рестораны с баром',
      '12–14 минут пешком до Дубайской оперы, фонтанов и Бурдж-Халифы (или 4 мин такси)'
    ],
    nuances: [
      'Вечером у бассейна на 64-м этаже популярный лаунж — столики на закат лучше занимать заранее',
      'В бюджет 180 тыс. ₽ входит вариант с завтраками BB'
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
    priceNote: 'завтрак + ужин (HB!), SPACE TRAVEL',
    priceBB: 148770,
    priceBBOp: 'SPACE TRAVEL',
    priceHB: 148770,
    priceHBOp: 'SPACE TRAVEL',
    meal: 'Завтраки BB или Полупансион HB — 148 770 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на Kite Beach',
    pool: 'Большой открытый бассейн с террасой, сауна и спа',
    airport: '15 мин от аэропорта DXB',
    roomHighlight: 'Классические номера 36 м² прямо напротив Dubai Mall',
    badge: 'Завтрак + ужин 149к',
    image: 'images/millennium-central.jpg',
    sletatUrl: 'https://sletat.ru/uae/downtown_dubai/millennium_central_downtown_hotel/',
    levelTravelUrl: 'https://level.travel/hotels/9071411-Millennium_Central_Downtown_Hotel_Ex_M_Hotel_Downtown_By_Millennium',
    pitch:
      'Солидный классический городской отель прямо напротив The Dubai Mall. До Бурдж-Халифы можно прогуляться за 12 минут, а вечером отдохнуть у бассейна или заглянуть в бар при отеле.',
    dadNote:
      'Супер-предложение по питанию: SPACE TRAVEL отдаёт тур на двоих с перелётом и сразу ПОЛУПАНСИОНОМ HB (завтрак + ужин!) за 148 770 ₽ — ещё и с собственным спортбаром в здании.',
    pros: [
      'С перелётом, завтраками и ужинами (полупансион HB!) — всего 148 770 ₽ за двоих',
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
    id: 'renaissance-business-bay',
    name: 'Renaissance Business Bay',
    shortName: 'Renaissance 5★',
    stars: 5,
    starsLabel: '5★ Marriott у канала',
    rating: '9.5 / 10',
    district: 'Business Bay',
    category: 'canal',
    categoryLabel: 'У канала · 5★',
    distanceMeters: 1500,
    distanceText: '1,5 км · 5 мин на такси',
    distanceShort: '1,5 км',
    modeShort: '5 мин такси',
    price: 144063,
    priceNote: 'завтраки BB (HB 170 456 ₽), Sunmar',
    priceBB: 144063,
    priceBBOp: 'Sunmar',
    priceHB: 170456,
    priceHBOp: 'Sunmar',
    meal: 'Завтраки BB 144 063 ₽ · Полупансион HB 170 456 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж + 12 мин такси до Jumeirah',
    pool: 'Открытый подогреваемый бассейн, спа-центр, джакузи и сауна',
    airport: '16 мин от аэропорта DXB',
    roomHighlight: 'Стильные номера 5★ сети Marriott с панорамными окнами',
    badge: '5★ Marriott · HB 170к',
    image: 'images/renaissance-business-bay.jpg',
    sletatUrl: 'https://sletat.ru/uae/business_bay/renaissance_business_bay/',
    levelTravelUrl: 'https://sletat.ru/uae/business_bay/renaissance_business_bay/',
    pitch:
      'Премиальная «пятёрка» сети Marriott Bonvoy на набережной Dubai Water Canal с рейтингом 9.5/10 и видом на шпиль Бурдж-Халифы. Отличная кухня, бары, спа и безупречный сервис.',
    dadNote:
      'Один из сильнейших вариантов подборки: 5 звёзд Marriott за 144 063 ₽ с завтраками или 170 456 ₽ с завтраками и ужинами (HB, Sunmar) — и всего 5 минут до Бурдж-Халифы.',
    pros: [
      'Уровень 5★ Marriott и рейтинг 9.5/10 по удивительно низкой цене: 144 063 ₽ (BB) или 170 456 ₽ (HB)',
      '5 минут на такси до Бурдж-Халифы и Dubai Mall, красивая набережная прямо у входа',
      'Высочайшее качество завтраков и ужинов, в отеле есть бары и стейк-ресторан',
      'Большой бассейн с подогревом, отличный спа и тренажёрный зал'
    ],
    nuances: [
      'До Бурдж-Халифы и метро удобнее ездить на такси (5 мин, ~15–20 AED)',
      'Быстро разбирают акционные тарифы Sunmar на март'
    ]
  },
  {
    id: 'rose-rayhaan',
    name: 'Rose Rayhaan by Rotana',
    shortName: 'Rose Rayhaan',
    stars: 4,
    starsLabel: '4★ Небоскрёб у метро',
    rating: '9.0 / 10',
    district: 'Sheikh Zayed Road / DIFC',
    category: 'walk',
    categoryLabel: '1 ост. метро до башни',
    distanceMeters: 1700,
    distanceText: '1,7 км · 1 остановка метро',
    distanceShort: '1,7 км',
    modeShort: '3 мин метро',
    price: 140433,
    priceNote: 'завтраки BB (HB 153 631 ₽), Sunmar',
    priceBB: 140433,
    priceBBOp: 'Sunmar',
    priceHB: 153631,
    priceHBOp: 'Sunmar',
    meal: 'Завтраки BB 140 433 ₽ · Полупансион HB 153 631 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: '12 мин на такси до Jumeirah / La Mer',
    pool: 'Открытый бассейн на террасе, сауна, парная, фитнес',
    airport: '12 мин от аэропорта DXB',
    roomHighlight: '72 этажа (333 м), панорамные окна с видом на башню',
    badge: 'Лучшая цена BB · 140к',
    image: 'images/rose-rayhaan.jpg',
    sletatUrl: 'https://sletat.ru/uae/bur_dubai/rose_rayhaan_by_rotana/',
    levelTravelUrl: 'https://level.travel/hotels/155227-Rose_Rayhaan_Rotana',
    pitch:
      'Знаменитый 72-этажный небоскрёб сети Rotana на главной магистрали города. Станция метро Financial Centre буквально за углом — одна остановка до Бурдж-Халифы и прямая ветка до Dubai Marina.',
    dadNote:
      'Самый выгодный тур с завтраками (140 433 ₽), а с полупансионом (завтрак + ужин, HB) стоит всего 153 631 ₽ (Sunmar) — метро в 2 минутах экономит время и такси.',
    pros: [
      'Лучшая цена с питанием: 140 433 ₽ (завтраки BB) или 153 631 ₽ (завтрак + ужин HB, Sunmar)',
      '1 остановка на метро (3 минуты) или 5 минут на такси до Бурдж-Халифы и Dubai Mall',
      'Жизнь в настоящем небоскрёбе высотой 333 метра с панорамными видами',
      'Рейтинг 9.0/10, сильные завтраки сети Rotana и 12 минут до аэропорта DXB'
    ],
    nuances: [
      'Отель безалкогольный (рестораны и бары делового квартала DIFC в 5 минутах ходьбы)',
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
    priceHBOp: null,
    meal: 'Завтраки (BB) — 156 402 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж и доступ к пляжу партнёрского отеля',
    pool: 'Видовой бассейн на террасе с видом на канал и небоскрёбы',
    airport: '16 мин от аэропорта DXB',
    roomHighlight: 'Современные номера 35–42 м², вид на канал или башню',
    badge: '5★ у канала · 156к',
    image: 'images/canal-central.jpg',
    sletatUrl: 'https://sletat.ru/uae/business_bay/canal_central_hotel-business_bay/',
    levelTravelUrl: 'https://level.travel/hotels/9077499-Canal_Central_Business_Bay',
    pitch:
      'Полноценная пятизвёздочная гостиница с рейтингом 9.4/10 на набережной канала и эффектной террасой с бассейном. Внутри есть спортбар, стейк-ресторан и кальянная терраса.',
    dadNote:
      'Отличный баланс: настоящие 5 звёзд с завтраками и перелётом из Москвы за 156 402 ₽ (Sunmar), спортбар с алкоголем и красивая набережная для вечерних прогулок.',
    pros: [
      'Полноценные 5★ с завтраками BB и перелётом на двоих — 156 402 ₽ (Sunmar)',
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
    id: 'grand-mercure-business-bay',
    name: 'Grand Mercure Business Bay',
    shortName: 'Grand Mercure Canal',
    stars: 4,
    starsLabel: '4★ Accor у канала',
    rating: '9.2 / 10',
    district: 'Business Bay',
    category: 'canal',
    categoryLabel: 'У канала · 4★',
    distanceMeters: 2100,
    distanceText: '2,1 км · 7 мин на такси',
    distanceShort: '2,1 км',
    modeShort: '7 мин такси',
    price: 142560,
    priceNote: 'завтраки BB (HB 171 533 ₽), FUN&SUN',
    priceBB: 142560,
    priceBBOp: 'FUN&SUN',
    priceHB: 171533,
    priceHBOp: 'SPACE TRAVEL',
    meal: 'Завтраки BB 142 560 ₽ · Полупансион HB 171 533 ₽',
    flight: 'С перелётом из Москвы, 01–07.03.2027',
    beach: 'Бесплатный шаттл на пляж и к Dubai Mall',
    pool: 'Открытый подогреваемый бассейн, спа, спорт-лаунж',
    airport: '17 мин от аэропорта DXB',
    roomHighlight: 'Свежие номера 34 м² с видом на воду канала',
    badge: 'BB 143к · HB 172к',
    image: 'images/grand-mercure.jpg',
    sletatUrl: 'https://sletat.ru/uae/business_bay/grand_mercure_business_bay/',
    levelTravelUrl: 'https://level.travel/hotels/9077402-Grand_Mercure_Business_Bay_Ex_Gulf_Court_Hotel_Business_Bay',
    pitch:
      'Сбалансированный отель под управлением Accor прямо на берегу канала Business Bay. Очень приятный чек при высоком рейтинге 9.2/10, бассейне, спа, барах и бесплатном шаттле до Dubai Mall.',
    dadNote:
      'Выгодно в обоих форматах: завтраки BB с перелётом стоят 142 560 ₽ (FUN&SUN), а полупансион (завтрак + ужин HB) — 171 533 ₽ (SPACE TRAVEL).',
    pros: [
      'С перелётом и завтраками BB — 142 560 ₽ (FUN&SUN), с полупансионом HB — 171 533 ₽',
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

const STORAGE_KEY = 'dubai-dad-picks-v2';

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
      `Пап, давай возьмём этот отель в Дубае на 1–7 марта 2027 (6 ночей, с перелётом из Москвы и питанием):`,
      `${h.name} (${h.starsLabel}, рейтинг ${h.rating})`,
      `Район: ${h.district} — ${h.distanceText} до Бурдж-Халифы`,
      `Тур на двоих с перелётом: ${h.meal}`,
      `Ссылка на туры: ${h.sletatUrl}`
    ].join('\n');
  }

  const lines = ['Пап, вот отели в Дубае на 1–7 марта 2027 (6 ночей, с перелётом из Москвы и питанием), которые мы выбрали:'];
  picked.forEach((h, i) => {
    const starMark = h.id === state.favoriteId ? ' ★ главный вариант' : '';
    lines.push(`${i + 1}. ${h.name} — ${h.distanceText} до Бурдж-Халифы, ${h.meal}${starMark}`);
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
      const mealTag = h.priceHB ? 'BB/HB' : 'BB';
      return `
        <button type="button" class="ruler-stop ${picked ? 'is-picked' : ''}" data-jump="${h.id}" role="listitem">
          <span class="ruler-dist">${h.distanceShort}</span>
          <span class="ruler-name">${h.shortName}</span>
          <span class="ruler-mode">${h.modeShort} · ${Math.round(h.price / 1000)}к (${mealTag})</span>
        </button>
      `;
    })
    .join('');
}

function getVisibleHotels() {
  let list = HOTELS.filter((h) => {
    if (state.filter === 'all') return true;
    if (state.filter === 'hb') return Boolean(h.priceHB);
    return h.category === state.filter;
  });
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
                <strong>Питание и перелёт (2 взр.)</strong>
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
        <th>С завтраками (BB)</th>
        ${picked.map((h) => `<td><strong>${formatRub(h.priceBB)}</strong><br><small>${h.priceBBOp}</small></td>`).join('')}
      </tr>
      <tr>
        <th>Завтрак + ужин (HB)</th>
        ${picked.map((h) => `<td>${h.priceHB ? `<strong>${formatRub(h.priceHB)}</strong><br><small>${h.priceHBOp}</small>` : 'только BB в этом бюджете'}</td>`).join('')}
      </tr>
      <tr>
        <th>До Бурдж-Халифы</th>
        ${picked.map((h) => `<td>${h.distanceText}</td>`).join('')}
      </tr>
      <tr>
        <th>Звёзды и рейтинг</th>
        ${picked.map((h) => `<td>${h.starsLabel} · ★ ${h.rating}</td>`).join('')}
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
  const hasSeparateLT = h.levelTravelUrl && h.levelTravelUrl !== h.sletatUrl;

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
          <span>${formatRub(h.priceBB)} (${h.priceBBOp})</span>
        </div>
        <div class="spec-item">
          <strong>Завтрак + ужин (HB)</strong>
          <span>${h.priceHB ? `${formatRub(h.priceHB)} (${h.priceHBOp})` : 'в этом бюджете — завтраки BB'}</span>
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
        ${hasSeparateLT ? `<a href="${h.levelTravelUrl}" class="btn btn-subtle" target="_blank" rel="noopener noreferrer">Level.Travel</a>` : ''}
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
