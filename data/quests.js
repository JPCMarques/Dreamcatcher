// Quests grouped as "area|group: quest; quest". Order inside story groups is play order.
window.DC = window.DC || {};
DC.quests = {
story: `
dv|Dreamlight Valley: Welcome to Dreamlight Valley; The Royal Tools; The Dream Castle; Making Cents of Things; Fishing Expedition; Scrooge McDuck's Grand Re-opening; Mickey's Memories; Foodception; Friendship Is Everything; Rebuild the Valley: Peaceful Meadow; With Great Power...; Rebuild the Valley: Dazzle Beach; Lost in the Dark Grove; Rebuild the Valley: Forest of Valor; The Curse; Rebuild the Valley: Glade of Trust; Nature & Nurture; Rebuild the Valley: Sunlit Plateau; Working Miracles; The Great Blizzard; Rebuild the Valley: Frosted Heights; Miracles Take Time; Forgotten Memories: Friendship; Forgotten Memories: Trust; Forgotten Memories: Nurturing; What's Left Behind; Islands in the Sky; The Forgotten Relics; Forgotten Relics: The Storybook; Forgotten Relics: The Drawing; Forgotten Relics: The Blanket; Forgotten Relics: Beach Toys; The Dark Castle; The Remembered; Odds & Ends...; Between a Skull Rock and a Hard Place; Rebuild the Valley: Forgotten Lands; Slow and Steady; The Memento; Shadows on the Wall; A Ship of Gold; The Music's on the Walls; The Moose Hunt; Developed Decorating; On the Path of Stars
ei|Eternity Isle: The Port of Many Worlds; The Secrets of Eternity Isle; The Flying Metal Nuisance; The Sands in the Hourglass; A Game of Coins; New Ventures (and Adventures); Give Me a Sign; Ancient's Landing Fine Dining; The Wanderer of the Dunes; The Wild Tangle's Swarm; Diamond in the Rough; The Ancient Door; The Sundial; The Tower; Your Eternal Reward; The Sunken Ruins; Does Not Compute; Hero Pose; All the Right Notes; A Bit of Help from Your Friends; The Spark of Imagination; The Monochrome Mystery; Mysterious Mickey; Use Your Imagination: Rapunzel; Use Your Imagination: Gaston; Use Your Imagination: Mickey; Use Your Imagination: EVE; The Palace of Time; Jafar's Laboratory; The Now and Then
sv|Storybook Vale: Welcome to the Storybook Vale; A New Chapter; A Land of Myths and Legends; Guts & Glory; A Moth to a Flame; The Promethean Flame; The Marble Colossus; Losing Your Marbles; Mount Olympus; The Wolf of the Wilds; A Sheep in Wolf's Clothing; Not by the Hair on My Chinny Chin Chin; Curiouser and Curiouser...; Teapot Falls; The Fallen Fortress; The Knights of the Round Table; The Mistress of All Evil; A Long-Awaited Invitation; A Storm of Stories; The Unwritten Realms: Maleficent's Gift; The Unwritten Realms: The Spinning Wheel; The Unwritten Realms: Maleficent's Demise; The Missing Princess; A Hero of Ink and Paper; The Ink-Stained World; The Trial of Virtue; The Trial of Truth; The Trial of Song; The Tales That Bind
wm|Wishblossom Mountains: A Wishful Invitation; Tales of a Broken Heart; Ghost Town; Wheel Big Trouble; Equine Delicacies; Water Tower of Terror; Crystal Cavern: Wishing Alps; Reindeer Are Better Than People; The Decay of Fashion; The De Vil Crash; The Skunk Rebellion; Crystal Caverns: Glamour Gulch; Bounce Up, Never Down; The BallOOn Family; Fun! Fun! Fun!; Test Your Strength; Catch the Lucky Lily Pad; Solve the Puzzle; Crystal Cavern: Pixie Acres; The Decay
hw|Honeyglow Woods: Prologue: Childhood Treasures; Chapter 1: All You Need Is Honey; Chapter 2: About Thought, Fog, and Light; Chapter 3: A Very Satisfied Bear; Interlude: The Misplaced Honey; Chapter 4: A Tail Tale; Chapter 5: The Big Red Monster; Chapter 6: A Place for Eeyore; Interlude 2: The Gloomy Hollow; Chapter 7: A Voice Behind the Door; Chapter 8: The Little Big Forest; Chapter 9: How to Meet a Best Friend (Again); Interlude 3: The Shadowy Surprise; Chapter 10: Most Grand Adventure; Chapter 11: The Anti-monster Camp; Chapter 12: Old Plans, New Wind; Interlude 4: Curiosity Satisfied; Epilogue: See You Next Summer; Sketch: Woodland Trade
ks|Keepsake Sea: Just Keep Swimming; A Kingdom Across the Sea; Sunken Echo: The Binoculars; The Four Guardians; Undersea Reunion; Sunken Echo: The Rain Boots; Captain of the Dead; Sunken Echo: First Aid Kit; The Enchanted Ship; Sunken Echo: The Helmet; A Slippery Situation; A Piece of Cake; Sunken Echo: The Art Supplies; Donut of Destiny; Sunken Echo: The Fancy Hat; I CaaAAAannn SpeeeaAAAAAAKKkk WWWHHAAAAALEeee!!!; Sunken Echo: The Cookie Cutters; No Pirates Allowed; The Pinky Promise; Sunken Echo: The Pool Floatie; The Forgotten Throne Room; Sunken Echo: The Seashell; Forging Friendships; You Have to Believe; Sunken Echo: The Most Valuable Treasure`,
realm: `
dv|Moana Realm: After the Storm; The Great Maui; How Far You'll Go; A Feast Worthy Of A Demigod
dv|Ratatouille Realm: An Important Night at the Restaurant
dv|WALL-E Realm: The Shy Little Robot
dv|Frozen Realm: The Spirits of Nature; Chasing The Wind; Welcoming Anna; Welcoming Elsa
dv|Toy Story Realm: A Secret Mission in Uncharted Space; You're My Favorite Deputy
dv|The Lion King Realm: Eyes in the Dark; Stars to Guide Us; Finding Old Friends; Relax!; Where's Pumbaa?
dv|Beauty and the Beast Realm: Into the West Wing!; A Prince in Disguise; The Haunting of Beast's Castle; A Growing Mystery; Belle, Book, and Candle; A Guide to Better Castle-Keeping
dv|Monsters, Inc. Realm: Escape Claws; Eye on the Prize
dv|Mulan Realm: A New Recruit; The Dragon Army; A Defender's Training; Orienteering; Fishing for Precision; Brick Breaking; Training Treasures; Clearing the Road; Protecting the Camp
dv|Aladdin Realm: The Ancient Revealed; Brave the Storm; Monkey Business; Breaking Through; Wish Magic; Carpet Diem
dv|Alice in Wonderland Realm: Wonders of Wonderland; The Queen's Maze; Teeny, Tiny Problems; Leaving Wonderland
dv|Inside Out Realm: Emotional Rescue; Out of the Blue; Dream On!; Get Up and Glow!
dv|Lady and the Tramp Realm: Canine Courtship; The Jailbreak; Meatballs; Critters and Compassion
dv|Hercules Realm: Moonlighting as a Hero; Speedrun Crash Course; Thunderstruck; A Real Godly Mess`,
friendship: `
dv|Merlin: A New Enchantment; A Lesson in Frustration; Crystal Mystery; A Dark Experiment; The Final Trial; The Golden Doorknob; Secrets & Schemes; Something Comes A'Knocking; Village Project: Timeless Treasures; Village Project: Timeless Trash; Village Project: Timeless Tools; A Creepy Crawly Mystery; The Infestation Finale; A Tangled Web; The Magic of Friendship!
dv|WALL-E: It's Good to Be Home!; Village Project: The Garden; The Compressed Garbage Incident; The Broken Memory; A Friendly Exchange; The Astronomy Club
dv|Stitch: Goodness Level Check; Very Sleepy Stitch; Stitch's Hobby; Making Music; Stitching Memories
dv|Vanellope: Faith, Trust, and Pixel Dust; Extreme Biome Makeover; Press Start; Boss Up; Questination Unknown; A Holiday Treat for Vanellope; Valley Visits!; Vanellope: The Next Level
dv|Maui: Burying the Eel; A Tale of Stone and Fire; Demigod of the Wind and Sun; The Heart of Dreamlight Valley; Training Games: The Shapeshifter
dv|Moana: Fixing the Boat; Peacemakers; The Remembering; The Search for Pua; The Ceremony; Whispers in the Wind
dv|Remy: A Restaurant Makeover; Remy's Recipe Book; The Price of Fame; The Unknown Flavor; A Three-Course Thank-You; Bon Appétit!; A Taste for Literature; Chaos in the Kitchen
dv|Nala: Staking Your Territory; Fishy Business; The Heart of a Lioness; Here and There and Back Again; Training Games: The Lioness
dv|Scar: Friends Aren't Food; Breaking Bones; The Circle of Life; The Making of a Monarch; A Holiday Treat for Scar; Scar's Campaign: A Suspicious Stew
dv|Simba: Hakuna Matata; The Great Gathering; Seed of Memories; The Dreamlight Grove
dv|Ariel: The Lonely Island; The Missing Prince; Thingamabobs, Gadgets, and Gizmos; The Ancient Doorway
dv|Prince Eric: Poor Unfortunate Prince; Part of His World; Back on the Waves; The Mystical Crystal
dv|Ursula: Lair Sweet Lair; Magic Moments; The Ritual; A Deal with Ursula; Villager of the Month: Ursula
dv|Anna: An Icy Invitation; Lost Loves and Missing Memories; The Enchanted Ring; Do You Wanna Build a Snowman?
dv|Elsa: Breaking the Ice; What Home Feels Like; The Singing Ice; The Ice Cavern Mystery
dv|Kristoff: Leaving The Woods Behind; Frozen Memories; Village Project: A Mountain Man's Stall; A Broken Sled; Kristoff: A Romantic in the Making
dv|Olaf: A Place for Joy; A Story to Tell; The Role of a Lifetime; Olaf Presents..."Dreamlight Valley"; A Sticky Situation; A Holiday Treat for Olaf; A Hoot and a Half; Olaf's Grand Exhibition; Grand Exhibition: Aquarium; Grand Exhibition: Diorama; Grand Exhibition: Habitat
dv|Mother Gothel: My Kingdom for a Scroll; Shine a Light; The Sunstone Fragments; Village Project: Restoring the Sunstone
dv|Donald Duck: A House Fit for a Duck; A Fishy Dispute; The Forgotten Project; The Dreamlight Fountain; The Mystery of the Stolen Socks; The Sock-Stealing Space Alien Strikes Again!; Built to Destroy!; Villager of the Month: Donald
dv|Goofy: A Warm Welcome; Photographic Memory; The Mysterious Wreck; Dinner with a Friend; Photo Fervor; Scrapbook Blitz; The Ones That Got Away
dv|Mickey Mouse: Hangin' with Mickey; Missing Minnie; Shadows and Bows; Memory Magnification; The Secret Door; Flower Power; You Have Mail!
dv|Minnie Mouse: The Language of Flowers; On the Trail of Minnie's Memory; Remembering Old Times; The Club Renewal; Very Magical Minnie
dv|Scrooge McDuck: Dreamlight Valley Economy 101; The Haunting of Dreamlight Valley; Customers Know Best; A Forgotten Combination; What's Bad for the Business; The Treasure Hunt; The Treasure Hunt Part 2; A Garden in the Desert; Village Project: Gear Loose and Fancy Free; Mannequin Madness; Dreamlight Parks Fest: Dig It
dv|Buzz Lightyear: A Space Ranger Recruit; A Space Ranger Reputation; The Fragmented Past; The Definition of a Hero; Collect 'Em All: Little Green Men!; Collect 'Em All: Strangers from the Outside!; Collect 'Em All: Attic Mode; We Are Eternally Grateful!; Training Games: The Space Ranger
dv|Woody: Failing Better; A Bit of a Fixer Upper; Wanted: Aliens; The Illumination
dv|The Fairy Godmother: Fire Alarm; A Lost Book; Bibbidi-Bobbidi-Oops; A Magical Moment; The Pumpkin and the Princess
dv|Mirabel: Healing House; A Taste of Home; Meddling Mirabel; A Festival of Friendship; A Letter for Antonio; Dreamlight Parks Fest: Critter Snaps
dv|Belle: Book Hunt; Breaking the Code; The Best Mystery Solver in Dreamlight Valley; The Chronicles of the Ancients
dv|The Beast: The Beast with No Bite; Be Our Friend; The Crown or the Claw; A Gift in Crimson; Belle's Enchanted Day
dv|The Forgotten: The Magic in Everything; Acts of Care; Poetic License; A Forgotten Name; Continue?
dv|Jack Skellington: The Pumpkin King Returns; The Scientific Method; The Holiday Poll; Dreamlight Day; The Woven Bridge
ei|EVE: Directive: Danger!; A New Directive; Lasers & Crafts; Directive: Plant; When Things Go Boom; EVE's Challenge
ei|Gaston: Center of Attention; Gaston the... Hero?; No One Heroes Like Gaston; Dreamlight Valley's Next Top LeFou; Gaston's Challenge
ei|Rapunzel: The Housewarming; I've Got a Dreamlight; Glowing Up; Home is Where the Art Is; Rapunzel's Challenge
dv|Mike Wazowski: Germs Abound; Monstrously Good Taste; A Comedic Proposition; Have Your People Talk to My People; Villager of the Month: Mike
dv|Sulley: Monster Movie Night; Villager of the Month; The Power of Knowledge; The Scavenger Hunt
dv|Daisy: Trouble in Paradise; Dots & Daisies; Ask Daisy; The Glittered Gala; Wishblossom Fair: Horse Beauty Contest
ei|Oswald: Oswald's Many Dimensions; An Alarming Development; A Cockamamie Contest; Erratic Transportation; The Lesser Evil
dv|Mulan: A Daily Regime; The Shadow Play; The Art of Fun; Training Games; Wishblossom Fair: Riding Demonstration
dv|Mushu: A Reminder in Stone; The M.U.S.H.U. Program; The Guardian Party; The Red Pouch Hunt; Cooking Sesame Balls; Mushu's Piñata Extravaganza; The Tiny Villagers Society
dv|Tiana: Back from the Bayou; Little Louis's Big Break; Dreamlight Gastronomy; Villagers on Parade; Wishblossom Fair: Cooking Competition
ei|Jafar: The Optics of a Second Chance; The Alchemical Revolution; The Serpent's Gift; The Trial of Eternity; Making Amends
dv|Pumbaa: Something's Off; Fine Arts for Warthogs; Down to Earth; The Infestation Part 2
dv|Timon: Old Enemies; Curious About Critters; The Timon Talk; The Infestation Part 1; The Infestation Part 3; Drawings?
sv|Merida: Clan DunBroch's Rules of the Hunt; Archery and Archrivals; Change Your Fate; A Very Scottish Celebration
sv|Hades: Mythic Restoration; Yes, Your Lugubriousness; Your Own Personal Hades; Fine, I'll Do It Myself
sv|Flynn: The Company of the Wolf; Memory Lane; An Old-Fashioned Heist; The Adventures of Flynn Rider; A Romantic Reunion
dv|Sally: Uncanny Romance; Decay to Grow; Patchwork Party; Preposterous Premonitions
dv|Aladdin: Good As Gold; Bring Your Own Carpet; All That Glitters; Advanced Marketing
dv|Jasmine: The Enchanted Flower; A Sandy Competition; Hot and Cold; Wild, Wild Wishes; Jasmine's Campaign: Forest Beautification
dv|Alice: Books with No Pictures; Mimsy Were the Borogoves; The Fractured Glass; A Very Merry Unbirthday; Cat Tree Catastrophe
dv|Cheshire Cat: Furniture Fluster; It's All Nonsense!; The Uncrafting Station; On a Wild Cheshire Chase
dv|Peter Pan: Shadow Tag; A Real Hideout; The New Lost Boys; The Valley Pirates
sv|Maleficent: The Corvid Companion; Rekindling the Fire; Collateral Damage; The Two Flames United
sv|Aurora: The Family Recipe; Redeeming Literature; The Princess Tour; Dreams and Dark Designs
dv|Joy: Capture the Sun; Mood Swings; Imagination Land; Dream a Little Dream
dv|Sadness: Storm's A-Brewin'!; The Fortress of Saditude; The Big Worry; Create a Bear
dv|Cogsworth: Running Like Clockwork; On Her Majesty's Festive Service; The Circle of Friendship; Vote for Cogsworth!; Cogsworth's Campaign: No Substitute for Hard Work
dv|Lumiere: At Your Service; Here, There, and Everywhere; Spirit Hunters; Long Lost Loves
wm|Snow White: Handle with Care; Making Peace; The Copycat; The Wishblossom Fair; Hold Your Horses: The Wishing Alps; Hold Your Horses: Glamour Gulch; Hold Your Horses: Pixie Acres
wm|Cruella: Automotive Appeal; You're Really Wearing THAT?; Stripes Are In This Season; Headdress to Impress
wm|Tigger: A Honey of a Problem; Terribly Twitchy Tigger; Woozle Bamboozle; A Tiggerific Day
wm|Tinker Bell: Home Is Where the Heart Is; Uneasy Neighbors; Tink's Trinkets; Time to Fly
dv|Cinderella: Cinderella's Custom Creation; Critter Chaos; A Dream Come True; The Friendship Ball
dv|Lady: Canine Cuisine; A Little Off the Top; Getting On Like Cats and Dogs; Portrait of a Lady; The Spaghetti Incident; Life's a (Meat)Ball; A Curious Dish
dv|Tramp: Not Your Average Squeaky Toy; Cleanliness Is Next to Dogliness; And How Did That Make You Feel?; Canine Archaeology
dv|Pocahontas: The Three Sisters Garden; Working Together; A Little Algae Problem; A Raccoon's Return
dv|Hercules: The Grecian Urn; Aquatic Musings; Medicinal Mortality; Battle of the Coaches
dv|Phil: Satyrical Theater; An Unlikely Hero; Sweet Sweet Retirement; Coach's Commission
hw|Eeyore: A Gloomy Goofy Adventure; Tails and Tribulations; The Shy Villagers Society; Eeyore's Lost and Found
hw|Piglet: The Most Unexpected Friend; After the Rain; Collecting Little Wins; Piglet the Caretaker
hw|Winnie the Pooh: Grown-up Things; The Backwards Day; Pooh's Grown-Up Job; The Honey Disaster; The New Expedition
dv|Ralph: Bad-Anon: Valley Chapter; Mini-game Mayhem; Green Monster, Inc.; Ralph Breaks the Valley
dv|Oogie Boogie: A Halloween Invasion; The Oogie Boogie Contract; The Ghost in the Portrait; Rescue Mission; Let the Games Begin; Oogie Boogie's Big Game
ks|Milo: Field Research; The Ungrateful Dead; Mssng Lttrs; The Curious Curator
ks|Captain Jack Sparrow: Bring Me That Horizon; Shellfish Behavior; Not All Treasure Is Gold; Them Crooked Pirates
ks|Megara: The Statue's Secret; Oceans of Truth; The Unbreakable Parchment; Worst! Pirates! Ever!
ks|Captain Hook: Smeecoming Smee; The Calamitous Crew; The Treasure Trap; Hook's Souvenirs
ks|Wendy: Journal to Adventure; Picture Perfect; A Villainous Twist; Back to Page One
dv|Lilo: Operation: Good Neighbor; A Fishy Forecast; Everybody Dance!; 'Ohana Means EVERYONE`
};
