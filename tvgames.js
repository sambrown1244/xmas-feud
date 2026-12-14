/* Content for the TV versions of Kabloom and Krillion.
   Kabloom: a theme with 7 questions; each has a list of accepted answers. The host can accept others.
   Krillion: word-association prompts; answers are rated obvious (10), good (30) or deep cut (60).
   A sensible answer that isn't listed can be accepted by the host for 50. */
window.KAB_THEMES = [
  ['U.S. States', [
    ['A state that borders Arkansas', 'Missouri, Tennessee, Mississippi, Louisiana, Texas, Oklahoma'],
    ['A state on the Pacific Ocean', 'California, Oregon, Washington, Alaska, Hawaii'],
    ['A state whose name starts with "New"', 'New York, New Jersey, New Mexico, New Hampshire'],
    ['A state with an SEC school', 'Alabama, Arkansas, Florida, Georgia, Kentucky, Louisiana, Mississippi, Missouri, Oklahoma, South Carolina, Tennessee, Texas'],
    ['A one-word state name that ends in "a"', 'Alabama, Alaska, Arizona, California, Florida, Georgia, Indiana, Iowa, Louisiana, Minnesota, Montana, Nebraska, Nevada, Oklahoma, Pennsylvania, Virginia'],
    ['A state with an NBA team', 'Arizona, California, Colorado, Florida, Georgia, Illinois, Indiana, Louisiana, Massachusetts, Michigan, Minnesota, New York, North Carolina, Ohio, Oklahoma, Oregon, Pennsylvania, Tennessee, Texas, Utah, Wisconsin'],
    ['A state the Mississippi River touches', 'Minnesota, Wisconsin, Iowa, Illinois, Missouri, Kentucky, Tennessee, Arkansas, Mississippi, Louisiana']]],
  ['NFL', [
    ['A team with a bird mascot', 'Cardinals, Falcons, Ravens, Eagles, Seahawks'],
    ['A team in Florida', 'Dolphins, Buccaneers, Jaguars'],
    ['A team in the NFC North', 'Bears, Lions, Packers, Vikings'],
    ['A team named after a big cat', 'Bengals, Jaguars, Lions, Panthers'],
    ['A team in the AFC West', 'Broncos, Chiefs, Raiders, Chargers'],
    ['A team with "New" in its city name', 'Giants, Jets, Patriots, Saints'],
    ['A team that has won a Super Bowl', 'Packers, Chiefs, Jets, Colts, Cowboys, Dolphins, Steelers, Raiders, 49ers, Commanders, Redskins, Bears, Giants, Broncos, Rams, Ravens, Buccaneers, Patriots, Saints, Seahawks, Eagles']]],
  ['Fast Food', [
    ['A burger chain', "McDonald's, Burger King, Wendy's, Whataburger, In-N-Out, Five Guys, Sonic, Culver's, Shake Shack, Carl's Jr., Hardee's, Jack in the Box, White Castle, Steak 'n Shake, Checkers, Rally's, Smashburger, Freddy's"],
    ['A chicken chain', "Chick-fil-A, KFC, Popeyes, Raising Cane's, Zaxby's, Church's, Bojangles, Wingstop, Buffalo Wild Wings, Slim Chickens, Dave's Hot Chicken, El Pollo Loco"],
    ['A pizza chain', "Domino's, Pizza Hut, Papa John's, Little Caesars, Marco's, Papa Murphy's, CiCi's, Hungry Howie's, Sbarro, MOD Pizza, Blaze Pizza"],
    ['A Mexican chain', "Taco Bell, Chipotle, Qdoba, Moe's, Taco Bueno, Del Taco, Taco Cabana, Taco John's, El Pollo Loco, Baja Fresh, Torchy's"],
    ['A sandwich chain', "Subway, Jimmy John's, Jersey Mike's, Firehouse Subs, Potbelly, Quiznos, Arby's, Which Wich, Schlotzsky's, Panera"],
    ['A breakfast chain', 'IHOP, Waffle House, Denny\'s, Cracker Barrel, First Watch, Bob Evans, Huddle House, Perkins'],
    ['A coffee or donut chain', "Starbucks, Dunkin', Krispy Kreme, Tim Hortons, Dutch Bros, Scooter's Coffee, 7 Brew, Shipley, Caribou Coffee"]]],
  ['Christmas', [
    ["One of Santa's reindeer", 'Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen, Rudolph'],
    ['A gift from "The Twelve Days of Christmas"', 'Partridge in a pear tree, Turtle doves, French hens, Calling birds, Golden rings, Geese a-laying, Swans a-swimming, Maids a-milking, Ladies dancing, Lords a-leaping, Pipers piping, Drummers drumming'],
    ['A character from Home Alone', 'Kevin, Harry, Marv, Buzz, Kate, Peter, Old Man Marley, Fuller, Uncle Frank'],
    ['Something you hang on a Christmas tree', 'Ornaments, Lights, Tinsel, Star, Angel, Garland, Candy canes, Popcorn, Ribbon, Bows, Icicles, Bells'],
    ['A Christmas movie', "Elf, Home Alone, The Polar Express, Christmas Vacation, A Christmas Story, The Grinch, It's a Wonderful Life, Miracle on 34th Street, The Santa Clause, Die Hard, Jingle All the Way, Love Actually, Scrooged, Four Christmases, Krampus, Gremlins, The Holiday, Arthur Christmas, Klaus, Fred Claus, Bad Santa, Deck the Halls, The Nightmare Before Christmas"],
    ['A Christmas song', "Jingle Bells, Silent Night, Last Christmas, All I Want for Christmas Is You, Rudolph the Red-Nosed Reindeer, Frosty the Snowman, White Christmas, Feliz Navidad, Jingle Bell Rock, Rockin' Around the Christmas Tree, Let It Snow, Deck the Halls, Joy to the World, Silver Bells, Santa Baby, Here Comes Santa Claus, The Christmas Song, Little Drummer Boy, Holly Jolly Christmas, O Holy Night, Blue Christmas, Mele Kalikimaka"],
    ['Something you find in a stocking', 'Candy, Oranges, Socks, Gift cards, Coal, Toys, Chocolate, Candy canes, Money, Cash, Gum, Lip balm, Batteries']]],
  ['Countries', [
    ['A country in South America', 'Argentina, Bolivia, Brazil, Chile, Colombia, Ecuador, Guyana, Paraguay, Peru, Suriname, Uruguay, Venezuela'],
    ['A country that borders the United States', 'Canada, Mexico'],
    ['A Nordic country', 'Norway, Sweden, Denmark, Finland, Iceland'],
    ['A G7 country', 'United States, USA, Canada, United Kingdom, UK, England, France, Germany, Italy, Japan'],
    ['A Spanish-speaking country', 'Mexico, Spain, Argentina, Colombia, Peru, Venezuela, Chile, Ecuador, Guatemala, Cuba, Bolivia, Dominican Republic, Honduras, Paraguay, El Salvador, Nicaragua, Costa Rica, Panama, Uruguay, Equatorial Guinea'],
    ['A country that has hosted the Olympics', 'United States, USA, United Kingdom, UK, England, France, Greece, Japan, China, Australia, Canada, Germany, Italy, Spain, South Korea, Russia, Mexico, Brazil, Sweden, Netherlands, Belgium, Finland, Norway, Austria, Switzerland'],
    ['An island country', 'Japan, United Kingdom, UK, Ireland, Iceland, Madagascar, Philippines, Indonesia, New Zealand, Cuba, Jamaica, Sri Lanka, Taiwan, Australia, Bahamas, Fiji, Malta, Cyprus, Singapore, Haiti, Dominican Republic, Barbados, Trinidad and Tobago, Bahrain, Maldives']]]
].map(([n, qs]) => ({ n, qs: qs.map(([q, a]) => ({ q, a: a.split(/\s*,\s*/) })) }));

window.KRIL_PROMPTS = [
  ['Ocean', 'water, sea, waves, fish, beach, blue, salt | shark, whale, boat, surf, sand, tide, swim, deep, dolphin | titanic, coral, reef, kraken, poseidon, pirate, nemo, jellyfish, submarine, octopus, current, seaweed, lighthouse'],
  ['Christmas', 'santa, tree, presents, gifts, snow, jesus | reindeer, lights, stockings, elf, cookies, ornaments, candy cane, december, carols | eggnog, grinch, mistletoe, nutcracker, fruitcake, scrooge, poinsettia, tinsel, wreath, yule log, rudolph, north pole, chimney, ugly sweater'],
  ['Pizza', 'cheese, pepperoni, sauce, crust, italy | dominos, pizza hut, slice, delivery, oven, dough, tomato | anchovies, pineapple, calzone, stromboli, ninja turtles, mozzarella, margherita, deep dish, chicago, oregano, sausage, papa johns'],
  ['Football', 'touchdown, nfl, ball, quarterback, super bowl | helmet, field, tackle, razorbacks, sunday, tailgate, coach, referee | pigskin, end zone, fumble, interception, punt, hail mary, goalpost, lambeau, madden, cheerleaders, first down, blitz'],
  ['Winter', 'snow, cold, ice, christmas | snowman, sledding, coat, skiing, december, hot chocolate, fireplace | frostbite, icicle, blizzard, solstice, hibernation, mittens, snowflake, frost, olaf, penguin, igloo, shovel, scarf'],
  ['Dog', 'cat, puppy, bark, pet, bone | leash, walk, fetch, tail, collar, beagle, lab, golden retriever | kibble, fleas, vet, dog park, scooby doo, snoopy, clifford, paw, whistle, frisbee, mailman, howl'],
  ['Money', 'cash, dollar, rich, bank | wallet, coins, credit card, job, taxes, savings, gold, bills | venmo, stocks, bitcoin, mint, inflation, mortgage, loan, checks, interest, atm, piggy bank, budget, greed, payday'],
  ['Car', 'drive, road, wheels, gas, truck | engine, keys, ford, tires, license, traffic, toyota, honda | carburetor, transmission, oil change, brake pads, mechanic, nascar, cruise control, road trip, highway, dealership, mustang, muffler'],
  ['Movie', 'popcorn, theater, film, actor, hollywood | netflix, ticket, screen, director, oscar, trailer, cinema | imax, credits, blockbuster, spielberg, tarantino, sequel, premiere, matinee, red carpet, box office, projector, soundtrack'],
  ['School', 'teacher, class, homework, books, student | test, college, pencil, bus, principal, grades, lunch, recess | detention, syllabus, tuition, diploma, locker, valedictorian, chalkboard, hall pass, cafeteria, dean, thesis, finals'],
  ['Beach', 'sand, ocean, sun, waves, swim | towel, sunscreen, vacation, umbrella, shells, surf, bikini, tan | lifeguard, pier, boardwalk, sandcastle, seagull, cabana, flip flops, crab, sunburn, volleyball, margarita, cooler'],
  ['Coffee', 'starbucks, caffeine, morning, cup, bean | latte, espresso, mug, energy, cream, sugar, barista, iced coffee | frappuccino, french press, decaf, keurig, dunkin, mocha, cappuccino, jitters, roast, brew, grinder, java'],
  ['Hospital', 'doctor, nurse, sick, emergency, patient | ambulance, surgery, bed, er, medicine, scrubs, hurt | stethoscope, gurney, iv, x-ray, waiting room, greys anatomy, icu, stitches, pharmacy, wheelchair, maternity'],
  ['Fire', 'hot, burn, flame, smoke, red | firetruck, firefighter, campfire, wood, match, lighter, fireplace, heat | smores, arson, extinguisher, ember, bonfire, dalmatian, hydrant, kindling, lava, dragon, phoenix, wildfire, marshmallows'],
  ['Music', 'song, singing, band, radio, concert | guitar, drums, piano, spotify, lyrics, headphones, dance, rap, country | grammys, vinyl, karaoke, metronome, conductor, orchestra, playlist, beat, bass, chorus, festival, record'],
  ['Space', 'stars, moon, nasa, planets, astronaut | rocket, galaxy, sun, mars, alien, earth, black hole | spacex, telescope, gravity, orbit, comet, meteor, saturn, nebula, star wars, milky way, space station, apollo'],
  ['Thanksgiving', 'turkey, family, food, november | stuffing, pie, football, parade, thankful, mashed potatoes, gravy | pilgrims, cranberry sauce, macys, black friday, leftovers, nap, wishbone, cornucopia, pumpkin pie, yams, casserole'],
  ['Halloween', 'candy, costume, pumpkin, scary, october | trick or treat, ghost, witch, skeleton, haunted house, jack o lantern, spider | vampire, zombie, werewolf, michael myers, candy corn, cauldron, broom, full moon, graveyard, mummy, frankenstein'],
  ['Gym', 'workout, weights, exercise, muscles | treadmill, protein, bench press, gains, sweat, cardio, trainer | creatine, squat rack, leg day, pre workout, deadlift, dumbbells, mirror selfie, planet fitness, locker room, yoga, spin class, kettlebell'],
  ['Baseball', 'bat, ball, glove, home run, mlb | pitcher, diamond, base, strike, cubs, yankees, world series, hot dog | seventh inning stretch, bullpen, dugout, shortstop, grand slam, curveball, mound, peanuts, cracker jack, umpire, fenway, wrigley'],
  ['Taco', 'mexican, taco bell, shell, meat, cheese | tuesday, salsa, lettuce, tortilla, beef, guacamole, sour cream | carnitas, al pastor, cilantro, lime, taco truck, barbacoa, pico de gallo, hot sauce, chalupa, crunchwrap, fiesta']
].map(([p, s]) => ({ p, tiers: s.split('|').map(t => t.split(',').map(w => w.trim()).filter(Boolean)) }));
