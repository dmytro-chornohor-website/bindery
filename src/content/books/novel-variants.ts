import type { MoodId, NovelSubgenre, SourceChapter, TitleOption } from "@/lib/book";

/**
 * What a novel's sub-genre changes in the story template: its kicker, its titles and its first chapter
 * (same id as the literary one, so an outline survives a change of sub-genre). The middle chapters are shared.
 * Same placeholder rules as story-template.ts: first person, {hero} only at the end of a clause.
 */
export interface NovelVariant {
  kicker: string;
  /** The mood (palette and cover pictures) the sub-genre opens with: a fantasy is not a kites-and-balloons book. */
  defaultMood: MoodId;
  titleOptions: TitleOption[];
  opening: SourceChapter;
}

export const NOVEL_VARIANTS: Record<Exclude<NovelSubgenre, "literary">, NovelVariant> = {
  fantasy: {
    kicker: "A fantasy novel",
    defaultMood: "dark",
    titleOptions: [
      { title: "The Door Beneath Alder Street", subtitle: "A tale of {topic}" },
      { title: "The Last Map of Elsewhere", subtitle: "A fantasy of {topic}" },
      { title: "Old Magic", subtitle: "A tale of {topic} and the door that should not open" },
      { title: "The Forbidden Door", subtitle: "A fantasy of {topic}" },
      { title: "A Map Drawn in Ash", subtitle: "A tale of {topic}" },
      { title: "The Keeper of Small Spells", subtitle: "A fantasy" },
      { title: "Where the Old Roads End", subtitle: "A tale of {topic}" },
    ],
    opening: {
      id: "ordinary-life",
      title: "The map in the drawer",
      summary: "A town that has forgotten its magic",
      icon: "magic-star",
      blocks: [
        {
          type: "p",
          text: "In our town the old magic had gone quiet long before I was born. People still said the words, the way you keep saying grace after you've stopped believing in it. Salt on the windowsill at midsummer. Never whistle on a bridge. Never open a door at the end of a road that isn't on the map. Nobody could tell you why. If you had asked anyone on Alder Street to describe me, they would have said: {hero}. Nobody would have said: the one who still listens for it.",
        },
        {
          type: "p",
          text: "My grandmother had been the last person in town who knew the reasons. When she died, she left me her house, her cat, and a drawer that would not open. I tried it with a knife, with a screwdriver, with a whole bottle of oil. It opened by itself on the first frost of the year, as if it had been waiting for the weather to change.",
        },
        {
          type: "p",
          text: "Inside was a map of our town, drawn by hand on paper so old it felt like cloth. Every street was there. The bakery, the laundromat, the bridge with its iron lamps. And one street that was not: a narrow lane running off Alder Street between the chemist and the shoe repair, ending in a small, careful drawing of a door.",
        },
        {
          type: "p",
          text: "Beside the door, in my grandmother's slanted hand, it said: Only when it rains. Only if you are asked. Never for yourself.",
        },
        {
          type: "quote",
          text: "Only when it rains. Only if you are asked. Never for yourself.",
        },
        {
          type: "p",
          text: "Mrs. Okafor lived upstairs and watered her geraniums every morning at exactly eight. She was eighty-one, and when I showed her the map she went very still and then put the kettle on, which is what people of her generation do instead of saying something frightening. Across the road, a boy called Theo sat on his front step with a library book, watching the street the way only children and cats still did, as if something might happen in it.",
        },
        {
          type: "p",
          text: "I walked past the gap between the chemist and the shoe repair every morning for a month. It was a wall. Brick, ivy, a drainpipe, a poster for a circus that had come and gone in the spring. I told myself the map was a game, a story my grandmother had drawn for a child she never had time to tell it to.",
        },
        {
          type: "p",
          text: "But I kept the map in my coat pocket. And on the evening the rain finally came, the thin sideways rain of late autumn, I felt it there, warm against my side like a hand.",
        },
      ],
      extraExample: {
        type: "p",
        text: "At the bottom of the map, so small I needed my grandmother's magnifying glass to read it, was a list of names: hers, her mother's, and others going back in faded ink. The last line was blank, with a dot where the pen had rested, as if someone had been about to write and had stopped to wait.",
      },
      simplerOpening:
        "In our town, the old magic had gone quiet long ago. People still kept the old rules, but nobody knew why anymore. Then my grandmother left me a map.",
    },
  },
  scifi: {
    kicker: "A science fiction novel",
    defaultMood: "dark",
    titleOptions: [
      { title: "The Long Quiet", subtitle: "A novel of {topic}" },
      { title: "After the Signal", subtitle: "A science fiction novel" },
      { title: "Level Four, Alder Street", subtitle: "A story of {topic} in a city that never sleeps" },
      { title: "Low Orbit", subtitle: "A novel of {topic}" },
      { title: "The Last Real Garden", subtitle: "A science fiction novel of {topic}" },
      { title: "Weather by Appointment", subtitle: "A novel of {topic}" },
      { title: "Signal From the Old City", subtitle: "A novel of {topic}" },
    ],
    opening: {
      id: "ordinary-life",
      title: "Weather by appointment",
      summary: "A near-future city where nothing is left to chance",
      icon: "magic-star",
      blocks: [
        {
          type: "p",
          text: "In the city of Meridian, the weather was published a week in advance and kept to the minute. Rain on Tuesdays from six until eight, to wash the streets and fill the reservoirs. Sun on weekends. Snow, for morale, on the twenty-fourth of December. If you had asked my building's assistant to describe me, it would have said, in its pleasant voice: {hero}, resident of Level Four, Alder Street, no outstanding notices.",
        },
        {
          type: "p",
          text: "My days had a shape the city had drawn for me. The window brightened at a quarter to seven. The kettle knew how I took my tea. The transit board told me which pod to take and the pod told me which seat. Nothing in my life had been left to chance for eleven years, and I had come to think of that as comfort.",
        },
        {
          type: "p",
          text: "Mrs. Okafor lived on the floor above. She was eighty-one, old enough to remember the open sky before the domes, and she kept the last real geraniums on our level in a window box she had refused to let the building replace with the self-cleaning kind. Every morning at eight she watered them by hand, and a few drops always landed on my sill. It was the only thing in my day nobody had scheduled.",
        },
        {
          type: "p",
          text: "Across the walkway lived a boy called Theo, about ten. His father had taken a contract on the orbital yards in the spring and now called once a week, his face on the wall flickering with a two-second delay. Between calls Theo sat outside his door with a paper book about the stars, an actual paper book, which was why I noticed him at all.",
        },
        {
          type: "quote",
          text: "It was the only thing in my day nobody had scheduled.",
        },
        {
          type: "p",
          text: "We all knew each other the way the city wanted us to: by profile, not by heart. My assistant could have told me Mrs. Okafor's birthday and Theo's reading level. It could not have told me what either of them was afraid of, and it had never occurred to me to ask.",
        },
        {
          type: "p",
          text: "There was one place on our level the city did not keep. A narrow service passage between the transit stop and the old pharmacy, sealed since the last renovation, missing from every map on every screen. The cleaning drones went around it. The lights near it hummed at a slightly different pitch. I had walked past it a thousand times.",
        },
        {
          type: "p",
          text: "And then, one Tuesday, the rain came eleven minutes early.",
        },
      ],
      extraExample: {
        type: "p",
        text: "The building logged the early rain as a sensor fault and sent every resident an apology with a discount on their next month's water. I read it twice. In eleven years, I had never seen the city apologize for anything, and I could not shake the feeling that it was apologizing for something else.",
      },
      simplerOpening:
        "In the city of Meridian, even the weather ran on a timetable. Rain came on Tuesdays, from six until eight. My whole life ran on a timetable too.",
    },
  },
  mystery: {
    kicker: "A mystery novel",
    defaultMood: "dark",
    titleOptions: [
      { title: "The Missing Letter", subtitle: "A mystery of {topic}" },
      { title: "The Locked Room on Alder Street", subtitle: "A mystery" },
      { title: "What the Postman Knew", subtitle: "A mystery of {topic}" },
      { title: "The Unsent Letter", subtitle: "A mystery of {topic}" },
      { title: "A Key Without a Door", subtitle: "A mystery of {topic}" },
      { title: "The Quiet Witness", subtitle: "A mystery" },
      { title: "Nobody Left the House", subtitle: "A mystery of {topic}" },
    ],
    opening: {
      id: "ordinary-life",
      title: "The letter that never arrived",
      summary: "A missing letter and a room nobody opens",
      icon: "message-question",
      blocks: [
        {
          type: "p",
          text: "The letter turned up on a Monday, behind the radiator in the hall, when the plumber pulled it away from the wall. It was addressed to Mrs. Okafor upstairs, in blue ink gone almost grey, and the postmark was twenty-six years old. If you had asked anyone on Alder Street to describe me, they would have said: {hero}. Not the kind of person who keeps a letter that isn't theirs. I kept it anyway, for one night, because of what was written on the back.",
        },
        {
          type: "p",
          text: "Three words, in a different hand from the address, pressed so hard into the paper that they had come through the envelope: Don't open it.",
        },
        {
          type: "p",
          text: "I knew the house well, or thought I did. Mrs. Okafor had lived above me for nine years. She was eighty-one, watered her geraniums every morning at exactly eight, and took her tea with two sugars. She had a sister she never mentioned and a spare room she never opened. The key to that room hung on a nail by her door, and in nine years I had never once seen it moved.",
        },
        {
          type: "p",
          text: "Across the road lived a boy called Theo, about ten, who spent most afternoons on his front step with a library book. He read the same pages twice because he was really watching the street, and a child who watches a street sees everything. Later, he would tell me he had seen a stranger on our steps three evenings running that autumn, standing in the rain, looking up at Mrs. Okafor's window.",
        },
        {
          type: "quote",
          text: "A child who watches a street sees everything.",
        },
        {
          type: "p",
          text: "I did not open the letter. I want that on the record. I held it up to the lamp, which I am not proud of, and saw only the shadow of a single folded sheet and something small and hard in one corner, the size of a coin or a key.",
        },
        {
          type: "p",
          text: 'In the morning I took it upstairs. Mrs. Okafor looked at the handwriting for a long time without touching it. Then she said, very quietly, "That\'s not possible," and closed the door.',
        },
        {
          type: "p",
          text: "That evening the key was gone from its nail. And at half past seven, in the thin sideways rain, I saw her walk down Alder Street without her umbrella and turn into a narrow side street I had walked past a thousand times.",
        },
      ],
      extraExample: {
        type: "p",
        text: "In my notebook that night I wrote down what I knew, the way detectives do in the books Theo borrowed: a letter twenty-six years late, a warning on the back, a room nobody opened, a stranger in the rain. Four facts. None of them fitted together, and all of them, I was sure, were the same story.",
      },
      simplerOpening:
        "A plumber found the letter behind the radiator. It was addressed to Mrs. Okafor upstairs, and it was twenty-six years old.",
    },
  },
  romance: {
    kicker: "A romance novel",
    defaultMood: "warm",
    titleOptions: [
      { title: "A Chance Meeting", subtitle: "A love story of {topic}" },
      { title: "The Wrong Bus", subtitle: "A romance" },
      { title: "Rain on Alder Street", subtitle: "A love story of {topic}" },
      { title: "Two Coffees, One Table", subtitle: "A romance of {topic}" },
      { title: "Before the Last Bus", subtitle: "A love story" },
      { title: "The Autumn We Met", subtitle: "A romance of {topic}" },
      { title: "Almost Strangers", subtitle: "A love story of {topic}" },
    ],
    opening: {
      id: "ordinary-life",
      title: "The wrong umbrella",
      summary: "A chance meeting at the bus stop",
      icon: "like",
      blocks: [
        {
          type: "p",
          text: "I met the stranger because of an umbrella, which is the kind of thing that only happens in films, and I would have told you, before that Tuesday, that I did not live in a film. If you had asked anyone on Alder Street to describe me, they would have said: {hero}. Sensible. On time. Not someone who falls for anyone at a bus stop.",
        },
        {
          type: "p",
          text: "It was raining the way it rains in late autumn, thin and sideways, and the shelter was full. There was one gap, at the end, next to someone in a green coat reading a paperback with the cover folded back so nobody could see the title. I stood in the gap. The bus was late. The stranger read. I tried not to read over a stranger's shoulder and failed completely.",
        },
        {
          type: "p",
          text: "It was a book I had loved at nineteen and had never met anyone else who'd read. I must have made a sound, because the stranger looked up, and then at me, and then, after a moment, smiled as if we had been caught at something together.",
        },
        {
          type: "p",
          text: '"Page two hundred and twelve," the stranger said. "Don\'t tell me." I didn\'t. We talked about the first two hundred and eleven pages instead, and the bus came and went, and neither of us got on it.',
        },
        {
          type: "quote",
          text: "The bus came and went, and neither of us got on it.",
        },
        {
          type: "p",
          text: "When the next one came, the stranger ran for it, and I realized only on my own doorstep that I was holding the wrong umbrella. Mine was black and broken in one spoke. This one was dark green, with a wooden handle worn smooth, and a name tag tied to it with string: if found, please return to the bakery on Alder Street.",
        },
        {
          type: "p",
          text: 'Mrs. Okafor, upstairs, eighty-one and missing nothing, saw me come in. "That\'s not your umbrella," she said from her landing, and then, looking at my face, "Oh. Oh, I see." Across the road, a boy called Theo looked up from his library book on the front step, decided the adults were being boring, and went back to the planets.',
        },
        {
          type: "p",
          text: "I could have taken it back the next morning. The bakery was four doors away. Instead I left it by the door for a week, telling myself I was too busy, and on the following Tuesday, in the rain, I took it with me and walked home the long way, down a narrow side street I had never once turned into.",
        },
      ],
      extraExample: {
        type: "p",
        text: "I looked up the book that night and read it again from the beginning. On page two hundred and twelve, someone had underlined a single line in pencil, long ago, in my own old copy: Nobody meets anyone by accident. I had forgotten that I was the one who underlined it.",
      },
      simplerOpening:
        "I met the stranger because of an umbrella. It was raining, the bus was late, and we started talking about a book.",
    },
  },
};
