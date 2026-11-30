import type { SourceBook } from "@/lib/types";

export const lighthouse: SourceBook = {
  id: "lighthouse",
  kind: "story",
  idea: "A novel set in a lighthouse — a keeper, a storm and a letter that arrives forty years late",
  kicker: "A novel",
  defaultMood: "dark",
  coverArt: "/images/cover-lighthouse.jpg",
  defaults: {
    genre: "Literary fiction",
    hero: "Edith, the last keeper",
    readerAge: "adults",
  },
  titleOptions: [
    { title: "The Last Lighthouse", subtitle: "A keeper, a storm and a letter forty years late" },
    { title: "Garron Rock", subtitle: "A novel of one winter at sea" },
    { title: "No Mail", subtitle: "The letter that waited forty years" },
    { title: "The Keeper's Winter", subtitle: "A novel" },
    { title: "Light in the Gallery Window", subtitle: "A story of late answers" },
    { title: "What the Sea Returned", subtitle: "A novel of love, weather and time" },
    { title: "Eleven Miles of Water", subtitle: "A lighthouse novel" },
  ],
  chapters: [
    {
      id: "last-winter",
      title: "The last winter",
      summary: "A supply boat brings something unexpected",
      icon: "lamp-on",
      blocks: [
        {
          type: "p",
          text: "The men from the Board had come in October and fitted the new lamp, a squat white thing no bigger than a biscuit tin, which would switch itself on at dusk and off at dawn and never once need Edith Carrow to climb the hundred and nine steps to tell it what to do. They had been kind about it. They had left her the old lens, all that brass and glass, because nobody had worked out how to get it down the stairs. She would leave in April, on the spring boat. After that, Garron Rock would keep itself.",
        },
        {
          type: "p",
          text: "She did not mind as much as people expected. She was seventy-two. Her knees had opinions about the stairs. And there was something honest about the arrangement: the light had never needed her, exactly. It had needed someone to notice when it failed, and now a machine would notice instead.",
        },
        {
          type: "p",
          text: "The supply boat came every second Thursday, weather allowing. In November the weather mostly did not allow, so when Callum Reid brought the boat around the north side on a flat gray morning, Edith was already on the landing with the rope.",
        },
        {
          type: "p",
          text: '"Tins, flour, paraffin, your batteries," he said, handing up the crates. He was twenty-three and talked to her the way people talk to a cathedral. "And this. Post office asked me to give it you personally."',
        },
        {
          type: "p",
          text: "It was a clear plastic sleeve with a printed note inside, and behind the note, an envelope. The note said that during renovation work at the Kilbride sorting office, a mail sack had been discovered behind a partition wall. The Royal Mail sincerely apologized for the delay in delivering the enclosed item.",
        },
        {
          type: "p",
          text: "The envelope was the pale blue of airmail paper, gone soft and brown at the corners. The stamp showed a queen much younger than anyone remembered. The postmark said March 1986. The address said Miss E. Carrow, Keeper, Garron Rock Lighthouse, by Kilbride, in handwriting that slanted forward as if it were trying to arrive early.",
        },
        {
          type: "p",
          text: "Edith knew the handwriting. She had known it at once, the way you know a voice on the stairs.",
        },
        {
          type: "p",
          text: '"Everything all right?" Callum asked.',
        },
        {
          type: "p",
          text: '"Mind the swell on the way out," she said, which was not an answer, and he knew her well enough not to ask again.',
        },
        {
          type: "p",
          text: "She carried the crates up one at a time. She put the tins in the cupboard, the flour in the bin, the paraffin in the store. Then she sat at the kitchen table with the envelope in front of her and did not open it. At four o'clock the new lamp switched itself on above her head, without a sound, and she was still sitting there.",
        },
      ],
      extraExample: {
        type: "p",
        text: "Later she propped the envelope against the barometer on the kitchen wall, where she could see it from the stove. The needle stood at Change. It had stood at Change for most of her life, she thought, and nothing much had.",
      },
      simplerOpening:
        "In October, men from the Board fitted a new lamp. It would turn itself on at dusk and off at dawn. Edith Carrow would never need to climb the stairs again. She would leave in April, and the lighthouse would run by itself.",
    },
    {
      id: "envelope",
      title: "Forty years in an envelope",
      summary: "The question she stopped waiting for",
      icon: "sms",
      blocks: [
        {
          type: "p",
          text: "She opened it the next morning, with a knife, because her hands were not as steady as she wanted them to be. One sheet. Both sides. The ink had faded to the color of weak tea, but every word was there.",
        },
        {
          type: "quote",
          text: "Write back, and I'll be on the first boat.",
        },
        {
          type: "p",
          text: "Dear Edie, it began, and she had to put it down for a moment, because nobody had called her that in a very long time.",
        },
        {
          type: "p",
          text: "Daniel Marr had come to Garron Rock in the summer of 1985 to count seabirds for a university in Aberdeen. He had stayed four months in the old relief keeper's room. He had been bad at knots and good at listening, and he had laughed at things she had not realized were funny until he laughed at them. In September he had gone back to the mainland, and in November she had written him the only brave letter of her life.",
        },
        {
          type: "p",
          text: "She could still recite the important part. If you want this, the light and the weather and me, then come back. If I don't hear from you by spring, I'll know, and I won't write again.",
        },
        {
          type: "p",
          text: "Spring had come. The boat had come every second Thursday. There had been tins and flour and paraffin, and no letter. In April she had written two words in the station log, below the wind speed and the visibility, and then she had kept her promise. She had not written again.",
        },
        {
          type: "p",
          text: "Now she read his answer, forty years too late.",
        },
        {
          type: "p",
          text: "He had wanted it. He said so plainly, in the first paragraph, as if he were afraid she might stop reading. He had turned down a post in Canada. He had told his mother. But he was frightened, he wrote, that she had written in a lonely month and might feel differently by daylight, so would she write back and tell him she still meant it? Write back, and I'll be on the first boat. I'll wait for your answer before I do anything foolish.",
        },
        {
          type: "p",
          text: "Edith set the letter on the table and smoothed it flat with both hands.",
        },
        {
          type: "p",
          text: "So that was what the silence had been. Not a no. A question, lying in a sack behind a wall, while two people on either side of eleven miles of water each waited for the other to speak. She had waited for his letter. He had waited for hers. They had both been very good at waiting.",
        },
        {
          type: "p",
          text: "Outside, the wind was coming round to the southwest. She heard it change in the gallery rail, a note dropping lower. She did not cry. She was surprised to find that what she felt was closer to anger, clean and bright, at a wall, at a sack, at the patience of two young fools. Then, underneath the anger, something else. Something that felt uncomfortably like hope, and that she did not trust at all.",
        },
      ],
      extraExample: {
        type: "p",
        text: "At the bottom of the page, under his name, he had drawn a kittiwake in three quick lines, the way he used to draw them in the margins of his count sheets. She had forgotten that. She touched it with one finger, as if the ink might still be wet.",
      },
      simplerOpening:
        "She opened it the next morning with a knife. Her hands were shaking. There was one sheet, written on both sides. The ink had faded, but she could read every word.",
    },
    {
      id: "summer-of-birds",
      title: "The summer of the birds",
      summary: "Four months in 1985",
      icon: "star",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "He arrived in June with two rucksacks, a folding stool and a tally counter that clicked like a cricket. She had expected a professor. She got a thin man of thirty with sunburned ears, who stepped off the boat onto the landing, slipped on the weed and sat down hard in a rock pool.",
        },
        {
          type: "p",
          text: "\"I'm told it's good luck,\" he said, from the water.",
        },
        {
          type: "p",
          text: '"Who told you that?"',
        },
        {
          type: "p",
          text: '"Nobody. I\'m hoping."',
        },
        {
          type: "p",
          text: "The rock that summer was loud with birds. Kittiwakes on every ledge of the west cliff, guillemots packed in rows like a congregation, a few puffins on the grassy top who stood outside their burrows looking as if they had lost their keys. Daniel counted all of them. He sat on his stool from first light, clicking, writing numbers in a waterproof notebook, and in the evenings he climbed the tower with her while she lit the lamp, because he said he wanted to see how it was done.",
        },
        {
          type: "p",
          text: "She showed him. The paraffin, the mantle, the brass weights that drove the clockwork to turn the lens. He asked good questions and remembered the answers. By July he could wind the mechanism himself. By August she had stopped pretending that she climbed the stairs at dusk only for the light.",
        },
        {
          type: "p",
          text: "They never said anything outright. That was the strange part, later. They talked about wind and birds and books and his mother's garden in Dundee. They sat on the gallery with mugs of tea while the beam swept out over the water and came back, swept out and came back. Once, on a warm night with no wind at all, he put his hand over hers on the rail and left it there through four full turns of the light. She counted. Then he took it away and said the guillemots would be leaving soon, and she agreed that they would.",
        },
        {
          type: "p",
          text: 'In September the boat came for him. He stood on the landing with his two rucksacks and his stool, and he said, "Well," and she said, "Well," and that was all either of them managed. She watched the boat until it was a white mark on the gray, and then she went up and wound the clockwork, though it was only three in the afternoon and there was nothing to wind it for.',
        },
        {
          type: "p",
          text: "It took her two months to write to him. It took her eleven drafts. The twelfth was the one she sent.",
        },
      ],
      extraExample: {
        type: "p",
        text: "He left one thing behind: the tally counter, on the windowsill of the relief room. She found it after the boat had gone. The little dial read 4,812. She never reset it. For forty years it sat on the same sill, collecting salt.",
      },
      simplerOpening:
        "He arrived in June with two bags, a folding stool and a bird counter. She had expected a professor. Instead she met a thin, sunburned man who slipped on the landing and fell into a rock pool.",
    },
    {
      id: "glass-falling",
      title: "Glass falling",
      summary: "An answer, and weather coming",
      icon: "cloud-cross",
      blocks: [
        {
          type: "p",
          text: "It took her a week to ask Callum. She said it over the radio, in the flat voice she used for weather reports, as if it were nothing. Would he see whether a Daniel Marr was still living. Born around 1955. Dundee, once.",
        },
        {
          type: "p",
          text: 'There was a pause full of static. "Is this about the letter?"',
        },
        {
          type: "p",
          text: '"It\'s about whether a man is alive, Callum."',
        },
        {
          type: "p",
          text: "He was back on the radio two days later, and she could hear him trying not to sound pleased with himself. His cousin worked at the council. There was a Daniel Marr, seventy-one, in a cottage at Portlessie, forty miles up the coast. Retired schoolteacher. Widowed. He had an address. He had, if she wanted it, a telephone number.",
        },
        {
          type: "p",
          text: '"Just the address," Edith said.',
        },
        {
          type: "p",
          text: "That evening the barometer began to fall. She tapped the glass at six and the needle shivered and dropped. By nine it had dropped again. The forecast on the long-wave radio spoke of a deep low tracking in from the Atlantic, gusts of sixty knots, sea state very high. The boat would come once more, early on Thursday, and then nothing would come for some time.",
        },
        {
          type: "p",
          text: "She sat at the kitchen table with a pad of lined paper and a biro and tried to write to a man she had last seen when she was thirty-one.",
        },
        {
          type: "p",
          text: "The first draft explained the sack and the wall. The second apologized, though she could not have said for what. The third talked about the weather for a full page, and she tore it out and laughed at herself, alone in the kitchen, with the wind building in the chimney.",
        },
        {
          type: "p",
          text: "In the end she wrote very little. She told him his letter had arrived. She told him she had meant it then. She said she was leaving the rock in April and had no idea what she was, without it. She did not ask him for anything. Forty years had taught her that much about questions.",
        },
        {
          type: "p",
          text: "Thursday came in gray and heaving. Callum brought the boat in on the lee side, swearing cheerfully, and she handed down the envelope in a freezer bag.",
        },
        {
          type: "p",
          text: '"Posted today," he said. "Promise."',
        },
        {
          type: "p",
          text: '"Go," she said. "Go now." Behind him, out on the horizon, the sky had turned the dull yellow of an old bruise.',
        },
      ],
      extraExample: {
        type: "p",
        text: "Before bed she filled every lamp in the station with paraffin, as she had been trained to do half a century before, and lined them up on the kitchen counter like a row of patient animals. She told herself it was only habit.",
      },
      simplerOpening:
        "A week passed before she asked Callum. She asked over the radio, in her plain weather-report voice. Could he find out if a man called Daniel Marr was still alive?",
    },
    {
      id: "lamp-went-out",
      title: "The night the lamp went out",
      summary: "A storm, and the old way of keeping a light",
      icon: "danger",
      blocks: [
        {
          type: "p",
          text: "The storm reached Garron Rock at dusk on Saturday, and it did not so much arrive as close over the island like a hand. Spray came up the west cliff and over the top, a hundred feet, and fell on the kitchen roof like gravel. The tower hummed. Edith could feel it in her teeth.",
        },
        {
          type: "p",
          text: "At a quarter to eleven, the new lamp went out.",
        },
        {
          type: "p",
          text: "She knew before she looked. Fifty years on the rock had taught her the rhythm of the beam through the kitchen window, a pale pass every fifteen seconds, and when it stopped, the dark had a different weight. The power cable from the battery store had shorted. The backup should have taken over. It had not.",
        },
        {
          type: "p",
          text: "She sat for exactly as long as it took to put her boots on.",
        },
        {
          type: "p",
          text: "A hundred and nine steps, with a paraffin lamp in one hand and the rail in the other. Her knees complained at forty and screamed at eighty. At the top, the lantern room was full of noise, the wind pressing at the glass from every side. The old lens stood where the Board had left it, enormous and silent, its brass gone dull. Beside it, the clockwork. The weights still hung in their shaft. Nobody had thought to take them away.",
        },
        {
          type: "p",
          text: "She lit the old burner with her third match. She wound the handle, eighty turns, the way Daniel had once wound it on a warm night when nothing had needed lighting at all. The weights began to drop. The lens began to turn. And the beam went out across the black water, slow and gold and steady, the way it had gone out every night for a hundred and fifty years before anybody had invented a white box to do it.",
        },
        {
          type: "p",
          text: "Every forty minutes, she wound it again.",
        },
        {
          type: "p",
          text: "At two in the morning she saw the boat. A small trawler, by the look of its lights, well south of where it should have been, rolling so hard that its masthead lamp drew circles on the dark. It was making for the gap between the rock and the Skerries, the gap that had drowned three crews in the last century. She watched the beam reach it, once, twice. On the third pass, the lights swung slowly away from the reef and into open water.",
        },
        {
          type: "p",
          text: "She did not know who they were. She never would. She sat down on the iron floor with her back against the warm brass of the lens housing and wound the clockwork every forty minutes until the window turned from black to iron to gray.",
        },
        {
          type: "p",
          text: "At dawn the wind dropped. She found she was holding the winding handle in both hands, like something she was afraid to put down.",
        },
      ],
      extraExample: {
        type: "p",
        text: "When she came down at last, her hands smelled of paraffin and brass, and there was a long black smear of soot along one sleeve. She did not wash it off for two days. It seemed, in some way she could not have explained, like evidence.",
      },
      simplerOpening:
        "The storm hit Garron Rock on Saturday evening. Spray flew over the cliff and onto the roof. The tower shook. Edith could feel it in her teeth.",
    },
    {
      id: "what-the-storm-left",
      title: "What the storm left",
      summary: "Two words in an old logbook",
      icon: "book",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "The morning after was so still it felt like a held breath. The sea lay flat and exhausted, the color of pewter. Edith walked the island with a notebook, the way keepers always had after weather, writing down what had changed.",
        },
        {
          type: "p",
          text: "The landing rail was bent into a question mark. Half the slates had gone from the store roof. The rain gauge was missing entirely, and she never found it. Up on the grass, where the puffins nested in summer, a young gannet lay dead with its long wings folded, blown in from somewhere far out. She stood over it a while. Then she buried it, which took longer than she expected in the thin soil, and she felt foolish and did it anyway.",
        },
        {
          type: "p",
          text: "Afterward she did something she had not done in years. She went to the cupboard in the relief room and took down the station logs.",
        },
        {
          type: "p",
          text: "They were all there, every year since the light was built, in black cloth covers with the years stamped on the spines. Her own handwriting began in 1977 and never stopped. Wind direction, wind force, visibility, sea state, lamp lit, lamp extinguished. Ships sighted. Supplies received. Fifty years of weather in a single neat column, and in all of it hardly a word about herself.",
        },
        {
          type: "p",
          text: "She found 1986 and turned to April.",
        },
        {
          type: "p",
          text: "Wind SW 4. Visibility good. Sea moderate. Boat 10:40. And then, in smaller letters, squeezed in at the edge of the line as if she had been ashamed of the space it took: No mail.",
        },
        {
          type: "p",
          text: "She looked at it for a long time. She had expected to feel sorry for the young woman who wrote it. Instead she found herself almost admiring her. Thirty-one, alone on a rock, and she had made a rule and kept it, and filled in the log the next morning and the morning after that, and lit the lamp every night for forty years. It was not nothing, that kind of steadiness. It had kept ships off the Skerries. It had kept her.",
        },
        {
          type: "p",
          text: "That afternoon the radio crackled. Callum, sounding tired and relieved. The harbor had lost two boats from their moorings. Everyone was safe. A trawler from Peterhead had come in at dawn saying the Garron light had been working all night, which the Board said was impossible.",
        },
        {
          type: "p",
          text: '"Is it?" Callum asked.',
        },
        {
          type: "p",
          text: '"Apparently," said Edith.',
        },
      ],
      extraExample: {
        type: "p",
        text: "Before she put the logbook away, she took a pencil and, under No mail, very lightly, she wrote: Delivered, November. Then she closed the cover and slid it back into its place on the shelf, between 1985 and 1987, where it belonged.",
      },
      simplerOpening:
        "The morning after the storm was very still. The sea was flat and gray. Edith walked around the island with a notebook and wrote down what the storm had broken.",
    },
    {
      id: "spring-boat",
      title: "The spring boat",
      summary: "Someone on the landing",
      icon: "send-2",
      blocks: [
        {
          type: "p",
          text: "No letter came in December. None came in January. Edith did not mind, or told herself she didn't, which after forty years of practice came to almost the same thing. She mended the landing rail. She packed books into tea chests. She gave the old lens a polish it did not need and nobody would see.",
        },
        {
          type: "p",
          text: "The days lengthened by minutes. In February the first kittiwakes came back to the west cliff and began quarreling over ledges, and she stood at the top of the cliff and listened to them with a feeling she could not name.",
        },
        {
          type: "p",
          text: "On the first Thursday in March, the boat came round the north side with two people in it.",
        },
        {
          type: "p",
          text: "She saw them from the kitchen window and stood very still with a tea towel in her hands. Callum at the tiller. And in the bow, an old man in a dark green coat, sitting very upright, holding the gunwale with both hands the way people do when they haven't been on the sea for years and don't trust it.",
        },
        {
          type: "p",
          text: "She was on the landing before she had decided to go.",
        },
        {
          type: "p",
          text: "He had kept his height. That was the first thing. His hair was white and there was not much of it, his face was creased deeply around the eyes, and when he looked up at her from the boat, she saw that he was frightened, exactly as frightened as she was. That steadied her more than anything else could have.",
        },
        {
          type: "p",
          text: "Callum threw the rope. She caught it without looking.",
        },
        {
          type: "p",
          text: '"I didn\'t write back," Daniel said, from the boat. His voice had gone lower and rougher, but it was his. "I\'m sorry. I started eleven times. I thought, the last time we trusted the post, it took forty years."',
        },
        {
          type: "p",
          text: '"Twelve," she said.',
        },
        {
          type: "p",
          text: '"What?"',
        },
        {
          type: "p",
          text: '"It took me twelve drafts. The first time."',
        },
        {
          type: "p",
          text: "He laughed, the same laugh, startled out of him. Then Callum was holding the boat steady against the landing and Daniel was standing up, carefully, and she reached down and took his hand to help him across the gap, the way she had helped a hundred relief keepers and fishermen and men from the Board across the same three feet of moving water.",
        },
        {
          type: "p",
          text: "His foot found the weed on the bottom step and slipped. She held on. He did not fall.",
        },
        {
          type: "p",
          text: "\"I'm told that's good luck,\" he said, a little out of breath.",
        },
        {
          type: "p",
          text: '"Who told you that?" she asked, and found she was smiling, and found she could not stop.',
        },
      ],
      extraExample: {
        type: "p",
        text: "Callum, who had more tact than anyone gave him credit for, discovered a sudden urgent need to check the store roof, and spent forty minutes up there not checking anything. Edith put the kettle on. Daniel sat at the kitchen table with both hands around his mug, looking at the room as if he were counting it, and did not say a word for a long time.",
      },
      simplerOpening:
        "No letter came in December or January. Edith told herself she didn't mind. She fixed the landing rail, packed her books and polished the old lens.",
    },
    {
      id: "last-light",
      title: "Last light",
      summary: "Leaving the rock",
      icon: "moon",
      blocks: [
        {
          type: "p",
          text: "She left Garron Rock on the twelfth of April, on a morning of high cloud and small, bright waves. Everything she owned fit into six tea chests and a suitcase. It had seemed like more, when it was spread through the rooms.",
        },
        {
          type: "p",
          text: "She walked the island once before the boat came. The kitchen, scrubbed. The relief room, empty, the bed stripped to its ticking. The hundred and nine steps, slowly, one last time. At the top she stood in the lantern room with the old lens and put her palm flat against its brass, and said nothing, because there was nothing that needed saying. It had never needed her, exactly. She had needed it, and that was a different thing, and just as true.",
        },
        {
          type: "p",
          text: "Callum carried the chests down. Daniel waited on the landing. He had come out on the boat to fetch her, though she'd told him not to, and she was glad he had not listened.",
        },
        {
          type: "p",
          text: "They had not decided anything. That was the strange freedom of being past seventy. There was no future to plan in large pieces, only small ones. He had a spare room in Portlessie that looked over the harbor. She had a sister in Inverness she had been meaning to visit for nine years. They would see. They had spent forty years waiting for certainty, and neither of them had any interest in waiting again.",
        },
        {
          type: "p",
          text: "The boat pulled away from the landing. She did not look back until they had cleared the Skerries, and then she did, and the rock was already small, the tower a white pencil stroke against the sky.",
        },
        {
          type: "p",
          text: "That evening they stood on the harbor wall at Kilbride, among the drying nets and the gulls, with fish and chips going cold in their paper. The sun went down behind the hills. The water turned violet, then gray, then nearly black.",
        },
        {
          type: "p",
          text: "At eleven minutes past eight, eleven miles out, the light on Garron Rock came on.",
        },
        {
          type: "p",
          text: "Nobody had climbed the stairs. Nobody had trimmed a wick or wound a weight. For the first time in a hundred and fifty years, the light had kept itself. Edith watched it sweep out across the water and come back, sweep out and come back, steady as breathing.",
        },
        {
          type: "p",
          text: '"Does it hurt?" Daniel asked quietly. "Watching it go on without you?"',
        },
        {
          type: "p",
          text: "She thought about it honestly, the way she thought about everything.",
        },
        {
          type: "p",
          text: '"No," she said. "It\'s doing what it\'s for."',
        },
        {
          type: "p",
          text: "She slipped her arm through his. The beam came round again and passed over the two of them, briefly, the way it passed over everything: the harbor, the boats, the dark water, the people waiting on the shore. Then it moved on, out to sea, to look for anyone who might still be out there in the dark.",
        },
      ],
      extraExample: {
        type: "p",
        text: 'Much later, when they walked back along the harbor road, Daniel stopped under a streetlamp and took something from his coat pocket. It was her letter, the one from November 1985, folded so many times it had gone soft as cloth along the creases. "I kept it in a book," he said. "I used to read it on bad days." She took it, unfolded it, and read her own young handwriting by the streetlamp, and laughed at how serious she had been, and then, a little, did not laugh.',
      },
      simplerOpening:
        "She left Garron Rock on the twelfth of April. The morning was bright, with small waves. Everything she owned fit into six boxes and a suitcase.",
    },
  ],
};
