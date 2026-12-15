export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
  isBestseller?: boolean;
  calories?: string;
}

export interface RestaurantOffer {
  headline: string;
  subtext: string;
  code: string;
  discountPercent: number;
  maxDiscount: number;
  minOrder: number;
}

export interface Restaurant {
  id: string;
  name: string;
  neighborhood: 'Indiranagar' | 'Koramangala' | 'Lavelle Road' | 'HSR Layout';
  address: string;
  distanceKm: number;
  deliveryMins: number;
  deliveryRange: string;
  rating: number;
  reviewCount: number;
  costForTwo: number;
  cuisines: string[];
  cuisineKeys: string[];
  image: string;
  imageFocus?: string;
  isPureVeg: boolean;
  isLateNight: boolean;
  openUntil: string;
  offer: RestaurantOffer;
  menu: MenuItem[];
}

export interface CuisineCategory {
  key: string;
  label: string;
  kitchenCount: number;
}

export interface DiningCollection {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  countLabel: string;
  filterPreset: 'late-night' | 'fast' | 'top-rated' | 'pure-veg';
}

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_feast_spread_1797320799380.jpg';

export const NEIGHBORHOODS = [
  'All Bengaluru',
  'Indiranagar',
  'Koramangala',
  'Lavelle Road',
  'HSR Layout',
] as const;

export const CUISINE_CATEGORIES: CuisineCategory[] = [
  {key: 'all', label: 'All Cuisines', kitchenCount: 6},
  {key: 'biryani', label: 'Biryani', kitchenCount: 2},
  {key: 'north-indian', label: 'North Indian', kitchenCount: 2},
  {key: 'italian', label: 'Pizza & Italian', kitchenCount: 1},
  {key: 'japanese', label: 'Ramen & Sushi', kitchenCount: 1},
  {key: 'burgers', label: 'Smash Burgers', kitchenCount: 1},
  {key: 'desserts', label: 'Desserts & Coffee', kitchenCount: 2},
];

export const DINING_COLLECTIONS: DiningCollection[] = [
  {
    id: 'late-night',
    indexLabel: '01',
    title: 'Late Night Cravings',
    subtitle: 'Active charcoal grills and sourdough ovens open past midnight.',
    countLabel: '4 kitchens',
    filterPreset: 'late-night',
  },
  {
    id: 'fast-dispatch',
    indexLabel: '02',
    title: 'Under 25-Min Dispatch',
    subtitle: 'Express neighborhood kitchens packed hot for rapid doorstep drop.',
    countLabel: '4 kitchens',
    filterPreset: 'fast',
  },
  {
    id: 'top-rated',
    indexLabel: '03',
    title: 'Top Rated 4.7+',
    subtitle: 'Consistently highest diner scores across food quality and packaging.',
    countLabel: '3 kitchens',
    filterPreset: 'top-rated',
  },
  {
    id: 'pure-veg',
    indexLabel: '04',
    title: 'Pure Veg Kitchens',
    subtitle: 'Dedicated vegetarian kitchens crafting wood-fired pies and pastries.',
    countLabel: '2 kitchens',
    filterPreset: 'pure-veg',
  },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'nizams-copper-handi',
    name: "Nizam's Copper Handi",
    neighborhood: 'Indiranagar',
    address: '100 Feet Road, HAL 2nd Stage, Indiranagar',
    distanceKm: 1.4,
    deliveryMins: 24,
    deliveryRange: '20–25 min',
    rating: 4.8,
    reviewCount: 2410,
    costForTwo: 950,
    cuisines: ['Biryani', 'Mughlai', 'Charcoal Kebabs'],
    cuisineKeys: ['biryani', 'north-indian'],
    image: '/src/assets/images/hero_feast_spread_1797320799380.jpg',
    imageFocus: 'object-left-bottom',
    isPureVeg: false,
    isLateNight: true,
    openUntil: 'Open until 1:30 AM',
    offer: {
      headline: '50% OFF up to ₹150',
      subtext: 'Use code NIZAM50 on orders above ₹299',
      code: 'NIZAM50',
      discountPercent: 50,
      maxDiscount: 150,
      minOrder: 299,
    },
    menu: [
      {
        id: 'nizam-1',
        name: 'Royal Saffron Chicken Dum Biryani',
        description:
          'Long-grain aged basmati slow-sealed in a copper handi with saffron milk, caramelized shallots, and mint.',
        price: 420,
        isVeg: false,
        isBestseller: true,
        calories: '680 kcal',
      },
      {
        id: 'nizam-2',
        name: 'Subz Zafrani Handi Biryani',
        description:
          'Seasonal root vegetables, paneer cubes, and rosewater-infused basmati served with burhani raita.',
        price: 360,
        isVeg: true,
        calories: '540 kcal',
      },
      {
        id: 'nizam-3',
        name: 'Charcoal Malai Chicken Tikka',
        description:
          'Tender skewers marinated in hung curd, white pepper, and cardamom, roasted over live coals.',
        price: 390,
        isVeg: false,
        isBestseller: true,
        calories: '460 kcal',
      },
      {
        id: 'nizam-4',
        name: 'Shahi Tukda with Pistachio Rabri',
        description:
          'Crisp ghee-toasted brioche soaked in saffron syrup and finished with thickened cardamom cream.',
        price: 210,
        isVeg: true,
        calories: '380 kcal',
      },
    ],
  },
  {
    id: 'tandoor-and-saffron',
    name: 'Tandoor & Saffron',
    neighborhood: 'Koramangala',
    address: '80 Feet Road, 4th Block, Koramangala',
    distanceKm: 1.9,
    deliveryMins: 22,
    deliveryRange: '20–25 min',
    rating: 4.7,
    reviewCount: 1890,
    costForTwo: 1100,
    cuisines: ['North Indian', 'Curries', 'Tandoor'],
    cuisineKeys: ['north-indian', 'biryani'],
    image: '/src/assets/images/restaurant_north_indian_1797320802441.jpg',
    isPureVeg: false,
    isLateNight: true,
    openUntil: 'Open until 1:00 AM',
    offer: {
      headline: '40% OFF up to ₹120',
      subtext: 'Use code SAFFRON40 above ₹349',
      code: 'SAFFRON40',
      discountPercent: 40,
      maxDiscount: 120,
      minOrder: 349,
    },
    menu: [
      {
        id: 'ts-1',
        name: 'Old Delhi Butter Chicken',
        description:
          'Char-grilled tandoori chicken simmered in velvety San Marzano tomato gravy with kasoori methi and cultured butter.',
        price: 445,
        isVeg: false,
        isBestseller: true,
        calories: '610 kcal',
      },
      {
        id: 'ts-2',
        name: '24-Hour Black Dal Makhani',
        description:
          'Whole urad lentils simmered overnight over charcoal embers with fresh tomato puree and cream.',
        price: 340,
        isVeg: true,
        isBestseller: true,
        calories: '490 kcal',
      },
      {
        id: 'ts-3',
        name: 'Chilli Garlic Butter Naan (2 pcs)',
        description:
          'Hand-stretched leavened flatbread blistered in a clay oven with roasted garlic and cilantro.',
        price: 135,
        isVeg: true,
        calories: '310 kcal',
      },
      {
        id: 'ts-4',
        name: 'Smoked Paneer Lababdar',
        description:
          'Artisanal cottage cheese tossed in spiced onion-tomato masala with bell peppers and ginger juliennes.',
        price: 375,
        isVeg: true,
        calories: '520 kcal',
      },
    ],
  },
  {
    id: 'forno-di-napoli',
    name: 'Forno Di Napoli',
    neighborhood: 'Lavelle Road',
    address: 'Walton Road, Off Lavelle Road',
    distanceKm: 2.3,
    deliveryMins: 28,
    deliveryRange: '25–30 min',
    rating: 4.6,
    reviewCount: 1420,
    costForTwo: 1300,
    cuisines: ['Italian', 'Wood-Fired Pizza', 'Pasta'],
    cuisineKeys: ['italian'],
    image: '/src/assets/images/restaurant_italian_pizza_1797320803480.jpg',
    isPureVeg: true,
    isLateNight: false,
    openUntil: 'Open until 11:30 PM',
    offer: {
      headline: '25% OFF up to ₹150',
      subtext: 'Use code NAPOLI25 on sourdough pies',
      code: 'NAPOLI25',
      discountPercent: 25,
      maxDiscount: 150,
      minOrder: 499,
    },
    menu: [
      {
        id: 'fdn-1',
        name: 'Burrata & San Marzano Margherita',
        description:
          '48-hour fermented sourdough crust topped with crushed Italian tomatoes, whole creamy burrata, and sweet basil.',
        price: 580,
        isVeg: true,
        isBestseller: true,
        calories: '720 kcal',
      },
      {
        id: 'fdn-2',
        name: 'Wild Mushroom & Truffle Bianca',
        description:
          'Roasted shiitake, cremini, fior di latte, caramelized garlic confit, and white truffle oil.',
        price: 620,
        isVeg: true,
        calories: '690 kcal',
      },
      {
        id: 'fdn-3',
        name: 'Cacio e Pepe Handmade Tagliolini',
        description:
          'Fresh eggless pasta ribbons emulsified with aged Pecorino style hard cheese and cracked Tellicherry pepper.',
        price: 460,
        isVeg: true,
        isBestseller: true,
        calories: '580 kcal',
      },
      {
        id: 'fdn-4',
        name: 'Rosemary Sea-Salt Focaccia',
        description:
          'Warm olive-oil glazed sourdough focaccia served with roasted cherry tomato dipping oil.',
        price: 220,
        isVeg: true,
        calories: '320 kcal',
      },
    ],
  },
  {
    id: 'kuro-noodle-sushi-bar',
    name: 'Kuro Noodle & Sushi Bar',
    neighborhood: 'Indiranagar',
    address: '12th Main Road, Indiranagar',
    distanceKm: 1.1,
    deliveryMins: 32,
    deliveryRange: '30–35 min',
    rating: 4.8,
    reviewCount: 1150,
    costForTwo: 1600,
    cuisines: ['Japanese', 'Ramen', 'Sushi'],
    cuisineKeys: ['japanese'],
    image: '/src/assets/images/restaurant_japanese_ramen_1797320802171.jpg',
    isPureVeg: false,
    isLateNight: false,
    openUntil: 'Open until 11:00 PM',
    offer: {
      headline: '20% OFF up to ₹200',
      subtext: 'Use code KURO20 on orders above ₹699',
      code: 'KURO20',
      discountPercent: 20,
      maxDiscount: 200,
      minOrder: 699,
    },
    menu: [
      {
        id: 'kuro-1',
        name: '18-Hour Tonkotsu Chashu Ramen',
        description:
          'Rich collagen pork bone broth, springy alkaline noodles, seared pork belly, ajitama egg, and black garlic oil.',
        price: 590,
        isVeg: false,
        isBestseller: true,
        calories: '640 kcal',
      },
      {
        id: 'kuro-2',
        name: 'Norwegian Salmon Nigiri (6 pcs)',
        description:
          'Hand-pressed seasoned koshihikari rice topped with fresh Atlantic salmon and freshly grated wasabi.',
        price: 680,
        isVeg: false,
        isBestseller: true,
        calories: '390 kcal',
      },
      {
        id: 'kuro-3',
        name: 'Shiitake Miso Ramen (Veg)',
        description:
          'Savory red & white miso kelp broth with crispy tofu, charred corn, bamboo shoots, and sesame.',
        price: 495,
        isVeg: true,
        calories: '510 kcal',
      },
      {
        id: 'kuro-4',
        name: 'Pan-Seared Edamame & Yuzu Gyoza',
        description:
          'Crisp-bottomed dumplings stuffed with water chestnut, edamame, and ginger-soy glaze.',
        price: 340,
        isVeg: true,
        calories: '290 kcal',
      },
    ],
  },
  {
    id: 'brioche-and-ember',
    name: 'Brioche & Ember',
    neighborhood: 'HSR Layout',
    address: '27th Main Road, Sector 1, HSR Layout',
    distanceKm: 2.7,
    deliveryMins: 18,
    deliveryRange: '15–20 min',
    rating: 4.4,
    reviewCount: 980,
    costForTwo: 750,
    cuisines: ['Smash Burgers', 'American', 'Loaded Fries'],
    cuisineKeys: ['burgers'],
    image: '/src/assets/images/restaurant_smash_burger_1797320803617.jpg',
    isPureVeg: false,
    isLateNight: true,
    openUntil: 'Open until 2:00 AM',
    offer: {
      headline: '60% OFF up to ₹120',
      subtext: 'Use code EMBER60 on first combo order',
      code: 'EMBER60',
      discountPercent: 60,
      maxDiscount: 120,
      minOrder: 249,
    },
    menu: [
      {
        id: 'be-1',
        name: 'Double Aged Cheddar Smash Burger',
        description:
          'Two lacy-edged dry-aged patties, double sharp cheddar, caramelized onions, house pickles, and toasted sesame brioche.',
        price: 365,
        isVeg: false,
        isBestseller: true,
        calories: '740 kcal',
      },
      {
        id: 'be-2',
        name: 'Crispy Truffle Mushroom Melt',
        description:
          'Crisp portobello and black bean patty with melted Gruyere, arugula, and smoky chipotle aioli.',
        price: 325,
        isVeg: true,
        calories: '590 kcal',
      },
      {
        id: 'be-3',
        name: 'Rosemary Sea-Salt Skin-On Fries',
        description:
          'Double-fried potato batons tossed with crispy rosemary needles and roasted garlic mayo.',
        price: 165,
        isVeg: true,
        isBestseller: true,
        calories: '360 kcal',
      },
      {
        id: 'be-4',
        name: 'Salted Caramel Cold Brew Shake',
        description:
          'Small-batch espresso spun with vanilla bean gelato and burnt caramel drizzle.',
        price: 215,
        isVeg: true,
        calories: '340 kcal',
      },
    ],
  },
  {
    id: 'maison-cocoa-patisserie',
    name: 'Maison Cocoa Patisserie',
    neighborhood: 'Koramangala',
    address: '1st Cross Road, 5th Block, Koramangala',
    distanceKm: 1.6,
    deliveryMins: 21,
    deliveryRange: '20–25 min',
    rating: 4.9,
    reviewCount: 3120,
    costForTwo: 650,
    cuisines: ['Desserts', 'Bakery', 'Specialty Coffee'],
    cuisineKeys: ['desserts'],
    image: '/src/assets/images/restaurant_artisan_dessert_1797320803717.jpg',
    isPureVeg: true,
    isLateNight: true,
    openUntil: 'Open until 12:30 AM',
    offer: {
      headline: '30% OFF up to ₹100',
      subtext: 'Use code COCOA30 on tarts & tiramisu',
      code: 'COCOA30',
      discountPercent: 30,
      maxDiscount: 100,
      minOrder: 299,
    },
    menu: [
      {
        id: 'mc-1',
        name: 'Belgian 70% Dark Chocolate Hazelnut Tart',
        description:
          'Crisp cacao sablé shell filled with silky dark chocolate ganache, toasted Piedmont hazelnuts, and Maldon sea salt.',
        price: 295,
        isVeg: true,
        isBestseller: true,
        calories: '420 kcal',
      },
      {
        id: 'mc-2',
        name: 'Classic Espresso Mascarpone Tiramisu',
        description:
          'Savoiardi sponge soaked in single-origin Chicmagalur espresso layered with whipped mascarpone and Dutch cocoa.',
        price: 315,
        isVeg: true,
        isBestseller: true,
        calories: '390 kcal',
      },
      {
        id: 'mc-3',
        name: 'Madagascar Vanilla Bean Mille-Feuille',
        description:
          'Caramelized puff pastry layers piped with light diplomat cream and roasted almond praline.',
        price: 275,
        isVeg: true,
        calories: '350 kcal',
      },
      {
        id: 'mc-4',
        name: 'Iced Orange Blossom Cold Brew',
        description:
          '16-hour cold steep Arabica coffee over clear ice with expressed Valencia orange peel.',
        price: 195,
        isVeg: true,
        calories: '45 kcal',
      },
    ],
  },
];
