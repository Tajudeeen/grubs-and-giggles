import type { CartItem } from "@/lib/cart";

export type MenuProduct = Omit<CartItem, "quantity"> & {
  category: "Brunch" | "Mains" | "Sides" | "Desserts" | "Drinks";
  description: string;
};

// Illustrative menu content and prices for the website preview. Owner approval is required.
export const menuItems: MenuProduct[] = [
  {
    "slug": "sunny-brunch-board",
    "name": "Sunny brunch board",
    "category": "Brunch",
    "description": "A bright brunch spread with fluffy pancakes, fresh fruit and a little something sweet. Sample description and ingredients for preview only.",
    "price": 8500,
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "morning-egg-toast",
    "name": "Morning egg toast",
    "category": "Brunch",
    "description": "Golden toast topped with soft eggs, herbs and a fresh side. Sample concept, final ingredients to be confirmed.",
    "price": 6500,
    "image": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "berry-french-toast",
    "name": "Berry French toast",
    "category": "Brunch",
    "description": "Thick-cut French toast with berries and a light drizzle. Sample concept, final ingredients to be confirmed.",
    "price": 7500,
    "image": "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "garden-fresh-bowl",
    "name": "Garden fresh bowl",
    "category": "Mains",
    "description": "A colourful bowl of greens, grains and fresh toppings. Sample concept, final ingredients to be confirmed.",
    "price": 6500,
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "comfort-food-plate",
    "name": "Comfort food plate",
    "category": "Mains",
    "description": "A hearty plate made for a satisfying lunch or dinner. Sample concept, final ingredients to be confirmed.",
    "price": 9000,
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "jollof-party-bowl",
    "name": "Jollof party bowl",
    "category": "Mains",
    "description": "A generous serving of smoky-style jollof rice with a choice-style protein pairing. Sample concept, final ingredients to be confirmed.",
    "price": 8500,
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "little-something",
    "name": "Little something",
    "category": "Sides",
    "description": "A small extra to round out your plate. Sample concept, final ingredients to be confirmed.",
    "price": 3000,
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "golden-plantain",
    "name": "Golden plantain",
    "category": "Sides",
    "description": "Sweet, golden slices with a crisp edge. Sample concept, final ingredients to be confirmed.",
    "price": 2500,
    "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "seasoned-fries",
    "name": "Seasoned fries",
    "category": "Sides",
    "description": "Crisp potato fries with a house-style seasoning concept. Sample concept, final ingredients to be confirmed.",
    "price": 2500,
    "image": "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "sweet-finish",
    "name": "Sweet finish",
    "category": "Desserts",
    "description": "A little sweet ending for the table. Sample concept, final ingredients to be confirmed.",
    "price": 4500,
    "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "chocolate-fudge-cake",
    "name": "Chocolate fudge cake",
    "category": "Desserts",
    "description": "A rich chocolate cake slice for the serious sweet tooth. Sample concept, final ingredients to be confirmed.",
    "price": 5000,
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "berry-yoghurt-cup",
    "name": "Berry yoghurt cup",
    "category": "Desserts",
    "description": "A cool layered cup with yoghurt and fruit. Sample concept, final ingredients to be confirmed.",
    "price": 4000,
    "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "cool-down",
    "name": "Cool down",
    "category": "Drinks",
    "description": "A refreshing cold drink to go with your meal. Sample concept, final ingredients to be confirmed.",
    "price": 2500,
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "fresh-zobo",
    "name": "Fresh zobo",
    "category": "Drinks",
    "description": "A chilled hibiscus drink concept with a bright, fruity finish. Sample concept, final ingredients to be confirmed.",
    "price": 2000,
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd47?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "slug": "citrus-lemonade",
    "name": "Citrus lemonade",
    "category": "Drinks",
    "description": "A crisp citrus cooler for a sunny afternoon. Sample concept, final ingredients to be confirmed.",
    "price": 2500,
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd47?auto=format&fit=crop&w=1200&q=85"
  }
];
