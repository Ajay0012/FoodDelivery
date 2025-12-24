import dotenv from "dotenv";
import { connectMongo } from "../src/config/db";
import { Restaurant } from "../src/models/Restaurant";
import { MenuItem } from "../src/models/MenuItem";
import { Types } from "mongoose";

dotenv.config();

async function run() {
  await connectMongo();
  
  // Clear existing data
  await Restaurant.deleteMany({});
  await MenuItem.deleteMany({});

  console.log("Creating restaurants and menu items...");

  // Restaurant 1: Express Eats
  const resto1 = await Restaurant.create({
    name: "Express Eats",
    description: "Fast comfort food served fresh daily. From burgers to wraps, we've got your cravings covered.",
    cuisine: "American",
    location: "Downtown",
    avgPrepMinutes: 20,
    rating: 4.6,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto1._id,
      name: "Classic Burger",
      description: "Beef patty with cheese, lettuce, tomato, and our special sauce",
      price: 9.99,
      isAvailable: true,
    },
    {
      restaurantId: resto1._id,
      name: "Veggie Wrap",
      description: "Fresh veggies in a whole wheat wrap with hummus",
      price: 7.49,
      isAvailable: true,
    },
    {
      restaurantId: resto1._id,
      name: "Crispy Chicken Tenders",
      description: "Hand-breaded chicken tenders with your choice of dipping sauce",
      price: 8.99,
      isAvailable: true,
    },
    {
      restaurantId: resto1._id,
      name: "Loaded Fries",
      description: "Golden fries topped with cheese, bacon, and green onions",
      price: 5.99,
      isAvailable: true,
    },
    {
      restaurantId: resto1._id,
      name: "BBQ Bacon Burger",
      description: "Double patty with crispy bacon, cheddar cheese, and BBQ sauce",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto1._id,
      name: "Buffalo Wings",
      description: "Spicy buffalo wings served with ranch and celery sticks",
      price: 10.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 2: Pizza Palace
  const resto2 = await Restaurant.create({
    name: "Pizza Palace",
    description: "Authentic Italian pizzas baked in wood-fired ovens. Fresh ingredients, amazing taste!",
    cuisine: "Italian",
    location: "Midtown",
    avgPrepMinutes: 25,
    rating: 4.8,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto2._id,
      name: "Margherita Pizza",
      description: "Classic tomato, mozzarella, and fresh basil",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto2._id,
      name: "Pepperoni Deluxe",
      description: "Pepperoni, mozzarella, and Italian herbs",
      price: 14.99,
      isAvailable: true,
    },
    {
      restaurantId: resto2._id,
      name: "Veggie Supreme",
      description: "Mushrooms, bell peppers, onions, olives, and cheese",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto2._id,
      name: "Garlic Bread",
      description: "Fresh baked bread with garlic butter and herbs",
      price: 4.99,
      isAvailable: true,
    },
    {
      restaurantId: resto2._id,
      name: "Four Cheese Pizza",
      description: "Mozzarella, cheddar, parmesan, and gorgonzola",
      price: 15.99,
      isAvailable: true,
    },
    {
      restaurantId: resto2._id,
      name: "Chicken Alfredo Pasta",
      description: "Creamy alfredo sauce with grilled chicken and fettuccine",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto2._id,
      name: "Caesar Salad",
      description: "Fresh romaine lettuce with caesar dressing and croutons",
      price: 8.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 3: Sushi Sensation
  const resto3 = await Restaurant.create({
    name: "Sushi Sensation",
    description: "Fresh sushi and Japanese cuisine. Premium fish, expertly prepared.",
    cuisine: "Japanese",
    location: "East Side",
    avgPrepMinutes: 30,
    rating: 4.9,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto3._id,
      name: "California Roll",
      description: "Crab, avocado, cucumber, and sesame seeds",
      price: 8.99,
      isAvailable: true,
    },
    {
      restaurantId: resto3._id,
      name: "Salmon Sashimi",
      description: "Fresh Atlantic salmon, 6 pieces",
      price: 15.99,
      isAvailable: true,
    },
    {
      restaurantId: resto3._id,
      name: "Chicken Teriyaki Bowl",
      description: "Grilled chicken with teriyaki sauce over steamed rice",
      price: 11.99,
      isAvailable: true,
    },
    {
      restaurantId: resto3._id,
      name: "Miso Soup",
      description: "Traditional Japanese soup with tofu and seaweed",
      price: 3.99,
      isAvailable: true,
    },
    {
      restaurantId: resto3._id,
      name: "Dragon Roll",
      description: "Eel, cucumber, avocado, and eel sauce",
      price: 14.99,
      isAvailable: true,
    },
    {
      restaurantId: resto3._id,
      name: "Tempura Shrimp Roll",
      description: "Crispy tempura shrimp with spicy mayo",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto3._id,
      name: "Beef Ramen",
      description: "Rich beef broth with noodles, beef slices, and vegetables",
      price: 13.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 4: Taco Fiesta
  const resto4 = await Restaurant.create({
    name: "Taco Fiesta",
    description: "Authentic Mexican street tacos and burritos. Spice up your day!",
    cuisine: "Mexican",
    location: "West End",
    avgPrepMinutes: 18,
    rating: 4.7,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto4._id,
      name: "Beef Tacos (3pc)",
      description: "Seasoned ground beef with lettuce, cheese, and salsa",
      price: 9.99,
      isAvailable: true,
    },
    {
      restaurantId: resto4._id,
      name: "Chicken Burrito",
      description: "Grilled chicken, rice, beans, cheese, and veggies wrapped in a flour tortilla",
      price: 10.99,
      isAvailable: true,
    },
    {
      restaurantId: resto4._id,
      name: "Nachos Supreme",
      description: "Tortilla chips loaded with cheese, jalapeños, sour cream, and guacamole",
      price: 8.99,
      isAvailable: true,
    },
    {
      restaurantId: resto4._id,
      name: "Quesadilla",
      description: "Flour tortilla filled with cheese, chicken, and peppers",
      price: 7.99,
      isAvailable: true,
    },
    {
      restaurantId: resto4._id,
      name: "Carnitas Tacos (3pc)",
      description: "Slow-cooked pork with onions, cilantro, and lime",
      price: 10.99,
      isAvailable: true,
    },
    {
      restaurantId: resto4._id,
      name: "Chiles Rellenos",
      description: "Stuffed poblano peppers with cheese and tomato sauce",
      price: 11.99,
      isAvailable: true,
    },
    {
      restaurantId: resto4._id,
      name: "Mexican Rice Bowl",
      description: "Seasoned rice with black beans, corn, and your choice of protein",
      price: 9.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 5: Healthy Bites
  const resto5 = await Restaurant.create({
    name: "Healthy Bites",
    description: "Nutritious salads, bowls, and smoothies. Eat well, feel great!",
    cuisine: "Healthy",
    location: "North Quarter",
    avgPrepMinutes: 15,
    rating: 4.5,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto5._id,
      name: "Garden Fresh Salad",
      description: "Mixed greens, tomatoes, cucumbers, carrots, and balsamic vinaigrette",
      price: 8.99,
      isAvailable: true,
    },
    {
      restaurantId: resto5._id,
      name: "Acai Bowl",
      description: "Acai berries, granola, bananas, strawberries, and honey",
      price: 9.99,
      isAvailable: true,
    },
    {
      restaurantId: resto5._id,
      name: "Quinoa Power Bowl",
      description: "Quinoa, grilled chicken, avocado, black beans, and veggies",
      price: 11.99,
      isAvailable: true,
    },
    {
      restaurantId: resto5._id,
      name: "Green Smoothie",
      description: "Spinach, banana, mango, and apple juice",
      price: 5.99,
      isAvailable: true,
    },
    {
      restaurantId: resto5._id,
      name: "Avocado Toast",
      description: "Whole grain toast with smashed avocado, cherry tomatoes, and feta",
      price: 7.99,
      isAvailable: true,
    },
    {
      restaurantId: resto5._id,
      name: "Protein Smoothie Bowl",
      description: "Vanilla protein, berries, chia seeds, and coconut flakes",
      price: 10.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 6: Curry House
  const resto6 = await Restaurant.create({
    name: "Curry House",
    description: "Authentic Indian curries and tandoori dishes. Rich flavors and aromatic spices!",
    cuisine: "Indian",
    location: "South District",
    avgPrepMinutes: 28,
    rating: 4.8,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto6._id,
      name: "Butter Chicken",
      description: "Creamy tomato-based curry with tender chicken pieces",
      price: 14.99,
      isAvailable: true,
    },
    {
      restaurantId: resto6._id,
      name: "Chicken Biryani",
      description: "Fragrant basmati rice with spiced chicken and herbs",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto6._id,
      name: "Vegetable Curry",
      description: "Mixed vegetables in a rich coconut curry sauce",
      price: 11.99,
      isAvailable: true,
    },
    {
      restaurantId: resto6._id,
      name: "Garlic Naan",
      description: "Fresh baked flatbread with garlic and butter",
      price: 3.99,
      isAvailable: true,
    },
    {
      restaurantId: resto6._id,
      name: "Lamb Vindaloo",
      description: "Spicy lamb curry with potatoes in a tangy sauce",
      price: 15.99,
      isAvailable: true,
    },
    {
      restaurantId: resto6._id,
      name: "Samosas (2pc)",
      description: "Crispy pastries filled with spiced potatoes and peas",
      price: 4.99,
      isAvailable: true,
    },
    {
      restaurantId: resto6._id,
      name: "Mango Lassi",
      description: "Sweet yogurt drink with fresh mango",
      price: 4.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 7: Thai Garden
  const resto7 = await Restaurant.create({
    name: "Thai Garden",
    description: "Traditional Thai cuisine with bold flavors. Pad Thai, curries, and more!",
    cuisine: "Thai",
    location: "Central Plaza",
    avgPrepMinutes: 22,
    rating: 4.7,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto7._id,
      name: "Pad Thai",
      description: "Stir-fried rice noodles with shrimp, tofu, and peanuts",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto7._id,
      name: "Green Curry",
      description: "Coconut curry with chicken, eggplant, and Thai basil",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto7._id,
      name: "Tom Yum Soup",
      description: "Spicy and sour soup with shrimp, mushrooms, and lemongrass",
      price: 9.99,
      isAvailable: true,
    },
    {
      restaurantId: resto7._id,
      name: "Thai Spring Rolls (4pc)",
      description: "Crispy rolls with vegetables and sweet chili sauce",
      price: 6.99,
      isAvailable: true,
    },
    {
      restaurantId: resto7._id,
      name: "Massaman Curry",
      description: "Rich curry with beef, potatoes, and peanuts",
      price: 14.99,
      isAvailable: true,
    },
    {
      restaurantId: resto7._id,
      name: "Mango Sticky Rice",
      description: "Sweet sticky rice with fresh mango and coconut milk",
      price: 6.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 8: Dragon Wok
  const resto8 = await Restaurant.create({
    name: "Dragon Wok",
    description: "Authentic Chinese cuisine. From sweet and sour to kung pao, we have it all!",
    cuisine: "Chinese",
    location: "Chinatown",
    avgPrepMinutes: 20,
    rating: 4.6,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto8._id,
      name: "Kung Pao Chicken",
      description: "Spicy stir-fried chicken with peanuts and vegetables",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto8._id,
      name: "Sweet and Sour Pork",
      description: "Crispy pork in tangy sweet and sour sauce",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto8._id,
      name: "Beef Lo Mein",
      description: "Stir-fried noodles with beef and vegetables",
      price: 11.99,
      isAvailable: true,
    },
    {
      restaurantId: resto8._id,
      name: "Egg Rolls (3pc)",
      description: "Crispy rolls with pork and vegetables",
      price: 5.99,
      isAvailable: true,
    },
    {
      restaurantId: resto8._id,
      name: "General Tso's Chicken",
      description: "Crispy chicken in sweet and spicy sauce",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto8._id,
      name: "Mapo Tofu",
      description: "Spicy Sichuan tofu with ground pork",
      price: 10.99,
      isAvailable: true,
    },
    {
      restaurantId: resto8._id,
      name: "Fried Rice",
      description: "Wok-fried rice with eggs, vegetables, and your choice of protein",
      price: 9.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 9: Mediterranean Delight
  const resto9 = await Restaurant.create({
    name: "Mediterranean Delight",
    description: "Fresh Mediterranean flavors. Hummus, kebabs, and authentic dishes!",
    cuisine: "Mediterranean",
    location: "Riverside",
    avgPrepMinutes: 24,
    rating: 4.8,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto9._id,
      name: "Chicken Kebab",
      description: "Grilled marinated chicken with rice and salad",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto9._id,
      name: "Hummus & Pita",
      description: "Creamy hummus served with warm pita bread",
      price: 6.99,
      isAvailable: true,
    },
    {
      restaurantId: resto9._id,
      name: "Lamb Gyro",
      description: "Seasoned lamb with tzatziki, tomatoes, and onions in pita",
      price: 11.99,
      isAvailable: true,
    },
    {
      restaurantId: resto9._id,
      name: "Falafel Plate",
      description: "Crispy falafel with tahini, salad, and pita",
      price: 10.99,
      isAvailable: true,
    },
    {
      restaurantId: resto9._id,
      name: "Greek Salad",
      description: "Fresh tomatoes, cucumbers, olives, feta, and olive oil",
      price: 9.99,
      isAvailable: true,
    },
    {
      restaurantId: resto9._id,
      name: "Baklava",
      description: "Sweet pastry with honey and nuts",
      price: 5.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 10: BBQ Smokehouse
  const resto10 = await Restaurant.create({
    name: "BBQ Smokehouse",
    description: "Slow-smoked meats and classic BBQ sides. Finger-licking good!",
    cuisine: "BBQ",
    location: "Westside",
    avgPrepMinutes: 35,
    rating: 4.9,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto10._id,
      name: "Pulled Pork Sandwich",
      description: "Slow-smoked pork with BBQ sauce on a brioche bun",
      price: 12.99,
      isAvailable: true,
    },
    {
      restaurantId: resto10._id,
      name: "BBQ Ribs (Half Rack)",
      description: "Tender ribs with our signature BBQ sauce",
      price: 16.99,
      isAvailable: true,
    },
    {
      restaurantId: resto10._id,
      name: "Brisket Plate",
      description: "Smoked brisket with coleslaw and baked beans",
      price: 17.99,
      isAvailable: true,
    },
    {
      restaurantId: resto10._id,
      name: "Mac and Cheese",
      description: "Creamy macaroni with three cheeses",
      price: 6.99,
      isAvailable: true,
    },
    {
      restaurantId: resto10._id,
      name: "BBQ Chicken",
      description: "Half chicken with BBQ sauce and cornbread",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto10._id,
      name: "Cornbread",
      description: "Fresh baked cornbread with honey butter",
      price: 3.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 11: Seafood Shack
  const resto11 = await Restaurant.create({
    name: "Seafood Shack",
    description: "Fresh seafood and fish dishes. From fish and chips to grilled salmon!",
    cuisine: "Seafood",
    location: "Harbor View",
    avgPrepMinutes: 26,
    rating: 4.7,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto11._id,
      name: "Fish and Chips",
      description: "Beer-battered cod with crispy fries and tartar sauce",
      price: 13.99,
      isAvailable: true,
    },
    {
      restaurantId: resto11._id,
      name: "Grilled Salmon",
      description: "Atlantic salmon with lemon butter and vegetables",
      price: 16.99,
      isAvailable: true,
    },
    {
      restaurantId: resto11._id,
      name: "Shrimp Scampi",
      description: "Garlic butter shrimp over linguine",
      price: 15.99,
      isAvailable: true,
    },
    {
      restaurantId: resto11._id,
      name: "Lobster Roll",
      description: "Fresh lobster meat in a buttered roll",
      price: 18.99,
      isAvailable: true,
    },
    {
      restaurantId: resto11._id,
      name: "Crab Cakes (2pc)",
      description: "Pan-seared crab cakes with remoulade sauce",
      price: 14.99,
      isAvailable: true,
    },
    {
      restaurantId: resto11._id,
      name: "Clam Chowder",
      description: "Creamy New England style chowder",
      price: 8.99,
      isAvailable: true,
    },
  ]);

  // Restaurant 12: Coffee & Pastries
  const resto12 = await Restaurant.create({
    name: "Coffee & Pastries",
    description: "Artisan coffee, fresh pastries, and light breakfast items. Perfect for any time of day!",
    cuisine: "Cafe",
    location: "Downtown",
    avgPrepMinutes: 10,
    rating: 4.6,
    isOpen: true,
  });

  await MenuItem.insertMany([
    {
      restaurantId: resto12._id,
      name: "Croissant",
      description: "Buttery, flaky French croissant",
      price: 3.99,
      isAvailable: true,
    },
    {
      restaurantId: resto12._id,
      name: "Avocado Toast",
      description: "Sourdough toast with smashed avocado and poached egg",
      price: 8.99,
      isAvailable: true,
    },
    {
      restaurantId: resto12._id,
      name: "Blueberry Muffin",
      description: "Fresh baked muffin with blueberries",
      price: 3.49,
      isAvailable: true,
    },
    {
      restaurantId: resto12._id,
      name: "Bagel with Cream Cheese",
      description: "Fresh bagel with your choice of cream cheese",
      price: 4.99,
      isAvailable: true,
    },
    {
      restaurantId: resto12._id,
      name: "Quiche Lorraine",
      description: "Classic quiche with bacon, cheese, and eggs",
      price: 7.99,
      isAvailable: true,
    },
    {
      restaurantId: resto12._id,
      name: "Chocolate Chip Cookie",
      description: "Warm, gooey chocolate chip cookie",
      price: 2.99,
      isAvailable: true,
    },
  ]);

  const restaurants = [
    resto1, resto2, resto3, resto4, resto5, resto6, resto7, resto8, resto9, resto10, resto11, resto12
  ];

  const totalMenuItems = await MenuItem.countDocuments();

  console.log(`✅ Seeded ${restaurants.length} restaurants with ${totalMenuItems} menu items total!`);
  console.log("\nRestaurants:");
  restaurants.forEach((r, i) => {
    console.log(`  ${i + 1}. ${r.name} - ${r.cuisine} (${r.location})`);
  });
  
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});

