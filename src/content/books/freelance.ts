import type { SourceBook } from "@/lib/types";

export const freelance: SourceBook = {
  id: "freelance",
  kind: "guide",
  idea: "Money basics for freelancers — taxes, savings and getting paid on time",
  kicker: "A practical guide",
  defaultMood: "fresh",
  coverArt: "/images/art-freelance-1.jpg",
  defaults: {
    audience: "New freelancers and side-hustlers",
    outcome: "set rates, save for taxes and get paid on time",
  },
  titleOptions: [
    { title: "Paid on Time", subtitle: "Money basics for freelancers" },
    { title: "The Freelance Money Book", subtitle: "Rates, taxes and savings without the stress" },
    { title: "Invoice Day", subtitle: "A calm guide to getting paid for your work" },
    { title: "Feast Without Famine", subtitle: "Steady money from unsteady income" },
    { title: "Your Own Payroll", subtitle: "Pay yourself like a business does" },
    { title: "Rates, Reserves, Receipts", subtitle: "The freelancer's money routine" },
    { title: "The Steady Freelancer", subtitle: "Simple money habits for self-employed people" },
  ],
  chapters: [
    {
      id: "business-wallet",
      title: "Give your business its own wallet",
      summary: "Separate the money first",
      icon: "wallet-money",
      blocks: [
        {
          type: "p",
          text: "The first money mistake most freelancers make happens on day one, and it looks harmless. A client pays, the money lands in your everyday account, and it mixes with your rent, your groceries and last month's birthday present. Three months later you have no idea what you earned, what you spent on the business, or how much of that balance actually belongs to the tax office.",
        },
        {
          type: "p",
          text: "The fix is simple and takes an afternoon. Open a separate account used only for your freelance work. Every client payment goes in. Every business expense comes out. Nothing personal touches it.",
        },
        { type: "h", text: "Pay yourself, don't help yourself" },
        {
          type: "p",
          text: "Once the business has its own account, you stop dipping into it whenever you need cash. Instead, you pay yourself a fixed amount on a fixed day, the way an employer would. Twice a month works well. The amount should be modest at first, something the business can afford even in a slow month. You can raise it once you have a few months of real numbers.",
        },
        {
          type: "p",
          text: "This one change gives you a clear picture. The business account shows income and costs. Your personal account shows your living expenses and your salary. When something goes wrong, you can see exactly where.",
        },
        {
          type: "list",
          items: [
            "Business account: all client payments arrive here",
            "Tax account: a set share of every payment moves here the day it arrives",
            "Personal account: receives your fixed salary twice a month",
            "Buffer account: builds slowly until it covers three months of costs",
          ],
        },
        {
          type: "p",
          text: "Four accounts can sound like a lot. Many banks let you create sub-accounts or labeled savings pots inside one login for free, so in practice it's one app with four balances. Each one answers a single question, and none of them can quietly borrow from another.",
        },
        { type: "quote", text: "Each account answers a single question, and none of them can quietly borrow from another." },
        {
          type: "p",
          text: "If your local rules require a specific type of business account or registration, set that up now rather than later. A short call with an accountant or your local tax office in your first month is cheap compared with untangling a year of mixed money.",
        },
        {
          type: "tip",
          title: "Name the pots",
          text: 'Give each account a plain name in your banking app: Business, Tax, Me, Buffer. It sounds trivial, but seeing "Tax" on the screen makes that money much harder to spend.',
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a designer who earns 4,000 in a good month and 1,500 in a quiet one might pay herself 1,200 on the 1st and the 15th. In good months the surplus stays in the business account and flows to the buffer. In quiet months the buffer tops up the gap, and her rent never notices the difference.",
      },
      simplerOpening:
        "Most freelancers make the same mistake on day one. Client money goes into their everyday account and mixes with everything else. Soon they can't tell what they earned or what they owe.",
    },
    {
      id: "setting-rates",
      title: "A rate you can live on",
      summary: "Work backward from your real costs",
      icon: "note-2",
      blocks: [
        {
          type: "p",
          text: "Most new freelancers set their rate by guessing what feels acceptable, or by taking their old salary and dividing by forty hours a week. Both methods leave you underpaid. A salary came with paid vacation, sick days, equipment and someone else paying part of your taxes. Now all of that is yours to cover.",
        },
        {
          type: "p",
          text: "A better way is to start from what you need and work backward. The numbers below use round figures in no particular currency. Swap in your own.",
        },
        { type: "h", text: "The four-step calculation" },
        {
          type: "list",
          items: [
            "Write down the yearly income you want to take home, for example 40,000",
            "Add your yearly business costs: software, equipment, insurance, a coworking desk, accounting. Say 6,000",
            "Add a realistic estimate of tax on top. Check your local rules; if you aren't sure yet, overestimate",
            "Divide the total by the hours you can actually bill in a year",
          ],
        },
        {
          type: "p",
          text: "The last step is where most people go wrong. You will not bill forty hours a week. Some of your time goes to finding clients, writing proposals, answering email and doing your own admin. Many freelancers find that twenty to twenty-five billable hours a week is a good, sustainable week. Then take out vacation, public holidays and a few sick days. Forty-six working weeks at twenty-two billable hours is about 1,000 hours a year.",
        },
        {
          type: "p",
          text: "Run the example. 40,000 plus 6,000 in costs plus, say, 14,000 for tax comes to 60,000. Divided by 1,000 billable hours, that's 60 an hour. If your instinct was to charge 30, you can now see why that rate would slowly drain you.",
        },
        { type: "quote", text: "You will not bill forty hours a week. Price as if you know that." },
        {
          type: "p",
          text: "Your number is a floor, not a final price. Look at what others with similar experience charge in your field and market. If they're well above your floor, price closer to them. If your floor is above the market, that's useful information too: you may need a niche, a different kind of client or a higher-value service.",
        },
        {
          type: "p",
          text: "Finally, consider pricing by project rather than by hour once you know how long typical jobs take. Clients find a fixed price easier to approve, and you're rewarded for getting faster instead of punished for it.",
        },
        {
          type: "tip",
          title: "Track every hour for a month",
          text: "Use any free time tracker for four weeks, logging billable and non-billable work separately. Most people are surprised by how much of their week goes to work no one pays for.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "A copywriter tracks her time and finds a typical website project takes 15 hours. At her floor of 60 an hour, she quotes a fixed 950 for the project, which includes one round of revisions. As she gets faster, her effective hourly rate rises without the client paying more.",
      },
      simplerOpening:
        "Many new freelancers guess their rate, or divide their old salary by forty hours. Both leave you underpaid. A job paid for vacation, sick days and equipment. Now you pay for all of that.",
    },
    {
      id: "raising-rates",
      title: "Raising your rates",
      summary: "How and when to charge more",
      icon: "arrow-right",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Almost every freelancer starts too low and stays there too long. The rate you set in your first month was a guess made with little experience. A year later you're faster, better and more in demand, but you're still charging like a beginner because asking for more feels awkward.",
        },
        {
          type: "p",
          text: "A sensible habit is to review your rates once a year, on a fixed date, whether or not you feel ready. Waiting until you feel confident usually means waiting forever.",
        },
        { type: "h", text: "Signs it's time" },
        {
          type: "list",
          items: [
            "You're booked solid and turning work away",
            "Clients accept your quotes instantly, without any negotiation",
            "You've added skills or results you can point to",
            "Your costs have gone up since you last set your rate",
          ],
        },
        {
          type: "p",
          text: "Start with new clients. Quote your new rate to anyone who hasn't worked with you before. They have nothing to compare it with, so it's simply your price. You'll quickly learn whether the market accepts it.",
        },
        {
          type: "p",
          text: 'Existing clients deserve notice. Write to them a month or two ahead, say what the new rate will be and when it starts, and thank them for the work so far. Keep it short and confident. You don\'t need to apologize or list your reasons in detail. A line such as "From March, my rate for new projects will be 70 an hour" is enough.',
        },
        {
          type: "p",
          text: "Expect that a small number of clients may leave. That's not failure. The clients who stay are paying you properly, and the time freed up can go to better-paying work. Many freelancers find that raising prices brings in clients who value the work more and argue less.",
        },
        {
          type: "p",
          text: "If a client you'd like to keep can't afford the new rate, offer a smaller scope rather than a discount. Fewer revisions, a shorter report or a simpler version of the job protects your rate while keeping the relationship.",
        },
        {
          type: "p",
          text: "It helps to practice saying the new number out loud before your next call. It sounds silly. But the first time you quote a higher rate, your voice will want to apologize for it, and a little rehearsal keeps it steady.",
        },
        {
          type: "tip",
          title: "Put it in the calendar",
          text: 'Add a yearly reminder titled "Review my rates" for the same date each year. Use it to recheck your costs, your hours and what others charge, then decide.',
        },
      ],
      extraExample: {
        type: "p",
        text: "For example, a web developer charging 50 an hour quotes 65 to the next three new leads. Two say yes without blinking. A month later, she writes to her four regular clients with three months' notice of the same rate. Three stay, one leaves, and her monthly income goes up even with one client fewer.",
      },
      simplerOpening:
        "Most freelancers start with a low rate and keep it too long. You get better and faster, but asking for more feels awkward. So the beginner price stays.",
    },
    {
      id: "tax-jar",
      title: "The tax jar",
      summary: "Save before you spend",
      icon: "lock",
      blocks: [
        {
          type: "p",
          text: "For an employee, tax is mostly invisible. It comes out before the salary arrives. For a freelancer, the whole payment arrives at once, and the tax is due later, sometimes much later. That gap is where trouble starts. The money looks like yours, it sits in your account for months, and then a bill arrives that you can't pay.",
        },
        {
          type: "p",
          text: "The answer is a tax jar: a separate account that holds your future tax bill. Every time a client pays, you move a fixed share into it the same day, before you touch the rest. You never spend from it except to pay tax.",
        },
        { type: "h", text: "How much to set aside" },
        {
          type: "p",
          text: "The right share depends on where you live, how much you earn and what you can deduct, so there isn't one number for everyone. Find yours early. In your first month, check the official guidance from your local tax office or book an hour with an accountant, and ask one plain question: roughly what share of my income should I put aside? Until you have that answer, err on the high side. Finding spare money in the jar later is a pleasant surprise. Finding it short is not.",
        },
        {
          type: "list",
          items: [
            "Move the tax share the day each payment arrives, never at the end of the month",
            "Keep the tax account at a different bank or in a pot you can't spend from by card",
            "Learn your payment deadlines and put every one in your calendar",
            "Keep receipts for business expenses in one folder, digital or paper",
          ],
        },
        {
          type: "p",
          text: "Expenses matter because in many places they reduce the income you're taxed on. Your laptop, software, a share of your phone bill and professional courses may count, depending on local rules. Snap a photo of each receipt when you get it and drop it into a folder named by month. At tax time you'll thank yourself.",
        },
        { type: "quote", text: "Finding spare money in the jar later is a pleasant surprise. Finding it short is not." },
        {
          type: "p",
          text: "Some countries also expect freelancers to pay tax in installments during the year rather than all at once. If yours does, the tax jar makes this painless, because the money is already waiting when each payment falls due.",
        },
        {
          type: "tip",
          title: "Automate the transfer",
          text: "Many banks let you set a rule that moves a percentage of every incoming payment into another pot. Set it up once and the tax jar fills itself.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "Say your accountant suggests setting aside 25 percent. A client pays 2,000 on Tuesday. That afternoon, 500 moves to the tax account. The remaining 1,500 stays in the business account for costs and your salary. When the tax bill comes months later, it's already covered.",
      },
      simplerOpening:
        "Employees rarely see their tax. It's taken before they're paid. Freelancers get the full amount and pay tax later. If you spend it all, the bill can catch you out.",
    },
    {
      id: "invoices",
      title: "Invoices that get paid",
      summary: "Terms, timing and polite follow-ups",
      icon: "document-text",
      blocks: [
        {
          type: "p",
          text: "Late payment is rarely about bad clients. Most of the time the invoice was vague, arrived late, went to the wrong person or didn't say clearly when it was due. Fix the paperwork and you fix most of the problem.",
        },
        {
          type: "p",
          text: "It starts before the work does. Agree on payment terms in writing at the beginning of every project, even a small one. An email both sides reply to is far better than nothing. State the price, what's included, when you'll invoice and how many days the client has to pay.",
        },
        { type: "h", text: "What every invoice needs" },
        {
          type: "list",
          items: [
            "A unique invoice number and the date it was issued",
            'A clear due date, written as a date rather than "30 days"',
            "Exactly what the client is paying for, matching the agreed scope",
            "How to pay, with bank details or a payment link",
            "The name of the person or department who approves it",
          ],
        },
        {
          type: "p",
          text: "Send the invoice the day the work is delivered, while the client is still pleased with it. Every day you wait tells them it isn't urgent. For bigger projects, ask for a deposit before you start and invoice in stages, so you're never owed months of work at once.",
        },
        {
          type: "p",
          text: "Payment links help. Clients who can pay in two clicks pay sooner than clients who have to copy bank details. Offer whatever methods are common where your clients are.",
        },
        {
          type: "p",
          text: "Then follow up on a schedule rather than on a feeling. A friendly reminder three days before the due date catches invoices sitting in someone's inbox. A short note the day after it's overdue asks if anything is missing. A firmer message a week later restates the amount and the date. Keep each one polite, brief and in writing.",
        },
        { type: "quote", text: "Fix the paperwork and you fix most of the problem." },
        {
          type: "p",
          text: "Keep a simple list of invoices sent, amounts, due dates and when each was paid. A spreadsheet is enough. After a few months it shows you which clients pay on time and which ones need a deposit next time.",
        },
        {
          type: "tip",
          title: "Ask who pays",
          text: 'On every new project, ask: "Who should I send invoices to, and is there anything your finance team needs on them?" One question saves weeks of invoices bouncing around the wrong inbox.',
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: 'A friendly pre-due reminder: "Hi Sam, a quick note that invoice #027 for 1,800 is due this Friday, June 14. The payment link is below. Thanks again for a great project." Short, specific and easy to act on.',
      },
      simplerOpening:
        "Clients usually pay late for simple reasons. The invoice was unclear, sent late or went to the wrong person. Fix the invoice and most late payments go away.",
    },
    {
      id: "late-payers",
      title: "When a client pays late",
      summary: "Firm, friendly and in writing",
      icon: "danger",
      optional: true,
      blocks: [
        {
          type: "p",
          text: "Even with clear terms and good invoices, someone will eventually pay late. It feels personal, and it's tempting either to say nothing for weeks or to send an angry email at midnight. Neither works. What works is a calm, predictable process you follow every time.",
        },
        {
          type: "p",
          text: "Start by assuming a simple mistake. Invoices get lost, approvers go on vacation, finance systems reject a missing purchase number. Your first overdue message should make paying easy, not make the client defensive.",
        },
        { type: "h", text: "A simple escalation" },
        {
          type: "list",
          items: [
            "Day 1 overdue: a friendly note asking if they received the invoice and need anything else",
            "Day 7: a firmer message restating the amount, the original due date and the agreed terms",
            "Day 14: a phone call, followed by an email summarizing what was agreed",
            "Day 30: a formal final notice that explains the next step you'll take",
          ],
        },
        {
          type: "p",
          text: "Pause new work while an invoice is seriously overdue. You can say this politely: you'll be glad to continue as soon as the outstanding invoice is settled. This is often the moment payment suddenly arrives.",
        },
        {
          type: "p",
          text: "If you reach the final stage, find out what options exist where you live. Many places have small-claims processes or rules that allow you to charge interest on late commercial payments. Check your local rules, and mention any right you have in your final notice only if it really applies to you.",
        },
        {
          type: "p",
          text: "Afterward, learn from it. A client who paid three months late should pay a deposit next time, or pay in advance. Some clients aren't worth keeping, however good the project looked.",
        },
        {
          type: "p",
          text: "Throughout, keep everything in writing and keep your tone even. A clear paper trail protects you if things go further, and a calm tone protects your reputation, which matters more in freelance work than any single invoice.",
        },
        {
          type: "p",
          text: 'Keep your own notes as you go: the date of each message, who you spoke to and what they promised. If a client says the payment is "in the system", ask for the expected date and write it down. Specific promises are much easier to hold people to than vague ones.',
        },
        {
          type: "tip",
          title: "Save your templates",
          text: "Write your four reminder messages once, while you're calm, and save them as templates. When an invoice goes overdue, you only need to fill in the details.",
        },
      ],
      extraExample: {
        type: "p",
        text: 'For example, a day-seven message might read: "Hi Priya, invoice #031 for 2,400 was due on May 3 under our agreed 14-day terms and is now a week overdue. Could you let me know when I can expect payment? I\'ve attached the invoice again in case it went astray."',
      },
      simplerOpening:
        "Sooner or later, a client will pay late. Don't stay silent for weeks, and don't send an angry email. Follow the same calm steps every time.",
    },
    {
      id: "cushion",
      title: "A cushion for slow months",
      summary: "Smoothing out irregular income",
      icon: "cloud-cross",
      blocks: [
        {
          type: "p",
          text: "Freelance income doesn't arrive in neat monthly amounts. One month three projects land at once. The next, a client delays, another finishes, and nothing new has started. Without a cushion, every quiet month turns into a small crisis, and you start saying yes to badly paid work just to cover rent.",
        },
        {
          type: "p",
          text: "A buffer account fixes this. It holds enough money to cover your costs for a few months, so that your salary can stay steady while your income goes up and down.",
        },
        { type: "h", text: "How big, and how to build it" },
        {
          type: "p",
          text: "A common target is three months of total costs: your personal salary plus your fixed business expenses. Some freelancers aim for six once they have three. It sounds like a lot at the start, so don't try to build it in one go. Build it from the good months.",
        },
        {
          type: "list",
          items: [
            "Work out your monthly total: salary plus fixed business costs",
            "Set your first goal at one month of that total",
            "In every month where income beats that total, move half the surplus to the buffer",
            "In a slow month, top up your salary from the buffer, then rebuild it",
          ],
        },
        {
          type: "p",
          text: "The buffer is what makes the fixed salary from chapter one possible. Income lands in the business account, tax goes to the tax jar, your salary goes out on the same days, and the buffer quietly absorbs the difference. Your personal life starts to feel like it runs on a regular paycheck, even though your business doesn't.",
        },
        { type: "quote", text: "Build the cushion from the good months, so the slow ones stay calm." },
        {
          type: "p",
          text: "A buffer also changes how you work. With three months in reserve, you can turn down a client who feels wrong, take a week off to learn something new, or spend time finding better work instead of panicking about next month. That freedom is worth more than the interest the money could earn anywhere else.",
        },
        {
          type: "p",
          text: "Keep the buffer somewhere safe and easy to reach, such as a savings account you can access within a day. This isn't money to invest for growth. Its only job is to be there when you need it.",
        },
        {
          type: "tip",
          title: "Know your quiet seasons",
          text: "After a year, look at your income month by month. Many fields have a predictable slow period, such as summer or the end of the year. Plan your time off for those weeks and grow the buffer in the months before.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: "Your salary is 2,000 and fixed business costs are 300, so your monthly total is 2,300. In October you earn 4,300 after tax. Half the 2,000 surplus, 1,000, goes to the buffer. In December you earn 1,300. The buffer covers the 1,000 gap, and your salary arrives as usual.",
      },
      simplerOpening:
        "Freelance pay goes up and down. Some months are great. Others are almost empty. Without savings, every slow month feels like an emergency.",
    },
    {
      id: "money-hour",
      title: "Your monthly money hour",
      summary: "One hour that keeps it all running",
      icon: "task-square",
      blocks: [
        {
          type: "p",
          text: "Everything in this book works only if you keep an eye on it. That doesn't mean worrying about money every day. It means one hour, once a month, on the same date, with a cup of coffee and a short checklist. Freelancers who do this rarely get nasty surprises. Freelancers who don't usually find out about problems when they're already expensive.",
        },
        {
          type: "p",
          text: "Pick a date that's easy to remember, like the first working day of the month, and block the hour in your calendar as if it were a client meeting. Then work through the same steps every time.",
        },
        { type: "h", text: "The checklist" },
        {
          type: "list",
          items: [
            "Invoices: send anything not yet invoiced and chase anything overdue",
            "Tax jar: check that every payment last month had its share moved across",
            "Receipts: file last month's receipts in their folder",
            "Buffer: note the balance and whether it grew or shrank",
            "Numbers: write down last month's income, costs and hours billed",
          ],
        },
        {
          type: "p",
          text: "That last step is the one that pays off over time. Keep a simple spreadsheet with one row per month. After six months you'll see your real average income, your busiest and quietest seasons, and your actual hourly rate once unpaid admin is counted. These are the numbers you need when you review your rates or decide whether to raise your salary.",
        },
        {
          type: "p",
          text: "Once a year, add a longer session. Look at the full twelve months, recheck your rate using the calculation from earlier, and review your tax share with your accountant or the latest official guidance, since rules change. This is also a good moment to think about saving for retirement, which no employer is doing for you anymore. Even a small automatic monthly amount, started early, makes a real difference.",
        },
        { type: "quote", text: "One hour a month is enough to see trouble while it's still small." },
        {
          type: "p",
          text: "The goal is not to become an accountant. It's to always know roughly where you stand: what's coming in, what's owed, what's set aside. That knowledge is what lets you say yes to good work, no to bad work, and stop thinking about money for the rest of the month.",
        },
        {
          type: "p",
          text: "Start this month. Even if your accounts are a mess, the first money hour is simply about writing down where things are today. Every hour after that gets shorter.",
        },
        {
          type: "tip",
          title: "Pair it with a treat",
          text: "Do your money hour somewhere you enjoy, like a favorite café, and make it a small ritual. It's much easier to keep a habit you look forward to.",
        },
      ],
      extraExample: {
        type: "tip",
        title: "Example",
        text: 'A sample spreadsheet row: "March: income 4,200, tax set aside 1,050, business costs 310, salary 2,400, buffer 6,900 (+440), billed hours 88." Six rows like this tell you more about your business than any budgeting app.',
      },
      simplerOpening:
        "This only works if you check in regularly. You don't need to think about money every day. You need one hour a month, a coffee and a short checklist.",
    },
  ],
};
