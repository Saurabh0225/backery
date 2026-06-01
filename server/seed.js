import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const products = [
  // Cakes
  {
    id: "cake-1",
    name: "Midnight Chocolate Fudge Cake",
    category: "cakes",
    price: 950,
    description: "Decadent dark chocolate layers smothered in rich fudge ganache and topped with chocolate flakes. Pure bliss.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    tag: "Best Seller"
  },
  {
    id: "cake-2",
    name: "Dusty Rose Cardamom Cake",
    category: "cakes",
    price: 1200,
    description: "An elegant pistachio sponge layered with rosewater-infused buttercream and finished with edible organic rose petals.",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=600&q=80",
    tag: "Signature"
  },
  {
    id: "cake-3",
    name: "Caramelized Lotus Biscoff Cake",
    category: "cakes",
    price: 1350,
    description: "Fluffy vanilla sponge loaded with crushed Biscoff cookies, layered with cookie butter and salted caramel drizzle.",
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80",
    tag: "Trendy"
  },
  {
    id: "cake-4",
    name: "Classic Wedding Tier Cake",
    category: "cakes",
    price: 4500,
    description: "A gorgeous 3-tier vanilla bean and raspberry compote cake designed for grand celebrations. (Requires 48h notice)",
    image: "https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&w=600&q=80",
    tag: "Bulk Order"
  },

  // Pastries
  {
    id: "pastry-1",
    name: "Flaky Butter Croissant",
    category: "pastries",
    price: 120,
    description: "Classic French croissant with 81 micro-layers, baked to golden perfection. Crispy on the outside, pillowy inside.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    tag: "Freshly Baked"
  },
  {
    id: "pastry-2",
    name: "Almond Frangipane Pain",
    category: "pastries",
    price: 160,
    description: "Twice-baked croissant filled with rich almond cream, topped with sliced toasted almonds and dusted with powdered sugar.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    tag: "Must Try"
  },
  {
    id: "pastry-3",
    name: "Spiced Apple Turnovers",
    category: "pastries",
    price: 140,
    description: "Warm, flaky puff pastry pocket loaded with cinnamon-spiced local apples and a light sugar glaze.",
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=600&q=80",
    tag: "Seasonal"
  },

  // Cookies & Biscuits
  {
    id: "cookie-1",
    name: "Gooey Sea Salt Choco-Chip",
    category: "cookies",
    price: 80,
    description: "Thick, soft-baked cookie loaded with dark chocolate chunks and finished with a pinch of flaky sea salt.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
    tag: "Warm & Gooey"
  },
  {
    id: "cookie-2",
    name: "Red Velvet Cream Cheese Cookies",
    category: "cookies",
    price: 90,
    description: "Vibrant cocoa cookie with a sweet, tangy cream cheese core, baked to a velvety soft texture.",
    image: "https://images.unsplash.com/photo-1618922870933-a4e130ba8735?auto=format&fit=crop&w=600&q=80",
    tag: "Popular"
  },
  {
    id: "cookie-3",
    name: "Double Chocolate Brownie Cookie",
    category: "cookies",
    price: 85,
    description: "Fudgy brownie in cookie form. Shiny crinkly top, chewy edge, and an intense chocolate burst.",
    image: "https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&w=600&q=80",
    tag: "Fudgy"
  },

  // Cupcakes
  {
    id: "cupcake-1",
    name: "Dusty Rose Velvet Cupcake",
    category: "cupcakes",
    price: 110,
    description: "Delicate red velvet sponge topped with a swirl of silky cream cheese frosting and a single gold flake.",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    tag: "Insta-Worthy"
  },
  {
    id: "cupcake-2",
    name: "Salted Caramel Drizzle Cupcake",
    category: "cupcakes",
    price: 110,
    description: "Moist caramel cake filled with liquid salted caramel, topped with caramel buttercream and pretzel crunch.",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=600&q=80",
    tag: "Sweet & Salty"
  },
  {
    id: "cupcake-3",
    name: "Matcha Lavender Harmony",
    category: "cupcakes",
    price: 130,
    description: "Organic Uji matcha cupcake frosted with lavender-infused white chocolate whip. Earthy meets floral.",
    image: "https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=600&q=80",
    tag: "Exotic"
  },

  // Breads & Buns
  {
    id: "bread-1",
    name: "Artisanal Sourdough Boule",
    category: "breads",
    price: 250,
    description: "Naturally leavened sourdough bread with a blistered, crispy crust and a wild, open-crumb interior. Tangy & fresh.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
    tag: "Wild Yeast"
  },
  {
    id: "bread-2",
    name: "Soft Japanese Milk Bread Loaf",
    category: "breads",
    price: 180,
    description: "Unbelievably soft, shreddable, and sweet sandwich loaf baked using the traditional Tangzhong method.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    tag: "Cloud Soft"
  },
  {
    id: "bread-3",
    name: "Loaded Cinnamon Swirl Roll",
    category: "breads",
    price: 150,
    description: "Giant, fluffy bun packed with brown sugar cinnamon paste and drenched in warm cream cheese frosting.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    tag: "Best Seller"
  },

  // Beverages
  {
    id: "bev-1",
    name: "Iced Sea Salt Caramel Latte",
    category: "beverages",
    price: 220,
    description: "Double shot of house-blend espresso, cold milk, rich caramel syrup, topped with sea salt cold foam.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
    tag: "Cold Brewed"
  },
  {
    id: "bev-2",
    name: "Rose Matcha Hibiscus Iced Tea",
    category: "beverages",
    price: 190,
    description: "Layered beverage with tangy hibiscus iced tea, sweet rosewater syrup, and premium whisked matcha green tea.",
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80",
    tag: "Aesthetic"
  }
];

const deals = [
  {
    id: "deal-1",
    title: "Baker's Dozen Cookie Box",
    description: "Get 13 of our freshly baked cookies (Choco-chip, Red Velvet, Brownie) for the price of 10! Share the love.",
    discountPrice: 600,
    originalPrice: 850,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
    badge: "Most Popular",
    expiresInHours: 24,
    items: [
      { productId: "cookie-1", name: "Gooey Sea Salt Choco-Chip", quantity: 5, price: 80 },
      { productId: "cookie-2", name: "Red Velvet Cream Cheese", quantity: 4, price: 90 },
      { productId: "cookie-3", name: "Double Chocolate Brownie", quantity: 4, price: 85 }
    ]
  },
  {
    id: "deal-2",
    title: "Weekend Pastry & Coffee Brunch",
    description: "Perfect lazy Sunday package: 2 Flaky Butter Croissants + 2 Almond Pains + 2 Iced Sea Salt Lattes.",
    discountPrice: 680,
    originalPrice: 1000,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    badge: "Sunday Special",
    expiresInHours: 48,
    items: [
      { productId: "pastry-1", name: "Flaky Butter Croissant", quantity: 2, price: 120 },
      { productId: "pastry-2", name: "Almond Frangipane Pain", quantity: 2, price: 160 },
      { productId: "bev-1", name: "Iced Sea Salt Caramel Latte", quantity: 2, price: 220 }
    ]
  },
  {
    id: "deal-3",
    title: "Double-Tier Party Special",
    description: "Get the Classic Wedding Tier Cake (or any custom double-tier cake) plus 6 assorted cupcakes. Free delivery included!",
    discountPrice: 4600,
    originalPrice: 5160,
    image: "https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&w=600&q=80",
    badge: "Big Celebration",
    expiresInHours: 72,
    items: [
      { productId: "cake-4", name: "Classic Wedding Tier Cake", quantity: 1, price: 4500 },
      { productId: "cupcake-1", name: "Dusty Rose Velvet Cupcake", quantity: 3, price: 110 },
      { productId: "cupcake-2", name: "Salted Caramel Drizzle Cupcake", quantity: 3, price: 110 }
    ]
  }
];

const dbData = {
  products,
  deals,
  orders: []
};

const dbPath = path.join(__dirname, 'db.json');
fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf-8');
console.log('Seeded database successfully to', dbPath);
