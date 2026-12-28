// tier: 1 get first, 2 on the way. ch: first chapter. end: last chapter you can get it. x: extra help hidden behind a tap.
const GUNS=[
{id:'g-nipper',a:'Assassin Nipper .38',b:'Free silenced pistol',c:'Every quiet job gets easier with it. Permit Keys, in the wreck on the southeast island. Bring a boat.',ch:1,tier:1},
{id:'g-w22',a:'Kingfishers W-22',b:'Free silenced rifle with a scope',c:'Fishing shacks northwest of Key Lento. Guarded, but the shacks pay well too. Bring a boat.',ch:1,tier:1},
{id:'g-donnie',a:"Donnie's H&L .38",b:'One-of-a-kind revolver',c:"Trunk of Donnie's red car, during Don Gone.",ch:1,end:1,tier:1},
{id:'g-swamp',a:'Two guns in a swamp shack',b:'Revolver and a hunting rifle',c:'Pelican Valley, by boat. The Akulus is inside, and the SM-69 is on the walkway.',ch:1,tier:2},
{id:'g-gorse',a:'Smuggler Gorse 425',b:'Hard-hitting shotgun',c:'Same boat trip as the Nipper. Next island north.',ch:1,tier:2},
{id:'g-mule',a:'Drug Mule KZ-59',b:'Assault rifle',c:'On the seabed by a sunken boat, north of Riquezas Keys.',ch:1,tier:2},
{id:'g-comshot',a:'Unpacked Comshot 12',b:'Quick shotgun, 7 rounds',c:'Key Lento, stilt house on the northwest coast by the Mini Mart.',ch:1,tier:2},
{id:'g-laird',a:'Kingfishers Laird 350',b:'Sniper rifle',c:'Manatee Motel, south of Hamlet. Guarded, and not only by people.',ch:1,tier:2},
{id:'g-type9',a:'Conspiracist Type 9',b:'SMG, with a rocket launcher beside it',c:'Bunker under a trailer in Balsero, after Building a Life.',ch:1,tier:2},
{id:'g-eagle',a:'Black Eagle Import Kalinga',b:'.50 pistol',c:'Office safe in the Black Eagle warehouse, Balsero. The code is on the office computer.',ch:1,tier:2},
{id:'g-scrapper',a:'Scrapper VF5C',b:'Free silenced SMG',c:'Top floor of La Cascara Motel, Port Gellhorn. One of the biggest hideouts, so bring armor.',ch:2,tier:1},
{id:'g-bret',a:'Killtelligence SM-69',b:'Hunting rifle',c:'From the hunter near Mount Kalaga. His text comes after Coffee Break.',ch:2,tier:2},
{id:'g-gil',a:"Gil's Kalinga .50",b:'One-of-a-kind pistol',c:'Practice safe, during Safe Word.',ch:3,end:3,tier:1},
{id:'g-monty',a:"Monty's pistol",b:'One of a kind',c:'Photo room floor, during The Missing Link.',ch:3,end:3,tier:1},
{id:'g-lmg',a:"Francisco's LMG 6",b:'One-of-a-kind machine gun',c:'VCIA Takedown, before you get in the van.',ch:4,end:4,tier:1},
{id:'g-pete',a:"Pete's KZ-59",b:'Assault rifle',c:"Hangar table, during Pilot Pete's first job.",ch:4,tier:1}];
const BUYS=[
{id:'y-mags',a:'Bigger magazines',b:'$55–130',c:"The cheapest upgrade you'll feel.",ch:1},
{id:'y-armor',a:'Body armor',b:'About $250',c:'Before any fight you choose.',ch:1},
{id:'y-supp',a:'A suppressor',b:'About $720',c:'Skip it while the free silenced guns do the job.',ch:1},
{id:'y-mask',a:'A mask and a spare outfit',b:'Cheap',c:'Keep the outfit in your trunk. It clears outfit heat.',ch:1},
{id:'y-garage',a:'A garage',b:'From $5,000',c:'Somewhere to keep the good cars.',ch:2}];
const LASTING=[
{id:'l-griffin',a:'Griffin Shooting Range',b:'Raises Focus for good',c:'Gold on every course. The range golds count toward 100% too.',ch:1},
{id:'l-rodgers',a:'Rodgers Ranch range',b:'Raises Focus for good',c:'Repeat Market Range Beginner. A pass costs $5 and a run takes seconds.',ch:1}];
const LATER=[
{id:'n-car',a:'Upgrades for your first car',b:'Wait for Chapter 2',c:'You lose this car when the chapter ends.',ch:1,end:1},
{id:'n-scooter',a:'Scooter Bros Premium',b:'$12,500',c:'Handy, but only once money stops being tight.',ch:2}];
const CARS=[
{id:'c-firebug',a:'Firebug Dominator',b:'Muscle car, no tracker, $2,950 to register',c:'Outside La Cascara Motel, Port Gellhorn. The cheapest good car early on.',ch:2,tier:1},
{id:'c-toros',a:'Charred Toros',b:'Fast SUV, no tracker, $8,950',c:"La Perle, Vice City, in front of the trap house. Don't repaint it, or the finish is gone for good.",ch:2,tier:1},
{id:'c-ruby',a:'Royal Ruby Emerus',b:'Supercar, no tracker, $29,900',c:'Open garage by the Vespucci Mansion entrance. The keys are inside.',ch:2,tier:1},
{id:'c-growler',a:"Vanessa's Growler",b:'Free, with its own garage',c:'Solve the laptop in the Bayside apartment before the heist.',ch:3,end:3,tier:1,x:'The garage code is 92665. The garage is on Del Rio Boulevard.'},
{id:'c-penumbra',a:'Penumbra FF',b:'Easy to take',c:'Villa garage on Vespucci Island. Use the side door, then the panel on the wall.',ch:2,tier:2},
{id:'c-sultan',a:"Moses' Sultan",b:'A gift, $1,600 to register',c:'After you deliver the last car he asks for.',ch:2,tier:2},
{id:'c-kamacho',a:'Black Moth Kamacho',b:'Great off-road, no tracker, $6,700',c:"Guarded garage in north Watson Bay. Don't repaint it.",ch:2,tier:2},
{id:'c-gauntlet',a:"Devil's Rope Gauntlet",b:'Muscle car with nitrous, $8,500',c:'Hog Stars garage in the biker compound, Ambrosia.',ch:2,tier:2},
{id:'c-shifter',a:'Vapid Shifter',b:'Best van, 10 storage slots',c:"Delivery vans at Uncle Jack's Liquor in Port Gellhorn.",ch:2,tier:2},
{id:'c-thrax',a:"Andrew Node's Thrax",b:'Fastest car in the game, $70,000',c:'Mansion garage on Starfish Island. No tracker, but the fee is steep.',ch:2,tier:2}];
const CARTIPS=[['Scan it first','WAiNK shows trackers and value. A tracker means you can\'t register the car yet.'],['Then register it','Until you pay the fee it isn\'t really yours. You can\'t keep stolen cars in Chapter 1.']];
// Shown with the same counters as the 100% page.
const COLLECT=[['p-flamingo','Real ones have black and white beaks. Yellow beaks are just decoration.'],['p-books',"A second copy of the same one doesn't count."],['p-zen','Meditate twice at each spot, once as Jason and once as Lucia.'],['p-wink','Landmarks, curiosities, sculptures and tags. Open WAiNK whenever something looks odd.'],['p-cards','480 cards in 18 sets. Start with the smallest sets.'],['p-under','The one collectible where you need every single one. Get scuba gear.']];
