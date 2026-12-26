export const MENU_TABS = ['Hot', 'Iced', 'Bakes'];

export const MENU_ITEMS = {
  Hot: [
    {
      id: 'ravo-latte',
      name: 'The Ravo Latte',
      price: 3.9,
      description:
        'Velvety double shot over silky steamed oat milk, finished with a whisper of raw cane sugar.',
      tags: ['Espresso', 'Oat Friendly'],
      variant: 'dark',
      artwork: 'latte',
      badge: 'house fave',
    },
    {
      id: 'flat-white',
      name: 'Flat White',
      price: 3.6,
      description:
        'Two punchy ristretto shots under micro-foam. Bold, nutty, zero nonsense.',
      tags: ['Double Shot', 'Microfoam'],
      variant: 'amber',
      artwork: 'flat-white',
    },
    {
      id: 'dark-mocha',
      name: 'Dark Mocha',
      price: 4.2,
      description:
        '70% single-origin Ecuadorian cacao melted into fresh espresso and steamed milk.',
      tags: ['Single Origin Cocoa', 'Velvety'],
      variant: 'sage',
      artwork: 'dark-mocha',
    },
  ],
  Iced: [
    {
      id: 'pistachio-cloud',
      name: 'Pistachio Cloud',
      price: 4.8,
      description:
        'Chilled double espresso crowned with whipped Sicilian pistachio cold foam over crystal ice.',
      tags: ['House Foam', 'Iced'],
      variant: 'dark',
      artwork: 'pistachio-cloud',
      badge: 'NEW DROP',
    },
    {
      id: 'cold-brew',
      name: 'Cold Brew',
      price: 4.0,
      description:
        'Steeped for 18 hours in cold filtered water for bright chocolate & stone-fruit clarity.',
      tags: ['18-Hour Steep', 'Crisp'],
      variant: 'amber',
      artwork: 'cold-brew',
    },
    {
      id: 'iced-oat-latte',
      name: 'Iced Oat Latte',
      price: 4.1,
      description:
        'Smooth Minas Gerais espresso poured over barista oat milk and cold-pressed ice.',
      tags: ['Oat Friendly', 'Silky'],
      variant: 'sage',
      artwork: 'iced-latte',
    },
  ],
  Bakes: [
    {
      id: 'pastel-de-nata',
      name: 'Pastel de Nata',
      price: 3.2,
      description:
        'Blistered flaky pastry filled with warm cinnamon-kissed egg custard. Baked every hour.',
      tags: ['Warm at 8am', 'House Bake'],
      variant: 'dark',
      artwork: 'pastel-de-nata',
      badge: 'BAKED DAILY',
    },
    {
      id: 'pao-de-queijo',
      name: 'Pão de Queijo',
      price: 3.4,
      description:
        'Crisp golden outside, chewy aged Minas cheese inside. Naturally gluten-free.',
      tags: ['Gluten Free', 'Savoury'],
      variant: 'amber',
      artwork: 'pao-de-queijo',
    },
    {
      id: 'cardamom-knot',
      name: 'Cardamom Knot',
      price: 3.6,
      description:
        'Twisted brioche dough glazed with freshly cracked green cardamom & pearl sugar.',
      tags: ['Nordic Style', 'Spiced'],
      variant: 'sage',
      artwork: 'cardamom-knot',
    },
  ],
};

export const COMPARISON_ROWS = [
  {
    ravo: 'Roasted this week',
    usual: 'Roasted... sometime?',
  },
  {
    ravo: 'Every bag carries a sello de origen',
    usual: 'Beans from who-knows-where',
  },
  {
    ravo: 'Oat, soy or almond at no extra charge',
    usual: 'Oat milk costs extra',
  },
  {
    ravo: 'Pastel de nata still warm at 8am',
    usual: 'Muffin in a plastic sleeve',
  },
  {
    ravo: 'We remember your order',
    usual: 'Your name, spelled creatively',
  },
];

export const MOOD_OPTIONS = [
  {
    id: 'half-asleep',
    label: 'Half asleep',
    icon: 'coffee',
    drink: 'Cold Brew',
    price: 4.0,
    badge: 'YOUR MATCH',
    description: "Steeped for 18 hours, so you don't have to try today.",
    tags: ['Black cherry', 'Cocoa'],
    artwork: 'cold-brew',
  },
  {
    id: 'main-character',
    label: 'Main character',
    icon: 'sparkles',
    drink: 'Pistachio Cloud',
    price: 4.8,
    badge: 'ICONIC POUR',
    description:
      'Whipped green pistachio foam over double espresso. Guaranteed a second glance.',
    tags: ['Velvet foam', 'Iced'],
    artwork: 'pistachio-cloud',
  },
  {
    id: 'deep-focus',
    label: 'Deep focus',
    icon: 'zap',
    drink: 'Flat White',
    price: 3.6,
    badge: 'LOCKED IN',
    description:
      'Double ristretto clarity with tight microfoam. Built for getting things done.',
    tags: ['Double shot', 'Bold'],
    artwork: 'flat-white',
  },
  {
    id: 'need-a-hug',
    label: 'Need a hug',
    icon: 'heart',
    drink: 'Dark Mocha',
    price: 4.2,
    badge: 'PURE COMFORT',
    description:
      'Rich 70% dark chocolate folded into espresso and warm oat milk.',
    tags: ['Real cacao', 'Cosy'],
    artwork: 'dark-mocha',
  },
  {
    id: 'feeling-fancy',
    label: 'Feeling fancy',
    icon: 'star',
    drink: 'The Ravo Latte',
    price: 3.9,
    badge: 'HOUSE FAV',
    description:
      'Silky single-origin espresso with rosetta latte art and warm brown sugar.',
    tags: ['Signature', 'Smooth'],
    artwork: 'latte',
  },
  {
    id: 'hangry',
    label: 'Hangry',
    icon: 'sun',
    drink: 'Pastel & Latte',
    price: 6.5,
    badge: 'SLOW MORNING',
    description:
      'A warm blistered pastel de nata paired with our velvety house latte.',
    tags: ['Window seat', 'Warm bake'],
    artwork: 'pastel-de-nata',
  },
];

export const BEAN_ORIGINS = [
  {
    id: 'brasil',
    country: 'Brasil',
    region: 'Minas Gerais',
    intensity: 5,
    tastingNotes: 'Chocolate, hazelnut, brown sugar',
    roast: 'Medium-dark',
    bestFor: 'Espresso & moka pot',
    price: 14.5,
    bagColor: '#1B3B2B',
  },
  {
    id: 'colombia',
    country: 'Colombia',
    region: 'Huila',
    intensity: 3,
    tastingNotes: 'Caramel, red plum, sweet panela',
    roast: 'Medium',
    bestFor: 'Filter & pour over',
    price: 15.5,
    bagColor: '#2B5440',
  },
  {
    id: 'ethiopia',
    country: 'Ethiopia',
    region: 'Yirgacheffe',
    intensity: 2,
    tastingNotes: 'Jasmine, bergamot, white peach',
    roast: 'Light-medium',
    bestFor: 'Aeropress & V60',
    price: 16.5,
    bagColor: '#3B664F',
  },
];

export const GRIND_OPTIONS = ['Whole bean', 'Espresso', 'Filter', 'Aeropress'];

export const POLAROIDS = [
  {
    id: 'p1',
    caption: 'latte art, every cup',
    rotate: '-3deg',
    image: '/images/polaroid-1.jpg',
    type: 'photo',
  },
  {
    id: 'p2',
    caption: "the window seat. it's taken.",
    rotate: '2deg',
    image: '/images/polaroid-2.jpg',
    type: 'photo',
  },
  {
    id: 'p3',
    caption: 'good dogs get pup cups',
    rotate: '-2deg',
    image: '/images/polaroid-3.jpg',
    type: 'photo',
  },
  {
    id: 'p4',
    caption: 'out of the oven at 8am',
    rotate: '-2.5deg',
    image: '/images/polaroid-4.jpg',
    type: 'photo',
  },
  {
    id: 'p5',
    caption: 'good mornings start together',
    rotate: '3deg',
    image: '/images/polaroid-5.jpg',
    type: 'photo',
  },
];

export const WEEKLY_EVENTS = [
  {
    id: 'mon',
    day: 'Mon',
    title: 'Slow Mondays',
    detail: 'Laptops off until 10. Conversation on.',
    time: '07:00 – 10:00',
    spots: 'Walk-in',
  },
  {
    id: 'thu',
    day: 'Thu',
    title: 'Latte Art Throwdown',
    detail: 'Pour, vote and win your coffee for the week.',
    time: '18:30 – 20:30',
    spots: '6 spots left',
  },
  {
    id: 'sat',
    day: 'Sat',
    title: 'Cupping Club',
    detail: 'Taste three origins side by side with our roaster.',
    time: '10:00 – 11:15',
    spots: '4 spots left',
  },
];
