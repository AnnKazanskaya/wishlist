// Список подарков. price: число в рублях, approx: цена примерная,
// priceText: свой текст вместо цены. tone: фон карточки (sky, pale, wine).
window.GIFTS = [
  { group: 'Планеры и бумага', items: [
    { id: 'patchwork', name: 'Еженедельник «Пэчворк»', note: 'A5, без дат, в твёрдой обложке', price: 1602, shop: 'Яндекс Маркет', url: 'https://market.yandex.ru/cc/BuyDum', tone: 'sky' },
    { id: 'star-planner', name: 'Красный планер со звездой', note: 'На год, без дат, в подарочной коробке', price: 2078, shop: 'Яндекс Маркет', url: 'https://market.yandex.ru/cc/BuyD3y', tone: 'pale' },
    { id: 'white-planner', name: 'Белый планер November', note: 'A5, на 12 месяцев, с планом финансов', price: 1830, shop: 'Яндекс Маркет', url: 'https://market.yandex.ru/cc/BuyBrr', tone: 'wine' },
    { id: 'punch', name: 'Фигурный дырокол «Марка»', note: 'Вырезает почтовые марки, 25 мм', price: 629, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/2145287479/detail.aspx?size=3813680205', tone: 'sky' }
  ]},
  { group: 'Игры и музыка', items: [
    { id: 'gta', name: 'Саундтрек GTA Vice City на кассетах', note: 'Бокс-сет', price: 6750, shop: 'Авито', url: 'https://www.avito.ru/ufa/audio_i_video/gta_vice_city_soundtrack_box_set_na_kassetah_7360235827', tone: 'sky' },
    { id: 'tundra', name: 'Настольная игра «Тундра»', price: 4086, shop: 'Ozon', url: 'https://ozon.ru/t/QGbUgpH', tone: 'wine' }
  ]},
  { group: 'Книги', items: [
    { id: 'seneca', name: '«Нравственные письма к Луцилию»', note: 'Сенека', price: 330, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/10514674/detail.aspx?size=33951698', tone: 'wine' },
    { id: 'tomorrow', name: '«Пока, до завтра»', note: 'Уильям Максвелл', price: 565, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/2145436653/detail.aspx?size=3813956477', tone: 'sky' },
    { id: 'snow-dog', name: '«Снег, собака, нога»', note: 'Клаудио Морандини', price: 235, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/69177681/detail.aspx?size=118997517', tone: 'pale' },
    { id: 'beasts', name: '«Как звери»', note: 'Издательство NoAge', price: 704, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/136595596/detail.aspx?size=233037082', tone: 'wine' }
  ]},
  { group: 'Чем писать', items: [
    { id: 'fountain-pen', name: 'Перьевая ручка с чернилами', note: 'В подарочной коробке', price: 1280, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/521509312/detail.aspx?size=720521359', tone: 'sky' },
    { id: 'cartridges', name: 'Картриджи для перьевой ручки', note: 'Secret Lavka, чёрные, 50 штук', price: 400, approx: true, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/54555941/detail.aspx', tone: 'pale', cover: true },
    { id: 'pencil-metal', name: 'Металлический карандаш 0,5', note: 'Механический, с грифелями и футляром', price: 700, approx: true, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/977731989/detail.aspx?size=1464548333', tone: 'wine' },
    { id: 'penac', name: 'Карандаш Penac Protti 0,5', note: 'Механический, японский', price: 530, approx: true, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/16789856/detail.aspx?size=47264148', tone: 'wine' }
  ]},
  { group: 'Для себя', items: [
    { id: 'socks', name: 'Высокие носки, 5 пар', note: 'KOSALI Socks', price: 620, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/597036696/detail.aspx?size=813904626', tone: 'wine', cover: true },
    { id: 'dryer', name: 'Фен с насадками 5 в 1', note: 'Розовый, обязательно с диффузором', price: 2067, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/2247431436/detail.aspx?size=4008706635', tone: 'pale', img: 'dryer-card', close: true },
    { id: 'oral-b', name: 'Электрическая щётка Oral-B', note: 'Vitality Pro, 2 насадки', price: 2990, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/1335435663/detail.aspx?size=1980783125', tone: 'sky' },
    { id: 'knife', name: 'Складной нож', note: 'Туристический, с гравировкой', price: 460, approx: true, shop: 'Wildberries', url: 'https://www.wildberries.ru/catalog/205995069/detail.aspx?size=330964980', tone: 'wine' }
  ]},
  { group: 'И ещё одна мелочь', items: [
    { id: 'charger', name: 'Додж Чарджер 1970', note: 'Можно без банта. Можно скинуться.', priceText: 'Дороже носков', shop: 'Дром', url: 'https://auto.drom.ru/dodge/charger/', tone: 'wine', wide: true, book: 'Беру Додж', taken: 'Додж забронирован. Жду ключи' }
  ]}
];
