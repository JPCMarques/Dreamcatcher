// Crops: name|area|minutes to grow|waterings|yield|seed price|sell price|map colour. From the wiki's Gardening page.
// Left out: Dill and Fairy Sprinkles (the wiki lists no seed price) and limited-time crops.
// Meal energy: name|energy. From My Dreamlight Valley's meal list (www.mydreamlightvalley.com/en/meal/).
window.DC = window.DC || {};
DC.crops = `
Asparagus|dv|135|2|3|150|133|#7a9b3c
Barley|sv|15|2|1|15|15|#d9b56b
Beans|ei|60|1|3|50|49|#8c3b2e
Beetroot|wm|5|1|1|10|21|#8e1f55
Bell Pepper|dv|15|1|1|12|33|#e2412b
Black Pepper|sv|90|2|1|70|83|#454545
Broccoli|ei|40|2|1|60|152|#2f7d32
Cabbage|ei|60|2|1|150|256|#9ccc65
Candy Corn|ks|20|1|1|100|145|#ffab00
Canola|dv|35|4|1|25|109|#fff176
Carrot|dv|15|1|1|10|44|#f57c00
Cauliflower|sv|10|2|1|10|25|#efe9d5
Celery|ei|10|1|1|20|65|#c5e1a5
Chia Seeds|sv|5|2|1|5|6|#78909c
Chili Pepper|dv|45|1|1|20|78|#b71c1c
Corn|dv|12|1|2|15|16|#fdd835
Cosmic Figs|ei|25|2|2|10|22|#5e35b1
Cotton|dv|25|4|1|42|37|#ffffff
Cucumber|dv|75|1|1|40|159|#43a047
Dark Chocolate Coffee Beans|wm|30|2|2|60|66|#4e342e
Dreamlight Avocado|ks|5|1|1|25|32|#6d8f2f
Eggplant|dv|180|2|1|95|308|#6a1b9a
Faerie Rye|sv|75|2|1|60|62|#b39ddb
Fairy Kamut|wm|50|3|3|200|107|#f8bbd0
Flute Root|ei|75|2|2|70|112|#a1887f
Golden Pattypan|hw|20|2|2|50|44|#ffca28
Grapes|ei|20|1|3|5|9|#7e57c2
Green Beans|sv|240|2|1|250|209|#558b2f
Honeydew Melon|sv|45|3|1|40|125|#dcedc8
Leek|dv|120|2|1|120|309|#aed581
Lettuce|dv|3|1|1|3|8|#7cb342
Lollipop Fruit|wm|40|2|2|175|115|#f06292
Melon|ei|30|1|1|40|93|#66bb6a
Mermaid Gourd|ks|40|1|1|200|285|#26a69a
Oats|sv|120|2|1|150|99|#d7ccc8
Okra|dv|120|1|3|135|114|#689f38
Onion|dv|75|3|1|50|170|#ce93d8
Parsnip|hw|5|1|1|25|33|#f3e5ab
Pearly Barley|wm|20|2|2|50|45|#e0d6c3
Pineapple|ei|180|3|1|200|532|#ffc107
Potato|dv|35|3|1|55|126|#a1764d
Pufflebud Pods|hw|40|2|3|150|80|#b2dfdb
Pumpkin|dv|240|2|1|275|664|#ef6c00
Radicchio|sv|60|2|1|50|127|#ad1457
Radish|sv|105|2|1|100|133|#ec407a
Rhubarb|sv|180|2|1|200|229|#e57373
Rice|dv|50|2|2|35|61|#f5f5dc
Ring Squash|sv|30|2|1|20|41|#ffb74d
Ruby Lentils|ei|120|1|3|250|156|#d32f2f
Scarlet Kale|wm|10|1|2|15|29|#c2185b
Sherbet Cane Straw|ks|30|2|2|150|103|#4dd0e1
Soya|dv|90|2|3|60|69|#c0ca33
Spinach|dv|60|2|3|45|41|#1b5e20
Sugarcane|dv|7|1|1|5|19|#81c784
Sweet Heart of Palm|ks|10|2|2|50|35|#ffe0b2
Tomato|dv|25|2|3|8|22|#e53935
Turnip|ei|240|1|2|100|187|#ba68c8
Twilight Taro|ks|50|2|2|250|158|#7e6b9e
Wheat|dv|1|1|2|1|2|#e6c35c
Yam|ei|15|2|1|15|36|#bf360c
Zucchini|dv|40|2|2|30|52|#33691e
`;
DC.energy = `
101 Teeny Tiny Dalmatian Cupcakes|460
A Very Unusual Tea Time|2377
Afternoon Tea Set|235
Ajiaco|757
Alpine Fishcakes|1000
Ambrosia Smoothie|1155
Aphrodite's Delight|1070
Apple Pie|1137
Apple Sauce|823
Apple Sorbet|1077
Apple-Cider-Glazed Salmon|1572
Aquatic Escargot|581
Arcane Garlic Crab|3250
Arendellian Pickled Herring|2102
Arepas Con Queso|770
Argossian Pizza|1384
Aurora's Cake|2030
Bagna Càuda|878
Baked Beans|544
Baked Carp|1894
Baked Feta & Olives|815
Baked Whitefish and Roasted Beets|81
Banana Ice Cream|1884
Banana Pie|1227
Banana Split|2074
Baozi|842
Barbecued Brilliant Blue Starfish|3118
Barbecued Pretty Pink Starfish|2812
Barley Salad|453
Basil Berry Salad|2300
Basil Omelet|2035
Beauty and the Beets Napoleon|1100
Beet Brownie Stack|363
Beet Sugar Sculpture|51
Beet-iful Spaetzle|339
Beignets|912
Bell Pepper Puffs|1272
Berry Salad|2210
Best Fish Forever|4420
Birthday Cake|2310
Biryani|1468
Biscuits|679
Blend of the Bayou|4238
Blueberry Pie|1227
Blustery Day Soup|1339
Boba Tea|714
Bony Osso Buco|1192
Bouillabaisse|2114
Braised Abalone|2500
Braised Bamboo Shoots|898
Brandade de Morue|2336
Bread Bowl Pumpkin Soup|3900
Brunchfast|2967
Bulgur Salad|910
Burrito|809
Butter Chicken|2142
Buttermilk Borscht|766
Button Stew|135
Buñuelos|1881
Cacio e Pepe|379
Candied Oyster|568
Candy|123
Candy Corn Tart|146
Cannoli|1482
Cape Gooseberry Chia Pancakes|749
Cape Gooseberry Smoothie|781
Cape Gooseberry Sour Fondue|951
Caprese Salad|1092
Caramel Apples|638
Caramel Macarons|1724
Carp Salad|2310
Carrot Cake|908
Cauliflower Steak|165
Charlotte Cake|1704
Cheese Platter|482
Cheeseburger|1113
Cheesecake|1161
Cheesy Crispy Baked Cod|840
Cherry Pie|1497
Cheshire Cat Tail|1655
Chia Pudding|742
Chia Seed Bread|478
Chicken Souvlaki|1816
Chili Pepper Puffs|1382
Chimera Skewer|2720
Chocolate Chip Cookies|1569
Chocolate Ice Cream|2074
Chocolate Macarons|2354
Chocolate Waffles|2223
Chocolate-Covered Mapleberries|1495
Chowder|1186
Chrysanthemum Tea|644
Churros with Sweet Syrup|696
Cinnamon Cake|1330
Cinnamon Cookies|1037
Cinnamon Donut|1094
Clam Juice|289
Classic Frankfurter|1511
Classic Mac & Cheese|541
Club Sandwich|1075
Coconut Boba Tea|1653
Coconut Cake|1750
Coconut Ice Cream|2169
Coffee|730
Coleslaw|387
Conch Ceviche|2646
Coq en Barbouille|880
Cotton Candy|298
Crab Melts|2549
Crackers|80
Cream Cheese Bagel|652
Creamy Garlic Scallops|1844
Creamy Soup|1138
Crepe|1624
Crepe Cone|1680
Crimson Burger|187
Crispy Baked Cod|337
Croissant|566
Cupcakes|1853
Cute Cake Pops|1367
Cute Sugar Cookies|610
Danish|705
Dragon Roll Maki|3193
Dream Fizz|316
Dream Ice Cream|1976
Dreamango Boba Tea|1833
Dumplings|710
Eggplant Puffs|1941
Electric Radicchio & Persimmon Salad|1176
Eton Mess|407
Fabulous Fajitas|852
Faerie Rye Crackers|126
Fairy Boot Cake|1200
Fairy Bread|243
Fairy Wands|229
Falafel|528
Felted Breakfast Spread|1000
Festive Blueberry Hot Cocoa|1647
Festive Cherry Hot Cocoa|1932
Festive Mint Hot Cocoa|1276
Fish 'n' Chips|697
Fish Creole|822
Fish Pasta|1282
Fish Pie|867
Fish Risotto|939
Fish Salad|1140
Fish Sandwich|337
Fish Soup|978
Fish Steak|537
Fish Tacos|1171
Fishy Pineapple Jelly|2700
Fizzy Nectar Soda|247
Flying Fish Quenelles|890
Foresty Quiche|1376
French Fries|342
French Macarons|1461
Friendly Bento|2700
Friendly Fish Crackers|3181
Frosting Pudding|236
Fruit Milkshake|1113
Fruit Pie|1047
Fruit Salad|450
Fruit Sorbet|857
Fruitcake|1511
Fugu Sushi|3261
Garlic Chocolate Tart|2458
Garlic Steam Mussels|825
Gazpacho|821
Gingerbread House|1460
Glazed Donut|760
Golden Apple Pie|894
Golden Apple Smoothie|985
Good Ol' Fashioned Burger|634
Gooseberry Boba Tea|1833
Gourd Luck Oysters|761
Gourd Time Salad|403
Gourd-geous Casserole|1122
Gourmet Grubs|5000
Gray Stuff|1046
Grecian Baked Fish|5000
Greek Pizza|1152
Greek Potatoes|688
Greek Salad|1476
Green Bean Casserole|652
Green Salad|180
Grilled Fish|290
Grilled Fish Entree|340
Grilled Koi Gyro|1428
Grilled Vegetables|83
Grilled Veggie Platter|161
Gumbo|2226
Halloween Gingerbread Cookies|1001
Hamburger Steak|855
Hard-Boiled Eggs|578
Hawaiian Pizza|1506
Hearty Salad|224
Hermit Crab Pasta|2829
Hippocampus Cepelinai Dumplings|2634
Honey Glazed Carrots|362
Honey Macarons|3316
Honey Pancakes|555
Honey Triffle|1567
Honeycrunch Bar|1410
Honeydew Smoothie|769
Honeydew Sour Fondue|939
Horaces Ham Sandwich|326
Hors d'Oeuvres|202
Hot Cocoa|1563
Ice Cream|1158
Ice Cream Sandwich|975
Inky Pasta|2292
Jam Macarons|1581
Jam Waffles|1843
Jasmine Tea|127
Jellied Fish Terrine|1200
Jellied Salad|1300
Jellyfish Salad|3088
Jerk Chicken|1229
Joyful Meal|1938
Kanelbulle|1548
Kanine Krunchies Cereal|107
Kappa Maki|462
Koi Sashimi|290
Kouign-Amann|1358
Kraken Tart|3054
Kraken's Catch|2707
Lamprey Sashimi|2930
Lancetfish Paella|4550
Large Seafood Platter|1810
Latkes|1280
Latte|1358
Leek Soup|414
Lemon Garlic Swordfish|3713
Lemon Sorbet|1112
Lightning Bolt|5000
Lightning Cake|1302
Lightning Cookies|1009
Lioness Feast|2368
Lo-Fries|387
Loaded Breakfast Yogurt|2425
Loaded Golden Apple Porridge|1570
Loaded Honeydew Porridge|1328
Loaded Persimmon Porridge|1665
Loaded Rhubarb Porridge|1370
Loaded Sea Grape Porridge|1142
Lobster Roll|4928
Luminous Hibiscus Tea|106
Lupine Cullen Skink|1681
Maamouls|1614
Maguro Sushi|1206
Maki|471
Makrout|1157
Mango Wrasse Curry Rice|3261
Mapleberry Mochi|975
Margherita Pizza|818
Marvelous Jam|932
Meat Pie|1047
Meaty Taco|1112
Mediterranean Salad|976
Melon Boba Tea|911
Meringue Pie|2014
Mermaid Cupcake|1690
Mermaid Milkshake|1686
Merryweather's Gingersnaps|2596
Milky Way Stew|1872
Minnie Cupcake|2040
Mint Boba Tea|1032
Mint Candy|391
Mint Chocolate|1827
Mint Sorbet|695
Mocha|2246
Mooncake|465
Moqueca de Pirarucu|3453
Mushroom Pizza|837
Mussel Risotto|1488
My Hero Cookie|679
Nachos|842
Nestling Crepe|1938
Nutmeg Cake|1891
Nutmeg Cookies|1598
Nuts & Bolts|3195
Oatmeal|210
Okra Soup|99
Olive Plate|610
Olympian Tapenade|1090
Omelet|1751
Onion Puffs|1392
Oolong Tea|516
Oyster Platter|1155
Pan-Fried Angler Fish|4194
Pan-Seared Bass & Vegetables|394
Pan-Seared Tilapia & Vegetables|2194
Pasta|117
Pasta with Herbs|759
Pastry Cream and Fruits|2332
Pastéis de Nata|1645
Pawpsicle|987
Peanut Butter Sandwich|592
Peanut Butter Waffles|1938
Pear Upside-Down Cake|1218
Peppermint Tea|993
Persimmon Chia Pancakes|1072
Persimmon Pie|984
Persimmon Smoothie|1070
Persimmon Sour Fondue|1240
Pesto with Linguine|1063
Pickled Herring|1609
Pineapple Soft Serve|717
Piquant Piranha Soup|4001
Pirate Ship Hot Dog|347
Pixie Ice Cream Dome Cake|554
Pixie Pizza|718
Pizza|607
Plain Snow Cones|410
Poached Basil-Butter Sturgeon|4961
Pomegranate Dumplings|915
Pooh's Birthday Cake|1060
Popcorn|201
Potato Leek Soup|1984
Potato Puffs|1333
Pottage|461
Poutine|845
Princess Aurora Raspberry Cupcake|1990
Pulled Pork|1021
Pumpkin Puffs|1466
Pumpkin Soup|1431
Pupusas Revueltas|627
Purple Pastry|1183
Purée|230
Radicchio Slaw|835
Radicchio-Stuffed Porcini|677
Rainbouillabaisse|4174
Ramen|1128
Ranch Salad|714
Raspberry Boba Tea|1203
Raspberry Jam Sandwich|549
Ratatouille|572
Red Currant Linzer Cookies|365
Red Currant Valley Cakes|676
Red Fruit Sorbet|2179
Red Velvet|2458
Rhapsody Roll|335
Rice Pudding|579
Roast|450
Roasted Almonds|1070
Roasted Asparagus|221
Roasted Brussels Sprouts|959
Roasted Green Beans|379
Roasted Marshmallows|3470
Root Beer|690
Rosehip Honey Tea|210
Royal Burger|1670
Royal Ice Tea|610
Royal Latte|814
Royal Tea|218
Ruby Masoor Dal|405
S'mores|1832
Sake Maki|1101
Sake Sushi|1000
Salad|139
Salt-Baked Sea Wolf|602
Salt-Pickled Cauliflower|269
Salt-Pickled Garlic|383
Salt-Pickled Green Beans|246
Salt-Pickled Radicchio|474
Salt-Pickled Radish|314
Salt-Pickled Sea Grapes|185
Sand Stew|5000
Sand Worm Carpaccio Plate|3004
Sausage and Sauerkraut Platter|958
Sautéed Mushrooms|712
Sautéed Porcini|500
Savory Fish|985
Scarlet Bouquet Salad|34
Scarlet Kale and Cheese Pinwheels|294
Schnitzel|640
Scottish Porridge|255
Scrambled Egg|1070
Sea Biscuit|481
Sea Grape Chia Pancakes|549
Seafood Appetizer|242
Seafood Boil|720
Seafood Pasta|921
Seafood Pie|813
Seafood Platter|458
Seafood Salad|349
Seafood Soup|340
Seared Rainbow Trout|889
Seashell Madeleines|976
Seaweed Salad|382
Sesame Balls|722
Sesame Seed Bagel|160
Shad Ceviche|1696
Shake|142
Shawarma|2048
Shish Taouk|1928
Shovel Bird Eggs Benedict|1522
Simple Chia Pudding|80
Simple Fried Perch|1317
Smoked Fish Charcuterie Spread|288
Smoked Peanuts and Anglerfish|3960
Soda Bread & Feta|309
Sole Meunière|2337
Soufflé|2386
Sour Berry Dessert|1325
Sour Berry Pie|1164
Sour Snow Cones|1257
Spaceship Earth Cupcake|1990
Spaghetti Arrabbiata|373
Spanakopita|982
Sparkling Ambrosia|883
Spicy Baked Bream|3155
Spicy Macarons|1796
Spicy Scorpion Skewer|1792
Spicy Yogurt|602
Spiky Berry Pie|3238
Spiral Strawberry Chia Pancakes|1452
Spiral Strawberry Pie|1344
Spiral Strawberry Smoothie|1410
Spiral Strawberry Sour Fondue|1580
Spring Chocolate|1392
Spring Mimosa Eggs|1095
Sprout-Stuffed Porcini|1063
Squash-Stuffed Porcini|400
Squid Sashimi|1650
Stargazy Pie|1900
Steamed Fugu|3668
Steamed Mussels|290
Stellar Milkshake|1169
Stitch Cupcake|2140
Strawberry Pie|2037
Strawberry Rhubarb Pie|1881
Strawberry Shortcake|2118
Stuffed Dates|1495
Stuffed Lychees|704
Stuffed Ring Squash|980
Sugar-Free Banana Muffin|677
Sugar-Free Blueberry Muffin|677
Sugar-Free Fruit Explosion Muffin|354
Sugar-Free Fruit Muffin|117
Sushi|405
Sushi Ship Platter|888
Sweet & Sour Kingfish Steak|2292
Sweet Frozen Crab|3263
Sweet Heart of Palm Ceviche|187
Sweet Hearty Soup|465
Sweet Herring|723
Sweet Popcorn|390
Sweet Slush|510
Sweet Tofu|183
Sweet Udon|1427
Sweet and Sour Stir-Fry|2350
Sweetheart Salad|202
Taiyaki|374
Takoyaki Stick|2164
Tamagoyaki|689
Tandoori Chicken|1199
Taro Fritters|221
Taro Turtle Bread|221
Tasty Salad|650
Tasty Veggies|246
Tea Sandwiches|1378
Tekka Maki|984
Teriyaki Salmon|1726
Thousand Needles|5000
Tigger Tails|253
Toasted Picnic Sandwich|1208
Tofu|142
Tomato Basil Soup|255
Tomato Soup|83
Tourtière|814
Treasure Map Pizza|522
Tropical Pop|1989
Tuna Burger|1922
Tuna Sashimi|610
Turkey Leg|1123
Turnip Tartiflette|1459
Tzatziki|1094
Unbirthday Cake|2746
Unicorn Fish Tartare|290
Vanilla Ice Cream|1475
Vanilla Macarons|1787
Vanilla Yogurt|789
Vegetable Soup|120
Vegetarian Dumplings|225
Vegetarian Pizza|754
Vegetarian Stew|617
Vegetarian Taco|925
Vegetarian Turnip Tartiflette|816
Veggie Casserole|821
Veggie Pasta|158
Veggie Pie|634
Veggie Skewers|767
Vintage Peach Trifle|544
Waffles|1455
Walleye en Papillote|3689
Warm Milk & Honey|1316
Wedding Cake|1680
Wheat Porridge|668
Wheat Porridge with Fruit|1155
Whimsical Pie|1497
Wonderland Cookies|970
Wonton Soup|2415
Yakisoba|789
Yule Log|2147
Zucchini Puffs|1216
`;
