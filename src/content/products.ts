import type {Locale} from '@/i18n/routing';

export type CategoryKey = 'laundry' | 'home' | 'personal';

export type Product = {
  slug: string;
  category: CategoryKey;
  name: Record<Locale, string>;
  oem: boolean;
  images: string[];
  packSpec: Record<Locale, string>;
  shelfLife: Record<Locale, string>;
  moq: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
};

// Catalog derived from verified factory product materials.
// Prices are intentionally omitted — quoted per order (see ADR-007).
export const products: Product[] = [
  // Laundry care
  {
    slug: 'perfume-detergent',
    category: 'laundry',
    oem: true,
    name: {
      ru: 'Парфюмерный стиральный гель',
      en: 'Perfume detergent',
      kk: 'Хош иісті кір жуғыш гель'
    },
    images: [
      '/images/products/perfume-detergent/01.jpg',
      '/images/products/perfume-detergent/02.jpg',
      '/images/products/perfume-detergent/03.jpg',
      '/images/products/perfume-detergent/04.jpg'
    ],
    packSpec: {
      ru: '2 кг × 4 канистры + 500 г × 6 пакетов (набор)',
      en: '2 kg × 4 jugs + 500 g × 6 pouches (bundle)',
      kk: '2 кг × 4 канистр + 500 г × 6 пакет (жинақ)'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Травяной парфюмированный гель для стирки на основе натурального кокосового масла и растительных экстрактов. Энзимы глубоко удаляют пятна, сохраняя цвет ткани и стойкий аромат.',
      en: 'Herbal perfumed laundry detergent formulated with natural coconut oil and plant extracts. Enzyme stain removal with low foam, easy rinsing, and long-lasting fragrance.',
      kk: 'Табиғи кокос майы мен өсімдік сығындылары негізіндегі шөпті парфюмерлік кір жуғыш гель. Энзимдер дақтарды терең кетіріп, мата түсін және тұрақты хош иісті сақтайды.'
    },
    highlights: {
      ru: [
        'Натуральное кокосовое масло и травяные экстракты',
        'Энзимное удаление сложных пятен и защита цвета',
        'Низкое пенообразование, лёгкое полоскание без остатка',
        'Нейтральная мягкая формула без агрессивных добавок'
      ],
      en: [
        'Natural coconut oil & herbal essence formula',
        'Enzyme deep cleaning with color protection',
        'Low-foam, easy-rinse formula with zero residue',
        'Neutral pH, gentle on skin and fabric fibers'
      ],
      kk: [
        'Табиғи кокос майы мен шөп сығындылары',
        'Энзимді терең тазалау және түсті қорғау',
        'Төмен көбікті, қалдықсыз оңай шайылады',
        'Теріге және матаға жұмсақ бейтарап формула'
      ]
    }
  },
  {
    slug: 'concentrated-soap-gel',
    category: 'laundry',
    oem: true,
    name: {
      ru: 'Концентрированный гель-мыло',
      en: 'Concentrated soap gel',
      kk: 'Концентрлі сабын гелі'
    },
    images: [
      '/images/products/concentrated-soap-gel/01.jpg',
      '/images/products/concentrated-soap-gel/02.jpg',
      '/images/products/concentrated-soap-gel/03.jpg',
      '/images/products/concentrated-soap-gel/04.jpg'
    ],
    packSpec: {
      ru: '800 г × 15 флаконов / коробка',
      en: '800 g × 15 bottles / carton',
      kk: '800 г × 15 құты / қорап'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Концентрированный жидкий гель-мыло на растительной основе из экстракта кокосового масла. Прозрачная текучая текстура без загустителей, легко выполаскивается и бережно относится к тканям и коже рук.',
      en: 'Concentrated plant-based laundry soap gel extracted from natural coconut oil. Free of thickeners, phosphates, and optical brighteners — low foam, fast-rinsing, and safe for the whole family.',
      kk: 'Табиғи кокос майынан алынған өсімдік негізіндегі концентрлі кір жуғыш сабын гелі. Қоюлатқышсыз, фосфатсыз және ағартқышсыз — аз көбікті, оңай шайылады.'
    },
    highlights: {
      ru: [
        'Без фосфатов, флуоресцентных отбеливателей и загустителей',
        'Натуральный экстракт кокосового масла, мягкое действие на кожу',
        'Низкое пенообразование — экономия воды и электроэнергии',
        'Подходит для ручной и машинной стирки'
      ],
      en: [
        'Zero phosphates, optical brighteners, or artificial thickeners',
        'Natural coconut oil essence, gentle on hands and fabrics',
        'Low-foam formula saves water and rinsing time',
        'Suitable for both hand wash and machine wash'
      ],
      kk: [
        'Фосфатсыз, флуоресцентті ағартқышсыз және қоюлатқышсыз',
        'Табиғи кокос майы сығындысы, қол терісіне жұмсақ',
        'Төмен көбік — су мен электр энергиясын үнемдейді',
        'Қолмен және машинамен жууға жарамды'
      ]
    }
  },

  // Household cleaning
  {
    slug: 'multi-purpose-cleaner',
    category: 'home',
    oem: true,
    name: {
      ru: 'Универсальное чистящее средство',
      en: 'Multi-purpose cleaner',
      kk: 'Әмбебап тазалағыш'
    },
    images: [
      '/images/products/multi-purpose-cleaner/01.jpg',
      '/images/products/multi-purpose-cleaner/02.jpg',
      '/images/products/multi-purpose-cleaner/03.jpg',
      '/images/products/multi-purpose-cleaner/04.jpg'
    ],
    packSpec: {
      ru: '500 мл × 4 флакона / коробка (доступна кастомизация)',
      en: '500 ml × 4 bottles / box (customizable)',
      kk: '500 мл × 4 құты / қорап (тапсырыс бойынша)'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Универсальное чистящее средство для кухни, вытяжек, столешниц, плитки и бытовых поверхностей. Быстро расщепляет жир и повседневные загрязнения; доступно в различных вариантах упаковки и брендирования (OEM/ODM).',
      en: 'Multi-purpose household cleaner for kitchen surfaces, range hoods, countertops, and tiles. Rapidly cuts through grease and daily grime; available in multiple bottle/trigger formats for private label.',
      kk: 'Ас үй, сорғыш, үстел үсті және плитка беттеріне арналған әмбебап тазалағыш. Май мен кірді тез кетіреді; private label үшін әртүрлі қаптамада қолжетімді.'
    },
    highlights: {
      ru: [
        'Быстрое удаление жира и стойких кухонных загрязнений',
        'Подходит для различных твёрдых поверхностей дома',
        'Удобный формат спрея (триггер + запасные флаконы)',
        'Готовые решения под private label и разные дизайны этикетки'
      ],
      en: [
        'Fast degreasing for kitchen hoods, stoves, and tiles',
        'Safe across multiple hard household surfaces',
        'Trigger spray + refill bottle set options',
        'Multiple bottle & label templates ready for OEM/ODM'
      ],
      kk: [
        'Ас үй майы мен күрделі кірді жылдам кетіреді',
        'Үйдің әртүрлі қатты беттеріне жарамды',
        'Ыңғайлы бүріккіш + қосалқы құты жинағы',
        'OEM/ODM үшін дайын қаптама мен затбелгі нұсқалары'
      ]
    }
  },

  // Personal care
  {
    slug: 'hand-wash',
    category: 'personal',
    oem: true,
    name: {
      ru: 'Жидкое мыло для рук',
      en: 'Hand wash',
      kk: 'Қол сұйық сабыны'
    },
    images: [
      '/images/products/hand-wash/01.jpg',
      '/images/products/hand-wash/02.jpg',
      '/images/products/hand-wash/03.jpg',
      '/images/products/hand-wash/04.jpg'
    ],
    packSpec: {
      ru: '500 мл × 4 флакона (2 с дозатором + 2 сменных)',
      en: '500 ml × 4 bottles (2 pump + 2 refills)',
      kk: '500 мл × 4 құты (2 дозаторлы + 2 ауыстырмалы)'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Мягкое антибактериальное жидкое мыло для рук с увлажняющими компонентами. Эффективно удаляет жир и загрязнения, легко смывается и не пересушивает кожу при частом использовании.',
      en: 'Mild antibacterial liquid hand wash with moisturizing agents. Effectively removes grease and dirt, rinses clean without residue, and keeps hands soft even with frequent washing.',
      kk: 'Ылғалдандырғыш компоненттері бар жұмсақ бактерияға қарсы сұйық қол сабыны. Май мен кірді тиімді кетіреді, оңай шайылады және жиі жуғанда теріні құрғатпайды.'
    },
    highlights: {
      ru: [
        'Антибактериальное очищение + уход и увлажнение кожи',
        'Быстро смывается без ощущения липкости',
        'Подходит для дома, офисов, школ и HoReCa',
        'Комплектация: 2 флакона с помпой + 2 сменных блока'
      ],
      en: [
        'Antibacterial cleansing paired with skin-friendly moisturizers',
        'Rinses cleanly without sticky residue',
        'Ideal for home, office, school, and hospitality supply',
        'Value pack: 2 pump bottles + 2 refill bottles'
      ],
      kk: [
        'Бактерияға қарсы тазарту + теріні ылғалдандыру',
        'Жабысқақ сезімсіз тез шайылады',
        'Үй, кеңсе, мектеп және HoReCa үшін қолайлы',
        'Жинақ: 2 дозаторлы құты + 2 ауыстырмалы құты'
      ]
    }
  }
];

export const categoryOrder: CategoryKey[] = ['laundry', 'home', 'personal'];

export function productsByCategory(category: CategoryKey): Product[] {
  return products.filter((p) => p.category === category);
}

/** Resolve a localized product name for a runtime locale string. */
export function localizedName(product: Product, locale: string): string {
  return product.name[locale as Locale] ?? product.name.en;
}
