// r: regions (keys, swamp, vice, port, north, any). ch: first chapter. end: last chapter it can be started in.
// n: parts in a chain (0 for a single encounter). night: only after dark. t: tags ('!' marks a warning). h: the vague first hint.
// p: the parts of a chain, in order: [name, when or where it starts, [steps], page on powerpyx.com]. The first part uses h as its hint.
// d: the steps for a single encounter. {L1} and {R1} turn into LB and RB for Xbox.
const REGIONS=[['keys','The Keys'],['swamp','Hamlet and the swamps'],['vice','Vice City'],['port','Port Gellhorn'],['north','The north']];
const CHAINS=[
{id:'flyer',a:'A flyer on a bar wall',b:'Key Lento or Hamlet',r:['keys','swamp'],ch:1,n:3,night:1,t:['Trophy','Good reward'],h:'Somebody needs help looking for something in the swamp.',p:[
  ["Skunk Apeology 101","",[
    "Read the flyer in the Rusty Anchor or Skeeter's, then call Kirk from your contacts.",
    "Go to his truck by Cottonmouth Lake after dark. Bring a flashlight.",
    "Hit the truck with the stick, then follow his drone into the woods.",
    "In the search circle, check the feeding site and the claw marks on a tree just east of it.",
    "When you hear howling, use Focus. Ripples show where it comes from.",
    "Give chase to the edge of the woods, look at the figure on the tree and zoom in.",
    "Go back to the truck."],"gta-6-search-for-the-skunk-ape-walkthrough"],
  ["Search for Tree Effigies","Wait for Kirk's text. It can take a while.",[
    "Go to the big search circle in Pelican Valley, northwest of Key Lento.",
    "Turn on Focus. The figures glow orange between the trees.",
    "Try the dock in the middle, the northeast side, and south of Thorpe Adventures.",
    "Walk right up to three of them, in any order. There are more than you need."],"gta-6-search-for-tree-effigies-locations-walkthrough"],
  ["Help Kirk Find Mr. Mangrove","He texts again in Chapter 2. Go at night, and save first.",[
    "Meet Kirk at Cottonmouth Lake. If it won't start, switch to Lucia.",
    "Take the rifle in the helicopter and follow his spotlight. Missing doesn't matter.",
    "Search around the abandoned shack, then go in on the right and pick him up.",
    "After you black out, eat three swarms of flies: over the dead boar, under a lantern toward the docks, and below the docks.",
    "Then fly east to the helicopter.",
    "Only shooting Mr. Mangrove pays, up to $10,000. Every ending counts for the trophy."],"gta-6-help-kirk-find-mr-mangrove-walkthrough"]]},
{id:'neighbor',a:"The neighbor who's thirsty",b:'Key Lento',r:['keys'],ch:1,end:1,n:2,t:['Boost'],h:"Say hello to the lady near Jason's place.",p:[
  ["Get Shirley's Rum","",[
    "Talk to Shirley, near Jason's place.",
    "Buy the rum at Three Sheets Liquor and take it back to her."],"gta-6-get-shirleys-rum-walkthrough"],
  ["Steal the Scooter","She has another favor once she gets the rum.",[
    "Go back to Shirley and say yes.",
    "Steal the scooter she wants and bring it to her. Do it before Chapter 1 ends."],"gta-6-steal-the-scooter-walkthrough"]]},
{id:'poster',a:'An odd poster by the toilets',b:'All over the map',r:['any'],ch:1,n:1,t:['Go alone','Boost','Trophy'],h:'Your phone can read it.',p:[
  ["The Final Flush","",[
    "Scan a Stop, Don't Flush! poster with WAiNK. Answer the text with TRUTH.",
    "Go to Frank's Waffles in Tequesta at night, alone. By day it's locked.",
    "Dr. Merle sits near the toilets. Give him the code 00-00-02.",
    "Drive his van. There's no route, so listen: south first, east when he says, then stay on the highway.",
    "Park at the southwest corner of the sewage plant on Gloriana Key.",
    "Warn him when a worker drives up, then follow him in and down.",
    "At the end, flush Merle, then get in the chamber yourself. That's what gives you the stamina."],"gta-6-the-final-flush-meet-at-franks-waffles-walkthrough"]]},
{id:'wrecks',a:'The man who hunts for wrecks',b:'Key Lento',r:['keys'],ch:1,n:3,t:['Jason only','Good reward'],h:'Ask at the dive shop.',p:[
  ["Search the Dive Sites","",[
    "Go to the dive shop as Jason after Island Dreams.",
    "Wrecks show up as purple chests on the map.",
    "Dive each one and bring up the pieces of Kenton's sets."],"gta-6-all-kenton-sets-locations-search-the-dive-sites"],
  ["Check in with Kenton","It pauses after Chapter 1. Watch for it to come back.",[
    "Go back to Kenton at the dive shop as Jason."],"gta-6-check-in-with-kenton-walkthrough"],
  ["Maritime Dispute","Stop by Kenton's shop again.",[
    "Go to the shop as Jason when it's on your map, and see it through with him."],"gta-6-maritime-dispute-stop-by-kentons-shop-walkthrough"]]},
{id:'fishing',a:"A friend who'd rather be fishing",b:'Gambit Bay',r:['keys'],ch:1,n:1,t:['Jason only','Boost'],h:'You already know him.',p:[
  ["Catch a Bigger Fish","",[
    "Play as Jason after Feng Shui.",
    "Fish in Gambit Bay for a stoplight parrotfish.",
    "It has to weigh more than 2 pounds. Throw small ones back and cast again."],"gta-6-catch-a-bigger-fish-walkthrough"]]},
{id:'protest',a:'A small protest',b:'Catalan Key, Vice City',r:['vice'],ch:1,n:4,t:['Good reward'],h:'Stop and listen to them.',p:[
  ["Sisters of the Sea","",[
    "Talk to Rosebud outside the Oceanarium on Catalan Key and leave your details. Photograph the orca inside while you can.",
    "After her text, meet her in the south parking lot. Wait in the van until dark.",
    "Follow her over the fence. Knock out the guard when the lights come on.",
    "Dive in the manatee tank for her crystal if you want to keep it.",
    "Take the truck with the orca, wait for Rosebud to climb on, and drive to Corsair Key.",
    "Stay in the truck until the end."],"gta-6-sisters-of-the-sea-help-free-the-orca-walkthrough"],
  ["Bring Out the Chimp","There's a second protest south of the airport. You can do this one first if you like.",[
    "Leave your details with Noah on Cargo Road and wait for his text.",
    "Meet him at the boat under the bridge in Southside. You leave after dark.",
    "Choke the first guard, then photograph the marked cages with your phone.",
    "Deal with the guard at the gate and photograph the chimps too.",
    "Take the forklift. Line it up straight, forks low, lift the cage, and go slowly.",
    "Follow Noah back to the boat."],"gta-6-bring-out-the-chimp-help-save-the-chimps-walkthrough"],
  ["Twin Flames","Tyler texts you once both rescues are done.",[
    "Meet Tyler at the Globe Oil station in Watson Bay.",
    "Drive the portable toilets into the site and talk to the guard.",
    "Climb the stairs and pull the red alarm. When the workers are gone, let the others out.",
    "First valve: at the end of the black hose, under the big rusty tank.",
    "Second valve: follow the lower pink hose. It's under the spot where the hose meets the pipe.",
    "Climb the yellow ladder and pull the lever.",
    "Somebody gets pinned. Lift the pipe and carry him to the gate to save him."],"gta-6-twin-flames-shut-down-the-fracking-site-walkthrough"],
  ["Dodo, Rise!","Wait for a text from a number you don't know.",[
    "Meet the contact on the bench at Emerald Springs and take the red bag.",
    "Follow the green Sprunk stickers to the glass building. Knock out the guards and take the egg.",
    "Break the glass door, take the airboat, and lose the police.",
    "Bring the egg to the green RV off Hickory Road.",
    "At the market, offer fruit, then feed it a Sprunk from the vending machine. Stop the thief.",
    "Go to the vet in Capri, then to Pelican Valley. Hold off the agents and climb the stairs.",
    "The $5,000 comes by message afterward."],"gta-6-dodo-rise-meet-with-the-dodos-contact-walkthrough"]]},
{id:'alone',a:'Somebody who wants to be left alone',b:'North Leonard County',r:['north'],ch:1,n:1,t:['Trophy','Good reward'],h:'Look around the north shore of the big lake.',p:[
  ["Retest Freddie's Defenses","",[
    "Find the fenced compound on the north shore of Lake Leonida. Bring an automatic gun.",
    "On the east side, use the loader to push the single container away. There are stairs under it.",
    "In the tunnel, walk around the mines or shoot them from far off. They beep and glow red.",
    "Shoot down the two drones, then use the intercom. Freddie says he'll call.",
    "A few days later, go back. Climb the water tower in the northeast corner and jump down inside.",
    "Expect more mines, then two groups of drones. Focus helps.",
    "Knock on the bunker door and take the tour. You get the $10,000 whether you stay or leave."],"gta-6-retest-freddies-defenses-walkthrough"]]},
{id:'readings',a:'Readings by the road',b:'Grayson',r:['north'],ch:1,n:2,t:['Slow burn'],h:'Sit down for a reading.',p:[
  ["The first reading","",[
    "Look for the purple sign on the main road through Grayson.",
    "Sit down and let her finish. There's about $30 in the tip jar."]],
  ["Scarlet Sun","Give it a few days, then drive past again.",[
    "Go back to Scarlet's stand and ask for another reading.",
    "Don't expect a prize. It's the scene you came for."],"gta-6-scarlet-sun-return-to-scarlet-walkthrough"]]},
{id:'flying',a:'A flying job',b:'Port Gellhorn',r:['port'],ch:2,n:3,t:['Trophy','Boost'],h:'Read the notice outside the motel reception.',p:[
  ["Check Out McKittrick Farm","",[
    "Read the Pilot Wanted flyer outside the Starlet Motel reception.",
    "Go to the airstrip east of the motel and take Kyle's job.",
    "In the air, hold {L1} and pick Spray Chemicals.",
    "Line up with each pink area, fly low, and hold {R1}. There are three.",
    "Land where you took off and talk to Kyle. It pays $400."],"gta-6-check-out-mckittrick-farm-walkthrough"],
  ["Collect Chemicals for Kyle","He texts about a day later.",[
    "Go to the compound north of Belville. Tell the guard you're there for Kyle's chemicals.",
    "Walk to the white van at the far end. They want $5,000.",
    "Don't pay: pick Negotiate, then Pay Later, then Give Collateral.",
    "Drive the van into Kyle's barn. It pays $1,000.",
    "Eat the strawberry he offers. It raises your stamina for good."],"gta-6-collect-chemicals-for-kyle-walkthrough"],
  ["Buddy?","Wait for his odd texts. It can take until the middle of Chapter 3.",[
    "Save first, then go back to the farm. There are two ways to do this.",
    "For $5,000: tell the officers you're Kyle's friend, tell the agent you're fine, and put on the suit. Follow him to the barn and win the fight fast.",
    "For Kyle: stay away from the police and let him deal with them. When he sits down by the barn, talk to him.",
    "The hug hurts, so be at full health.",
    "Siding with Kyle pays nothing now, but look for him later at the compound where you got the van. The safe upstairs there is 2121."],"gta-6-buddy-check-on-kyle-walkthrough"]]},
{id:'faces',a:'Faces on the wall',b:'Port Gellhorn',r:['port'],ch:2,n:2,t:['Go alone','Trophy'],h:'Look at the posters in the motel office.',p:[
  ["Gellhorn's Missing Tourists","",[
    "Look at the poster in the motel office, or the one outside the 24/7 south of Delights.",
    "Go to the long building just north of Moses' shop. Crawl in through the hole on the right.",
    "In the room on the left, look at the pictures in the three lockers.",
    "Tree photo: the sunken car in the small pond between the airstrip and town.",
    "Junkyard photo: the trunk of the pink car, east of Pay'n'Spray.",
    "Trailer photo: the floorboards of a trailer by the water tower, west of Hank's Waffles.",
    "Interact with each one twice, so you also report it."],"gta-6-gellhorns-missing-tourists-walkthrough"],
  ["Missing Person","The tip line asks you to come back. Go alone, or it ends right there.",[
    "Crawl back into the building and go to the lockers.",
    "You switch characters. Go to the mine at Kalaga Reservoir.",
    "Follow the path from the car near the entrance. In the bigger room, use the spot on the floor to move the rocks.",
    "Go deeper. After the second attack, stop and listen: he can be behind you in a side tunnel. Shoot.",
    "Go back up and help your partner out."],"gta-6-missing-person-return-to-the-trophy-room-walkthrough"]]},
{id:'mud',a:'A club in the mud',b:'Kelly County',r:['port'],ch:2,n:5,t:['Good reward','Trophy'],h:'A man in the motel parking lot knows a place.',p:[
  ["Thrillbillies","",[
    "Go to the Thrillbilly Mud Club after Coffee Break, with both of them.",
    "Buy outfits for both at the stall by the entrance.",
    "Rent the Sanchez at the bike rental. It costs more than the Manchez, but it's faster.",
    "Talk to the organizer and race. First place pays $2,500.",
    "Talk to Billy before you go, so he texts you."],"gta-6-thrillbillies-check-out-the-mud-club-walkthrough"],
  ["Twist Wrist, Smash, Grab","Billy texts you. Find the bench at the Port Gellhorn mini mall.",[
    "Sit on the bench until Billy brings a dirt bike.",
    "Follow him and stay on the armored truck until it crashes.",
    "Put the charge on the back doors, step away, and set it off.",
    "Grab the bag and follow Billy up the mountain. It pays $2,000."],"gta-6-twist-wrist-smash-grab-join-billy-on-a-job-walkthrough"],
  ["Mall Rats","It waits for Chapter 3. Come alone.",[
    "Bring good guns to the lot behind the Malibu in Ocean Beach.",
    "Follow the bikes through the parking garage into the mall, then down a floor.",
    "Smash the cases. For the safe in the back, wait for Billy to get the code. Players report 4207.",
    "Ride out and stay close to Billy.",
    "Ride the bike into the back of the van. It pays $12,000."],"gta-6-mall-rats-walkthrough"],
  ["The Impaler","A few days later Billy calls. Answer Wyman's text too.",[
    "Go to the police impound in Ambrosia.",
    "Walk past the white cars. You want the black-and-white Impaler at the back.",
    "Drive it out, lose the police, and leave it in the tunnel. No cash for this one."],"gta-6-the-impaler-steal-the-impaler-walkthrough"],
  ["Hometown Heroes","Wait a few days for Billy's text, then go to the Mud Club.",[
    "Follow the crew to the raceway in the police car.",
    "Drive over the hill onto the track and ram the other racers.",
    "Empty the raceway safe and keep Billy covered.",
    "Go to the sugar factory, find Lucia, and fight your way out.",
    "It pays $10,000 and gives you a trophy."],"gta-6-hometown-heroes-walkthrough"]]},
{id:'hunter',a:'A text from a hunter',b:'Near Mount Kalaga',r:['north'],ch:2,n:2,t:['Jason only','Good reward'],h:'Answer it.',p:[
  ["Veteran Hunted","",[
    "The text comes after Coffee Break. Answer as Jason.",
    "Meet Bret near Mount Kalaga and see it through with him."],"gta-6-veteran-hunted-meet-bret-walkthrough"],
  ["Bret's Target Decks","Now he sends you things to hunt.",[
    "Each deck is a list of animals. Work through them as Jason.",
    "Take a rifle with a scope, and stay low and quiet.",
    "Keep an eye out on the highways too. Bret pays well for a photo of something that doesn't belong here."],"gta-6-all-brets-target-decks-locations-brets-hunts"]]},
{id:'racers',a:'Racers at the meet',b:'Salton, Vice City',r:['vice'],ch:3,n:4,t:['Jason only','Trophy','!One part is timed'],h:'Join a street race and see who walks up.',p:[
  ["Join a Street Race","",[
    "After Dealer's Choice, answer Manuel's text as Jason.",
    "Talk to Santiago in Salton and pick the Shoreline race.",
    "Rent the fastest car you can, $600 to $900. First place pays $3,000.",
    "Wait at the finish until Yago talks to you."],"gta-6-join-a-street-race-walkthrough"],
  ["Bumper to Bumper","Give it a few days, then try his restaurant in Little Cuba.",[
    "If there's a padlock, sleep until the afternoon.",
    "Drive his car to the mod shop. He pays.",
    "Under Pro Builds, then Full Kits, pick Custom Street Racing Build. Then Boost, then Nitrous.",
    "Drive to the race and follow Yago on foot to sign up. Any place is enough.",
    "Lose the police and drive to the meetup. It pays $500."],"gta-6-bumper-to-bumper-mentor-yago-walkthrough"],
  ["Race Against Yago","Go the day his text arrives. The hourglass means it can vanish.",[
    "Save in its own slot.",
    "Talk to Santiago in Salton and pick Freeway Run.",
    "Rent the fastest car. First place pays $3,800, but finishing is enough."],"gta-6-race-against-yago-walkthrough"],
  ["Brother to Brother","Wait a few days, then knock on the back door of El Rincon Notorio.",[
    "If nobody answers, try in the afternoon.",
    "Drive Yago to the deal and park by the other race car.",
    "When it goes wrong, grab the bag where the dealer fell and fight back to the cars.",
    "Follow Yago's car to the end. Your choice there doesn't change what you get: his car."],"gta-6-brother-to-brother-back-up-yago-walkthrough"]]},
{id:'stunt',a:'A tent by the beach',b:'South Ocean Beach',r:['vice'],ch:3,n:6,t:['Trophy','Good reward'],h:"There's a show at the south end.",p:[
  ["The Unknown Stuntman","",[
    "Read the flyer in the Bayside lobby, or go to the park at the south end of Ocean Beach.",
    "Talk to the man in white.",
    "Fix the canister on the side of the ramp.",
    "Light the fuse on the front of his bike and stand back.",
    "Give your details to the engineer."],"gta-6-the-unknown-stuntman-walkthrough"],
  ["Trial by Tire","The text comes a few days later, to whoever did the first part.",[
    "Go to the parking garage in La Perle as the same character.",
    "Ride the marked course. You need x50 by the roof, so chain the big jumps.",
    "Take the corner ramp at full speed. You land in the water."],"gta-6-trial-by-tire-meet-the-audacity-engineer-walkthrough"],
  ["Quit Your Job, Sell Your House","Bring both Jason and Lucia.",[
    "Take the elevator to the roof of Peacock Bay Condominiums and get in the helicopter.",
    "Fly over Catalan Key. Climb if nothing happens, then jump and follow him.",
    "Land inside the stadium and film his jump.",
    "Carry him to his truck and drive to the hospital. The AudaCity Sandking is yours."],"gta-6-quit-your-job-sell-your-house-help-papa-audacity-walkthrough"],
  ["AudaCity Stunts","Five markers arrive on your phone. Two more come after.",[
    "Use the vehicle waiting at each one.",
    "Dalton Island has no road. Take a boat or a helicopter, then ride up the back of the gold statue.",
    "Ocean Beach Parking and St. Vitus: take the elevator to the roof first.",
    "At the sand mill, be quick and jump through the hole in the sign.",
    "Downtown is a parachute jump. At the airport, keep your speed over the boats and clear the big sign."],"gta-6-audacity-stunts-walkthrough"],
  ["Catching a Whale","Wait for his next text, then go to Sundown Airfield.",[
    "Take off with him on the wing and circle the Leaf Links golf course.",
    "Do a barrel roll and a loop over the harbor, then follow the markers.",
    "Fly north along Ocean Beach from the south end.",
    "Climb when he says so and give him the controls.",
    "Jump, open the parachute, and steer for the yacht."],"gta-6-catching-a-whale-help-papa-audacity-walkthrough"],
  ["The Audacity","An invitation comes a day or so later. Save before you go.",[
    "Take the elevator up at the Neo Paloma Apartments, watch the show, and go backstage.",
    "Take the helicopter with him.",
    "At the top of the ramp, sell all 5,000 DacityCoin before you touch the bike. That's about $25,000. After the jump they're worth nothing.",
    "Boost off the ramp and aim for the pool.",
    "Take the elevator down, steal a car, and lose the police.",
    "Call Papa Audacity to finish."],"gta-6-the-audacity-attend-the-launch-party-walkthrough"]]},
{id:'van',a:'A van that broke down',b:'By the road',r:['vice'],ch:3,n:3,t:['Boost'],h:'A delivery driver needs a hand.',p:[
  ["The thief","",[
    "Look for her crashed truck on the highway near Yasmani's shop. It moves around.",
    "Take the parcel to Southside.",
    "Somebody grabs it. Catch him and get it back."]],
  ["The fruit farm","She has a second parcel.",[
    "Take it to the fruit farm.",
    "Skip the prank when you get the choice."]],
  ["Peacock Bay","One more stop.",[
    "Take the last parcel to Peacock Bay.",
    "Keep quiet about what you see.",
    "You get about $438, a small Focus boost and a cap."]]]},
{id:'friend',a:'An old friend calls',b:'Belville',r:['north'],ch:3,n:5,t:['Lucia only','Trophy'],h:'She helped you once before.',p:[
  ["Climbing the Cellerichain","",[
    "Go to Andy's house in Belville as Lucia, after Top Billing.",
    "Open the kit on the kitchen counter, then take the box to a backyard in Waning Sands.",
    "Go back when she calls. Photograph her with your phone, then bring the box to the stall at the market in north Vice City.",
    "Open her garage for the last one. It goes to Ambrosia."],"gta-6-climbing-the-cellerichain-walkthrough"],
  ["Pay the Cellerica Fee","Keep playing as Lucia until Andy calls.",[
    "There's nowhere to go. Open BuckMe and send Andy $5,000.",
    "You get it back at the end."],"gta-6-pay-the-cellerica-fee-walkthrough"],
  ["Peach!","Do something else until she messages you.",[
    "Sit on the bench in Belville and wait for Andy.",
    "Follow her around and do as she says.",
    "To change, use the white side door off the yoga room and open the clothes box."],"gta-6-peach-join-the-cellerica-initiation-walkthrough"],
  ["Read the Label","A van went missing in north Vice City.",[
    "Knock out the two people by the van.",
    "Drive it to the warehouse in Belville and park in the yellow spot. It pays $1,800."],"gta-6-read-the-label-retrieve-the-cellerica-van-walkthrough"],
  ["Puff Puff Pass","Go back to the warehouse, and bring guns.",[
    "Follow Felix inside and get to the locked room.",
    "Fight your way out with Andy.",
    "Drive to the mansion and find Cecilia.",
    "You get $10,000, your $5,000 back, and a trophy."],"gta-6-puff-puff-pass-meet-at-the-warehouse-walkthrough"]]},
{id:'pilot',a:'A pilot with parcels to move',b:'Leonard County',r:['north'],ch:4,n:5,t:['Jason only','Trophy','Good reward'],h:'Pick up when he calls.',p:[
  ["Passing the Torch","",[
    "Answer Pete as Jason after Pool Day and go to Sundown Private Airfield.",
    "In the hangar, take the red door to the back room.",
    "Take his KZ-59 from the table. You can keep it. The safe is 3718.",
    "Get in his plane and shake off the police.",
    "Make three drops, then land where the map says. It pays $12,000."],"gta-6-the-last-mile-passing-the-torch-recover-petes-plane-walkthrough"],
  ["Backseat Pilot","He texts about half a day later.",[
    "Get the seaplane at Wild Hog Airfield in Kelly County.",
    "Land on the water by the supplier and load up.",
    "Make seven drops before midnight. Start in the south and work back toward Port Gellhorn.",
    "Stay out of the red circles, and bring the plane back. It pays $20,000."],"gta-6-the-last-mile-backseat-pilot-deliver-packages-walkthrough"],
  ["Southpoint Airfield","This one and the next open together.",[
    "Start at Southpoint Airfield in Mariana County.",
    "Seven drops by 8 pm. Plan the order on the map before you take off.",
    "Stay out of the red circles. All seven or no $20,000."],"gta-6-petes-deliveries-southpoint-airfield-avery-allen-co-walkthrough"],
  ["Avery Allen & Co.","Find it in Kelly County.",[
    "You fly the seaplane again.",
    "Seven drops by 2 pm, so start as early as you can.",
    "It pays $20,000 if you make them all."],"gta-6-petes-deliveries-southpoint-airfield-avery-allen-co-walkthrough"],
  ["Over and Out","The last one starts where it all began.",[
    "Go back to Sundown Private Airfield.",
    "Seven drops against the clock for $20,000, same rules as before."],"gta-6-petes-deliveries-southpoint-airfield-avery-allen-co-walkthrough"]]},
{id:'call',a:'A call from inside',b:'Hamlet',r:['swamp'],ch:4,end:4,n:1,t:['Lucia only','!Timed'],h:'Answer unknown numbers.',p:[
  ["This Is a Free Call From…","",[
    "Play as Lucia near Hamlet after Lawyer Up, and answer the call.",
    "Drive to Hamlet Correctional right away and pick Shayna up.",
    "Take her where she wants to go."],"gta-6-this-is-a-free-call-from-pick-up-shayna-walkthrough"]]},
{id:'driver',a:'A driver worth finding',b:'Millport, Vice City',r:['vice'],ch:4,end:4,n:1,t:['Good reward','Save first','!Gone after Power Play'],h:"You may not get this one. It depends on how Chapter 3 ended.",p:[
  ["Bad Driver!","",[
    "It shows up after Party Hard, if Chapter 3 ended the right way.",
    "Go to Millport and find Felipe. Do it before Power Play."],"gta-6-bad-driver-find-felipe-walkthrough"]]}];
const MOMENTS=[
{id:'swim',a:'Swim way out',b:'Open water off the Keys',r:['keys'],ch:1,t:['Only once'],h:"Keep going until you're in trouble.",d:[
  "Go alone, away from boats. Gambit Bay works well.",
  "Keep swimming for up to five minutes, until help arrives.",
  "Look by the upturned boat on the island for sunglasses. The visit is worth about $1,200."]},
{id:'tower',a:'A very tall radio tower',b:'North of Hamlet',r:['swamp'],ch:1,t:['!Can be missed','Leads somewhere'],h:'Climb it.',d:[
  "Climb to the top. It stands between Bluegrass and Hamlet.",
  "Throw the egg at the windshield of the car below.",
  "The next day at noon, go to the yellow motel in south Salton. His Comet is there to take.",
  "No car below? One guide says he only shows up in Chapter 3."]},
{id:'hunters',a:'Two hunters by the road',b:'South of Hamlet',r:['swamp'],ch:1,t:['Boost','Good reward'],h:'Stop the car.',d:[
  "Look on the dirt roads south of Hamlet, toward Grassrivers.",
  "One of them ends up shot. Get him into your car.",
  "Drive to the emergency entrance of the hospital.",
  "You get a Laird 350 rifle and a lasting Focus boost."]},
{id:'nostay',a:"He won't stay down",b:'The Keys',r:['keys'],ch:1,t:['Good reward'],h:'By rights he should be dead.',d:[
  "He wanders. The radio tower near Jason's house in Key Lento is a good place to spot him with a scope.",
  "Bullets don't stop him. Use your fists, a long fall, or a shotgun up close.",
  "Search him afterward for about $2,000."]},
{id:'sailor',a:'A sailor after dark',b:'The Keys',r:['keys'],ch:1,night:1,t:['Good reward'],h:'He only comes out at night.',d:[
  "Go to the Rusty Anchor between 2 and 4 am. Drunk Jimmy is outside.",
  "Turn him down until he settles for $5, then pay.",
  "When he puts the speargun down to pee, take it."]},
{id:'hungry',a:'Something hungry',b:'The Keys',r:['keys'],ch:1,t:['Boost','Save first'],h:'It has a name, and teeth.',d:[
  "Make a manual save first.",
  "Go to Ms. Sharleen's yard sale near Shirley's house, by day, after Island Dreams.",
  "Pet Gary the alligator. Your Focus goes up for good."]},
{id:'notafish',a:'Not quite a fisherman',b:'The Keys',r:['keys'],ch:1,t:['Boost'],h:"He's in the water, not on it.",d:[
  "Go to the small island in the Shoeless Keys with the piano.",
  "Spray him with his water bottle. Your Focus goes up for good.",
  "If he isn't there, come back after your next mission."]},
{id:'husband',a:'A husband with a problem',b:'The Keys',r:['keys'],ch:1,t:['Leads somewhere'],h:"He can't find his wife.",d:[
  "Find Alan by his broken-down blue car in Key Lento and give him a ride.",
  "Take him to La Medusa.",
  "Then drive to the red pickup on Dolphin Drive. That's the party.",
  "He pays $300, and there's something at the party you can sell."]},
{id:'witch',a:'A light in the swamp',b:'Grassrivers',r:['swamp'],ch:1,t:['Leads somewhere'],h:'She may ask you for a favor.',d:[
  "Drive the road on the east side of Cottonmouth Lake at night.",
  "Follow the howling.",
  "Watch, and do what she asks. She may tell you to come back.",
  "Nobody has found a reward."]},
{id:'truck',a:'A truck with a grudge',b:'Port Gellhorn',r:['port'],ch:2,t:['Leads somewhere','Good reward'],h:'It takes three visits.',d:[
  "Find the trailer off Ignatius Road, in the west of Port Gellhorn.",
  "Go three times, at least a day apart.",
  "The first visit starts as a party and ends in a fight.",
  "The third time the painted Karin Rebel is in the yard. Take it."]},
{id:'lizards',a:'Target practice in the woods',b:'East of Port Gellhorn',r:['port'],ch:2,night:1,t:['Boost'],h:'Look near the road construction.',d:[
  "Go at night, to the woods by the road works, and follow the gunshots.",
  "Take the bet. They lend you a rifle.",
  "Shoot more iguanas in the cages than they do.",
  "You win $250 and a lasting Focus boost."]},
{id:'robe',a:'A bathrobe on the road',b:'Port Gellhorn',r:['port'],ch:2,t:['Rare','Good reward'],h:'Stop when you see it.',d:[
  "Look under a billboard on US-70, between Port Gellhorn and Frogswater.",
  "Wendy wants help with a body. Go along with her.",
  "When Ronny wakes up, walk him home instead.",
  "He sends $3,000, sometimes $10,000."]},
{id:'tuneup',a:'A small favor at the motel',b:'Port Gellhorn',r:['port'],ch:2,t:['Boost'],h:'He works on cars in the parking lot.',d:[
  "Go to the Starlet Motel parking lot as Lucia. Look for a purple Dominator with its hood up.",
  "Pick Car Trouble?",
  "Hold the needle in the zone, then floor it when he says so.",
  "You get $50 and a lasting Focus boost. Finish Wyman's jobs before Chapter 4."]},
{id:'sky',a:'A man watching the sky',b:'Mount Kalaga',r:['north'],ch:2,t:['Leads somewhere'],h:'Ask him what he sees.',d:[
  "Find Bud at his meditation spot in Lummox County and hear him out.",
  "Meet him again in the evening, by the railway line.",
  "When something falls, drive him to it.",
  "Stand back when you get there."]},
{id:'icebox',a:'Something big in a truck',b:'By the road',r:['any'],ch:2,t:['Good reward'],h:'It should not be in Leonida.',d:[
  "Protesters block a truck from the zoo on a highway in Vice City.",
  "Open the truck and it gets out. Drive through the protesters and it stays in.",
  "Met Bret the hunter? A photo of the dead bear pays about $10,000, sometimes more."]},
{id:'couch',a:'A couch that needs carrying',b:'Vice City',r:['vice'],ch:3,t:['Leads somewhere','Good reward','Save first'],h:'Lend a hand.',d:[
  "Save first, with good guns and full health.",
  "Help the woman lift her couch into the truck.",
  "You wake up on Hyde Island with a sniper after you. Stay behind cover and move between shots.",
  "Deal with the dog, then get close to him.",
  "It's worth about $30,000 and his sniper rifle."]},
{id:'costume',a:'Somebody in costume',b:'Vice City, from about 9 pm',r:['vice'],ch:3,night:1,t:['!Act fast','Good reward'],h:'He is by the side of the road, and in trouble.',d:[
  "Try Miramar Drive in Crosstown between 9 pm and 4 am. He isn't there every night.",
  "Offer him a ride at once.",
  "Lose the police.",
  "Pick your thanks: about $12,500 or more, or his Fury DW-9. You can't have both."]},
{id:'lawyer',a:'A lawyer in a dumpster',b:'Vice City',r:['vice'],ch:3,t:['Leads somewhere','Good reward'],h:'He turns up three times.',d:[
  "First time: give him pills. He wants Zombix.",
  "Second time: hide in his dumpster while the police want you.",
  "Third time: bring a stash bag and share it.",
  "He gives you his own K17 pistol."]},
{id:'valet',a:'The wrong valet',b:'Ocean Beach',r:['vice'],ch:3,t:['Good reward'],h:'Hang around the entrance of the Y Hotel.',d:[
  "Stand at the entrance of the Y. If nobody pulls up, come back in Chapter 4.",
  "A rich driver takes you for the valet. Take the keys.",
  "Sell the Furia to Randy for more than $25,000."]},
{id:'arrest',a:"Don't run from the police",b:'Capri',r:['vice'],ch:3,t:['Leads somewhere','Good reward'],h:'Walk around the middle of Capri until they notice you.',d:[
  "Walk around the middle of Capri until the police notice you.",
  "Don't run and don't shoot. Let them arrest you.",
  "It doesn't work if your criminal profile is at its worst.",
  "It leads to a mission called By Invitation Only."]},
{id:'naked',a:'A man with nothing on',b:'By the road',r:['any'],ch:3,t:['Good reward'],h:'Someone will ask you about him.',d:[
  "Look near Ocean Beach in the evening.",
  "Pick Gene up and drive him home.",
  "Shoot the tires of the car that follows you.",
  "When they ask about him, cover for him. He gives you his watch. Telling on him gets you nothing."]}];
const SECRETS=[
{id:'lighthouse',a:'Lights at the lighthouse',b:'Little Hardin Island',r:['keys'],ch:1,night:1,t:['Long trail','One of a kind'],h:'Go after 10 pm and only watch.',d:[
  "Get to Little Hardin Island after 10 pm and only watch.",
  "When it's over, collect what they left behind.",
  "Dive the wreck.",
  "Look at the lighthouse through binoculars.",
  "Come back after 1 am for the ship."]},
{id:'outpost',a:'The locked outpost',b:'Gullet Marsh',r:['swamp'],ch:1,t:['Good reward','Bring a gun'],h:'Get the power back on.',d:[
  "Bring a gun and get the power back on.",
  "The computer password is CLEAVES.",
  "Read the journal before you touch anything big."]},
{id:'oldhouse',a:'A house you may recognize',b:'Belville',r:['north'],ch:1,t:['Just for fun'],h:'Think of an old photo that fans studied for years.',d:[
  "Find the house in Belville, in Leonard County.",
  "Look around inside, then in the garage."]},
{id:'container',a:'An orange container',b:'Lake Tallaloko',r:['north'],ch:1,t:['Boost'],h:"There's something to eat inside.",d:[
  "Find the orange container at Lake Tallaloko and go in.",
  "Eat the one with no label.",
  "Hold on until it wears off. The boost stays."]},
{id:'grate',a:'Something under the grate',b:'South of Lake Tallaloko',r:['north'],ch:1,night:1,t:['Just for fun'],h:'Go after 10 pm, and walk slowly.',d:[
  "Go after 10 pm with WAiNK open.",
  "Walk slowly to the grate and look down.",
  "Scan it. It counts."]},
{id:'backroad',a:'A back road after 2 am',b:'East of Port Gellhorn',r:['port'],ch:2,night:1,t:['Go alone','Boost','Leads somewhere'],h:'Look for a car with nobody in it.',d:[
  "Go alone after 2 am, on the dirt roads northwest of the Starlet Motel.",
  "Look for a car with nobody in it. If it isn't there, leave and come back.",
  "Follow what you find into the trees.",
  "Afterward, sleep as the same character."]},
{id:'redglow',a:'A red glow',b:'North Port Gellhorn',r:['port'],ch:2,night:1,t:['Go alone','Boost'],h:'Follow the loud music to a garage.',d:[
  "Follow the red light and the loud music to a garage in north Port Gellhorn. Go alone, at night.",
  "Go in and talk to Beelzebub and Dave.",
  "Have the drink they offer.",
  "Be ready for a fight."]},
{id:'woods',a:'The woods on the mountain',b:'Mount Kalaga',r:['north'],ch:2,night:1,t:['Go alone'],h:'Send your partner away first.',d:[
  "Use Split Up so you're alone.",
  "Walk the mountain road at night.",
  "Keep going. There's no reward, only nerves."]},
{id:'canyon',a:'Four signs in the canyon',b:'Manifest Canyon',r:['north'],ch:3,t:['Long puzzle','Good reward'],h:'The symbols are digits.',d:[
  "Find the four signs in Manifest Canyon. The symbols are digits.",
  "Photograph the two emails as well.",
  "Go to Evergreen Cabin on Lake Tallaloko.",
  "Stuck? The code is 7304."]},
{id:'memorial',a:'The memorial downtown',b:'Downtown Vice City',r:['vice'],ch:3,t:['Long trail','Boost','Good reward'],h:'Read what people left there.',d:[
  "Start on Catalan Boulevard and read what people left.",
  "The trail goes to an apartment in Little Cuba.",
  "From there it takes you out of the city."]},
{id:'fog',a:'The hotel in the fog',b:'South Crosstown',r:['vice'],ch:3,t:['Just for fun'],h:'The Marbelle Hotel. Take the stairs or the roof.',d:[
  "Find the Marbelle Hotel in south Crosstown.",
  "Go in by the stairs, or land on the roof.",
  "Take your time. There may be nothing to win."]},
{id:'elevator',a:'Take the other elevator',b:'Ocean Beach',r:['vice'],ch:3,night:1,t:['Just for fun'],h:'Look for a red balloon in the Haymarket building.',d:[
  "Go to the Haymarket building between 10 pm and 2 am.",
  "Look for the red balloon.",
  "Call the elevator next to the broken one and get in."]},
{id:'voice',a:'A voice under the street',b:'Vice City',r:['vice'],ch:3,t:['Just for fun'],h:'It comes from below.',d:[
  "Stop when you hear somebody below the street.",
  "Stay and listen. There's nothing to win."]},
{id:'rules',a:'House rules',b:'Lake Bonner, near Waning Sands',r:['north'],ch:3,night:1,t:['Long trail','Good reward'],h:'Somebody takes the neighborhood rules very seriously.',d:[
  "Go to Lake Bonner after midnight.",
  "Find four of Karen's neighbors. They aren't in a state to talk.",
  "Then go and see Karen."]},
{id:'portal',a:'A tower and twelve boxes',b:'Badger R&D tower, Vice City',r:['vice'],ch:3,night:1,t:['Long puzzle','One of a kind'],h:'It takes hours, and it is about cheats.',d:[
  "Find the twelve boxes at the Badger R&D tower. It takes hours.",
  "It ends at the T.H. Power Station.",
  "Drive there yourself. The lever only works from 7 pm to 6 am."]},
{id:'drink',a:'A drink with a view',b:'Ocean Beach',r:['vice'],ch:4,t:['Trophy'],h:'Fans of the 2002 game will know the hotel.',d:[
  "Go up to the rooftop bar of the Ocean View Hotel.",
  "Order a cocktail. That's the trophy."]}];
