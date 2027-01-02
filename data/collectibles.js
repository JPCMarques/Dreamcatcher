// Collectibles as text tables, one per line. Edit these to correct or extend the checklists.
// Schedules: "UMTWRFS" are Sunday to Saturday, "*" is every day, and "@from-to" is a 24-hour local range.
//   e.g. "U@12-24 MRS" = Sunday from noon, plus all day Monday, Thursday and Saturday.
window.DC = window.DC || {};

DC.areas = { dv:"Dreamlight Valley", ei:"Eternity Isle", sv:"Storybook Vale", wm:"Wishblossom Mountains", hw:"Honeyglow Woods", ks:"Keepsake Sea" };

// name|species|area|where|schedule|note
DC.critters = `
Classic Squirrel|Squirrels|dv|Plaza|U@12-24 MRS
Black Squirrel|Squirrels|dv|Plaza|U@0-12 TRF
Gray Squirrel|Squirrels|dv|Plaza|U@12-24 TWS
Red Squirrel|Squirrels|dv|Plaza|U@0-12 MWF
White Squirrel|Squirrels|dv|Plaza|U@10-16
Classic Rabbit|Rabbits|dv|Peaceful Meadow|U@12-24 MRS
White Rabbit|Rabbits|dv|Peaceful Meadow|U@0-12 TRF
Brown Rabbit|Rabbits|dv|Peaceful Meadow|U@12-24 TWS
Black Rabbit|Rabbits|dv|Peaceful Meadow|U@0-12 MWF
Calico Rabbit|Rabbits|dv|Peaceful Meadow|R@8-14
Classic Sea Turtle|Sea Turtles|dv|Dazzle Beach|U@12-24 MRS
Purple Sea Turtle|Sea Turtles|dv|Dazzle Beach|U@0-12 TRF
White Sea Turtle|Sea Turtles|dv|Dazzle Beach|U@12-24 TWS
Brown Sea Turtle|Sea Turtles|dv|Dazzle Beach|U@0-12 MWF
Black Sea Turtle|Sea Turtles|dv|Dazzle Beach|M@10-16
Classic Raccoon|Raccoons|dv|Forest of Valor|U@12-24 MRS
White Raccoon|Raccoons|dv|Forest of Valor|U@0-12 TRF
Black Raccoon|Raccoons|dv|Forest of Valor|U@12-24 TWS
Red Raccoon|Raccoons|dv|Forest of Valor|U@0-12 MWF
Blue Raccoon|Raccoons|dv|Forest of Valor|W@16-22
Classic Crocodile|Crocodiles|dv|Glade of Trust|U@12-24 MRS
Golden Crocodile|Crocodiles|dv|Glade of Trust|U@0-12 TRF
Red Crocodile|Crocodiles|dv|Glade of Trust|U@12-24 TWS
Blue Crocodile|Crocodiles|dv|Glade of Trust|U@0-12 MWF
Pink Crocodile|Crocodiles|dv|Glade of Trust|S@6-12
White Crocodile|Crocodiles|dv|Glade of Trust|U|Exact hours not confirmed
Red Sunbird|Sunbirds|dv|Sunlit Plateau|U@12-24 MRS
Golden Sunbird|Sunbirds|dv|Sunlit Plateau|U@0-12 TRF
Emerald Sunbird|Sunbirds|dv|Sunlit Plateau|U@12-24 TWS
Turquoise Sunbird|Sunbirds|dv|Sunlit Plateau|U@0-12 MWF
Orchid Sunbird|Sunbirds|dv|Sunlit Plateau|F@9-15
White Fox|Foxes|dv|Frosted Heights|U@12-24 MRS
Blue Fox|Foxes|dv|Frosted Heights|U@0-12 TRF
Black Fox|Foxes|dv|Frosted Heights|U@12-24 TWS
Classic Fox|Foxes|dv|Frosted Heights|U@0-12 MWF
Red Fox|Foxes|dv|Frosted Heights|S@2-8
Classic Raven|Ravens|dv|Forgotten Lands|U@12-24 MRS
Blue Raven|Ravens|dv|Forgotten Lands|U@0-12 TRF
White Raven|Ravens|dv|Forgotten Lands|U@12-24 TWS
Red Raven|Ravens|dv|Forgotten Lands|U@0-12 MWF
Brown Raven|Ravens|dv|Forgotten Lands|T@18-24
Classic Monkey|Monkeys|ei|Ancient's Landing: The Docks|*
Beige Monkey|Monkeys|ei|Ancient's Landing: The Ruins|UR MWF@12-24
Black and Brown Monkey|Monkeys|ei|Ancient's Landing: The Courtyard|WS UTR@12-24
Red and Beige Monkey|Monkeys|ei|Ancient's Landing: The Overlook|TS MWF@0-12
Black and Gray Monkey|Monkeys|ei|Ancient's Landing: The Ruins|T@18-24
Toon Monkey|Monkeys|ei|Ancient's Landing: The Docks|*
Classic Cobra|Cobras|ei|Glittering Dunes: The Plains|*
Blue and Red Striped Cobra|Cobras|ei|Glittering Dunes: The Wastes|UR MTS@12-24
Pink Spotted Cobra|Cobras|ei|Glittering Dunes: The Oasis|MF UWR@0-12
Yellow and Purple Striped Cobra|Cobras|ei|Glittering Dunes: The Borderlands|TS UWR@12-24
Green and White Striped Cobra|Cobras|ei|Glittering Dunes: The Borderlands|R@6-12
Toon Cobra|Cobras|ei|Glittering Dunes: The Wastes|*
Classic Capybara|Capybaras|ei|Wild Tangle: The Grasslands|*
Black and White Capybara|Capybaras|ei|Wild Tangle: The Promenade|TR UFS@12-24
Blue Striped Capybara|Capybaras|ei|Wild Tangle: The Grove|RS MTW@0-12
Gray Spotted Capybara|Capybaras|ei|Wild Tangle: The Lagoon|UF MTW@12-24
Red and White Striped Capybara|Capybaras|ei|Wild Tangle: The Lagoon|S@12-18
Toon Capybara|Capybaras|ei|Wild Tangle: The Grove|*
Brown Owl|Owls|sv|The Bind: Library of Lore|MTWRF|One source adds Saturday
Dark Owl|Owls|sv|The Bind: Library of Lore|US|One source lists Sunday only
White Owl|Owls|sv|The Bind|*@15-20
Purple Owl|Owls|sv|The Bind: Library of Lore|*@0-9
Blue Pegasus|Pegasi|sv|Mythopia: Fiery Plains|MTW
Peach Pegasus|Pegasi|sv|Mythopia: Mount Olympus|*@6-14
Pink Pegasus|Pegasi|sv|Mythopia: Elysian Fields|URFS|Sources differ on Tuesday and Friday
Yellow Pegasus|Pegasi|sv|Mythopia: Statue's Shadow|TWRFS@18-24|One source lists 6 AM to noon
Black Pegasus|Pegasi|sv|Mythopia: Elysian Fields|UWRFS
Blue Baby Dragon|Baby Dragons|sv|Everafter: Wild Woods|TWRF
Green Baby Dragon|Baby Dragons|sv|Everafter: Fallen Fortress|UMTWR@10-18
Purple Baby Dragon|Baby Dragons|sv|Everafter: Beanstalk Marshes|*@0-12
Red Baby Dragon|Baby Dragons|sv|Everafter: Teapot Falls|US|One source adds Monday
Teal Baby Dragon|Baby Dragons|sv|Everafter: Wild Woods|UWRFS|One source lists weekend mornings only
Goose|Geese|wm|Wishing Alps: Wishblossom Ranch|UMWF|One source adds Saturday
True North Goose|Geese|wm|Wishing Alps: Ranch Highlands|TRS|One source leaves out Saturday
Black Goose|Geese|wm|Wishing Alps: Silver Summit|*@5-11
Blue Goose|Geese|wm|Wishing Alps: Wishing Way|*@18-20
Golden Goose|Geese|wm|Wishing Alps: Delver Dale|*@7-8 *@19-20
Skunk|Skunks|wm|Glamour Gulch: Runway River|*@0-12
Brown Skunk|Skunks|wm|Glamour Gulch: Paisley Park|UMWF@12-24
White Skunk|Skunks|wm|Glamour Gulch: Modish Marsh|UTRS@12-24
Patterned Skunk|Skunks|wm|Glamour Gulch: Haute Plateau|*|Only in the rain
Sweet Bee|Bees|wm|Pixie Acres: Sundae Shores|*@7-20
White Sweet Bee|Bees|wm|Pixie Acres: Hundred-Acre Fields|*@20-24 *@0-7|One source ends at midnight
Pink Sweet Bee|Bees|wm|Pixie Acres: Pixie Flats|WFS|One source lists every day
Blue Sweet Bee|Bees|wm|Pixie Acres: Hunny Falls|*|Only when it isn't raining
Classic Hedgehog|Hedgehogs|hw|Drowsybloom Acre|*
Green Hedgehog|Hedgehogs|hw|Gloommeadow|*@0-12
Orange Hedgehog|Hedgehogs|hw|Nectar Apiary|UWS@12-24
Yellow Hedgehog|Hedgehogs|hw|Braveheart Grove|*@12-24
Shade Toucan|Toucans|ks|Shipwreck Shores: Barnacle Bay|*
Sun Toucan|Toucans|ks|Shipwreck Shores: Infernal Fortress|*@0-12
Cloud Toucan|Toucans|ks|Shipwreck Shores: Peddler's Post|*@12-24
Sea Toucan|Toucans|ks|Shipwreck Shores: Galleon Gulf|UWS@0-12
Jungle Toucan|Toucans|ks|Shipwreck Shores: Galleon Gulf|UWS@12-24
Salted Licorice Meringuin|Meringuins|ks|Candy Cove: Frosted Fjord|*
Cherry Soda Meringuin|Meringuins|ks|Candy Cove: Peppermint Plaza|*@0-12
Raspberry Sherbet Meringuin|Meringuins|ks|Candy Cove: Shortcake Summit|*@12-24
Orange Cream Meringuin|Meringuins|ks|Candy Cove: Sweetwater Wharf|UWS@0-12
Frosted Blueberry Meringuin|Meringuins|ks|Candy Cove: Sweetwater Wharf|UWS@12-24
Rose Quartz Axolotl|Axolotls|ks|Kingdom of Oublié: Coral Coast|*
Amethyst Axolotl|Axolotls|ks|Kingdom of Oublié: Saltwater Square|*@0-12
Tourmaline Axolotl|Axolotls|ks|Kingdom of Oublié: Grand Garden|*@12-24
Onyx Axolotl|Axolotls|ks|Kingdom of Oublié: Forgotten Lagoon|UWS@0-12
Aquamarine Axolotl|Axolotls|ks|Kingdom of Oublié: Forgotten Lagoon|UWS@12-24`;

// name|area|ripple|where|schedule|note
DC.fish = `
Anglerfish|dv|Gold|Forgotten Lands
Bass|dv|None or white|Peaceful Meadow, Forest of Valor, Sunlit Plateau, Frosted Heights, Oasis, Wild Tangle
Bream|dv|Blue|Peaceful Meadow
Carp|dv|Blue|Forest of Valor, Sunlit Plateau
Catfish|dv|Gold|Peaceful Meadow
Cod|dv|None or white|Dazzle Beach, Forgotten Lands, Glade of Trust and more
Crab|dv|Blue|Frosted Heights, Wishing Alps
Fugu|dv|Gold|Dazzle Beach||Only in the rain
Here and There Fish|dv|None or white|Any base Valley biome with water|*@6-10 *@18-22|After Nala's quest Here and There and Back Again
Herring|dv|White|Dazzle Beach, Glade of Trust
Kingfish|dv|Blue|Dazzle Beach|*@18-24 *@0-5
Lancetfish|dv|Blue|Forgotten Lands
Lobster|dv|Gold|Glade of Trust
Perch|dv|Blue|Forest of Valor, Sunlit Plateau, The Grove, The Lagoon
Pike|dv|Gold|Forest of Valor
Rainbow Trout|dv|White|Peaceful Meadow, Forest of Valor, Everafter
Salmon|dv|White|Frosted Heights, Sunlit Plateau, The Grasslands, The Promenade
Seaweed|dv|None|Fishing outside ripples
Shrimp|dv|Blue|Dazzle Beach
Sole|dv|White|Forgotten Lands, The Docks, The Overlook
Squid|dv|Blue|Glade of Trust, Forgotten Lands, Mythopia
Swordfish|dv|Gold|Dazzle Beach
Tilapia|dv|Blue|Sunlit Plateau, Frosted Heights, Pixie Acres
Tuna|dv|White|Forgotten Lands, Glade of Trust, The Bind, Wishing Alps
Walleye|dv|Gold|Sunlit Plateau
White Sturgeon|dv|Gold|Frosted Heights
Festive Anglerfish|dv|Red and green|Forgotten Lands||Gift of Giving event, at night
Festive Bass|dv|Red and green|Peaceful Meadow||Gift of Giving event
Festive Fugu|dv|Red and green|Dazzle Beach||Gift of Giving event, in the rain
Festive Salmon|dv|Red and green|Sunlit Plateau||Gift of Giving event
Festive Squid|dv|Red and green|Glade of Trust||Gift of Giving event
Fishy Green Egg|dv|Purple|Dazzle Beach||Eggstravaganza event
Brilliant Blue Starfish|ei|Gold|The Oasis
Dunebopper|ei|Blue|The Oasis
Electric Eel|ei|Gold|The Grasslands, The Promenade
Octopus|ei|Blue|The Docks, The Overlook
Piranha|ei|Gold|The Lagoon
Pirarucu|ei|Blue|The Grasslands, The Promenade, The Grove, The Lagoon
Pretty Pink Starfish|ei|Gold|The Oasis
Prisma Shrimp|ei|Gold|The Grove
Robot Fish|ei|Gold|The Docks, The Overlook
Sand Fish|ei|None or white|The Plains, The Wastes, The Borderlands
Sand Worm|ei|Gold|The Plains, The Wastes, The Borderlands
Scorpion|ei|Blue|The Plains, The Wastes, The Borderlands
Sea Snail|ei|Blue|The Docks, The Overlook
Shad|ei|White|The Docks, The Overlook
Skeleton Fish|ei|White|The Plains, The Wastes, The Borderlands
Flying Fish|sv|None or white|Mythopia
Hippocampus|sv|White|Mythopia
Koi|sv|None|The Bind
Lamprey|sv|Gold|Everafter
Mussel|sv|None|Mythopia
Sea Wolf|sv|White|The Bind
Sorcerer Hat Hermit Crab|sv|Gold|The Bind
Stygian Mudskipper|sv|Gold|Mythopia
Balloon Fish|wm||Wishblossom Mountains
Honey Coral|wm||Wishblossom Mountains
Jellied Fish|wm|Gold|Glamour Gulch
Measuring-Tape Snail|wm|White|Glamour Gulch
Mountain Whitefish|wm|None or white|Wishing Alps
Red Alpine Bass|wm|Gold|Wishing Alps
Satin-Finned Betta|wm|Blue|Glamour Gulch
Tigger Fish|wm|Gold|Pixie Acres
Acorn Snail|hw|White|Honeyglow Woods
Plush Fish|hw|Gold|Honeyglow Woods
Sweet Jelly|hw|Blue|Honeyglow Woods
Anchovy|ks|None or white|Shipwreck Shores
Igloo Crab|ks|None or white|Candy Cove
Jellyfish|ks|Gold|Candy Cove
Mango Wrasse|ks|Gold|Kingdom of Oublié
Mini-Kraken|ks|Gold|Shipwreck Shores
Unicorn Fish|ks|None or white|Kingdom of Oublié`;

// name|area|where|has a shiny version (1)
DC.gems = `
Amethyst|dv|Frosted Heights, Forgotten Lands|1
Aquamarine|dv|Dazzle Beach, Forest of Valor|1
Citrine|dv|Glade of Trust, Sunlit Plateau|1
Diamond|dv|Forgotten Lands|1
Emerald|dv|Forest of Valor, Glade of Trust|1
Garnet|dv|Plaza, Peaceful Meadow, The Plains, The Wastes|1
Onyx|dv|Anywhere you mine, rare|
Peridot|dv|Peaceful Meadow, Dazzle Beach, The Grasslands, The Promenade|1
Ruby|dv|Vitalys Mine, Mythopia|1
Sapphire|dv|Vitalys Mine|1
Topaz|dv|Plaza, The Docks, The Courtyard, The Bind|1
Tourmaline|dv|Sunlit Plateau, Frosted Heights|1
Vitalys Crystal|dv|Vitalys Mine|
Alexandrite|ei|The Wastes, The Oasis|1
Blue Zircon|ei|The Lagoon|1
Bumblestone|ei|The Borderlands|1
Evergem|ei|The Ruins|1
Jade|ei|The Courtyard, The Overlook|1
Spinel|ei|The Promenade, The Grove|1
Opal|sv|The Bind|1
Pure Ice|sv|Everafter|1
Star Sapphire|sv|Everafter|1
Magma|sv|Mythopia|1
Honeycomb Stone|wm|Pixie Acres|1
Jasper|wm|Glamour Gulch|1
Pyrite|wm|Wishing Alps|1
Honey Agate|hw|Honeyglow Woods|1
Crystalline Barnacle|ks|Shipwreck Shores|1
Geode|ks|Kingdom of Oublié|1
Rock Candy|ks|Candy Cove|1`;

// "area|where or how: item; item"
DC.foraging = `
dv|Plaza, flowers: Blue Falling Penstemon; Purple Falling Penstemon; Red Falling Penstemon; White & Pink Falling Penstemon; Dandelion
dv|Peaceful Meadow, flowers: Green Rising Penstemon; Purple Rising Penstemon; Red Daisy; White Daisy; Yellow Daisy
dv|Dazzle Beach, flowers: Blue Hydrangea; Pink Hydrangea; Purple Hydrangea; White & Red Hydrangea; Sunflower
dv|Forest of Valor, flowers: Blue Star Lily; Orange Star Lily; Purple Bell Flower; Red Bell Flower; White Bell Flower
dv|Glade of Trust, flowers: Blue Marsh Milkweed; Orange Marsh Milkweed; Purple Marsh Milkweed; White Marsh Milkweed; Orange & Red Marsh Milkweed
dv|Forgotten Lands, flowers: Orange Nasturtium; Red Nasturtium; Yellow Nasturtium; Purple Impatiens; White Impatiens
dv|Frosted Heights, flowers: Black Passion Lily; Blue Passion Lily; Green Passion Lily; Red Passion Lily; White Passion Lily
dv|Sunlit Plateau, flowers: Orange Houseleek; Pink Houseleek; Pink Bromeliad; Red Bromeliad; Yellow Bromeliad
dv|Picked up from the ground: Softwood; Hardwood; Dry Wood; Dark Wood
dv|Digging: Clay; Pebbles; Sand; Soil; Snowball
dv|Sparkling holes: Dream Shard; Night Shard
dv|Mining: Stone; Iron Ore; Crystal
dv|Rare fishing drop: Red Algae
dv|Rare crop drop: Rich Soil
dv|Beast's Greenhouse: Rainbow Rose Bouquet; Red Rose
dv|Goofy's Stall, seeds: Cotton
dv|Sunlit Plateau, Frosted Heights, Forgotten Lands, Mythopia and Vitalys Mine, mining: Gold Nugget
dv|Large fire pits in the Aladdin Realm: Charcoal
dv|On the ground while visiting other players or having visitors: Pixel Shard
ei|The Oasis in the Glittering Dunes, fishing: Scales
ei|Ancient's Landing, fishing: Plastic Scrap
dv|Events only: Red Candy; Green Candy; Purple Candy; Three-Leaf Clover; Festive Wrapping Paper; Red Button; Blue Button; Green Button; Flower Button
ei|Ancient's Landing, flowers: Blue Luminescent Flower; Green Luminescent Flower; Pink Luminescent Flower; Red Luminescent Flower; Orange Bird of Paradise; White Bird of Paradise; Yellow Bird of Paradise
ei|Glittering Dunes, flowers: Black Glass-Like Flowers; Blue Glass-Like Flowers; Green Glass-Like Flowers; Orange Glass-Like Flowers; Pink Cactus Flower; Purple Cactus Flower; White Cactus Flower; Yellow Cactus Flower
ei|Wild Tangle, flowers: Green Fly Trap; Purple Fly Trap; Orange Pitcher Plant; Red Pitcher Plant; Yellow Pitcher Plant
ei|Wild Tangle, digging: Amber
ei|Wild Tangle, mining: Zinc
ei|Wild Tangle, on the ground: Tropical Wood
ei|Glittering Dunes, digging: Bones; Oasis Glass
ei|Glittering Dunes, mining: Tin
ei|Ancient's Landing, digging: Pearl
ei|Ancient's Landing, mining: Quartz
ei|Eternity Isle, mining: Copper
sv|The Bind, flowers: Beige Tale Cone Flower; Blue Tale Cone Flower; Olive Green Tale Cone Flower; Yellow Tale Cone Flowers
sv|Everafter, flowers: Dusty Violet Rose; Pink Rose; Slate Gray Rose; White Rose
sv|Mythopia, flowers: Crimson Eternal Poppies; Fuchsia Eternal Poppies; Goldenrod Eternal Poppies; Teal Eternal Poppies
sv|Mythopia, digging: Broken Weapon; Gravel
sv|Mythopia, mining: Marble
sv|Mythopia, fishing: Posidonia
sv|Everafter, on the ground: Common Club Rush; Moss
sv|Everafter, digging: Fairy Bubbles
sv|Everafter, fishing: Sea Monster Tooth
sv|Everafter and The Bind: Mud; Petrified Wood
sv|Everafter and Mythopia, digging: Volcanic Rock
sv|The Bind, on the ground: Pine Cone
wm|Wishblossom Mountains, flowers: Pink Crocus; Purple Crocus; White Crocus; Yellow Crocus; Black Silk Flower; Green Silk Flower; Red Silk Flower; Silver Silk Flower; Blue Lily of the Valley; Pink Lily of the Valley; Purple Lily of the Valley; Yellow Lily of the Valley
wm|Wishing Alps: Reclaimed Barn Wood; Rusty Hinge; Silver Ore
wm|Glamour Gulch: Antique Clothes Iron; Beady Soil; Sequin Strands
wm|Pixie Acres: Copter Seeds; Giant Acorns; Grassy Ore
wm|All three biomes, mining: Pixie Dust
wm|Fishing: Goose Feathers; Old Braided Rope; Wire Coat Hanger
hw|Honeyglow Woods, flowers: Purple & White Foxglove; Rose & Cream Foxglove; White & Pink Foxglove; Yellow & Orange Foxglove; Purple Thistle; Red Thistle; White Thistle; Yellow Thistle
hw|Honeyglow Woods, fishing: Driftwood
hw|Honeyglow Woods, on the ground: Oak Leaves
hw|Honeyglow Woods, mining: Soft Limestone
ks|Keepsake Sea, flowers: Blue Bubble Blooms; Green Bubble Blooms; Red Bubble Blooms; Yellow Bubble Blooms; Blue Skull Snapdragon; Green Skull Snapdragon; Red Skull Snapdragon; Yellow Skull Snapdragon; Chocolate Neapolitan Oxalis; Mint Neapolitan Oxalis; Strawberry Neapolitan Oxalis; Vanilla Neapolitan Oxalis
ks|Candy Cove, digging: Candy Pebbles
ks|Candy Cove, mining: Nougat Nugget
ks|Kingdom of Oublié, mining: Gold Sand
ks|Kingdom of Oublié, digging: Iridescent Seashells
ks|Shipwreck Shores, mining: Pumice Stone
ks|Shipwreck Shores, digging: Shipwreck Parts
ks|Underwater: Dark Pearl; Electric Eel Kelp; Mermaid's Purse
ks|Salvaging: Ancient Artifact; Tarnished Doubloons; Treasure Map
ks|Fishing: Bucket of Sweets; Gummiberry Juice; Mother of Pearl; Pink Coral; Sand Dollars; Torn Net
dv|Mining rocks in any biome, or crafted from Charcoal: Coal Ore
dv|Fishing outside ripples: Seaweed
dv|Fishing at Dazzle Beach, only during the Eggstravaganza event: Fishy Green Egg
dv|Lucky You! event only: Four-Leaf Clover
dv|Eggstravaganza event only: Egg-cellent Fruit; Purple Spring Egg; Spring V-EGG-etable; Wild Spring Egg
dv|Bushes in the Plaza or Peaceful Meadow, only during the Summer Sizzle event: Blue Marshmallow; Pink Marshmallow
dv|Reward for Remy's daily deliveries: Wrought Iron
hw|Digging anywhere in Honeyglow Woods: Tree Resin`;

DC.ingredients = `
dv|Goofy's Stall, Peaceful Meadow: Carrot; Lettuce; Wheat
dv|Goofy's Stall, Dazzle Beach: Corn; Tomato; Sugarcane
dv|Goofy's Stall, Forest of Valor: Bell Pepper; Onion; Canola
dv|Goofy's Stall, Glade of Trust: Okra; Spinach; Rice
dv|Goofy's Stall, Sunlit Plateau: Chili Pepper; Zucchini; Soya
dv|Goofy's Stall, Frosted Heights: Asparagus; Cucumber; Eggplant
dv|Goofy's Stall, Forgotten Lands: Leek; Potato; Pumpkin
dv|Wild, Glade of Trust: Mushroom
dv|Wild, Peaceful Meadow: Basil
dv|Wild, Forest of Valor and expansions: Garlic
dv|Wild, Forgotten Lands: Ginger
dv|Wild, Frosted Heights: Mint
dv|Wild, Plaza: Oregano
dv|Wild, Sunlit Plateau: Vanilla
dv|Trees in the Plaza, Peaceful Meadow and Forgotten Lands: Apple
dv|Trees in Peaceful Meadow and Dazzle Beach: Banana
dv|Bushes in Dazzle Beach and Forest of Valor: Blueberry
dv|Trees in Sunlit Plateau and Frosted Heights: Cherry
dv|Trees in Dazzle Beach, after Burying the Eel: Coconut
dv|Trees in Glade of Trust and Sunlit Plateau: Cocoa Bean
dv|Bushes in Glade of Trust, after Very Sleepy Stitch: Coffee Bean
dv|Trees, after Seed of Memories: Dreamlight Fruit
dv|Bushes in Frosted Heights and Forgotten Lands: Gooseberry
dv|Trees in Forest of Valor and Glade of Trust: Lemon
dv|Bushes in the Plaza and Peaceful Meadow: Raspberry
dv|Chez Remy pantry: Butter; Cheese; Egg; Milk; Peanut; Slush Ice
dv|Mulan's Tea Stall: Chrysanthemum Tea Leaves; Jasmine Tea Leaves; Oolong Tea Leaves
dv|Dazzle Beach: Clam; Oyster; Scallop
dv|The Winter Floating Festival only, by the picnic blanket behind Arendelle Castle: Festive Cocoa Bean
dv|Reward from the daily Valley Valentines quests only: Heart-Shaped Chocolates
dv|Eggstravaganza event only: Egg-cellent Fruit; Purple Spring Egg; Spring V-EGG-etable; Wild Spring Egg
ei|Goofy's Stall, Ancient's Landing: Celery; Cosmic Figs; Grapes; Yam
ei|Goofy's Stall, Glittering Dunes: Beans; Broccoli; Flute Root; Melon
ei|Goofy's Stall, Wild Tangle: Cabbage; Pineapple; Ruby Lentils; Turnip
ei|Wild, Glittering Dunes: Agave
ei|Wild, Wild Tangle: Bamboo
ei|Wild, Wild Tangle and The Bind: Cinnamon
ei|Wild, Ancient's Landing: Cumin
ei|Wild, Ancient's Landing (The Overlook and The Ruins): Majestea
ei|Wild, Glittering Dunes (The Oasis and The Borderlands): Paprika
ei|Trees in the Glittering Dunes: Dates
ei|Trees in the Wild Tangle (The Grove and The Lagoon): Dreamango
ei|Bushes in Ancient's Landing (The Overlook and The Ruins): Nestling Pear
ei|Gaston's Stall for 500 Star Coins, opened by Center of Attention: Poultry
ei|Gaston's Stall for 1,000 Star Coins, opened by Center of Attention: Venison
ei|Trees in the Wild Tangle: Almonds
ei|Bushes in the Glittering Dunes (The Oasis and The Borderlands): Cactoberries
ei|Bushes in Ancient's Landing: Strawberry
ei|Gaston's Stall for 250 Star Coins, opened by Center of Attention: Pork
sv|Goofy's Stall, The Bind: Barley; Cauliflower; Chia Seeds; Ring Squash
sv|Goofy's Stall, Everafter: Faerie Rye; Green Beans; Oats; Radish; Rhubarb
sv|Goofy's Stall, Mythopia, after its second upgrade. 140 Star Coins: Ambrosia
sv|Goofy's Stall, Mythopia: Black Pepper; Honeydew Melon; Radicchio
sv|Bushes in Everafter: Brussels Sprout; Spiral Strawberries
sv|On the ground in Everafter: Porcini Mushrooms
sv|Fishing in open water in Everafter: Salt Crystal
sv|Goofy's Stall in Everafter, after its second upgrade. 240 Star Coins: Plain Yogurt
sv|On the ground in The Bind: Cape Gooseberry; Trumpet Snail
sv|Trees in The Bind: Persimmon; Sour Berries
sv|Fishing in open water in The Bind: Sea Grapes
sv|Goofy's Stall in The Bind, after its second upgrade. 150 Star Coins: Flyleaf Feta
sv|Goofy's Stall in The Bind, after its second upgrade. 160 Star Coins: Shovel Bird Eggs
sv|Trees in Mythopia: Nutmeg; Olives
sv|On the ground in Mythopia, and sometimes from feeding Baby Pegasi: Lightning Spice
sv|Goofy's Stall in Mythopia, after its first upgrade. 260 Star Coins: Elysian Grain
sv|Goofy's Stall in Mythopia, after its second upgrade. 220 Star Coins: Golden Apple
wm|Seeds, Wishing Way: Beetroot; Dark Chocolate Coffee Beans; Pearly Barley; Scarlet Kale
wm|Seeds, Sundae Shores: Fairy Kamut; Lollipop Fruit
wm|Wishing Alps: Dill
wm|Pixie Acres: Fairy Sprinkles
wm|On the ground in Glamour Gulch: Button Mushroom
wm|Trees in Glamour Gulch: Pincushion Peach
wm|Bushes in the Wishing Alps: Red Currants
wm|Trees in Pixie Acres: Bonsai Star Fruit
dv|Bushes in the Plaza or Peaceful Meadow, only during the Summer Sizzle event: Blue Marshmallow; Pink Marshmallow
hw|Hunny Seed Stall, Drowsybloom Acre: Golden Pattypan; Parsnip; Pufflebud Pods
hw|Bushes in Braveheart Grove and Gloommeadow: Juniper Berry
hw|Trees in Drowsybloom Acre: Sweet Chestnut
hw|Digging anywhere in Honeyglow Woods: Tree Resin
hw|Wild plants across Honeyglow Woods: Truffle
hw|Beekeeping: Golden Honey
ks|Goofy's Stall, Candy Cove: Candy Corn; Sherbet Cane Straw
ks|Goofy's Stall, Shipwreck Shores: Dreamlight Avocado; Sweet Heart of Palm
ks|Goofy's Stall, Kingdom of Oublié: Mermaid Gourd; Twilight Taro
ks|Wild, Candy Cove: Gummy Bean
ks|Wild, Kingdom of Oublié: Magical Ivy
ks|Wild, Shipwreck Shores: Luminous Hibiscus
ks|Trees in Shipwreck Shores: Lychee
ks|Bushes in Candy Cove: Mapleberry
ks|Trees in Kingdom of Oublié: Pomegranate`;

// Companions that aren't wild critters. Many come from events or the Premium Shop.
DC.companions = {
dv: `"Lion" Cub Fox; Abigail the Goose; Amelia the Goose; Anger Raccoon; Anxiety Squirrel; Baby Bat; Baby Lynx; Baby Pegasus; BamBee; BB-8; Bee a Good Witch; Bee an Evil Witch; Blooming Puppy; Blue Spring Rabbit; Blue Whimsical Crocodile; Blue Whimsical Fox; Blue Whimsical Rabbit; Blue Whimsical Raccoon; Blue Whimsical Raven; Blue Whimsical Squirrel; Blue Whimsical Sunbird; Blue Whimsical Turtle; Botanical Pegasus; Bountiful Croc; Bread and Butterfly; Busy Bee Hedgehog; Butterfly Companion; Calico Kitten; Celestial Sea Turtle; Choco Crocodile; Corgi Puppy; Dancing Lion Fox; Dapper Crocodile; Deep Dark Secret Goose; Dinah; Disgust Raccoon; Embarrassment Turtle; Ennui Raven; Envy Rabbit; Fantasia Broomstick; Fear Raccoon; Fennec Fox; Festive Bells Baby Dragon; Festive Fox; Festive Mini Reindeer; Festive Pegasus; Fiery Raven; Figaro; Frosty Rabbit; Gentle Rabbit; Ghostly "Zero" Fox; Gingerbread Rabbit; Good, Good, Good Puppy; Green Lovebird; Grizzly Bear Cub; Heihei; Hermit Garden Turtle; Holiday Penguin; Honey Bunny; Husky Puppy; IncrediSquirrel; Jester Monkey; Jester Skunk; Joy Raccoon; Knightly Dragon; Lieutenant Monkey; Lucifer; Lucky; Magic Carpet; Magical Squirrel; Maleficent's Raven; Max; Meeko; Mini Reindeer; Mochi; Mystical Phoenix; Nana; Nostalgia Capybara; Peppy Popcorn Squirrel; Percy; Pink Baby Pegasus; Pink Crochet Pig; Pink Lovebird; Pink Spring Rabbit; Pink Whimsical Crocodile; Pink Whimsical Fox; Pink Whimsical Rabbit; Pink Whimsical Raccoon; Pink Whimsical Raven; Pink Whimsical Squirrel; Pink Whimsical Sunbird; Pink Whimsical Turtle; Pirate Crocodile; Pirate Monkey; Pirate Parrot; Pluto; Pooh Adorable Loungefly Harness Fox; Pua; Purple Fiery Raven; R2-D2; Rainbow Fox; Rajah; Red Riding Hood Wolf; Regal Fox; Relaxing Capybara; Robo Capybara; Rock and Roll Fox; Rock Star Turtle; Rosy Cloud Turtle; Sadness Raccoon; Sailing Skipper Dachshund; Sakura Blossom Dragon; Scary Squirrel; Scholarly Baby Dragon; Scholarly Fox; Scholarly Owl; Scottish Fold Cat; Scratch; Shiba Inu; Snowy Raccoon; Star Command Cat; Tart Turtle; Tea Party Monkey; The Footstool; Tiger Cub; Tinker Bell Capybara; Train Conductor Dragon; Tremendous Turkey; Wind-Up Raccoon; Winter Fairy Unicorn; Witching Owl; Witchy Kitty; Wolf Cub; Yeehaw Goose; Yellow Spring Rabbit; Zero`,
ei: `Ancient Robot; Flowery Capybara`,
wm: `Professor Mouffette`,
ks: `Dory; Flounder; Sebastian; Polar Bear Cub`
};
DC.companionNotes = {"Rainbow Fox":"Quest reward","Scary Squirrel":"Quest reward","Scholarly Fox":"Quest reward","Professor Mouffette":"Quest reward","Ancient Robot":"Craft it, hourglass level 3","Dory":"Adventure companion","Flounder":"Adventure companion, Deluxe Edition bonus","Sebastian":"Adventure companion, Deluxe Edition bonus"};

// "area|Universe: name; name"
DC.characters = `
dv|Aladdin: Aladdin; Jasmine
ei|Aladdin: Jafar
dv|Alice in Wonderland: Alice; Cheshire Cat
ks|Atlantis: Milo
dv|Beauty and the Beast: Belle; The Beast; Cogsworth; Lumiere
ei|Beauty and the Beast: Gaston
sv|Brave: Merida
dv|Cinderella: Cinderella; The Fairy Godmother
dv|Dreamlight Valley: The Forgotten
dv|Encanto: Mirabel
dv|Frozen: Anna; Elsa; Kristoff; Olaf
dv|Hercules: Hercules; Phil
sv|Hercules: Hades
ks|Hercules: Megara
dv|Inside Out: Joy; Sadness
dv|Lady and the Tramp: Lady; Tramp
dv|Lilo & Stitch: Lilo; Stitch
dv|Mickey & Friends: Daisy; Donald Duck; Goofy; Mickey Mouse; Minnie Mouse; Scrooge McDuck
dv|Moana: Maui; Moana
dv|Monsters, Inc.: Mike Wazowski; Sulley
dv|Mulan: Mulan; Mushu
wm|One Hundred and One Dalmatians: Cruella
ei|Oswald the Lucky Rabbit: Oswald
dv|Peter Pan: Peter Pan
wm|Peter Pan: Tinker Bell
ks|Peter Pan: Captain Hook; Wendy
ks|Pirates of the Caribbean: Captain Jack Sparrow
dv|Pocahontas: Pocahontas
dv|Ratatouille: Remy
sv|Sleeping Beauty: Aurora; Maleficent
wm|Snow White: Snow White
dv|Tangled: Mother Gothel
ei|Tangled: Rapunzel
sv|Tangled: Flynn
dv|The Lion King: Nala; Pumbaa; Scar; Simba; Timon
dv|The Little Mermaid: Ariel; Prince Eric; Ursula
dv|The Nightmare Before Christmas: Jack Skellington; Oogie Boogie; Sally
dv|The Princess and the Frog: Tiana
dv|The Sword in the Stone: Merlin
dv|Toy Story: Buzz Lightyear; Woody
dv|WALL-E: WALL-E
ei|WALL-E: EVE
wm|Winnie the Pooh: Tigger
hw|Winnie the Pooh: Eeyore; Piglet; Winnie the Pooh
dv|Wreck-It Ralph: Ralph; Vanellope`;
DC.characterNotes = {
"Merlin":"The first villager you meet","Mickey Mouse":"In his house by the Plaza","Scrooge McDuck":"Outside his shop in the Plaza","Goofy":"In Peaceful Meadow",
"WALL-E":"Finish his realm in the Dream Castle","Moana":"Finish her realm in the Dream Castle","Maui":"In the Moana Realm, after Moana moves in","Remy":"Finish his realm in the Dream Castle",
"Minnie Mouse":"Reach level 8 with Mickey, then finish Memory Magnification","Ursula":"Free her in Dazzle Beach's Mystical Cave","Kristoff":"Open the Forest of Valor","Donald Duck":"Lost in the Dark Grove, started by Kristoff",
"Mother Gothel":"The Curse, in the Glade of Trust","Anna":"Finish the Frozen Realm","Elsa":"After Anna, raise friendship with Anna","Ariel":"Repair the wreck with Goofy, then take the raft",
"Prince Eric":"Reach level 10 with Ariel and Ursula","Scar":"Nature & Nurture, in the Sunlit Plateau","Buzz Lightyear":"Finish the Toy Story Realm","Woody":"In the Toy Story Realm, after Buzz","Stitch":"Follow the stolen socks from Dazzle Beach"
};

DC.memoryAreas = { ei:[24,25,26,27,28,29,31,37,38,39], sv:[43,44,45,46,47,56,57,58,59], wm:[64,65], hw:[75], ks:[92,93,94,95,99,100] };
DC.memoryNotes = {36:"A menu from Remy's basement",49:"Sally's Premonitions",57:"Royal proclamation",58:"Royal proclamation",59:"Royal proclamation",62:"Feed critters for its pieces",66:"Feed critters for its pieces",93:"Map of Shipwreck Shores",95:"Captain Hook's letter to Captain Sparrow"};

DC.timebending = `
ei|Ancient part: Ancient Belt; Ancient Gear; Ancient Magnet; Ancient Pipe; Ancient Plate; Ancient Radiator
ei|Part, hourglass level 1: Ancient Core (Level 1)
ei|Part, hourglass level 2: Ancient Core (Level 2); Glimmer
ei|Part, hourglass level 3: Ancient Core (Level 3)
ei|Part, hourglass level 4: Ancient Handle; Ancient Hook; Ancient Screw
ei|Gift: "Anyone Can Cook" Book; Blue Potion; Deadly Nightshade; Design Sketchbook; Dinglehopper; Embossed Book; Fire Extinguisher; Grubby Log; Handheld LOOTFindr; Ice Cream Stand; Lute; Paper Lantern; Pink Bow; Wooden Oar; Wooden Toy Block
ei|Fragment, hourglass level 2: Broken Sword; Cracked Palace Tower; Jokester-of-the-Month Frame; Lute Head; Piano Leg
ei|Fragment, hourglass level 3: Mythic Vase Handle; Pedestal Chunk; Tapestry Piece; V8 Decoration; Wagon Wheel
ei|Fragment, hourglass level 4: Broken Lollipop; Broken Metal Sign; Green Stone Carving; Pink Floral Pillow; Stained Glass Fragment; Toonish Canister`;

DC.snippets = `
sv|The Bind: Blue Bird
sv|The Elysian Fields: Green Bird
sv|The Library of Lore: Red Bird
sv|The Library of Lore, The Bind: Shadowy Bird
sv|The Wild Woods: Yellow Bird
sv|Dreamlight Valley, catch only: White Bird
sv|The Fiery Plains, The Fallen Fortress: Blue Demon
sv|Mount Olympus: Green Demon
sv|The Elysian Fields, The Fiery Plains: Pink Demon
sv|The Statue's Shadow: Red Demon
sv|Mythopia: Shadowy Demon
sv|The Wild Woods, Teapot Falls: Green Frog
sv|The Statue's Shadow, Teapot Falls: Pink Frog
sv|The Fallen Fortress: Purple Frog
sv|Everafter: Shadowy Frog
sv|The Beanstalk Marshes: Yellow Frog`;

DC.mounts = `
wm|Pushes stone blocks: Wishblossom Horse
wm|Leaps large gaps: Maximus
wm|Kicks through wooden barriers: Khan
wm|Rides wind currents: Pegasus
wm|Premium mount: Sven`;
