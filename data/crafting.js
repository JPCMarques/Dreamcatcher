// Crafting recipes: name|materials (quantity first).
window.DC = window.DC || {};
DC.crafting = {
dv: `
Brick|5 Clay, 1 Coal Ore
Coal Ore|Charcoal
Empty Vial|3 Glass
Fabric|5 Cotton
Fiber|1 Seaweed (makes 5)
Four-Leaf Clover|10 Three-Leaf Clover, 500 Dreamlight (Lucky You! event)
Glass|5 Sand, 1 Coal Ore
Gold Ingot|5 Gold Nugget, 1 Coal Ore
Gold Nugget|Gold Shard
Iron Ingot|5 Iron Ore, 1 Coal Ore
Rope|8 Fiber
Tinkering Parts|2 Iron Ingot (makes 3)
Dreamlight|10 Dream Shard (makes 250)
Purified Night Shard|5 Night Shard, 1 Dream Shard
Miracle Fishing Bait|10 Vitalys Crystal, 5 Red Algae, 500 Dreamlight
Even More Miraculous Fishing Bait|20 Vitalys Crystal, 10 Red Algae, 1,000 Dreamlight
Miracle Growth Elixir|10 Vitalys Crystal, 10 Rich Soil, 500 Dreamlight
Even More Miraculous Growth Elixir|20 Vitalys Crystal, 20 Rich Soil, 1,000 Dreamlight
Miracle Pickaxe Polish|10 Vitalys Crystal, 5 Onyx, 500 Dreamlight
Even More Miraculous Pickaxe Polish|20 Vitalys Crystal, 10 Onyx, 1,000 Dreamlight
Miracle Shovel Varnish|10 Vitalys Crystal, 10 Dry Wood, 500 Dreamlight
Even More Miraculous Shovel Varnish|20 Vitalys Crystal, 20 Dry Wood, 1,000 Dreamlight
Digging Training Manual|500 Dreamlight, 10 Pebbles, 10 Sand, 15 Soil
Fishing Training Manual|500 Dreamlight, 1 Swordfish, 2 Bream, 3 Herring
Foraging Training Manual|500 Dreamlight, 15 Banana, 6 Blueberry, 3 Basil
Gardening Training Manual|500 Dreamlight, 8 Corn, 12 Tomato, 4 Carrot
Mining Training Manual|500 Dreamlight, 1 Topaz, 1 Aquamarine, 1 Peridot
Pixelized Cooking Flame|5 Pixel Shard
Superior Pixelized Cooking Flame|10 Pixel Shard
Brick Road|2 Stone (makes 4)
Brick Road with Border|2 Stone (makes 4)
Dark Wire Mesh Fence|2 Iron Ingot (makes 3)
Dark Wood Fence|5 Dark Wood (makes 3)
Deluxe Sugar Cookie Pavement|2 Candy (makes 4)
Elegant White Fence|4 Softwood, 1 White & Pink Falling Penstemon (makes 3)
Gem & Opal Road|Stone, Aquamarine, Tourmaline (makes 4)
Gem & Opal Road with Border|Stone, Aquamarine, Tourmaline (makes 4)
Gold & Opal Road|Stone, Gold Ingot (makes 4)
Gold & Opal Road with Border|Stone, Gold Ingot (makes 4)
Golden Brick Road|Gold Ingot (makes 4)
Golden Brick Road with Border|Gold Ingot (makes 4)
Green Bamboo Fence|5 Softwood, 5 Fiber (makes 3)
Iron Spike and Brick Fence — Base|2 Iron Ingot, 3 Brick (makes 3)
Leaf-Strewn Path|Hardwood, Soil (makes 4)
Leaf-Strewn Path with Border|Hardwood, Soil (makes 4)
Loose Gravel Path|Soil, Pebbles (makes 4)
Loose Gravel Path with Border|Soil, Pebbles (makes 4)
Main Street Path|Clay, Pebbles, Sand (makes 4)
Metal Spike Fence|2 Brick, 3 Iron Ingot (makes 3)
Muddy Path|Soil, Hardwood (makes 4)
Muddy Path with Border|Soil, Hardwood (makes 4)
Natural Rock Path|Pebbles, Sand (makes 4)
Natural Rock Path with Border|Pebbles, Sand (makes 4)
Pale Wood Fence|3 Softwood, 2 Hardwood (makes 3)
Savanna Wooden Fence|5 Hardwood (makes 3)
Sinister Brick Road|Stone, Soil (makes 4)
Sinister Brick Road with Border|Stone, Soil (makes 4)
Snowy Brick Road|Stone, Snowball (makes 4)
Snowy Brick Road with Border|Stone, Snowball (makes 4)
Sugar Cookie Pavement|2 Candy (makes 4)
Sun-Baked Earthen Road|Soil, Clay (makes 4)
Sun-Baked Earthen Road with Border|Soil, Clay (makes 4)
White Bamboo Fence|5 Softwood (makes 3)
White Picket Fence|5 Softwood (makes 3)
Wire Mesh Fence|2 Iron Ingot (makes 3)
Wrought Iron Fence|Wrought Iron (makes 3)
Ancient's Path|Stone, Pebbles, Coal Ore (makes 4)
Bayou Companion Home|15 Hardwood, 5 Blue Marsh Milkweed, 5 Orange & Red Marsh Milkweed, 10 Clay, Okra Seed
Black Flat-Top Stove|10 Iron Ingot, 3 Glass, 1 Black Passion Lily
Black Gas Stove|12 Iron Ingot, 2 Glass
Black Retro Portable Radio|5 Softwood, 2 Iron Ingot
Blue Retro Portable Radio|5 Softwood, 1 Iron Ingot, 1 Blue Star Lily
Brown Retro Portable Radio|10 Softwood, 1 Iron Ingot
Campfire|10 Iron Ingot, 7 Dry Wood, 3 Coal Ore
Chin Up White Mannequin|15 Dry Wood, 15 Fiber
Cozy Companion Home|15 Softwood, 5 Sunflower, 5 White & Red Hydrangea, 1 Topaz
Custom Signpost|10 Softwood
Delicious Gift|1 Festive Wrapping Paper, 1 Hot Cocoa, 1 Minnie's Gingerbread Cookies
Flying Companion Feeder|5 Softwood, 5 Clay, 5 Wheat, 2 Red Bell Flower
Fuzzy Friend Companion Dish|5 Clay, 5 Wheat, 2 Red Bell Flower
Gray Flat-Top Stove|10 Iron Ingot, 3 Glass
Gray Gas Stove|12 Iron Ingot, 2 Glass
Gray Mailbox|2 Iron Ingot, 10 Hardwood, 1 White Bell Flower
Hand on Hip Black Mannequin|15 Dry Wood, 15 Fiber
Handcrafted Gift|1 Festive Wrapping Paper, 1 Holiday Feast Chair
"End of the Rainbow" Cauldron|10 Four-Leaf Clover, 10 Iron Ingot, 20 Gold Ingot
Autumn Harvest Pennants|10 Dark Wood, 5 Fabric, 10 Corn, 4 Pumpkin
Autumn Wreath|2 Sunflower, 1 Rope, 3 Soil
Barrel Part|5 Dark Wood, 1 Iron Ingot
Basic Armchair|10 Hardwood, 10 Fiber
Basic Beach Chair|10 Softwood, 10 Fiber, 10 Sand
Basic Chair|5 Softwood
Basic Couch|20 Hardwood, 20 Fiber
Basic Desk|20 Hardwood
Basic Double Bed|20 Hardwood, 5 Fabric
Basic Dresser|25 Softwood
Basic Fridge|10 Iron Ingot, 10 Snowball
Basic Lamp|10 Dry Wood, 3 Fabric, 1 Glass
Basic Large Table|15 Softwood
Basic Picnic Table|10 Softwood, 20 Hardwood
Basic Side Table|10 Softwood
Basic Wardrobe|30 Softwood
Basket|6 Fiber, 1 Pink Hydrangea
Bench|5 Softwood, 1 Iron Ingot
Bistro Chair|4 Hardwood, 1 Green Rising Penstemon
Bistro Table|10 Softwood, 6 Fiber, 1 Green Rising Penstemon
Black Wrought Iron Streetlamp|5 Iron Ingot, 2 Glass, 1 Topaz
Blank Sandwich Board|15 Stone, 20 Hardwood, 10 Wheat, 5 Egg
Blue and Silver Balloon Arch|5 Iron Ingot, 5 Blue Falling Penstemon, 5 Blue Star Lily, 5 Blue Marsh Milkweed
Blue and Silver Balloon Cluster|1 Iron Ingot, 3 Blue Falling Penstemon, 3 Blue Star Lily, 3 Blue Marsh Milkweed
Blue Light High Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Aquamarine
Blue Light Low Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Aquamarine
Blue Wrought Iron Streetlamp|5 Iron Ingot, 2 Glass, 1 Aquamarine
Blue, Yellow and Pink Balloon Arch|5 Iron Ingot, 5 Pink Bromeliad, 5 Blue Falling Penstemon, 5 Yellow Bromeliad
Blue, Yellow and Pink Balloon Cluster|1 Iron Ingot, 3 Pink Bromeliad, 3 Blue Falling Penstemon, 3 Yellow Bromeliad
Bonfire Pit|15 Roasted Marshmallows, 50 Hardwood, 50 Stone, 10 Coal Ore
Botanical Witch Seating|2 Hardwood, 2 Red Bell Flower, 1 Emerald
Botanical Witch Table|5 Hardwood, 2 White Bell Flower, 2 Purple Bell Flower, 1 Aquamarine
Bountiful Marigold Basket|1 Iron Ingot, 10 Soil, 5 Hardwood
Broken Carved Pillar Base|25 Soil, 50 Stone, 15 Clay
Broken Pillar Base|25 Soil, 50 Stone, 15 Clay
Bromeliad and Marsh Milkweed Pot|1 Flower Pots, 3 Pink Bromeliad, 2 White Marsh Milkweed, 2 Blue Marsh Milkweed
Bunny Cutout|6 Dry Wood, 1 White & Red Hydrangea, 1 Red Bromeliad, 1 Orange Star Lily
Burlap Bags|10 Soil, 20 Fiber
Cardboard Cyclops Monster Panel|15 Softwood, 5 Blue Passion Lily, 1 White Passion Lily, 1 Purple Hydrangea
Cardboard Door Panel|25 Softwood, 3 Coal Ore, 3 White Passion Lily
Cardboard Dragon Panel|25 Softwood, 5 Green Passion Lily, 1 White Bell Flower, 1 Sunflower
Cardboard Fire Monster Panel|15 Softwood, 4 Orange & Red Marsh Milkweed, 3 Yellow Bromeliad
Cardboard Ogre Panel|15 Softwood, 3 Coal Ore, 5 Green Rising Penstemon, 1 White Bell Flower
Cardboard Scary Monster Panel|15 Softwood, 4 Coal Ore, 3 White Bell Flower
Cart|20 Dark Wood, 5 Iron Ingot
Charter Rug|20 Fabric
Classic Snowman|10 Snowball, 1 Carrot, 2 Fabric, 3 Pebbles
Colorful Park Bench|5 Iron Ingot, 2 Red Falling Penstemon, 3 Green Rising Penstemon, 1 Sunflower
Compass Ottoman|8 Dark Wood, 8 Iron Ingot, 12 Fabric, 15 Tinkering Parts, 2 Rope
Crate|10 Hardwood
Daisy and Marsh Milkweed Pot|1 Flower Pots, 1 Red Daisy, 2 White Marsh Milkweed
Dandelion and Rising Penstemon Pot|1 Flower Pots, 1 Dandelion, 1 Purple Rising Penstemon
DJ Booth Rig|100 Iron Ingot, 6 Topaz, 6 Aquamarine, 6 Tourmaline
Elegant Gazebo|200 Dry Wood, 50 Glass, 10 Diamond, 10 Crystal
Elegant Town Square Clock|10 Stone, 10 Hardwood, 10 Gold Ingot, 10 Blue Passion Lily
Enchanted Stage|15 Clam, 13 Scallop, 35 Clay, 20 Hardwood
Falling Penstemon and Bell Flower Pot|1 Flower Pots, 1 Blue Falling Penstemon, 2 White Bell Flower
Festive Pennants|5 Hardwood, 5 Fiber, 2 Fabric
Floral Fae Parasol|4 Red Falling Penstemon, 3 Softwood, 2 White & Pink Falling Penstemon, 1 Rope
Flower Boxes|6 Dry Wood, 2 Dandelion, 2 Pink Hydrangea, 2 Blue Marsh Milkweed
Flower Pots|6 Clay, 2 Soil
Fountain|50 Stone, 20 Pebbles, 10 Gold Ingot
Fox Cutout|6 Dry Wood, 3 Orange Houseleek
Granite Fire Bowl|20 Sand, 25 Stone, 10 Coal Ore, 3 Red Falling Penstemon
Green Light High Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Peridot
Green Light Low Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Peridot
Green Wrought Iron Streetlamp|5 Iron Ingot, 2 Glass, 1 Emerald
Green, Yellow and White Balloon Arch|5 Iron Ingot, 5 Green Rising Penstemon, 5 Dandelion, 5 White Daisy
Green, Yellow and White Balloon Cluster|1 Iron Ingot, 3 Green Rising Penstemon, 3 Dandelion, 3 White Daisy
Half-Barrel|5 Dark Wood, 1 Iron Ingot
Haughty Snowman|10 Snowball, 1 Crystal, 2 Fabric, 2 Ruby
Hay Bale|10 Fiber, 10 Wheat
Hay Bales|10 Fiber, 10 Wheat
Heavy Wooden Table|20 Softwood
Helm Bookshelf|25 Dark Wood, 5 Iron Ingot
Hesitant White Mannequin|15 Softwood, 15 Fiber
Holiday Feast Chair|5 Hardwood, 3 Fabric
Holiday Feast Plate and Cutlery|5 Clay, 1 Gold Ingot, 1 Fabric
Hydrangea and Bell Flower Pot|1 Flower Pots, 1 Blue Hydrangea, 2 Purple Bell Flower
Icy Armchair|25 Snowball, 10 Dry Wood, 10 Crystal
Impatiens and Bromeliad Pot|1 Flower Pots, 1 Purple Impatiens, 2 Yellow Bromeliad
Iron Crafting Station|10 Iron Ingot, 10 Hardwood, 1 Topaz
Jubilant Topiary|5 Clay, 5 Soil, 3 Pink Houseleek
Kinara|3 Softwood, 7 Soya
Lake Dock|8 Softwood, 1 Blue Marshmallow, 1 Pink Marshmallow
Lake Dock Boat Port|4 Softwood, 3 Blue Marshmallow, 3 Pink Marshmallow
Lamppost with Blue Light|3 Iron Ingot, 1 Glass, 1 Sapphire
Lamppost with Green Light|3 Iron Ingot, 1 Glass, 1 Emerald
Lamppost with Red Light|3 Iron Ingot, 1 Glass, 1 Garnet
Lamppost with Yellow Light|3 Iron Ingot, 1 Glass, 1 Topaz
Large Blue Chest|25 Dark Wood, 5 Gold Ingot, 5,000 Dreamlight, 5 Blue Passion Lily
Large Chest|25 Dark Wood, 5 Gold Ingot, 5,000 Dreamlight
Large Green Chest|25 Dark Wood, 5 Gold Ingot, 5,000 Dreamlight, 10 Green Passion Lily
Large Red Chest|25 Dark Wood, 5 Gold Ingot, 5,000 Dreamlight, 6 Red Nasturtium
Large White Chest|25 Dark Wood, 5 Gold Ingot, 5,000 Dreamlight, 10 White Impatiens
Large Yellow Chest|25 Dark Wood, 5 Gold Ingot, 5,000 Dreamlight, 3 Yellow Nasturtium
Left Signpost|5 Hardwood, 1 Iron Ingot
Log Cutout|4 Dry Wood, 2 White Bell Flower, 2 Orange & Red Marsh Milkweed
Lost Boys Audition Sign|10 Softwood, 5 Dry Wood, 1 Red Passion Lily, 1 Green Passion Lily
Low Sculpted Pillar|25 Soil, 50 Stone, 15 Clay
Lucky Clover Archway|1 Four-Leaf Clover, 9 Three-Leaf Clover, 5 Iron Ingot
Lucky Shamrock Banner|1 Four-Leaf Clover, 1 Glass, 1 Fiber, 1 Iron Ingot
Mailbox|4 Hardwood, 2 Stone, 2 Iron Ingot
Medium Blue Chest|25 Hardwood, 5 Iron Ingot, 1,000 Dreamlight, 3 Blue Star Lily
Medium Chest|25 Hardwood, 5 Iron Ingot, 1,000 Dreamlight
Medium Green Chest|25 Hardwood, 5 Iron Ingot, 1,000 Dreamlight, 5 Green Rising Penstemon
Medium Red Chest|25 Hardwood, 5 Iron Ingot, 1,000 Dreamlight, 10 Red Bell Flower
Medium White Chest|25 Hardwood, 5 Iron Ingot, 1,000 Dreamlight, 6 White Marsh Milkweed
Medium Yellow Chest|25 Hardwood, 5 Iron Ingot, 1,000 Dreamlight, 6 Sunflower
Menorah|1 Gold Ingot, 9 Soya
Mickey Mouse Water Tower|100 Iron Ingot, 10 Topaz, 5 White Bell Flower
Modular Dragon Body|5 Hardwood, 4 Brick, 1 Ruby
Modular Dragon Head|5 Hardwood, 4 Brick, 1 Ruby, 1 Gold Ingot
Modular Dragon Tail|5 Hardwood, 4 Brick, 1 Ruby
Moss-Covered Rock Cutout|4 Dry Wood, 2 White Daisy, 2 Green Passion Lily
Mossy Base|25 Soil, 50 Stone, 15 Clay
Mossy Circle-Carving Stone|25 Soil, 50 Stone, 15 Clay
Mossy Eye-Carving Stone|25 Soil, 50 Stone, 15 Clay
Mossy Fallen Pillar|25 Soil, 50 Stone, 15 Clay
Seaweed|1 Red Algae (makes 5)
Soil|1 Rich Soil (makes 5)
Night Shard|1 Onyx (makes 3)
Pixel Shard Duplicates|5 Pixel Shard (makes 5)
V-EGG-etable Seed|1 Egg-cellent Fruit, 1 Wild Spring Egg, 20 Dreamlight
Election Sign|25 Softwood, 3 Black Passion Lily (makes 5)
Lake Dock Corner|6 Softwood, 2 Blue Marshmallow, 2 Pink Marshmallow
Ariel's Crafting Station|40 Sand, 10 Scallop, 3 Aquamarine, 10 Gold Ingot, 20 Hardwood
Compost Bin|10 Soil, 15 Brick, 10 Dark Wood
Fishing Trap|10 Softwood
Harmonious Screen|25 Hardwood, 10 Green Passion Lily (makes 6)
Imagination Land Arch|3 Topaz, 10 Dark Wood, 2 Yellow Nasturtium
Large Marketplace Chest|2 Tinkering Parts, 2 Gold Ingot, 7 Dark Wood, 18 Dry Wood
Nasturtium and Marsh Milkweed Pot|1 Flower Pots, 1 Yellow Nasturtium, 1 Purple Marsh Milkweed
Nautical-Themed Couch|10 Dark Wood, 10 Iron Ingot, 2 Rope, 15 Tinkering Parts, 10 Fabric
Oak Tree Cutout|4 Dry Wood, 3 Orange & Red Marsh Milkweed, 2 Green Rising Penstemon
Old Barrel|5 Dark Wood, 1 Iron Ingot
Outdoor Lounge Chair|5 Roasted Marshmallows, 25 Fabric, 5 Iron Ingot, 5 S'mores
Outhouse|20 Softwood, 20 Hardwood, 10 Soil, 3 Iron Ingot
Painted Wood Table|10 Dry Wood, 5 Blue Passion Lily
Pale Gray Flat-Top Stove|10 Iron Ingot, 3 Glass
Pale Gray Gas Stove|12 Iron Ingot, 2 Glass
Palm Tree Cutout|4 Dry Wood, 3 White Passion Lily, 2 Green Passion Lily
Pampas Grass Jug|2 Iron Ingot, 5 Soil
Park Banner Lamppost|5 Iron Ingot, 1 Topaz, 10 Fiber
Park Recycling Bin|15 Softwood
Passion Lily and Houseleek Pot|1 Flower Pots, 1 Orange Houseleek, 1 White Passion Lily
Photo Backdrop|20 Hardwood, 9 Tinkering Parts, 10 Fabric, 10 Glass
Pine Tree Cutout|4 Dry Wood, 3 Orange Marsh Milkweed, 2 Green Rising Penstemon
Pink and Blue Flower Disk|1 Round Soil Area, 2 Purple Impatiens, 2 Blue Star Lily, 1 Pink Bromeliad
Pink Flat-Top Stove|10 Iron Ingot, 3 Glass, 1 Pink Houseleek
Pink Gas Stove|12 Iron Ingot, 2 Glass, 1 Pink Houseleek
Pink, Blue and Purple Flower Rectangle|1 Rectangular Soil Area, 1 Pink Houseleek, 2 Blue Marsh Milkweed, 2 Purple Impatiens
Pink, Red and Purple Flower Rectangle|1 Rectangular Soil Area, 2 Purple Hydrangea, 3 Orange Marsh Milkweed, 3 Red Bell Flower
Pink, Yellow and Black Flower Disk|1 Round Soil Area, 1 Pink Houseleek, 2 Orange Star Lily, 1 Red Nasturtium
Pirate Map on the Wall|2 Dark Wood, 2 Gold Nugget, 8 Fabric
Playful Companion Pinwheel|5 Softwood, 5 Fiber, 5 Pink Hydrangea
Playful Pumpkin Scarecrow|10 Dark Wood, 10 Fabric, 20 Wheat, 1 Pumpkin
Poplar Tree Cutout|4 Dry Wood, 3 White Daisy, 2 Green Passion Lily
Potion Seller's Wagon|10 Hardwood, 6 Blue Star Lily, 2 Emerald, 2 Aquamarine
Purple Wrought Iron Streetlamp|5 Iron Ingot, 2 Glass, 1 Amethyst
Purple, Pink and Yellow Flower Disk|1 Round Soil Area, 2 Pink Hydrangea, 2 Purple Bell Flower, 1 Yellow Daisy
Raccoon Cutout|6 Dry Wood, 3 White Passion Lily
Rainbow Rose Glass Breezeway|8 Softwood, 4 Rainbow Rose Bouquet, 3 Tinkering Parts
Rectangular Soil Area|8 Stone, 8 Soil
Red and Black Passion Lily Pot|1 Flower Pots, 1 Red Passion Lily, 2 Black Passion Lily
Red and Yellow Flower Disk|1 Round Soil Area, 2 Dandelion, 1 White Daisy, 2 Red Falling Penstemon
Red Light High Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Ruby
Red Light Low Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Ruby
Red Mailbox|2 Iron Ingot, 10 Hardwood, 1 Red Bromeliad
Red, Black, and Yellow Balloon Cluster|1 Iron Ingot, 3 Red Nasturtium, 3 Yellow Nasturtium, 3 Black Passion Lily
Red, Blue and Green Flower Rectangle|1 Rectangular Soil Area, 2 Green Passion Lily, 2 Blue Falling Penstemon, 4 Orange Nasturtium
Red, White and Purple Flower Rectangle|1 Rectangular Soil Area, 2 Red Bromeliad, 2 White Impatiens, 2 Purple Rising Penstemon
Refreshment Chest|15 Dark Wood, 10 Iron Ingot, 2 Gold Nugget
Relaxed Black Mannequin|15 Hardwood, 15 Fiber
Relaxed White Mannequin|15 Hardwood, 15 Fiber
Right Signpost|5 Hardwood, 1 Iron Ingot
Rock and Ferns Cutout|4 Dry Wood, 2 Green Passion Lily, 2 White Bell Flower
Rock Cutout|4 Dry Wood, 4 White Daisy
Romantic Arch|3 Purple Hydrangea, 6 Green Rising Penstemon, 25 Softwood, 40 Stone
Round Blue Three-Pronged Lamppost|4 Iron Ingot, 3 Glass, 3 Sapphire
Round Lamppost with Blue Light|3 Iron Ingot, 1 Glass, 1 Sapphire
Round Lamppost with Orange Light|3 Iron Ingot, 1 Glass, 1 Citrine
Round Lamppost with Pink Light|3 Iron Ingot, 1 Glass, 1 Tourmaline
Round Lamppost with White Light|3 Iron Ingot, 1 Glass, 1 Diamond
Round Orange Three-Pronged Lamppost|4 Iron Ingot, 3 Glass, 3 Citrine
Round Pink Three-Pronged Lamppost|4 Iron Ingot, 3 Glass, 3 Tourmaline
Round Soil Area|5 Stone, 5 Soil
Round White Three-Pronged Lamppost|4 Iron Ingot, 3 Glass, 3 Diamond
Rustic Clock Tower|10 Stone, 10 Hardwood, 10 Iron Ingot, 10 Clay
Rustic Wooden Case|10 Softwood
Sack|15 Fiber, 5 Soil
Scrooge McDuck's Store Sign|3 Softwood
Ship Coffee Table|10 Dark Wood, 10 Iron Ingot, 15 Tinkering Parts
Short Birdhouse|8 Softwood, 3 Yellow Bromeliad, 3 Pink Hydrangea
Slow Cooker|2,500 Dreamlight, 6 Iron Ingot, 2 Tinkering Parts, 20 Hardwood
Small Blue Chest|25 Softwood, 25 Stone, 6 Blue Falling Penstemon
Small Chest|25 Softwood, 25 Stone
Small Green Chest|25 Softwood, 25 Stone, 5 Green Rising Penstemon
Small Marketplace Chest|1 Tinkering Parts, 1 Gold Ingot, 4 Dark Wood, 9 Dry Wood
Small Red Chest|25 Softwood, 25 Stone, 10 Red Falling Penstemon
Small White Chest|25 Softwood, 25 Stone, 6 White Daisy
Small Yellow Chest|25 Softwood, 25 Stone, 6 Dandelion
Snow Hut|100 Snowball
Snow Kid|8 Snowball, 1 Carrot, 2 Fabric, 3 Pebbles
Snow Lady|10 Snowball, 1 Carrot, 2 Fabric, 3 Pebbles
Spring Stall|10 Wild Spring Egg, 10 Egg-cellent Fruit, 10 Spring V-EGG-etable, 20 Hardwood
Squirrel Cutout|6 Dry Wood, 3 Orange Marsh Milkweed
Stack of Firewood|5 Dry Wood
Stall|20 Hardwood, 3 Iron Ingot, 3 Fabric
Star Lily and Falling Penstemon Pot|1 Flower Pots, 1 Blue Star Lily, 1 White & Pink Falling Penstemon
Stellar Blue DJ Booth|100 Dry Wood, 50 Iron Ingot, 10 Blue Hydrangea
Stellar Pink DJ Booth|100 Dry Wood, 50 Iron Ingot, 10 Pink Hydrangea
Stitch's Television|12 Tinkering Parts, 5 Gold Ingot, 5 Glass
Stone Well|20 Softwood, 50 Stone, 10 Fiber
Sturdy Chair|10 Softwood
Summer Crafting Station|20 S'mores, 20 Fabric, 20 Hardwood
Sunflower and Daisy Pot|1 Flower Pots, 2 Yellow Daisy, 1 Sunflower
Sunny Side Up Arch|25 Wild Spring Egg, 25 Egg-cellent Fruit, 25 Spring V-EGG-etable, 10 Iron Ingot
Swimming Pool|300 Stone, 50 Softwood, 10 White Daisy
Tall Birdhouse|8 Softwood, 3 Blue Falling Penstemon, 3 White Daisy
Thoughtful Black Mannequin|15 Softwood, 15 Fiber
Tissue Box|3 Softwood, 2 Fiber
Tool Rack|10 Dark Wood, 4 Iron Ingot, 3 Soil
Training Mannequin|5 Hardwood, 3 Red Bell Flower, 3 Red Falling Penstemon
Tree of Holiday Cheer|15 Glass, 10 Fabric, 25 Sugarcane, 3 Topaz
Trellis|15 Softwood, 3 Soil, 2 White & Pink Falling Penstemon
Trellis Arch|15 Softwood, 3 Soil, 3 White & Pink Falling Penstemon
U-Carve-It Pumpkin|5 Softwood
Uncrafting Station|28 Mushroom, 17 Glass, 6 Purple Bell Flower, 4 Blue Passion Lily, 35 Hardwood
Vintage Cooler|15 S'mores, 5 Iron Ingot, 100 Snowball, 1,000 Dreamlight
WALL-E's Boot Bouquet|4 Purple Impatiens, 3 Yellow Daisy, 4 White Daisy, 1 White Marsh Milkweed, 5 Fabric, 2 Fiber
White Flat-Top Stove|10 Iron Ingot, 3 Glass
White Gas Stove|12 Iron Ingot, 2 Glass, 1 Black Passion Lily
White, Red and Purple Flower Disk|1 Round Soil Area, 2 White Impatiens, 2 Purple Rising Penstemon, 3 Orange & Red Marsh Milkweed
White, Yellow and Black Balloon Arch|5 Iron Ingot, 5 Sunflower, 5 Black Passion Lily, 5 White Marsh Milkweed
White, Yellow and Black Balloon Cluster|1 Iron Ingot, 3 Sunflower, 3 Black Passion Lily, 3 White Marsh Milkweed
Wide Arched Window|20 Dark Wood, 12 Glass, 10 Gold Nugget
Wooden Bucket|3 Softwood, 1 Iron Ingot
Wooden Crafting Station|10 Iron Ingot, 10 Hardwood, 1 Topaz, 3 Red Falling Penstemon
Wooden Lamppost with Blue Light|4 Dry Wood, 1 Glass, 2 Iron Ingot, 1 Sapphire
Wooden Lamppost with Green Light|4 Dry Wood, 1 Glass, 2 Iron Ingot, 1 Emerald
Wooden Lamppost with Pink Light|4 Dry Wood, 1 Glass, 2 Iron Ingot, 1 Tourmaline
Wooden Lamppost with Yellow Light|4 Dry Wood, 1 Glass, 2 Iron Ingot, 1 Topaz
Wooden Table|20 Softwood, 2 Fabric
Wooden Training Dummy|2 Gold Ingot, 4 Dry Wood, 6 Hardwood, 15 Stone
Woodland Fae Copper Topiary|2 Soil, 1 Green Rising Penstemon, 1 Peridot
Wrought Iron Arch|10 Iron Ingot, 4 Fabric
Yellow and White Flower Rectangle|1 Rectangular Soil Area, 2 White Daisy, 1 Yellow Bromeliad, 3 Orange Star Lily
Yellow Light High Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Topaz
Yellow Light Low Beach Torch|5 Softwood, 5 Fiber, 3 Sand, 1 Topaz
Yellow, Green and Purple Flower Rectangle|1 Rectangular Soil Area, 2 Purple Falling Penstemon, 2 Dandelion, 2 Green Rising Penstemon
Yellow, Red and Black Balloon Arch|5 Iron Ingot, 5 Red Nasturtium, 5 Black Passion Lily, 5 Yellow Nasturtium
Yellow, Red and Blue Flower Disk|1 Round Soil Area, 4 Blue Passion Lily, 2 Red Bell Flower, 4 Sunflower
Yule Goat|50 Wheat, 2 Fabric
Zen Garden|100 Stone, 100 Pebbles, 200 Sand
Giant Meatball|2 Tomato, 2 Chili Pepper, 3 Clay
Mickey's Halloween Candy Bowl|5 Clay, 2 Green Candy, 2 Purple Candy, 2 Red Candy
Royal Blossom Column|8 Red Rose, 8 Clay, 40 Stone (makes 4)
Sandcastle Door|5 Sand, 2 Clay, 1 Seaweed
Sandcastle Tower|8 Sand, 2 Clay, 2 Seaweed
Sandcastle Tower Corner|8 Sand, 2 Clay, 2 Seaweed
Sandcastle Tower Wall|8 Sand, 2 Clay, 2 Seaweed
Sandcastle Wall|5 Sand, 2 Clay, 1 Seaweed
Saucery Extract|1 Wheat, 3 Tomato, 2 Chili Pepper, 3 Clay
Uncooked Spaghetti Wall|3 Wheat, 2 Tomato, 1 Chili Pepper, 3 Clay
Ancient's Road|1 Stone, 1 Pebbles, 1 Coal Ore (makes 4)
Blue Egg Lamppost|5 Fishy Green Egg, 1 Sapphire, 1 Glass, 2 Gold Ingot, 1 Stone
Green Egg Lamppost|5 Fishy Green Egg, 1 Emerald, 1 Glass, 2 Gold Ingot, 1 Stone
Purple Egg Lamppost|5 Fishy Green Egg, 1 Amethyst, 1 Glass, 2 Gold Ingot, 1 Stone
Red Egg Lamppost|5 Fishy Green Egg, 1 Ruby, 1 Glass, 2 Gold Ingot, 1 Stone
Yellow Egg Lamppost|5 Fishy Green Egg, 1 Citrine, 1 Glass, 2 Gold Ingot, 1 Stone
Wonderland Candle|3 Tinkering Parts, 6 Glass, 9 Coal Ore, 10 Red Bell Flower, 12 Yellow Daisy
"Don't Put 'Em All in One Basket" Basket|10 Wild Spring Egg, 10 Egg-cellent Fruit, 5 Spring V-EGG-etable, 20 Fiber
Basic Parasol and Towel|10 Fiber, 10 Sand
Basic Rug|20 Fiber
Woodland Fae String Lights|2 Fiber, 1 Peridot, 1 Garnet
Asphalt|1 Sand, 1 Pebbles, 1 Coal Ore
Asphalt with Border|1 Sand, 1 Pebbles, 1 Coal Ore
Fancy Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Large Round Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Large Square Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Round Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Square Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Tall Round Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Tall Square Gift Box|2 Festive Wrapping Paper, 1 White Daisy
Egg Banner|5 Fishy Green Egg, 5 Purple Spring Egg, 5 Wild Spring Egg, 5 Egg-cellent Fruit, 5 Spring V-EGG-etable
Egg-cellent Balloons|10 Purple Spring Egg, 5 Wild Spring Egg, 5 Egg-cellent Fruit, 5 Spring V-EGG-etable, 5 Rope
Hanging Egg Chair|25 Purple Spring Egg, 20 Wild Spring Egg, 20 Egg-cellent Fruit, 20 Spring V-EGG-etable
Over Easy Chair|5 Wild Spring Egg, 5 Egg-cellent Fruit
Spring Egg Bounty|15 Wild Spring Egg, 15 Egg-cellent Fruit, 15 Spring V-EGG-etable, 50 Stone
Pastel Egg Cooking Station|15 Fishy Green Egg, 5 Purple Spring Egg, 1 Onyx
Christmas Town Conveyer|2 Festive Wrapping Paper, 1 Red Daisy, 1 Aquamarine, 1 Coal Ore
Christmas Town Conveyer Platform|2 Festive Wrapping Paper, 1 Green Rising Penstemon, 1 Garnet, 1 Coal Ore
Christmas Town Toy Chute|2 Festive Wrapping Paper, 1 White Daisy, 1 Peridot, 1 Coal Ore
Naughty Gift|1 Festive Wrapping Paper, 1 Coal Ore
Shiny Gift|1 Festive Wrapping Paper, 1 Shiny Emerald, 1 Shiny Ruby
Sandman|15 Sand, 3 Clam
New Orleans Parade Arch|10 Gold Ingot, 15 Green Passion Lily, 15 Yellow Daisy, 15 Purple Marsh Milkweed
Cinderella Popcorn Bucket|40 Green Button, 15 Blue Button, 10 Red Button, 5 Purple Button
Disney Park Balloons|5 Rope, 1 White & Red Hydrangea, 1 Purple Hydrangea, 1 Yellow Daisy
Purple Button|1 Blue Button, 2 Red Button, 100 Dreamlight
Dug Pupcorn Bucket|40 Green Button, 15 Blue Button, 20 Flower Button, 5 Purple Button
Figment Popcorn Bucket|40 Green Button, 20 Flower Button, 10 Red Button, 5 Purple Button
Icy Counter|50 Snowball, 15 Crystal
Metallic Mickey Popcorn Bucket|40 Green Button, 15 Blue Button, 20 Flower Button, 5 Purple Button
Floral Fae Picnic Blanket|4 Rope, 2 Purple Falling Penstemon, 2 Dandelion, 2 Red Daisy
Mickey Mouse Park Balloons|5 Rope, 1 Purple Rising Penstemon, 1 Dandelion, 1 Blue Hydrangea
Mine Cart Popcorn Bucket|40 Green Button, 15 Blue Button, 10 Red Button, 5 Purple Button
Basic Dresser (2)|25 Softwood
Cozy Aquarium|6 Hardwood, 6 Softwood, 6 Glass, 3 Sand, 1 Herring
`,
ei: `
Brass Ingot|3 Copper, 2 Zinc, 1 Coal Ore
Bronze Ingot|4 Copper, 1 Tin, 1 Coal Ore
Electric Power|1 Copper, 3 Electric Eel
Mechanical Parts|1 Brass Ingot, 1 Bronze Ingot
Timebending Training Manual|500 Dreamlight, 2 Wooden Oar, 2 Dinglehopper, 2 Pink Bow
Ancient Fence|Ancient Plate, Mechanical Parts (makes 3)
Ancient Gear Corner Tile|Ancient Gear (makes 4)
Ancient Gear Tile|Ancient Gear (makes 4)
Ancient Tile Path|Ancient Radiator (makes 4)
Ancient Tile Road|Ancient Radiator (makes 4)
Ancient's Bamboo Fence|3 Bamboo, 1 Rope (makes 3)
Blue Bronze Pathway|Spinel, Bronze Ingot, Blue Zircon (makes 4)
Gold Bumblestone Path|3 Bumblestone, 1 Scales (makes 4)
Green and Purple Speckled Path|Plastic Scrap, Alexandrite (makes 4)
Green Bumblestone Path|3 Bumblestone, Scales, Alexandrite (makes 4)
Precious Amber Pebble Path|Pearl, Pebbles, Amber (makes 4)
Precious Pebble Path|Pearl, Pebbles, Jade (makes 4)
Red Bronze Pathway|3 Spinel, 1 Bronze Ingot (makes 4)
Stone Slab Path|2 Ancient Radiator (makes 4)
Stone Slab Road|2 Ancient Gear (makes 4)
Yellow and Blue Speckled Path|Plastic Scrap, Topaz (makes 4)
Ancient Canoe|3 Softwood, 1 Rope, 1 Amber
Ancient's Fish Vehicle|3 Stone, 1 Mechanical Parts
Ancient's Wooden Lamppost|3 Hardwood, 1 Bronze Ingot, 1 Amber
Barbecue|3 Brass Ingot, 1 Coal Ore, 1 Ancient Plate, 1 Mechanical Parts, 1 Bronze Ingot
Bird's Nest|2 Fiber, 2 Softwood
Colorful Glass Tub|3 Oasis Glass, 1 Bronze Ingot, 1 Mechanical Parts
Cooking Campfire|3 Copper, 1 Softwood, 1 Pebbles, 1 Bones
Covered Canoe|3 Softwood, 1 Rope, 1 Fabric
Large Blue Market Stall|3 Softwood, 1 Fabric, 1 Clay, 1 Green Glass-Like Flowers, 1 Mechanical Parts
Large Red Market Stall|3 Tropical Wood, 1 Fabric, 1 Clay, 1 Yellow Cactus Flower, 1 Mechanical Parts
Small Blue Market Stall|3 Softwood, 1 Fabric, 1 Clay, 1 Blue Glass-Like Flowers, 1 Mechanical Parts
Small Red Market Stall|3 Tropical Wood, 1 Fabric, 1 Clay, 1 Pink Cactus Flower, 1 Mechanical Parts
Timebending Table|10 Quartz, 10 Zinc, 3 Mechanical Parts, 3 Blue Luminescent Flower
Blend Left-Curving Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Blend Right-Curving Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Curved Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Straight Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Oswaldian Blend Left-Curving Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Oswaldian Blend Right-Curving Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Oswaldian Curved Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Oswaldian Straight Trolley Tracks|2 Tropical Wood, 1 Plastic Scrap, 2 Copper
Clay Jug|3 Clay, 1 Tropical Wood, 1 Red Luminescent Flower
Tall Clay Jar|3 Clay, 1 Tropical Wood, 1 Pink Luminescent Flower
Double Bronze & Blue Barrier|3 Spinel, 1 Bronze Ingot, 1 Blue Zircon
Double Bronze & Red Barrier|3 Spinel, 1 Bronze Ingot
Single Bronze & Blue Barrier|3 Spinel, 1 Bronze Ingot, 1 Blue Zircon
Single Bronze & Red Barrier|3 Spinel, 1 Bronze Ingot
Single Iron Post|3 Spinel, 1 Bronze Ingot
Green Cobra Statue|3 Bronze Ingot, 1 Quartz, 1 Green Fly Trap
Orange Cobra Statue|3 Bronze Ingot, 1 Quartz, 1 Orange Pitcher Plant
Purple Cobra Statue|3 Bronze Ingot, 1 Quartz, 1 Purple Fly Trap
Red Cobra Statue|3 Bronze Ingot, 1 Quartz, 1 Red Pitcher Plant
Yellow Cobra Statue|3 Bronze Ingot, 1 Quartz, 1 Yellow Pitcher Plant
Large Heap of Riches|2 Gold Ingot, 2 Brass Ingot, 1 Bronze Ingot, 1 Spinel
Adirondack Chair|3 Tropical Wood, 1 Brass Ingot, 1 Plastic Scrap
Attorney Stand|10 Tropical Wood, 5 Brass Ingot, 5 Plastic Scrap
Basic Canvas|10 Tropical Wood, 5 Fiber
Green Leafy Trellis|3 Tropical Wood, 1 Green Fly Trap
Papasan Swing Chair|3 Tropical Wood, 1 Fiber, 1 Bamboo, 1 Red Pitcher Plant
Purple Leafy Trellis|3 Tropical Wood, 1 Purple Fly Trap
Round White Basket|3 Tropical Wood, 1 Fiber, 1 White Bird of Paradise
Shallow Orange Basket|3 Tropical Wood, 1 Fiber, 1 Orange Bird of Paradise
Shallow Yellow Basket|3 Tropical Wood, 1 Fiber, 1 Yellow Bird of Paradise
Tropical Companion Home|15 Tropical Wood, 10 Bamboo, 1 Spinel, 3 Green Glass-Like Flowers
Tropical Wood Floor|3 Tropical Wood
Tropical Wood Floor — Corner|3 Tropical Wood
Ancient's Landing Wall|5 Quartz, 5 Stone
Broken Stone Pillar|3 Stone, 1 Black Glass-Like Flowers
Broken Stone Wall Corner|3 Stone, 1 Black Glass-Like Flowers
Crumbling Landing Wall|2 Quartz, 2 Stone
Metallic Flagstone Tile|3 Stone, 1 Blue Zircon
Short Ancient Pillar|3 Quartz, 3 Stone
Small Broken Stone Pillar|3 Stone, 1 Black Glass-Like Flowers
Small Broken Stone Wall Corner|3 Stone, 1 Black Glass-Like Flowers
Stony Bench|3 Stone
Tall Ancient Pillar|5 Quartz, 5 Stone
Blue Ancient's Lamppost|3 Quartz, 1 Oasis Glass, 1 Electric Power, 1 Blue Zircon
Green Ancient's Lamppost|3 Quartz, 1 Oasis Glass, 1 Electric Power, 1 Jade
Orange Ancient's Lamppost|3 Quartz, 1 Oasis Glass, 1 Electric Power, 1 Amber
Purple Ancient's Lamppost|3 Quartz, 1 Oasis Glass, 1 Electric Power, 1 Alexandrite
Red Ancient's Lamppost|3 Quartz, 1 Oasis Glass, 1 Electric Power, 1 Garnet
Yellow Ancient's Lamppost|3 Quartz, 1 Oasis Glass, 1 Electric Power, 1 Bumblestone
Stone Jacuzzi|3 Quartz, 1 Copper, 1 Plastic Scrap, 1 Electric Power
Corner Wall Shelf|3 Bamboo, 1 Zinc, 1 Plastic Scrap
Small Wall Shelf|3 Bamboo, 1 Zinc, 1 Plastic Scrap
Wall Shelf|3 Bamboo, 1 Zinc, 1 Plastic Scrap
Bamboo Bench|3 Bamboo, 1 Fiber
Orange BBQ Tools|3 Brass Ingot, 1 Bamboo, 1 Orange Pitcher Plant
Red BBQ Tools|3 Brass Ingot, 1 Bamboo, 1 Red Pitcher Plant
Yellow BBQ Tools|3 Brass Ingot, 1 Bamboo, 1 Yellow Pitcher Plant
Medium Heap of Riches|1 Gold Ingot, 1 Brass Ingot, 1 Spinel
Small Heap of Riches|3 Gold Nugget, 1 Brass Ingot
Cactus Grove|1 Round Soil Area, 1 Pink Cactus Flower, 1 Yellow Cactus Flower, 1 White Cactus Flower, 1 Purple Cactus Flower
Yellow and Purple Cactus Grove|1 Round Soil Area, 1 Yellow Cactus Flower, 1 Purple Cactus Flower
Yellow Cactus Pot|3 Flower Pots, 1 Yellow Cactus Flower
Yellow Flower Disk|3 Round Soil Area, 1 Yellow Bird of Paradise, 1 Yellow Cactus Flower, 1 Yellow Pitcher Plant
Yellow Flower Rectangle|3 Rectangular Soil Area, 1 Yellow Bird of Paradise, 1 Yellow Cactus Flower, 1 Yellow Pitcher Plant
Gold Bumblestone Block|3 Bumblestone, 1 Scales
Green Bumblestone Block|3 Bumblestone, 1 Scales, 1 Alexandrite
Orange Tea Set|3 Fiber, 1 Tin, 1 Copper, 1 Bumblestone, 1 Oasis Glass
Giant Hourglass|3 Oasis Glass, 1 Glass, 1 Sand
Black and White Flower Disk|3 Round Soil Area, 1 White Bird of Paradise, 1 Black Glass-Like Flowers
Blue, Green, and Purple Flower Disk|3 Round Soil Area, 1 Blue Glass-Like Flowers, 1 Green Glass-Like Flowers, 1 Purple Fly Trap
Luminescent Flower Disk|3 Round Soil Area, 1 Blue Luminescent Flower, 1 Green Luminescent Flower, 1 Pink Luminescent Flower, 1 Red Luminescent Flower
Orange Flower Disk|3 Round Soil Area, 1 Orange Bird of Paradise, 1 Orange Glass-Like Flowers, 1 Orange Pitcher Plant
Pink and White Cactus Grove|1 Round Soil Area, 1 Pink Cactus Flower, 1 White Cactus Flower
Black and White Flower Rectangle|3 Rectangular Soil Area, 1 White Bird of Paradise, 1 Black Glass-Like Flowers
Blue, Green, and Purple Flower Rectangle|3 Rectangular Soil Area, 1 Blue Glass-Like Flowers, 1 Green Glass-Like Flowers, 1 Purple Fly Trap
Luminescent Flower Rectangle|3 Rectangular Soil Area, 1 Blue Luminescent Flower, 1 Green Luminescent Flower, 1 Pink Luminescent Flower, 1 Red Luminescent Flower
Orange Flower Rectangle|3 Rectangular Soil Area, 1 Orange Bird of Paradise, 1 Orange Glass-Like Flowers, 1 Orange Pitcher Plant
Pink Cactus Pot|3 Flower Pots, 1 Pink Cactus Flower
Purple Cactus Pot|3 Flower Pots, 1 Purple Cactus Flower
White Cactus Pot|3 Flower Pots, 1 White Cactus Flower
Potted Lily Pad Bush|1 Flower Pots, 3 Green Fly Trap
Purple Tea Set|3 Fiber, 1 Tin, 1 Copper, 1 Alexandrite, 1 Oasis Glass
Blue Bivouac Tent|3 Bones, 1 Fiber, 1 Tin, 1 Blue Glass-Like Flowers
Green Bivouac Tent|3 Bones, 1 Fiber, 1 Tin, 1 Green Glass-Like Flowers
Large Black Bivouac Tent|3 Bones, 1 Fiber, 1 Tin, 1 Black Glass-Like Flowers
Round Orange Bivouac Tent|3 Bones, 1 Fiber, 1 Tin, 1 Orange Glass-Like Flowers
Sand Fountain|3 Bones, 1 Scales, 1 Sand
Corner Zircon Tiles|3 Blue Zircon
Fireworks Mount|3 Evergem, 1 Coal Ore, 1 Electric Power, 1 Blue Zircon, 1 Peridot
Zircon Tiles|3 Blue Zircon
Agrabah Palace Model|1,000 Mist, 5 Glimmer, 2 Cracked Palace Tower
Bing Bong's Wagon|1,000 Mist, 5 Glimmer, 2 Wagon Wheel
Enchanted Stained Glass Window|1,000 Mist, 5 Glimmer, 2 Stained Glass Fragment
Highland Family Tapestry|1,000 Mist, 5 Glimmer, 2 Tapestry Piece
Ice Harvester's Pallet Bed|1,000 Mist, 5 Glimmer, 2 Lute Head
Isabela's Flower Bed|1,000 Mist, 5 Glimmer, 2 Pink Floral Pillow
King Triton's Throne|1,000 Mist, 5 Glimmer, 2 Green Stone Carving
Monster-of-the-Month Frames|1,000 Mist, 5 Glimmer, 2 Jokester-of-the-Month Frame
Mythic Vase|1,000 Mist, 5 Glimmer, 2 Mythic Vase Handle
Ratatouille Metro Entrance|1,000 Mist, 5 Glimmer, 2 Broken Metal Sign
Scrooge's First Dime|1,000 Mist, 5 Glimmer, 2 Pedestal Chunk
Sugar Rush Starting Line|1,000 Mist, 5 Glimmer, 2 Broken Lollipop
Sword in a Stone|1,000 Mist, 5 Glimmer, 2 Broken Sword
Tavern Piano|1,000 Mist, 5 Glimmer, 2 Piano Leg
Toontown Fire Engine|1,000 Mist, 5 Glimmer, 2 Toonish Canister
The V8 Cafe|1,000 Mist, 5 Glimmer, 2 V8 Decoration
Basic Ancient Cooker|500 Mist, 1 Ancient Core (Level 1), 2 Ancient Radiator, 2 Ancient Plate
Regular Ancient Cooker|750 Mist, 1 Ancient Core (Level 2), 1 Basic Ancient Cooker
Advanced Ancient Cooker|1,000 Mist, 1 Ancient Core (Level 3), 1 Regular Ancient Cooker
Basic Ancient Gardener|500 Mist, 1 Ancient Core (Level 1), 2 Ancient Gear, 2 Ancient Pipe
Regular Ancient Gardener|750 Mist, 1 Ancient Core (Level 2), 1 Basic Ancient Gardener
Advanced Ancient Gardener|1,000 Mist, 1 Ancient Core (Level 3), 1 Regular Ancient Gardener
Basic Ancient Vacuum|500 Mist, 1 Ancient Core (Level 1), 2 Ancient Magnet, 2 Ancient Belt
Regular Ancient Vacuum|750 Mist, 1 Ancient Core (Level 2), 1 Basic Ancient Vacuum
Advanced Ancient Vacuum|1,000 Mist, 1 Ancient Core (Level 3), 1 Regular Ancient Vacuum
Ancient Fountain|10 Bronze Ingot, 2 Ancient Pipe, 2 Ancient Belt
Ancient Hammock|5 Plastic Scrap, 2 Ancient Magnet, 2 Ancient Belt
Ancient Mine Cart|2 Ancient Magnet, 2 Ancient Plate
Ancient Part Bookshelf|3 Ancient Handle, 3 Ancient Pipe
Ancient Part Chair|4 Ancient Magnet, 1 Ancient Screw, 1 Ancient Hook
Ancient Part Shower|10 Bronze Ingot, 6 Fabric, 2 Ancient Hook, 1 Ancient Handle
Ancient Part Side Table|4 Mechanical Parts, 3 Ancient Screw
Ancient Part Sink|3 Ancient Screw, 2 Ancient Handle, 2 Ancient Pipe, 1 Glass
Ancient Part Towel Rack|5 Bronze Ingot, 3 Ancient Hook
Ancient Treadmill|2 Ancient Belt, 2 Ancient Gear, 1 Ancient Pipe
Ancient Vinyl Holder|2 Ancient Pipe, 2 Ancient Radiator, 2 Ancient Gear
Blue Ancient Lamppost|2 Ancient Pipe, 1 Blue Zircon
Green Ancient Lamppost|2 Ancient Pipe, 1 Jade
Decorative Ancient Door|1 Ancient Gear, 1 Ancient Plate, 1 Ancient Radiator, 1 Ancient Belt
Decorative Vacuum|2 Ancient Radiator, 2 Ancient Plate, 2 Ancient Magnet
Geared-Up Clock|2 Ancient Magnet, 2 Ancient Gear
`,
sv: `
Snippet-Catching Training Manual|500 Dreamlight, 2 Blue Bird Snippet, 2 Pink Demon Snippet, 2 Green Frog Snippet
Marble Fence|3 Marble, Crimson Eternal Poppies, Fuchsia Eternal Poppies (makes 3)
Blue Bird Snippet|White Bird Snippet
Blue Demon Snippet|White Bird Snippet
Green Bird Snippet|White Bird Snippet
Green Demon Snippet|White Bird Snippet
Green Frog Snippet|White Bird Snippet
Pink Demon Snippet|White Bird Snippet
Pink Frog Snippet|White Bird Snippet
Purple Frog Snippet|White Bird Snippet
Red Bird Snippet|White Bird Snippet
Red Demon Snippet|White Bird Snippet
Shadowy Bird Snippet|White Bird Snippet
Shadowy Demon Snippet|White Bird Snippet
Shadowy Frog Snippet|White Bird Snippet
Yellow Bird Snippet|White Bird Snippet
Yellow Frog Snippet|White Bird Snippet
"La Ratatouille" Sign|5 Iron Ingot, 1 Sea Monster Tooth, 500 Storybook Magic
Agrabah Chair|1 Sorcerer Hat Hermit Crab, 5 Iron Ingot, 500 Storybook Magic
Basic Faerie Lure Trap|1 Magma, 1 Stygian Mudskipper, 5 Petrified Wood, 10 Volcanic Rock, 500 Storybook Magic
Basic Faerie Slow Trap|1 Opal, 1 Sorcerer Hat Hermit Crab, 5 Petrified Wood, 10 Volcanic Rock, 500 Storybook Magic
Basic Faerie Snippet Repellent|1 Star Sapphire, 1 Lamprey, 5 Petrified Wood, 10 Volcanic Rock, 500 Storybook Magic
Basic Fall Leaves Lure Trap|1 Magma, 1 Stygian Mudskipper, 5 Pine Cone, 10 Moss, 500 Storybook Magic
Basic Fall Leaves Slow Trap|1 Opal, 1 Sorcerer Hat Hermit Crab, 5 Pine Cone, 10 Moss, 500 Storybook Magic
Basic Fall Leaves Snippet Repellent|1 Star Sapphire, 1 Lamprey, 5 Pine Cone, 10 Moss, 500 Storybook Magic
Basic Olympic Lure Trap|1 Magma, 1 Stygian Mudskipper, 5 Gold Ingot, 10 Marble, 500 Storybook Magic
Basic Olympic Slow Trap|1 Opal, 1 Sorcerer Hat Hermit Crab, 5 Gold Ingot, 10 Marble, 500 Storybook Magic
Basic Olympic Snippet Repellent|1 Star Sapphire, 1 Lamprey, 5 Gold Ingot, 10 Marble, 500 Storybook Magic
Corporate Ceiling Lamp|5 Iron Ore, 2 Sea Monster Tooth, 1 Star Sapphire, 500 Storybook Magic
Dump Truck Armchair|5 Coal Ore, 10 Lightning Spice, 10 Volcanic Rock, 10 Gravel, 500 Storybook Magic
Fountain of Thebes|5 Pure Ice, 2 Volcanic Rock, 5 Sea Monster Tooth, 5 Star Sapphire, 500 Storybook Magic
Giant Leaf Chair|10 Mud, 5 Soil, 500 Storybook Magic
Gray Storybook Frame|2 Petrified Wood, 250 Storybook Magic, 2 Green Frog Snippet
Halloween Town Clock|5 Petrified Wood, 2 White Rose, 2 Trumpet Snail, 2 Sea Monster Tooth, 500 Storybook Magic
Lilo's Bunk Bed|5 Posidonia, 10 Broken Weapon, 5 Goldenrod Eternal Poppies, 15 Petrified Wood, 500 Storybook Magic
Madrigal Family Door|5 Gold Ingot, 2 Magma, 5 Lightning Spice, 5 Gravel, 500 Storybook Magic
Medieval Wooden Chair|5 Broken Weapon, 5 Petrified Wood, 2 Moss, 500 Storybook Magic
Potted Blooming Tree|4 Common Club Rush, 4 Petrified Wood, 5 Soil, 4 White Rose, 500 Storybook Magic
Royal Candy Doors|10 Sour Berries, 5 Gold Ingot, 5 Broken Weapon, 500 Storybook Magic
Sea Palace Window|10 Stone, 10 Marble, 10 Volcanic Rock, 500 Storybook Magic
Storybook Frame|2 Petrified Wood, 250 Storybook Magic, 2 Pink Demon Snippet
The Princess and the Frog Chest — Small|5 Gold Ingot, 2 Opal, 25 Petrified Wood, 25 Green Frog Snippet, 500 Storybook Magic
Transportation Table|10 Iron Ingot, 10 Lightning Spice, 5 Fairy Bubbles, 1 Pure Ice, 500 Storybook Magic
Wooden Storybook Frame|2 Petrified Wood, 250 Storybook Magic, 2 Blue Bird Snippet
Autumn Mage Scarecrow|10 Petrified Wood, 5 Trumpet Snail, 5 Soil, 10 Pine Cone, 1 Sorcerer Hat Hermit Crab
Bridge Lamppost|2 Iron Ingot, 4 Petrified Wood, 2 Topaz
Grecian Workout Bench|20 Lightning Spice, 5 Gravel, 20 Marble, 5 Iron Ingot
Green Rustic Wooden Desk|5 Petrified Wood, 3 Iron Ingot, 1 Opal, 2 Olive Green Tale Cone Flower
Rustic Wooden Desk|5 Petrified Wood, 3 Iron Ingot, 1 Opal, 2 Yellow Tale Cone Flowers
Chariot Lift|20 Lightning Spice, 10 Gravel, 10 Broken Weapon, 5 Coal Ore, 5 Gold Ingot
Red Novel Tennis Table|5 Petrified Wood, 10 Pine Cone, 5 Moss, 10 Mud, 10 Blue Bird Snippet
Green Novel Tennis Table|5 Petrified Wood, 10 Pine Cone, 5 Moss, 10 Mud, 10 Blue Bird Snippet
Green Bind L Couch|15 Petrified Wood, 6 Moss, 15 Pine Cone, 6 Posidonia, 10 Teal Eternal Poppies
Orange Bind L Couch|15 Petrified Wood, 6 Moss, 15 Pine Cone, 6 Posidonia, 6 Goldenrod Eternal Poppies
Green Bind Couch|20 Petrified Wood, 20 Moss, 1 Pine Cone, 1 Pink Rose
Orange Bind Couch|10 Petrified Wood, 4 Moss, 10 Pine Cone, 4 Common Club Rush, 4 Teal Eternal Poppies
Brave Bear Tapestry|20 Petrified Wood, 10 Pine Cone, 8 Topaz, 5 Olive Green Tale Cone Flower, 8 Yellow Tale Cone Flowers
Great Tome Banner|10 Fairy Bubbles, 20 Yellow Tale Cone Flowers, 10 Blue Tale Cone Flower, 10 Olive Green Tale Cone Flower, 5 Beige Tale Cone Flower
Garden Temple|10 Stone, 3 Crimson Eternal Poppies, 2 Ruby, 5 Gravel, 5 Petrified Wood
The Bind Fountain|20 Marble, 5 Moss, 10 Posidonia, 10 Stone
Archery Target|10 Petrified Wood, 2 Blue Tale Cone Flower, 3 Yellow Tale Cone Flowers, 8 Wheat
Elevated Display Bubble|2 Fairy Bubbles, 1 Opal
Low Display Bubble|2 Fairy Bubbles, 1 Opal
Large Elevated Display Bubble|4 Fairy Bubbles, 2 Opal
Large Low Display Bubble|5 Fairy Bubbles, 2 Opal
The Stained Glass Window to Imagination|20 Broken Weapon, 5 Dusty Violet Rose, 2 Pure Ice, 5 Fuchsia Eternal Poppies
Greek Mosaic Rug|1 Gravel, 2 Broken Weapon, 1 Ruby, 4 Blue Tale Cone Flower
Orange Bind Armchair|10 Petrified Wood, 2 Moss, 5 Pine Cone, 2 Olive Green Tale Cone Flower
Green Bind Armchair|5 Petrified Wood, 2 Moss, 5 Pine Cone, 2 Goldenrod Eternal Poppies
Classroom Blackboard|1 Sea Monster Tooth, 3 Volcanic Rock, 2 Pink Rose, 2 White Rose
Transparent Blooming Teapot|1 Volcanic Rock, 1 Magma, 1 Dusty Violet Rose, 1 Ruby
Autumnal Volleyball Net|10 Mud, 2 Petrified Wood, 4 Common Club Rush
Swirly Striped Rug|2 Sea Monster Tooth, 10 Moss, 4 Pink Rose
Classroom Pens & Pencils|2 Petrified Wood, 1 Coal Ore, 1 Slate Gray Rose
Atrium Candles|3 Pine Cone, 1 Opal
White Rose Stones|1 Sea Monster Tooth, 2 Common Club Rush, 2 Fairy Bubbles, 1 Pink Rose
Black Rose Stones|1 Sea Monster Tooth, 2 Common Club Rush, 2 Fairy Bubbles, 1 White Rose
Red Rose Stones|1 Sea Monster Tooth, 2 Common Club Rush, 2 Fairy Bubbles, 1 Crimson Eternal Poppies
Mossy Stones|1 Sea Monster Tooth, 2 Common Club Rush, 2 Fairy Bubbles
Broken Cobblestones|15 Stone, 6 Moss, 1 Common Club Rush
Autumnal Bind Barrier|3 Mud, 1 Petrified Wood, 1 Yellow Tale Cone Flowers
`,
wm: `
Alpine Cobblestone Path|Pixie Dust, Pebbles (makes 4)
Alpine Cobblestone Road|Pixie Dust, Pebbles (makes 4)
Black Metal Barrier|Stone, Beady Soil, Wire Coat Hanger (makes 3)
Classic Farm Fence|Dry Wood, White Crocus, Pink Crocus (makes 3)
Feathered Fence|2 Goose Feathers, 1 Giant Acorns (makes 3)
Flowering Wood Fencing|Giant Acorns, Grassy Ore, Glass (makes 3)
Rustic Log Fence|1 Reclaimed Barn Wood, 2 Rusty Hinge (makes 3)
Slate Stone Path|Pebbles, Beady Soil
Snowy Classic Farm Fence|Dry Wood, Pink Crocus, White Crocus, Snowball (makes 3)
Snowy Rustic Log Fence|1 Reclaimed Barn Wood, 2 Rusty Hinge, 1 Snowball (makes 3)
Snowy Stones|2 Pebbles (makes 4)
Artful Roots Arch|6 Grassy Ore, 6 Soil, 6 Hardwood, 2 Honeycomb Stone
Fairy Harp|6 Giant Acorns, 4 Hardwood, 4 Grassy Ore, 4 Blue Lily of the Valley, 2 Purple Lily of the Valley
Fairy Pipe Organ|6 Giant Acorns, 4 Hardwood, 4 Grassy Ore, 4 Blue Lily of the Valley, 2 Pink Lily of the Valley
Floral Bench Swing|4 Grassy Ore, 3 Blue Lily of the Valley, 3 Purple Lily of the Valley, 10 Hardwood
Giant Feather Carpet|12 Goose Feathers, 8 Hardwood
Honeycomb Picnic Table|4 Clay, 4 Hardwood, 2 Honeycomb Stone
Horseshoe Archway|5 Hardwood, 6 Blue Lily of the Valley, 4 Pink Lily of the Valley, 3 Purple Lily of the Valley, 2 Yellow Lily of the Valley
Leafy Canoe|5 Copter Seeds, 5 Giant Acorns, 10 Hardwood
Nestling Bed|6 Goose Feathers, 4 Hardwood
Alpine Cuckoo Clock|1 Pyrite, 2 Dry Wood, 2 Yellow Crocus, 1 White Crocus
Alpine Floral Arch|4 Dry Wood, 4 White Crocus, 4 Yellow Crocus, 4 Purple Crocus, 4 Pink Crocus
Farmhouse Pantry Wall|4 Rusty Hinge, 4 Dry Wood, 4 Silver Ore, 4 Pink Crocus, 4 Yellow Crocus
Heart-Shaped Planter|1 Old Braided Rope, 2 Dry Wood, 1 Pink Crocus, 1 White Crocus
Painted Farm Gate|1 Dry Wood, 1 Rusty Hinge, 1 White Crocus, 1 Pink Crocus
Snowy Alpine Corner — Short|15 Pixie Dust, 10 Dry Wood, 15 Silver Ore, 5 Rusty Hinge, 5 Old Braided Rope
Snowy Alpine Corner — Tall|15 Pixie Dust, 10 Dry Wood, 15 Silver Ore, 5 Yellow Crocus, 5 Purple Crocus
Snowy Alpine Town Arch|15 Pixie Dust, 10 Dry Wood, 15 Silver Ore, 5 White Crocus, 5 Purple Crocus
Swinging Alpine Door|2 Dry Wood, 2 Rusty Hinge, 2 Silver Ore, 2 Pink Crocus, 2 Yellow Crocus
Floral Fairy Chair|2 Grassy Ore, 2 Giant Acorns, 1 Soil
Alpine Dining Chair|2 Reclaimed Barn Wood, 1 Rusty Hinge, 1 Yellow Crocus, 1 Purple Crocus
Alpine Farmhouse Sink|2 Rusty Hinge, 2 Reclaimed Barn Wood, 2 Silver Ore, 2 White Crocus, 2 Yellow Crocus
Alpine Water Tower|5 Pixie Dust, 5 Pebbles, 5 Reclaimed Barn Wood, 3 Old Braided Rope, 5 Silver Ore
Cozy Alpine Rocking Chair|2 Reclaimed Barn Wood, 1 Rusty Hinge, 1 Pink Crocus, 1 Purple Crocus
De Vil Manor Archway|15 Pixie Dust, 2 Pyrite, 10 Reclaimed Barn Wood, 5 Black Silk Flower, 3 Jasper
Decorative Horse Feeder|5 Reclaimed Barn Wood, 5 Wheat, 2 Snowball, 4 Pink Crocus, 4 White Crocus
Farmhouse Water Trough|2 Reclaimed Barn Wood, 1 Snowball, 1 Pink Crocus, 1 Purple Crocus
Floral Fairy Bench|3 Reclaimed Barn Wood, 1 Copter Seeds, 2 Pincushion Peach
Floral Fairy Table|5 Reclaimed Barn Wood, 5 Giant Acorns, 3 Copter Seeds
Flowery Wishblossom Garden|25 Pebbles, 10 Reclaimed Barn Wood, 10 Pink Crocus, 6 Purple Crocus, 4 Yellow Crocus
Painted Alpine Dinner Table|4 Reclaimed Barn Wood, 2 Rusty Hinge, 2 Pink Crocus, 2 Purple Crocus
Pink Alpine Lamppost|1 Pyrite, 1 Stone, 1 Pink Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Pink Pyrite Wood Stove|2 Pyrite, 2 Reclaimed Barn Wood, 2 Purple Crocus, 2 Pink Crocus
Purple Alpine Lamppost|1 Pyrite, 1 Stone, 1 Purple Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Rustic Log Gate|1 Reclaimed Barn Wood, 2 Rusty Hinge
Snowy Alpine Building|15 Pixie Dust, 10 Reclaimed Barn Wood, 15 Silver Ore, 5 White Crocus, 5 Yellow Crocus
Snowy Alpine Half Arch|15 Pixie Dust, 10 Reclaimed Barn Wood, 15 Silver Ore, 5 Pink Crocus, 5 Yellow Crocus
Snowy Alpine Half Arch with Fence|15 Pixie Dust, 10 Reclaimed Barn Wood, 15 Silver Ore, 5 Pink Crocus, 5 Purple Crocus
Snowy Alpine Tower with Waterwheel|15 Pixie Dust, 10 Reclaimed Barn Wood, 15 Silver Ore, 5 Pink Crocus, 5 White Crocus
Snowy Alpine Welcome Gate|20 Pixie Dust, 5 Pyrite, 15 Silver Ore, 10 Old Braided Rope, 10 Reclaimed Barn Wood
Snowy Alpine Windmill|20 Pixie Dust, 5 Pyrite, 15 Silver Ore, 10 Rusty Hinge, 10 Reclaimed Barn Wood
Snowy Pink Alpine Lamppost|1 Pyrite, 1 Snowball, 1 Pink Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Snowy Purple Alpine Lamppost|1 Pyrite, 1 Snowball, 1 Purple Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Snowy White Alpine Lamppost|1 Pyrite, 1 Snowball, 1 White Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Snowy Yellow Alpine Lamppost|1 Pyrite, 1 Snowball, 1 Yellow Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Stony Alpine Fireplace|2 Pyrite, 10 Pebbles, 4 Reclaimed Barn Wood, 2 White Crocus, 2 Purple Crocus
Wagon Wheel Bookshelf|2 Reclaimed Barn Wood, 2 Silver Ore, 2 Old Braided Rope, 2 Pink Crocus, 2 Yellow Crocus
White Alpine Lamppost|1 Pyrite, 1 Stone, 1 White Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Yellow Alpine Lamppost|1 Pyrite, 1 Stone, 1 Yellow Crocus, 1 Silver Ore, 1 Reclaimed Barn Wood
Blue Birthday Candle Lamppost|1 Honeycomb Stone, 3 Blue Lily of the Valley, 1 Clay
Pink Birthday Candle Lamppost|1 Honeycomb Stone, 3 Pink Lily of the Valley, 1 Clay
Purple Birthday Candle Lamppost|1 Honeycomb Stone, 3 Purple Lily of the Valley, 1 Clay
Yellow Birthday Candle Lamppost|1 Honeycomb Stone, 3 Yellow Lily of the Valley, 1 Clay
Giant Beehive|2 Honeycomb Stone, 2 Clay, 2 Giant Acorns, 1 Honey Coral, 1 Yellow Lily of the Valley
Bicycle Coffee Bar|4 Sequin Strands, 6 Antique Clothes Iron, 6 Wire Coat Hanger, 2 Black Silk Flower, 2 Silver Silk Flower
Black Leaf Sculpture|2 Beady Soil, 1 Stone, 1 Black Silk Flower, 1 Jasper
Checkered Fashion-Show Runway|5 Black Silk Flower, 5 Silver Silk Flower
De Vil Manor Small Entry|15 Pixie Dust, 15 Stone, 10 Sequin Strands, 5 Black Silk Flower, 5 Green Silk Flower
De Vil Solarium|15 Pixie Dust, 15 Antique Clothes Iron, 10 Sequin Strands, 5 Black Silk Flower, 5 Red Silk Flower
Elegant Skunk House|10 Beady Soil, 5 Black Silk Flower, 3 Red Silk Flower, 2 Jasper
Fitting Room Screen|2 Sequin Strands, 2 Wire Coat Hanger, 2 Black Silk Flower, 2 Red Silk Flower, 2 Silver Silk Flower
Oversized Umbrella|8 Sequin Strands, 4 Antique Clothes Iron, 4 Black Silk Flower, 4 Silver Silk Flower
Rack of Fabric Rolls|4 Sequin Strands, 4 Black Silk Flower, 4 Green Silk Flower, 4 Red Silk Flower, 4 Silver Silk Flower
Shear Topiary|6 Beady Soil, 5 Stone, 3 Black Silk Flower, 3 Red Silk Flower, 3 Green Silk Flower
Spotted Settee|3 Sequin Strands, 3 Antique Clothes Iron, 2 Wire Coat Hanger, 2 Black Silk Flower
Wrought Iron Flower Trellises|4 Beady Soil, 4 Wire Coat Hanger, 4 Black Silk Flower, 4 Red Silk Flower, 4 Silver Silk Flower
Cast Iron Greenhouse|20 Pixie Dust, 10 Rusty Hinge, 15 Wire Coat Hanger, 10 Green Silk Flower, 5 Jasper
De Vil Manor Corner|15 Pixie Dust, 15 Antique Clothes Iron, 10 Sequin Strands, 5 Silver Silk Flower, 5 Green Silk Flower
De Vil Manor Corner Storehouse|15 Pixie Dust, 15 Stone, 10 Sequin Strands, 5 Red Silk Flower, 5 Green Silk Flower
De Vil Manor Entry|15 Pixie Dust, 15 Stone, 10 Sequin Strands, 5 Silver Silk Flower, 5 Green Silk Flower
De Vil Manor Wing|15 Pixie Dust, 15 Antique Clothes Iron, 10 Sequin Strands, 5 Red Silk Flower, 5 Silver Silk Flower
Pixie Acres Awning|15 Pixie Dust, 5 Pink Lily of the Valley, 5 Purple Lily of the Valley, 10 Copter Seeds, 15 Grassy Ore
Pixie Acres Market Building|15 Pixie Dust, 5 Blue Lily of the Valley, 5 Yellow Lily of the Valley, 10 Copter Seeds, 15 Grassy Ore
Pixie Acres Mossy Building|15 Pixie Dust, 5 Pink Lily of the Valley, 5 Purple Lily of the Valley, 10 Copter Seeds, 15 Grassy Ore
Pixie Acres Shelter Building|15 Pixie Dust, 5 Yellow Lily of the Valley, 5 Pink Lily of the Valley, 10 Copter Seeds, 15 Grassy Ore
Pixie Acres Short Building|15 Pixie Dust, 5 Purple Lily of the Valley, 5 Pink Lily of the Valley, 10 Copter Seeds, 15 Grassy Ore
Pixie Acres Tall Building|15 Pixie Dust, 5 Yellow Lily of the Valley, 5 Blue Lily of the Valley, 10 Copter Seeds, 15 Grassy Ore
Pixie Acres Terrarium|20 Pixie Dust, 15 Grassy Ore, 5 Honeycomb Stone, 10 Copter Seeds, 10 Balloon Fish
Pixie Acres Waterslide|20 Pixie Dust, 15 Yellow Lily of the Valley, 5 Honeycomb Stone, 10 Green Silk Flower, 10 Purple Crocus
Scarlet Bell Tower|20 Pixie Dust, 10 Antique Clothes Iron, 10 Sequin Strands, 10 Beady Soil, 5 Jasper
Acorn Drums|2 Giant Acorns, 2 Balloon Fish, 1 Grassy Ore
Mossy Spiral Pillar|7 Copter Seeds, 2 Giant Acorns, 1 Honeycomb Stone
Green Leaf Sculpture|2 Beady Soil, 1 Stone, 1 Green Silk Flower, 1 Jasper
Red Leaf Sculpture|2 Beady Soil, 1 Stone, 1 Red Silk Flower, 1 Jasper
Silver Leaf Sculpture|2 Beady Soil, 1 Stone, 1 Silver Silk Flower, 1 Jasper
Monochrome Gate|1 Stone, 1 Beady Soil, 1 Wire Coat Hanger
Black and White Striped Settee|3 Sequin Strands, 3 Antique Clothes Iron, 2 Wire Coat Hanger, 2 Silver Silk Flower
Dark Deco Mirror|6 Glass, 2 Antique Clothes Iron, 2 Sequin Strands
Gothic Bench|2 Antique Clothes Iron, 1 Sequin Strands, 1 Red Silk Flower, 1 Beady Soil
Gothic Patio Chair|2 Antique Clothes Iron, 1 Sequin Strands, 1 Red Silk Flower, 1 Beady Soil
Gothic Patio Table|3 Antique Clothes Iron, 2 Sequin Strands, 1 Red Silk Flower, 2 Beady Soil, 2 Glass
Mod Red Settee|3 Sequin Strands, 3 Antique Clothes Iron, 2 Wire Coat Hanger, 2 Red Silk Flower
Purple Striped Settee|2 Sequin Strands, 3 Antique Clothes Iron, 2 Wire Coat Hanger, 2 Green Silk Flower
Vintage Sewing Machine|6 Sequin Strands, 6 Antique Clothes Iron, 4 Wire Coat Hanger, 2 Red Silk Flower, 2 Green Silk Flower
'60s Era TV Set|2 Glass, 4 Wire Coat Hanger, 2 Antique Clothes Iron, 2 Jasper
Black Glass Mod Coffee Table|8 Glass, 2 Antique Clothes Iron
Cast Iron Greyhound Sculpture|4 Beady Soil, 4 Antique Clothes Iron, 2 Jasper
Iron Dress Form|4 Antique Clothes Iron, 4 Beady Soil, 2 Red Silk Flower
Red Phone Booth|10 Glass, 2 Beady Soil, 2 Antique Clothes Iron, 2 Red Silk Flower, 1 Jasper
Blue Heffalump Hot Air Balloon|8 Balloon Fish, 8 Goose Feathers, 4 Purple Lily of the Valley
Green Heffalump Hot Air Balloon|8 Balloon Fish, 8 Goose Feathers, 4 Blue Lily of the Valley
Orange Heffalump Hot Air Balloon|8 Balloon Fish, 8 Goose Feathers, 4 Yellow Lily of the Valley
Pink Heffalump Hot Air Balloon|8 Balloon Fish, 8 Goose Feathers, 4 Pink Lily of the Valley
Matchbox Bed|5 Goose Feathers, 2 Grassy Ore, 3 Copter Seeds
Flat Straw Bale|5 Old Braided Rope, 5 Wheat
Rectangular Straw Bale|5 Old Braided Rope, 5 Wheat
Round Straw Bale|5 Old Braided Rope, 5 Wheat
Round Straw Bales|5 Old Braided Rope, 5 Wheat
Round Snowy Straw Bale|4 Old Braided Rope, 4 Wheat, 2 Snowball
Round Snowy Straw Bales|4 Old Braided Rope, 4 Wheat, 2 Snowball
Snowy Flat Straw Bale|4 Old Braided Rope, 4 Wheat, 2 Snowball
Snowy Rectangular Straw Bale|4 Old Braided Rope, 4 Wheat, 2 Snowball
Flowery Alpine Rug|2 Pink Crocus, 2 White Crocus, 2 Yellow Crocus, 2 Purple Crocus, 2 Old Braided Rope
Pretty Flower Garlands|2 Old Braided Rope, 6 Blue Lily of the Valley, 6 Pink Lily of the Valley, 4 Purple Lily of the Valley, 2 Yellow Lily of the Valley
Tack Rack|1 Old Braided Rope, 1 Rusty Hinge, 1 Pink Crocus, 1 White Crocus
Magnifying Glass Post|4 Glass, 1 Honeycomb Stone
Outdoor Runway Lights|2 Glass, 1 Jasper, 2 Beady Soil
Vintage Lamppost|2 Glass, 1 Jasper, 1 Beady Soil, 1 Wire Coat Hanger
Leafy Hammock Seat|3 Copter Seeds, 3 Grassy Ore, 2 Balloon Fish, 1 Blue Lily of the Valley, 1 Yellow Lily of the Valley
Antique British Lamppost|10 Pyrite, 10 Pixie Dust, 5 Jasper, 5 Fairy Sprinkles, 1 Cruella's Fashion Sense
Blooming Rock Garden|15 Reclaimed Barn Wood, 5 Pink Crocus, 4 Purple Crocus, 2 Yellow Crocus (makes 4)
Giant Galosh Planter|3 Balloon Fish, 1 Blue Lily of the Valley, 1 Yellow Lily of the Valley
Horse Plushie Friend|10 Sequin Strands, 3 Black Silk Flower, 3 Measuring-Tape Snail
Outdoor Silver Fire Pit|5 Pebbles, 3 Silver Ore, 2 Pyrite
`,
hw: `
Honeyed Memory|6 Golden Honey
Honeyglow Flower Elixir|3 Golden Honey, 1 Rich Soil
Driftwood Path|Driftwood, Golden Honey (makes 4)
Driftwood Path — Corner|Driftwood, Golden Honey (makes 4)
Honey Limestone Path|2 Soft Limestone, 1 Golden Honey (makes 4)
Honeyglow Limestone Fence|Soft Limestone, Golden Honey, Hardwood (makes 3)
Woodland Homestead Fence|Hardwood, Tree Resin (makes 3)
Acorn Lantern|2 Honey Agate, 1 Acorn Snail, 1 Golden Honey
Buzzing Hive Cluster|3 Yellow Thistle, 5 Tree Resin, 8 Golden Honey, 4 Honey Agate
Cozy Honeyleaf Rug|5 Oak Leaves, 2 Golden Honey, 2 Purple Thistle, 2 Rose & Cream Foxglove, 5 Tree Resin
Flowery Cupboard|3 Driftwood, 1 Golden Honey, 2 Purple & White Foxglove, 2 White Thistle
Honey Blossom Topiary|10 Golden Honey, 5 Purple & White Foxglove, 6 Yellow & Orange Foxglove, 6 White Thistle, 15 Soft Limestone
Honeycomb Shelves|3 Hardwood, 1 Golden Honey, 2 Tree Resin, 2 Yellow Thistle
Honeyglow Firefly Arch|4 Driftwood, 2 Golden Honey, 3 Honey Agate, 3 Yellow Thistle, 3 White Thistle
Honeyglow Tree Gate|5 Golden Honey, 5 Acorn Snail, 3 Shiny Honey Agate, 5 Sweet Jelly, 15 Tree Resin
Honeypot Lamp|1 Honey Agate, 1 Golden Honey, 1 White & Pink Foxglove
Old Windmill|5 Golden Honey, 10 Tree Resin, 10 Driftwood, 15 Soft Limestone, 10 Oak Leaves
Pink Honeyglow Flower Pot|1 White Thistle, 1 White & Pink Foxglove, 1 Golden Honey
Pooh's Thoughtful Spot|3 Golden Honey, 15 Tree Resin, 12 Driftwood, 10 Oak Leaves, 15 Soft Limestone
Purple Honeyglow Flower Pot|1 Purple Thistle, 1 Purple & White Foxglove, 1 Golden Honey
Red Honeyglow Flower Pot|1 Red Thistle, 1 Rose & Cream Foxglove, 1 Golden Honey
Sticky Honey Tower|15 Golden Honey, 5 Honey Agate, 5 Driftwood, 5 White & Pink Foxglove, 10 Tree Resin
The Busy Bees' House|5 Driftwood, 6 Tree Resin, 2 Shiny Honey Agate, 6 Oak Leaves, 30 Golden Honey
Woodland Pavilion|5 Golden Honey, 6 Honey Agate, 10 Driftwood, 5 Rose & Cream Foxglove, 15 Soft Limestone
Woodland Stump Stool|1 Hardwood, 1 Yellow & Orange Foxglove, 1 Golden Honey
Yellow Honeyglow Flower Pot|1 Yellow Thistle, 1 Yellow & Orange Foxglove, 1 Golden Honey
Hedgehog Companion Home|6 Hardwood, 5 Juniper Berry, 2 White & Pink Foxglove, 6 Soft Limestone
Woodland Cozy Playground|3 Driftwood, 2 Yellow & Orange Foxglove, 4 Tree Resin, 8 Soft Limestone, 5 Hardwood
Woodland Patchwork Armchair|3 Hardwood, 2 Driftwood, 1 Plush Fish, 2 Rose & Cream Foxglove
Woodland Patchwork Table|2 Driftwood, 3 Oak Leaves, 3 Hardwood, 2 White & Pink Foxglove
Woodland Stump Shelves|2 Driftwood, 2 Tree Resin, 3 Hardwood, 1 Truffle
Babbling Pond|10 Driftwood, 15 Soft Limestone, 10 Tree Resin, 4 Honey Agate, 10 Oak Leaves
Chime Arch|5 Sweet Chestnut, 6 Oak Leaves, 5 Soft Limestone, 5 Yellow & Orange Foxglove
Cozy Frilly-Topped Fireplace|5 Soft Limestone, 1 Driftwood, 2 Honey Agate, 2 Red Thistle
Woodland Pots Fountain|10 Soft Limestone, 2 Purple & White Foxglove, 2 Rose & Cream Foxglove, 2 White & Pink Foxglove, 2 Yellow & Orange Foxglove
Christopher Robin's Swing|4 Driftwood, 6 Tree Resin, 4 Honey Agate, 8 Oak Leaves, 4 Acorn Snail
Little Wins Leaderboard|2 Driftwood, 1 Purple & White Foxglove, 1 Rose & Cream Foxglove, 2 White & Pink Foxglove, 1 Yellow & Orange Foxglove
Rustic Jacuzzi|8 Driftwood, 2 Sweet Jelly, 3 Purple Thistle, 3 Red Thistle, 3 White Thistle
Welcoming Signpost|5 Driftwood, 3 Tree Resin, 5 White & Pink Foxglove
Floating Umbrella|4 Oak Leaves, 2 Tree Resin, 1 Driftwood
Pooh & Friends Picnic Set|6 Oak Leaves, 2 Purple Thistle, 2 Red Thistle, 2 White Thistle, 2 Yellow Thistle
`,
ks: `
Electric Kelp Linen|Electric Eel Kelp
Restored Doubloons|Tarnished Doubloons, Dark Pearl
Bordered Sand and Shell Road|Pumice Stone, Blue Skull Snapdragon (makes 4)
Chocolate Bar Path|Gummiberry Juice, Mint Neapolitan Oxalis (makes 4)
Chocolate Bar Road|Gummiberry Juice, Mint Neapolitan Oxalis (makes 4)
Driftwood Fence|Shipwreck Parts, Red Skull Snapdragon (makes 3)
Icy Mint Fence|Bucket of Sweets, Strawberry Neapolitan Oxalis (makes 3)
Lollipop Fence|Candy Pebbles, Vanilla Neapolitan Oxalis (makes 3)
Pink Scallop Shell Fence|Mother of Pearl, Blue Bubble Blooms (makes 3)
Regal Coral Fence|Iridescent Seashells, Yellow Bubble Blooms (makes 3)
Rope Fence|Torn Net, Green Skull Snapdragon (makes 3)
Sand and Shell Path|Pumice Stone, Yellow Skull Snapdragon (makes 4)
Zen Garden Path|Gold Sand, Red Bubble Blooms (makes 4)
Zen Garden Road|Gold Sand, Red Bubble Blooms (makes 4)
Shipwreck Signpost|2 Pumice Stone, 2 Shipwreck Parts, 1 Torn Net
Pirate Ship Bench|2 Shipwreck Parts, 2 Sand Dollars, 1 Blue Skull Snapdragon
Bell Buoy|4 Mermaid's Purse, 3 Electric Eel Kelp, 3 Dark Pearl
Framed Treasure Map|3 Ancient Artifact, 1 Treasure Map, 1 Mermaid's Purse
Barrel Chair|2 Ancient Artifact, 2 Red Skull Snapdragon, 1 Tarnished Doubloons
Piratical Coat Rack|3 Pumice Stone, 3 Shipwreck Parts, 2 Torn Net, 2 Red Skull Snapdragon
Shipwreck Side Table|4 Pumice Stone, 2 Torn Net, 2 Yellow Skull Snapdragon, 2 Green Skull Snapdragon
Cannon|4 Pumice Stone, 3 Shipwreck Parts, 2 Sand Dollars, 1 Crystalline Barnacle
Steel Brazier|5 Pumice Stone, 5 Ancient Artifact, 2 Treasure Map, 1 Crystalline Barnacle
Dockyard Bell|5 Electric Eel Kelp, 2 Mermaid's Purse, 2 Dark Pearl, 1 Crystalline Barnacle
Nautical Wall Clock|6 Shipwreck Parts, 2 Ancient Artifact, 2 Treasure Map
Shipwreck Table|3 Shipwreck Parts, 3 Torn Net, 2 Yellow Skull Snapdragon, 2 Blue Skull Snapdragon
Wooden Skull and Crossbones Wall Decor|4 Dark Pearl, 3 Electric Eel Kelp, 2 Mermaid's Purse, 1 Crystalline Barnacle
Wooden Shipyard Crane|8 Shipwreck Parts, 4 Pumice Stone, 4 Sand Dollars, 2 Green Skull Snapdragon, 2 Red Skull Snapdragon
Big Bell Archway|5 Pumice Stone, 5 Blue Skull Snapdragon, 5 Green Skull Snapdragon, 3 Ancient Artifact, 2 Tarnished Doubloons
Buccaneer Banner|5 Dark Pearl, 5 Pumice Stone, 4 Ancient Artifact, 3 Torn Net, 3 Yellow Skull Snapdragon
Jack Sparrow Fountain|9 Mermaid's Purse, 4 Dark Pearl, 3 Electric Eel Kelp, 2 Sand Dollars, 2 Crystalline Barnacle
Kraken Carnival Archway|3 Pumice Stone, 3 Shipwreck Parts, 2 Yellow Skull Snapdragon, 2 Green Skull Snapdragon
Ship's Hold Pantry|10 Torn Net, 5 Sand Dollars, 2 Ancient Artifact, 2 Tarnished Doubloons, 1 Crystalline Barnacle
Shiny Doubloon Path|1 Dark Pearl, 1 Ancient Artifact
Candy Chandelier|2 Treasure Map, 2 Electric Eel Kelp, 1 Rock Candy
Candy Lamppost|2 Nougat Nugget, 2 Candy Pebbles, 1 Bucket of Sweets
Wafer Cookie Bench|2 Candy Pebbles, 2 Gummiberry Juice, 1 Mint Neapolitan Oxalis
Indoor Ice Fishing Hole|3 Electric Eel Kelp, 1 Dark Pearl, 1 Gummiberry Juice
Candy Swimming Barrier Float|2 Ancient Artifact, 2 Vanilla Neapolitan Oxalis, 1 Tarnished Doubloons
Sweet Dreams Bunk Bed|3 Nougat Nugget, 3 Candy Pebbles, 2 Bucket of Sweets, 2 Vanilla Neapolitan Oxalis
Confectionery Stove|4 Mermaid's Purse, 3 Electric Eel Kelp, 3 Nougat Nugget
Candy Buoy|4 Nougat Nugget, 2 Bucket of Sweets, 2 Chocolate Neapolitan Oxalis, 2 Strawberry Neapolitan Oxalis
S'mores Campfire Pit|4 Nougat Nugget, 3 Candy Pebbles, 2 Gummiberry Juice, 1 Rock Candy
Pink Cotton Candy Rug|5 Nougat Nugget, 2 Ancient Artifact, 2 Treasure Map, 1 Rock Candy
Dandy Candy Sled|5 Electric Eel Kelp, 2 Mermaid's Purse, 2 Dark Pearl, 1 Rock Candy
Lollipop Potted Plant|3 Candy Pebbles, 3 Bucket of Sweets, 2 Chocolate Neapolitan Oxalis, 2 Mint Neapolitan Oxalis
Cotton Candy Chair|4 Dark Pearl, 3 Electric Eel Kelp, 2 Mermaid's Purse, 1 Rock Candy
Marshmallow Sofa|3 Nougat Nugget, 3 Candy Pebbles, 2 Chocolate Neapolitan Oxalis, 2 Strawberry Neapolitan Oxalis
Ice Cream Sundae Gazebo|8 Candy Pebbles, 4 Nougat Nugget, 4 Gummiberry Juice, 2 Strawberry Neapolitan Oxalis, 2 Vanilla Neapolitan Oxalis
Confectionary Archway|5 Nougat Nugget, 5 Strawberry Neapolitan Oxalis, 5 Chocolate Neapolitan Oxalis, 3 Ancient Artifact, 2 Tarnished Doubloons
Ice Fishing Candy Shanty|9 Nougat Nugget, 4 Candy Pebbles, 3 Bucket of Sweets, 2 Chocolate Neapolitan Oxalis, 2 Mint Neapolitan Oxalis
Candy Canoe|6 Mermaid's Purse, 6 Dark Pearl, 4 Electric Eel Kelp, 2 Gummiberry Juice, 2 Rock Candy
Hot Chocolate Springs|10 Bucket of Sweets, 5 Gummiberry Juice, 2 Ancient Artifact, 2 Tarnished Doubloons, 1 Rock Candy
Jelly Bean Path|1 Nougat Nugget, 1 Chocolate Neapolitan Oxalis
Coral Lamppost|3 Iridescent Seashells, 1 Green Bubble Blooms, 1 Geode
Mother of Pearl Tea Set|2 Gold Sand, 2 Iridescent Seashells, 1 Pink Coral
Coral Pillar|2 Iridescent Seashells, 2 Mother of Pearl, 1 Yellow Bubble Blooms
Seashell Bench|3 Electric Eel Kelp, 1 Dark Pearl, 1 Mother of Pearl
Pearly Pond|3 Mermaid's Purse, 3 Iridescent Seashells, 2 Pink Coral, 2 Blue Bubble Blooms
Ariel's Rock|4 Mermaid's Purse, 3 Electric Eel Kelp, 3 Gold Sand
Graceful Vine Lamp|4 Gold Sand, 2 Pink Coral, 2 Green Bubble Blooms, 2 Red Bubble Blooms
Seafloor Mirror|4 Gold Sand, 3 Iridescent Seashells, 2 Mother of Pearl, 1 Geode
Seashell Slumber Bed|5 Gold Sand, 2 Ancient Artifact, 2 Treasure Map, 1 Geode
Sea Anemone Table|5 Electric Eel Kelp, 2 Mermaid's Purse, 2 Dark Pearl, 1 Geode
Pink Willow Topiary|4 Dark Pearl, 3 Electric Eel Kelp, 2 Mermaid's Purse, 1 Geode
Pearly Gondola|3 Gold Sand, 3 Iridescent Seashells, 2 Green Bubble Blooms, 2 Yellow Bubble Blooms
Seashell Archway|8 Iridescent Seashells, 4 Gold Sand, 4 Mother of Pearl, 2 Red Bubble Blooms, 2 Blue Bubble Blooms
Coral Pergola|5 Gold Sand, 5 Red Bubble Blooms, 5 Yellow Bubble Blooms, 3 Ancient Artifact, 2 Tarnished Doubloons
Shell Chariot|9 Gold Sand, 4 Iridescent Seashells, 3 Pink Coral, 2 Green Bubble Blooms, 2 Yellow Bubble Blooms
Koi Mosaic Door|6 Mermaid's Purse, 6 Dark Pearl, 4 Electric Eel Kelp, 2 Mother of Pearl, 2 Geode
Sea Glass Mosaic|10 Pink Coral, 5 Mother of Pearl, 2 Ancient Artifact, 2 Tarnished Doubloons, 1 Geode
Seashell Mosaic Path|2 Pink Coral, 2 Green Bubble Blooms
Jaunty Pirate Crow's Nest|10 Shipwreck Parts, 5 Restored Doubloons, 5 Torn Net, 3 Red Skull Snapdragon, 2 Crystalline Barnacle
Jaunty Pirate Dock House|10 Shipwreck Parts, 5 Electric Kelp Linen, 5 Mermaid's Purse, 3 Blue Skull Snapdragon, 2 Crystalline Barnacle
Jaunty Pirate Inn|10 Shipwreck Parts, 5 Electric Kelp Linen, 5 Torn Net, 3 Yellow Skull Snapdragon, 3 Blue Skull Snapdragon
Ship Mast Lamppost|3 Shipwreck Parts, 1 Yellow Skull Snapdragon, 1 Crystalline Barnacle
Dockyard Trading Post|10 Pumice Stone, 5 Torn Net, 5 Red Skull Snapdragon, 3 Green Skull Snapdragon, 3 Blue Skull Snapdragon
Jaunty Pirate Boathouse|10 Pumice Stone, 5 Restored Doubloons, 5 Torn Net, 3 Green Skull Snapdragon, 2 Crystalline Barnacle
Jaunty Pirate Sunshade|10 Pumice Stone, 5 Ancient Artifact, 5 Sand Dollars, 3 Red Skull Snapdragon, 2 Crystalline Barnacle
Jaunty Pirate Workshop|10 Pumice Stone, 5 Electric Kelp Linen, 5 Mermaid's Purse, 3 Yellow Skull Snapdragon, 2 Crystalline Barnacle
Pirate Ship Archway|10 Pumice Stone, 4 Blue Skull Snapdragon, 4 Yellow Skull Snapdragon, 2 Crystalline Barnacle
Coral Fountain|3 Iridescent Seashells, 3 Pink Coral, 2 Green Bubble Blooms, 2 Yellow Bubble Blooms
Pink Shell Wall Hanging|6 Iridescent Seashells, 2 Ancient Artifact, 2 Treasure Map
Regal Coral Aquarium|10 Iridescent Seashells, 5 Electric Kelp Linen, 5 Pink Coral, 3 Green Bubble Blooms, 3 Yellow Bubble Blooms
Regal Coral Bridge|10 Iridescent Seashells, 5 Electric Kelp Linen, 5 Mermaid's Purse, 3 Yellow Bubble Blooms, 2 Geode
Regal Coral Storehouse|10 Iridescent Seashells, 5 Restored Doubloons, 5 Pink Coral, 3 Blue Bubble Blooms, 2 Geode
Regal Coral Aqueduct|10 Gold Sand, 5 Pink Coral, 5 Blue Bubble Blooms, 3 Red Bubble Blooms, 3 Yellow Bubble Blooms
Regal Coral Ramp|10 Gold Sand, 5 Restored Doubloons, 5 Pink Coral, 3 Red Bubble Blooms, 2 Geode
Frosted Candy Arch|10 Candy Pebbles, 5 Electric Kelp Linen, 5 Mermaid's Purse, 3 Mint Neapolitan Oxalis, 2 Rock Candy
Frosted Candy Castle Tower|10 Candy Pebbles, 5 Restored Doubloons, 5 Bucket of Sweets, 3 Vanilla Neapolitan Oxalis, 2 Rock Candy
Frosted Candy Dome|10 Nougat Nugget, 5 Ancient Artifact, 5 Gummiberry Juice, 3 Vanilla Neapolitan Oxalis, 2 Rock Candy
Frosted Candy Gazebo|10 Nougat Nugget, 5 Restored Doubloons, 5 Bucket of Sweets, 3 Strawberry Neapolitan Oxalis, 2 Rock Candy
Frosted Candy Igloo|10 Nougat Nugget, 5 Electric Kelp Linen, 5 Mermaid's Purse, 3 Chocolate Neapolitan Oxalis, 2 Rock Candy
Giant Gumball Machine|5 Candy Pebbles, 5 Nougat Nugget, 2 Vanilla Neapolitan Oxalis, 2 Mint Neapolitan Oxalis, 1 Rock Candy
Ice Fishing Pond|6 Candy Pebbles, 2 Ancient Artifact, 2 Treasure Map
Regal Coral Slope|10 Gold Sand, 5 Ancient Artifact, 5 Mother of Pearl, 3 Blue Bubble Blooms, 2 Geode
Regal Coral Tower|10 Gold Sand, 5 Electric Kelp Linen, 5 Mermaid's Purse, 3 Green Bubble Blooms, 2 Geode
Sea Anemone Chair|2 Ancient Artifact, 2 Blue Bubble Blooms, 1 Tarnished Doubloons
Scattered Doubloon Path|1 Dark Pearl, 1 Ancient Artifact
Strewn Doubloon Path|1 Dark Pearl, 1 Ancient Artifact
Candy Airship and Mooring Tower|10 Nougat Nugget, 5 Bucket of Sweets, 5 Vanilla Neapolitan Oxalis, 3 Strawberry Neapolitan Oxalis, 3 Mint Neapolitan Oxalis
Icy Mint Station|10 Candy Pebbles, 5 Electric Kelp Linen, 5 Bucket of Sweets, 3 Chocolate Neapolitan Oxalis, 3 Mint Neapolitan Oxalis
`
};
// Craftable items whose materials are still to be added.
DC.craftingNames = {
dv: `Snowy Road; Snowy Road with Border; Tatooine Sand; Tatooine Sand Path; Worn Brick Road; Worn Brick Road with Border`,
ei: `Pink Ancient Lamppost; White Ancient Lamppost; Yellow Ancient Lamppost`,
sv: `Broken Teacup`
};
