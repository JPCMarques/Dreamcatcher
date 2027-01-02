// Scramblecoin opponents and figurine moves, from the wiki's Scramblecoin page.
window.DC = window.DC || {};
DC.scGame = {
// name|level|their five figurines
opponents: `
Aladdin|3|Kristoff, Olaf, Oswald, Ralph, Ursula
Alice|1|Cogsworth, Kristoff, Mickey Mouse, Oswald, Pumbaa
Anna|3|Flynn, Gaston, Nala, Rapunzel, Simba
Ariel|2|Anna, EVE, Minnie Mouse, Rafiki, Simba
Aurora|1|Merlin, Scrooge McDuck, Sulley, Ursula, WALL-E
Belle|3|Cogsworth, Fairy Godmother, Lumiere, Mickey Mouse, Remy
Buzz Lightyear|2|Flynn, Lumiere, Merlin, Minnie Mouse, Stitch
Captain Hook|1|Elsa, Forky, Lumiere, Mickey Mouse, Oswald
Captain Jack Sparrow|1|Jafar, Jafar, Jafar, Jafar, Jafar
Cheshire Cat|1|Flynn, Jafar, Mike Wazowski, Rapunzel, Scrooge McDuck
Cinderella|1|Elsa, Goofy, Mickey Mouse, Olaf, Oswald
Cogsworth|2|Daisy, Rafiki, Remy, Scrooge McDuck, Ursula
Cruella|1|EVE, Goofy, Merlin, Rafiki, Ursula
Daisy|3|Elsa, Mike Wazowski, Minnie Mouse, Nala, Oswald
Donald Duck|2|Donald Duck, EVE, Fairy Godmother, Moana, Nala
Eeyore|2|Merlin, Mike Wazowski, Remy, Scrooge McDuck, Sulley
Elsa|2|Gaston, Merlin, Mickey Mouse, Scrooge McDuck, WALL-E
EVE|2|Flynn, Lumiere, Rafiki, Remy, WALL-E
Fairy Godmother|2|Cinderella, Donald Duck, Forky, Scrooge McDuck, Stitch
Flynn|1|Daisy, Fairy Godmother, Moana, Rapunzel, Simba
Gaston|2|Gaston, Gaston, Gaston, Gaston, Gaston
Goofy|1|Goofy, Goofy, Goofy, Goofy, Goofy
Hades|2|Cogsworth, EVE, Jafar, Olaf, Rapunzel
Hercules|2|Forky, Goofy, Mickey Mouse, Pumbaa, Sulley
Jack Skellington|3|Anna, Cinderella, EVE, Minnie Mouse, Scrooge McDuck
Jafar|3|EVE, Forky, Gaston, Merlin, Rapunzel
Jasmine|3|Anna, Daisy, Moana, Ralph, Scrooge McDuck
Joy|2|Daisy, Elsa, Jafar, Mickey Mouse, Mike Wazowski
Kristoff|1|EVE, Fairy Godmother, Forky, Stitch, Ursula
Lady|1|Lumiere, Minnie Mouse, Olaf, Rapunzel, Simba
Lilo|2|Mickey Mouse, Moana, Nala, Olaf, Stitch
Lumiere|2|Kristoff, Olaf, Mike Wazowski, Pumbaa, Simba
Maleficent|1|Cinderella, Daisy, Jafar, Nala, Remy
Maui|2|Anna, Donald Duck, EVE, Fairy Godmother, Goofy
Megara|2|EVE, Forky, Mickey Mouse, Rapunzel, Scrooge McDuck
Merida|2|Donald Duck, Flynn, Forky, Jafar, Sulley
Merlin|3|Flynn, Lumiere, Merlin, Simba, Stitch
Mickey Mouse|1|Donald Duck, Goofy, Scrooge McDuck, Mickey Mouse, Minnie Mouse
Mike Wazowski|2|Anna, Flynn, Forky, Ralph, Remy
Milo|3|Cogsworth, Gaston, Merlin, Mickey Mouse, WALL-E
Minnie Mouse|2|Cogsworth, Flynn, Lumiere, Nala, Simba
Mirabel|3|Fairy Godmother, Nala, Ralph, Rapunzel, Remy
Moana|1|Merlin, Nala, Olaf, Ursula, WALL-E
Mother Gothel|3|Forky, Kristoff, Minnie Mouse, Remy, Ursula
Mulan|1|Elsa, Kristoff, Mike Wazowski, Pumbaa, Sulley
Mushu|1|Daisy, Moana, Oswald, Simba, Ursula
Nala|1|Fairy Godmother, Olaf, Remy, Stitch, Ursula
Olaf|2|Cinderella, Gaston, Goofy, Rafiki, Remy
Oogie Boogie|3|Daisy, Jafar, Mike Wazowski, Scrooge McDuck, Stitch
Oswald|2|Daisy, Forky, Olaf, Rapunzel, Sulley
Phil|3|Forky, Merlin, Mike Wazowski, Simba, Sulley
Peter Pan|1|Donald Duck, Elsa, Moana, Oswald, Ursula
Piglet|2|Daisy, Flynn, Minnie Mouse, Nala, Olaf
Pocahontas|2|Daisy, Mickey Mouse, Minnie Mouse, Rafiki, Ursula
Prince Eric|2|Anna, Elsa, Merlin, Minnie Mouse, Rapunzel
Pumbaa|1|Cinderella, Elsa, Mike Wazowski, Moana, Simba
Rapunzel|2|Anna, Fairy Godmother, Flynn, Lumiere, Olaf
Remy|1|Donald Duck, Flynn, Gaston, Nala, Stitch
Sadness|3|Fairy Godmother, Jafar, Minnie Mouse, Simba, Sulley
Sally|3|Anna, Cinderella, EVE, Minnie Mouse, Scrooge McDuck
Scar|3|Anna, Donald Duck, Fairy Godmother, Lumiere, Minnie Mouse
Scrooge McDuck|1|Flynn, Goofy, Merlin, Minnie Mouse, Scrooge McDuck
Simba|2|Anna, Goofy, Lumiere, Olaf, WALL-E
Snow White|1|Merlin, Mike Wazowski, Olaf, Oswald, Rafiki
Stitch|2|Cinderella, Mickey Mouse, Rafiki, Stitch, Ursula
Sulley|1|Cinderella, Cogsworth, Fairy Godmother, Gaston, Lumiere
The Beast|2|Cogsworth, Donald Duck, Lumiere, Olaf, Pumbaa
The Forgotten|1|Donald Duck, Flynn, Kristoff, Mickey Mouse, Rapunzel
Tiana|2|Kristoff, Moana, Oswald, Ralph, Simba
Tigger|1|EVE, Gaston, Pumbaa, Ralph, Sulley
Timon|1|Elsa, Gaston, Pumbaa, Stitch, Sulley
Tinker Bell|3|Forky, Lumiere, Simba, Oswald, WALL-E
Tramp|1|Lumiere, Minnie Mouse, Olaf, Rapunzel, Simba
Ursula|2|Anna, Cinderella, Donald Duck, Goofy, Mickey Mouse
Vanellope|3|Forky, Lumiere, Merlin, Rapunzel, WALL-E
WALL-E|1|EVE, Forky, Lumiere, Remy, Stitch
Wendy|1|Cogsworth, Flynn, Moana, Rapunzel, Sulley
Winnie the Pooh|1|Flynn, Goofy, Pumbaa, Ralph, Ursula
Woody|2|Lumiere, Mickey Mouse, Rafiki, Remy, WALL-E
`,
// name|first turn it can be played|where it enters|movement|ability
figurines: `
Anna|1|Borders|3 moves of 1, straight|
Cinderella|1|Corners|2 then 1, any direction|Leaves the board at the start of turn 5.
Cogsworth|1|Borders|1 any direction, then up to 2 straight|
Daisy|2|Anywhere|Up to 3, any direction|Jumps. Can land on a figurine to send it back to where she started, and steals 1 coin.
Donald Duck|1|Corners|Up to 3, any direction|
Elsa|2|Borders|4 straight|Leaves ice that makes others slide.
EVE|2|Corners|Up to 8, any direction|Jumps.
Fairy Godmother|1|Anywhere|Up to 2, any direction|Passes through obstacles. Gives adjacent allies +1 move.
Flynn|1|Anywhere|1, any direction|Leaves a silver coin on the tile he left.
Forky|1|Anywhere|Up to 2, any direction|Removes himself at the end of the turn.
Gaston|1|Borders|Charge, any direction|Runs until an obstacle or the edge.
Goofy|1|Corners|Up to 3, any direction|Jumps.
Jafar|1|Borders|Starts at 1 diagonal and grows|Moves further each turn he stays on the board.
Kristoff|1|Borders|3 moves of 1, diagonal|
Lumiere|1|Borders|1 any direction, then up to 2 diagonal|
Merlin|4|Anywhere|Up to 2, any direction|Passes through obstacles. Turns a silver coin in range to gold.
Mickey Mouse|1|Borders|Up to 3, straight|
Mike Wazowski|3|Corners|Up to 2, any direction|Gives a nearby ally a coin bonus.
Minnie Mouse|1|Borders|Up to 3, diagonal|
Moana|1|Anywhere|1, any direction|Gains +1 move each turn on the board.
Nala|1|Borders|2 moves of 2, diagonal|Jumps.
Olaf|1|Anywhere|2 moves of 1, any direction|
Oswald|1|Borders|4 moves of 1, straight and diagonal in turn|His turn ends after a move that collects nothing.
Pumbaa|1|Borders|Charge, straight|Breaks adjacent fences after moving.
Rafiki|1|Corners|Up to 4, any direction|Jumps. Pushes adjacent figurines 1 tile.
Ralph|1|Borders|3 straight|Breaks adjacent fences and rocks.
Rapunzel|3|Anywhere|1, any direction|Grabs up to 3 coins from adjacent tiles.
Remy|2|Borders|2 moves of up to 2, diagonal|
Scar|3|Corners|Up to 4, any direction|Jumps. Removes a figurine by landing on it.
Scrooge McDuck|1|Corners|Up to 2, any direction|Gets 1 extra coin at the end of each turn.
Simba|1|Borders|2 moves of 2, straight|Jumps.
Stitch|1|Borders|3 straight|Passes through walls and breaks them.
Sulley|1|Borders|Up to 2, any direction|Pushes nearby opposing figurines 2 tiles.
Ursula|1|Anywhere|Up to 2, any direction|Passes through obstacles. Takes 1 move from adjacent opponents.
WALL-E|1|Borders|Charge, straight|Pushes adjacent figurines 1 tile.
`,
// Our own advice. Each setup takes the first five you own from its list, then fills up from "rank".
setups: [
  ["All-rounder", "For most boards. Start with Scrooge McDuck, and keep a jumper back for the gold coins.", "Scrooge McDuck; EVE; Rapunzel; Nala; Simba"],
  ["Gold rush", "Plays for turns 4 and 5, when gold coins are worth 3 points.", "Scrooge McDuck; EVE; Rapunzel; Scar; Merlin"],
  ["Crowded board", "For lots of rocks, fences and lakes: jumpers and figurines that get through.", "Scrooge McDuck; EVE; Nala; Ralph; Stitch; Simba; Merlin; Ursula"],
  ["Open board", "For few obstacles: long moves and charges.", "Scrooge McDuck; Gaston; WALL-E; EVE; Pumbaa; Elsa; Rafiki"]
],
rank: "Scrooge McDuck; EVE; Rapunzel; Nala; Simba; Scar; Rafiki; Merlin; Goofy; Remy; Daisy; Stitch; Ralph; Gaston; WALL-E; Ursula; Lumiere; Cogsworth; Mickey Mouse; Minnie Mouse; Donald Duck; Anna; Moana; Pumbaa; Elsa; Fairy Godmother; Jafar; Sulley; Flynn; Oswald; Kristoff; Olaf; Mike Wazowski; Cinderella; Forky"
};
