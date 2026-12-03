import {
  CustomizationGroup,
  FoodCategory,
  FoodCategoryName,
  MenuItem,
  Restaurant,
  RestaurantFilters,
  RestaurantSort,
  VisualKey,
} from './types';

export const GENERATED_IMAGE_URLS: Record<
  'photo_hero' | 'photo_pizza' | 'photo_burger' | 'photo_biryani' | 'photo_asian' | 'photo_dessert',
  string
> = {
  photo_hero: '/src/assets/images/hero_dopomomo_feast_1796231031270.jpg',
  photo_pizza: '/src/assets/images/food_pizza_artisan_1796231031130.jpg',
  photo_burger: '/src/assets/images/food_burger_double_1796231032957.jpg',
  photo_biryani: '/src/assets/images/food_biryani_handi_1796231032573.jpg',
  photo_asian: '/src/assets/images/food_asian_ramen_wok_1796231032793.jpg',
  photo_dessert: '/src/assets/images/food_dessert_chocolate_1796231033134.jpg',
};

export const FOOD_CATEGORIES: FoodCategory[] = [
  { id: 'pizza', name: 'Pizza', tagline: 'Wood-fired & blistered crusts', visualKey: 'photo_pizza' },
  { id: 'burgers', name: 'Burgers', tagline: 'Smashed brioche stacks', visualKey: 'photo_burger' },
  { id: 'biryani', name: 'Biryani', tagline: 'Saffron slow-cooked handis', visualKey: 'photo_biryani' },
  { id: 'chinese', name: 'Chinese', tagline: 'Wok-tossed noodles & dim sum', visualKey: 'photo_asian' },
  { id: 'south-indian', name: 'South Indian', tagline: 'Crisp dosas & filter coffee', visualKey: 'art_dosa' },
  { id: 'north-indian', name: 'North Indian', tagline: 'Tandoori classics & butter naan', visualKey: 'art_tandoor' },
  { id: 'desserts', name: 'Desserts', tagline: 'Molten cakes & tarts', visualKey: 'photo_dessert' },
  { id: 'ice-cream', name: 'Ice Cream', tagline: 'Small-batch artisanal scoops', visualKey: 'art_icecream' },
  { id: 'beverages', name: 'Beverages', tagline: 'Masala chai & cold brews', visualKey: 'art_chai' },
  { id: 'street-food', name: 'Street Food', tagline: 'Chaats, rolls & fiery bites', visualKey: 'art_streetfood' },
  { id: 'fast-food', name: 'Fast Food', tagline: 'Loaded fries & crispy wraps', visualKey: 'art_fries' },
];

export const DELIVERY_LOCATIONS = [
  { id: 'indiranagar', label: 'Indiranagar, Bengaluru', coords: { x: 460, y: 260 } },
  { id: 'bandra', label: 'Bandra West, Mumbai', coords: { x: 430, y: 240 } },
  { id: 'hauz-khas', label: 'Hauz Khas, New Delhi', coords: { x: 480, y: 280 } },
  { id: 'jubilee-hills', label: 'Jubilee Hills, Hyderabad', coords: { x: 450, y: 250 } },
];

const PIZZA_CUSTOMIZATIONS: CustomizationGroup[] = [
  {
    id: 'crust',
    title: 'Choose Crust',
    required: true,
    multiSelect: false,
    options: [
      { id: 'neapolitan', label: 'Hand-Tossed Neapolitan', priceDelta: 0 },
      { id: 'thin', label: 'Crisp Thin Crust', priceDelta: 20 },
      { id: 'cheese-burst', label: 'Cheese Burst Crust', priceDelta: 79 },
    ],
  },
  {
    id: 'toppings',
    title: 'Extra Imaginary Toppings',
    required: false,
    multiSelect: true,
    options: [
      { id: 'extra-mozz', label: 'Extra Buffalo Mozzarella', priceDelta: 49 },
      { id: 'jalapeno', label: 'Pickled Jalapenos', priceDelta: 29 },
      { id: 'truffle-oil', label: 'Black Truffle Drizzle', priceDelta: 65 },
    ],
  },
];

const BURGER_CUSTOMIZATIONS: CustomizationGroup[] = [
  {
    id: 'patty',
    title: 'Patty & Bun Upgrade',
    required: true,
    multiSelect: false,
    options: [
      { id: 'classic-brioche', label: 'Toasted Brioche (Standard)', priceDelta: 0 },
      { id: 'double-cheese', label: 'Double Aged Cheddar Layer', priceDelta: 45 },
      { id: 'truffle-bun', label: 'Garlic Butter Glazed Bun', priceDelta: 35 },
    ],
  },
  {
    id: 'sides',
    title: 'Make It a Meal',
    required: false,
    multiSelect: true,
    options: [
      { id: 'peri-fries', label: 'Add Peri-Peri Fries', priceDelta: 79 },
      { id: 'cola', label: 'Add Chilled Craft Cola', priceDelta: 49 },
    ],
  },
];

const BIRYANI_CUSTOMIZATIONS: CustomizationGroup[] = [
  {
    id: 'spice',
    title: 'Spice Level',
    required: true,
    multiSelect: false,
    options: [
      { id: 'mild', label: 'Aromatic Mild', priceDelta: 0 },
      { id: 'medium', label: 'Hyderabadi Medium', priceDelta: 0 },
      { id: 'fiery', label: 'Mirchi Ka Salan Fiery', priceDelta: 15 },
    ],
  },
  {
    id: 'extras',
    title: 'Handi Add-Ons',
    required: false,
    multiSelect: true,
    options: [
      { id: 'extra-raita', label: 'Extra Burhani Raita', priceDelta: 35 },
      { id: 'boiled-egg', label: 'Roasted Masala Egg', priceDelta: 29 },
      { id: 'gulab-jamun', label: 'Warm Gulab Jamun (2 pcs)', priceDelta: 69 },
    ],
  },
];

const GENERAL_CUSTOMIZATIONS: CustomizationGroup[] = [
  {
    id: 'portion',
    title: 'Portion Size',
    required: true,
    multiSelect: false,
    options: [
      { id: 'regular', label: 'Regular Portion', priceDelta: 0 },
      { id: 'jumbo', label: 'Daydreamer Jumbo', priceDelta: 69 },
    ],
  },
  {
    id: 'addons',
    title: 'Chef Additions',
    required: false,
    multiSelect: true,
    options: [
      { id: 'dip', label: 'Signature House Dip', priceDelta: 25 },
      { id: 'extra-garnish', label: 'Extra Caramelized Crunch', priceDelta: 20 },
    ],
  },
];

interface ItemSeed {
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
  isBestseller?: boolean;
  category: FoodCategoryName;
  visualKey?: VisualKey;
}

interface RestaurantSeed {
  id: string;
  name: string;
  cuisineLabel: string;
  categories: FoodCategoryName[];
  rating: number;
  ratingCount: number;
  deliveryTimeMinutes: number;
  priceForTwo: number;
  discountBadge?: string;
  isPureVeg: boolean;
  deliveryFee: number;
  popularityScore: number;
  neighborhood: string;
  mapCoords: { x: number; y: number };
  visualKey: VisualKey;
  tagline: string;
  items: ItemSeed[];
}

function buildMenu(
  restaurantId: string,
  defaultVisual: VisualKey,
  seeds: ItemSeed[]
): MenuItem[] {
  return seeds.map((seed, idx) => {
    let customizations = GENERAL_CUSTOMIZATIONS;
    if (seed.category === 'Pizza') customizations = PIZZA_CUSTOMIZATIONS;
    else if (seed.category === 'Burgers') customizations = BURGER_CUSTOMIZATIONS;
    else if (seed.category === 'Biryani') customizations = BIRYANI_CUSTOMIZATIONS;

    return {
      id: `${restaurantId}-item-${idx + 1}`,
      restaurantId,
      name: seed.name,
      description: seed.description,
      price: seed.price,
      isVeg: seed.isVeg,
      isBestseller: seed.isBestseller,
      category: seed.category,
      visualKey: seed.visualKey || defaultVisual,
      caloriesImaginary: 0,
      prepMinutes: 10 + (idx % 4) * 3,
      customizations,
    };
  });
}

const RESTAURANT_SEEDS: RestaurantSeed[] = [
  {
    id: 'burger-factory',
    name: 'The Burger Factory',
    cuisineLabel: 'Burgers, Fast Food, Shakes',
    categories: ['Burgers', 'Fast Food', 'Beverages'],
    rating: 4.6,
    ratingCount: 2410,
    deliveryTimeMinutes: 22,
    priceForTwo: 450,
    discountBadge: '50% OFF up to ₹100',
    isPureVeg: false,
    deliveryFee: 25,
    popularityScore: 98,
    neighborhood: '100 Feet Road',
    mapCoords: { x: 110, y: 120 },
    visualKey: 'photo_burger',
    tagline: 'Double-smashed brioche burgers grilled strictly in your imagination.',
    items: [
      { name: 'Classic Veg Burger', description: 'Crispy herb potato patty, cheddar slice, pickled gherkins, and coral mayo.', price: 99, isVeg: true, category: 'Burgers' },
      { name: 'Double Cheese Burger', description: 'Two smashed patties dripping with aged cheddar and caramelized onions.', price: 179, isVeg: false, isBestseller: true, category: 'Burgers' },
      { name: 'Crispy Chicken Burger', description: 'Buttermilk fried chicken thigh with slaw and smoky chipotle glaze.', price: 199, isVeg: false, isBestseller: true, category: 'Burgers' },
      { name: 'Spicy Paneer Burger', description: 'Char-grilled tandoori paneer slab with mint mayo and crispy lettuce.', price: 159, isVeg: true, category: 'Burgers' },
      { name: 'Truffle Mushroom Melt', description: 'Sauteed cremini mushrooms, Swiss cheese, and truffle aioli.', price: 219, isVeg: true, category: 'Burgers' },
      { name: 'Smoky BBQ Bacon Stack', description: 'Double patty with hickory BBQ glaze and crispy onion rings.', price: 249, isVeg: false, category: 'Burgers' },
      { name: 'Salted French Fries', description: 'Skin-on golden fries tossed in flaky sea salt.', price: 99, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Peri-Peri Loaded Fries', description: 'Crispy fries drizzled with molten cheese and spicy peri-peri dust.', price: 149, isVeg: true, isBestseller: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Belgian Chocolate Shake', description: 'Thick dark cocoa milkshake spun with vanilla bean ice cream.', price: 129, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
  {
    id: 'pizza-district',
    name: 'Pizza District',
    cuisineLabel: 'Pizza, Italian, Garlic Bread',
    categories: ['Pizza', 'Fast Food'],
    rating: 4.7,
    ratingCount: 3180,
    deliveryTimeMinutes: 26,
    priceForTwo: 600,
    discountBadge: 'FLAT ₹125 OFF',
    isPureVeg: false,
    deliveryFee: 30,
    popularityScore: 99,
    neighborhood: '12th Main',
    mapCoords: { x: 140, y: 210 },
    visualKey: 'photo_pizza',
    tagline: '48-hour fermented sourdough crusts baked in imaginary brick ovens.',
    items: [
      { name: 'Margherita Pizza', description: 'San Marzano tomato base, fresh buffalo mozzarella, basil, extra virgin olive oil.', price: 199, isVeg: true, isBestseller: true, category: 'Pizza' },
      { name: 'Farmhouse Pizza', description: 'Roasted bell peppers, crisp red onions, mushrooms, and sweet corn.', price: 299, isVeg: true, isBestseller: true, category: 'Pizza' },
      { name: 'Paneer Tikka Pizza', description: 'Smoky marinated paneer cubes, red paprika, and makhani tomato drizzle.', price: 329, isVeg: true, category: 'Pizza' },
      { name: 'Peri Peri Pizza', description: 'Fiery peri-peri chicken, jalapenos, caramelized onions, and garlic drizzle.', price: 349, isVeg: false, isBestseller: true, category: 'Pizza' },
      { name: 'Four Cheese Bianca', description: 'Mozzarella, parmesan, ricotta, and gorgonzola with cracked black pepper.', price: 369, isVeg: true, category: 'Pizza' },
      { name: 'Pepperoni Hot Honey', description: 'Crisp pepperoni cups finished with wildflower chili honey.', price: 399, isVeg: false, category: 'Pizza' },
      { name: 'Stuffed Garlic Breadsticks', description: 'Cheesy pull-apart breadsticks brushed with roasted garlic herb butter.', price: 149, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Tiramisu Cup', description: 'Espresso-soaked savoiardi layered with mascarpone cream.', price: 169, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
    ],
  },
  {
    id: 'biryani-house',
    name: 'Biryani House',
    cuisineLabel: 'Biryani, North Indian, Kebabs',
    categories: ['Biryani', 'North Indian'],
    rating: 4.5,
    ratingCount: 4120,
    deliveryTimeMinutes: 28,
    priceForTwo: 550,
    discountBadge: '30% OFF up to ₹150',
    isPureVeg: false,
    deliveryFee: 30,
    popularityScore: 97,
    neighborhood: 'Koramangala 4th Block',
    mapCoords: { x: 160, y: 95 },
    visualKey: 'photo_biryani',
    tagline: 'Slow-steamed copper handis layered with saffron and pure nostalgia.',
    items: [
      { name: 'Chicken Dum Biryani', description: 'Long-grain saffron basmati sealed with spiced chicken thighs and mint.', price: 249, isVeg: false, isBestseller: true, category: 'Biryani' },
      { name: 'Veg Biryani', description: 'Seasonal vegetables slow-cooked with whole garam masala and rose water.', price: 179, isVeg: true, category: 'Biryani' },
      { name: 'Paneer Biryani', description: 'Charred cottage cheese cubes folded into fragrant saffron rice.', price: 199, isVeg: true, isBestseller: true, category: 'Biryani' },
      { name: 'Mutton Biryani', description: 'Melt-in-mouth spiced goat pieces layered with caramelized birista.', price: 349, isVeg: false, isBestseller: true, category: 'Biryani' },
      { name: 'Chicken 65 Biryani', description: 'Crisp fiery Chicken 65 tossed over aromatic dum rice.', price: 279, isVeg: false, category: 'Biryani' },
      { name: 'Egg Roast Biryani', description: 'Two spiced masala eggs nestled in fluffy Hyderabadi rice.', price: 199, isVeg: false, category: 'Biryani' },
      { name: 'Paneer Tikka Platter', description: 'Smoky tandoori paneer skewers served with mint chutney.', price: 229, isVeg: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Double Ka Meetha', description: 'Saffron cardamom bread pudding topped with toasted pistachios.', price: 119, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
    ],
  },
  {
    id: 'crispy-nation',
    name: 'Crispy Nation',
    cuisineLabel: 'Fast Food, Burgers, Fried Chicken',
    categories: ['Fast Food', 'Burgers'],
    rating: 4.3,
    ratingCount: 1850,
    deliveryTimeMinutes: 20,
    priceForTwo: 400,
    discountBadge: '40% OFF',
    isPureVeg: false,
    deliveryFee: 20,
    popularityScore: 89,
    neighborhood: 'Church Street',
    mapCoords: { x: 95, y: 290 },
    visualKey: 'art_fries',
    tagline: 'Extra-crunch buckets and golden tenders audible from orbit.',
    items: [
      { name: '6-Pc Crunch Bucket', description: 'Secret 11-spice crispy fried chicken with two house dips.', price: 349, isVeg: false, isBestseller: true, category: 'Fast Food', visualKey: 'photo_burger' },
      { name: 'Nashville Hot Tenders', description: 'Cayenne-dusted chicken strips with cooling ranch dip.', price: 199, isVeg: false, isBestseller: true, category: 'Fast Food' },
      { name: 'Crispy Paneer Poppers', description: 'Bite-sized golden paneer nuggets with sweet chili sauce.', price: 149, isVeg: true, category: 'Fast Food' },
      { name: 'Zinger Crunch Burger', description: 'Triple-breaded spicy fillet with iceberg lettuce and mayo.', price: 179, isVeg: false, category: 'Burgers', visualKey: 'photo_burger' },
      { name: 'Cheesy Jalapeno Poppers', description: 'Molten cheddar and diced jalapenos in a crisp panko shell.', price: 129, isVeg: true, category: 'Fast Food' },
      { name: 'Loaded Chicken Fries', description: 'Crisp fries topped with shredded tenders and chipotle queso.', price: 189, isVeg: false, category: 'Fast Food' },
      { name: 'Classic Veg Wrap', description: 'Crispy veggie strip wrapped in a warm tortilla with garlic sauce.', price: 119, isVeg: true, category: 'Fast Food', visualKey: 'art_shawarma' },
      { name: 'Mint Lime Cooler', description: 'Sparkling crushed mint lemonade over ice.', price: 79, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'dessert-lab',
    name: 'The Dessert Lab',
    cuisineLabel: 'Desserts, Ice Cream, Bakery',
    categories: ['Desserts', 'Ice Cream'],
    rating: 4.8,
    ratingCount: 1920,
    deliveryTimeMinutes: 24,
    priceForTwo: 450,
    discountBadge: 'FREE DELIVERY',
    isPureVeg: true,
    deliveryFee: 0,
    popularityScore: 95,
    neighborhood: 'Sadashivanagar',
    mapCoords: { x: 185, y: 165 },
    visualKey: 'photo_dessert',
    tagline: 'Scientifically engineered sugar rushes with zero actual calories.',
    items: [
      { name: 'Molten Dark Chocolate Lava Cake', description: 'Warm 70% Belgian cocoa cake with a gooey center and vanilla gelato.', price: 189, isVeg: true, isBestseller: true, category: 'Desserts' },
      { name: 'Salted Caramel Cheesecake', description: 'Velvety baked New York cheesecake crowned with sea-salt caramel.', price: 229, isVeg: true, isBestseller: true, category: 'Desserts' },
      { name: 'Biscoff Tres Leches', description: 'Milk-soaked sponge topped with whipped mascarpone and cookie butter.', price: 219, isVeg: true, category: 'Desserts' },
      { name: 'Raspberry Pistachio Tart', description: 'Crisp almond pastry shell filled with pistachio frangipane.', price: 199, isVeg: true, category: 'Desserts' },
      { name: 'Fudge Walnut Brownie Box', description: 'Four dense dark chocolate brownies studded with roasted walnuts.', price: 279, isVeg: true, category: 'Desserts' },
      { name: 'Madagascar Vanilla Gelato Tub', description: 'Small-batch churned gelato with real vanilla bean specks.', price: 249, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Hazelnut Praline Sundae', description: 'Chocolate & hazelnut gelato layered with roasted nut crunch.', price: 179, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Hot Espresso Brownie', description: 'Warm espresso-infused brownie drizzled with ganache.', price: 159, isVeg: true, category: 'Desserts' },
    ],
  },
  {
    id: 'pasta-avenue',
    name: 'Pasta Avenue',
    cuisineLabel: 'Italian, Pasta, Pizza',
    categories: ['Pizza', 'Fast Food'],
    rating: 4.4,
    ratingCount: 1240,
    deliveryTimeMinutes: 29,
    priceForTwo: 650,
    discountBadge: '20% OFF',
    isPureVeg: false,
    deliveryFee: 35,
    popularityScore: 84,
    neighborhood: 'Lavelle Road',
    mapCoords: { x: 125, y: 340 },
    visualKey: 'art_pasta',
    tagline: 'Silky hand-rolled ribbons in slow-simmered sauces.',
    items: [
      { name: 'Penne Alfredo Truffle', description: 'Creamy parmesan sauce scented with white truffle oil and mushrooms.', price: 279, isVeg: true, isBestseller: true, category: 'Fast Food', visualKey: 'art_pasta' },
      { name: 'Spicy Arrabbiata Fusilli', description: 'Garlic-chili San Marzano tomato sauce with kalamata olives.', price: 249, isVeg: true, category: 'Fast Food', visualKey: 'art_pasta' },
      { name: 'Pink Sauce Rigatoni', description: 'Rich tomato cream sauce with grilled chicken and basil.', price: 299, isVeg: false, isBestseller: true, category: 'Fast Food', visualKey: 'art_pasta' },
      { name: 'Basil Pesto Spaghetti', description: 'Fresh Genovese basil pesto, pine nuts, and shaved pecorino.', price: 269, isVeg: true, category: 'Fast Food', visualKey: 'art_pasta' },
      { name: 'Baked Mac & Cheese', description: 'Bubbling three-cheese macaroni with herb panko crust.', price: 259, isVeg: true, category: 'Fast Food', visualKey: 'art_pasta' },
      { name: 'Burrata & Cherry Tomato Pizza', description: 'Wood-fired crust topped with creamy burrata.', price: 379, isVeg: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Bruschetta Trio', description: 'Toasted sourdough rubbed with garlic, tomato basil, and olive tapenade.', price: 169, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Lemon Iced Tea', description: 'Brewed black tea chilled with Sicilian lemon zest.', price: 99, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'taco-town',
    name: 'Taco Town',
    cuisineLabel: 'Mexican, Tacos, Street Food',
    categories: ['Street Food', 'Fast Food'],
    rating: 4.4,
    ratingCount: 980,
    deliveryTimeMinutes: 25,
    priceForTwo: 500,
    discountBadge: 'BUY 2 GET 1',
    isPureVeg: false,
    deliveryFee: 25,
    popularityScore: 82,
    neighborhood: 'Jayanagar',
    mapCoords: { x: 205, y: 245 },
    visualKey: 'art_taco',
    tagline: 'Crisp corn shells, smoky chipotle, and dramatic guacamole.',
    items: [
      { name: 'Chipotle Chicken Tacos (3 pcs)', description: 'Soft corn tortillas with smoky grilled chicken, pico de gallo, and lime crema.', price: 229, isVeg: false, isBestseller: true, category: 'Street Food', visualKey: 'art_taco' },
      { name: 'Crispy Black Bean Tacos (3 pcs)', description: 'Spiced black beans, roasted corn, pickled onions, and queso fresco.', price: 189, isVeg: true, isBestseller: true, category: 'Street Food', visualKey: 'art_taco' },
      { name: 'Loaded Nachos Grande', description: 'Crisp tortilla chips layered with melted queso, salsa, and jalapenos.', price: 219, isVeg: true, category: 'Fast Food', visualKey: 'art_taco' },
      { name: 'Fajita Paneer Burrito Bowl', description: 'Cilantro lime rice, fajita paneer, black beans, and fresh guac.', price: 249, isVeg: true, category: 'Fast Food', visualKey: 'art_taco' },
      { name: 'Quesadilla Supreme', description: 'Griddled flour tortilla stuffed with cheddar, mozzarella, and salsa.', price: 199, isVeg: true, category: 'Fast Food', visualKey: 'art_taco' },
      { name: 'Barbacoa Beef Crunchy Tacos', description: 'Slow-braised spiced beef in crisp shells with cilantro.', price: 259, isVeg: false, category: 'Street Food', visualKey: 'art_taco' },
      { name: 'Churros with Chocolate Dip', description: 'Cinnamon-sugar fried churros with warm dark chocolate.', price: 149, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Hibiscus Agua Fresca', description: 'Refreshing tangy hibiscus flower cooler.', price: 89, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'wok-express',
    name: 'Wok Express',
    cuisineLabel: 'Chinese, Asian, Noodles',
    categories: ['Chinese', 'Fast Food'],
    rating: 4.5,
    ratingCount: 2740,
    deliveryTimeMinutes: 23,
    priceForTwo: 480,
    discountBadge: '40% OFF up to ₹80',
    isPureVeg: false,
    deliveryFee: 25,
    popularityScore: 93,
    neighborhood: 'HSR Layout',
    mapCoords: { x: 150, y: 145 },
    visualKey: 'photo_asian',
    tagline: 'Blistering wok-hei noodles and crispy chili oil dumplings.',
    items: [
      { name: 'Burnt Garlic Hakka Noodles', description: 'Wok-tossed noodles with crisp vegetables and toasted garlic.', price: 189, isVeg: true, isBestseller: true, category: 'Chinese' },
      { name: 'Schezwan Chicken Fried Rice', description: 'Smoky fried rice tossed in fiery house-made Schezwan chili paste.', price: 229, isVeg: false, isBestseller: true, category: 'Chinese' },
      { name: 'Crispy Honey Chili Potatoes', description: 'Golden potato fingers glazed in sesame honey chili sauce.', price: 169, isVeg: true, category: 'Chinese' },
      { name: 'Pan-Fried Chicken Gyoza (6 pcs)', description: 'Crisp-bottomed dumplings served with chili oil soy dip.', price: 219, isVeg: false, isBestseller: true, category: 'Chinese' },
      { name: 'Kung Pao Paneer Bowl', description: 'Roasted peanuts, bell peppers, and silky chili-soy glaze over rice.', price: 239, isVeg: true, category: 'Chinese' },
      { name: 'Veg Manchurian Gravy', description: 'Crispy vegetable dumplings simmered in garlic-soy broth.', price: 179, isVeg: true, category: 'Chinese' },
      { name: 'Chili Garlic Dim Sum (6 pcs)', description: 'Steamed mushroom & bok choy dumplings topped with crispy chili.', price: 199, isVeg: true, category: 'Chinese' },
      { name: 'Peach Iced Bubble Tea', description: 'Chilled oolong peach tea with chewy tapioca pearls.', price: 149, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
  {
    id: 'sandwich-club',
    name: 'The Sandwich Club',
    cuisineLabel: 'Sandwiches, Salads, Beverages',
    categories: ['Fast Food', 'Beverages'],
    rating: 4.3,
    ratingCount: 860,
    deliveryTimeMinutes: 19,
    priceForTwo: 350,
    discountBadge: '25% OFF',
    isPureVeg: false,
    deliveryFee: 20,
    popularityScore: 79,
    neighborhood: 'MG Road',
    mapCoords: { x: 230, y: 190 },
    visualKey: 'art_sandwich',
    tagline: 'Triple-decker toasted sourdough clubs layered with crunch.',
    items: [
      { name: 'Bombay Masala Grill', description: 'Spiced potato, beetroot, cucumber, green chutney, and melted Amul cheese.', price: 129, isVeg: true, isBestseller: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Smoked Chicken Pesto Club', description: 'Triple-decker sourdough with basil pesto, roast chicken, and cheddar.', price: 199, isVeg: false, isBestseller: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Avocado & Feta Sourdough', description: 'Smashed avocado, crumbled feta, chili flakes, and lemon oil.', price: 219, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Peri-Peri Paneer Panini', description: 'Pressed ciabatta filled with grilled paneer and charred peppers.', price: 169, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Tuna Melt Baguette', description: 'Creamy herbed tuna salad grilled under sharp cheddar.', price: 209, isVeg: false, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Classic Coleslaw & Cheese', description: 'Crunchy creamy slaw between toasted milk bread.', price: 109, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Cold Brew Tonic', description: 'Slow-steeped arabica cold brew over sparkling tonic and orange peel.', price: 139, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
      { name: 'Fudge Brownie Bite', description: 'Warm dark chocolate square.', price: 89, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
    ],
  },
  {
    id: 'midnight-munchies',
    name: 'Midnight Munchies',
    cuisineLabel: 'Burgers, Pizza, Late Night',
    categories: ['Burgers', 'Pizza', 'Fast Food'],
    rating: 4.5,
    ratingCount: 3420,
    deliveryTimeMinutes: 27,
    priceForTwo: 480,
    discountBadge: 'MIDNIGHT20 Valid',
    isPureVeg: false,
    deliveryFee: 25,
    popularityScore: 96,
    neighborhood: 'BTM Layout',
    mapCoords: { x: 170, y: 310 },
    visualKey: 'photo_burger',
    tagline: '2 AM cravings answered with zero judgment and zero actual food.',
    items: [
      { name: '2 AM Double Smash Burger', description: 'Double beef-style or plant patty, double cheddar, crispy onions, secret sauce.', price: 199, isVeg: false, isBestseller: true, category: 'Burgers', visualKey: 'photo_burger' },
      { name: 'Midnight Cheese Burst Pizza', description: 'Molten cheese-filled crust topped with jalapenos and corn.', price: 299, isVeg: true, isBestseller: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Maggi Masala Cheese Bowl', description: 'Street-style spicy noodles topped with molten cheddar.', price: 119, isVeg: true, isBestseller: true, category: 'Street Food', visualKey: 'photo_asian' },
      { name: 'Loaded Peri-Peri Fries Box', description: 'Huge midnight box of fries, cheese sauce, and crispy chicken bits.', price: 189, isVeg: false, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Nutella Waffle Sandwich', description: 'Crisp warm waffle folded over generous Nutella spread.', price: 159, isVeg: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Crispy Chicken Popcorn', description: 'Bite-sized spiced chicken nibbles with garlic dip.', price: 159, isVeg: false, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Oreo Fudge Milkshake', description: 'Crushed Oreos blended thick with chocolate fudge.', price: 139, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Garlic Bread & Dip', description: 'Four toasted garlic slices with cheesy herb dip.', price: 119, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
    ],
  },
  {
    id: 'royal-tandoor',
    name: 'Royal Tandoor',
    cuisineLabel: 'North Indian, Kebabs, Biryani',
    categories: ['North Indian', 'Biryani'],
    rating: 4.6,
    ratingCount: 2890,
    deliveryTimeMinutes: 32,
    priceForTwo: 750,
    discountBadge: '20% OFF up to ₹120',
    isPureVeg: false,
    deliveryFee: 35,
    popularityScore: 91,
    neighborhood: 'Ulsoor',
    mapCoords: { x: 260, y: 140 },
    visualKey: 'art_tandoor',
    tagline: 'Charcoal-kissed kebabs and velvet makhani gravies.',
    items: [
      { name: 'Dal Makhani (Slow Simmered)', description: '24-hour simmered black lentils finished with white butter and cream.', price: 249, isVeg: true, isBestseller: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Tandoori Chicken (Half)', description: 'Yogurt and Kashmiri chili marinated chicken roasted in clay tandoor.', price: 299, isVeg: false, isBestseller: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Paneer Lababdar', description: 'Soft cottage cheese simmered in spiced cashew-tomato gravy.', price: 259, isVeg: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Butter Garlic Naan', description: 'Blistered tandoori flatbread brushed with roasted garlic butter.', price: 69, isVeg: true, isBestseller: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Seekh Kebab Platter', description: 'Juicy minced lamb skewers charred over live coals.', price: 329, isVeg: false, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Laccha Paratha', description: 'Flaky multi-layered whole wheat flatbread.', price: 59, isVeg: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Lucknowi Chicken Biryani', description: 'Subtle rose-water and saffron scented biryani.', price: 289, isVeg: false, category: 'Biryani', visualKey: 'photo_biryani' },
      { name: 'Kesar Rasmalai (2 pcs)', description: 'Chilled saffron-milk soaked cottage cheese dumplings.', price: 119, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
    ],
  },
  {
    id: 'chai-company',
    name: 'The Chai Company',
    cuisineLabel: 'Beverages, Street Food, Snacks',
    categories: ['Beverages', 'Street Food'],
    rating: 4.7,
    ratingCount: 2150,
    deliveryTimeMinutes: 16,
    priceForTwo: 220,
    discountBadge: 'FREE DELIVERY',
    isPureVeg: true,
    deliveryFee: 0,
    popularityScore: 94,
    neighborhood: 'Malleshwaram',
    mapCoords: { x: 245, y: 270 },
    visualKey: 'art_chai',
    tagline: 'Freshly pounded ginger-cardamom kulhad chai and crisp samosas.',
    items: [
      { name: 'Adrak Elaichi Kulhad Chai (Flask)', description: 'Serves 2. Assam CTC brewed slowly with crushed ginger and green cardamom.', price: 119, isVeg: true, isBestseller: true, category: 'Beverages', visualKey: 'art_chai' },
      { name: 'Punjabi Samosa (2 pcs)', description: 'Flaky pastry stuffed with spiced potatoes, peas, and roasted coriander.', price: 69, isVeg: true, isBestseller: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Bun Maska Jam', description: 'Pillowy warm bakery bun slathered with salted butter and fruit jam.', price: 59, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Kesar Badam Milk', description: 'Warm saffron and crushed almond milk.', price: 99, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
      { name: 'Kanda Bhajiya Platter', description: 'Crisp spiced onion fritters with fried green chilies and chutney.', price: 89, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Filter Kaapi Flask', description: 'Traditional South Indian brass-filter decoction coffee.', price: 129, isVeg: true, isBestseller: true, category: 'Beverages', visualKey: 'art_chai' },
      { name: 'Masala Poha Bowl', description: 'Tempered flattened rice topped with crunchy sev and pomegranate.', price: 89, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Iced Peach Green Tea', description: 'Crisp chilled green tea infused with ripe peach.', price: 99, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'seoul-kitchen',
    name: 'Seoul Kitchen',
    cuisineLabel: 'Korean, Asian, Fried Chicken',
    categories: ['Chinese', 'Fast Food'],
    rating: 4.6,
    ratingCount: 1640,
    deliveryTimeMinutes: 30,
    priceForTwo: 700,
    discountBadge: '30% OFF up to ₹140',
    isPureVeg: false,
    deliveryFee: 35,
    popularityScore: 90,
    neighborhood: 'Indiranagar 100ft',
    mapCoords: { x: 280, y: 215 },
    visualKey: 'photo_asian',
    tagline: 'Double-fried Yangnyeom wings, kimchi bowls, and chewy tteokbokki.',
    items: [
      { name: 'Yangnyeom Korean Fried Chicken', description: 'Crispy double-fried chicken coated in sticky sweet-spicy gochujang glaze.', price: 299, isVeg: false, isBestseller: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Kimchi Jjigae Ramyeon', description: 'Rich aged kimchi broth with bouncy noodles, tofu, and scallions.', price: 269, isVeg: true, isBestseller: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Cheesy Tteokbokki', description: 'Chewy rice cakes simmered in fiery chili sauce topped with melted mozzarella.', price: 239, isVeg: true, category: 'Street Food', visualKey: 'photo_asian' },
      { name: 'Bibimbap Veg Bowl', description: 'Steamed rice topped with seasoned veggies, gochujang, and sesame oil.', price: 259, isVeg: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Soy Garlic Crispy Wings', description: 'Glazed wings dusted with toasted sesame seeds.', price: 279, isVeg: false, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Crispy Corn Dog', description: 'Mozzarella & savory dog dipped in panko batter with sugar-mustard drizzle.', price: 169, isVeg: false, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Mandu Steamed Dumplings', description: 'Glass noodle & chive dumplings with sesame soy dip.', price: 189, isVeg: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Matcha Cream Latte', description: 'Ceremonial matcha whisked over chilled oat milk.', price: 159, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
  {
    id: 'fry-nation',
    name: 'Fry Nation',
    cuisineLabel: 'Fast Food, Fries, Loaded Bowls',
    categories: ['Fast Food', 'Street Food'],
    rating: 4.2,
    ratingCount: 1120,
    deliveryTimeMinutes: 18,
    priceForTwo: 320,
    discountBadge: '50% OFF',
    isPureVeg: true,
    deliveryFee: 15,
    popularityScore: 80,
    neighborhood: 'Marathahalli',
    mapCoords: { x: 115, y: 245 },
    visualKey: 'art_fries',
    tagline: 'Pure vegetarian crunch laboratory dedicated to the humble potato.',
    items: [
      { name: 'Truffle Parmesan Fries', description: 'Hand-cut fries tossed in white truffle oil and aged vegetarian parmesan.', price: 149, isVeg: true, isBestseller: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Chili Cheese Fries Bucket', description: 'Crisp crinkle fries drowned in jalapeno queso and smoky paprika.', price: 169, isVeg: true, isBestseller: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Crispy Onion Rings', description: 'Beer-batter style golden rings with smoky chipotle dip.', price: 119, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Veggie Corn Nuggets', description: 'Creamy sweet corn and herb nuggets fried crisp.', price: 109, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Potato Wedges & Sour Cream', description: 'Seasoned thick-cut wedges with chive dip.', price: 129, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Spicy Schezwan Twister Fries', description: 'Spiral fries tossed in tangy Schezwan glaze.', price: 139, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Cheese Corn Samosa Bites', description: 'Crisp mini triangles bursting with sweet corn and mozzarella.', price: 119, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Classic Cold Coffee', description: 'Blended iced coffee with vanilla scoop.', price: 119, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
  {
    id: 'sweet-tooth-studio',
    name: 'Sweet Tooth Studio',
    cuisineLabel: 'Desserts, Pastries, Chocolates',
    categories: ['Desserts', 'Ice Cream'],
    rating: 4.7,
    ratingCount: 1540,
    deliveryTimeMinutes: 25,
    priceForTwo: 500,
    discountBadge: '20% OFF',
    isPureVeg: true,
    deliveryFee: 25,
    popularityScore: 88,
    neighborhood: 'Frazer Town',
    mapCoords: { x: 295, y: 125 },
    visualKey: 'photo_dessert',
    tagline: 'Handcrafted entremets, macarons, and midnight chocolate cravings.',
    items: [
      { name: 'Belgian Truffle Pastry', description: 'Three-layer chocolate sponge coated in glossy dark ganache.', price: 169, isVeg: true, isBestseller: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Red Velvet Jar Cake', description: 'Whipped cream cheese frosting layered with crimson velvet sponge.', price: 199, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Assorted French Macarons (6 pcs)', description: 'Salted caramel, pistachio, raspberry, and dark chocolate.', price: 329, isVeg: true, isBestseller: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Lotus Biscoff Cheesecake Slice', description: 'No-bake creamy cheesecake over spiced caramel biscuit crust.', price: 229, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Strawberry Cream Waffle', description: 'Crisp Belgian waffle with whipped cream and fresh berries.', price: 189, isVeg: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Roasted Almond Gelato Cup', description: 'Silky toasted almond gelato with dark chocolate shards.', price: 149, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Blueberry Muffin Duo', description: 'Tender butter muffins bursting with wild blueberries.', price: 139, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Signature Hot Chocolate', description: 'Thick melted couverture chocolate with toasted marshmallows.', price: 149, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'grill-house',
    name: 'Grill House',
    cuisineLabel: 'Grills, Burgers, Steaks',
    categories: ['Burgers', 'North Indian', 'Fast Food'],
    rating: 4.4,
    ratingCount: 1380,
    deliveryTimeMinutes: 31,
    priceForTwo: 800,
    discountBadge: 'FLAT ₹150 OFF',
    isPureVeg: false,
    deliveryFee: 35,
    popularityScore: 86,
    neighborhood: 'Whitefield',
    mapCoords: { x: 315, y: 270 },
    visualKey: 'photo_burger',
    tagline: 'Flame-charred skewers, herb steaks, and smoky brioche burgers.',
    items: [
      { name: 'Peri-Peri Grilled Chicken Plate', description: 'Half herb-marinated grilled chicken with garlic mash and charred corn.', price: 349, isVeg: false, isBestseller: true, category: 'Fast Food', visualKey: 'art_tandoor' },
      { name: 'Smokehouse BBQ Burger', description: 'Flame-grilled patty, smoky cheddar, crisp onion straws.', price: 229, isVeg: false, isBestseller: true, category: 'Burgers', visualKey: 'photo_burger' },
      { name: 'Charred Cottage Cheese Steak', description: 'Herb-crusted paneer steak in peppercorn jus with buttered veggies.', price: 279, isVeg: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Garlic Butter Herb Chicken', description: 'Pan-seared chicken breast in rosemary lemon butter.', price: 319, isVeg: false, category: 'Fast Food', visualKey: 'art_tandoor' },
      { name: 'Crispy Cajun Potato Skins', description: 'Loaded with cheddar, scallions, and sour cream.', price: 159, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Grilled Halloumi Burger', description: 'Charred halloumi with roasted red pepper relish.', price: 249, isVeg: true, category: 'Burgers', visualKey: 'photo_burger' },
      { name: 'Smoky Corn Ribs', description: 'Curled sweet corn ribs dusted with smoked paprika butter.', price: 139, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Classic Ginger Ale Fizz', description: 'Zesty house-brewed ginger cooler.', price: 99, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'dosa-junction',
    name: 'Dosa Junction',
    cuisineLabel: 'South Indian, Dosa, Idli',
    categories: ['South Indian', 'Beverages'],
    rating: 4.8,
    ratingCount: 5120,
    deliveryTimeMinutes: 17,
    priceForTwo: 250,
    discountBadge: '20% OFF',
    isPureVeg: true,
    deliveryFee: 15,
    popularityScore: 99,
    neighborhood: 'Basavanagudi',
    mapCoords: { x: 185, y: 110 },
    visualKey: 'art_dosa',
    tagline: 'Paper-thin ghee roast dosas and cloud-soft mallige idlis.',
    items: [
      { name: 'Mysore Masala Ghee Dosa', description: 'Crisp fermented crepe smeared with fiery red garlic chutney and potato palya.', price: 119, isVeg: true, isBestseller: true, category: 'South Indian', visualKey: 'art_dosa' },
      { name: 'Benne Masala Dosa', description: 'Golden butter-roasted crisp dosa served with coconut chutney and sambar.', price: 129, isVeg: true, isBestseller: true, category: 'South Indian', visualKey: 'art_dosa' },
      { name: 'Ghee Podi Thatte Idli (2 pcs)', description: 'Steamed plate idlis drenched in clarified butter and spiced gun-powder.', price: 99, isVeg: true, isBestseller: true, category: 'South Indian', visualKey: 'art_dosa' },
      { name: 'Crispy Medu Vada (3 pcs)', description: 'Golden lentil doughnuts with crisp crust and fluffy center.', price: 89, isVeg: true, category: 'South Indian', visualKey: 'art_dosa' },
      { name: 'Rava Onion Dosa', description: 'Lacy semolina crepe studded with caramelized onions and green chili.', price: 125, isVeg: true, category: 'South Indian', visualKey: 'art_dosa' },
      { name: 'Bisi Bele Bath Bowl', description: 'Warm spiced lentil-rice comfort dish topped with crispy boondi.', price: 109, isVeg: true, category: 'South Indian', visualKey: 'art_dosa' },
      { name: 'Kesari Bath', description: 'Warm saffron-infused semolina sweet with roasted cashews.', price: 69, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Strong Filter Coffee', description: 'Frothy brass-tumbler filter kaapi.', price: 49, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'ramen-room',
    name: 'The Ramen Room',
    cuisineLabel: 'Japanese, Ramen, Chinese',
    categories: ['Chinese'],
    rating: 4.7,
    ratingCount: 1890,
    deliveryTimeMinutes: 29,
    priceForTwo: 720,
    discountBadge: '25% OFF up to ₹150',
    isPureVeg: false,
    deliveryFee: 30,
    popularityScore: 92,
    neighborhood: '12th Main Indiranagar',
    mapCoords: { x: 270, y: 175 },
    visualKey: 'photo_asian',
    tagline: '18-hour simmered imaginary broths and springy alkaline noodles.',
    items: [
      { name: 'Tonkotsu Chashu Ramen', description: 'Velvety rich broth, charred pork or chicken chashu, ajitama egg, and nori.', price: 349, isVeg: false, isBestseller: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Spicy Miso Veg Ramen', description: 'Red miso sesame tare broth with crispy tofu, corn, and wood-ear mushrooms.', price: 299, isVeg: true, isBestseller: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Tantanmen Chili Sesame Ramen', description: 'Creamy nutty chili broth with scallions and bok choy.', price: 329, isVeg: false, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Crispy Pork/Chicken Gyoza', description: 'Pan-seared dumplings with yuzu ponzu dipping sauce.', price: 219, isVeg: false, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Edamame Truffle Salt', description: 'Steamed edamame pods tossed in sea salt and truffle essence.', price: 169, isVeg: true, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Katsu Curry Donburi', description: 'Crisp panko cutlet over steamed Japanese rice with aromatic curry.', price: 329, isVeg: false, category: 'Chinese', visualKey: 'photo_asian' },
      { name: 'Yuzu Sparkling Lemonade', description: 'Bright Japanese citrus soda.', price: 119, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
      { name: 'Mochi Ice Cream Duo', description: 'Sweet rice dough wrapped around strawberry and matcha gelato.', price: 179, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
    ],
  },
  {
    id: 'cloud-nine-desserts',
    name: 'Cloud Nine Desserts',
    cuisineLabel: 'Ice Cream, Sundaes, Desserts',
    categories: ['Ice Cream', 'Desserts'],
    rating: 4.6,
    ratingCount: 1470,
    deliveryTimeMinutes: 21,
    priceForTwo: 380,
    discountBadge: 'BUY 1 GET 1',
    isPureVeg: true,
    deliveryFee: 20,
    popularityScore: 87,
    neighborhood: 'Richmond Town',
    mapCoords: { x: 220, y: 315 },
    visualKey: 'art_icecream',
    tagline: 'Velvety gelatos and nostalgic hot fudge sundaes.',
    items: [
      { name: 'Hot Fudge Brownie Sundae', description: 'Warm chocolate brownie under two vanilla bean scoops and hot fudge.', price: 189, isVeg: true, isBestseller: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Belgian Dark Chocolate Tub (500ml)', description: 'Intense 65% dark cocoa gelato churned ultra-smooth.', price: 299, isVeg: true, isBestseller: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Roasted Strawberry & Cream Scoop', description: 'Fresh Mahabaleshwar strawberry compote swirled into sweet cream.', price: 139, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Salted Butterscotch Crunch', description: 'Caramelized butterscotch ice cream with praline brittle.', price: 149, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Mango Alphonso Sorbet', description: 'Dairy-free pure Alphonso mango sorbet.', price: 149, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Waffle Cone Trio Box', description: 'Three hand-rolled waffle cones with sprinkles and fudge dip.', price: 219, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Tiramisu Gelato Cake', description: 'Layered coffee gelato sponge.', price: 249, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
      { name: 'Cold Brew Float', description: 'Iced espresso topped with a scoop of sweet cream.', price: 149, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
  {
    id: 'shawarma-spot',
    name: 'The Shawarma Spot',
    cuisineLabel: 'Lebanese, Rolls, Street Food',
    categories: ['Street Food', 'Fast Food'],
    rating: 4.5,
    ratingCount: 2340,
    deliveryTimeMinutes: 22,
    priceForTwo: 360,
    discountBadge: '30% OFF',
    isPureVeg: false,
    deliveryFee: 20,
    popularityScore: 90,
    neighborhood: 'Kammanahalli',
    mapCoords: { x: 300, y: 185 },
    visualKey: 'art_shawarma',
    tagline: 'Slow-roasted vertical spits wrapped with garlicky toum.',
    items: [
      { name: 'Classic Chicken Shawarma Roll', description: 'Charred rotisserie chicken, crispy fries, pickles, and whipped toum in pita.', price: 149, isVeg: false, isBestseller: true, category: 'Street Food', visualKey: 'art_shawarma' },
      { name: 'Spicy Lebanese Peri Shawarma', description: 'Extra meat, harissa chili paste, and garlic sauce in kuboos.', price: 179, isVeg: false, isBestseller: true, category: 'Street Food', visualKey: 'art_shawarma' },
      { name: 'Crispy Falafel Wrap', description: 'Herb chickpea fritters, creamy hummus, tahini, and pickled turnips.', price: 139, isVeg: true, category: 'Street Food', visualKey: 'art_shawarma' },
      { name: 'Loaded Shawarma Rice Platter', description: 'Spiced yellow rice topped with shaved chicken, hummus, and pita.', price: 239, isVeg: false, category: 'Fast Food', visualKey: 'art_shawarma' },
      { name: 'Classic Hummus & Warm Pita', description: 'Velvety olive-oil drizzled chickpea hummus with two warm pitas.', price: 129, isVeg: true, category: 'Street Food', visualKey: 'art_shawarma' },
      { name: 'Cheese Loaded Paneer Wrap', description: 'Tandoori spiced paneer wrapped with garlic mayo and fries.', price: 159, isVeg: true, category: 'Street Food', visualKey: 'art_shawarma' },
      { name: 'Zaatar Fries', description: 'Crisp fries dusted with Lebanese thyme and sumac.', price: 109, isVeg: true, category: 'Fast Food', visualKey: 'art_fries' },
      { name: 'Mint Laban Cooler', description: 'Chilled salted yogurt drink with fresh mint.', price: 79, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'butter-chicken-co',
    name: 'Butter Chicken Co.',
    cuisineLabel: 'North Indian, Curries, Naan',
    categories: ['North Indian', 'Biryani'],
    rating: 4.7,
    ratingCount: 3650,
    deliveryTimeMinutes: 27,
    priceForTwo: 650,
    discountBadge: '40% OFF up to ₹120',
    isPureVeg: false,
    deliveryFee: 30,
    popularityScore: 96,
    neighborhood: 'Koramangala 5th Block',
    mapCoords: { x: 135, y: 165 },
    visualKey: 'art_tandoor',
    tagline: 'Velvety Delhi-6 style tomato makhani gravy and flaky naans.',
    items: [
      { name: 'Signature Old Delhi Butter Chicken', description: 'Charcoal-grilled chicken tikka simmered in silky fenugreek tomato butter gravy.', price: 329, isVeg: false, isBestseller: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Paneer Butter Masala', description: 'Soft malai paneer cubes in rich spiced cashew-tomato makhani.', price: 279, isVeg: true, isBestseller: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Butter Chicken & Garlic Naan Bowl', description: 'Single-serve comfort bowl with two butter garlic naan slices.', price: 269, isVeg: false, isBestseller: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Amritsari Chole & Kulcha', description: 'Tangy spiced chickpeas paired with stuffed aloo kulcha.', price: 199, isVeg: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Jeera Basmati Rice', description: 'Fluffy cumin-tempered long-grain rice.', price: 129, isVeg: true, category: 'North Indian', visualKey: 'photo_biryani' },
      { name: 'Tandoori Butter Naan (2 pcs)', description: 'Soft blistered naan brushed with salted butter.', price: 99, isVeg: true, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Murgh Malai Tikka', description: 'Creamy cardamom-marinated chicken skewers.', price: 289, isVeg: false, category: 'North Indian', visualKey: 'art_tandoor' },
      { name: 'Sweet Mango Lassi', description: 'Thick churned yogurt blended with Alphonso mango pulp.', price: 99, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
  {
    id: 'urban-pizzeria',
    name: 'Urban Pizzeria',
    cuisineLabel: 'Pizza, Gourmet Crusts, Pasta',
    categories: ['Pizza', 'Fast Food'],
    rating: 4.5,
    ratingCount: 1680,
    deliveryTimeMinutes: 25,
    priceForTwo: 580,
    discountBadge: '50% OFF up to ₹100',
    isPureVeg: true,
    deliveryFee: 25,
    popularityScore: 88,
    neighborhood: 'JP Nagar',
    mapCoords: { x: 265, y: 330 },
    visualKey: 'photo_pizza',
    tagline: 'All-vegetarian artisan pies with bold seasonal toppings.',
    items: [
      { name: 'Margherita Classico', description: 'Crushed plum tomatoes, fresh mozzarella di bufala, and sweet basil.', price: 219, isVeg: true, isBestseller: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Truffle Wild Mushroom Pizza', description: 'Roasted portobello, caramelized onions, thyme, and truffle cream.', price: 349, isVeg: true, isBestseller: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Spicy Peri Paneer Pizza', description: 'Charred peri-peri paneer, red jalapenos, and mozzarella.', price: 319, isVeg: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Pesto Burrata Pie', description: 'Basil pesto base topped with fresh creamy burrata.', price: 369, isVeg: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Garden Veggie Supreme', description: 'Olives, bell peppers, sweet corn, baby spinach, and feta.', price: 289, isVeg: true, category: 'Pizza', visualKey: 'photo_pizza' },
      { name: 'Cheesy Jalapeno Garlic Bread', description: 'Four thick slices baked under molten cheddar.', price: 149, isVeg: true, category: 'Fast Food', visualKey: 'art_sandwich' },
      { name: 'Penne Pesto Cream', description: 'Rich basil cream pasta with roasted cherry tomatoes.', price: 259, isVeg: true, category: 'Fast Food', visualKey: 'art_pasta' },
      { name: 'Sparkling Peach Cooler', description: 'Chilled sparkling peach fizz.', price: 99, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'milkshake-bar',
    name: 'The Milkshake Bar',
    cuisineLabel: 'Beverages, Shakes, Ice Cream',
    categories: ['Beverages', 'Ice Cream', 'Desserts'],
    rating: 4.6,
    ratingCount: 1590,
    deliveryTimeMinutes: 19,
    priceForTwo: 340,
    discountBadge: 'FREE DELIVERY',
    isPureVeg: true,
    deliveryFee: 0,
    popularityScore: 85,
    neighborhood: 'Cunningham Road',
    mapCoords: { x: 200, y: 140 },
    visualKey: 'art_milkshake',
    tagline: 'Ridiculously thick spun shakes served in collectible glass jars.',
    items: [
      { name: 'Belgian Chocolate Fudge Shake', description: 'Triple-chocolate ice cream spun with dark cocoa fudge.', price: 149, isVeg: true, isBestseller: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Lotus Biscoff Caramel Shake', description: 'Cookie butter blended with vanilla gelato and caramel drizzle.', price: 169, isVeg: true, isBestseller: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Oreo Crumble Thickshake', description: 'Cookies and cream blended thick with chocolate whip.', price: 139, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Strawberry Cheesecake Shake', description: 'Fresh berries blended with cream cheese and graham crumble.', price: 159, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Nutella Ferrero Shake', description: 'Roasted hazelnut chocolate shake topped with wafer crunch.', price: 189, isVeg: true, isBestseller: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Classic Cold Coffee Frappe', description: 'Double espresso shot blended with milk and ice cream.', price: 129, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
      { name: 'Salted Caramel Ice Cream Jar', description: 'Two generous scoops with caramel brittle.', price: 139, isVeg: true, category: 'Ice Cream', visualKey: 'art_icecream' },
      { name: 'Warm Choco Chip Cookie', description: 'Soft-baked gooey chocolate chunk cookie.', price: 79, isVeg: true, category: 'Desserts', visualKey: 'photo_dessert' },
    ],
  },
  {
    id: 'street-eats',
    name: 'Street Eats',
    cuisineLabel: 'Street Food, Chaat, Pav Bhaji',
    categories: ['Street Food', 'Fast Food'],
    rating: 4.5,
    ratingCount: 2980,
    deliveryTimeMinutes: 20,
    priceForTwo: 260,
    discountBadge: '30% OFF',
    isPureVeg: true,
    deliveryFee: 15,
    popularityScore: 93,
    neighborhood: 'VV Puram',
    mapCoords: { x: 145, y: 270 },
    visualKey: 'art_streetfood',
    tagline: 'Mumbai-style butter pav bhaji, crunchy chaats, and fiery vada pav.',
    items: [
      { name: 'Bombay Butter Pav Bhaji', description: 'Mashed spiced vegetable bhaji topped with generous butter and two toasted pavs.', price: 139, isVeg: true, isBestseller: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Classic Vada Pav (2 pcs)', description: 'Crisp spiced potato vada in soft ladi pav with dry garlic chutney.', price: 79, isVeg: true, isBestseller: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Dahi Puri Chaat', description: 'Crisp puris filled with spiced potatoes, chilled sweet yogurt, and tamarind.', price: 99, isVeg: true, isBestseller: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Pani Puri DIY Party Kit', description: '30 crisp puris with spicy mint pani, sweet tamarind, and ragda.', price: 129, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Samosa Ragda Chaat', description: 'Crushed samosas topped with hot white pea curry and sev.', price: 109, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Cheese Tawa Pulao', description: 'Spicy Mumbai street rice tossed with pav bhaji masala and cheese.', price: 159, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Crispy Kachori (2 pcs)', description: 'Flaky lentil-stuffed kachoris with tamarind chutney.', price: 79, isVeg: true, category: 'Street Food', visualKey: 'art_streetfood' },
      { name: 'Masala Nimbu Soda', description: 'Sparkling salted cumin lemonade.', price: 59, isVeg: true, category: 'Beverages', visualKey: 'art_chai' },
    ],
  },
  {
    id: 'pancake-project',
    name: 'The Pancake Project',
    cuisineLabel: 'Pancakes, Waffles, Desserts',
    categories: ['Desserts', 'Beverages'],
    rating: 4.7,
    ratingCount: 1310,
    deliveryTimeMinutes: 23,
    priceForTwo: 420,
    discountBadge: '20% OFF up to ₹80',
    isPureVeg: true,
    deliveryFee: 20,
    popularityScore: 87,
    neighborhood: 'Cooke Town',
    mapCoords: { x: 285, y: 295 },
    visualKey: 'art_pancake',
    tagline: 'Fluffy Japanese souffle pancakes and golden maple stacks.',
    items: [
      { name: 'Classic Maple Butter Stack', description: 'Three fluffy buttermilk pancakes with whipped honey butter and maple syrup.', price: 179, isVeg: true, isBestseller: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Nutella Berry Souffle Pancakes', description: 'Jiggly airy pancakes layered with Nutella and fresh strawberries.', price: 239, isVeg: true, isBestseller: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Dark Chocolate Chip Mini Pancakes (12 pcs)', description: 'Bite-sized pancakes drizzled with warm Belgian chocolate.', price: 169, isVeg: true, isBestseller: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Lotus Biscoff Stack', description: 'Warm pancakes topped with melted Biscoff spread and cookie crumble.', price: 219, isVeg: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Blueberry Lemon Ricotta Stack', description: 'Light ricotta pancakes with warm blueberry compote.', price: 209, isVeg: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Crispy Belgian Waffle', description: 'Deep-pocketed waffle with vanilla gelato and chocolate sauce.', price: 189, isVeg: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Caramelized Banana Crepe', description: 'Thin French crepe folded with caramel bananas.', price: 169, isVeg: true, category: 'Desserts', visualKey: 'art_pancake' },
      { name: 'Iced Caramel Macchiato', description: 'Chilled espresso layered with milk and salted caramel.', price: 139, isVeg: true, category: 'Beverages', visualKey: 'art_milkshake' },
    ],
  },
];

export const RESTAURANTS: Restaurant[] = RESTAURANT_SEEDS.map((seed) => ({
  id: seed.id,
  slug: seed.id,
  name: seed.name,
  cuisineLabel: seed.cuisineLabel,
  categories: seed.categories,
  rating: seed.rating,
  ratingCount: seed.ratingCount,
  deliveryTimeMinutes: seed.deliveryTimeMinutes,
  priceForTwo: seed.priceForTwo,
  discountBadge: seed.discountBadge,
  isPureVeg: seed.isPureVeg,
  deliveryFee: seed.deliveryFee,
  popularityScore: seed.popularityScore,
  neighborhood: seed.neighborhood,
  mapCoords: seed.mapCoords,
  visualKey: seed.visualKey,
  tagline: seed.tagline,
  menu: buildMenu(seed.id, seed.visualKey, seed.items),
}));

export function getRestaurantById(id: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.id === id || r.slug === id);
}

export function getMenuItemById(
  restaurantId: string,
  itemId: string
): { restaurant: Restaurant; item: MenuItem } | undefined {
  const restaurant = getRestaurantById(restaurantId);
  if (!restaurant) return undefined;
  const item = restaurant.menu.find((m) => m.id === itemId);
  if (!item) return undefined;
  return { restaurant, item };
}

export function filterAndSortRestaurants(
  restaurants: Restaurant[],
  filters: RestaurantFilters,
  sort: RestaurantSort
): Restaurant[] {
  const filtered = restaurants.filter((r) => {
    if (filters.minRating !== null && r.rating < filters.minRating) return false;
    if (
      filters.maxDeliveryTime !== null &&
      r.deliveryTimeMinutes > filters.maxDeliveryTime
    )
      return false;
    if (filters.pureVegOnly && !r.isPureVeg) return false;
    if (filters.offersOnly && !r.discountBadge) return false;
    if (filters.cuisine !== 'All' && !r.categories.includes(filters.cuisine))
      return false;

    if (filters.priceBucket === 'budget' && r.priceForTwo > 350) return false;
    if (
      filters.priceBucket === 'mid' &&
      (r.priceForTwo <= 350 || r.priceForTwo > 600)
    )
      return false;
    if (filters.priceBucket === 'premium' && r.priceForTwo <= 600) return false;

    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
      break;
    case 'delivery_time':
      sorted.sort((a, b) => a.deliveryTimeMinutes - b.deliveryTimeMinutes);
      break;
    case 'price_low':
      sorted.sort((a, b) => a.priceForTwo - b.priceForTwo);
      break;
    case 'price_high':
      sorted.sort((a, b) => b.priceForTwo - a.priceForTwo);
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => b.popularityScore - a.popularityScore);
      break;
  }
  return sorted;
}

export function searchCatalog(query: string): {
  restaurants: Restaurant[];
  dishes: { restaurant: Restaurant; item: MenuItem }[];
  categories: FoodCategory[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { restaurants: [], dishes: [], categories: [] };
  }

  const restaurants = RESTAURANTS.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.cuisineLabel.toLowerCase().includes(q) ||
      r.categories.some((c) => c.toLowerCase().includes(q)) ||
      r.neighborhood.toLowerCase().includes(q)
  );

  const dishes: { restaurant: Restaurant; item: MenuItem }[] = [];
  for (const r of RESTAURANTS) {
    for (const item of r.menu) {
      if (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      ) {
        dishes.push({ restaurant: r, item });
      }
    }
  }

  const categories = FOOD_CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) || q.includes(c.name.toLowerCase())
  );

  return { restaurants, dishes, categories };
}
