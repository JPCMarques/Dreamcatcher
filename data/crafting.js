// Crafting recipes: name|materials. Empty materials = the item is confirmed craftable, recipe not added yet.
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
`,
sv: `
Snippet-Catching Training Manual|500 Dreamlight, 2 Blue Bird Snippet, 2 Pink Demon Snippet, 2 Green Frog Snippet
Marble Fence|3 Marble, Crimson Eternal Poppies, Fuchsia Eternal Poppies (makes 3)
${["Blue Bird","Blue Demon","Green Bird","Green Demon","Green Frog","Pink Demon","Pink Frog","Purple Frog","Red Bird","Red Demon","Shadowy Bird","Shadowy Demon","Shadowy Frog","Yellow Bird","Yellow Frog"].map(s=>s+" Snippet|White Bird Snippet").join("\n")}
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
`,
hw: `
Honeyed Memory|6 Golden Honey
Honeyglow Flower Elixir|3 Golden Honey, 1 Rich Soil
Driftwood Path|Driftwood, Golden Honey (makes 4)
Driftwood Path — Corner|Driftwood, Golden Honey (makes 4)
Honey Limestone Path|2 Soft Limestone, 1 Golden Honey (makes 4)
Honeyglow Limestone Fence|Soft Limestone, Golden Honey, Hardwood (makes 3)
Woodland Homestead Fence|Hardwood, Tree Resin (makes 3)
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
`
};
// Items the wiki's crafting collection confirms, whose materials are still to be added.
DC.craftingNames = {
dv: `"Don't Put 'Em All in One Basket" Basket; "End of the Rainbow" Cauldron; Ancient's Road; Asphalt; Asphalt with Border; Autumn Harvest Pennants; Autumn Wreath; Barrel Part; Basic Armchair; Basic Beach Chair; Basic Chair; Basic Couch; Basic Desk; Basic Double Bed; Basic Dresser; Basic Fridge; Basic Lamp; Basic Large Table; Basic Parasol and Towel; Basic Picnic Table; Basic Rug; Basic Side Table; Basic Wardrobe; Basket; Bench; Bistro Chair; Bistro Table; Black Wrought Iron Streetlamp; Blank Sandwich Board; Blue and Silver Balloon Arch; Blue and Silver Balloon Cluster; Blue Egg Lamppost; Blue Light High Beach Torch; Blue Light Low Beach Torch; Blue Wrought Iron Streetlamp; Blue, Yellow and Pink Balloon Arch; Blue, Yellow and Pink Balloon Cluster; Bonfire Pit; Botanical Witch Seating; Botanical Witch Table; Bountiful Marigold Basket; Broken Carved Pillar Base; Broken Pillar Base; Bromeliad and Marsh Milkweed Pot; Bunny Cutout; Burlap Bags; Cardboard Cyclops Monster Panel; Cardboard Door Panel; Cardboard Dragon Panel; Cardboard Fire Monster Panel; Cardboard Ogre Panel; Cardboard Scary Monster Panel; Cart; Charter Rug; Cinderella Popcorn Bucket; Classic Snowman; Colorful Park Bench; Compass Ottoman; Crate; Daisy and Marsh Milkweed Pot; Dandelion and Rising Penstemon Pot; Disney Park Balloons; DJ Booth Rig; Dug Pupcorn Bucket; Egg Banner; Egg-cellent Balloons; Elegant Gazebo; Elegant Town Square Clock; Enchanted Stage; Falling Penstemon and Bell Flower Pot; Fancy Gift Box; Festive Pennants; Figment Popcorn Bucket; Floral Fae Parasol; Floral Fae Picnic Blanket; Flower Boxes; Flower Pots; Fountain; Fox Cutout; Giant Meatball; Granite Fire Bowl; Green Egg Lamppost; Green Light High Beach Torch; Green Light Low Beach Torch; Green Wrought Iron Streetlamp; Green, Yellow and White Balloon Arch; Green, Yellow and White Balloon Cluster; Half-Barrel; Hanging Egg Chair; Haughty Snowman; Hay Bale; Hay Bales; Heavy Wooden Table; Helm Bookshelf; Hesitant White Mannequin; Holiday Feast Chair; Holiday Feast Plate and Cutlery; Hydrangea and Bell Flower Pot; Icy Armchair; Icy Counter; Impatiens and Bromeliad Pot; Iron Crafting Station; Jubilant Topiary; Kinara; Lake Dock; Lake Dock Boat Port; Lamppost with Blue Light; Lamppost with Green Light; Lamppost with Red Light; Lamppost with Yellow Light; Large Blue Chest; Large Chest; Large Green Chest; Large Red Chest; Large Round Gift Box; Large Square Gift Box; Large White Chest; Large Yellow Chest; Left Signpost; Log Cutout; Lost Boys Audition Sign; Low Sculpted Pillar; Lucky Clover Archway; Lucky Shamrock Banner; Mailbox; Medium Blue Chest; Medium Chest; Medium Green Chest; Medium Red Chest; Medium White Chest; Medium Yellow Chest; Menorah; Metallic Mickey Popcorn Bucket; Mickey Mouse Park Balloons; Mickey Mouse Water Tower; Mickey's Halloween Candy Bowl; Mine Cart Popcorn Bucket; Modular Dragon Body; Modular Dragon Head; Modular Dragon Tail; Moss-Covered Rock Cutout; Mossy Base; Mossy Circle-Carving Stone; Mossy Eye-Carving Stone`,
ei: `Adirondack Chair; Ancient Canoe; Ancient's Fish Vehicle; Ancient's Landing Wall; Ancient's Wooden Lamppost; Bamboo Bench; Barbecue; Basic Canvas; Bird's Nest; Black and White Flower Disk; Black and White Flower Rectangle; Blue Ancient's Lamppost; Blue Bivouac Tent; Blue, Green, and Purple Flower Disk; Blue, Green, and Purple Flower Rectangle; Broken Stone Pillar; Broken Stone Wall Corner; Cactus Grove; Clay Jug; Colorful Glass Tub; Cooking Campfire; Corner Wall Shelf; Corner Zircon Tiles; Covered Canoe; Crumbling Landing Wall; Double Bronze & Blue Barrier; Double Bronze & Red Barrier; Fireworks Mount; Giant Hourglass; Gold Bumblestone Block; Green Ancient's Lamppost; Green Bivouac Tent; Green Bumblestone Block; Green Cobra Statue; Green Leafy Trellis; Large Black Bivouac Tent; Large Blue Market Stall; Large Heap of Riches; Large Red Market Stall; Luminescent Flower Disk; Luminescent Flower Rectangle; Medium Heap of Riches; Metallic Flagstone Tile; Orange Ancient's Lamppost; Orange BBQ Tools; Orange Cobra Statue; Orange Flower Disk; Orange Flower Rectangle; Orange Tea Set; Papasan Swing Chair; Pink and White Cactus Grove; Pink Cactus Pot; Purple Ancient's Lamppost; Purple Cactus Pot; Purple Cobra Statue; Purple Leafy Trellis; Purple Tea Set; Red Ancient's Lamppost; Red BBQ Tools; Red Cobra Statue; Round Orange Bivouac Tent; Round White Basket; Sand Fountain; Shallow Orange Basket; Shallow Yellow Basket; Short Ancient Pillar; Single Bronze & Blue Barrier; Single Bronze & Red Barrier; Single Iron Post; Small Blue Market Stall; Small Broken Stone Pillar; Small Broken Stone Wall Corner; Small Heap of Riches; Small Red Market Stall; Small Wall Shelf; Stone Jacuzzi; Stony Bench; Tall Ancient Pillar; Tall Clay Jar; Timebending Table; Tropical Companion Home; Tropical Wood Floor; Tropical Wood Floor — Corner; Wall Shelf; White Cactus Pot; Yellow Ancient's Lamppost; Yellow and Purple Cactus Grove; Yellow BBQ Tools; Yellow Cactus Pot; Yellow Cobra Statue; Yellow Flower Disk; Yellow Flower Rectangle; Zircon Tiles`,
sv: `"La Ratatouille" Sign; Agrabah Chair; Atrium Candles; Autumn Mage Scarecrow; Autumnal Bind Barrier; Autumnal Volleyball Net; Basic Faerie Lure Trap; Basic Faerie Slow Trap; Basic Faerie Snippet Repellent; Basic Fall Leaves Lure Trap; Basic Fall Leaves Slow Trap; Basic Fall Leaves Snippet Repellent; Basic Olympic Lure Trap; Basic Olympic Slow Trap; Basic Olympic Snippet Repellent; Black Rose Stones; Brave Bear Tapestry; Bridge Lamppost; Broken Cobblestones; Broken Teacup; Chariot Lift; Classroom Blackboard; Classroom Pens & Pencils; Corporate Ceiling Lamp; Dump Truck Armchair; Fountain of Thebes; Garden Temple; Giant Leaf Chair; Gray Storybook Frame; Great Tome Banner; Grecian Workout Bench; Greek Mosaic Rug; Green Bind Armchair; Green Bind Couch; Green Bind L Couch; Green Novel Tennis Table; Green Rustic Wooden Desk; Halloween Town Clock; Lilo's Bunk Bed; Madrigal Family Door; Medieval Wooden Chair; Mossy Stones; Orange Bind Armchair; Orange Bind Couch; Orange Bind L Couch; Potted Blooming Tree; Red Novel Tennis Table; Red Rose Stones; Royal Candy Doors; Rustic Wooden Desk; Sea Palace Window; Storybook Frame; Swirly Striped Rug; The Bind Fountain; The Princess and the Frog Chest — Small; The Stained Glass Window to Imagination; Transparent Blooming Teapot; Transportation Table; White Rose Stones; Wooden Storybook Frame`,
wm: `'60s Era TV Set; Acorn Drums; Alpine Cuckoo Clock; Alpine Dining Chair; Alpine Farmhouse Sink; Alpine Floral Arch; Alpine Water Tower; Antique British Lamppost; Artful Roots Arch; Bicycle Coffee Bar; Black and White Striped Settee; Black Glass Mod Coffee Table; Black Leaf Sculpture; Blooming Rock Garden; Blue Birthday Candle Lamppost; Blue Heffalump Hot Air Balloon; Cast Iron Greenhouse; Cast Iron Greyhound Sculpture; Checkered Fashion-Show Runway; Cozy Alpine Rocking Chair; Dark Deco Mirror; De Vil Manor Archway; De Vil Manor Corner; De Vil Manor Corner Storehouse; De Vil Manor Entry; De Vil Manor Small Entry; De Vil Manor Wing; De Vil Solarium; Decorative Horse Feeder; Elegant Skunk House; Fairy Harp; Fairy Pipe Organ; Farmhouse Pantry Wall; Farmhouse Water Trough; Fitting Room Screen; Flat Straw Bale; Floral Bench Swing; Floral Fairy Bench; Floral Fairy Chair; Floral Fairy Table; Flowery Alpine Rug; Flowery Wishblossom Garden; Giant Beehive; Giant Feather Carpet; Giant Galosh Planter; Gothic Bench; Gothic Patio Chair; Gothic Patio Table; Green Heffalump Hot Air Balloon; Green Leaf Sculpture; Heart-Shaped Planter; Honeycomb Picnic Table; Horse Plushie Friend; Horseshoe Archway; Iron Dress Form; Leafy Canoe; Leafy Hammock Seat; Magnifying Glass Post; Matchbox Bed; Mod Red Settee; Monochrome Gate; Mossy Spiral Pillar; Nestling Bed; Orange Heffalump Hot Air Balloon; Outdoor Runway Lights; Outdoor Silver Fire Pit; Oversized Umbrella; Painted Alpine Dinner Table; Painted Farm Gate; Pink Alpine Lamppost; Pink Birthday Candle Lamppost; Pink Heffalump Hot Air Balloon; Pink Pyrite Wood Stove; Pixie Acres Awning; Pixie Acres Market Building; Pixie Acres Mossy Building; Pixie Acres Shelter Building; Pixie Acres Short Building; Pixie Acres Tall Building; Pixie Acres Terrarium; Pixie Acres Waterslide; Pretty Flower Garlands; Purple Alpine Lamppost; Purple Birthday Candle Lamppost; Purple Striped Settee; Rack of Fabric Rolls; Rectangular Straw Bale; Red Leaf Sculpture; Red Phone Booth; Round Snowy Straw Bale; Round Snowy Straw Bales; Round Straw Bale; Round Straw Bales; Rustic Log Gate; Scarlet Bell Tower; Shear Topiary; Silver Leaf Sculpture; Snowy Alpine Building; Snowy Alpine Corner — Short; Snowy Alpine Corner — Tall; Snowy Alpine Half Arch; Snowy Alpine Half Arch with Fence; Snowy Alpine Tower with Waterwheel; Snowy Alpine Town Arch; Snowy Alpine Welcome Gate; Snowy Alpine Windmill; Snowy Flat Straw Bale; Snowy Pink Alpine Lamppost; Snowy Purple Alpine Lamppost; Snowy Rectangular Straw Bale; Snowy White Alpine Lamppost; Snowy Yellow Alpine Lamppost; Spotted Settee; Stony Alpine Fireplace; Swinging Alpine Door; Tack Rack; Vintage Lamppost; Vintage Sewing Machine; Wagon Wheel Bookshelf; White Alpine Lamppost; Wrought Iron Flower Trellises; Yellow Alpine Lamppost; Yellow Birthday Candle Lamppost`,
hw: `Honeyglow Tree Gate; Acorn Lantern; Babbling Pond; Buzzing Hive Cluster; Chime Arch; Christopher Robin's Swing; Cozy Frilly-Topped Fireplace; Cozy Honeyleaf Rug; Floating Umbrella; Flowery Cupboard; Hedgehog Companion Home; Honey Blossom Topiary; Honeycomb Shelves; Honeyglow Firefly Arch; Honeypot Lamp; Little Wins Leaderboard; Pink Honeyglow Flower Pot; Pooh & Friends Picnic Set; Pooh's Thoughtful Spot; Purple Honeyglow Flower Pot; Red Honeyglow Flower Pot; Sticky Honey Tower; The Busy Bees' House; Woodland Cozy Playground; Woodland Patchwork Armchair; Woodland Patchwork Table; Woodland Pavilion; Woodland Pots Fountain; Woodland Stump Shelves; Woodland Stump Stool; Yellow Honeyglow Flower Pot`,
ks: `Ariel's Rock; Barrel Chair; Bell Buoy; Big Bell Archway; Buccaneer Banner; Candy Airship and Mooring Tower; Candy Buoy; Candy Canoe; Candy Chandelier; Candy Lamppost; Candy Swimming Barrier Float; Cannon; Confectionary Archway; Confectionery Stove; Coral Fountain; Coral Lamppost; Coral Pergola; Coral Pillar; Cotton Candy Chair; Dandy Candy Sled; Dockyard Bell; Dockyard Trading Post; Framed Treasure Map; Frosted Candy Arch; Frosted Candy Castle Tower; Frosted Candy Dome; Frosted Candy Gazebo; Frosted Candy Igloo; Giant Gumball Machine; Graceful Vine Lamp; Hot Chocolate Springs; Ice Cream Sundae Gazebo; Ice Fishing Candy Shanty; Ice Fishing Pond; Icy Mint Station; Indoor Ice Fishing Hole; Jack Sparrow Fountain; Jaunty Pirate Boathouse; Jaunty Pirate Crow's Nest; Jaunty Pirate Dock House; Jaunty Pirate Inn; Jaunty Pirate Sunshade; Jaunty Pirate Workshop; Jelly Bean Path; Koi Mosaic Door; Kraken Carnival Archway; Lollipop Potted Plant; Marshmallow Sofa; Mother of Pearl Tea Set; Nautical Wall Clock; Pearly Gondola; Pearly Pond; Pink Cotton Candy Rug; Pink Shell Wall Hanging; Pink Willow Topiary; Pirate Ship Archway; Pirate Ship Bench; Piratical Coat Rack; Regal Coral Aquarium; Regal Coral Aqueduct; Regal Coral Bridge; Regal Coral Ramp; Regal Coral Slope; Regal Coral Storehouse; Regal Coral Tower; S'mores Campfire Pit; Scattered Doubloon Path; Sea Anemone Chair; Sea Anemone Table; Sea Glass Mosaic; Seafloor Mirror; Seashell Archway; Seashell Bench; Seashell Mosaic Path; Seashell Slumber Bed; Shell Chariot; Shiny Doubloon Path; Ship Mast Lamppost; Ship's Hold Pantry; Shipwreck Side Table; Shipwreck Signpost; Shipwreck Table; Steel Brazier; Strewn Doubloon Path; Sweet Dreams Bunk Bed; Wafer Cookie Bench; Wooden Shipyard Crane; Wooden Skull and Crossbones Wall Decor`
};
