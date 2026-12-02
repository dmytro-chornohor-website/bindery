import type { SourceBook } from "@/lib/book";

/**
 * Fallback memoir or family history, told in the first person by the author.
 * Placeholders: {topic} the subject in lowercase ("growing up on a farm", "my grandmother's life in Odesa"),
 * {hero} whose story it is, as an object ("my grandmother", "my own childhood"),
 * {setting} the era and place as a noun phrase completing "it begins in ..." ("a small town in the 1960s").
 * {hero} and {setting} only follow a preposition or a verb, never start a sentence.
 * It pairs with "Your touch": the author's own memory goes in, word for word.
 */
export const memoirTemplate: SourceBook = {
  id: "memoir-template",
  genre: "memoir",
  template: true,
  idea: "",
  kicker: "A memoir",
  defaultMood: "warm",
  defaults: {},
  titleOptions: [
    { title: "Where We Began", subtitle: "A memoir of {topic}" },
    { title: "Before I Forget", subtitle: "A memoir of {topic}" },
    { title: "What We Carried", subtitle: "A family history" },
    { title: "The Kitchen Table Years", subtitle: "A memoir of {topic}" },
    { title: "All the Years Between", subtitle: "A family history of {topic}" },
    { title: "The Long Way Home", subtitle: "A memoir" },
    { title: "For the Ones Who Come After", subtitle: "A memoir of {topic}" },
  ],
  chapters: [
    {
      id: "where-it-begins",
      title: "Where it begins",
      summary: "The place and the time it all started",
      icon: "home",
      blocks: [
        {
          type: "p",
          text: 'I have been meaning to write this down for years. Every time someone at a family dinner says "tell the one about...", I realize how much of it lives only in my head, and how little time a head has. So this is a book about {hero}. It is also, I\'ve come to understand, a book about {topic}.',
        },
        {
          type: "p",
          text: "It begins in {setting}. When I close my eyes I can still walk through it: the creak of the third stair, the smell of coal smoke and wet wool in winter, the radio in the kitchen that was never quite tuned to anything. Memory is unreliable about dates and very reliable about smells.",
        },
        {
          type: "p",
          text: "We did not have much, though I didn't know that then. Children measure wealth in other things: whether there is someone to come home to, whether the kitchen is warm, whether anyone laughs at dinner. By those measures, we were not poor at all.",
        },
        {
          type: "quote",
          text: "Memory is unreliable about dates and very reliable about smells.",
        },
        {
          type: "p",
          text: "I should say at the start that this is my version. My brother remembers some of it differently, and my aunt would dispute the bit about the goat. Where I'm not sure, I've said so. Where I am sure, I've written it the way it felt, which is its own kind of truth.",
        },
        {
          type: "p",
          text: "If you're reading this, you are probably family, or someone who became family along the way. You may know some of these stories already. I hope you'll find a few you don't, and that they explain some things: why we eat what we eat, why we say what we say, why certain songs make the older ones go quiet.",
        },
        {
          type: "p",
          text: "So let me take you back. Mind the third stair.",
        },
      ],
      extraExample: {
        type: "p",
        text: "One detail I keep returning to: the tin on the top shelf of the larder, with a picture of a ship on the lid. It held buttons, string, coins from three different countries, and a single photograph nobody would explain. I was forty before I found out who was in it.",
      },
      simplerOpening:
        "I've wanted to write this down for years. So much of it lives only in my memory. This book is about {hero}, and it starts in {setting}.",
    },
    {
      id: "people",
      title: "The people who shaped it",
      summary: "The faces at the table, and what each one gave",
      icon: "profile-2user",
      blocks: [
        {
          type: "p",
          text: "A family is a story told by many voices at once, most of them interrupting. These are the people at the centre of mine, the ones without whom none of this would have happened, or at least would have happened much more quietly.",
        },
        {
          type: "p",
          text: "My grandmother was the first up and the last to bed, and in between she ran the house like a ship's captain who also happened to bake. She could silence a room with one raised eyebrow and fill it again with a single story. Everything I know about patience, I learned watching her knead dough.",
        },
        {
          type: "p",
          text: "My grandfather spoke less, and so we listened harder. He had a habit of answering serious questions with a long pause and a short sentence, and the sentence was almost always right. When he laughed, which was rarely, the whole table laughed with him without knowing why.",
        },
        {
          type: "p",
          text: "Then there were the others: the aunt who sent parcels from abroad wrapped in newspaper we couldn't read, the neighbor who was not family but sat at every Christmas table, the cousin who was always in trouble and always forgiven. Each of them taught me something, usually without meaning to.",
        },
        {
          type: "quote",
          text: "A family is a story told by many voices at once, most of them interrupting.",
        },
        {
          type: "p",
          text: "I didn't understand, when I was young, that these people were also young once: that they had hopes and fears and foolish moments of their own before they became the fixed points of my world. Writing this, I've tried to see them as they were, not only as I needed them to be.",
        },
        {
          type: "p",
          text: "If you knew them, you'll recognize them, I hope. If you didn't, I wish you had. The next best thing is this chapter.",
        },
      ],
      extraExample: {
        type: "p",
        text: "My grandmother kept a list of birthdays on the inside of the kitchen cupboard, in pencil, going back sixty years. When someone died, she didn't cross them out. She just drew a small star beside the name and kept baking them a cake on the day, which we ate in their honor.",
      },
      simplerOpening:
        "These are the people who shaped this story. Some were loud, some were quiet, and each of them taught me something.",
    },
    {
      id: "home-table",
      title: "The house and the table",
      summary: "Rooms, rituals and the meals we still make",
      icon: "cake",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Every family has a place where its stories are told. Ours was the kitchen table: scrubbed pine, one leg shorter than the others, a burn mark in the shape of a country nobody could name. Most of what matters in this book was said at that table.",
        },
        {
          type: "p",
          text: "Sunday was the day the table earned its keep. By noon it held more dishes than there were plates, and more people than there were chairs, and nobody minded standing. The menu didn't change in thirty years, and asking for it to change would have been unthinkable.",
        },
        {
          type: "p",
          text: "There were rituals I didn't know were rituals until I left home and found that other families didn't have them: bread torn, never cut; the first spoonful for whoever cooked; a minute of quiet before the meal that wasn't quite a prayer and wasn't quite not one.",
        },
        {
          type: "p",
          text: "The house itself was small and always full. Coats piled on the bed. Children asleep under the table by the end of the evening. Someone singing in the scullery while washing up, and someone else telling them to stop, and nobody stopping.",
        },
        {
          type: "p",
          text: "I still make the soup. I've never got it quite right, and I've decided that's the point. It's supposed to taste like it did then, and it can't, so every time I make it I remember why.",
        },
      ],
      extraExample: {
        type: "p",
        text: 'The recipe was never written down. When I finally asked for it, I was told: "A handful of this, some of that, and cook it until it smells like home." I\'ve since watched three relatives make it, and each insists the others do it wrong.',
      },
      simplerOpening: "Our stories were told at the kitchen table. Most of what matters in this book was said there.",
    },
    {
      id: "turning-points",
      title: "Turning points",
      summary: "The moments after which nothing was the same",
      icon: "refresh-2",
      blocks: [
        {
          type: "p",
          text: "Every life has a handful of days that split it into before and after. Some you see coming. Most you only recognize years later, looking back at an ordinary morning and realizing it was the last of its kind.",
        },
        {
          type: "p",
          text: "The first turning point in this story was a leaving. Someone packed a single suitcase and went somewhere new because staying was no longer possible, or no longer enough. I've heard the story told as an adventure and as a tragedy, depending on who's telling it and how late it is.",
        },
        {
          type: "p",
          text: "The second was an arrival: a new place, a new language, a new set of rules nobody explained. It took years to feel at home, and in some ways it never quite happened. But the children grew up there, and for them, it simply was home.",
        },
        {
          type: "p",
          text: "Then there were the quieter turns. A letter that brought bad news. A job that came at exactly the right moment. A chance meeting at a dance that, two years later, became a wedding with forty guests and one very nervous groom.",
        },
        {
          type: "quote",
          text: "Most turning points you only recognize years later, looking back at an ordinary morning.",
        },
        {
          type: "p",
          text: "I've tried to tell these as they happened, without making them grander or smaller than they were. People in my family tend to tell the hard parts with a joke. I've kept the jokes, because they are part of how we survived the hard parts.",
        },
        {
          type: "p",
          text: "When I look back, what strikes me most is not how much changed, but how much was carried through every change: a way of laughing, a few recipes, a stubbornness that has served us both well and badly.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Among the papers I found a train ticket, one way, punched and folded into quarters, tucked inside a prayer book. No name, no note. Just the date and the destination. Everything that came after this book began with that ticket.",
      },
      simplerOpening: "Some days split a life into before and after. These are ours.",
    },
    {
      id: "quiet-years",
      title: "The years nobody talks about",
      summary: "The hard stretch, told gently",
      icon: "moon",
      longOnly: true,
      blocks: [
        {
          type: "p",
          text: "Every family has a few years that get skipped over at dinner. Ours are no different. I've thought for a long time about whether to include them, and decided that leaving them out would make the rest of the story less true.",
        },
        {
          type: "p",
          text: "They were years of not enough: not enough money, not enough work, not enough answers. People did what they had to, and some of what they had to do they never spoke of again. I've written only what I know for certain, and I've left the rest to the people it belongs to.",
        },
        {
          type: "p",
          text: "What I can say is that kindness turned up in unexpected places. A landlord who forgot to collect the rent for three months. A neighbor who left a sack of potatoes on the step and never admitted to it. A teacher who noticed a child was hungry and quietly shared lunch.",
        },
        {
          type: "p",
          text: "We came through. Not unchanged, but together, which is what counts. If these years left a mark on us, it is this: we never let anyone leave our table hungry, and we never ask why they came.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Years later, my mother found the potato neighbor's name in an old address book and wrote to thank her. The reply came back in a shaky hand: \"I don't know what you mean. But I'm glad you were all right.\"",
      },
      simplerOpening: "Every family has a few hard years nobody talks about. I've decided to include ours, gently.",
    },
    {
      id: "what-it-taught",
      title: "What it taught me",
      summary: "Looking back, and what I understand now",
      icon: "lamp-on",
      blocks: [
        {
          type: "p",
          text: "Writing this book has been a way of asking a question I couldn't ask while the people in it were alive, or while I was too young to know it was a question: what did all of it mean? I don't have a tidy answer. I have a few things I'm sure of.",
        },
        {
          type: "p",
          text: "I learned that love in my family was mostly shown, not said. It was in the extra potato on your plate, the coat lent and never asked back, the long walk to the station at five in the morning to wave someone off. Nobody said the words much. They didn't need to.",
        },
        {
          type: "p",
          text: "I learned that people are more than the worst thing they did and more than the best. The relatives who disappointed me also, at other times, saved me. Memory wants heroes and villains; real families mostly have tired people doing their best.",
        },
        {
          type: "quote",
          text: "Memory wants heroes and villains; real families mostly have tired people doing their best.",
        },
        {
          type: "p",
          text: "And I learned that stories are a kind of inheritance. The house is long gone. The furniture went to cousins, or to the tip. But the stories came with me, and now they come with you.",
        },
        {
          type: "p",
          text: "When I think about {topic} now, I don't feel sad, exactly. I feel lucky to have been there, and luckier still to have had the time to write it down.",
        },
      ],
      extraExample: {
        type: "p",
        text: "My grandfather's answer to almost every difficulty was the same four words: \"We'll see in spring.\" As a child I found it maddening. As an adult, I've said it to my own children more times than I can count, and I've come to believe it's the wisest thing anyone ever told me.",
      },
      simplerOpening: "Writing this made me ask what it all meant. I don't have a neat answer, but I'm sure of a few things.",
    },
    {
      id: "for-those-after",
      title: "For the ones who come after",
      summary: "A letter to whoever reads this next",
      icon: "send-2",
      blocks: [
        {
          type: "p",
          text: "This last chapter is for you, whoever you are, reading this years from now. Perhaps you found this book in a box in an attic. Perhaps someone gave it to you on a birthday and said \"you should read this\", and you've finally got round to it. Either way, I'm glad you're here.",
        },
        {
          type: "p",
          text: "You come from people who were stubborn, funny, frightened and brave, often in the same afternoon. They made mistakes. They carried on. Some of their best qualities have probably skipped a generation and landed in you. Some of their worst ones too; I'm sorry about that.",
        },
        {
          type: "p",
          text: "If I could tell you one thing, it would be this: ask the old ones their stories while you can. Ask the boring questions: what did you eat, where did you sleep, what did the street sound like? Those are the answers you'll want one day, and they're the first to disappear.",
        },
        {
          type: "list",
          items: [
            'Write down the recipes, even the ones that are only "a handful of this"',
            "Label the photographs, with names, places and years",
            "Keep the letters, even the dull ones",
            "Add your own chapter to this book",
          ],
        },
        {
          type: "p",
          text: "This book is about {hero}. But really, I've come to see, it is about you: the person all of this was leading to. What happens next is yours to write.",
        },
      ],
      extraExample: {
        type: "p",
        text: "On the last page of my grandmother's recipe notebook, after the final recipe, she had written: \"For whoever has this next. Make it your own.\" I've left a blank page at the end of this book for the same reason.",
      },
      simplerOpening: "This last chapter is for you, reading this years from now. I'm glad you're here.",
    },
  ],
};
