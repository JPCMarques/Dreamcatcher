// How the game's Collection menu nests things: category, then collapsible groups. Items keep their own lists and saved ticks.
window.DC = window.DC || {};
// Ingredients by type, in the game's order. Fish and other catches not named here go under Fish.
DC.ingredientGroups = {
"Vegetables":"Asparagus; Bamboo; Beans; Beetroot; Bell Pepper; Broccoli; Brussels Sprout; Cabbage; Candy Corn; Carrot; Cauliflower; Celery; Chili Pepper; Corn; Cucumber; Dreamlight Avocado; Eggplant; Flute Root; Golden Pattypan; Green Beans; Gummy Bean; Leek; Lettuce; Mermaid Gourd; Mushroom; Okra; Onion; Parsnip; Porcini Mushrooms; Potato; Pumpkin; Radicchio; Radish; Ring Squash; Ruby Lentils; Scarlet Kale; Seaweed; Spinach; Sweet Heart of Palm; Tomato; Turnip; Twilight Taro; Yam; Zucchini",
"Fruit":"Almonds; Apple; Banana; Blueberry; Bonsai Star Fruit; Cactoberries; Cape Gooseberry; Cherry; Cocoa Bean; Coconut; Coffee Bean; Cosmic Figs; Dark Chocolate Coffee Beans; Dates; Dreamango; Dreamlight Fruit; Festive Cocoa Bean; Golden Apple; Gooseberry; Grapes; Honeydew Melon; Juniper Berry; Lemon; Lollipop Fruit; Lychee; Mapleberry; Melon; Nestling Pear; Persimmon; Pincushion Peach; Pineapple; Pomegranate; Pufflebud Pods; Raspberry; Red Currants; Rhubarb; Sea Grapes; Sour Berries; Spiral Strawberries; Strawberry; Sweet Chestnut",
"Spices & Herbs":"Ambrosia; Basil; Black Pepper; Button Mushroom; Chrysanthemum Tea Leaves; Cinnamon; Cumin; Dill; Garlic; Ginger; Jasmine Tea Leaves; Lightning Spice; Luminous Hibiscus; Magical Ivy; Majestea; Mint; Nutmeg; Oolong Tea Leaves; Oregano; Paprika; Salt Crystal; Truffle; Vanilla",
"Grains":"Barley; Elysian Grain; Faerie Rye; Fairy Kamut; Oats; Pearly Barley; Rice; Sherbet Cane Straw; Wheat",
"Fish":"",
"Seafood":"Acorn Snail; Brilliant Blue Starfish; Clam; Crab; Festive Squid; Hippocampus; Lobster; Measuring-Tape Snail; Mussel; Octopus; Oyster; Pretty Pink Starfish; Prisma Shrimp; Scallop; Sea Snail; Shrimp; Sorcerer Hat Hermit Crab; Squid; Trumpet Snail",
"Protein":"Butter; Canola; Cheese; Chia Seeds; Egg; Egg-cellent Fruit; Fishy Green Egg; Flyleaf Feta; Milk; Olives; Peanut; Plain Yogurt; Purple Spring Egg; Sand Worm; Scorpion; Shovel Bird Eggs; Soya; Spring V-EGG-etable; Tree Resin; Wild Spring Egg",
"Meat":"Pork; Poultry; Venison",
"Sweet":"Agave; Blue Marshmallow; Fairy Sprinkles; Golden Honey; Heart-Shaped Chocolates; Honey Coral; Pink Marshmallow; Sugarcane; Sweet Jelly",
"Frozen":"Slush Ice"
};
DC.notableCompanions = "Abigail the Goose; Amelia the Goose; Baby Pegasus; BB-8; Dinah; Fantasia Broomstick; Figaro; Heihei; Lucifer; Lucky; Magic Carpet; Maleficent's Raven; Max; Meeko; Mochi; Nana; Percy; Pluto; Pua; R2-D2; Rajah; The Footstool; Zero";
DC.adventureCompanions = "Dory; Flounder; Sebastian";
// Crafting recipes not named here are furniture. Path, road, fence and similar names are matched in model.js.
DC.craftingGroups = {
"Refined Materials":"Brick; Coal Ore; Empty Vial; Fabric; Fiber; Four-Leaf Clover; Glass; Gold Ingot; Gold Nugget; Iron Ingot; Night Shard; Pixel Shard Duplicates; Purple Button; Rope; Seaweed; Soil; Tinkering Parts; Honeyed Memory; Purified Night Shard; Delicious Gift; Handcrafted Gift; Naughty Gift; Shiny Gift; V-EGG-etable Seed; Brass Ingot; Bronze Ingot; Electric Power; Mechanical Parts; Electric Kelp Linen; Restored Doubloons; Blue Bird Snippet; Blue Demon Snippet; Green Bird Snippet; Green Demon Snippet; Green Frog Snippet; Pink Demon Snippet; Pink Frog Snippet; Purple Frog Snippet; Red Bird Snippet; Red Demon Snippet; Shadowy Bird Snippet; Shadowy Demon Snippet; Shadowy Frog Snippet; Yellow Bird Snippet; Yellow Frog Snippet",
"Enchantments":"Dreamlight; Even More Miraculous Fishing Bait; Even More Miraculous Growth Elixir; Even More Miraculous Pickaxe Polish; Even More Miraculous Shovel Varnish; Digging Training Manual; Fishing Training Manual; Foraging Training Manual; Gardening Training Manual; Mining Training Manual; Miracle Fishing Bait; Miracle Growth Elixir; Miracle Pickaxe Polish; Miracle Shovel Varnish; Pixelized Cooking Flame; Superior Pixelized Cooking Flame; Timebending Training Manual; Snippet-Catching Training Manual; Honeyglow Flower Elixir",
"Paving":"Tatooine Sand; Asphalt; Asphalt with Border; Deluxe Sugar Cookie Pavement; Sugar Cookie Pavement; Snowy Stones",
"Fences":"Black Metal Barrier; Flowering Wood Fencing; Iron Spike and Brick Fence — Base",
"Furniture":"Ancient Gear Corner Tile; Ancient Gear Tile; Snowy Alpine Half Arch with Fence; Shiny Doubloon Path; Jelly Bean Path; Seashell Mosaic Path; Scattered Doubloon Path; Strewn Doubloon Path"
};
