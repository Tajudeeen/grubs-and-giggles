import type { CartItem } from "@/lib/cart";

export type MenuProduct = Omit<CartItem, "quantity"> & {
  category: "Brunch" | "Mains" | "Sides" | "Desserts" | "Drinks";
  description: string;
};

// Verified dishes and prices are taken from the business's public Instagram posts.
// Other entries remain preview concepts and must be confirmed by the owner.
export const menuItems: MenuProduct[] = [
  {
    slug: "sunny-brunch-board",
    name: "Sunny brunch board",
    category: "Brunch",
    description: "A bright brunch spread with fluffy pancakes, fresh fruit and a little something sweet. Preview concept, final ingredients to be confirmed.",
    price: 8500,
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "morning-egg-toast",
    name: "Morning egg toast",
    category: "Brunch",
    description: "Golden toast topped with soft eggs, herbs and a fresh side. Preview concept, final ingredients to be confirmed.",
    price: 6500,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "berry-french-toast",
    name: "Berry French toast",
    category: "Brunch",
    description: "Thick-cut French toast with berries and a light drizzle. Preview concept, final ingredients to be confirmed.",
    price: 7500,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "steamed-rice-beef-plantain",
    name: "Steamed rice, shredded beef sauce & plantain",
    category: "Mains",
    description: "A Grubs & Giggles menu feature shown on the business's Instagram. Listed there at ₦10,000. Confirm current availability and price before launch.",
    price: 10000,
    image: "https://scontent-atl3-2.cdninstagram.com/v/t51.82787-15/878067955_18218753287347947_5172015668791421326_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&_nc_map=urlgen_bucketless&ig_cache_key=NDAxOTA4NjI2Mzc5NTEyMTMxNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTA4OC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=33sJrXeg18oQ7kNvwEvvw0A&_nc_oc=AdqO_jpFi_luzlIwW70VP2fP3TJWpDaybAMHezb1GxvygiQ-lo5eaMuMipSodhP5x34&_nc_zt=23&_nc_ht=scontent-atl3-2.cdninstagram.com&_nc_gid=AjUEs4gThonUhGz97aJ6Mg&_nc_ss=7bb8c&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQXQdT0-jfN3USPbTzn6m-vzrcJPRYdu4yTnTX-z3wJing&oe=6B150EC5"
  },
  {
    slug: "grubs-loaded-fries",
    name: "Grubs Loaded Fries",
    category: "Sides",
    description: "Crispy fries topped with grilled chicken, melted cheese, fresh vegetables and Grubs Special Sauce. Listed by the business at ₦15,000. Confirm current availability and price before launch.",
    price: 15000,
    image: "https://scontent-lga3-3.cdninstagram.com/v/t51.82787-15/853672350_18216098938347947_254675743420415503_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ig_cache_key=NDAxMDk1NTE2NDE4Mjg2NzkzOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMjAxNi5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=M4L7fJW7T-UQ7kNvwEI_rfD&_nc_oc=Adpjwgdv6iTsnc8GYaahT6knlcl8XQYS8ebKIQSPHfCdds0uxMqXYu_3K6iziTtkPlU&_nc_zt=23&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_gid=2WXNy_7zXoLya0P_SbIQ9A&_nc_ss=7bb8c&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQVOefbpZ8E2A5jprVZJ4b9qguT42iNcAw7Q7ernPducFw&oe=6B1522B2"
  },
  {
    slug: "jollof-party-bowl",
    name: "Jollof party bowl",
    category: "Mains",
    description: "A generous serving of smoky-style jollof rice with a choice-style protein pairing. Preview concept, final ingredients to be confirmed.",
    price: 8500,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "little-something",
    name: "Little something",
    category: "Sides",
    description: "A small extra to round out your plate. Preview concept, final ingredients to be confirmed.",
    price: 3000,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "golden-plantain",
    name: "Golden plantain",
    category: "Sides",
    description: "Sweet, golden slices with a crisp edge. Preview concept, final ingredients to be confirmed.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "seasoned-fries",
    name: "Seasoned fries",
    category: "Sides",
    description: "Crisp potato fries with a house-style seasoning concept. Preview concept, final ingredients to be confirmed.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "sweet-finish",
    name: "Sweet finish",
    category: "Desserts",
    description: "A little sweet ending for the table. Preview concept, final ingredients to be confirmed.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "chocolate-fudge-cake",
    name: "Chocolate fudge cake",
    category: "Desserts",
    description: "A rich chocolate cake slice for the serious sweet tooth. Preview concept, final ingredients to be confirmed.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "berry-yoghurt-cup",
    name: "Berry yoghurt cup",
    category: "Desserts",
    description: "A cool layered cup with yoghurt and fruit. Preview concept, final ingredients to be confirmed.",
    price: 4000,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "cool-down",
    name: "Cool down",
    category: "Drinks",
    description: "A refreshing cold drink to go with your meal. Preview concept, final ingredients to be confirmed.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "fresh-zobo",
    name: "Fresh zobo",
    category: "Drinks",
    description: "A chilled hibiscus drink concept with a bright, fruity finish. Preview concept, final ingredients to be confirmed.",
    price: 2000,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "citrus-lemonade",
    name: "Citrus lemonade",
    category: "Drinks",
    description: "A crisp citrus cooler for a sunny afternoon. Preview concept, final ingredients to be confirmed.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1200&q=85"
  }
];
