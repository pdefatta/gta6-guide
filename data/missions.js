// Story missions, in order. Optional ones are left out on purpose.
// [id, name, who, where it starts, name on the map, worth knowing, steps, page on powerpyx.com, save]
// save: [id, 'c' for a choice that sticks or 'e' for no way back]. Saved progress depends on both ids.
// {L1} {R1} {R2} {X} {Y} turn into the right button for PS5 or Xbox.
const MISSIONS=[];
const chapter=(ch,l)=>l.forEach(([id,a,who,w,map,note,d,u,s])=>MISSIONS.push({id,ch,a,who,w,map,note,d,u,s}));
chapter(1,[
["prologue","Prologue","","Starts on its own","","",[
  "Follow what the game asks. It teaches you the basics.",
  "There's nothing to miss here."],"gta-6-prologue-walkthrough"],
["gone-fishing","Gone Fishing","Jason","By boat, from Jason's house","","",[
  "Follow the plane by boat. Slow down beside each package so Cal can hook it.",
  "Follow the route into the swamp and watch the camp through binoculars.",
  "Crouch through the camp to the far shack, untie Donnie and beat the man who comes in.",
  "Before you leave, get the cash from the red-and-white trailer. One man waits inside.",
  "Fly the seaplane back and land near the docks."],"gta-6-gone-fishing-walkthrough"],
["gear-up","Gear Up","Jason","Ammu-Nation","Pick Up Another Gun","",[
  "Talk to Andrew in the store.",
  "Take the shotgun or the tactical rifle. Either one is fine.",
  "Deal with the three men outside."],"gta-6-gear-up-pick-up-another-gun-walkthrough"],
["lab-fees","Lab Fees","Jason","Moonstone Boutique, Key Lento","Collect Brian's Rent","",[
  "Call Brian outside, then go in and talk to the clerk.",
  "Go behind the counter. The keypad code is 0420. Take the marked bag.",
  "Call Brian again and drive to his lockup. That code is 7700.",
  "Leave the bag inside. The lockup now buys stolen goods from you."],"gta-6-lab-fees-collect-brians-rent-walkthrough"],
["scratch","Just a Scratch","Jason","Coastal Auto Care","Fix Your Car","",[
  "Drive Jason's car to the shop and talk to Joey.",
  "Pull into the garage and repair the engine.",
  "Pick any color. This respray is free."],"gta-6-just-a-scratch-fix-your-car-walkthrough"],
["unwanted","Unwanted Attention","Jason","The beach, with Cal","Go See Cal","",[
  "Ride with Cal to the impound lot in Hamlet.",
  "Open the gate first, then take the red Phoenix. They'll spot you whatever you do.",
  "Lose the police without wrecking the car, and use a Pay 'n' Spray.",
  "Take the car to Brian's garage and collect your cash.",
  "Change your hat and glasses, then buy an outfit next door."],"gta-6-unwanted-attention-go-see-cal-walkthrough"],
["pipework","Pipework","Jason","Mandy's house, Key Lento","Collect Mandy's Rent","",[
  "Follow Mandy inside.",
  "Get the plunger from the bathroom across from her bedroom.",
  "Clear the kitchen sink, then finish the conversation. What you say changes nothing."],"gta-6-pipework-collect-mandys-rent-walkthrough"],
["arnold","Hey Arnold!","Jason","Brian calls you","Meet Brian","",[
  "Go with Brian and pick up Cal at the liquor store.",
  "Meet Arnold at the radar station.",
  "Chase him by car, then on foot.",
  "At the end you decide what happens to him."],"gta-6-hey-arnold-meet-brian-walkthrough",["s-arnold", "c"]],
["island","Island Dreams","Jason","Kenton's shop, Key Lento","Work for Kenton","",[
  "Take the boat to the dive site and put on the gear.",
  "Lead the group through the trench and search the wreck with the metal detector.",
  "Lift the grate to free Dobbs.",
  "Shoot the shark with the speargun if you want to save him. You get $400 either way."],"gta-6-island-dreams-work-for-kenton-walkthrough"],
["feng-shui","Feng Shui","Jason","Jason's house","Meet Cal","",[
  "Get the beer from the fridge.",
  "Move the TV, table, couch and chair.",
  "Play a game with Cal and sit through the evening."],"gta-6-feng-shui-meet-cal-walkthrough"],
["coming-home","Coming Home","Jason","The prison, after the call","Lucia's Release","Finish the errands and repairs on Jason's house first. Lucia notices.",[
  "Talk to the guard and pick up Lucia.",
  "Drive to the Rusty Anchor, find Cal and buy drinks.",
  "Go outside with her friends, then dance with her.",
  "Find Mattia and play pool.",
  "Win the fight, then leave with Lucia."],"gta-6-coming-home-lucias-release-walkthrough",["s-home", "c"]],
["donnie-drop","Clean Up After Donnie","Jason","A fishing spot near Hamlet","Donnie's Drop","Donnie calls you.",[
  "Look at the package and question the fisherman.",
  "Take the boat south to the shack and deal with the men there.",
  "Take the package and leave it at Donnie's trailer."],"gta-6-clean-up-after-donnie-donnies-drop-walkthrough"],
["buck-me","Buck Me","","Fleeca Bank","Set Up Bank Account","",[
  "Talk to the teller, then follow the manager.",
  "Go home and open BuckMe on your phone.",
  "Move the welcome money into Family Savings."],"gta-6-buck-me-set-up-bank-account-walkthrough"],
["down-earth","Down to Earth","Jason and Lucia","Brian's office at the marina","Meet Brian","",[
  "Follow Brian and wash the boat.",
  "Get in the seaplane with Lucia and land beside the other boat.",
  "Fight your way out when it goes wrong.",
  "Make three drops. Land for the first two and fly past the third.",
  "Hurry home, hide the stuff in the washing machine and talk to the visitor."],"gta-6-down-to-earth-walkthrough"],
["deposit","Deposit Cash Into BuckMe","","Any ATM","","Cash on you is gone if you die or get busted.",[
  "Go to any ATM and pay in what you're carrying."],"gta-6-deposit-cash-into-buckme-walkthrough"],
["save-future","Save for the Future","","On your phone","","",[
  "Open BuckMe.",
  "Move money into Family Savings. You can't spend it after that.",
  "Aim for $5,000 before this chapter ends. It's the only money you keep."],"gta-6-save-for-the-future-walkthrough"],
["day-release","Day Release","Jason and Lucia","The Rusty Anchor","Meet Mattia & Kat","Pick up Lucia's sunglasses on the way. They're easy to miss.",[
  "Order a drink, then ride the speedboat to the yacht.",
  "Race the jet-skis and shoot the bottles. Riding with Jason helps you two get closer.",
  "Pick a dress. She wears it for the rest of the mission.",
  "Find Mattia on the lowest deck, two levels down.",
  "Go to the club, dance with Jason, then track him down.",
  "Hold his hand before you jump into the pool."],"gta-6-day-release-meet-mattia-kat-walkthrough",["s-day", "c"]],
["clear-skies","Clear Skies","Jason","Talk to Brian","Join Donnie On A Job","It opens after Down to Earth.",[
  "Fly above Pilot Pete's plane.",
  "Follow Donnie to the deal at the next airstrip and fight the bikers.",
  "Free Donnie in the hangar and keep him covered.",
  "Ride the bike to his plane and get out."],"gta-6-clear-skies-join-donnie-on-a-job-walkthrough"],
["building","Building a Life","Jason and Lucia","Jason's house","","It starts right after Clear Skies.",[
  "Help Lucia put the coffee table together.",
  "Lay the glass on top."],"gta-6-building-a-life-walkthrough"],
["swamped","Swamped","Jason","Brian's Marina, Key Lento","Meet Brian","Sell your loot to Donnie before this.",[
  "Drive Brian's truck to the camp and follow him in.",
  "Fight your way out and take the helicopter.",
  "Shoot at the men who have Lori, then switch to the boat.",
  "Get onto her boat and free her.",
  "Afterward, telling Lucia Brian's news helps you two."],"gta-6-swamped-walkthrough",["s-swamp", "c"]],
["don-gone","Don Gone","Jason","Donnie's trailer","Head to Donnie's Trailer","Search the trunk before you wreck the car. There's a one-of-a-kind revolver in it.",[
  "Take the bag from the bed.",
  "Collect his photo, flight schedule, clothes, ID and the map on the fridge.",
  "Go outside, deal with the men there and load the car.",
  "Drive out of Key Lento and stop. Search the trunk now.",
  "Then sink the car or burn it."],"gta-6-don-gone-head-to-donnies-trailer-walkthrough"],
["lost-drugs","Donnie's Lost Drugs","Jason","The swamp","","",[
  "Go to the marked searches in the swamp, one at a time.",
  "Look around each circle until you find what he hid."],"gta-6-donnies-lost-drugs-walkthrough"],
["recalibration","Recalibration","Jason","Jason's house","Talk to Lucia","Not there? Finish Donnie's Lost Drugs, sleep, then go home.",[
  "Pick up a six-pack and meet Cal at his dock.",
  "Take the boat out and catch some fish.",
  "Back at Cal's, grill three pieces.",
  "Follow Lucia outside and drive home."],"gta-6-recalibration-talk-to-lucia-walkthrough"],
["tourist","Tourist Trap","Jason and Lucia","Mattia's offer","Take Up Mattia's Offer","Finish everything under Before you go first. Cash on you is gone after this.",[
  "Go up the ramp at the visitor center and take the bag from the locker.",
  "Walk back toward the car. You can't avoid what happens next.",
  "Go inside with them and break free.",
  "As Lucia, fight your way to the pier and keep Jason covered.",
  "Get away by boat and meet Cal."],"gta-6-tourist-trap-take-up-mattias-offer-walkthrough",["s-tourist", "e"]],
["home-sweet","Home Sweet Home","Lucia","Jason's house","","Starts right after Tourist Trap. Get to the getaway car without being seen and you earn a jacket.",[
  "Look for Jason's stash inside and fight off the men who come.",
  "Get out of the house fast.",
  "Sneak out of the neighborhood, on foot or by car, and head for the hospital."],"gta-6-home-sweet-home-walkthrough"],
["discharge","Discharge Time","Jason and Lucia","The hospital","","This one closes the chapter.",[
  "Go to the second floor, find Jason and wheel him out.",
  "Switch between the two and fight your way to an ambulance.",
  "Shoot at the cars behind you until you reach the motel."],"gta-6-discharge-time-walkthrough"],
]);
chapter(2,[
["bag","What's in the Bag?","Lucia","Starlet Motel","","",[
  "Get the bag from the bathroom and open it.",
  "Pick up the statue, turn it over and read the note.",
  "Look at the hard drive too."],"gta-6-whats-in-the-bag-walkthrough"],
["nurse","Take Care of Jason","Lucia","Your motel room","Play Nurse","",[
  "Stay in the room and do what Jason needs."],"gta-6-take-care-of-jason-walkthrough"],
["overnight","Overnight Charges","Lucia","Motel reception","See Linda, The Manager","If Lucia has the necklace, Linda takes it. You get it back when you pay for the room.",[
  "Leave the room and go to reception, on your left.",
  "Talk to Linda."],"gta-6-overnight-charges-see-linda-the-manager-walkthrough"],
["moved-in","Just Moved In","Lucia","Starlet Motel","","",[
  "Go to the convenience store across from the motel.",
  "Pick up all eight things on the list. You pay as you take them.",
  "Go back to your room."],"gta-6-just-moved-in-walkthrough"],
["girls-trip","Girls' Trip","Lucia","Starlet Motel","Find Painkillers","It opens after Overnight Charges and Just Moved In.",[
  "Ask around the motel, then try Room 10.",
  "Take the pills to Jason, then go back to Vicki.",
  "Ride with her to Delights, the trailer, the boatyard and the car wash.",
  "At the car wash, pick Defuse twice and nobody has to fight.",
  "Drive Dunk home."],"gta-6-girls-trip-find-painkillers-walkthrough",["s-girls", "c"]],
["moses","Moses","Lucia","Port Gellhorn","Take A Vehicle to Moses","Bring a car without a tracker, and you can keep it.",[
  "Take a car from the main road in the middle of town, not from next to his garage.",
  "Follow Moses to the yard and scan the cars with WAiNK.",
  "Pick up the Slim Jim and use it on the Montagne XL.",
  "Respray your car and register it."],"gta-6-moses-take-a-vehicle-to-moses-walkthrough"],
["new-look","New Look","Jason and Lucia","Your motel room","","",[
  "Use the things you bought in Just Moved In to change how you look."],"gta-6-new-look-walkthrough"],
["how-look","How Do I Look?","Jason and Lucia","Port Gellhorn","","",[
  "Buy new clothes and put them on."],"gta-6-how-do-i-look-walkthrough"],
["supplier","Painkiller Supplier","Lucia","On your phone","","",[
  "Answer when Dunk calls, and call him back if you miss it.",
  "That opens Slam Dunk."],"gta-6-painkiller-supplier-walkthrough"],
["ambulance","Ambulance Chaser","Either one","Starlet Motel","Move the Ambulance","Do it as soon as it shows up, before Slam Dunk. It can disappear.",[
  "Get in the ambulance and drive it away from the motel.",
  "Leave it where the map says."],"gta-6-ambulance-chaser-move-the-ambulance-walkthrough"],
["behind","Behind on Payments","Either one","Motel reception","","",[
  "Get the money for the room together.",
  "Pay Linda. If she took the necklace, you get it back."],"gta-6-behind-on-payments-walkthrough"],
["slam-dunk","Slam Dunk","Lucia","Dunk's trailer","Find Painkillers","",[
  "Talk to Dunk and go with him to the doctor's work.",
  "Wait until it's time, then bring the doctor out.",
  "Drive to the deal and get out when it goes badly. Catch the doctor if he runs.",
  "At the airstrip, use cover and find Dunk in the middle building.",
  "Drive Dunk home and bring Jason the pills."],"gta-6-slam-dunk-walkthrough"],
["daily","Daily Driver","Lucia","Port Gellhorn","Steal the Crawler for Moses","",[
  "Go to the marked spot and find the white '82 Crawler.",
  "Use the Slim Jim so the alarm stays quiet.",
  "Drive it to Moses without wrecking it."],"gta-6-daily-driver-steal-the-crawler-for-moses-walkthrough"],
["breakfast","Breakfast Run","Lucia","Starlet Motel","Check on Jason","Jason calls after Slam Dunk.",[
  "Go back to the motel and check on Jason."],"gta-6-breakfast-run-check-on-jason-walkthrough"],
["coffee","Coffee Break","Jason and Lucia","Port Gellhorn","","This one opens a lot of side jobs.",[
  "Go with both of them and sit down for coffee.",
  "Watch your phone afterward. New people start to call."],"gta-6-coffee-break-walkthrough"],
["prepare","Prepare for Vice City","Either one","","","You need $15,000 to leave.",[
  "Earn until you have $15,000. Jobs has the best ways in this chapter.",
  "Pay it into BuckMe at an ATM."],"gta-6-prepare-for-vice-city-walkthrough"],
["delight","Afternoon Delight","Jason and Lucia","Delights","Rob Vicki's Boss","Vicki calls after Coffee Break.",[
  "As Lucia, talk to Vicki at the bar while Jason goes in the back.",
  "You decide if Jason fills in on stage.",
  "Open the safe. The code is 2008.",
  "Shake off the bikers and give Vicki the bag."],"gta-6-afternoon-delight-rob-vickis-boss-walkthrough",["s-delight", "c"]],
["checking-out","Checking Out","Jason and Lucia","Your motel room","Move to Vice City","Finish everything under Before you go first. You need $15,000.",[
  "Pick up the two cards in the motel before you start.",
  "Use the bathroom door in your room. That starts it.",
  "Get away from the motel. When it asks, jump from the bike to the car.",
  "Drive to Vice City."],"gta-6-checking-out-move-to-vice-city-walkthrough",["s-check", "e"]],
]);
chapter(3,[
["welcome","Welcome to Vice City","Jason and Lucia","Jack of Hearts, Crosstown","","",[
  "The front door won't let you in. Go around the back, where Dre'Quan meets you.",
  "Follow him through the club and go upstairs to Boobie.",
  "Drive to the Bayside apartment and park in the covered space.",
  "Go up to the second floor, apartment 201."],"gta-6-welcome-to-vice-city-walkthrough"],
["dealer","Dealer's Choice","Jason","Jack of Hearts, Crosstown","Go See Dre'Quan","The song you pick comes back in a later mission.",[
  "Listen to Dre'Quan record. Let him finish both versions and pick one.",
  "Talk to Boobie upstairs, then pick up the product.",
  "Take Pure. It goes smoothly, and the choice doesn't matter later.",
  "After the deal, a man grabs the bag. Knock him out.",
  "Drive Dre'Quan to Southside."],"gta-6-dealers-choice-go-see-drequan-walkthrough",["s-dealer", "c"]],
["dubious","Dubious Provenance","Either one","Evelyn Andrews Antiques, Capri","Visit the Antique Store","It comes in three parts, with waits between. If you turn the man down, call him back before the chapter ends.",[
  "Take the statue to the store. Give it to Halifax the first time he asks, and you get his watch.",
  "Later, go back. Climb the stairs behind the store, cross the low roof and go in by the window over the air conditioner.",
  "Search the desk drawer, then his room at the motel next door.",
  "When Evelyn calls, go to Capri and chase him down.",
  "Look through the storage container for extra loot. What you do with him doesn't change it."],"gta-6-dubious-provenance-visit-the-antique-store-walkthrough",["s-dubious", "c"]],
["mami","Mami Knows Best","Lucia","Peacock Bay","Catch Up With Mia","Do it early. What follows takes days to arrive.",[
  "Drive Mia to the house in Hamlet and look around the rooms.",
  "Throw the junk from the front lawn into the blue dumpster.",
  "Pull the mattress from the pool: hold both triggers and tap {X}. Have a gun ready.",
  "Shoot the alligator fast.",
  "When the neighbors leave, use the excavator across the street on their house and cars.",
  "Drive Mia to her office."],"gta-6-mami-knows-best-catch-up-with-mia-walkthrough"],
["kitty","Here, Kitty Kitty","Jason","La Perle","Speak with Tyrone","",[
  "Talk to Tyrone, then go to Charles's apartment in Rockridge.",
  "Pay the man at the door $20, or break in and read the receipt in the bedroom.",
  "Go to the camp in the northwest of La Perle. Break open the door on the lower floor.",
  "Chase Charles up the stairs. Use your fists on anyone in the way.",
  "Search for the bag at the end, down at street level."],"gta-6-here-kitty-kitty-speak-with-tyrone-walkthrough"],
["lorena","Send Money to Lorena","","On your phone","","",[
  "Open BuckMe and send Lorena what she asks for."],"gta-6-send-money-to-lorena-walkthrough"],
["drive","Encrypted Hard Drive","Either one","Bayside apartment","","",[
  "Go home and meet Cal about the hard drive.",
  "Brian calls after this."],"gta-6-encrypted-hard-drive-walkthrough"],
["boobie","Boobie Time","Jason","Jack of Hearts, Crosstown","Talk to Boobie","",[
  "Drive Boobie to both pickups. Honk at the second one when he says so.",
  "Drive him to the club by the river.",
  "Take the Seashark after the thieves and shoot the riders. They end up going in circles.",
  "Ride over the bag to pick it up and give it back.",
  "Drive him to the smoke shop in Little Cuba."],"gta-6-boobie-time-talk-to-boobie-walkthrough"],
["heders","Meet the Heders","Jason and Lucia","Rooftop restaurant","Meet Brian & Lori","Get dressed first, with the clothes bag in the Bayside bedroom.",[
  "Order the Surf and Turf. It's what Lucia wants.",
  "As Lucia, get the disguise from the back of the white van.",
  "At the docks, find the yellow SCOOP container on top of the middle stack. Cut it open and keep the marker in the zone.",
  "Chase the truck by motorbike, jump on, get in the car and back it out.",
  "Lose the police and deliver the car. Don't crash it."],"gta-6-meet-the-heders-walkthrough",["s-heders", "c"]],
["yasmani","Yasmani's Jewelry Jobs","Either one","Three stores around the city","Hit Richardson Jewelry","Three robberies, then sell what you took to Yasmani.",[
  "Hit Richardson Jewelry, Donovan Banks & Co and Casa de Empeño. Any order works.",
  "Wear a mask, smash the cases, then get the safe in the back.",
  "Take everything to Yasmani in Little Cuba.",
  "The Jobs tab has the clean way to do a jewelry store."],"gta-6-yasmanis-jewelry-jobs-walkthrough"],
["car-service","Car Service","Lucia","Chop shop in Salton","Steal The Car for Raul","A blocked number texts her.",[
  "Climb the white van on the north side and get onto the roof. That keeps you above the guards.",
  "The Schafter V12 is in the covered middle part, beside the office.",
  "Leave the dogs alone unless they attack.",
  "Lose the police and take the car to Leonida Auto World. It pays $3,000."],"gta-6-car-service-steal-the-car-for-raul-walkthrough"],
["lorena2","Send More Money to Lorena","","On your phone","","",[
  "Open BuckMe and send Lorena the second amount."],"gta-6-send-more-money-to-lorena-walkthrough"],
["billing","Top Billing","Jason and Lucia","Jack of Hearts, Crosstown","Watch the Real Dimez","",[
  "Go backstage and ask where they went. Follow Roxy by car until the train cuts you off.",
  "Get the food at Peewees, then go to the house party near the airport.",
  "As Lucia, go in the back. Let the dog into the yard, and Jacki leaves the door.",
  "Knock out the man in the bedroom.",
  "As Jason, open the green power box outside and cut the power.",
  "Follow Roxy out."],"gta-6-top-billing-watch-the-real-dimez-walkthrough"],
["impressions","First Impressions","Jason and Lucia","A garage on Waxman Island","Meeting with Raul","",[
  "Bring both of them. The keypad code is 2404.",
  "Drive the car to the south of Ocean Beach.",
  "As Jason, shoot tires and engines, not officers. Heal when you have to.",
  "Jump the half-open bridge, park in the lot and switch to the van.",
  "Drop Raul at Bayside. It pays $3,000."],"gta-6-first-impressions-meeting-with-raul-walkthrough"],
["crosstown","Crosstown Traffic","Jason and Lucia","Lucia: Courtyard Bar, Stockyard. Jason: La Perle boatyard","Meet Raul, or Meet Karim","",[
  "As Lucia, chase the train, get on the last car and make the man call.",
  "As Jason, take the boat with the money.",
  "As Lucia, win the fight and pull the emergency stop.",
  "On the boat, shoot the drivers and the pilot, not the hulls. There are rifles and armor in the back seats.",
  "Keep going until Karim steps in. It pays $3,000."],"gta-6-crosstown-traffic-meet-raul-walkthrough"],
["credit","Credit Check","Jason and Lucia","Raul's base, near Vice Vinyl","Meet Raul's Crew","Three small banks in a row.",[
  "Pick a mask upstairs. Take the Dye Pack Jammer, the sticky bombs and Felipe's car.",
  "Put the mask on before each bank and threaten the staff at once.",
  "First bank: wait for Karim to cut the alarm, then empty four drawers.",
  "Second bank: go in the back and get the safe code from the teller.",
  "Third bank: park facing the way out, take four drawers and go when the alarm sounds.",
  "Lose the police, go home and answer the door."],"gta-6-credit-check-meet-rauls-crew-walkthrough"],
["clonin","Clonin' Keys, Makin' Gs","Either one","Hathaway Apartments garage, Ocean Beach","Steal the Zorrusso for Randy","Get it there without a scratch for a $10,000 bonus.",[
  "Climb the wall into the garage.",
  "When Randy calls, install the Key Cloner.",
  "The Zorrusso is on the ground floor, on the east side. Clone the key in the pink zone.",
  "Drive fast to Randy's showroom, right into the garage, before the tracker fills.",
  "Look at the board for more cars he wants."],"gta-6-clonin-keys-makin-gs-steal-the-zorrusso-for-randy-walkthrough"],
["ride","Ride or Die","Jason","Dre'Quan texts you","Meet Dre'Quan","It comes about a day after Credit Check.",[
  "Drive to the Eris store. The shoes are sold out, so talk to the reseller inside.",
  "Haggle, let him walk off, then take the bag.",
  "Show the shoes to the bouncer and bring them to DWNPLY.",
  "Hold {Y} to take his keys, then honk with {R1} and follow the sound.",
  "Drive to Stockyard Speedshop. Swerve to shake the man off the hood."],"gta-6-ride-or-die-meet-drequan-walkthrough"],
["raul-next","Raul's Next Job","","Wait for Raul","","",[
  "Raul calls when he's ready. Do something else until then."],"gta-6-rauls-next-job-walkthrough"],
["sinfrontera","Sinfrontera National Bank","Lucia","The bank in Tequesta","Scope Out the Bank","No fighting in this one.",[
  "Sit at the table with Jason and turn on Focus.",
  "Hold {R1} on the cameras above the counter.",
  "Then the man in the pink suit, the two guards by the elevators, and the panel between the elevators.",
  "When Raul calls, go upstairs."],"gta-6-sinfrontera-national-bank-scope-out-the-bank-walkthrough"],
["expert","Security Expert","Jason and Lucia","Waning Sands","","Starts right after the bank. There's a luxury watch on the bedroom dresser.",[
  "Drive past the house slowly, park nearby and follow Jason around the back.",
  "Wait for the guard to leave, then go in.",
  "Open the closed bedroom door in the northeast corner.",
  "Carry Nicole out right behind Jason and put her in the trunk.",
  "Drive to the planning room in Stockyard."],"gta-6-security-expert-walkthrough"],
["slipping","Caught Slipping","Jason and Lucia","Bayside apartment","","It starts when you go home, after Boobie Time and First Impressions.",[
  "As Jason, chase the first man through the building site and search his bag.",
  "As Lucia, do the same with the second one.",
  "Drive to Big House Storage and follow Jason up."],"gta-6-caught-slipping-walkthrough"],
["planning","Heist Planning","Either one","Planning room, Stockyard","","",[
  "Go to the planning room and hear the plan."],"gta-6-heist-planning-walkthrough"],
["property","Company Property","Jason and Lucia","Skeeter's, Hamlet","Meet Brian","Save first. Every crate you lose means less time in the bank later.",[
  "Drive with Brian to the airfield south of Hamlet.",
  "When Pete lands, carry the crates to the truck in two trips.",
  "As Jason, get a rifle and a med kit in the hangar, cross the runway and take off.",
  "As Lucia, keep the police away from the truck so no crates fall off.",
  "As Jason, come down in the colorful field right of the river."],"gta-6-company-property-walkthrough"],
["safe-word","Safe Word","Either one","Stockyard lockup, with Nicole","Steal the Practice Safe","Finish the practice before the chapter ends. The safe holds a one-of-a-kind pistol.",[
  "Drive the winch truck to the mansion and go in as the pool boy.",
  "Skim the pool, do as you're told, then knock Rodney out. Turn down the rest, and Lucia likes it.",
  "Go to Gil's office on the right. The remote is in the left desk drawer.",
  "Hook the winch to the safe and pull. Drive it to Felipe's garage without hitting anyone.",
  "Practice with Nicole: drill, follow the cable to the gold ring, then hold both triggers and tap {X}.",
  "Don't break the glass, or you're locked out."],"gta-6-safe-word-steal-the-practice-safe-walkthrough",["s-safe", "c"]],
["missing-link","The Missing Link","Lucia","Sloppy Molly's, Watson Bay","Meet Andrea","Take the pistol from the photo room floor before you leave.",[
  "Go in the north door, by the bouncer in the white suit.",
  "Pose and take photos. When Monty catches on, knock him out.",
  "Pick up his pistol from the floor.",
  "As Jason, get Monty from the trunk and take him to the backyard.",
  "Hold him over the water with the crane while Raul talks. Don't dunk him all the way."],"gta-6-the-missing-link-meet-andrea-walkthrough",["s-link", "c"]],
["cooties","Cooties","Lucia","Crosstown","Shoot the Music Video","It comes a couple of days after Ride or Die.",[
  "Drive the car along the set route.",
  "When it stops, pull the man off Roxy and knock him out.",
  "Swing the bat, then paint the car: shake with {X}, spray with {R2}.",
  "Get away without a big crash, and shoot tires if you have to.",
  "Bring the car back to the studio."],"gta-6-cooties-shoot-the-music-video-walkthrough"],
["charges","Hidden Charges","Jason and Lucia","Planning room, Stockyard","Meet at the Planning Room","Each tower gives you more time in the bank.",[
  "Bring both of them. Then you can switch rooftops instead of walking back.",
  "Drive the van to the garage downtown.",
  "East tower: through the lobby by the helipad, elevator to the roof, across the walkway.",
  "South tower: past the pool, elevator, then the ladder.",
  "West tower: north door of the building site, elevator, then the ladder by the gray tower.",
  "You're not allowed in there, so be quick."],"gta-6-hidden-charges-walkthrough",["s-charges", "c"]],
["bricked","Bricked Up","Jason and Lucia","Venture Apartments, Rockridge","Return to the Apartment","Take the red bag in the first room. It holds $3,500.",[
  "Park outside the red area and ask for Raymond in the lobby.",
  "Knock on the red door upstairs. Grab the red bag at the end of the table.",
  "Work your way down and pick up better guns on the way. If the elevator sticks, press {X}.",
  "On the second floor, follow Raymond and help Lucia out the window.",
  "Get a car from the south lot, pick up Jason and lose the police.",
  "Meet Boobie at the Jack of Hearts."],"gta-6-bricked-up-return-to-the-apartment-walkthrough"],
["real-estate","South Leonida Real Estate","Lucia","Mia's office, Hamlet","Meet Mia","It comes late, days after Mami Knows Best. Bring more than a pistol.",[
  "Read the note on the door, then drive to the house.",
  "Follow their car from far enough back that the arrow stays white.",
  "Stop before the van in the alley and use the south door.",
  "Drive to the three properties.",
  "At the third one, use cover and pick up the guns they drop.",
  "Inside, wait for a clear shot, then take it."],"gta-6-south-leonida-real-estate-meet-mia-walkthrough"],
["cartel","The Cartel Heist","Jason and Lucia","Planning room, Stockyard","Start the Heist","Finish everything under Before you go first. It ends the chapter.",[
  "Set off the tower charges. That starts the clock.",
  "On Karim's signal, knock out a guard and gather everyone in the middle of the lobby.",
  "As Lucia, go to the security room. As Jason, hold them off and secure the roof terminal.",
  "As Lucia, crack the vault like you practiced. Bag the cash in the middle first.",
  "When the police come, use the truck's smoke, then take the armored truck from the loading bay.",
  "Catch up with the bus, pull up on its left side and switch over."],"gta-6-the-cartel-heist-walkthrough",["s-cartel", "e"]],
]);
chapter(4,[
["ocean","Ocean Beach","Jason and Lucia","Bayside apartment, then the Y Hotel","","",[
  "Go back to Bayside, then drive to the Y Hotel.",
  "Meet Valentina and Santino in the lobby.",
  "Take the elevator to the 7th floor. Your room is 701, at the far end.",
  "Take two glasses from the counter and bring Lucia one on the balcony."],"gta-6-ocean-beach-walkthrough"],
["another-life","Another Life","Lucia","Starts on its own","","",[
  "Pick up the phone, then get Tomás from the crib.",
  "Calm him down, turn on the radio and dance."],"gta-6-another-life-walkthrough"],
["pool-day","Pool Day","Jason and Lucia","The Y Hotel","","This one can be missed, so do it when it shows up.",[
  "Get Lucia's drink.",
  "Go down to the beach with her."],"gta-6-pool-day-walkthrough"],
["company-cars","Company Cars","Jason and Lucia","The Y Hotel lobby","Speak to the Concierge","",[
  "Talk to Santino and ride to the dealership.",
  "Pick a car for Jason, then one for Lucia. You don't pay.",
  "Race back to the hotel. Damage doesn't matter."],"gta-6-company-cars-speak-to-the-concierge-walkthrough"],
["lawyer-up","Lawyer Up","Jason and Lucia","Lucretia Law Group, Downtown","Meet Abe Gonzalez","Valentina calls after Pool Day.",[
  "Talk to the receptionist, then find Sandy near the back stairs.",
  "Go up to Abe's office. You don't pay yet."],"gta-6-lawyer-up-meet-abe-gonzalez-walkthrough"],
["heavy","Heavy Lifting","Jason and Lucia","Raul calls","Bring Raul the Hard Drive","",[
  "Get the hard drive from the storage building.",
  "Take it to Raul's houseboat in Leonard County and steer the boat to the gym.",
  "As Lucia, search Raina's backpack in the locker room.",
  "Use the machines when it asks. Trap Nate in the tanning room, search his bag and read his messages.",
  "Follow the bodybuilders at night. Keep the marker white."],"gta-6-heavy-lifting-bring-raul-the-hard-drive-walkthrough"],
["party-hard","Party Hard","Jason and Lucia","The airport","Work Personal Security","Save first. It ends in a firefight.",[
  "Pick up Andrés, stop in Little Cuba, then drive to his office Downtown.",
  "Clear the floor and find the radio. Lucia has no spare ammo for the silenced pistol, so aim well.",
  "Move through the stairs and the vent as each of them.",
  "As Jason, get to the helicopter and pull Andrés in."],"gta-6-party-hard-work-personal-security-walkthrough"],
["abe-fee","Pay Abe's Fee","","On your phone","","If the story stops, check this. It has no marker.",[
  "Open BuckMe and pay Abe. Guides say it's $75,000.",
  "You can also find it on the map, under Story."],"gta-6-pay-abes-fee-walkthrough"],
["photo","Photo/Shoot","Jason and Lucia","A rooftop","Shoot a Promo","It comes after Party Hard.",[
  "As Lucia, take photos of the Dimez from the helicopter.",
  "As Jason, follow Dre'Quan's car from the air.",
  "As Lucia, chase on the bike and deal with the men under the highway.",
  "Free Dre'Quan in the alley."],"gta-6-photoshoot-shoot-a-promo-walkthrough"],
["gainz","Making Gainz","Lucia","Raul's planning room","Raul's Plan","It comes a couple of days after Heavy Lifting.",[
  "At the gym, follow Nate through the workouts.",
  "You can turn down what he offers.",
  "Leave, find Jason, then drive to Raul's room and use the intercom."],"gta-6-making-gainz-walkthrough",["s-gainz", "c"]],
["gear","Blood Sweat and Gear","Lucia","Ajax Gym","Work Out","",[
  "Do the workouts with the crew.",
  "Talk to the others if you like, then leave the gym."],"gta-6-blood-sweat-and-gear-work-out-walkthrough"],
["baggage","Too Much Baggage","Jason","The airport","Scope Out the Airport","It opens after Making Gainz.",[
  "Meet Andrea, then follow Omar through the interview.",
  "Look at the white outlines through the glasses until they turn green.",
  "Hook up the carts and drive to the plane. When you throw a suitcase, let go just before the target.",
  "Put the cloner behind the toilet by the security office, then go back to Omar."],"gta-6-too-much-baggage-scope-out-the-airport-walkthrough"],
["watch-it","Watch It","Jason","Dre'Quan calls","Meet Dre'Quan","",[
  "Stay with Dre'Quan at the first stop.",
  "Pick an outfit and drive him to the venue.",
  "Go in and talk to Royce."],"gta-6-watch-it-walkthrough"],
["amateur","Amateur Hour","Lucia","Ajax Gym","Workout","",[
  "Hear Cisco out by the deadlift platform and send the message he asks for.",
  "Change at the locker and leave by the back door.",
  "Drive him there and wait on the bench for the cue.",
  "Chase the van and shoot its tires.",
  "Drive Cisco back."],"gta-6-amateur-hour-walkthrough"],
["call-nate","Call Nate","Lucia","On your phone","","",[
  "Call Nate, or pick up when he calls."],"gta-6-call-nate-walkthrough"],
["injections","Cash Injections","Lucia","Ajax Gym","Hang Out With Nate","",[
  "Open the trunk for the package when it asks, then knock the gun away.",
  "Follow the stolen car to the motel. Don't shoot the driver, just stay close.",
  "Clear the motel, take the car back and go before the police close in."],"gta-6-cash-injections-hang-out-with-nate-walkthrough"],
["dirty","Dirty Work","Jason and Lucia","Planning room","Deal with Raina","",[
  "As Jason, meet Raina at the Velvet Palm Motel.",
  "As Lucia, go to the spot across from the window and use binoculars.",
  "As Jason, open the window.",
  "As Lucia, take several photos while you can see him.",
  "Meet up in the alley."],"gta-6-dirty-work-deal-with-raina-walkthrough"],
["nate-touch","Nate Will Be in Touch","Lucia","Wait for Nate","Help Kordell's Crew","",[
  "Nothing to do yet. Play something else until Nate calls."],"gta-6-nate-will-be-in-touch-walkthrough"],
["babysitting","Adventures in Babysitting","Jason","Starfish Island","Work Security for Andrés","",[
  "Pick Andrés up and take him to The Vault.",
  "Get his drink order right, then find him in the bathroom.",
  "Stay close, clear the rooms and get to the helipad.",
  "Watch your health when you shoot from the sunroof."],"gta-6-adventures-in-babysitting-work-security-for-andres-walkthrough"],
["rafa","Rafa's Kidnapping","Jason","Wait for the call","","",[
  "The next step comes by phone. Play something else until Andrés calls."],"gta-6-rafas-kidnapping-walkthrough"],
["evidence","Fresh Evidence","Jason","Jack of Hearts, Crosstown","Meet Dre'Quan","",[
  "Drive to the mansion on Starfish Island and sneak in at night.",
  "Stay away from the tiger, or lure it off, and get a key card.",
  "Solve the mural in the basement and copy the files.",
  "Get away by speedboat. It pays $10,000."],"gta-6-fresh-evidence-walkthrough"],
["childs-play","Child's Play","Jason and Lucia","Andrés's office, Downtown","Rescue Rafa from Kidnappers","",[
  "Go to the compound and find Rafa.",
  "Get him to the cars.",
  "Chase Gustavo onto the tracks and pull Rafa out. It pays $30,000."],"gta-6-childs-play-rescue-rafa-from-kidnappers-walkthrough"],
["power-play","Power Play","Lucia","Kordell's base, Salton","Help Kordell's Crew","Play Bad Driver! before this if you have it. It goes away.",[
  "Help set up the armored truck job.",
  "As Jason, get into the room with the gym gear and photograph the airport plans.",
  "Get in the car that's waiting and lose the police. It pays $40,000."],"gta-6-power-play-help-kordells-crew-walkthrough"],
["surveillance","Close Surveillance","Jason","Meet Karim","Spy on the Bodybuilders","",[
  "Fly the drone to The Calique and find Nate and Francisco.",
  "Follow them to apartment 405 and plant the cameras.",
  "Watch, then bring the drone back for a bonus."],"gta-6-close-surveillance-spy-on-the-bodybuilders-walkthrough"],
["delivery","Delivery Method","Jason","Meet Andrea","Help Andrea","",[
  "Go through the airport gate as a food delivery.",
  "In the TSS office, use the computers to change the wine check and take the flash drive.",
  "Stay unseen for a bonus. If you get stuck, set off the fire alarm."],"gta-6-delivery-method-help-andrea-walkthrough"],
["team","Team Building","Lucia","Ajax Gym","Meet Kordell","",[
  "Ride with Kordell to the warehouse.",
  "In the cage, wait for them to miss, then hit back.",
  "Drive Kordell to the bar by the river to meet Raul."],"gta-6-team-building-meet-kordell-walkthrough"],
["catered","Fully Catered","Either one","Catering depot at the airport","Steal a Catering Truck","",[
  "Go in over the roof.",
  "Open the truck with the Slim Jim and drive it to the drop-off.",
  "Pack the fake cash in the planning room."],"gta-6-fully-catered-steal-a-catering-truck-walkthrough"],
["plans","Heist Plans in Place","","Wait for Raul","","",[
  "The plan is set. Finish Headliners, and the heist opens."],"gta-6-heist-plans-in-place-walkthrough"],
["headliners","Headliners","Jason and Lucia","VYB","Help With The Launch Party","The heist needs this one done.",[
  "As Lucia, run the DJ booth. As Jason, handle the guest list.",
  "Who you seat changes what you get paid.",
  "Win the fight and free the Dimez."],"gta-6-headliners-help-with-the-launch-party-walkthrough"],
["vcia","VCIA Takedown","Jason and Lucia","Planning room, Stockyard","Start the Airport Heist","Take the machine gun before you get in the van.",[
  "Knock out Janice, get the wine crate to the vault and open the gates.",
  "As Jason, reach the network terminal. You have five minutes.",
  "As Lucia, open the vault.",
  "Load the bags, chase the plane and get on.",
  "Win the fight and bring the plane down in the bay. It pays $250,000."],"gta-6-vcia-takedown-walkthrough",["s-vcia", "c"]],
["loose-ends","Tie Up Loose Ends","","Free time","","",[
  "Nothing to do but wait. Good time for side jobs."],"gta-6-tie-up-loose-ends-walkthrough"],
["valentina","Call Valentina Back","","On your phone","","",[
  "Call Valentina. It moves the story along."],"gta-6-call-valentina-back-walkthrough"],
["sunset","Sunset","Jason and Lucia","Front desk of the Y Hotel","Stop by the Front Desk","Finish everything under Before you go first, and bank your cash.",[
  "Pick up the note at the front desk. That starts it.",
  "Go to the houseboat at Ocean Beach Marina and find Raul.",
  "Get out by boat and stop the boats and the helicopter behind you."],"gta-6-sunset-stop-by-the-front-desk-walkthrough",["s-sunset", "e"]],
["from-zero","Starting From Zero","Jason and Lucia","Starts on its own","","This one closes the chapter.",[
  "Leave the junkyard and get to Aqua Stadium without being seen.",
  "Drive to Big House Storage in Crosstown, then to a hotel.",
  "Go up to the penthouse for the meeting."],"gta-6-starting-from-zero-walkthrough"],
]);
chapter(5,[
["bird","Bird in the Hand","Jason and Lucia","Starts on its own","","",[
  "Change clothes, then meet Giorgio in the gym.",
  "Fly to the base. As Lucia, look at the marked spots through binoculars.",
  "As Jason, fly to the bridge, then parachute to the boat.",
  "At night, follow Vinny through the sewer into the base. Use night vision.",
  "Sneak to the hangar and climb to the roof hatch. Unseen earns a bonus.",
  "As Lucia, open the hangar doors and get in the helicopter. Shoot down both jets."],"gta-6-bird-in-the-hand-walkthrough"],
["liberties","Taking Liberties","Jason","The penthouse","","",[
  "Go to the room next to the gym.",
  "Follow Giorgio to his office."],"gta-6-taking-liberties-walkthrough"],
["doggie","Doggie Bag","Lucia","The penthouse balcony, by the pool","Meet Vinny","",[
  "Go in through the garage and take the hall on the left. The blue storage door has some cash behind it.",
  "Knock out the worker, wait for the guards to move and get on the ship.",
  "Take the elevator to the top deck and find Rocco near the pool at the back.",
  "Give him the biscuit and pick him up when he's asleep.",
  "Carry him to the helicopter at the far end."],"gta-6-doggie-bag-meet-vinny-walkthrough"],
["vc-baby","VC Baby","Jason and Lucia","The penthouse sofas","Talk to Mattia","Save first. If you say no, it ends right there.",[
  "Follow Mattia to the elevator and decide if you'll help.",
  "As Lucia, keep Dardan busy, then take his key from the couch.",
  "Pick a fast car you can handle.",
  "You have just under four minutes to get to the hospital in the northeast.",
  "Go in with Mattia."],"gta-6-vc-baby-talk-to-mattia-walkthrough"],
["savage","Operation Savage Glory","Jason and Lucia","The penthouse","","It opens after Doggie Bag and VC Baby. Save first.",[
  "As Lucia, tie up at the bridge and put charges on both pillars. Go slowly.",
  "As Jason, clear the ship's deck with the sniper rifle, then cover Rocco and plant the charges.",
  "As Lucia, take the control room, raise the bridge, then swim through the tunnel.",
  "Cross the offices and open the shutter.",
  "Defend the cargo from the road, then keep Kevin safe.",
  "Hang on under the helicopter and shoot until the delivery is done. It pays $50,000."],"gta-6-operation-savage-glory-walkthrough"],
["honest-abe","Honest Abe","Jason and Lucia","Abe's office, Downtown","Negotiate a Deal with Abe","It starts the first time you leave the penthouse.",[
  "Drive to Abe's office and sit through the meeting."],"gta-6-honest-abe-negotiate-a-deal-with-abe-walkthrough"],
["unfinished","Unfinished Business","","Free time","","Your last long stretch of free time before the ending.",[
  "Do what you still want to do. Strangers and Finds show what's left."],"gta-6-unfinished-business-walkthrough"],
["abe-fee2","Pay Abe's Fee","","On your phone","","The ending waits for this.",[
  "Open BuckMe and send $150,000 to Lucretia Law Group.",
  "It can't come out of Family Savings."],"gta-6-pay-abes-fee-walkthrough-chapter-5"],
["custody","Protective Custody","Jason and Lucia","Abe's office, Downtown","Meet with Abe","There's no free time after this until the credits.",[
  "As Lucia, sink the 8-ball by bouncing off three cushions.",
  "As Jason, make the drop on the bench in the southeast corner of the plaza.",
  "As Lucia, break free, take the rifle and fight your way out. Ride south to the precinct.",
  "As Jason, get out with Fitzroy, block the door and reach the armory.",
  "Clear the way to the warehouse. Look in car trunks for supplies.",
  "At the end, wait about a minute if you want to see both choices."],"gta-6-protective-custody-walkthrough",["s-abe", "e"]],
["end-road","The End of the Road","Jason and Lucia","Starts on its own","","",[
  "Take guns, armor and explosives, then leave the marked area.",
  "As Lucia, use the helicopter's gun on the balconies.",
  "As Jason, get to the office, plug in the gear, then get the hard drive one floor up.",
  "As Lucia, jump from the crane into the building.",
  "As Jason, climb down the elevator shaft, clear the garage and pull her out.",
  "Get away by car and drive south. You make one last choice."],"gta-6-the-end-of-the-road-walkthrough"],
]);
