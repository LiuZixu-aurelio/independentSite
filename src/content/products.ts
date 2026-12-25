import type {Locale} from '@/i18n/routing';

export type CategoryKey = 'laundry' | 'home' | 'personal';

export type Product = {
  slug: string;
  category: CategoryKey;
  name: Record<Locale, string>;
  oem: boolean;
  images: {
    ru: string[];
    en: string[];
  };
  packSpec: Record<Locale, string>;
  shelfLife: Record<Locale, string>;
  moq: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
};

// Catalog derived from ALVA Tianjin own factory & verified direct-network lines.
// Prices are intentionally omitted — quoted per order (EXW / FOB, see ADR-007).
export const products: Product[] = [
  // Laundry care
  {
    slug: 'perfume-detergent',
    category: 'laundry',
    oem: true,
    name: {
      ru: 'Парфюмерный стиральный гель',
      en: 'Herbal Perfume Laundry Detergent',
      kk: 'Хош иісті кір жуғыш гель'
    },
    images: {
      ru: [
        '/images/products/perfume-detergent/ru/01.webp',
        '/images/products/perfume-detergent/ru/02.webp',
        '/images/products/perfume-detergent/ru/03.webp'
      ],
      en: [
        '/images/products/perfume-detergent/en/01.webp',
        '/images/products/perfume-detergent/en/02.webp',
        '/images/products/perfume-detergent/en/03.webp'
      ]
    },
    packSpec: {
      ru: '2 кг × 4 канистры + 500 г × 6 пакетов (набор)',
      en: '2 kg × 4 jugs + 500 g × 6 pouches (bundle)',
      kk: '2 кг × 4 канистр + 500 г × 6 пакет (жинақ)'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Травяной парфюмированный гель для стирки на основе натурального кокосового масла и растительных экстрактов. Энзимы глубоко удаляют пятна, сохраняя цвет ткани и стойкий аромат до 72 часов.',
      en: 'Herbal perfumed laundry detergent formulated with natural coconut oil and plant extracts. Enzyme stain removal with low foam, easy rinsing, and long-lasting fragrance up to 72 hours.',
      kk: 'Табиғи кокос майы мен өсімдік сығындылары негізіндегі шөпті парфюмерлік кір жуғыш гель. Энзимдер дақтарды терең кетіріп, мата түсін және 72 сағатқа дейін тұрақты хош иісті сақтайды.'
    },
    highlights: {
      ru: [
        'Натуральное кокосовое масло и травяные экстракты',
        'Энзимное удаление сложных пятен и защита цвета',
        'Низкое пенообразование, лёгкое полоскание без остатка',
        'Нейтральная мягкая формула, стойкий аромат до 72 часов'
      ],
      en: [
        'Natural coconut oil & herbal essence formula',
        'Enzyme deep cleaning with color protection',
        'Low-foam, easy-rinse formula with zero residue',
        'Neutral pH, long-lasting fragrance up to 72 hours'
      ],
      kk: [
        'Табиғи кокос майы мен шөп сығындылары',
        'Энзимді терең тазалау және түсті қорғау',
        'Төмен көбікті, қалдықсыз оңай шайылады',
        'Бейтарап формула, 72 сағатқа дейін тұрақты хош иіс'
      ]
    }
  },
  {
    slug: 'concentrated-soap-gel',
    category: 'laundry',
    oem: true,
    name: {
      ru: 'Концентрированный гель-мыло',
      en: 'Concentrated Plant Soap Gel',
      kk: 'Концентрлі сабын гелі'
    },
    images: {
      ru: [
        '/images/products/concentrated-soap-gel/ru/01.webp',
        '/images/products/concentrated-soap-gel/ru/02.webp',
        '/images/products/concentrated-soap-gel/ru/03.webp'
      ],
      en: [
        '/images/products/concentrated-soap-gel/en/01.webp',
        '/images/products/concentrated-soap-gel/en/02.webp',
        '/images/products/concentrated-soap-gel/en/03.webp'
      ]
    },
    packSpec: {
      ru: '800 г × 15 флаконов / коробка',
      en: '800 g × 15 bottles / carton',
      kk: '800 г × 15 құты / қорап'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Концентрированный жидкий гель-мыло на растительной основе из экстракта кокосового масла. Прозрачная текучая текстура без загустителей, безопасна для детского и нижнего белья.',
      en: 'Concentrated plant-based laundry soap gel extracted from natural coconut oil. Free of thickeners, phosphates, and optical brighteners — low foam, fast-rinsing, and safe for delicate & baby clothes.',
      kk: 'Табиғи кокос майынан алынған өсімдік негізіндегі концентрлі кір жуғыш сабын гелі. Қоюлатқышсыз, фосфатсыз және ағартқышсыз — балалар мен нәзік киімдерге қауіпсіз.'
    },
    highlights: {
      ru: [
        'Без фосфатов, флуоресцентных отбеливателей и загустителей',
        'Натуральный экстракт кокосового масла, мягкое действие на кожу',
        'Низкое пенообразование — экономия воды и электроэнергии',
        'Подходит для ручной, машинной и детской стирки'
      ],
      en: [
        'Zero phosphates, optical brighteners, or artificial thickeners',
        'Natural coconut oil essence, gentle on hands and fabrics',
        'Low-foam formula saves water and rinsing time',
        'Safe for hand wash, machine wash, and baby garments'
      ],
      kk: [
        'Фосфатсыз, флуоресцентті ағартқышсыз және қоюлатқышсыз',
        'Табиғи кокос майы сығындысы, қол терісіне жұмсақ',
        'Төмен көбік — су мен электр энергиясын үнемдейді',
        'Қолмен, машинамен және балалар киімін жууға жарамды'
      ]
    }
  },

  // Household cleaning
  {
    slug: 'multi-purpose-cleaner',
    category: 'home',
    oem: true,
    name: {
      ru: 'Универсальный кухонный очиститель',
      en: 'Multi-Purpose Kitchen Degreaser',
      kk: 'Әмбебап ас үй тазалағыш'
    },
    images: {
      ru: [
        '/images/products/multi-purpose-cleaner/ru/01.webp',
        '/images/products/multi-purpose-cleaner/ru/02.webp',
        '/images/products/multi-purpose-cleaner/ru/03.webp'
      ],
      en: [
        '/images/products/multi-purpose-cleaner/en/01.webp',
        '/images/products/multi-purpose-cleaner/en/02.webp',
        '/images/products/multi-purpose-cleaner/en/03.webp'
      ]
    },
    packSpec: {
      ru: '500 мл × 4 флакона / коробка (триггер + сменные)',
      en: '500 ml × 4 bottles / box (trigger + refills)',
      kk: '500 мл × 4 құты / қорап (бүріккіш + қосалқы)'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Универсальное чистящее средство для кухни, вытяжек, плит, столешниц и плитки. Быстро расщепляет стойкий жир и нагар; доступно в различных форматах упаковки под OEM/ODM.',
      en: 'Multi-purpose household degreaser for range hoods, stoves, countertops, and tiles. Rapidly cuts through heavy kitchen grease; ready for private-label packaging and custom scents.',
      kk: 'Ас үй, сорғыш, пеш, үстел үсті және плитка беттеріне арналған әмбебап тазалағыш. Қатты май мен кірді тез кетіреді; OEM/ODM қаптамасымен қолжетімді.'
    },
    highlights: {
      ru: [
        'Быстрое расщепление тяжёлого кухонного жира',
        'Подходит для вытяжек, плит, плитки и столешниц',
        'Удобный набор: распылитель + сменные флаконы',
        'Готовые решения под private label и разные дизайны этикетки'
      ],
      en: [
        'Fast degreasing for kitchen hoods, stoves, and tiles',
        'Safe across multiple hard household surfaces',
        'Trigger spray + refill bottle set options',
        'Turnkey bottle & label customization for private label'
      ],
      kk: [
        'Ас үйдің қатты майын жылдам ыдыратады',
        'Сорғыш, пеш, плитка және үстел беттеріне жарамды',
        'Ыңғайлы бүріккіш + қосалқы құты жинағы',
        'Private label үшін дайын қаптама мен затбелгі нұсқалары'
      ]
    }
  },
  {
    slug: 'household-spray-cleaner',
    category: 'home',
    oem: true,
    name: {
      ru: 'Спрей-очиститель для всех комнат',
      en: 'All-Room Household Spray Cleaner',
      kk: 'Бүкіл үйге арналған спрей-тазалағыш'
    },
    images: {
      ru: [
        '/images/products/household-spray-cleaner/ru/01.webp',
        '/images/products/household-spray-cleaner/ru/02.webp',
        '/images/products/household-spray-cleaner/ru/03.webp'
      ],
      en: [
        '/images/products/household-spray-cleaner/en/01.webp',
        '/images/products/household-spray-cleaner/en/02.webp',
        '/images/products/household-spray-cleaner/en/03.webp'
      ]
    },
    packSpec: {
      ru: '500 мл × 4 флакона (2 триггера + 2 сменных)',
      en: '500 ml × 4 bottles (2 triggers + 2 refills)',
      kk: '500 мл × 4 құты (2 бүріккіш + 2 қосалқы)'
    },
    shelfLife: {ru: '36 мес.', en: '36 months', kk: '36 ай'},
    moq: {ru: 'По запросу (EXW / FOB)', en: 'On request (EXW / FOB)', kk: 'Сұраныс бойынша (EXW / FOB)'},
    description: {
      ru: 'Ежедневный универсальный спрей-очиститель для гостиной, кухни, ванной и бытовых поверхностей. Освежает, удаляет повседневные загрязнения без разводов и подходит для контрактного производства.',
      en: 'Everyday multi-surface spray cleaner for living areas, kitchens, bathrooms, and household fixtures. Leaves surfaces sparkling without streaks; available for wholesale and OEM branding.',
      kk: 'Қонақ бөлме, ас үй, жуынатын бөлме және тұрмыстық беттерге арналған күнделікті спрей-тазалағыш. Із қалдырмай тазалайды, көтерме сауда мен OEM үшін дайын.'
    },
    highlights: {
      ru: [
        'Универсальная формула для повседневной уборки всех комнат',
        'Чистота без разводов и резкого химического запаха',
        'Экономичный комплект с двумя распылителями',
        'Доступен полный цикл OEM / ODM под ваш бренд'
      ],
      en: [
        'All-room daily cleaning formula for multi-surface care',
        'Streak-free shine with a fresh, mild fragrance',
        'Value bundle with twin trigger sprayers + refills',
        'Full OEM / ODM customization for regional brands'
      ],
      kk: [
        'Барлық бөлмелерді күнделікті тазалауға арналған формула',
        'Із қалдырмайтын тазалық және жағымды иіс',
        'Екі бүріккіші бар үнемді жинақ',
        'Өз брендіңіз үшін толық OEM / ODM кастомизация'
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
      en: 'Antibacterial Moisturizing Hand Wash',
      kk: 'Қол сұйық сабыны'
    },
    images: {
      ru: [
        '/images/products/hand-wash/ru/01.webp',
        '/images/products/hand-wash/ru/02.webp',
        '/images/products/hand-wash/ru/03.webp'
      ],
      en: [
        '/images/products/hand-wash/en/01.webp',
        '/images/products/hand-wash/en/02.webp',
        '/images/products/hand-wash/en/03.webp'
      ]
    },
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

/** Resolve localized gallery images: English uses EN packshots; Russian & Kazakh use RU packshots. */
export function localizedImages(product: Product, locale: string): string[] {
  return locale === 'en' ? product.images.en : product.images.ru;
}
