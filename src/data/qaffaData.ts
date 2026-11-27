export type RouteId = 'home' | 'menu' | 'events' | 'visit';

export type MenuCategory =
  | 'Coffee'
  | 'Signature Latte'
  | 'Espresso'
  | 'Ice Blended'
  | 'Iced Coffee'
  | 'Hot Chocolate'
  | 'Chocolate Shake'
  | 'Fruit Chillers';

export type MilkOption = 'Oat' | 'Almond' | 'Soy' | 'Coconut';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  pricePkr: number;
  description: string;
  notes: string;
  image: string;
  defaultMilk?: MilkOption;
  availableMilks?: MilkOption[];
  isHouseFavorite?: boolean;
  isVegan?: boolean;
}

export interface QaffaEvent {
  id: string;
  title: string;
  series: 'Coffee Rave' | 'QAFFA Baithak';
  dateLabel: string;
  timeRange: string;
  lineup: string[];
  venueArea: string;
  ticketPricePkr: number;
  ticketUrl: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  date: string;
  tag: string;
}

export const QAFFA_BRAND = {
  name: 'QAFFA',
  tagline: 'Plant-Based Specialty Coffee & Culture',
  logoSrc: '/assets/aistudio/image_a0b475d3.png',
  address: '153/3 Broadway Road, D.H.A. Commercial Broadway, DHA Phase 8, Lahore, 54940',
  shortAddress: '153/3 Broadway Road, DHA Phase 8, Lahore',
  hours: 'Daily, 10:00 AM – 2:00 AM',
  phoneDisplay: '+92 318 4598652',
  phoneLocal: '0318-4598652',
  phoneHref: 'tel:+923184598652',
  whatsappNumber: '923184598652',
  whatsappUrl: 'https://wa.me/923184598652',
  instagramHandle: '@coffee_qaffa',
  instagramUrl: 'https://www.instagram.com/coffee_qaffa/',
  ticketwalaUrl: 'https://ticketwala.pk/event/qaffa-baithak-8569',
  googleRating: '4.8',
  googleReviewCount: '320+',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=153%2F3+Broadway+Road%2C+D.H.A.+Commercial+Broadway%2C+DHA+Phase+8%2C+Lahore%2C+54940',
};

export const QAFFA_IMAGES = {
  heroInterior: '/src/assets/images/qaffa_hero_interior_1795772463138.jpg',
  icedSpanishLatte: '/src/assets/images/qaffa_iced_spanish_latte_1795772463775.jpg',
  strawberryMatcha: '/src/assets/images/qaffa_strawberry_matcha_1795772464912.jpg',
  coffeeRave: '/src/assets/images/qaffa_coffee_rave_1795772466270.jpg',
  espressoBites: '/src/assets/images/qaffa_espresso_bites_1795772467001.jpg',
};

export const MILK_OPTIONS: MilkOption[] = ['Oat', 'Almond', 'Soy', 'Coconut'];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Coffee',
  'Signature Latte',
  'Espresso',
  'Ice Blended',
  'Iced Coffee',
  'Hot Chocolate',
  'Chocolate Shake',
  'Fruit Chillers',
];

const ALL_PLANT_MILKS: MilkOption[] = ['Oat', 'Almond', 'Soy', 'Coconut'];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Coffee
  {
    id: 'americano',
    name: 'Americano',
    category: 'Coffee',
    pricePkr: 850,
    description:
      'Freshly brewed espresso coffee with a rich and aromatic flavor.',
    notes: 'Pure espresso · Clean crema · Served hot',
    image: '/assets/menu/americano.jpg',
    isVegan: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    pricePkr: 850,
    description:
      'Italian style brewed espresso and frothed milk with a rich and comforting flavor.',
    notes: 'Velvety micro-foam · Classic Italian pull',
    image: '/assets/menu/cappuccino.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte',
    category: 'Coffee',
    pricePkr: 850,
    description:
      'Brewed espresso with silky steamed milk for a rich and comforting flavor.',
    notes: 'Balanced espresso · Silky steamed milk',
    image: '/assets/menu/cafe-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'Coffee',
    pricePkr: 850,
    description:
      'Australian style espresso and steamed milk with a silky texture and rich comforting flavor.',
    notes: 'Double shot · Glossy micro-foam',
    image: '/assets/menu/flat-white.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'cortado',
    name: 'Cortado',
    category: 'Coffee',
    pricePkr: 850,
    description:
      'Spanish style espresso and steamed milk with a rich and aromatic flavor.',
    notes: 'Equal parts espresso & warm milk · Aromatic',
    image: '/assets/menu/cortado.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },

  // 2. Signature Latte
  {
    id: 'butter-nut-latte',
    name: 'Butter Nut Latte',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Brewed espresso milk beverage featuring rich comforting buttery and aromatic flavor.',
    notes: 'Toasted nut warmth · Signature house pour',
    image: '/assets/menu/butter-nut-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'caramel-latte',
    name: 'Caramel Latte',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Brewed espresso beverage with milk and sweet caramel offering a rich comforting flavor.',
    notes: 'Golden caramel drizzle · Smooth espresso',
    image: '/assets/menu/caramel-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'hazelnut-latte',
    name: 'Hazelnut Latte',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Espresso style coffee with milk and hazelnut featuring a rich mildly sweet flavor.',
    notes: 'Roasted hazelnut · Mildly sweet finish',
    image: '/assets/menu/hazelnut-latte.jpg',
    defaultMilk: 'Almond',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'mocca-latte',
    name: 'Mocca Latte',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Brewed espresso beverage with milk and cocoa offering a rich comforting flavor.',
    notes: 'Rich cocoa · Velvety espresso body',
    image: '/assets/menu/mocca-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Brewed espresso and milk beverage with a rich and mildly sweet flavor.',
    notes: 'House favorite · Sweetened creamy finish',
    image: '/assets/menu/spanish-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'vanilla-latte',
    name: 'Vanilla Latte',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Italian style brewed espresso and milk with a comforting mildly sweet flavor.',
    notes: 'Madagascar vanilla · Smooth latte foam',
    image: '/assets/menu/vanilla-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'white-mocca',
    name: 'White Mocca',
    category: 'Signature Latte',
    pricePkr: 950,
    description:
      'Italian style brewed coffee with white chocolate offering a rich and comforting flavor.',
    notes: 'Velvety white chocolate · Bold espresso',
    image: '/assets/menu/white-mocca.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },

  // 3. Espresso
  {
    id: 'espresso-machiato',
    name: 'Espresso Machiato',
    category: 'Espresso',
    pricePkr: 595,
    description:
      'Italian style brewed coffee with foamed milk featuring a rich and comforting flavor.',
    notes: 'Concentrated shot · Marked with micro-foam',
    image: '/assets/menu/espresso-machiato.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'cho-espresso',
    name: 'Cho Espresso',
    category: 'Espresso',
    pricePkr: 595,
    description:
      'Freshly brewed coffee and chocolate beverage with a rich and comforting flavor.',
    notes: 'Bold dark cocoa · Fresh espresso pull',
    image: '/assets/menu/cho-espresso.jpg',
    isVegan: true,
  },

  // 4. Ice Blended
  {
    id: 'butternut-ice-blended',
    name: 'Butternut',
    category: 'Ice Blended',
    pricePkr: 950,
    description:
      'Chilled blended butternut beverage with a rich and comforting flavor.',
    notes: 'Chilled blend · Spiced buttery aroma',
    image: '/assets/menu/butternut-ice-blended.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'caramel-ice-blended',
    name: 'Caramel',
    category: 'Ice Blended',
    pricePkr: 950,
    description:
      'Chilled blended milk beverage featuring caramel with a rich and comforting flavor.',
    notes: 'Ice blended · Swirled caramel finish',
    image: '/assets/menu/caramel-ice-blended.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'hazelnut-ice-blended',
    name: 'Hazelnut',
    category: 'Ice Blended',
    pricePkr: 950,
    description:
      'Blended hazelnut drink with a refreshing and mildly sweet flavor.',
    notes: 'Chilled roasted hazelnut · Creamy texture',
    image: '/assets/menu/hazelnut-ice-blended.jpg',
    defaultMilk: 'Almond',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'mocca-chiller',
    name: 'Mocca Chiller',
    category: 'Ice Blended',
    pricePkr: 950,
    description:
      'Blended iced coffee drink with chocolate and a rich comforting flavor.',
    notes: 'Iced mocha blend · Whipped finish',
    image: '/assets/menu/mocca-chiller.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'vanilla-ice-blended',
    name: 'Vanilla',
    category: 'Ice Blended',
    pricePkr: 950,
    description:
      'Chilled blended beverage featuring vanilla with a rich and mildly sweet flavor.',
    notes: 'Creamy vanilla bean · Smooth ice blend',
    image: '/assets/menu/vanilla-ice-blended.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'white-mocca-ice-blended',
    name: 'White Mocca Ice Blended',
    category: 'Ice Blended',
    pricePkr: 950,
    description:
      'Blended coffee beverage featuring rich and mildly sweet flavor.',
    notes: 'White cocoa & espresso · Chilled blend',
    image: '/assets/menu/white-mocca-ice-blended.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },

  // 5. Iced Coffee
  {
    id: 'pistachio-latte',
    name: 'Pistachio Latte',
    category: 'Iced Coffee',
    pricePkr: 995,
    description:
      'Chilled brewed espresso and milk featuring a rich and mildly sweet flavor.',
    notes: 'Velvety pistachio crema · Layered over ice',
    image: '/assets/menu/pistachio-latte.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'spanish-latte-ice-coffee',
    name: 'Spanish Latte Ice Coffee',
    category: 'Iced Coffee',
    pricePkr: 995,
    description:
      'Spanish style chilled espresso and sweetened milk with a rich and refreshing flavor.',
    notes: 'Bestseller · Chilled espresso & sweet milk',
    image: '/assets/menu/spanish-latte-ice-coffee.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'spanish-mocha',
    name: 'Spanish Mocha',
    category: 'Iced Coffee',
    pricePkr: 995,
    description:
      'Chilled espresso beverage with milk and chocolate offering a rich and comforting flavor.',
    notes: 'Layered cocoa & espresso · Served over ice',
    image: '/assets/menu/spanish-mocha.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },

  // 6. Hot Chocolate
  {
    id: 'creamy-hot-chocolate',
    name: 'Creamy Chocolate',
    category: 'Hot Chocolate',
    pricePkr: 950,
    description:
      'Warm brewed cocoa beverage with a rich and comforting flavor.',
    notes: 'Silky cocoa · Served piping hot',
    image: '/assets/menu/creamy-hot-chocolate.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'vanilla-hot-chocolate',
    name: 'Vanilla Chocolate',
    category: 'Hot Chocolate',
    pricePkr: 950,
    description:
      'Warm whisked chocolate beverage with a comforting mildly sweet flavor.',
    notes: 'Whisked vanilla cocoa · Cozy finish',
    image: '/assets/menu/vanilla-hot-chocolate.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'white-hot-chocolate',
    name: 'White Hot Chocolate',
    category: 'Hot Chocolate',
    pricePkr: 950,
    description:
      'Steamed white chocolate drink with a rich and comforting flavor.',
    notes: 'Spiced white cocoa · Steamed to order',
    image: '/assets/menu/white-hot-chocolate.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },

  // 7. Chocolate Shake
  {
    id: 'creamy-chocolate-shake',
    name: 'Creamy Chocolate Shake',
    category: 'Chocolate Shake',
    pricePkr: 950,
    description:
      'Chilled blended cocoa beverage with a rich and comforting flavor.',
    notes: 'Thick cocoa shake · Chilled & indulgent',
    image: '/assets/menu/creamy-chocolate-shake.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'cookies-n-cream',
    name: 'Cookies N Cream',
    category: 'Chocolate Shake',
    pricePkr: 950,
    description:
      'Blended style milk beverage with cookies and cream featuring a rich comforting flavor.',
    notes: 'Crushed dark cookie · Creamy blend',
    image: '/assets/menu/cookies-n-cream.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'vanilla-shake',
    name: 'Vanilla Shake',
    category: 'Chocolate Shake',
    pricePkr: 950,
    description:
      'Chilled blended milk beverage offering a rich and comforting vanilla flavor.',
    notes: 'Classic vanilla · Chilled velvet texture',
    image: '/assets/menu/vanilla-shake.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },
  {
    id: 'white-chocolate-shake',
    name: 'White Chocolate',
    category: 'Chocolate Shake',
    pricePkr: 950,
    description:
      'Chilled blended white chocolate beverage with a rich and comforting flavor.',
    notes: 'Silky white chocolate · Served cold',
    image: '/assets/menu/white-chocolate-shake.jpg',
    defaultMilk: 'Oat',
    availableMilks: ALL_PLANT_MILKS,
    isVegan: true,
  },

  // 8. Fruit Chillers
  {
    id: 'mango-chiller',
    name: 'Mango Chiller',
    category: 'Fruit Chillers',
    pricePkr: 950,
    description:
      'Chilled blended mango beverage with a refreshing and mildly sweet flavor.',
    notes: 'Ripe mango · Dairy-free ice chiller',
    image: '/assets/menu/mango-chiller.jpg',
    isVegan: true,
  },
  {
    id: 'mix-berry-chiller',
    name: 'Mix Berry Chiller',
    category: 'Fruit Chillers',
    pricePkr: 950,
    description:
      'Blended ice beverage featuring mixed berries with a refreshing and mildly sweet flavor.',
    notes: 'Blackberry & raspberry · Crisp & tart',
    image: '/assets/menu/mix-berry-chiller.jpg',
    isHouseFavorite: true,
    isVegan: true,
  },
  {
    id: 'mint-lemonade',
    name: 'Mint Lemonade',
    category: 'Fruit Chillers',
    pricePkr: 950,
    description:
      'Chilled blended lemon and mint beverage with a refreshing and tangy flavor.',
    notes: 'Fresh garden mint · Zesty lemon slush',
    image: '/assets/menu/mint-lemonade.jpg',
    isVegan: true,
  },
];

export const UPCOMING_EVENTS: QaffaEvent[] = [
  {
    id: 'qaffa-baithak-8569',
    title: 'QAFFA Baithak: Late-Night Acoustic & Groove Edition',
    series: 'QAFFA Baithak',
    dateLabel: 'Saturday, Dec 12 · Doors 9:00 PM',
    timeRange: '9:00 PM – 2:00 AM',
    lineup: ['Zain & The Collective (Live)', 'DJ Bilal K (Afro-House Set)', 'Special Iced Coffee Bar'],
    venueArea: '153/3 Broadway Road Courtyard & Espresso Hall',
    ticketPricePkr: 2500,
    ticketUrl: QAFFA_BRAND.ticketwalaUrl,
    description:
      'Lahore’s signature alcohol-free midnight gathering returns. Live acoustic fusion meets deep organic house behind the travertine espresso bar, fueled by Pistachio Lattes, Spanish Latte Ice Coffee, and Fruit Chillers.',
    image: QAFFA_IMAGES.coffeeRave,
    featured: true,
  },
  {
    id: 'coffee-rave-vol-05',
    title: 'QAFFA Coffee Rave Vol. 05 — After Hours',
    series: 'Coffee Rave',
    dateLabel: 'Friday, Dec 19 · Doors 10:00 PM',
    timeRange: '10:00 PM – 2:00 AM',
    lineup: ['DJ Turhan', 'Nadia S (Melodic Deep House)', 'B2B Vinyl Closing'],
    venueArea: 'Main Espresso Floor, DHA Phase 8',
    ticketPricePkr: 2000,
    ticketUrl: QAFFA_BRAND.ticketwalaUrl,
    description:
      'High-BPM underground grooves, zero alcohol, pure specialty caffeine. Watch the espresso counter transform into a DJ booth with warm tungsten lighting and complimentary Spanish Latte on entry.',
    image: QAFFA_IMAGES.coffeeRave,
  },
  {
    id: 'vinyl-cold-brew-session',
    title: 'Sunday Vinyl & Espresso Listening Room',
    series: 'QAFFA Baithak',
    dateLabel: 'Sunday, Dec 21 · Doors 8:30 PM',
    timeRange: '8:30 PM – 1:00 AM',
    lineup: ['Lahore Crate Diggers', 'Signature Espresso & Hot Chocolate Bar'],
    venueArea: 'Indoor Olive Lounge, DHA Phase 8',
    ticketPricePkr: 1500,
    ticketUrl: QAFFA_BRAND.ticketwalaUrl,
    description:
      'An intimate analog listening session pairing rare South Asian jazz and soul pressings with curated Cortados, Flat Whites, and White Hot Chocolate.',
    image: QAFFA_IMAGES.heroInterior,
  },
];

export const INSTAGRAM_FEED: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/assets/menu/pistachio-latte.jpg',
    caption: 'Chilled Pistachio Latte on Commercial Broadway — layered velvety espresso over ice.',
    date: '2 days ago',
    tag: 'Iced Coffee',
  },
  {
    id: 'ig-2',
    image: QAFFA_IMAGES.coffeeRave,
    caption: 'Last Friday’s Coffee Rave hit capacity before 11 PM. Next QAFFA Baithak tickets live on Ticketwala.',
    date: '4 days ago',
    tag: 'Coffee Rave',
  },
  {
    id: 'ig-3',
    image: '/assets/menu/spanish-latte-ice-coffee.jpg',
    caption: 'Spanish Latte Ice Coffee & Spanish Mocha — pouring cold until 2:00 AM daily.',
    date: '6 days ago',
    tag: 'Signature Pour',
  },
  {
    id: 'ig-4',
    image: '/assets/menu/cafe-latte.jpg',
    caption: 'Morning calm at 153/3 Commercial Broadway — open daily from 10 AM until 2 AM.',
    date: '1 week ago',
    tag: 'DHA Phase 8',
  },
];
