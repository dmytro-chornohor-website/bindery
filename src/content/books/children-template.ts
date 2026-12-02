import type { SourceBook } from "@/lib/book";

/**
 * Fallback children's story for any idea: short read-aloud chapters, simple sentences, a refrain to join in.
 * Placeholders: {hero} the main character as typed ("Nora" or "a little fox"), {Hero} capitalized,
 * {topic} the premise in lowercase ("a fox who is afraid of the dark").
 * {hero} only appears where a name and "a little fox" both read well ("there was {hero}", "the story of {hero}");
 * elsewhere the hero is "the little one", so no gendered pronouns are needed.
 */
export const childrenTemplate: SourceBook = {
  id: "children-template",
  genre: "children",
  template: true,
  idea: "",
  kicker: "A children's story",
  defaultMood: "playful",
  defaults: {},
  titleOptions: [
    { title: "Little Steps, Big World", subtitle: "A read-aloud story about {topic}" },
    { title: "Off We Go!", subtitle: "A story about {topic}" },
    { title: "The Very Big Adventure", subtitle: "A read-aloud story about {topic}" },
    { title: "Small and Brave", subtitle: "A bedtime story about {topic}" },
    { title: "Hello, Big World", subtitle: "A story to read together" },
    { title: "One More Story", subtitle: "A read-aloud story about {topic}" },
    { title: "The Night Everything Twinkled", subtitle: "A bedtime story" },
  ],
  chapters: [
    {
      id: "wish",
      title: "A wish at the window",
      summary: "Where our story begins",
      icon: "star",
      blocks: [
        {
          type: "p",
          text: "Are you snuggled in? Good. Tonight's story is about {topic}. And it begins, as the best stories do, at a window.",
        },
        {
          type: "p",
          text: "Once upon a time there was {hero}. Every evening, the little one sat at the window and looked out at the big wide world.",
        },
        {
          type: "p",
          text: 'The world was very big. The little one was very small. "One day," the little one whispered to the glass, "I am going to go out there and see it all."',
        },
        {
          type: "p",
          text: "The moon listened. The moon always listens. And the moon winked, just once, the way the moon does when it has a plan.",
        },
        {
          type: "quote",
          text: "Little steps, big world. Little steps, big world.",
        },
        {
          type: "p",
          text: 'That night, the little one dreamed of hills and rivers and roads that went on and on. In the dream there was a voice, soft as a blanket, that said: "Tomorrow. Tomorrow is the day."',
        },
        {
          type: "p",
          text: "And when the sun came up, pink and yellow and warm, the little one was already awake, with both shoes on the right feet, ready to go.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Into a small bag went three important things: an apple for being hungry, a scarf for being cold, and a button for luck. Can you guess which one will be most useful?",
      },
      simplerOpening:
        "Once there was {hero}. Every night, the little one looked out of the window and made a wish: one day, I will see the big world.",
    },
    {
      id: "off-we-go",
      title: "Off we go",
      summary: "The first steps out of the door",
      icon: "send-2",
      blocks: [
        {
          type: "p",
          text: "Out of the door went the little one. Down the path. Past the gate. Step, step, hop. Step, step, hop.",
        },
        {
          type: "p",
          text: 'The grass was wet and sparkly. A snail was having breakfast on a leaf. "Good morning, snail!" said the little one. The snail did not answer, because snails are busy, but it waved one wiggly eye.',
        },
        {
          type: "p",
          text: 'The path went up a hill. Up, up, up. It was hard work. The little one puffed and puffed. "Little steps," the little one said. "Little steps, big world."',
        },
        {
          type: "p",
          text: "And at the top of the hill, the whole world spread out like a picnic blanket. There were fields of yellow and fields of green. There was a river like a silver ribbon. There was a town with red roofs, and far away, the sea.",
        },
        {
          type: "p",
          text: '"Oh," said the little one. Sometimes "oh" is the only word big enough.',
        },
        {
          type: "p",
          text: "A breeze came along and tugged at the scarf. Come on, it seemed to say. There's more. There's always more.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Halfway down the other side, a puddle looked up with the whole sky inside it. The little one jumped right in. Splash! Now there were two skies, and both of them were wobbling with laughter.",
      },
      simplerOpening: "Out of the door went the little one. Down the path, past the gate. Step, step, hop!",
    },
    {
      id: "new-friend",
      title: "A new friend",
      summary: "Someone else who is far from home",
      icon: "profile-2user",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "By the river sat a duck. It was not a happy duck. It was a duck with a very long face, which is hard for a duck.",
        },
        {
          type: "p",
          text: '"What\'s the matter?" asked the little one.',
        },
        {
          type: "p",
          text: '"I\'ve lost my way," said the duck. "I followed a butterfly, and then another butterfly, and now I don\'t know where my pond is."',
        },
        {
          type: "p",
          text: 'The little one thought very hard. Then out of the bag came the apple. "Here," said the little one. "Thinking is easier when you\'re not hungry." They shared it, one bite each, crunch, crunch, crunch.',
        },
        {
          type: "p",
          text: '"Your pond," said the little one, "does it have tall reeds and a willow tree?" The duck nodded. "I saw it from the top of the hill! Come on. We\'ll go together."',
        },
        {
          type: "p",
          text: "So off they went, the little one and the duck. Step, step, hop. Waddle, waddle, flap. It is much less scary to be lost when you are lost with a friend.",
        },
      ],
      extraExample: {
        type: "p",
        text: 'On the way, the duck taught the little one how to say "quack" properly, from the tummy, not the throat. By the willow tree, they were quacking in harmony.',
      },
      simplerOpening: 'By the river sat a sad duck. "I\'m lost," said the duck. "I can\'t find my pond."',
    },
    {
      id: "tricky-part",
      title: "The tricky part",
      summary: "Being brave when it matters",
      icon: "moon",
      blocks: [
        {
          type: "p",
          text: "Every adventure has a tricky part. This is ours. Are you ready? Hold on to your blanket.",
        },
        {
          type: "p",
          text: 'The path went into a wood. The trees were tall, and the shadows were long, and somewhere a branch went creak. The little one stopped. "I don\'t like it in here," the little one said, in a very small voice.',
        },
        {
          type: "p",
          text: "Being brave does not mean not being scared. Being brave means being scared and taking one little step anyway.",
        },
        {
          type: "quote",
          text: "Being brave means being scared and taking one little step anyway.",
        },
        {
          type: "p",
          text: "So the little one took one little step. And another. Creak went the branch. \"Hello, branch,\" said the little one. It's funny how a creak sounds friendlier once you've said hello to it.",
        },
        {
          type: "p",
          text: "Then something glowed. One light, then two, then a hundred: fireflies, rising out of the grass like tiny lanterns, lighting up the path all the way to the other side.",
        },
        {
          type: "p",
          text: '"Thank you," whispered the little one. The fireflies blinked, which is how fireflies say "you\'re welcome", and the wood didn\'t feel dark at all anymore.',
        },
      ],
      extraExample: {
        type: "p",
        text: "One firefly stayed close the whole way through, blinking on the little one's shoulder. At the edge of the wood it flew up, up, up, until it was hard to tell which lights were fireflies and which were stars.",
      },
      simplerOpening:
        "The path went into a dark wood. The little one felt scared. But the little one took one small step anyway.",
    },
    {
      id: "everyone-helps",
      title: "Everyone helps",
      summary: "Big things are done together",
      icon: "like",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "On the far side of the wood, a cart was stuck in the mud. A farmer was pushing. A dog was pulling. A cat was watching, because cats are good at watching.",
        },
        {
          type: "p",
          text: '"Can I help?" asked the little one.',
        },
        {
          type: "p",
          text: 'The farmer laughed, kindly. "You\'re very small," the farmer said. "But every bit of push counts. On three!"',
        },
        {
          type: "p",
          text: "One, two, three, PUSH! The farmer pushed and the dog pulled and the little one pushed with all the push a little one has. Even the cat stood up. And with a slurp and a squelch, out came the cart.",
        },
        {
          type: "p",
          text: "Everybody cheered. The farmer gave the little one a ride on the cart, all the way to the top of the next hill, where you could see home, very small and very far away, with its window glowing.",
        },
      ],
      extraExample: {
        type: "p",
        text: "The dog licked the little one's hand, which in dog means \"well done, partner\". The cat did not lick anyone's hand, but it purred, and from a cat, that is a medal.",
      },
      simplerOpening: "A cart was stuck in the mud. The little one helped push. One, two, three, PUSH!",
    },
    {
      id: "home-again",
      title: "Home again",
      summary: "The best part of every adventure",
      icon: "home",
      blocks: [
        {
          type: "p",
          text: "The sun was going down, orange and sleepy. The little one walked the last bit of the way home. Step, step, hop. Step, step... yawn.",
        },
        {
          type: "p",
          text: 'There was the gate. There was the path. And there was the window, with the lamp lit and someone waiting, someone who opened the door and said, "There you are! How was the big world?"',
        },
        {
          type: "p",
          text: '"Big," said the little one. "Very big. And I was small. But I was brave."',
        },
        {
          type: "p",
          text: "Supper was warm. The bath was bubbly. The pillow was the softest pillow in the whole wide world, which the little one could now say for certain, having seen most of it.",
        },
        {
          type: "quote",
          text: "Little steps, big world. Goodnight, big world.",
        },
        {
          type: "p",
          text: 'At the window, the moon was waiting. It winked, just once. "Thank you," whispered the little one. "Same time tomorrow?"',
        },
        {
          type: "p",
          text: "And the moon, which always listens, smiled. And that is the story of {hero}. The end. Now close your eyes, little one. Goodnight.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Under the pillow went the lucky button, for safe keeping. It hadn't been needed today. But you never know about tomorrow.",
      },
      simplerOpening: "The sun went down. The little one walked home, step by step, and someone was waiting at the door.",
    },
  ],
};
