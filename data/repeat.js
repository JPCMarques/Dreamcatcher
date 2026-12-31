// Repeatable tasks. reset: "midnight" and "five" use local time; "stalls" is 08:00 UTC daily;
// "monday" is Monday 05:00 local; "wednesday" is Wednesday 13:00 UTC.
window.DC = window.DC || {};
DC.resets = {
 midnight:"Resets at midnight, your time", five:"Resets at 5 AM, your time", stalls:"Resets at 8 AM UTC",
 monday:"Resets Monday at 5 AM, your time", wednesday:"Resets Wednesday at 1 PM UTC"
};
DC.daily = [
 ["five","dv","Talk to every villager","500 friendship for each daily discussion"],
 ["five","dv","Give favorite gifts","Three favorites per villager, 1,500 bonus friendship each"],
 ["five","dv","Clear Night Thorns","Ten appear each day. They drop Dream Shards and memory pieces"],
 ["five","ei","Clear Splinters of Fate","Ten appear each day on Eternity Isle"],
 ["five","dv","Collect WALL-E's Garden crops","Up to 30 crops a day when fully upgraded"],
 ["five","dv","Collect fish from Moana's Boat","Holds up to 20, so more than one visit pays off"],
 ["five","dv","Collect flowers from Beast's Greenhouse","Flowers appear through the day"],
 ["five","dv","Serve meals at Chez Remy or Tiana's Palace","Villagers visit at two set times"],
 ["five","dv","Finish daily quests","Check the quest menu"],
 ["five","dv","Buy Prince Eric's blueprint","One a day, or two after his table upgrade"],
 ["five","ei","Play Scramblecoin with each villager","Earns ranking points and figurines"],
 ["five","ei","Search realms with the hourglass","One to three finds a day"],
 ["five","ks","Salvage treasure","Counts toward the salvage-day cosmetics"],
 ["midnight","dv","Open the blue chest","50 Moonstones"],
 ["midnight","dv","Open the green chest","Star Coins, a furniture pouch or a clothing bag"],
 ["stalls","dv","Check Scrooge's Store","A red circle on the price tag means you don't own it yet"],
 ["stalls","dv","Order missing items from Scrooge's catalog","Up to 25 items a day"],
 ["stalls","dv","Check Goofy's Stalls","Seed and crop stock changes daily"],
 ["stalls","dv","Check Kristoff's Stall","Crafting materials"]
];
DC.weekly = [
 ["wednesday","dv","Submit a DreamSnap","A new challenge starts each week"],
 ["wednesday","dv","Vote on DreamSnaps","Votes earn Moonstones, up to a cap per challenge"],
 ["wednesday","dv","Collect last week's DreamSnaps reward","Depends on your final ranking"],
 ["wednesday","dv","Check the Premium Shop","Weekly rotation, bought with Moonstones"],
 ["monday","dv","Finish weekly quests","Check the quest menu"]
];
// One feeding per species per day.
DC.species = [
 ["Squirrels","dv","Plaza","Peanut"],["Rabbits","dv","Peaceful Meadow","Carrot"],["Sea Turtles","dv","Dazzle Beach","Seaweed"],
 ["Raccoons","dv","Forest of Valor","Blueberry"],["Crocodiles","dv","Glade of Trust","Lobster"],["Sunbirds","dv","Sunlit Plateau","Flowers, varying by color"],
 ["Foxes","dv","Frosted Heights","White Sturgeon"],["Ravens","dv","Forgotten Lands","Five-star meals"],
 ["Monkeys","ei","Ancient's Landing","Five-star desserts"],["Cobras","ei","Glittering Dunes","Egg"],["Capybaras","ei","Wild Tangle","Cabbage"],
 ["Owls","sv","The Bind","Barley"],["Pegasi","sv","Mythopia","Four- and five-star vegetable meals"],["Baby Dragons","sv","Everafter","Pure Ice or Magma, including shiny"],
 ["Geese","wm","Wishing Alps","Red Currants"],["Skunks","wm","Glamour Gulch","Button Mushroom or Pincushion Peach"],["Bees","wm","Pixie Acres","Honey Coral"],
 ["Hedgehogs","hw","Honeyglow Woods","Pufflebud Pods or Golden Honey"],
 ["Toucans","ks","Shipwreck Shores","Lychee"],["Meringuins","ks","Candy Cove","Candy Pebbles"],["Axolotls","ks","Kingdom of Oublié","Pink Coral"]
];
// Critters whose favorite differs from the rest of their species.
DC.critterFoods = {
 "Red Sunbird": "Blue or red flowers", "Golden Sunbird": "Orange or yellow flowers", "Emerald Sunbird": "Green or yellow flowers",
 "Turquoise Sunbird": "Green or pink flowers", "Orchid Sunbird": "Pink or purple flowers"
};
