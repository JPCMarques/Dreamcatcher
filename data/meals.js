// Meals: name|type and stars|ingredients. A = appetizer, E = entrée, D = dessert.
// An empty ingredients field means we have not confirmed the recipe yet.
window.DC = window.DC || {};
DC.meals = {
dv: `
Arendellian Pickled Herring|A5|Herring, Lemon, Onion, Garlic, any spice
Bell Pepper Puffs|A3|Bell Pepper, Egg, Cheese
Buñuelos|A4|Wheat, Cheese, Milk, Egg
Cheese Platter|A1|Cheese
Chili Pepper Puffs|A3|Chili Pepper, Egg, Cheese
Chrysanthemum Tea|A2|Chrysanthemum Tea Leaves, Blueberry
Coffee|A1|Coffee Bean
Crackers|A1|any grain
Creamy Soup|A4|any spice, Milk, Potato, any vegetable
Crudités|A1|any vegetable
Dream Fizz|A4|Dreamlight Fruit, Sugarcane, Wheat, Slush Ice
Eggplant Puffs|A3|Eggplant, Egg, Cheese
French Fries|A2|Canola, Potato
Gazpacho|A4|Cucumber, Tomato, Onion, any spice
Green Salad|A2|any vegetable, Lettuce
Grilled Vegetables|A1|any vegetable
Grilled Veggie Platter|A3|3 × any vegetable
Hard-Boiled Eggs|A1|Egg
Jasmine Tea|A2|Jasmine Tea Leaves, Sugarcane
Large Seafood Platter|A5|4 × any seafood, Lemon
Latte|A2|Coffee Bean, Milk
Mocha|A3|Coffee Bean, Milk, Cocoa Bean
Okra Soup|A1|Okra
Onion Puffs|A3|Onion, Egg, Cheese
Oolong Tea|A2|Oolong Tea Leaves, Raspberry
Oyster Platter|A2|Oyster, Lemon
Peppermint Tea|A2|Lemon, Mint
Pickled Herring|A4|Herring, Lemon, Onion, any spice
Potato Leek Soup|A5|Leek, Potato, Milk, Onion, Garlic
Potato Puffs|A3|Potato, Egg, Cheese
Pottage|A3|Potato, any spice, any vegetable
Pumpkin Puffs|A3|Pumpkin, Egg, Cheese
Pumpkin Soup|A4|any vegetable, Milk, Ginger, Pumpkin
Purée|A1|Potato
Roasted Asparagus|A2|Asparagus, Canola
Salad|A1|Lettuce
Sautéed Mushrooms|A2|Mushroom, Butter
Seafood Appetizer|A1|any seafood
Seafood Platter|A2|2 × any seafood
Sesame Balls|A5|Wheat, Ginger, Rice, Soya, Seaweed
Soufflé|A4|Cheese, Egg, Milk, Butter
Sweet Herring|A2|Herring, Onion
Tea Sandwiches|A4|Wheat, Corn, Cherry, any fish
Tomato Soup|A1|Tomato
Vegetable Soup|A2|2 × any vegetable
Zucchini Puffs|A3|Zucchini, Egg, Cheese
Apple-Cider-Glazed Salmon|E3|Salmon, Sugarcane, Apple
Baked Carp|E2|Carp, Butter
Basil Omelet|E4|Basil, Egg, Cheese, Milk
Bouillabaisse|E5|2 × any seafood, Shrimp, Tomato, any vegetable
Brandade de Morue|E5|Cod, Potato, Milk, Lemon, Garlic
Carp Salad|E3|Carp, Lemon, Lettuce
Cheesy Crispy Baked Cod|E3|Cod, Wheat, Cheese
Chowder|E4|any seafood, Milk, Potato, any vegetable
Creamy Garlic Scallops|E4|Scallop, Lemon, Butter, Garlic
Crispy Baked Cod|E2|Cod, Wheat
Fish Creole|E5|any fish, any vegetable, Garlic, Rice, Tomato
Fish 'n' Chips|E4|any fish, Wheat, Canola, Potato
Wonton Soup|E4|Egg, Shrimp, Wheat, Onion
Festive Blueberry Hot Cocoa|D4|Sugarcane, Milk, Festive Cocoa Bean, Blueberry
Festive Cherry Hot Cocoa|D4|Sugarcane, Milk, Festive Cocoa Bean, Cherry
Festive Mint Hot Cocoa|D4|Sugarcane, Milk, Festive Cocoa Bean, Mint
Mermaid Cupcake|D5|Milk, Wheat, Butter, Sugarcane, Scallop
Minnie Cupcake|D5|Milk, Wheat, Butter, Sugarcane, Apple
Princess Aurora Raspberry Cupcake|D5|Milk, Wheat, Butter, Sugarcane, Raspberry
Spaceship Earth Cupcake|D5|Milk, Wheat, Butter, Sugarcane, Coconut
Stitch Cupcake|D5|Milk, Wheat, Butter, Sugarcane, Blueberry
Fish Pasta|E4|any fish, Garlic, Wheat, Milk
Fish Pie|E3|any fish, Wheat, Butter
Fish Risotto|E3|any fish, Rice, Butter
Fish Salad|E3|any fish, Lemon, Lettuce
Fish Sandwich|E2|any fish, Wheat
Fish Soup|E3|any fish, any vegetable, Milk
Fish Steak|E3|any fish, Tomato, Basil
Fish Tacos|E4|any fish, Corn, Chili Pepper, Cheese
Fugu Sushi|E3|Fugu, Rice, Seaweed
Ghostly Fish Steak|E5|Here and There Fish, Lemon, Asparagus, Bell Pepper, Oregano
Greek Pizza|E5|any spice, Tomato, Onion, Cheese, Wheat
Grilled Fish|E1|any fish
Grilled Fish Entree|E2|any fish, any vegetable
Gumbo|E5|Okra, Shrimp, Chili Pepper, Tomato, Onion
Hearty Salad|E3|2 × any vegetable, Lettuce
Hors d'Oeuvres|E1|any spice
Kappa Maki|E3|Seaweed, Cucumber, Rice
Kronk's Spinach Puffs|E3|Spinach, Cheese, Canola
Lancetfish Paella|E5|Lancetfish, Shrimp, any seafood, Tomato, Rice
Latkes|E4|Onion, Potato, Canola, Egg
Leek Soup|E1|Leek
Lemon Garlic Swordfish|E3|Swordfish, Garlic, Lemon
Lioness Feast|E4|Mushroom, Tomato, Oregano, Here and There Fish
Lobster Roll|E5|Lobster, Wheat, Lemon, Butter, Garlic
Maguro Sushi|E4|Tuna, Seaweed, Rice, Ginger
Maki|E3|any fish, Seaweed, Rice
Margherita Pizza|E4|any spice, Tomato, Cheese, Wheat
Marvelous Jam|E2|Dreamlight Fruit, Wheat
Mediterranean Salad|E5|Cucumber, Tomato, Onion, Lettuce, any spice
Mushroom Pizza|E4|Mushroom, Wheat, Tomato, Cheese
Mushu's Congee|E5|Rice, Egg, Mushroom, Garlic, Ginger
Nachos|E3|Chili Pepper, Corn, Cheese
Omelet|E3|Egg, Cheese, Milk
Pan-Fried Angler Fish|E4|Anglerfish, Tomato, Zucchini, Potato
Pan-Seared Bass & Vegetables|E3|Bass, 2 × any vegetable
Pan-Seared Tilapia & Vegetables|E3|Tilapia, 2 × any vegetable
Pasta|E2|Wheat, Tomato
Peanut Butter Sandwich|E2|Peanut, Wheat
Pesto with Linguine|E4|Wheat, Butter, Garlic, Oregano
Pizza|E3|Tomato, Cheese, Wheat
Poached Basil-Butter Sturgeon|E4|White Sturgeon, Basil, Butter, Lemon
Poutine|E3|Potato, Cheese, Canola
Wheat Porridge|E2|Wheat, Milk
Wheat Porridge with Fruit|E3|Wheat, Milk, any fruit
Ranch Salad|E5|Lettuce, Corn, Tomato, Bell Pepper, Onion
Ratatouille|E5|Tomato, Onion, Eggplant, Zucchini, any spice
Sake Maki|E3|Salmon, Seaweed, Rice
Sake Sushi|E2|Salmon, Rice
Savory Fish|E2|any fish, Lemon
Scrambled Egg|E2|Egg, Cheese
Seafood Boil|E4|any seafood, any spice, Potato, Corn
Seafood Pasta|E3|any seafood, Wheat, Milk
Seafood Pie|E3|any seafood, Wheat, Butter
Seafood Salad|E2|any seafood, Lettuce
Seafood Soup|E3|any seafood, 2 × any vegetable
Seared Rainbow Trout|E3|Rainbow Trout, Onion, Tomato
Simple Fried Perch|E3|Perch, Butter, Wheat
Smoked Peanuts and Anglerfish|E2|Peanut, Anglerfish
Sole Meunière|E4|Sole, Wheat, Butter, Lemon
Spaghetti Arrabbiata|E3|Wheat, Tomato, Chili Pepper
Spicy Baked Bream|E3|Bream, Butter, Chili Pepper
Steamed Fugu|E3|Fugu, Garlic, Ginger
Sushi|E2|any fish, Rice
Sweet & Sour Kingfish Steak|E3|Kingfish, Lemon, Sugarcane
Sweet Udon|E4|Dreamlight Fruit, Rice, any seafood, any sweet
Tamagoyaki|E2|Egg, Sugarcane
Tasty Salad|E4|Lettuce, Cucumber, any vegetable, any spice
Tasty Veggies|E2|any vegetable, any spice
Tekka Maki|E4|Tuna, Seaweed, Rice, Soya
Teriyaki Salmon|E5|Salmon, Rice, Ginger, Soya, Sugarcane
Tuna Burger|E5|Tuna, Wheat, Onion, Lemon, any vegetable
Vegetarian Pizza|E5|2 × any vegetable, Wheat, Cheese, Tomato
Vegetarian Stew|E3|Potato, Onion, Carrot
Vegetarian Taco|E4|Corn, Cheese, Chili Pepper, any vegetable
Veggie Casserole|E4|Cheese, any spice, 2 × any vegetable
Veggie Pasta|E3|any vegetable, Wheat, Tomato
Veggie Pie|E3|any vegetable, Wheat, Butter
Veggie Skewers|E4|Mushroom, Bell Pepper, Zucchini, Onion
Walleye en Papillote|E4|Walleye, Basil, Oregano, any vegetable
"My Hero" Cookie|D3|any sweet, Wheat, Butter
Apple Pie|D3|Apple, Wheat, Butter
Apple Sorbet|D3|Apple, Sugarcane, Slush Ice
Aurora's Cake|D5|Wheat, Egg, Sugarcane, Milk, Raspberry
Banana Ice Cream|D4|Banana, Milk, Sugarcane, Slush Ice
Banana Pie|D3|Banana, Wheat, Butter
Banana Split|D5|Banana, Milk, Sugarcane, Slush Ice, any sweet
Beignets|D4|Egg, Wheat, Canola, Sugarcane
Berry Salad|D3|Raspberry, Gooseberry, Blueberry
Birthday Cake|D5|Egg, Butter, Sugarcane, Wheat, Cocoa Bean
Biscuits|D3|Sugarcane, Wheat, Butter
Blueberry Pie|D3|Blueberry, Wheat, Butter
Boba Tea|D2|Sugarcane, Milk
Candy|D1|any sweet
Cannoli|D4|Wheat, Egg, Vanilla, Cheese
Caramel Apples|D2|Apple, Sugarcane
Carrot Cake|D4|Carrot, Sugarcane, Wheat, Egg
Cheesecake|D4|Cheese, Wheat, 2 × any fruit
Cherry Pie|D3|Cherry, Wheat, Butter
Cheshire Cat Tail|D4|Wheat, Egg, Sugarcane, Cocoa Bean
Chocolate Chip Cookies|D4|Cocoa Bean, Butter, Wheat, Sugarcane
Chocolate Ice Cream|D4|Milk, Slush Ice, Sugarcane, Cocoa Bean
Chocolate Waffles|D4|Cocoa Bean, Milk, Wheat, Egg
Coconut Boba Tea|D3|Coconut, Sugarcane, Milk
Coconut Cake|D4|Coconut, Sugarcane, Wheat, Egg
Coconut Ice Cream|D4|Coconut, Milk, Sugarcane, Slush Ice
Crepe|D4|Milk, Vanilla, Wheat, Egg
Dream Ice Cream|D3|Dreamlight Fruit, Milk, Slush Ice
Fruit Pie|D3|any fruit, Wheat, Butter
Fruit Salad|D1|any fruit
Fruit Sorbet|D2|any fruit, Slush Ice
Fruitcake|D4|Wheat, 3 × any fruit
Garlic Chocolate Tart|D5|Garlic, Cocoa Bean, Egg, Wheat, Cheese
Gingerbread House|D5|Wheat, Ginger, Sugarcane, Vanilla, Egg
Gooseberry Boba Tea|D3|Gooseberry, Sugarcane, Milk
Gray Stuff|D3|Sugarcane, Cocoa Bean, any dairy or oil
Halloween Gingerbread Cookies|D3|Wheat, Pumpkin, Ginger
Roasted Marshmallows|D4|2 × Pink Marshmallow, 2 × Blue Marshmallow
S'mores|D4|Pink Marshmallow, Blue Marshmallow, 2 × Wheat
Hot Cocoa|D3|Cocoa Bean, Sugarcane, Milk
Ice Cream|D3|Milk, Slush Ice, Sugarcane
Jam Waffles|D4|any fruit, Wheat, Egg, Milk
Joyful Meal|D4|Wheat, Blueberry, Raspberry, Banana
Lemon Sorbet|D2|Lemon, Slush Ice
Meringue Pie|D4|Lemon, Wheat, Egg, Butter
Minnie's Gingerbread Cookies|D2|Wheat, Ginger
Mint Boba Tea|D3|Mint, Sugarcane, Milk
Mint Candy|D2|Mint, Sugarcane
Mint Chocolate|D4|Mint, Cocoa Bean, Butter, Sugarcane
Mint Sorbet|D2|Mint, Slush Ice
Pastéis de Nata|D4|Corn, Vanilla, Egg, Milk
Pastry Cream and Fruits|D5|3 × any fruit, Sugarcane, Milk
Pawpsicle|D3|any fruit, Slush Ice, Sugarcane
Peanut Butter Waffles|D4|Peanut, Egg, Wheat, Milk
Plain Snow Cones|D1|Slush Ice
Raspberry Boba Tea|D3|Raspberry, Sugarcane, Milk
Red Fruit Sorbet|D4|Raspberry, Gooseberry, Slush Ice, Sugarcane
Red Velvet|D5|Wheat, Vanilla, Egg, Cheese, Cocoa Bean
Root Beer|D3|Ginger, Sugarcane, Vanilla
Shake|D1|any dairy or oil
Snow White's Gooseberry Pie|D3|Gooseberry, Wheat, Butter
Sour Snow Cones|D3|Lemon, Slush Ice, Sugarcane
Spring Chocolate|D3|Spring V-EGG-etable, Cocoa Bean, Sugarcane (Eggstravaganza event)
Spring Egg Bowl|D5|Egg-cellent Fruit, Wild Spring Egg, Spring V-EGG-etable, Sugarcane, Cocoa Bean (Eggstravaganza event)
Spring Mimosa Eggs|D4|Egg-cellent Fruit, Wild Spring Egg, Spring V-EGG-etable, Basil (Eggstravaganza event)
Stitchmas Chili Cookies|D5|Wheat, Coconut, Vanilla, Chili Pepper, Sugarcane (Stitchmas event)
Sweet Slush|D2|any sweet, Slush Ice
Tropical Pop|D4|any fruit, Coconut, Sugarcane, Slush Ice
Vanilla Ice Cream|D4|Vanilla, Milk, Sugarcane, Slush Ice
Waffles|D4|any sweet, Egg, Wheat, Milk
Wedding Cake|D5|Vanilla, Sugarcane, Butter, Wheat, Egg
Whimsical Pie|D3|Dreamlight Fruit, Wheat, Butter
Wonderland Cookies|D4|Vanilla, Sugarcane, Butter, Wheat
Yule Log|D4|Wheat, Cocoa Bean, Vanilla, Cherry`,
ei: `
Arepas Con Queso|A3|Cheese, Agave, Corn
Baozi|A4|Wheat, Soya, Pork, any spice
Barbecued Brilliant Blue Starfish|A2|Brilliant Blue Starfish, Mint
Barbecued Pretty Pink Starfish|A2|Pretty Pink Starfish, Paprika
Bulgur Salad|A5|Wheat, Tomato, Mint, any spice, Cucumber
Clam Juice|A2|Tomato, Clam
Coleslaw|A2|Carrot, Cabbage
Conch Ceviche|A4|Onion, Tomato, Lemon, Sea Snail
Crab Melts|A2|Crab, Cheese
Dumplings|A4|Wheat, any vegetable, any meat, Soya
Falafel|A3|Beans, Garlic, Cumin
Nuts & Bolts|A2|Almonds, Robot Fish
Roasted Almonds|A2|Agave, Almonds
Royal Ice Tea|A2|Majestea, Slush Ice
Royal Latte|A2|Majestea, Milk
Royal Tea|A1|Majestea
Sand Worm Carpaccio Plate|A2|Melon, Sand Worm
Shad Ceviche|A4|Shad, Tomato, Onion, Lemon
Spicy Scorpion Skewer|A2|Scorpion, Paprika
Takoyaki Stick|A4|Seaweed, Octopus, Egg, Soya
Thousand Needles|A3|Brilliant Blue Starfish, Pretty Pink Starfish, Cactoberries
Tomato Basil Soup|A2|Tomato, Basil
Vegetarian Dumplings|A3|Soya, Wheat, any vegetable
Ajiaco|E3|Potato, Corn, Poultry
Baked Beans|E2|Beans, Pork
Best Fish Forever|E4|Robot Fish, Celery, Cumin, Sea Snail
Biryani|E5|Poultry, Rice, Cumin, Mint, Cinnamon
Blend of the Bayou|E5|Rice, Celery, Prisma Shrimp, Butter, any spice
Bony Osso Buco|E4|Skeleton Fish, Celery, Grapes, any vegetable
Braised Abalone|E4|Oyster, Sea Snail, Garlic, Mushroom
Braised Bamboo Shoots|E4|Bamboo, Soya, Ginger, Canola
Burrito|E4|Wheat, Beans, Cumin, any meat
Butter Chicken|E5|Poultry, Butter, Tomato, Lemon, Cumin
Cheeseburger|E4|Venison, Wheat, Cheese, any vegetable
Chicken Souvlaki|E4|Poultry, Lemon, Paprika, Mint
Classic Frankfurter|E4|Pork, Poultry, Venison, Wheat
Classic Mac & Cheese|E2|Cheese, Wheat
Club Sandwich|E4|Pork, Wheat, Tomato, Poultry
Coq en Barbouille|E4|Poultry, Onion, Grapes, any vegetable
Cream Cheese Bagel|E3|Wheat, Cheese, any sweet
Crimson Burger|E3|Wheat, any vegetable, Ruby Lentils
Dragon Roll Maki|E4|Electric Eel, Rice, Seaweed, any vegetable
Fabulous Fajitas|E5|Poultry, 2 × any vegetable, Wheat, Cumin
Good Ol' Fashioned Burger|E3|Venison, Wheat, Lettuce
Hamburger Steak|E4|Venison, any vegetable, Potato, Beans
Hawaiian Pizza|E5|Pork, Wheat, Tomato, Pineapple, Cheese
Jerk Chicken|E4|Poultry, Onion, any spice, Garlic
Lo-Fries|E3|Flute Root, Canola, Yam
Meat Pie|E3|any meat, Butter, Wheat
Meaty Taco|E5|Venison, Corn, any vegetable, Cumin, Chili Pepper
Milky Way Stew|E4|Rainbow Trout, Turnip, Milk, Cosmic Figs
Moqueca de Pirarucu|E4|Pirarucu, Coconut, 2 × any vegetable
Pasta with Herbs|E3|Wheat, Butter, any spice
Piquant Piranha Soup|E3|Piranha, Chili Pepper, Bamboo
Pulled Pork|E4|Pork, Onion, Oregano, Tomato
Pupusas Revueltas|E3|Poultry, Corn, Beans
Rainbouillabaisse|E5|Prisma Shrimp, Rainbow Trout, any seafood, any vegetable, Tomato
Ramen|E3|Wheat, Pork, Egg
Rhapsody Roll|E4|Rice, Flute Root, Seaweed, any vegetable
Roast|E1|any meat
Royal Burger|E5|Pork, Venison, any vegetable, Wheat, Cheese
Ruby Masoor Dal|E3|Tomato, Chili Pepper, Ruby Lentils
Sand Stew|E5|Dunebopper, Sand Fish, any vegetable, Sand Worm, any spice
Sausage and Sauerkraut Platter|E3|Pork, Cabbage, Potato
Schnitzel|E3|Poultry, Wheat, Canola
Sesame Seed Bagel|E2|Wheat, any sweet
Shawarma|E5|Venison, Cinnamon, Garlic, Rice, Lemon
Shish Taouk|E5|Poultry, Rice, Lemon, Oregano, Garlic
Sweet and Sour Stir-Fry|E5|Poultry, Dreamango, Pineapple, Canola, Broccoli
Tandoori Chicken|E4|Poultry, Chili Pepper, Cumin, Paprika
Tofu|E1|Soya
Tourtière|E4|Venison, Wheat, Potato, any vegetable
Turkey Leg|E4|Poultry, Cumin, Agave, Paprika
Turnip Tartiflette|E3|Pork, Cheese, Turnip
Vegetarian Turnip Tartiflette|E3|Mushroom, Turnip, Soya
Yakisoba|E3|Pork, Wheat, Cabbage
Apple Sauce|D2|Apple, Cinnamon
Basil Berry Salad|D3|Blueberry, Strawberry, Basil
Caramel Macarons|D3|Almonds, Egg, Agave
Charlotte Cake|D3|Wheat, Agave, Strawberry
Chocolate Macarons|D3|Almonds, Egg, Cocoa Bean
Cinnamon Donut|D4|Cinnamon, Wheat, Egg, any sweet
Cotton Candy|D2|Sugarcane, Agave
Croissant|D2|Wheat, Butter
Cupcakes|D4|Wheat, Egg, Cherry, Agave
Danish|D4|Butter, Wheat, 2 × any fruit
Dreamango Boba Tea|D3|Milk, Dreamango, Sugarcane
French Macarons|D2|Almonds, Egg
Fruit Milkshake|D3|Slush Ice, Milk, any fruit
Glazed Donut|D3|Wheat, Egg, any sweet
Gourmet Grubs|D3|Sea Snail, Sand Worm, Scorpion
Jam Macarons|D3|Almonds, Egg, any fruit
Kanelbulle|D4|Wheat, Egg, Butter, Cinnamon
Kouign-Amann|D4|Wheat, 2 × Butter, Agave
Maamouls|D3|Wheat, Almonds, Dates
Makrout|D4|Wheat, Canola, Cinnamon, Dates
Melon Boba Tea|D3|Milk, Melon, Sugarcane
Mooncake|D4|Wheat, Beans, Canola, Agave
Nestling Crepe|D4|Wheat, Egg, Milk, Nestling Pear
Pear Upside-Down Cake|D3|Nestling Pear, Egg, Wheat
Pineapple Soft Serve|D2|Slush Ice, Pineapple
Popcorn|D2|Corn, Canola
Raspberry Jam Sandwich|D2|Wheat, Raspberry
Spicy Macarons|D3|Almonds, Egg, Chili Pepper
Spiky Berry Pie|D5|Cactoberries, Wheat, Butter, Strawberry, any spice
Stellar Milkshake|D3|Slush Ice, Milk, Cosmic Figs
Strawberry Pie|D3|Wheat, Butter, Strawberry
Strawberry Shortcake|D3|Wheat, Egg, Strawberry
Stuffed Dates|D2|Almonds, Dates
Sugar-Free Banana Muffin|D2|Wheat, Banana
Sugar-Free Blueberry Muffin|D2|Wheat, Blueberry
Sugar-Free Fruit Explosion Muffin|D4|Wheat, 2 × any fruit, Agave
Sugar-Free Fruit Muffin|D2|Wheat, any fruit
Sweet Popcorn|D3|Corn, Canola, Agave
Sweet Tofu|D2|Soya, any fruit
Taiyaki|D2|Sand Fish, Beans
Vanilla Macarons|D3|Almonds, Egg, Vanilla`,
sv: `
Ambrosia Smoothie|A2|Ambrosia, Plain Yogurt
Baked Feta & Olives|A2|Flyleaf Feta, Olives
Cape Gooseberry Smoothie|A2|Cape Gooseberry, Plain Yogurt
Faerie Rye Crackers|A1|Faerie Rye
Golden Apple Smoothie|A2|Golden Apple, Plain Yogurt
Greek Potatoes|A5|Potato, Garlic, Salt Crystal, any fruit, any spice
Honeydew Smoothie|A2|Honeydew Melon, Plain Yogurt
Lightning Bolt|A5|2 × Lightning Spice, Lamprey, Stygian Mudskipper, any sweet
Olympian Tapenade|A4|Elysian Grain, Honeydew Melon, Olives, any spice
Persimmon Smoothie|A2|Persimmon, Plain Yogurt
Radicchio Slaw|A4|Radicchio, Cauliflower, Radish, Green Beans
Sautéed Porcini|A2|Porcini Mushrooms, Garlic
Simple Chia Pudding|A1|Chia Seeds
Sparkling Ambrosia|A2|Ambrosia, Lightning Spice
Spiral Strawberry Smoothie|A2|Spiral Strawberries, Plain Yogurt
Tzatziki|A3|Cucumber, Garlic, Plain Yogurt
A Very Unusual Tea Time|E4|Spiral Strawberries, Sour Berries, Plain Yogurt, Salt Crystal
Aquatic Escargot|E3|Trumpet Snail, Garlic, Salt Crystal
Arcane Garlic Crab|E4|Garlic, Sorcerer Hat Hermit Crab, Salt Crystal, any spice
Argossian Pizza|E5|Flyleaf Feta, Elysian Grain, Onion, Olives, any vegetable
Barley Salad|E4|Barley, Cauliflower, Radish, any spice
Cacio e Pepe|E3|Flyleaf Feta, Elysian Grain, Black Pepper
Cape Gooseberry Chia Pancakes|E4|Cape Gooseberry, Chia Seeds, Wheat, Shovel Bird Eggs
Caprese Salad|E5|Flyleaf Feta, Olives, Salt Crystal, any vegetable, any spice
Cauliflower Steak|E1|Cauliflower
Chia Pudding|E4|Chia Seeds, Rhubarb, Cinnamon, any sweet
Chia Seed Bread|E3|Chia Seeds, Wheat, Shovel Bird Eggs
Chimera Skewer|E5|Trumpet Snail, Hippocampus, Flying Fish, Brussels Sprout, any fish
Electric Radicchio & Persimmon Salad|E3|Lightning Spice, Radicchio, Persimmon
Flying Fish Quenelles|E5|Flying Fish, Flyleaf Feta, Porcini Mushrooms, any vegetable, any dairy or oil
Garlic Steam Mussels|E3|Mussel, Garlic, Onion
Grecian Baked Fish|E5|Stygian Mudskipper, Olives, Ambrosia, Salt Crystal, Elysian Grain
Greek Salad|E5|Flyleaf Feta, Olives, Radish, Cucumber, any vegetable
Green Bean Casserole|E3|Green Beans, Onion, Porcini Mushrooms
Grilled Koi Gyro|E5|Koi, Wheat, Olives, Cucumber, any spice
Hermit Crab Pasta|E3|Sorcerer Hat Hermit Crab, Wheat, any spice
Hippocampus Cepelinai Dumplings|E5|Hippocampus, Potato, Spiral Strawberries, Onion, Black Pepper
Koi Sashimi|E1|Koi
Lamprey Sashimi|E1|Lamprey
Loaded Breakfast Yogurt|E4|Plain Yogurt, Spiral Strawberries, Ambrosia, Oats
Loaded Golden Apple Porridge|E4|2 × Oats, Ambrosia, Golden Apple
Loaded Honeydew Porridge|E4|2 × Oats, Ambrosia, Honeydew Melon
Loaded Persimmon Porridge|E4|2 × Oats, Ambrosia, Persimmon
Loaded Rhubarb Porridge|E4|2 × Oats, Ambrosia, Rhubarb
Loaded Sea Grape Porridge|E4|2 × Oats, Ambrosia, Sea Grapes
Lupine Cullen Skink|E4|Sea Wolf, Potato, Onion, Plain Yogurt
Mussel Risotto|E5|Mussel, Rice, Garlic, Olives, any spice
Oatmeal|E1|Oats
Olive Plate|E1|Olives
Persimmon Chia Pancakes|E4|Persimmon, Chia Seeds, Wheat, Shovel Bird Eggs
Radicchio-Stuffed Porcini|E3|Radicchio, Porcini Mushrooms, Black Pepper
Roasted Barley & Veggies|E5|Barley, Onion, Flyleaf Feta, Brussels Sprout, any vegetable
Roasted Brussels Sprouts|E2|Brussels Sprout, Garlic
Roasted Green Beans|E2|Green Beans, Garlic
Salt-Baked Sea Wolf|E2|Salt Crystal, Sea Wolf
Salt-Pickled Cauliflower|E3|Salt Crystal, Cauliflower, any spice
Salt-Pickled Garlic|E3|Salt Crystal, Garlic, any spice
Salt-Pickled Green Beans|E3|Salt Crystal, Green Beans, any spice
Salt-Pickled Radicchio|E3|Salt Crystal, Radicchio, any spice
Salt-Pickled Radish|E3|Salt Crystal, Radish, any spice
Salt-Pickled Sea Grapes|E3|Salt Crystal, Sea Grapes, any spice
Scottish Porridge|E2|Oats, any fruit
Sea Grape Chia Pancakes|E4|Sea Grapes, Chia Seeds, Wheat, Shovel Bird Eggs
Seaweed Salad|E4|Sea Grapes, Radish, Black Pepper, any vegetable
Shovel Bird Eggs Benedict|E4|Shovel Bird Eggs, Spiral Strawberries, Elysian Grain, Salt Crystal
Soda Bread & Feta|E3|Flyleaf Feta, Wheat, Salt Crystal
Spanakopita|E5|Spinach, Flyleaf Feta, Onion, Garlic, any spice
Spiral Strawberry Chia Pancakes|E4|Spiral Strawberries, Chia Seeds, Wheat, Shovel Bird Eggs
Sprout-Stuffed Porcini|E3|Porcini Mushrooms, Brussels Sprout, Black Pepper
Squash-Stuffed Porcini|E3|Porcini Mushrooms, Ring Squash, Black Pepper
Squid Sashimi|E1|Squid
Steamed Mussels|E1|Mussel
Stuffed Ring Squash|E3|Ring Squash, Ambrosia, Garlic
Tuna Sashimi|E1|Tuna
Aphrodite's Delight|D2|Ambrosia, Golden Apple
Cape Gooseberry Sour Fondue|D2|Cape Gooseberry, Sour Berries
Cinnamon Cake|D4|Cinnamon, Wheat, Shovel Bird Eggs, Plain Yogurt
Cinnamon Cookies|D4|Cinnamon, Wheat, Plain Yogurt, any sweet
Golden Apple Pie|D3|Golden Apple, Wheat, Shovel Bird Eggs
Honeydew Sour Fondue|D2|Honeydew Melon, Sour Berries
Lightning Cake|D4|Lightning Spice, Wheat, Shovel Bird Eggs, Plain Yogurt
Lightning Cookies|D4|Lightning Spice, Wheat, Plain Yogurt, any sweet
Merryweather's Gingersnaps|D5|Ginger, Nutmeg, Sour Berries, Faerie Rye, Shovel Bird Eggs
Nutmeg Cake|D4|Nutmeg, Wheat, Shovel Bird Eggs, Plain Yogurt
Nutmeg Cookies|D4|Nutmeg, Wheat, Plain Yogurt, any sweet
Persimmon Pie|D3|Persimmon, Wheat, Shovel Bird Eggs
Persimmon Sour Fondue|D2|Persimmon, Sour Berries
Rice Pudding|D3|Rice, Oats, Vanilla
Sour Berry Dessert|D2|Sour Berries, Ambrosia
Sour Berry Pie|D3|Sour Berries, Wheat, Shovel Bird Eggs
Spicy Yogurt|D2|Plain Yogurt, any spice
Spiral Strawberry Pie|D3|Spiral Strawberries, Wheat, Shovel Bird Eggs
Spiral Strawberry Sour Fondue|D2|Spiral Strawberries, Sour Berries
Strawberry Rhubarb Pie|D4|Spiral Strawberries, Rhubarb, Wheat, Plain Yogurt
Underworld Cake|D5|Nutmeg, Faerie Rye, Ambrosia, Shovel Bird Eggs, Plain Yogurt
Vanilla Yogurt|D2|Vanilla, Plain Yogurt`,
wm: `
Alpine Fishcakes|A2|Dill, Red Alpine Bass
Buttermilk Borscht|A4|Beetroot, Dill, Milk, Egg
Fizzy Nectar Soda|A2|Bonsai Star Fruit, Slush Ice
Rosehip Honey Tea|A1|Honey Coral
Scarlet Bouquet Salad|A1|Scarlet Kale
Smoked Fish Charcuterie Spread|A4|Wheat, Tuna, Mountain Whitefish, any fish
101 Teeny Tiny Dalmatian Cupcakes|E4|Dark Chocolate Coffee Beans, Wheat, Egg, Sugarcane
Afternoon Tea Set|E4|Dark Chocolate Coffee Beans, Pearly Barley, Pincushion Peach, any vegetable
Baked Whitefish and Roasted Beets|E2|Beetroot, Mountain Whitefish
Beet-iful Spaetzle|E3|Beetroot, Egg, Wheat
Bread Bowl Pumpkin Soup|E4|Tigger Fish, Fairy Kamut, Pumpkin, Milk
Button Stew|E2|Button Mushroom, Carrot
Eton Mess|E3|Red Currants, Pincushion Peach, Egg
Felted Breakfast Spread|E3|Button Mushroom, Egg, Satin-Finned Betta
Fishy Pineapple Jelly|E5|Measuring-Tape Snail, Jellied Fish, Crab, Scarlet Kale, any fish
Friendly Bento|E4|Tigger Fish, Scarlet Kale, Honey Coral, any vegetable
Honey-Glazed Carrots|E3|Honey Coral, Carrot, Dill
Honey Pancakes|E3|Honey Coral, Wheat, Egg
Horace's Ham Sandwich|E3|Pearly Barley, Cheese, any vegetable
Jellied Fish Terrine|E1|Jellied Fish
Jellied Salad|E2|Jellied Fish, Scarlet Kale
Kanine Krunchies Cereal|E2|Pearly Barley, Pincushion Peach
Pixie Pizza|E5|Fairy Kamut, Fairy Sprinkles, Button Mushroom, Cheese, Tomato
Scarlet Kale and Cheese Pinwheels|E3|Scarlet Kale, Cheese, Wheat
Stargazy Pie|E4|Measuring-Tape Snail, Satin-Finned Betta, Red Alpine Bass, Wheat
Vintage Peach Trifle|E5|Pincushion Peach, Pearly Barley, Milk, Sugarcane, any fruit
Beauty and the Beets Napoleon|D5|Red Currants, Beetroot, Butter, Egg, Milk
Beet Brownie Stack|D3|Beetroot, Egg, any sweet
Beet Sugar Sculpture|D2|Beetroot, Sugarcane
Fairy Boot Cake|D5|Fairy Kamut, Honey Coral, Dark Chocolate Coffee Beans, Egg, Butter
Fairy Bread|D2|Fairy Kamut, Fairy Sprinkles
Fairy Wands|D3|Bonsai Star Fruit, Lollipop Fruit, any fruit
Pixie Ice Cream Dome Cake|D4|Fairy Kamut, Fairy Sprinkles, Slush Ice, Red Currants
Red Currant Linzer Cookies|D4|Red Currants, Sugarcane, Wheat, Butter
Red Currant Valley Cakes|D3|Red Currants, Milk, Egg
Tigger Tails|D2|Lollipop Fruit, Fairy Sprinkles`,
hw: `
Warm Milk & Honey|A2|Milk, Golden Honey
Honeycrunch Bar|A2|Sweet Chestnut, Golden Honey
Sweet Acorn Porridge|A3|Acorn Snail, any fruit, any grain
Blustery Day Soup|A4|any dairy or oil, Mushroom, Truffle, Golden Honey
Honey-Glazed Plush Fish|E3|Plush Fish, any vegetable, Golden Honey
Rabbit's Garden Pie|E5|Golden Pattypan, Parsnip, Pufflebud Pods, Carrot, any grain
Toasted Picnic Sandwich|E5|Golden Honey, Parsnip, any dairy or oil, Tree Resin, any spice
Foresty Quiche|E5|any fish, any dairy or oil, Juniper Berry, Truffle, Golden Pattypan
Honey Macarons|D4|Golden Honey, Sweet Jelly, any grain, Sweet Chestnut
Honey Triffle|D4|Pufflebud Pods, Golden Honey, Tree Resin, Juniper Berry
Brunchfast|D4|Sweet Jelly, Butter, Egg, any fruit
Pooh's Birthday Cake|D5|Golden Honey, any sweet, any dairy or oil, any fruit, any grain`,
ks: `
Bagna Càuda|A3|Anchovy, Butter, any spice
Candied Oyster|A2|Oyster, Gummy Bean
Friendly Fish Crackers|A3|Mango Wrasse, Wheat, any vegetable
Gourd Luck Oysters|A3|Oyster, Mermaid Gourd, Magical Ivy
Kraken's Catch|A4|Mini-Kraken, Dreamlight Avocado, any dairy or oil, any fruit
Luminous Hibiscus Tea|A1|Luminous Hibiscus
Sea Biscuit|A3|Anchovy, Rice, Sweet Heart of Palm
Sweet Heart of Palm Ceviche|A3|Sweet Heart of Palm, Tomato, any spice
Sweet Hearty Soup|A3|Igloo Crab, Candy Corn, Tomato
Sweetheart Salad|A2|Dreamlight Avocado, Sweet Heart of Palm
Taro Fritters|A2|any grain, Twilight Taro
Unicorn Fish Tartare|A1|Unicorn Fish
Gourd Time Salad|E4|Mermaid Gourd, Tomato, any vegetable, Magical Ivy
Gourd-geous Casserole|E5|Unicorn Fish, Mermaid Gourd, Cheese, any vegetable, any spice
Inky Pasta|E2|Mini-Kraken, Wheat
Jellyfish Salad|E4|Jellyfish, Tomato, Soya, any vegetable
Kraken Tart|E3|Mini-Kraken, Wheat, Lychee
Mango Wrasse Curry Rice|E3|Mango Wrasse, Rice, any spice
Pirate Ship Hot Dog|E4|Dreamlight Avocado, Wheat, Soya, any vegetable
Sushi Ship Platter|E5|Anchovy, Rice, Electric Eel Kelp, Luminous Hibiscus, any fish
Sweet Frozen Crab|E4|Igloo Crab, Jellyfish, 2 × any fruit
Treasure Map Pizza|E4|Anchovy, Wheat, Dreamlight Avocado, Tomato
Candy Corn Tart|D1|Candy Corn
Chocolate-Covered Mapleberries|D2|Mapleberry, Cocoa Bean
Churros with Sweet Syrup|D3|Wheat, Butter, Gummy Bean
Crepe Cone|D5|Sherbet Cane Straw, Mapleberry, Egg, any fruit, any grain
Cute Cake Pops|D4|Sherbet Cane Straw, Butter, Milk, any grain
Cute Sugar Cookies|D2|Sherbet Cane Straw, Butter
Frosting Pudding|D2|2 × Gummy Bean
Ice Cream Sandwich|D3|Sherbet Cane Straw, Wheat, Cocoa Bean
Mapleberry Mochi|D3|Rice, Mapleberry, Gummy Bean
Mermaid Milkshake|D4|Milk, Pomegranate, any fruit, any sweet
Pomegranate Dumplings|D2|Rice, Pomegranate
Purple Pastry|D4|Twilight Taro, Pomegranate, any sweet, any grain
Seashell Madeleines|D3|Wheat, Pomegranate, any sweet
Stuffed Lychees|D2|Lychee, Luminous Hibiscus
Taro Turtle Bread|D2|Wheat, Twilight Taro`
};
