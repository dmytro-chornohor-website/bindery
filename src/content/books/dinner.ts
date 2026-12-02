import type { SourceBook } from "@/lib/book";

export const dinner: SourceBook = {
  id: "dinner",
  genre: "guide",
  idea: "Healthy weeknight dinners for busy families — quick, cheap and kid-approved",
  kicker: "A weeknight guide",
  defaultMood: "warm",
  coverArt: "/images/art-dinner-1.jpg",
  defaults: {
    audience: "Busy parents with young kids",
    outcome: "cook a healthy dinner in 20 minutes",
  },
  titleOptions: [
    { title: "Dinner in Twenty", subtitle: "Healthy meals for busy parents" },
    { title: "The Weeknight Table", subtitle: "Family dinners without the 6 pm panic" },
    { title: "Fast, Fresh, Fed", subtitle: "Real food on busy weeknights" },
    { title: "Twenty-Minute Family", subtitle: "Simple dinners kids actually eat" },
    { title: "What's for Dinner?", subtitle: "An answer for every weeknight" },
    { title: "The Six O'Clock Fix", subtitle: "Quick, cheap dinners the whole family will eat" },
    { title: "Small Kitchen, Full Plates", subtitle: "Healthy family cooking on a budget" },
  ],
  chapters: [
    {
      id: "twenty-minutes",
      image: "/images/ch-dinner-twenty-minutes.jpg",
      title: "Why twenty minutes is enough",
      summary: "Fewer decisions at six o'clock",
      icon: "clock",
      blocks: [
        {
          type: "p",
          text: "Ask a tired parent why dinner takes so long and they will rarely blame the cooking. Pasta boils in ten minutes. Eggs scramble in three. A tray of chopped vegetables roasts in twenty while you do something else. The slow part comes earlier: standing at the fridge, deciding what to make, discovering there is no onion, then deciding all over again.",
        },
        {
          type: "p",
          text: "This book is built on a simple claim. A healthy family dinner, the kind with a vegetable, some protein and something filling, fits inside twenty minutes on most nights. Not every night, and not every dish. But often enough that takeout becomes a treat again instead of a rescue plan.",
        },
        { type: "h", text: "Where the time actually goes" },
        {
          type: "p",
          text: "Time yourself once on an ordinary weeknight. Most people find that the hands-on cooking takes ten or twelve minutes. The rest disappears into small delays: hunting for the pan that's still in the dishwasher, reading a recipe twice, running to the store for one missing thing. Each delay is minor. Together they turn a quick meal into a forty-minute ordeal, and they land exactly when the kids are hungriest and your patience is thinnest.",
        },
        {
          type: "p",
          text: "Cutting those delays matters more than cooking faster. You don't need knife skills or a better stove. You need a few things in place before six o'clock:",
        },
        {
          type: "list",
          items: [
            "A pantry stocked with the same dependable basics every week",
            "A handful of sauces you can make without looking anything up",
            "A rough idea of tonight's dinner, decided earlier in the day",
            "One big pan and one pot, clean and within reach",
          ],
        },
        {
          type: "p",
          text: "None of this is a strict system. It's closer to a habit. Once the pantry is steady and the sauces live in your head, dinner becomes a matter of picking a base, a protein and a vegetable, then putting a sauce on top. The choice takes a minute because you made most of the decisions days ago.",
        },
        { type: "quote", text: "The slow part of dinner is not the cooking. It's the deciding." },
        {
          type: "p",
          text: "What counts as healthy here is deliberately plain. Half the plate is vegetables, fresh or frozen. A quarter is protein: eggs, beans, chicken thighs, canned fish, tofu. A quarter is something filling like rice, pasta, potatoes or bread. Frozen peas are as good as fresh ones for this. A rotisserie chicken counts. Nobody is grading you.",
        },
        {
          type: "p",
          text: "The chapters ahead take each piece in turn: the pantry, the sauces, the one-pan dinners that spare you a sink full of dishes, and finally a two-week plan you can start tonight with whatever is already in your kitchen.",
        },
        {
          type: "tip",
          title: "Decide at breakfast",
          text: "Pick tonight's dinner while the coffee brews. Say it out loud to someone else in the house. It sticks better, and it gives you all day to notice a missing ingredient.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "6:00 Fill a pot with water and set it on high. 6:03 Slice two zucchini and start them in a pan with olive oil and a crushed garlic clove. 6:09 The water boils; add 12 ounces of pasta. 6:18 Stir a drained can of tuna and the juice of half a lemon into the zucchini. 6:20 Drain the pasta, toss everything together, grate cheese on top. One pot, one pan, dinner on the table.",
      },
      simplerOpening:
        "Dinner rarely takes long because of the cooking. Pasta takes ten minutes. Eggs take three. The slow part is deciding what to make, then finding out something is missing.",
    },
    {
      id: "three-shelf-pantry",
      image: "/images/ch-dinner-three-shelf-pantry.jpg",
      title: "The three-shelf pantry",
      summary: "Stock once, cook all week",
      icon: "home",
      blocks: [
        {
          type: "p",
          text: "Most weeknight cooking fails before the stove is even on. It fails at six o'clock, in front of an open fridge, when a tired parent has to invent dinner from scratch. The fix is not a better recipe. It is a shorter list of decisions.",
        },
        {
          type: "image",
          src: "/images/chapter-pantry.jpg",
          alt: "Pantry shelves stocked with jars of rice and pasta, canned tomatoes, oils and spices",
        },
        {
          type: "p",
          text: "A three-shelf pantry is a way of keeping the same short list of foods in the house at all times, so that dinner is always a matter of combining things rather than finding them. You don't need three literal shelves. A cupboard, a corner of the fridge and one drawer of the freezer will do. What matters is that each shelf has a job.",
        },
        {
          type: "p",
          text: "The first shelf holds bases: the filling part of the plate. Keep two or three you know your family eats. Rice, pasta and tortillas cover most nights. Potatoes, couscous and a loaf of bread in the freezer cover the rest. Couscous is the fastest of all. Pour boiling water over it, cover the bowl, and it's ready in five minutes.",
        },
        {
          type: "p",
          text: "The second shelf holds flavor-makers. These are what turn plain ingredients into a meal anyone wants to eat: stock cubes, canned tomatoes, soy sauce, olive oil, garlic, a jar of peanut butter, lemons, and one or two spice mixes your kids already tolerate. Most of them last for months. When a jar runs low, it goes on the shopping list that day, not the day you need it.",
        },
        { type: "h", text: "Shelf three: the rescue shelf" },
        {
          type: "p",
          text: "The third shelf is the one that saves the night when the fresh food has run out. It holds protein and vegetables that keep for weeks:",
        },
        {
          type: "list",
          items: [
            "A dozen eggs, which make a dinner in five minutes",
            "Canned chickpeas, black beans and lentils",
            "Canned tuna or salmon",
            "Frozen peas, spinach, corn and a bag of mixed vegetables",
            "A pack of chicken thighs or ground turkey in the freezer",
          ],
        },
        {
          type: "p",
          text: "With all three shelves stocked, you can always make something. Rice, a can of chickpeas, frozen spinach and a spoon of curry paste is a real dinner. So is pasta with canned tomatoes, garlic and a handful of frozen peas. Neither needs a recipe or a trip to the store.",
        },
        {
          type: "p",
          text: "Fresh food still matters. Buy fruit, salad and a couple of fresh vegetables each week, and use them first. The shelves are the floor, not the ceiling. They mean the worst-case dinner on a bad Wednesday is still a good one.",
        },
        {
          type: "tip",
          title: "Tape the list inside the door",
          text: "Write the three shelves on a card and tape it inside the cupboard door. Anyone in the family who uses the last of something ticks it off. Your shopping list writes itself.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "Rescue-shelf fried rice: heat a spoon of oil in a big pan, add a cup of frozen mixed vegetables for three minutes, then two cups of cooked rice. Push it to one side, scramble three eggs in the gap, stir it all together with two tablespoons of soy sauce. Twelve minutes, nothing fresh required.",
      },
      simplerOpening:
        "Weeknight dinners usually go wrong before you start cooking. They go wrong at six, at the open fridge, when you have to think of a meal from nothing. You don't need a better recipe. You need fewer choices.",
    },
    {
      id: "shopping",
      image: "/images/ch-dinner-shopping.jpg",
      title: "Shopping for less",
      summary: "One list, one trip, less waste",
      icon: "wallet-money",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Cheap dinners start at the store, and the biggest saving is not a coupon. It's going less often. Every extra trip is a chance to buy snacks nobody planned, a fancy sauce you'll use once, and the bag of salad that turns to liquid at the back of the fridge.",
        },
        {
          type: "p",
          text: "Aim for one main shop a week and one quick top-up for milk, bread and fruit. Do the main shop from the same list each time, built from your three shelves and the dinners you plan to cook. A repeat list gets faster with every use. After a month you'll walk the aisles in the same order and be out in twenty minutes.",
        },
        { type: "h", text: "Where the money goes" },
        {
          type: "p",
          text: "For most families, a few habits make the real difference to the bill:",
        },
        {
          type: "list",
          items: [
            "Buy store brands of the basics. Canned tomatoes, rice, pasta and frozen vegetables are almost always just as good.",
            "Choose frozen vegetables over fresh ones you might not use in time. They're picked ripe and you only cook what you need.",
            "Compare the price per pound or per ounce on the shelf label, not the price of the pack.",
            "Buy chicken thighs instead of breasts. They cost less, cook faster in a pan and stay juicy.",
            "Plan one meatless dinner a week around beans, lentils or eggs.",
          ],
        },
        {
          type: "p",
          text: "Dried lentils deserve special mention. A bag costs very little, keeps for a year and needs no soaking. Red lentils cook down to a thick, mild stew in fifteen minutes, which makes them one of the few cheap foods that most young kids accept without a fight.",
        },
        {
          type: "p",
          text: "Waste is the hidden cost. Before you shop, look in the fridge and plan the first two dinners of the week around whatever needs using. Half a bag of spinach and three eggs is tomorrow's omelet, not next week's compost. Keep a shelf in the fridge for things that must be eaten first, and teach the kids that this is where snacks come from.",
        },
        {
          type: "p",
          text: "Finally, shop after a meal, never before one. It sounds like a joke. It is the single most reliable way to come home with only what was on the list.",
        },
        {
          type: "tip",
          title: "Keep a price notebook",
          text: "For one month, write down what you pay for your ten most-bought items. You'll quickly see which store is cheapest for what, and when a deal is really a deal.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a family that swaps two weeknight chicken dinners for a red lentil stew and a bean quesadilla night often trims a noticeable amount from the weekly bill, and nobody at the table feels they've given anything up.",
      },
      simplerOpening:
        "Cheap dinners begin at the store. The best way to save is to go less often. Each extra trip means more snacks, more one-off sauces and more food that goes bad.",
    },
    {
      id: "five-sauces",
      image: "/images/ch-dinner-five-sauces.jpg",
      title: "Five sauces, endless dinners",
      summary: "One base, five flavors",
      icon: "magicpen",
      blocks: [
        {
          type: "p",
          text: "Here is the secret that makes the whole book work. Most family dinners are the same few ingredients wearing different sauces. Rice, chicken and broccoli on Monday is a teriyaki bowl. On Thursday, with a different sauce, it's something else entirely. Learn five sauces by heart and you can cook for a month without repeating yourself.",
        },
        {
          type: "p",
          text: "Each of these takes less than ten minutes and uses only pantry staples. The amounts below make enough for a family of four. Taste and adjust. Nothing here is fussy.",
        },
        { type: "h", text: "The five" },
        {
          type: "list",
          items: [
            "Quick tomato: warm 2 tablespoons olive oil with 2 sliced garlic cloves, add a 14-ounce can of crushed tomatoes and a pinch of salt and sugar, simmer 8 minutes.",
            "Soy-honey glaze: stir 3 tablespoons soy sauce, 2 tablespoons honey, 1 teaspoon grated ginger and a splash of water; pour into the hot pan for the last minute.",
            "Lemon yogurt: mix 1 cup plain yogurt, the juice of half a lemon, a small grated garlic clove and a pinch of salt. No cooking.",
            "Peanut: whisk 3 tablespoons peanut butter, 2 tablespoons soy sauce, 1 tablespoon lime juice and 4 tablespoons warm water until smooth.",
            "Green: blend a cup of thawed frozen spinach with 4 tablespoons olive oil, a handful of grated parmesan, a garlic clove and a squeeze of lemon.",
          ],
        },
        {
          type: "p",
          text: "Now pair them. The tomato sauce goes on pasta, over eggs baked in the same pan, or spooned onto a tortilla with cheese and slid under the broiler. The soy-honey glaze turns pan-fried chicken, salmon or tofu into a takeout-style bowl. Lemon yogurt sits beside anything roasted and cools down spice. Peanut sauce dresses noodles, rice and raw vegetable sticks. The green sauce is pesto's practical cousin, and kids who refuse spinach on a plate will often eat it stirred through pasta.",
        },
        { type: "quote", text: "Most family dinners are the same few ingredients wearing different sauces." },
        {
          type: "p",
          text: "Make double on the weekend and keep the extra in jars. The tomato, peanut and green sauces all last four or five days in the fridge. The yogurt one is best within three. A jar of ready sauce on a Tuesday night is the closest thing to a free dinner you'll find.",
        },
        {
          type: "p",
          text: "One more habit worth building: serve the sauce in a small bowl on the table at first, rather than pouring it over everything. Children who distrust anything mixed can add it themselves, and they often do once they see everyone else enjoying it.",
        },
        {
          type: "tip",
          title: "Mind the nuts",
          text: "If anyone at the table, or at school, has a nut allergy, swap the peanut butter for sunflower seed butter or tahini. The sauce tastes slightly different and works just as well.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "One pot of rice and a pack of chicken thighs, five nights: Monday with soy-honey glaze and broccoli. Tuesday shredded into tortillas with quick tomato. Wednesday cold over salad with lemon yogurt. Thursday tossed with noodles and peanut sauce. Friday stirred through pasta with the green sauce.",
      },
      simplerOpening:
        "Here is the big secret. Most family dinners use the same few foods with a different sauce. Learn five sauces and you can cook for weeks without repeating a meal.",
    },
    {
      id: "one-pan",
      image: "/images/ch-dinner-one-pan.jpg",
      title: "One pan, no plan",
      summary: "Dinners with almost no washing up",
      icon: "timer",
      blocks: [
        {
          type: "p",
          text: "Some nights the problem isn't cooking. It's the dishes waiting afterward, when the kids need a bath and you'd rather sit down. One-pan dinners solve that. Everything cooks in a single sheet pan or skillet, and cleanup is one rinse and a wipe of the counter.",
        },
        {
          type: "p",
          text: "There are two kinds worth knowing. The sheet pan goes in a hot oven and looks after itself. The skillet stays on the stove and is faster, but needs you nearby. Pick the sheet pan on nights when you want twenty minutes to help with homework. Pick the skillet when everyone is starving now.",
        },
        { type: "h", text: "The sheet pan formula" },
        {
          type: "p",
          text: "Heat the oven to 425°F. Cut everything small, because small pieces cook fast. Toss it on the tray with two tablespoons of oil and a good pinch of salt, spread it out so nothing is piled up, and roast for 18 to 22 minutes, turning once. Crowding is the only real mistake. Steamed vegetables are fine, but crisp edges are why kids eat them.",
        },
        {
          type: "list",
          items: [
            "Sausages cut into coins, baby potatoes halved, broccoli florets, with mustard on the side",
            "Chicken thighs in strips, sweet potato cubes and red onion, finished with the soy-honey glaze",
            "Chickpeas, cauliflower and carrots with a teaspoon of cumin, served with lemon yogurt and flatbread",
            "Salmon pieces added for the last 10 minutes to a tray of green beans and cherry tomatoes",
          ],
        },
        {
          type: "p",
          text: "The skillet works on the same idea, just faster. Start whatever takes longest, add the quicker things, finish with a sauce. A big pan of quesadillas, a quick fried rice or a frittata made with yesterday's leftover vegetables all come together in fifteen minutes. For a frittata, beat six eggs with a splash of milk, pour them over the softened vegetables, cover, and let it set on low heat for eight minutes.",
        },
        {
          type: "p",
          text: "Serve straight from the pan, set on a board in the middle of the table. It saves another round of dishes, and children are far more willing to try something they've served themselves.",
        },
        {
          type: "tip",
          title: "Line the tray",
          text: "Lay a sheet of parchment paper on the sheet pan before you start. Nothing sticks, and the tray often needs only a quick rinse.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a Thursday tray of sliced sausages, halved baby potatoes and broccoli goes in at 6:00. At 6:10 you turn everything with a spatula. At 6:20 it comes out, crisp at the edges, with a bowl of ketchup and one of mustard on the side. The only thing to wash is the spatula.",
      },
      simplerOpening:
        "Some nights the hard part is the dishes after dinner. One-pan meals fix that. Everything cooks in one tray or one pan, and cleanup takes a minute.",
    },
    {
      id: "cook-once",
      image: "/images/ch-dinner-cook-once.jpg",
      title: "Cook once, eat twice",
      summary: "Tonight's extra is tomorrow's head start",
      icon: "refresh-2",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "The quickest dinner is the one you half made yesterday. Cooking a little extra takes almost no added time tonight, and it hands you a ten-minute meal tomorrow. This isn't batch cooking a whole Sunday away. It's simply making more of whatever you were already making.",
        },
        {
          type: "p",
          text: "Some foods are ideal for this. Rice, roasted vegetables, cooked chicken, a pot of lentils and the quick tomato sauce all reheat well and change shape easily. Others, like fried fish or anything crisp, are best eaten the day they're made.",
        },
        { type: "h", text: "What to double" },
        {
          type: "list",
          items: [
            "Rice: cook two cups instead of one, and tomorrow it becomes fried rice",
            "Roasted vegetables: an extra tray turns into a frittata or a pasta topping",
            "Chicken: two extra thighs become quesadillas or a filling for wraps",
            "Lentils or beans: a double pot makes soup tonight and a stuffed baked potato filling tomorrow",
          ],
        },
        {
          type: "p",
          text: "The trick is to plan the second meal to look different from the first. Few kids want the same dinner twice in a row, but they rarely notice that Tuesday's roast vegetables are in Wednesday's frittata. A new sauce, a new shape or a new way of serving makes leftovers feel like a fresh meal.",
        },
        {
          type: "p",
          text: "Storing food safely is simple. Let cooked food cool for no more than an hour, then cover it and put it in the fridge. Rice in particular should be cooled quickly and eaten within a day. Most other cooked dishes keep three to four days. Reheat until steaming hot all the way through, and only reheat once.",
        },
        {
          type: "p",
          text: "Clear glass containers help more than you'd expect. When you can see what's inside, it gets eaten. When it's hidden in a foil-covered bowl at the back of the fridge, it's forgotten until it's too late.",
        },
        {
          type: "p",
          text: "Label everything with the day you cooked it. A strip of masking tape and a marker is enough, and it ends the nightly sniff test for good. When the fridge is organized like this, the whole family learns where the quick meals are hiding.",
        },
        {
          type: "tip",
          title: "Freeze a spare portion",
          text: "When you make soup, stew or tomato sauce, freeze one portion in a labeled container. In a month you'll have a small stock of emergency dinners for the nights nothing goes to plan.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, Monday's sheet pan of chicken and sweet potato gets two extra thighs and an extra handful of potato. On Tuesday, shred the chicken, mash the sweet potato with a little butter, fill tortillas with both, add cheese and crisp them in a dry pan for three minutes a side.",
      },
      simplerOpening:
        "The fastest dinner is one you partly made the day before. Cook a bit extra tonight. Tomorrow you'll have a meal ready in ten minutes.",
    },
    {
      id: "picky-eaters",
      image: "/images/ch-dinner-picky-eaters.jpg",
      title: "Feeding picky eaters",
      summary: "Small wins at the table",
      icon: "like",
      blocks: [
        {
          type: "p",
          text: "Almost every parent has watched a carefully cooked dinner get pushed around a plate and declared disgusting. It's maddening, and it's also normal. Many young children go through a stretch of distrusting new foods, especially green ones. The goal isn't to win tonight. It's to make the table a calm place where trying things feels safe.",
        },
        {
          type: "p",
          text: "A helpful way to split the job: you decide what is served, when and where. Your child decides whether to eat it and how much. Once you stop negotiating bites, a lot of the tension drains out of dinner, and children tend to eat more when nobody is watching them do it.",
        },
        { type: "h", text: "What actually helps" },
        {
          type: "list",
          items: [
            "Put one safe food on every plate, something you know they'll eat, like bread, rice or cucumber",
            "Serve new foods in tiny amounts next to familiar ones, without comment",
            "Offer sauces and toppings on the side so children can build their own plate",
            "Let kids help: washing vegetables, tearing lettuce, cracking eggs",
            "Keep offering. Many children need to see a food ten or more times before they'll taste it",
          ],
        },
        {
          type: "p",
          text: "Deconstructed dinners are your friend. Instead of a mixed pasta bake, put plain pasta, the sauce, grated cheese and a bowl of peas on the table and let everyone assemble their own. The meal is the same. The feeling of control is entirely different.",
        },
        {
          type: "p",
          text: "Avoid turning dessert into a reward for vegetables. It teaches children that broccoli is the price you pay and ice cream is the prize, which is the opposite of what you want. Serve a small dessert, or none, regardless of what was eaten.",
        },
        { type: "quote", text: "The goal isn't to win tonight. It's to make the table a calm place." },
        {
          type: "p",
          text: "And watch the whole week rather than single meals. A child who eats almost nothing at dinner but has a big breakfast and a good lunch is probably fine. If you're worried about weight, growth or a very short list of accepted foods, talk to your pediatrician.",
        },
        {
          type: "tip",
          title: "The tasting plate",
          text: "Once a week, put a small plate of three new things in the middle of the table: a few raspberries, a slice of mango, a cube of cheese. Nobody has to eat anything. Curiosity usually wins.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, make taco night fully build-your-own: warm tortillas, seasoned ground turkey, grated cheese, sliced cucumber, corn and a bowl of quick tomato sauce. A child who only takes a tortilla and cheese is still at the table, still watching, and one week may reach for the corn.",
      },
      simplerOpening:
        "Most parents have seen a child push dinner around the plate and call it gross. It's frustrating, but it's normal. Don't try to win tonight. Try to keep dinner calm.",
    },
    {
      id: "breakfast-for-dinner",
      image: "/images/ch-dinner-breakfast-for-dinner.jpg",
      title: "Breakfast for dinner, and other rescues",
      summary: "Ten-minute meals for the hardest nights",
      icon: "clock",
      longOnly: true,
      blocks: [
        {
          type: "p",
          text: "Some nights the plan falls apart. A meeting runs late, someone is sick, the chicken you meant to defrost is still a brick in the freezer. These are the nights that usually end with a delivery app. A short list of rescue meals, made from things you always have, keeps those nights calm without anyone feeling they settled for less.",
        },
        {
          type: "p",
          text: "The rule for a rescue meal is that it needs no thinking. You should be able to make it tired, distracted and with a child hanging off your leg. That means few ingredients, one pan, and nothing that needs to be measured exactly.",
        },
        { type: "h", text: "Eggs are the best friend you have" },
        {
          type: "p",
          text: "Eggs cook in minutes, almost everyone eats them and they turn a handful of leftovers into a real meal. Scrambled eggs with toast and sliced tomatoes is a perfectly good dinner. So is an omelette folded around grated cheese and a spoonful of last night's vegetables. Breakfast for dinner also feels like a small treat to most kids, which helps on a night when everyone is cranky.",
        },
        {
          type: "list",
          items: [
            "Scrambled eggs, toast and whatever fruit is in the bowl",
            "A frittata with leftover vegetables and cheese, finished under the grill",
            "Pancakes from flour, milk and eggs, with yogurt and berries",
            "Egg fried rice with frozen peas and a splash of soy sauce",
          ],
        },
        { type: "h", text: "The rescue shelf" },
        {
          type: "p",
          text: "Keep a few things on hand only for these nights, and replace them as soon as you use them. A jar of pasta sauce, a box of quick-cooking noodles, a can of beans, a bag of frozen dumplings and a block of cheese will cover most emergencies. None of it is fancy. All of it beats waiting forty minutes for food you didn't really want.",
        },
        {
          type: "p",
          text: "When you use the rescue shelf, don't treat it as a failure. Plans exist to make most nights easier, not to make the bad nights feel worse. A family that eats beans on toast together at the table has still had dinner.",
        },
        {
          type: "tip",
          title: "Write the list on the fridge",
          text: "Pin your three or four rescue meals where everyone can see them. On a hard night nobody has to decide anything: you just pick the next one on the list.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a frittata for four: whisk eight eggs with a pinch of salt, pour them over a cup of leftover roasted vegetables in a hot oiled pan, scatter grated cheese on top and cook on low for six minutes. Slide the pan under the grill for two more minutes until the top is golden, then cut it into wedges.",
      },
      simplerOpening:
        "Some nights the plan falls apart. Keep a short list of quick meals you can make from things you always have, and those nights stay calm.",
    },
    {
      id: "kitchen-helpers",
      image: "/images/ch-dinner-kitchen-helpers.jpg",
      title: "Kids in the kitchen",
      summary: "Small jobs that make dinner faster",
      icon: "profile-2user",
      longOnly: true,
      blocks: [
        {
          type: "p",
          text: "Letting children help with dinner sounds like a way to make it slower. At first, it is. But within a few weeks the right jobs, given to the right ages, take real work off your hands. Children who help cook are also more willing to taste what they made, which quietly solves part of the picky-eater problem.",
        },
        {
          type: "p",
          text: "The secret is to give each child one clear job, not a vague invitation to help. A child told to wash the potatoes knows when they're done. A child told to help tends to hover, ask questions and eventually wander off.",
        },
        { type: "h", text: "Jobs by age" },
        {
          type: "list",
          items: [
            "Ages 3 to 5: wash vegetables, tear lettuce, stir cold sauces, set out spoons",
            "Ages 6 to 8: measure rice and water, crack eggs, grate cheese, set the table",
            "Ages 9 to 12: chop soft vegetables with a small knife, make the salad dressing, watch the timer",
            "Teenagers: cook one full dinner a week from the plan in the last chapter",
          ],
        },
        {
          type: "p",
          text: "Set the space up so the job is easy to do well. A sturdy step stool at the counter, a small bowl for peelings and a damp cloth under the cutting board make a big difference. Put the things they need within reach before they start, so you are not interrupted every minute.",
        },
        { type: "h", text: "Keep it safe and calm" },
        {
          type: "p",
          text: "Agree on a few rules before anyone starts. Hands get washed first. Nobody touches the stove or the oven without a grown-up beside them. Knives are only used sitting down at the table or standing on the stool, never while walking. Clear rules mean you can relax and let them get on with it.",
        },
        {
          type: "p",
          text: "Expect some mess and decide in advance not to mind it. A few grains of rice on the floor are the price of a child who will one day cook dinner for you.",
        },
        {
          type: "tip",
          title: "Name the dish after the cook",
          text: "If your daughter made the dressing, it's her dressing tonight. Children are far more likely to eat food that carries their name, and far prouder to serve it.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, on a pasta night a six-year-old can fill the pot with water, count the minutes on a kitchen timer and grate the cheese, while a ten-year-old slices cherry tomatoes in half and tears basil leaves. You are left with just the boiling water and the sauce.",
      },
      simplerOpening:
        "Kids can help with dinner. Give each child one clear, simple job, and in a few weeks they really save you time.",
    },
    {
      id: "first-two-weeks",
      image: "/images/ch-dinner-first-two-weeks.jpg",
      title: "Your first two weeks",
      summary: "A plan you can start tonight",
      icon: "task-square",
      blocks: [
        {
          type: "p",
          text: "You don't need to finish this book before you change anything. Start tonight with whatever is in the kitchen, and use the next two weeks to build the habits one by one. By the end, the pantry will be steady, two or three sauces will be in your head, and six o'clock will feel a lot less like an emergency.",
        },
        {
          type: "p",
          text: "Before your first shop, spend ten minutes writing your three-shelf list. Cross off what you already have. Buy the rest over the first week rather than in one expensive trip.",
        },
        { type: "h", text: "Week one: five easy dinners" },
        {
          type: "list",
          items: [
            "Monday: pasta with quick tomato sauce and frozen peas",
            "Tuesday: sheet pan sausages, potatoes and broccoli",
            "Wednesday: egg fried rice with mixed vegetables",
            "Thursday: chicken thighs with soy-honey glaze, rice and cucumber",
            "Friday: build-your-own quesadillas with beans, corn and cheese",
          ],
        },
        {
          type: "p",
          text: "Week one is about repetition, not variety. You'll cook rice twice, use the tomato sauce once and the glaze once. That's on purpose. Each time you make something, it takes a little less thought.",
        },
        {
          type: "p",
          text: "In week two, add one new sauce and one new habit. Try the peanut sauce over noodles and raw vegetables on Monday. Double the rice on Tuesday so Wednesday's dinner is half done. Make a red lentil stew on Thursday, and let Friday be leftovers night, served on a board in the middle of the table so everyone picks. Keep the weekend loose. Cook something slower if you enjoy it, or don't.",
        },
        {
          type: "p",
          text: "Expect at least one night to go wrong. Someone will be sick, the chicken will still be frozen, or a meeting will run late. That's what the rescue shelf is for. Scrambled eggs on toast with sliced tomato is a perfectly good dinner, and it's still better than starting from nothing.",
        },
        {
          type: "p",
          text: "At the end of the two weeks, look back at what your family actually ate and enjoyed. Keep those dinners. Drop the ones that felt like work. What remains is your own rotation, and it's worth more than any cookbook.",
        },
        {
          type: "tip",
          title: "Put the plan on the fridge",
          text: "Write the week's dinners on a sheet of paper and stick it to the fridge. It ends the nightly question of what's for dinner, and older kids can start the rice when they see it's a rice night.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "A first week's shop for a family of four might be: 2 pounds of pasta, a bag of rice, tortillas, 3 cans of tomatoes, 2 cans of black beans, a dozen eggs, 6 sausages, 8 chicken thighs, frozen peas, corn and mixed vegetables, broccoli, potatoes, cucumbers, cheese, soy sauce and honey.",
      },
      simplerOpening:
        "You don't have to finish this book first. Start tonight with what you have. Over two weeks, add one habit at a time, and dinner will start to feel easy.",
    },
  ],
};
