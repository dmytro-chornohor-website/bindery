import type { SourceBook } from "@/lib/book";

/**
 * Fallback reference for any topic: entries grouped by theme, to look things up rather than read in order.
 * Placeholders: {topic} lowercase noun phrase ("houseplants", "beekeeping"), {Topic} capitalized,
 * {short} the core of the topic, {audience} plural noun phrase ("complete beginners"),
 * {covers} noun phrase completing "it covers ..." ("key terms and definitions").
 * {topic} is only used after prepositions or as an object, never as a verb subject.
 */
export const referenceTemplate: SourceBook = {
  id: "reference-template",
  genre: "reference",
  template: true,
  idea: "",
  kicker: "A reference",
  defaultMood: "calm",
  defaults: {},
  titleOptions: [
    { title: "{Topic} A to Z", subtitle: "The essential reference for {audience}" },
    { title: "The {Topic} Handbook", subtitle: "Terms, tools and techniques, explained" },
    { title: "The Essential {Topic} Reference", subtitle: "Everything {audience} look up first" },
    { title: "The Little Book of {Topic}", subtitle: "A pocket reference for {audience}" },
    { title: "A Field Guide to {Topic}", subtitle: "Look it up, then get on with it" },
    { title: "{Topic}, Defined", subtitle: "Key terms and techniques at a glance" },
    { title: "The {Topic} Companion", subtitle: "A reference to keep within reach" },
  ],
  chapters: [
    {
      id: "key-terms",
      title: "The essentials: key terms",
      summary: "The words you'll meet in your first week of {short}",
      icon: "document-text",
      blocks: [
        {
          type: "p",
          text: "This is a reference, not a course. You don't need to read it in order. Keep it within reach, open it when a word or a question stops you, and close it again once you have your answer. It was written for {audience}, and it covers {covers}.",
        },
        {
          type: "p",
          text: "Every field has its own vocabulary, and {topic} is no exception. The terms below are the ones that come up first and most often. Each entry gives a plain definition, why it matters, and where to look next.",
        },
        { type: "h", text: "Fundamentals" },
        {
          type: "p",
          text: "The small set of ideas that everything else in {short} is built on. If an explanation ever feels confusing, it is usually because one of the fundamentals underneath it is shaky. When in doubt, come back here before going further. See also: Core techniques.",
        },
        { type: "h", text: "Beginner's kit" },
        {
          type: "p",
          text: "The shortest list of tools and materials that lets you take part properly. It is always shorter than shops suggest. A good beginner's kit can be borrowed, bought second-hand or improvised from things you already own. See also: Tools and materials.",
        },
        { type: "h", text: "Technique" },
        {
          type: "p",
          text: "A repeatable way of doing one thing well. Techniques are learned by repetition rather than reading: the entry tells you what to aim for, but only practice tells you when you've got it. Most people need between five and twenty attempts before a technique feels natural.",
        },
        { type: "h", text: "Rule of thumb" },
        {
          type: "p",
          text: "A simple guideline that is right most of the time. Rules of thumb are shortcuts, not laws: use them until you understand why they work, and then you'll also know when to break them.",
        },
        {
          type: "tip",
          title: "How to use the entries",
          text: "Every entry follows the same pattern: what it is, why it matters, and a see-also. Read the first line to get unstuck; read the whole entry when you have a minute.",
        },
      ],
      extraExample: {
        type: "p",
        text: 'For example, a beginner who keeps reading the word "fundamentals" in forums might look it up here, learn that it means the three or four ideas everything rests on, and realize that the problem they\'re stuck on is really a gap in one of them.',
      },
      simplerOpening:
        "This is a reference. You don't read it in order. Open it when a word or question stops you, find the answer, and get back to {short}.",
    },
    {
      id: "tools",
      title: "Tools and materials",
      summary: "What each one is for, and what you can skip",
      icon: "task-square",
      blocks: [
        {
          type: "p",
          text: "This chapter lists the equipment and materials that come up in {topic}, grouped by how soon you'll need them. Each entry says what the item does, whether you need it now, and what to use instead if you don't have it.",
        },
        { type: "h", text: "Essential from day one" },
        {
          type: "list",
          items: [
            "The core tool: the one item you can't start without. Buy the mid-range version, not the cheapest or the best.",
            "A place to work: a clear, well-lit surface you can leave set up between sessions.",
            "A notebook: for measurements, settings, dates and what went wrong.",
            "Basic materials: enough for ten practice attempts, not a hundred.",
          ],
        },
        { type: "h", text: "Useful after a month" },
        {
          type: "p",
          text: "Items in this group make good work easier or faster, but they only pay off once you know what you're doing. Buying them early is the most common way beginners spend money on {topic} without getting better at it.",
        },
        { type: "h", text: "Specialist equipment" },
        {
          type: "p",
          text: "Tools that solve one particular problem very well. You'll know you need one when you've hit that problem several times. Until then, borrow, rent or ask someone more experienced to show you theirs.",
        },
        { type: "h", text: "Care and storage" },
        {
          type: "p",
          text: "Most tools last for years if they are cleaned after use, kept dry and stored where they won't be knocked. Five minutes of care at the end of a session saves an hour of repair later.",
        },
        {
          type: "tip",
          title: "Before you buy anything",
          text: "Wait until you've wanted the same tool three separate times. If you still want it after the third, it has earned its place.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example: a beginner tempted by a full professional set could instead buy the core tool alone, use it for four weeks, and then add only the two pieces they actually reached for. The result is a smaller kit that gets used every time.",
      },
      simplerOpening:
        "Here are the tools and materials for {short}, grouped by when you'll need them. Start with the first group only.",
    },
    {
      id: "techniques",
      title: "Core techniques",
      summary: "The handful of methods everything else builds on",
      icon: "lamp-on",
      blocks: [
        {
          type: "p",
          text: "The entries in this chapter describe the core techniques of {topic}: what each one is, what it is for, and the signs that you're doing it right. They are listed in the order most people learn them.",
        },
        { type: "h", text: "The basic method" },
        {
          type: "p",
          text: "The first technique every beginner learns, and the one experienced people still use most. Aim for consistency rather than speed: the same result five times in a row is worth more than one brilliant attempt. Signs it's working: results look alike, and you no longer have to think about each step.",
        },
        { type: "h", text: "Preparation" },
        {
          type: "p",
          text: 'Everything you do before the main work: setting out materials, checking tools, deciding what "done" will look like. Good preparation feels slow and makes everything after it faster. Most mistakes that look like technique problems are preparation problems.',
        },
        { type: "h", text: "Adjusting as you go" },
        {
          type: "p",
          text: "The skill of noticing small problems early and correcting them before they become big ones. It develops last, because it depends on knowing what normal looks like. Keep notes and you'll build it twice as fast.",
        },
        { type: "h", text: "Finishing" },
        {
          type: "p",
          text: "The final steps that turn acceptable work into good work. Finishing is where patience shows. Leave enough time for it; rushing the last ten percent undoes the first ninety.",
        },
        {
          type: "list",
          items: [
            "Learn one technique at a time, in the order above",
            "Practise each one until the result is predictable",
            "Write down what you changed when it went well",
          ],
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, someone learning the basic method might do it five times in one sitting, noting each result. By the fifth attempt the results usually match, and that's the moment to move on to preparation, not before.",
      },
      simplerOpening: "These are the main techniques of {short}. Learn them in this order, one at a time.",
    },
    {
      id: "troubleshooting",
      title: "Troubleshooting",
      summary: "Common problems, their usual causes and the fix",
      icon: "message-question",
      blocks: [
        {
          type: "p",
          text: "Something has gone wrong. That's normal: everyone who has got good at {topic} got there by getting things wrong first. Find the symptom that matches yours below. Each entry gives the most likely cause first.",
        },
        { type: "h", text: "Nothing seems to work" },
        {
          type: "p",
          text: "Usual cause: too many changes at once. Go back to the simplest version you've ever got right, and change one thing at a time until the problem returns. The last thing you changed is your culprit.",
        },
        { type: "h", text: "It worked yesterday, not today" },
        {
          type: "p",
          text: "Usual cause: conditions, not skill. Temperature, materials, tiredness and time of day matter more than beginners expect. Compare today's notes with yesterday's and look for the difference.",
        },
        { type: "h", text: "Results are inconsistent" },
        {
          type: "p",
          text: "Usual cause: steps done slightly differently each time. Write your method down as a checklist and follow it exactly for a week. Consistency comes from the checklist first and from habit later.",
        },
        { type: "h", text: "Progress has stalled" },
        {
          type: "p",
          text: "Usual cause: practising what you can already do. Pick the part you avoid, the one that makes you slightly uncomfortable, and give it the first ten minutes of every session for two weeks.",
        },
        {
          type: "tip",
          title: "Keep a problems page",
          text: "Note every problem with its date, symptom and fix. After a month, this page will be the most useful part of your own reference.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example: a beginner whose results suddenly got worse checked their notes and saw they had switched to cheaper materials the same week. They switched back for one session, the problem vanished, and the mystery was solved in ten minutes.",
      },
      simplerOpening: "Something went wrong? That's normal. Find your problem below. The most likely cause is listed first.",
    },
    {
      id: "rules-of-thumb",
      title: "Quick facts and rules of thumb",
      summary: "Numbers and shortcuts worth knowing by heart",
      icon: "note-2",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "These are the short answers: the quick facts and rules of thumb that experienced people in {topic} carry around in their heads. Each is right most of the time. Learn them now; learn the exceptions later.",
        },
        {
          type: "list",
          items: [
            "Little and often beats long and rare: three short sessions a week teach more than one long one",
            "Start with the simplest version; add complexity one piece at a time",
            "If you can't explain why you're doing a step, look it up before repeating it",
            "Clean as you go: a tidy space hides fewer mistakes",
            "Measure twice before anything you can't undo",
          ],
        },
        { type: "h", text: "Plateau" },
        {
          type: "p",
          text: "A stretch of weeks when you practise and nothing seems to improve. Plateaus are normal and usually come just before a jump. Keep going, and change the order of your practice to shake things up.",
        },
        { type: "h", text: "The ten-hour mark" },
        {
          type: "p",
          text: "The rough point at which most beginners stop feeling lost. It's not a magic number, but it's a useful one: if you're frustrated at hour four, remind yourself that hour ten is coming.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, someone who hits a plateau in their sixth week could swap the order of their sessions, putting the hardest exercise first instead of last. Small changes like this often restart progress within days.",
      },
      simplerOpening: "Here are quick facts and shortcuts for {short}. They're right most of the time.",
    },
    {
      id: "history",
      title: "A short history",
      summary: "Where the practice comes from, and why it matters",
      icon: "book",
      longOnly: true,
      blocks: [
        {
          type: "p",
          text: "Knowing a little history makes {topic} easier to understand. Many rules that look arbitrary were once practical solutions to problems people no longer remember having.",
        },
        { type: "h", text: "Origins" },
        {
          type: "p",
          text: 'Most practices begin as a local habit: something one group of people did because it worked with the tools and materials they had. Over time, the habit is written down, taught and refined until it becomes "the right way".',
        },
        { type: "h", text: "Tradition" },
        {
          type: "p",
          text: 'The parts of a practice passed on because they work, and some passed on only because they always have been. Respect tradition, and ask about it: the answer to "why do we do it this way?" is often the best lesson of all.',
        },
        { type: "h", text: "Today" },
        {
          type: "p",
          text: "Modern tools and shared knowledge have made {short} more accessible than ever. Beginners now can learn in months what once took years, as long as they practise as well as read.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a step that seems fussy today may have begun as a way to save scarce materials. Once you know that, it stops feeling like a rule and starts feeling like advice.",
      },
      simplerOpening: "A little history helps. Many rules in {short} began as practical fixes.",
    },
    {
      id: "going-further",
      title: "Going further",
      summary: "Where to look next once the basics are solid",
      icon: "send-2",
      blocks: [
        {
          type: "p",
          text: "Once the entries in this book feel familiar, you're ready to go further with {topic}. This chapter points to the next steps, roughly in the order that most people take them.",
        },
        { type: "h", text: "Find a community" },
        {
          type: "p",
          text: "A club, a class, a forum or one friend who knows more than you. Other people catch mistakes you can't see and answer questions no book anticipated. Bring your notebook; you'll get better answers when you can show what you tried.",
        },
        { type: "h", text: "Choose a direction" },
        {
          type: "p",
          text: "Every field branches. After the basics, pick one branch that excites you and go deep for a few months, rather than a little of everything. You can always come back for the others.",
        },
        { type: "h", text: "Teach someone" },
        {
          type: "p",
          text: "Explaining a technique to a beginner is the fastest way to find the gaps in your own understanding. You'll be surprised how much you know, and how much you thought you knew.",
        },
        {
          type: "tip",
          title: "Build your own reference",
          text: "Add your own entries to the back of this book: terms you met, fixes that worked, numbers you keep looking up. In a year it will be worth more than any book you can buy.",
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a beginner who joined a monthly meet-up brought three questions from their notebook. Two were answered in five minutes, and the third started a conversation that taught them a technique this book doesn't cover.",
      },
      simplerOpening: "Know the basics of {short} now? Here's where to go next.",
    },
  ],
};
