import type { SourceBook } from "@/lib/book";

/**
 * Fallback guide for any topic. Placeholders:
 * {topic} lowercase noun phrase ("learning to sketch"), {Topic} capitalized,
 * {audience} plural noun phrase ("busy parents"),
 * {outcome} verb phrase completing "they'll be able to ..." ("grow their own tomatoes").
 * {topic} is only used after prepositions or as an object, never as a verb subject.
 * {outcome} is only used after a third-person plural subject, never after "you".
 */
export const guideTemplate: SourceBook = {
  id: "guide-template",
  genre: "guide",
  template: true,
  idea: "",
  kicker: "A practical guide",
  defaultMood: "fresh",
  defaults: {},
  titleOptions: [
    { title: "{Topic}, Made Simple", subtitle: "A friendly guide for {audience}" },
    { title: "The First Month of {Topic}", subtitle: "A practical plan for {audience}" },
    { title: "Start Here: {Topic}", subtitle: "Everything {audience} need to begin" },
    { title: "{Topic} Without the Overwhelm", subtitle: "Clear, simple steps for {audience}" },
    { title: "Small Steps to {Topic}", subtitle: "How to start well and keep going" },
    { title: "Your First Steps in {Topic}", subtitle: "A realistic guide for {audience}" },
    { title: "A Beginner's Guide to {Topic}", subtitle: "Less theory, more doing" },
  ],
  chapters: [
    {
      id: "start-small",
      title: "Why start small",
      summary: "The smallest version of {short} that still counts",
      icon: "lamp-on",
      blocks: [
        {
          type: "p",
          text: "Most people who give up on a new skill or project don't give up because it was too hard. They give up because they started too big. They buy everything at once, plan an ambitious schedule, read five books before doing anything, and three weeks later the whole thing feels like a debt they owe instead of something they chose.",
        },
        {
          type: "p",
          text: "This book is written for {audience} who want to {outcome}, and it takes the opposite approach. You'll begin with the smallest version of {topic} that still counts, do it often, and let it grow only when it's ready to.",
        },
        { type: "h", text: 'What "small" looks like' },
        {
          type: "p",
          text: "Small means short sessions, few tools and one clear goal. It means twenty minutes on a weekday rather than a whole Saturday you'll keep postponing. It means getting one thing working before adding a second. A small start has a huge advantage: you get to the useful mistakes sooner, while they're still cheap.",
        },
        {
          type: "list",
          items: [
            "One goal for the first month, written down in a single sentence",
            "Sessions of twenty to thirty minutes, at a time you already have free",
            "Only the tools you need this week, borrowed or basic where possible",
            "A notebook to record what you did and what you noticed",
          ],
        },
        {
          type: "p",
          text: "The goal matters most. \"Get better\" is not a goal, because you can never tell whether you've reached it. A good first goal is concrete, small and finishable in about four weeks. Write it down where you'll see it. You'll use it to decide what to focus on, and just as importantly, what to ignore for now.",
        },
        { type: "quote", text: "A small start gets you to the useful mistakes sooner, while they're still cheap." },
        {
          type: "p",
          text: "Starting small can feel almost too modest, as if you're not taking yourself seriously. Do it anyway. Momentum is built from finished sessions, not ambitious plans. Ten short sessions in a month will teach you more about {topic} than one heroic weekend, and they'll leave you wanting to continue rather than needing a rest.",
        },
        {
          type: "p",
          text: "In the chapters ahead, you'll find the few basics worth learning first, a plan for your first week, the mistakes nearly everyone makes, and simple ways to keep going and see your progress.",
        },
        {
          type: "tip",
          title: "Write your one sentence",
          text: 'Finish this line before you read on: "By the end of this month, I will have…" Keep it small enough that you\'re slightly embarrassed by how achievable it is.',
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, someone who wants to get fit might set a first goal of a twenty-minute walk four times a week, rather than a half marathon. It sounds tiny. But after a month of keeping that promise, they trust themselves, and that trust is what makes the bigger goals possible.",
      },
      simplerOpening:
        "People rarely quit a new skill because it's too hard. They quit because they start too big. Too much gear, too much planning, too soon. Then it starts to feel like a chore.",
    },
    {
      id: "basics",
      title: "The few basics that matter",
      summary: "What to learn first about {short}, and what to skip",
      icon: "book",
      blocks: [
        {
          type: "p",
          text: "Every field has a long list of things you could learn. Only a few of them do most of the work. When you're new, the challenge isn't finding information about {topic}. There's more than you could ever read. The challenge is knowing which three or four things to learn first and which hundred can wait.",
        },
        {
          type: "p",
          text: "A good rule: learn the basics that you'll use every single time. The fundamentals show up in every session, every project and every result, so improving them improves everything. The advanced techniques, clever shortcuts and expert debates can wait until the basics feel easy.",
        },
        { type: "h", text: "How to find the core" },
        {
          type: "p",
          text: "You don't need an expert to tell you what the basics are, although one helps. You can usually work them out yourself with a few simple questions:",
        },
        {
          type: "list",
          items: [
            "What do beginner guides, courses and teachers all mention, whatever else they disagree about?",
            "What do experienced people still do every time, even after years?",
            "What goes wrong most often for people just starting out?",
            "What would you need to know to finish your one-month goal?",
          ],
        },
        {
          type: "p",
          text: "Anything that appears in all four answers is a basic. Write those down as a short list, ideally three to five items. That list is your curriculum for the first month. Everything else is interesting but optional.",
        },
        {
          type: "p",
          text: "Be wary of the topics that are fun to read about but rarely used. Every field has them: detailed theory, rare edge cases, the expensive equipment that experienced people argue over online. They feel like progress because you're learning something. But they don't change your results yet, and they eat the time you could spend practicing the basics.",
        },
        { type: "quote", text: "Learn first what you'll use every single time." },
        {
          type: "p",
          text: "Once you have your list, practice each basic on purpose, one at a time. Spend a session focused on just one of them. It feels slower than trying everything at once. It's much faster in the end, because you notice what you're doing and can fix it.",
        },
        {
          type: "tip",
          title: "The skip list",
          text: "Next to your list of basics, keep a second list called \"Later\". Every time something interesting but non-essential catches your eye, write it there. You won't lose it, and you won't get distracted by it.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a new cook could spend months on recipes, but most good home cooking rests on a few basics: controlling heat, seasoning with salt and acid, and chopping evenly so things cook at the same rate. Someone who practices those three for a month will cook better than someone who has collected two hundred recipes.",
      },
      simplerOpening:
        "There's always more to learn than you have time for. But only a few things really matter at the start. Your job is to find those few and leave the rest for later.",
    },
    {
      id: "tools",
      title: "Tools and setup",
      summary: "What {short} really needs, and what can wait",
      icon: "wallet-money",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Shopping is the most pleasant way to avoid starting. It feels productive. You research, compare, read reviews, and order things, and at the end of a week you own a lot of equipment and have done nothing with it. Many people new to a hobby or project spend more in the first month than in the following year.",
        },
        {
          type: "p",
          text: "The better order is simple: start with what you have, notice what's actually missing, then buy that one thing. When it comes to {topic}, the right tools are the ones that solve a problem you've already met, not the ones that solve problems you've only read about.",
        },
        { type: "h", text: "A sensible starter setup" },
        {
          type: "list",
          items: [
            "The bare minimum needed for your first session, nothing more",
            "Mid-range or secondhand rather than the cheapest or the best",
            "A single dedicated place where everything lives, ready to use",
            "A short wish list where future purchases wait at least two weeks",
          ],
        },
        {
          type: "p",
          text: "Cheap tools have a real cost, because some are so poor that they make a hard task harder and leave you thinking you're the problem. Top-end tools have a different cost: they're built for needs you don't have yet, and the price creates pressure to justify them. Aim for the middle. Borrowing or buying secondhand lets you try before committing.",
        },
        {
          type: "p",
          text: "The place matters as much as the tools. If you have to unpack, set up and clear away every time, you'll start fewer sessions. A corner, a shelf, a box or a folder where everything stays ready can be the difference between twenty minutes of practice and an evening of meaning to.",
        },
        {
          type: "p",
          text: "Your setup should grow with you. After a month, look at your notebook. Which problems kept coming up? Which ones would a tool genuinely solve? Buy for those, and only those.",
        },
        {
          type: "p",
          text: "Learn the tools you have before replacing them. Spend one session simply getting to know them: read the instructions, try each setting, practice the basic care that keeps them working. Beginners often blame a tool for problems that ten minutes of reading would solve.",
        },
        {
          type: "tip",
          title: "The two-week rule",
          text: "When you want to buy something, add it to your wish list with the date. If you still want it two weeks later, and you can name the problem it solves, buy it.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a new photographer might be convinced they need a better camera. After two weeks of shooting with their phone and keeping notes, they find their real problem is light: their photos are taken at noon. The fix costs nothing. They start shooting in the early evening instead.",
      },
      simplerOpening:
        "Buying gear is a nice way to put off starting. It feels useful, but it isn't. Many beginners spend more in month one than in the whole next year.",
    },
    {
      id: "first-week",
      title: "Your first week of {short}",
      summary: "Seven short, doable sessions",
      icon: "timer",
      blocks: [
        {
          type: "p",
          text: "The first week sets the tone for everything that follows. The aim is not to learn a lot. It's to prove to yourself that you can show up regularly, and to get a rough feel for the basics. A week of short, finished sessions is worth far more than one long one you dread.",
        },
        {
          type: "p",
          text: "Before day one, choose your time. Pick a slot you already have free, like the half hour after dinner or before everyone else wakes up, and treat it like an appointment. Tie it to something that already happens every day, so you don't have to remember it.",
        },
        { type: "h", text: "A simple seven-day plan" },
        {
          type: "list",
          items: [
            "Days 1 and 2: try the most basic version of the task, with no pressure on the result",
            "Days 3 and 4: pick one basic from your list and practice only that",
            "Day 5: pick a second basic and practice only that",
            "Day 6: put both together in one small, complete attempt",
            "Day 7: rest, then spend ten minutes reading your notes from the week",
          ],
        },
        {
          type: "p",
          text: "Keep every session to twenty or thirty minutes, even if you're enjoying yourself. Stopping while it's still fun makes the next session easier to begin. If you have a bad day and only manage five minutes, that still counts. The habit is the point this week, not the hours.",
        },
        {
          type: "p",
          text: "At the end of each session, spend two minutes on your notes. Write the date, what you did, and one thing you noticed: something that went well, something that went wrong, or a question to look up. These notes will become the most useful thing you own when it comes to {topic}, because they show you exactly where you're improving and where you're stuck.",
        },
        { type: "quote", text: "Stop while it's still fun. It makes tomorrow easier to start." },
        {
          type: "p",
          text: "On day seven, read back through the week. You'll probably notice that day six looks noticeably better than day one. That small, visible difference is what keeps people going, so take a moment to see it.",
        },
        {
          type: "tip",
          title: "Set up tonight",
          text: "Before you go to bed, lay out whatever you need for tomorrow's session. Removing the first small obstacle makes starting almost automatic.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: 'A sample note: "Tue, 25 min. Practiced only the second basic on my list. First ten minutes clumsy, last five much smoother. Question: am I doing the setup step wrong? Look it up tomorrow." Three lines is plenty.',
      },
      simplerOpening:
        "Your first week matters most. Don't try to learn a lot. Just show up every day for a short session. A few small sessions beat one long one.",
    },
    {
      id: "mistakes",
      title: "Mistakes almost everyone makes",
      summary: "The usual traps in {short}, and how to get past them",
      icon: "danger",
      blocks: [
        {
          type: "p",
          text: "Mistakes are not a sign that you're bad at {topic}. They're how anyone gets good at anything. But some mistakes are so common among beginners that it's worth knowing them in advance. Spotting one early can save you weeks of frustration.",
        },
        {
          type: "p",
          text: "Most of them aren't technical. They're about how people approach learning, and they show up in almost every field, from cooking to coding to running a business.",
        },
        { type: "h", text: "The usual suspects" },
        {
          type: "list",
          items: [
            "Comparing your first month with someone else's tenth year",
            "Changing method every week instead of giving one approach a fair try",
            "Practicing only the parts you already enjoy and avoiding the hard ones",
            "Skipping rest, then burning out and stopping completely",
            "Waiting until you feel ready before showing anyone your work",
          ],
        },
        {
          type: "p",
          text: "Comparison is the most damaging. Online, you see the finished results of people who've practiced for years, carefully chosen and well lit. You don't see their early attempts. If you must compare, compare yourself with your own notes from a month ago. That's the only comparison that tells you something useful.",
        },
        {
          type: "p",
          text: "Switching methods is a close second. When progress slows, a new approach looks exciting, so people jump. But every method has a slow patch, and if you keep switching, you only ever experience the beginnings. Give any reasonable approach at least three or four weeks before you judge it.",
        },
        {
          type: "p",
          text: "Avoiding the hard parts is natural and sneaky. Everyone drifts toward what they're already good at. Check your notes: if one basic keeps getting skipped, that's probably the one holding you back. Give it the first ten minutes of your next session, while you're fresh.",
        },
        {
          type: "p",
          text: "Skipping rest catches the keenest people. Enthusiasm makes it tempting to practice for hours every day, until one week you're exhausted and stop altogether. Plan at least one rest day a week. Steady, moderate effort over months beats a burst that ends in a crash.",
        },
        { type: "quote", text: "Compare yourself with your notes from a month ago. Nobody else." },
        {
          type: "p",
          text: "When you do make a mistake, treat it as information. Write down what happened and what you'll try differently. A mistake you've written down rarely happens twice.",
        },
        {
          type: "tip",
          title: "Keep a mistakes page",
          text: "Give one page of your notebook to mistakes and fixes. After a month, it becomes a personal guide written by the person who knows your problems best.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, someone learning a language might switch from one app to another every two weeks, always restarting at lesson one. After six months they know the same fifty words five times over. Sticking with one method for two months, even an imperfect one, would have taken them much further.",
      },
      simplerOpening:
        "Making mistakes doesn't mean you're bad at this. Mistakes are how everyone learns. But some are very common, and knowing them early can save you weeks.",
    },
    {
      id: "learning-from-others",
      title: "Learning from other people",
      summary: "Teachers, peers and good examples in {short}",
      icon: "profile-2user",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "You can learn a great deal alone, but almost everyone improves faster with other people around. A teacher spots in seconds what you'd take months to notice. A friend at the same stage keeps you showing up. And watching someone skilled at work shows you things no written guide can.",
        },
        {
          type: "p",
          text: "You don't need a formal course to get these benefits. You need a few of the right people, used in the right way, at the right moments.",
        },
        { type: "h", text: "Three kinds of help" },
        {
          type: "list",
          items: [
            "Someone a little ahead of you, who remembers what being a beginner felt like",
            "Someone at your level, to practice alongside and compare notes with",
            "Someone very experienced, to watch, read or ask an occasional question",
          ],
        },
        {
          type: "p",
          text: "The person a little ahead is often the most useful. They faced your exact problems recently and can explain the fix in plain words. Experts sometimes struggle with this because they've forgotten what was hard. Look for local groups, online communities, classes or simply a friend of a friend who started a year or two before you.",
        },
        {
          type: "p",
          text: 'When you ask for help, be specific. "How do I get better?" is hard to answer. "I keep getting this one step wrong; here\'s what I\'m doing" gets a useful reply. Show your work, including the bad attempts. Feedback is only as good as what you share.',
        },
        {
          type: "p",
          text: "Learning from examples works the same way. Don't just admire good work. Study it. Pick one example you love and ask exactly what makes it good. Then try to copy one small part of it, for practice only. Copying is how nearly every craft has been learned, as long as you keep the copies to yourself and give credit where you share.",
        },
        {
          type: "p",
          text: "Finally, offer something back. Share your notes, answer a newer beginner's question, cheer someone else's progress. It strengthens what you know, and it makes you a person others are glad to help.",
        },
        {
          type: "tip",
          title: "Find one practice partner",
          text: "Ask one person at your level to check in with you once a week. Share what you did and one thing you're stuck on. Knowing someone will ask is a powerful reason to show up.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a beginner woodworker posts a photo of a wobbly shelf in a local hobby group and asks why the joints won't sit flat. Within an hour, someone two years ahead of them explains that the saw is drifting, and suggests a cheap guide block. A problem that would have taken weeks alone is fixed in an evening.",
      },
      simplerOpening:
        "You can learn alone, but most people learn faster with others. A teacher sees your mistakes quickly. A friend keeps you going. Watching an expert teaches you a lot.",
    },
    {
      id: "keeping-going",
      title: "Keeping going",
      summary: "Keeping {short} going when the novelty fades",
      icon: "refresh-2",
      blocks: [
        {
          type: "p",
          text: "Somewhere between the third and sixth week, nearly everyone hits the same wall. The excitement of starting has worn off. Progress has slowed. Life gets busy, a session gets skipped, then another. This is the point where most new habits quietly die, and it has very little to do with talent.",
        },
        {
          type: "p",
          text: "Knowing the dip is coming helps a lot. It isn't a sign that you've chosen the wrong thing or that you're not cut out for it. It's simply what the middle of learning feels like. The people who stick with {topic} are mostly the ones who kept going through this stretch.",
        },
        { type: "h", text: "Habits that carry you through" },
        {
          type: "list",
          items: [
            "Never skip twice in a row. Missing one session is life; missing two starts a new habit",
            "Shrink the session instead of skipping it. Five minutes still counts",
            "Set a new small goal as soon as you finish the first one",
            "Change the setting or the format, not the commitment",
          ],
        },
        {
          type: "p",
          text: "The never-skip-twice rule is the most powerful habit in this book. It accepts that you'll have bad days and removes the guilt, while drawing a clear line. If you missed yesterday, today's session is the important one, however short.",
        },
        {
          type: "p",
          text: "Boredom is different from tiredness, and it needs a different fix. If you're bored, change something about how you practice: a new location, a small challenge, a project with a deadline, a session with a friend. Variety in the details keeps the habit fresh without abandoning it.",
        },
        {
          type: "p",
          text: "Make the next session easy to start. Leave your materials out, put the session in your calendar, and decide in advance exactly what you'll do in the first five minutes. On low days, starting is the whole battle. Once you begin, you'll usually keep going.",
        },
        { type: "quote", text: "Never skip twice in a row." },
        {
          type: "p",
          text: "It also helps to remember why you started. Look again at the sentence you wrote in the first chapter. If the reason still matters to you, the dip is just a dip. If it no longer does, that's worth knowing too, and it's fine to adjust your goal to something that fits your life as it is now.",
        },
        {
          type: "tip",
          title: "Keep a chain",
          text: "Mark each day you practice on a wall calendar with a big X. After a week or two, the chain of Xs becomes something you don't want to break.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, someone practicing an instrument hits week five and stops enjoying their scales. Instead of quitting, they pick one simple song they love and give it the last ten minutes of each session. The scales still get done, and the song gives the week something to look forward to.",
      },
      simplerOpening:
        "Around week three to six, almost everyone hits a wall. The excitement fades and progress slows. This is when most people stop, and it has little to do with talent.",
    },
    {
      id: "measuring-progress",
      title: "Measuring progress",
      summary: "How to know {short} is working",
      icon: "tick-circle",
      blocks: [
        {
          type: "p",
          text: "Progress in anything new is hard to see from the inside. You're too close to it. Each day looks like the one before, and it's easy to feel stuck when you're actually moving. That's why a little measuring makes such a difference. It turns a vague feeling into something you can look at.",
        },
        {
          type: "p",
          text: "You don't need complicated tracking. You need a few simple records, kept consistently, and a regular moment to look back at them.",
        },
        { type: "h", text: "Three ways to see progress" },
        {
          type: "list",
          items: [
            "Effort: how many sessions you completed this week and month",
            "Skill: a repeated test, done the same way every few weeks",
            "Results: how close you are to your written goal",
          ],
        },
        {
          type: "p",
          text: "Effort is the easiest to track and the one you control completely. Count your sessions. If the number is steady, the rest will follow. If it's dropping, that's your early warning, long before results start to slide.",
        },
        {
          type: "p",
          text: "The repeated test is the most encouraging. Choose one small task that shows the basics clearly, do it now, and keep the result: a photo, a recording, a written note, a number. Repeat the same task in exactly the same way every four weeks and put the results side by side. Changes you could never feel day to day become obvious.",
        },
        { type: "quote", text: "Put this month next to last month. The difference is your proof." },
        {
          type: "p",
          text: "Be patient with plateaus. Progress rarely climbs in a straight line. It tends to come in steps, with flat stretches in between where nothing seems to change. Those stretches are often when the basics are quietly settling in. Keep your sessions steady and look again at your next monthly review.",
        },
        {
          type: "p",
          text: "Once a month, sit down with your notes for fifteen minutes. Ask what improved, what's still hard and what you'll focus on next. Then set the next small goal. This review is how you go from being a beginner to someone who knows how to keep improving on their own.",
        },
        {
          type: "p",
          text: "Give it a few months of this rhythm and something shifts. The basics stop needing all your attention. You start noticing finer details. Before long, {audience} who once wanted to {outcome} become the people others ask for advice.",
        },
        {
          type: "tip",
          title: "Date everything",
          text: "Put a date on every attempt you keep: every note, photo or result. Months from now, those dates will turn a pile of practice into a clear record of how far you've come.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: 'Pick a task you can repeat in ten minutes and do it today. Save the result in a folder named "Progress", with the date in the file name. Set a reminder for four weeks from now to repeat it exactly. After three rounds, open all three side by side.',
      },
      simplerOpening:
        "It's hard to see your own progress. Every day feels the same, so you can feel stuck even when you're improving. A little tracking helps you see it.",
    },
  ],
};
