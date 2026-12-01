import type { SourceBook } from "@/lib/types";

export const kite: SourceBook = {
  id: "kite",
  kind: "story",
  idea: "A bedtime story for my kid — a small girl, a kite and the moon",
  kicker: "A bedtime story",
  defaultMood: "playful",
  coverArt: "/images/art-kite-1.jpg",
  defaults: {
    genre: "Bedtime story",
    hero: "Pip, a small girl with a big kite",
    readerAge: "kids",
  },
  titleOptions: [
    { title: "Pip and the Moon Kite", subtitle: "A bedtime story" },
    { title: "Hold On Tight, Pip", subtitle: "A little girl, a big kite and the moon" },
    { title: "The Kite That Wanted the Moon", subtitle: "A story for sleepy heads" },
    { title: "Tug, Tug, Up!", subtitle: "Pip's night in the sky" },
    { title: "Pip Goes Visiting", subtitle: "A moonlit bedtime story" },
    { title: "Up Past the Clouds", subtitle: "A gentle story for bedtime" },
    { title: "A Kite for the Moon", subtitle: "A bedtime story to read aloud" },
  ],
  chapters: [
    {
      id: "big-kite",
      title: "Pip and her big kite",
      summary: "A very small girl and a very big kite",
      icon: "brush",
      blocks: [
        {
          type: "p",
          text: "Pip was small. She was smaller than the garden gate. She was smaller than the big red mailbox. She was even smaller than her own shadow at suppertime.",
        },
        {
          type: "p",
          text: "But Pip had a kite, and her kite was big.",
        },
        {
          type: "p",
          text: "Grandpa Joe had made it for her. He made it from blue paper, two thin sticks and a ball of string as long as a whole street. Then he tied on a tail of yellow ribbons, one, two, three, four, five, so it would dance when it flew.",
        },
        {
          type: "p",
          text: '"That kite is bigger than you are," said the man at the bakery.',
        },
        {
          type: "p",
          text: '"That kite is bigger than you are," said the lady with the spotted dog.',
        },
        {
          type: "p",
          text: '"I know," said Pip. "That\'s why I like it."',
        },
        {
          type: "p",
          text: "Every afternoon, Pip and Grandpa Joe climbed to the top of Hilltop Hill. Pip held the string. Grandpa Joe held the kite up high. Then the wind came puffing over the grass, and Grandpa Joe let go.",
        },
        {
          type: "p",
          text: "Up went the kite. Up, up, up.",
        },
        {
          type: "p",
          text: "Tug, tug, went the string.",
        },
        {
          type: "p",
          text: '"Hold on tight," said Grandpa Joe.',
        },
        {
          type: "p",
          text: "And Pip held on tight.",
        },
        {
          type: "p",
          text: "The kite always flew higher than the trees and higher than the church. But Pip noticed something. No matter how high it went, the kite always seemed to want to go higher still. It wiggled and pulled at the sky, as if it were looking for something far, far away.",
        },
      ],
      extraExample: {
        type: "p",
        text: "At night, the kite rested in the corner of Pip's room, with its yellow tail curled up on the floor like a sleeping cat. Sometimes, when the window was open, the ribbons gave a little flutter, as if the kite were dreaming of wind.",
      },
      simplerOpening:
        "Pip was very small. She was smaller than the gate and smaller than the mailbox. She was even smaller than her own shadow.",
    },
    {
      id: "evening-wind",
      title: "The evening wind",
      summary: "The moon comes up, and the kite pulls",
      icon: "moon",
      blocks: [
        {
          type: "p",
          text: "One evening, after supper, the wind came knocking at the window. Tap, tap, tap.",
        },
        {
          type: "p",
          text: '"That\'s a kite-flying wind," said Grandpa Joe.',
        },
        {
          type: "p",
          text: '"But it\'s nearly bedtime," said Pip.',
        },
        {
          type: "p",
          text: 'Grandpa Joe smiled a slow smile. "Then we\'ll be quick."',
        },
        {
          type: "p",
          text: "So Pip put her coat on over her pajamas, and her boots on over her socks, and they walked up Hilltop Hill in the soft blue dark.",
        },
        {
          type: "p",
          text: "At the top, everything was quiet. The birds had gone to bed. The houses below had little yellow windows. And just above the trees, the moon was rising. It was round and white, like a plate of milk.",
        },
        {
          type: "p",
          text: "Grandpa Joe held the kite up high. The wind came puffing over the grass. Grandpa Joe let go.",
        },
        {
          type: "p",
          text: "Up went the kite. Up, up, up.",
        },
        {
          type: "p",
          text: "Tug, tug, went the string. But this time the tugs were bigger. TUG. TUG.",
        },
        {
          type: "p",
          text: "The kite did not wiggle this way and that way. It flew in one straight line, right toward the big white moon.",
        },
        {
          type: "p",
          text: '"Grandpa," whispered Pip. "I think my kite wants to go to the moon."',
        },
        {
          type: "p",
          text: "Grandpa Joe looked at the kite. He looked at the moon. He looked at Pip.",
        },
        {
          type: "p",
          text: '"Well," he said, "then hold on tight."',
        },
      ],
      extraExample: {
        type: "p",
        text: "A little way down the hill, a family of rabbits sat up in the grass to watch. Their noses twitched. Their ears stood tall. They had never seen a kite at night before, and they did not want to miss a thing.",
      },
      simplerOpening: "One evening after supper, the wind tapped on the window. Tap, tap, tap. It was a perfect kite wind.",
    },
    {
      id: "up-up-up",
      title: "Up, up, up",
      summary: "Pip's feet leave the grass",
      icon: "arrow-right",
      blocks: [
        {
          type: "p",
          text: "Pip held on tight.",
        },
        {
          type: "p",
          text: "Tug, went the string. Pip's toes went up on tiptoe.",
        },
        {
          type: "p",
          text: "Tug, went the string. Pip's boots came off the grass.",
        },
        {
          type: "p",
          text: "Tug, went the string, very gently. And Pip floated up into the air, as light as a dandelion seed.",
        },
        {
          type: "p",
          text: '"Grandpa!" she called. "I\'m flying!"',
        },
        {
          type: "p",
          text: '"So you are," called Grandpa Joe, waving his hat. "Say hello to the moon for me. And come home by bedtime!"',
        },
        {
          type: "p",
          text: "Pip was not scared. The wind was warm. The string was strong. And the kite pulled her along as kindly as a hand.",
        },
        {
          type: "p",
          text: "Up she went. Up, up, up.",
        },
        {
          type: "p",
          text: 'She floated over the top of Hilltop Hill. She floated over the bakery, where the man was locking the door. She floated over the lady with the spotted dog, who was taking him for his last little walk. The dog looked up and said, "Woof?" very quietly, as if he could not quite believe it.',
        },
        {
          type: "p",
          text: "Then Pip floated over her very own house. She saw the red roof. She saw the chimney. She saw her bedroom window, with her bed inside, all ready and waiting.",
        },
        {
          type: "p",
          text: "Far below, Grandpa Joe was as small as a button.",
        },
        {
          type: "p",
          text: '"Now who\'s small?" said Pip, and she giggled all the way up into the sky.',
        },
      ],
      extraExample: {
        type: "p",
        text: 'The streetlights below looked like a long necklace of golden beads. Pip counted them as she floated past, one, two, three, four, until there were too many to count, and she simply said, "Lots."',
      },
      simplerOpening: "Pip held on tight. The string tugged, and up she went on tiptoe.",
    },
    {
      id: "sleepy-owl",
      title: "The sleepy owl",
      summary: "A wise friend on the way",
      icon: "message-question",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "High above the town stood the tallest tree in the whole wide world. Well, it was the tallest tree Pip had ever seen. At the very top, on the very last branch, sat an owl.",
        },
        {
          type: "p",
          text: "The owl had big round eyes and soft brown feathers. When Pip floated past, the owl turned her head all the way around to look.",
        },
        {
          type: "p",
          text: '"Hoo," said the owl. "Hoo goes there?"',
        },
        {
          type: "p",
          text: '"It\'s me, Pip," said Pip. "And my kite."',
        },
        {
          type: "p",
          text: '"Hoo," said the owl. "And where are you going so late, little Pip?"',
        },
        {
          type: "p",
          text: '"We\'re going to visit the moon," said Pip.',
        },
        {
          type: "p",
          text: 'The owl blinked one slow blink. "The moon," she said. "How lovely. I talk to the moon every night, you know. It is a very good listener. But it does get lonely, up there all by itself, when everybody else is asleep."',
        },
        {
          type: "p",
          text: '"Then I\'ll keep her company," said Pip. "Just for a little while."',
        },
        {
          type: "p",
          text: '"Hoo," said the owl, and it sounded like a smile. She fluffed out her feathers and pulled one soft little feather free. "Take this to the moon from me. Tell the moon the owl says goodnight."',
        },
        {
          type: "p",
          text: "Pip tucked the feather into her coat pocket, safe and snug.",
        },
        {
          type: "p",
          text: '"Thank you, Owl," she said.',
        },
        {
          type: "p",
          text: '"Hold on tight," said the owl.',
        },
        {
          type: "p",
          text: "And Pip held on tight, and up she went, while the owl watched with her big round eyes until Pip was only a tiny speck in the dark blue sky.",
        },
      ],
      extraExample: {
        type: "p",
        text: 'Down in the tree, three baby owls peeped out of their hole. "Was that a girl?" asked the first. "With a kite?" asked the second. The third one didn\'t ask anything. He was already fast asleep.',
      },
      simplerOpening: "High above the town was a very tall tree. At the very top sat an owl with big round eyes.",
    },
    {
      id: "cloud-sheep",
      title: "The cloud sheep",
      summary: "Counting soft clouds in the sky",
      icon: "star",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Up and up went Pip, until she reached the clouds.",
        },
        {
          type: "p",
          text: "The clouds were soft and white and puffy. They drifted slowly across the sky. And when Pip looked closely, she saw that they were not clouds at all. They were sheep. Fluffy cloud sheep, with little gray noses, munching on the night air.",
        },
        {
          type: "p",
          text: '"Baa," said the cloud sheep, softly, so as not to wake anyone below.',
        },
        {
          type: "p",
          text: '"Hello, sheep," whispered Pip.',
        },
        {
          type: "p",
          text: "She began to count them as they drifted past. One cloud sheep. Two cloud sheep. Three cloud sheep, four. Five cloud sheep, six cloud sheep, seven cloud sheep, more.",
        },
        {
          type: "p",
          text: 'Then Pip heard a tiny sound. "Baa?" It was a very small cloud lamb, all by itself, floating the wrong way.',
        },
        {
          type: "p",
          text: '"Are you lost?" asked Pip.',
        },
        {
          type: "p",
          text: '"Baa," said the cloud lamb, which meant yes.',
        },
        {
          type: "p",
          text: 'So Pip reached out her hand, very gently, and gave the little lamb a soft push, the way you push a balloon. The lamb floated across the sky, past one sheep, past two sheep, past three, until it bumped into a big cloud sheep who said, "Baa!" in a very happy way. And the little lamb snuggled up close beside her.',
        },
        {
          type: "p",
          text: '"There," said Pip. "Everybody\'s home."',
        },
        {
          type: "p",
          text: "Tug, tug, went the string. The kite was ready to go. So Pip waved goodbye to the cloud sheep, and up she went. Up, up, up, out of the clouds and into the starry sky.",
        },
      ],
      extraExample: {
        type: "p",
        text: "When Pip came out the top of the clouds, her coat was a tiny bit damp and her hair was full of little white wisps, like bits of cotton candy. She shook her head, and the wisps floated away like snow going the wrong way.",
      },
      simplerOpening: "Pip went up and up until she reached the clouds. They were soft, white and puffy.",
    },
    {
      id: "hello-moon",
      title: "Hello, Moon",
      summary: "The moon has never flown a kite",
      icon: "magic-star",
      blocks: [
        {
          type: "p",
          text: "At last, the kite slowed down. Tug went the string, very softly, and Pip landed with a little bump on something round and silver and cool.",
        },
        {
          type: "p",
          text: "It was the moon.",
        },
        {
          type: "p",
          text: "Up close, the moon was very big and very bright, and a little bit dusty, like the top of a cupboard. It had a kind face. When it saw Pip, its eyes went wide.",
        },
        {
          type: "p",
          text: '"Oh!" said the moon. "A visitor! Nobody ever visits me. Everyone is always asleep."',
        },
        {
          type: "p",
          text: '"I\'m Pip," said Pip. "And this is my kite. It wanted to see you."',
        },
        {
          type: "p",
          text: 'The moon looked at the big blue kite, dancing in the starlight with its yellow tail. "I have watched children fly kites for a thousand years," said the moon. "In the daytime, when I\'m pale and sleepy. But I have never flown one. Not even once."',
        },
        {
          type: "p",
          text: "Pip thought about that. Then she held out the string.",
        },
        {
          type: "p",
          text: '"You can hold it," she said. "Just hold on tight."',
        },
        {
          type: "p",
          text: "So the moon held the string. And the kite flew. It swooped between the stars. It twirled around a little comet. It danced and dipped and looped the loop, and its yellow tail went swish, swish, swish across the sky.",
        },
        {
          type: "p",
          text: "The moon laughed. It was a quiet, silvery laugh, like tiny bells, and everywhere the laugh went, the stars twinkled a little brighter.",
        },
        {
          type: "p",
          text: 'Down on Earth, a few people still awake looked up at the sky and said, "Isn\'t the moon bright tonight?"',
        },
        {
          type: "p",
          text: "It was. It was the brightest it had ever been.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Pip and the moon sat side by side and shared the crackers in Pip's coat pocket. The moon had never had a cracker before. It nibbled one very slowly and said it tasted like a crunchy cloud, which Pip thought was exactly right.",
      },
      simplerOpening: "At last the kite slowed down. Pip landed softly on something round and silver. It was the moon.",
    },
    {
      id: "moonbeam-slide",
      title: "The moonbeam slide",
      summary: "The long, soft way home",
      icon: "arrow-left",
      blocks: [
        {
          type: "p",
          text: "Pip gave a great big yawn. It was a yawn so big that a star nearby yawned too.",
        },
        {
          type: "p",
          text: '"Oh dear," said the moon. "It\'s way past your bedtime, isn\'t it?"',
        },
        {
          type: "p",
          text: "Pip nodded. She had promised Grandpa Joe. Home by bedtime.",
        },
        {
          type: "p",
          text: '"Then I\'ll help you home," said the moon. "It\'s the least I can do. You gave me my very first kite."',
        },
        {
          type: "p",
          text: "The moon took a deep breath and shone a long, silver moonbeam all the way down to the Earth. It was smooth and shiny, and it curved like the best slide in the whole playground.",
        },
        {
          type: "p",
          text: 'The moon handed back the string. "Thank you, Pip," it said. "I will remember tonight for another thousand years."',
        },
        {
          type: "p",
          text: '"Will you remember me?" asked Pip.',
        },
        {
          type: "p",
          text: '"Every night," said the moon. "Look up, and I\'ll be looking down."',
        },
        {
          type: "p",
          text: "So Pip sat down at the top of the moonbeam, with her kite in her arms. She held on tight.",
        },
        {
          type: "p",
          text: "And then, whoosh, down she went.",
        },
        {
          type: "p",
          text: "Down, down, down. Slowly, softly, like a feather falling. Past the twinkling stars. Past the drifting clouds. Past the tops of the tallest trees. The air was cool and smelled of grass and sleep.",
        },
        {
          type: "p",
          text: "Down, down, down, over Hilltop Hill, where the rabbits were tucked in their burrows. Over the bakery, dark and quiet. Over the red roof and the chimney.",
        },
        {
          type: "p",
          text: "Down, down, down, until the moonbeam curled right up to Pip's own bedroom window, which was open just a crack.",
        },
      ],
      extraExample: {
        type: "p",
        text: "On the way down, the kite's yellow ribbons trailed behind Pip and left a thin, sparkly line in the sky. If anyone had been awake to see it, they would have thought it was a shooting star, and made a wish.",
      },
      simplerOpening: "Pip gave a great big yawn. It was so big that a star nearby yawned too.",
    },
    {
      id: "back-in-bed",
      title: "Back in bed",
      summary: "Sleepy eyes and a moon at the window",
      icon: "home",
      blocks: [
        {
          type: "p",
          text: "Pip slid softly through the window and landed on her bed with a gentle bounce.",
        },
        {
          type: "p",
          text: "Her pillow was soft. Her blanket was warm. Everything was just where she had left it.",
        },
        {
          type: "p",
          text: 'The door opened a little, and Grandpa Joe peeped in. "There you are," he whispered. "Right on time."',
        },
        {
          type: "p",
          text: "He helped Pip out of her coat and her boots. He tucked the blanket up under her chin. He leaned the big blue kite in its corner, with its yellow tail curled up on the floor.",
        },
        {
          type: "p",
          text: '"Did you say hello to the moon?" asked Grandpa Joe.',
        },
        {
          type: "p",
          text: '"I let the moon fly my kite," said Pip, with her eyes half closed.',
        },
        {
          type: "p",
          text: '"Of course you did," said Grandpa Joe, and he kissed her on the top of her head.',
        },
        {
          type: "p",
          text: "Then he went out and left the door open, just a crack.",
        },
        {
          type: "p",
          text: "The house was quiet. The wind had gone to sleep. Outside, the moon hung in the sky, round and bright, and it seemed to be looking right in at Pip's window.",
        },
        {
          type: "p",
          text: "Pip looked up. The moon looked down.",
        },
        {
          type: "p",
          text: '"Sleep well, Moon," Pip whispered.',
        },
        {
          type: "p",
          text: "Her eyes grew heavy. Her breathing grew slow. In the corner, the kite's ribbons gave one last little flutter, and then they were still.",
        },
        {
          type: "p",
          text: "Tomorrow there would be wind again. Tomorrow there would be Hilltop Hill. But tonight, there was only a soft pillow, a warm blanket and a silver moon keeping watch.",
        },
        {
          type: "p",
          text: "And Pip, small Pip, was fast asleep.",
        },
      ],
      extraExample: {
        type: "p",
        text: "On the windowsill, where the moonlight fell, lay one tiny silver speck of moon dust. In the morning, Pip would find it there, and she would keep it in a matchbox under her bed, forever and ever.",
      },
      simplerOpening: "Pip slid in through the window and landed softly on her bed.",
    },
  ],
};
