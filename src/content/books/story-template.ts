import type { SourceBook } from "@/lib/book";

/**
 * Fallback story for any idea. Placeholders:
 * {hero} main character as typed ("Ana, a retired sailor" or "a shy robot"),
 * {topic} the premise in lowercase ("a bakery that only opens at midnight"), {Topic} capitalized.
 * Told in the first person by the hero, so no gendered pronouns are needed.
 * {hero} only appears at the end of a clause (after a colon, "as", or as an object),
 * never at the start of a sentence and never as a subject followed by a verb.
 */
export const storyTemplate: SourceBook = {
  id: "story-template",
  genre: "novel",
  subgenre: "literary",
  template: true,
  idea: "",
  kicker: "A novel",
  defaultMood: "warm",
  defaults: {},
  titleOptions: [
    { title: "The Night I Found It", subtitle: "A story about {topic}" },
    { title: "Alder Street", subtitle: "A story of {topic}" },
    { title: "Something Ordinary", subtitle: "A tale of {topic}" },
    { title: "The Week Everything Changed", subtitle: "A story about {topic}" },
    { title: "Small Wonders", subtitle: "A story of {topic} and the people it touched" },
    { title: "What the Street Remembers", subtitle: "A story" },
    { title: "Before and After", subtitle: "A story about {topic}" },
  ],
  chapters: [
    {
      id: "ordinary-life",
      title: "An ordinary life",
      summary: "Before anything happened",
      icon: "home",
      blocks: [
        {
          type: "p",
          text: "If you had asked anyone on Alder Street to describe me, they would have said it in a few words: {hero}. That was all. Nobody would have added anything, because there was nothing to add. I was the one who said good morning at the bus stop and waved from the window and never caused any trouble.",
        },
        {
          type: "p",
          text: "My days had a shape I could have drawn with my eyes closed. Up at a quarter to seven. Kettle on, the same blue mug, the radio murmuring about traffic on roads I never drove on. Out the door at half past seven, past the bakery that wasn't open yet, past the laundromat with its one broken dryer that had been broken for as long as anyone remembered.",
        },
        {
          type: "p",
          text: "Mrs. Okafor lived upstairs. She was eighty-one and watered her geraniums every morning at exactly eight, so precisely that I set my watch by the drip of water on my windowsill. Across the road lived a boy called Theo, about ten, who spent most afternoons sitting on his front step with a library book, reading the same pages twice because he was really watching the street.",
        },
        {
          type: "p",
          text: "We all knew each other the way neighbors do: by habit, not by heart. I knew Mrs. Okafor took her tea with two sugars because I'd once carried her groceries up the stairs. I knew Theo's father had moved away last spring, because the moving van had blocked the street for a whole morning. I did not know what any of them hoped for, or were afraid of, or dreamed about. It had never occurred to me to ask.",
        },
        {
          type: "quote",
          text: "We all knew each other the way neighbors do: by habit, not by heart.",
        },
        {
          type: "p",
          text: "I would not have said I was unhappy. Unhappy seemed like a big word for something so quiet. It was more that my life had settled, the way dust settles, so slowly that you don't notice until you run a finger across the shelf and see the line it leaves.",
        },
        {
          type: "p",
          text: "There are people, I think, who wait their whole lives for something to happen to them. I was not one of those people. I had stopped waiting so long ago that I had forgotten I ever had.",
        },
        {
          type: "p",
          text: "Which is probably why, when it finally did happen, I almost walked straight past it.",
        },
      ],
      extraExample: {
        type: "p",
        text: "On Sunday evenings I ironed five shirts for the week ahead and hung them on the back of the bedroom door in a neat row, like a line of people waiting for a bus that always came on time. Looking back, I think I found that row comforting. It meant I already knew how the week would go.",
      },
      simplerOpening:
        "Ask anyone on Alder Street about me and they'd use just a few words: {hero}. That was it. I said good morning, waved from the window and never caused trouble.",
    },
    {
      id: "first-night",
      title: "The first night",
      summary: "Where it began",
      icon: "magic-star",
      blocks: [
        {
          type: "p",
          text: "It was a Tuesday in late autumn, and it was raining the thin, sideways kind of rain that finds its way into your collar however you hold your umbrella. I had missed my usual bus and taken the long way home, down a narrow side street I had walked past a thousand times without once turning into it.",
        },
        {
          type: "p",
          text: "That was where I came across {topic}.",
        },
        {
          type: "p",
          text: "I want to be honest about how it felt, because I've told this story since and people always want me to say I was amazed. I wasn't, not at first. My first feeling was that I had made a mistake. That I had misread something, or was more tired than I realized. It simply should not have been there. And yet it was, as plain and solid as the wet bricks around it, with the rain falling on it like it fell on everything else.",
        },
        {
          type: "p",
          text: "The air smelled different in that street. Warmer, somehow. Like an oven door just opened, or a coat that has been hanging near a fire. A man hurried past me with his hood up and didn't look at it at all, and I remember thinking, very clearly: he can't see it. Or he can, and he doesn't think it matters.",
        },
        {
          type: "p",
          text: "I stood there long enough that the rain soaked through my shoes. Then I did something I had not done in years. I stepped closer to something I didn't understand, instead of further away.",
        },
        {
          type: "p",
          text: "I won't pretend I understood it that night. I didn't. But I understood one thing: that {topic} had been waiting there, in that unremarkable street, and that it seemed in some odd way to have noticed me. Not the bus-stop me. Not the me who waved from the window. Someone underneath, whom I had nearly forgotten.",
        },
        {
          type: "p",
          text: "I walked home slowly, with my umbrella closed, getting wetter and not minding. Mrs. Okafor's light was still on upstairs. I almost knocked on her door to tell her. Then I imagined her face, polite and worried, and I didn't.",
        },
        {
          type: "p",
          text: "I lay awake until two, listening to the rain on the window, telling myself it was nothing. By morning I had decided to go back. I told myself it was to prove that it wasn't real.",
        },
      ],
      extraExample: {
        type: "p",
        text: "When I took off my coat that night, a single dry leaf fell out of the pocket. It was the deep red of late autumn, perfectly whole, and it was warm, as if it had been lying in the sun. I put it in a saucer on the kitchen table, and in the morning it was still warm.",
      },
      simplerOpening:
        "It was a rainy Tuesday in autumn. I missed my bus and walked home a different way, down a small street I had passed a thousand times but never taken.",
    },
    {
      id: "rules",
      title: "Learning the rules",
      summary: "It worked only on its own terms",
      icon: "note-2",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "I went back the next evening, and the evening after that. I bought a small notebook with a green cover, the kind I used to use for shopping lists, and I started to write things down. If I was going to lose my mind, I reasoned, I might as well do it in an orderly way.",
        },
        {
          type: "p",
          text: "It took me two weeks to understand that {topic} had rules. They weren't written anywhere. I learned them the way you learn the rules of a house you're a guest in: by getting them wrong.",
        },
        {
          type: "p",
          text: "The first rule was that it did not like to be rushed. On the evenings I arrived impatient, checking my watch, thinking about dinner, it was harder to find, or quieter, or simply not there. On the evenings I came slowly, having walked the long way, it was waiting for me as if it had never moved.",
        },
        {
          type: "p",
          text: "The second rule was that it could not be taken. I tried, once. I won't say how. It was a foolish, grasping kind of attempt, and the feeling that followed was like waking from a good dream and reaching for it as it slipped away. I wrote in the notebook that night, in capital letters: DON'T.",
        },
        {
          type: "p",
          text: "The third rule took me longest, and I'm still not sure I have it right. It seemed to give people what they needed rather than what they wanted. Those are different things, and I had spent most of my life not knowing the difference.",
        },
        {
          type: "p",
          text: "What I wanted, I think, was for something astonishing to happen to me. What I needed was smaller and harder. I needed to stop walking past things. I needed to look up.",
        },
        {
          type: "p",
          text: "By the end of the second week, my notebook was half full. Most of it was nonsense: times, temperatures, the color of the sky, questions I couldn't answer. But on the last page I'd written, without really meaning to, a list of the people on Alder Street. Mrs. Okafor. Theo. The man at the laundromat whose name I didn't even know. I looked at that list for a long time.",
        },
        {
          type: "p",
          text: "I didn't know yet what it meant. But I knew I hadn't written it for no reason.",
        },
      ],
      extraExample: {
        type: "p",
        text: "One entry in the green notebook just says: Thursday. 7:40 pm. Clear sky. Smelled of oranges. Felt eleven years old. Underneath, in smaller letters, as if I was embarrassed: Good.",
      },
      simplerOpening:
        "I went back the next night, and the night after. I bought a little green notebook and began writing everything down.",
    },
    {
      id: "telling-someone",
      title: "Telling someone",
      summary: "A secret is heavier than it looks",
      icon: "message",
      blocks: [
        {
          type: "p",
          text: "A secret like that gets heavy. You'd think it would feel light, a wonderful thing all your own, but it doesn't. After a while it sits in your chest like a stone, and every ordinary conversation becomes a small lie you tell by leaving something out.",
        },
        {
          type: "p",
          text: "So one Saturday morning, when the water from Mrs. Okafor's geraniums dripped onto my windowsill at exactly eight, I went upstairs and knocked on her door.",
        },
        {
          type: "p",
          text: "She made tea, two sugars for her and none for me, and she listened to the whole thing without interrupting once. When I'd finished, I waited for the polite, worried face. It didn't come. Instead she put down her cup and looked out of the window for a long moment.",
        },
        {
          type: "p",
          text: '"When I was a girl," she said, "there was something like that in the town where I grew up. Not the same. But like it. My grandmother took me once. I was seven." She smiled at something I couldn\'t see. "I\'ve spent seventy years telling myself I dreamed it."',
        },
        {
          type: "p",
          text: '"Would you like to come?" I asked.',
        },
        {
          type: "p",
          text: "She was quiet for so long I thought she hadn't heard. Then she said, \"I'll need my good coat.\"",
        },
        {
          type: "p",
          text: "We went that evening, slowly, because her knees were bad and because, I'd learned, slow was the only way that worked. When we turned into the narrow street and she saw it, she didn't say anything. She just took my arm and held it very tightly, the way you'd hold someone's arm on a ship.",
        },
        {
          type: "p",
          text: "I won't describe what happened for her. It was hers, not mine. But when we walked home afterward, she was talking. She told me about her grandmother, about the town by the river, about a boy she'd loved at sixteen and a sister she hadn't phoned in four years. She talked the whole way home, and I realized that in all the years I'd lived beneath her, I had never heard her say more than a sentence at a time.",
        },
        {
          type: "p",
          text: 'At her door, she squeezed my hand. "Thank you," she said. "For not keeping it to yourself."',
        },
        {
          type: "p",
          text: "The next morning, she phoned her sister. I heard her through the ceiling, laughing.",
        },
      ],
      extraExample: {
        type: "p",
        text: "A week later, a pot of geraniums appeared on my own windowsill, bright red, with a note tucked into the soil in Mrs. Okafor's careful handwriting: Water at eight. Don't be late.",
      },
      simplerOpening:
        "A secret like that gets heavy. You'd think it would feel nice to have something all your own. But it sits in your chest like a stone.",
    },
    {
      id: "theos-question",
      title: "Theo's question",
      summary: "The boy on the front step",
      icon: "message-question",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Theo found out because children always find out. He'd seen Mrs. Okafor and me walking home arm in arm, talking like old friends, and a ten-year-old knows when something has changed on his street, even if the adults pretend it hasn't.",
        },
        {
          type: "p",
          text: "He was waiting on my doorstep one afternoon with his library book closed on his knees.",
        },
        {
          type: "p",
          text: '"Mrs. Okafor says you know about something," he said. "Something that helps."',
        },
        {
          type: "p",
          text: "I sat down next to him on the cold step. I asked him what he needed help with, and for a while he didn't answer. He turned the book over in his hands. It was about the planets. It had been due back at the library for six weeks.",
        },
        {
          type: "p",
          text: "\"My dad used to know all the stars,\" he said finally. \"He'd take me out in the yard and point. Since he went, I forget which ones are which. I keep reading the book but it's not the same. I'm scared I'll forget them all, and then I'll forget the way he said them.\"",
        },
        {
          type: "p",
          text: "I didn't know if {topic} could help with that. I didn't know if it was allowed, or wise, or whether I should be taking a child anywhere at all. So I knocked on his mother's door first, and told her as much of the truth as I could, and she looked at me with tired eyes for a long time and said, \"If it makes him smile, I'll come too.\"",
        },
        {
          type: "p",
          text: "The three of us went on a clear, cold evening. I hung back and let them go ahead.",
        },
        {
          type: "p",
          text: 'When they came back, Theo was walking backward down the narrow street, pointing up at the sky. "That one\'s Vega," he was saying to his mother. "And that\'s the Swan, see, the wings go out like that. Dad always said it looked more like a kite." His voice was different. He sounded like someone repeating words he\'d just heard, fresh, from somebody who loved him.',
        },
        {
          type: "p",
          text: "His mother caught my eye over his head. She didn't say anything. She didn't need to.",
        },
        {
          type: "p",
          text: "The next day, Theo returned the library book. Then he took it out again.",
        },
      ],
      extraExample: {
        type: "p",
        text: "That winter, on clear nights, you could see Theo and his mother in their small front yard with their heads tipped back, wrapped in blankets, pointing. Sometimes Mrs. Okafor brought down a thermos of cocoa. Once, I stood with them, and Theo taught me the Swan.",
      },
      simplerOpening:
        "Theo found out, because children always do. He had seen Mrs. Okafor and me walking home together, talking like old friends. He knew something had changed.",
    },
    {
      id: "word-gets-out",
      title: "Word gets out",
      summary: "Everyone wants a piece",
      icon: "profile-2user",
      blocks: [
        {
          type: "p",
          text: "I should have known it couldn't stay small. Wonderful things don't. A neighbor tells a friend, the friend tells a cousin, and by the first week of December there were people on Alder Street I had never seen before, asking for directions to a side street that had no name.",
        },
        {
          type: "p",
          text: "At first, I was glad. I liked seeing strangers walk back from that narrow street with their faces changed, softer, a little dazed, the way people look coming out of a movie theater into daylight. I liked being the one they asked. For a few weeks, I'll admit, I liked being someone who knew something.",
        },
        {
          type: "p",
          text: "Then the people with clipboards arrived.",
        },
        {
          type: "p",
          text: "A man from the city came to measure the street. A woman with a camera wanted to film it for a program. Someone pushed a card through my mail slot offering a great deal of money for exclusive access, whatever that meant. A line formed in the evenings, long and noisy, people checking their phones and complaining about the cold.",
        },
        {
          type: "p",
          text: "And {topic} began to fade.",
        },
        {
          type: "p",
          text: "Not all at once. It was subtle, like a voice getting quieter in the next room. The warm smell came and went. Some evenings, people at the front of the line swore there was nothing there at all and went home angry. The man from the city wrote a report saying there was nothing unusual in the street, and he was, in his way, telling the truth.",
        },
        {
          type: "p",
          text: "I went back to my green notebook and read the rules I'd written in the first weeks. It did not like to be rushed. It could not be taken. It gave people what they needed rather than what they wanted.",
        },
        {
          type: "p",
          text: "The line wasn't patient. The cameras wanted to take. And what all those people wanted, a show, a story, a thing to own, was not what anybody needed.",
        },
        {
          type: "p",
          text: "I had brought Mrs. Okafor, and Theo, and his mother. I had been right to. But somewhere in the excitement of being needed, I had stopped asking whether I was helping or just being looked at. It was not a comfortable thing to understand about myself, sitting at my kitchen table in the gray December light. I understood it anyway.",
        },
      ],
      extraExample: {
        type: "p",
        text: "One evening I saw a little girl at the very back of the line, holding her father's hand, waiting with total patience while everyone around her fidgeted. When she finally reached the front, the people ahead of her said there was nothing there. She stood very still for a moment. Then she smiled, the way you smile when someone whispers something kind.",
      },
      simplerOpening:
        "I should have known it wouldn't stay a secret. Good things never do. One person tells another, and by December, strangers were asking for directions.",
    },
    {
      id: "last-time",
      title: "The last time",
      summary: "Letting go",
      icon: "moon",
      blocks: [
        {
          type: "p",
          text: "I went back one last time on the longest night of the year. It had snowed that afternoon, and the line had given up and gone home. The cameras had moved on to something else. The narrow street was empty, and so quiet that I could hear the snow settling on the rooftops.",
        },
        {
          type: "p",
          text: "I almost didn't expect to find anything. But I walked slowly, the way I'd learned, and turned the corner, and {topic} was still there. Fainter than before. Like a lamp left on in a house where everyone has gone to bed.",
        },
        {
          type: "p",
          text: "I stood in the snow for a long time. I didn't ask for anything. I think that was the first time I had come without wanting something, even if it was only to be amazed.",
        },
        {
          type: "p",
          text: '"Thank you," I said, out loud, to the empty street. It felt ridiculous. I said it anyway.',
        },
        {
          type: "p",
          text: "And then I understood what it had given me, and it wasn't what I'd thought. I had believed, for weeks, that the wonderful thing was {topic} itself. That the magic lived in that narrow street. But the strange, warm thing at the end of the road had only done one thing for me. It had made me stop. It had turned me around, gently, and pointed me back at Alder Street, at Mrs. Okafor's geraniums and Theo's front step and all the windows I'd walked past for years without looking in.",
        },
        {
          type: "quote",
          text: "It had turned me around, gently, and pointed me back at my own street.",
        },
        {
          type: "p",
          text: "I didn't need it anymore. That was the truth, and it was sad and good at the same time, like the last day of a vacation.",
        },
        {
          type: "p",
          text: "I turned and walked back the way I'd come. At the corner, I looked over my shoulder once. The light, or the warmth, or whatever it had been, was a little dimmer still. Not gone. Just resting, I thought. Waiting, in its patient way, for the next person who would take the long way home without knowing why.",
        },
        {
          type: "p",
          text: "When I got back to Alder Street, every window on the block seemed to be lit. Mrs. Okafor was on her landing in her bathrobe. Theo was in his yard in the snow, looking up. They both waved when they saw me. I waved back, and for the first time in my life, it didn't feel like a habit.",
        },
      ],
      extraExample: {
        type: "p",
        text: "My footprints in the snow led into the narrow street and out again. In the morning, I went to look, and found that only one set remained, the set leading home. The others had filled in overnight as if I had never been there at all.",
      },
      simplerOpening:
        "I went back one last time, on the longest night of the year. It had snowed. The crowds were gone, and the little street was empty and quiet.",
    },
    {
      id: "after",
      title: "After",
      summary: "What stays",
      icon: "tree",
      blocks: [
        {
          type: "p",
          text: "It's spring now. The narrow street is just a narrow street, as far as anyone can tell. The man from the city has filed his report. The woman with the camera made a short piece about a different town entirely. Most people who came that winter have decided they imagined it, which is probably easier for them, and I don't argue.",
        },
        {
          type: "p",
          text: "But Alder Street is not the same.",
        },
        {
          type: "p",
          text: "On Sunday afternoons, we eat together now. It started by accident, with Mrs. Okafor and too much soup, and it grew. Theo and his mother bring bread. The man from the laundromat, whose name turns out to be Samuel, brings a folding table and, once, finally, a new part for the broken dryer. We sit in the little shared yard behind the bakery when the weather's good, and in Mrs. Okafor's crowded front room when it isn't.",
        },
        {
          type: "p",
          text: "Mrs. Okafor's sister came to visit in March, for the first time in five years. They argued about everything and held hands the whole time. Theo knows every constellation in the northern sky and has started on the southern ones, out of a sense of fairness. His mother laughs more. So does Samuel. So, I'm told, do I.",
        },
        {
          type: "p",
          text: "I still get up at a quarter to seven. I still use the blue mug. But I take a different way to the bus stop most mornings, just to see what's there, and I'm late more often than I used to be, and I find I don't mind.",
        },
        {
          type: "p",
          text: "Sometimes, on quiet evenings, I walk past the end of that narrow street. I don't turn in. I just slow down for a moment and feel the air. Once or twice, I've thought I caught that warm smell again, faint, like an oven door opening somewhere far away.",
        },
        {
          type: "p",
          text: "If you asked anyone on Alder Street to describe me now, I suspect they'd start the same way: {hero}. That's still true, and I'm glad of it. But I think they would keep going. They'd tell you about the soup, and the stars, and the geraniums that need watering at eight. They'd tell you I'm the one who knocks on doors.",
        },
        {
          type: "p",
          text: "As for {topic}, I've stopped needing to understand it. Some things aren't meant to be kept. They're meant to pass through, the way weather does, and leave the street a little greener than they found it.",
        },
      ],
      extraExample: {
        type: "p",
        text: "On the first warm Sunday of May, Theo stood on a chair in the yard and gave a short speech. It was mostly about Saturn. But at the end, he raised his cup of lemonade toward the end of the street, toward the narrow street with no name, and everyone, without a word, raised theirs too.",
      },
      simplerOpening:
        "It's spring now. The little street looks like any other street. Most people from that winter think they imagined it, and I don't argue.",
    },
  ],
};
