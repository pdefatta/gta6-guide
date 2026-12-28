// Chapters: name, the mission that closes it, and what to finish first.
// before: [id, title, detail]. An id shared with a stranger or a find is the same checkbox everywhere.
const CHAPTERS=[
{n:1,name:'Just Like Paradise',stop:"Don't start Tourist Trap yet",why:'It ends the chapter. Your house, cars and pocket cash go with it.',before:[
  ['b1-save','Put $5,000 in Family Savings','The only money you keep. Uses BuckMe.'],
  ['neighbor',"Do both of Shirley's errands",'Her rum first, then the scooter.'],
  ['b1-house',"Fix up Jason's house",'Repairs and errands, before Coming Home.'],
  ['b1-donnie','Sell your loot to Donnie','He stops buying once you start Swamped.'],
  ['g-donnie',"Search Donnie's trunk",'In Don Gone, before the car is wrecked.'],
  ['b1-balcony',"Meditate on Jason's balcony",'Quick, and some guides tie it to a trophy.'],
  ['b1-andy','Reach the getaway car unseen','In Home Sweet Home, right after Tourist Trap. It earns a jacket.']]},
{n:2,name:'Paradise Lost',stop:"Don't start Checking Out yet",why:'It ends the chapter, and the motel goes with it. You need $15,000 to start it.',before:[
  ['b2-cash','Have $15,000 ready',"Checking Out won't start without it."],
  ['b2-motel','Look around the motel','Two cards and two magazines go with it.'],
  ['b2-wyman','Talk to the man in the parking lot','He tunes cars and knows a club.'],
  ['b2-pool','Win the pool game at Delights','The club closes after this chapter.']]},
{n:3,name:'Vice City',stop:"Don't start The Cartel Heist yet",why:'It ends the chapter. The apartment and anything on a timer go with it.',before:[
  ['b3-race','Run the race with an hourglass','Start it the moment it appears. The timer is real.'],
  ['c-growler','Solve the laptop in the apartment','It opens a garage with a free car. Take the car out too.'],
  ['b3-deal','Sort out Dubious Provenance','If you turned the man down, call him back.'],
  ['g-gil','Open the practice safe','In Safe Word. It holds a one-of-a-kind pistol.'],
  ['g-monty','Check the photo room floor','In The Missing Link, after the first fight.'],
  ['b3-bag','Take the red bag','In Bricked Up, first room. It holds $3,500.']]},
{n:4,name:'Vice City, Baby',stop:"Don't pick up the note at the Y Hotel yet",why:'It starts Sunset. You lose free roam until the story moves on.',before:[
  ['call','Take the call for Lucia','It runs on a timer, near Hamlet, after Lawyer Up.'],
  ['driver','Play Bad Driver! if you have it','It disappears once you play Power Play.'],
  ['g-lmg','Pick up the machine gun','In VCIA Takedown, before you get in the van.'],
  ['g-pete','Search the hangar',"On Pilot Pete's first job. There's a rifle on a table."],
  ['b4-jobs','Finish the side jobs you care about','You can also come back after the story.']]},
{n:5,name:'Top of the World, Ma',stop:"Don't walk into Abe's office yet",why:'It starts the ending. Choose Postpone to keep playing.',before:[
  ['b5-cash','Move your cash to Family Savings','Pocket cash is lost, and a bigger balance can change the ending.'],
  ['b5-fee','Pay the $150,000 fee in BuckMe',"It can't come out of Family Savings."]]}];
// Missions worth a manual save, in story order: [id, chapter, name, 'c' for a choice that sticks or 'e' for the end of the chapter]
const SAVES=[
['s-arnold',1,'Hey Arnold!','c'],['s-home',1,'Coming Home','c'],['s-day',1,'Day Release','c'],['s-swamp',1,'Swamped','c'],['s-tourist',1,'Tourist Trap','e'],
['s-girls',2,"Girls' Trip",'c'],['s-delight',2,'Afternoon Delight','c'],['s-check',2,'Checking Out','e'],
['s-dubious',3,'Dubious Provenance','c'],['s-dealer',3,"Dealer's Choice",'c'],['s-heders',3,'Meet the Heders','c'],['s-safe',3,'Safe Word','c'],['s-link',3,'The Missing Link','c'],['s-charges',3,'Hidden Charges','c'],['s-cartel',3,'The Cartel Heist','e'],
['s-driver',4,'Bad Driver!','c'],['s-gainz',4,'Making Gainz','c'],['s-vcia',4,'VCIA Takedown','c'],['s-sunset',4,'Sunset','e'],
['s-abe',5,'Protective Custody','e']];
// 100% checklist: [id, name, needed, note, unit]
const HUNDRED={
Crime:[['p-story','Story',1,'Finish it'],['p-tasks','Optional tasks',100,'Side jobs, deliveries and car orders count'],['p-gangs','Gang operations',39,'All 39'],['p-banks','Bank jobs',22,'All 22. Empty the drawer and the safe'],['p-payday','Payday Loans',7,'All 7. Drawer and safe'],['p-smash',"Smash 'n' Grabs",34,'Out of 35. Rob the safe too'],['p-stick','Stick Ups',50,'Out of 91'],['p-vaults','Vaults',8,'All 8, late in the story'],['p-drugs','Drugs sold',100000,'Hideouts and flamingos','$'],['p-jewels','Jewelry sold',100000,'From jewelry stores','$'],['p-bills','Marked bills sold',250000,'From banks and Payday Loans','$'],['p-cars','Stolen cars sold',200000,"Randy's orders get you there",'$']],
Explore:[['p-flamingo','Cocaine Flamingos',100,'Out of 125'],['p-cards','Card sets',15,'Out of 18'],['p-under','Underwater discoveries',33,'All 33'],['p-wink','WAiNK scans',100,'Out of 108'],['p-books','Books and magazines',30,'Out of 34'],['p-zen','Meditations',15,'Out of 18'],['p-kenton','Kenton sets',5,'Out of 7'],['p-styles','Styles discovered',70,'Out of 79'],['p-stunts','Stunts',300,'Out of 397. Under the Bridge is quickest'],['p-challenge','Challenges',70,'Out of 80. Leave these for last'],['p-race','Races won',30,'Out of 40'],['p-gold','Race challenge golds',10,'Out of 13. Pick the easy ones'],['p-range','Shooting range golds',42,'All 42. Each range sells a $5 pass'],['p-drone','Drone trials',42,'All 42. The third at each spot only needs a finish'],['p-hoops','Basketball hoops',90,'Out of 100. Each hoop counts once'],['p-decks','Target decks',15,'All 15, as Jason'],['p-pool','Pool opponents beaten',5,'Out of 7'],['p-golf','Mini golf courses',2,'Out of 3'],['p-games','Video games played',4,'All 4. Starting one is enough'],['p-playlist','Playlists scanned',2,'Both, from posters']],
Discover:[['p-models','Car models scanned',200,'Out of 277. Standout cars don\'t count'],['p-guns','Weapons found',50,'Out of 66. Enemy guns count'],['p-animals','Animals studied',100,'Out of 255. Binoculars are enough']]};
