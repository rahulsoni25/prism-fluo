/**
 * Public guides. General advice, plus what PRISM does where the code backs it
 * (lib/uploads, lib/ai/verify). No customers, results, search volumes or
 * statistics, and never a hint of live data: PRISM works on uploaded files.
 */
export const GUIDES = [
  {
    slug: 'combine-survey-search-and-social-data',
    nav: 'Combine survey, search and social data',
    title: 'How to combine survey, search and social data into one insight',
    description: 'A five-step way to turn a consumer survey, search data and social listening into one answer to a client brief, and what to do when the sources disagree.',
    answer: 'Start from the question in the brief, not from the files. Ask each source only what it can answer: surveys say who people are and what they believe, search shows what they look for, and social shows how they talk. Then write one claim that at least two sources support, and note where they disagree.',
    sections: [
      {
        h: 'What can each source tell you?',
        table: {
          head: ['Source', 'Good for', 'Weak at'],
          rows: [
            ['Consumer survey', 'Who people are, what they say they do and believe', 'What they do in the moment, and anything nobody asked'],
            ['Search data', 'What people actively look for, and the words they use', 'Why they look, and needs they have not named yet'],
            ['Social listening', 'How people talk, and what they share or complain about', 'People who read but never post'],
            ['Marketplace data', 'What sells, at what price, against whom', 'The reason behind the purchase'],
          ],
        },
      },
      {
        h: 'How do you combine them, step by step?',
        ordered: [
          'Write the question from the brief in one sentence. If it needs an "and", split it in two.',
          'Match the basics first: same market, same period, same audience. Note every place where the files do not line up.',
          'Take one finding from each source that speaks to the question. Leave the rest out, however interesting it is.',
          'Look for agreement between sources of a different kind. A survey answer backed by search behaviour is stronger than two survey questions that agree.',
          'Write one claim, the number behind it, where the number came from and what to do about it.',
        ],
      },
      {
        h: 'What if the sources disagree?',
        p: [
          'Do not average them. A disagreement is often the insight. If people say in a survey that price matters most but search for ingredients, there is a gap between what they say and what they look for, and that gap can be the brief.',
          'First rule out the dull reasons: a different age band, a different month, or a survey sample too small to split. If the gap survives, show both numbers and say which one you would act on.',
        ],
      },
      {
        h: 'How does PRISM do this?',
        p: [
          'You upload the exports you already have. PRISM has a separate reader for GWI surveys, Google Keyword Planner, Google Trends, Helium 10 and Konnect Insights files, and also takes other spreadsheets, PDFs and PowerPoint decks. Our strategists find the insight across them, built around your brief.',
          'PRISM is not a data provider and is not affiliated with those tools. It works on files you upload, not on a live feed.',
        ],
      },
    ],
  },
  {
    slug: 'check-ai-statistics-before-a-client-presentation',
    nav: 'Check AI statistics before a presentation',
    title: 'How to check AI-generated statistics before a client presentation',
    description: 'A seven-point check for numbers and claims that an AI tool wrote, so you can defend every slide when the client asks where a figure came from.',
    answer: 'Trace every number back to a row in a source file you hold. If you cannot find it there, take it off the slide. Then check the unit, the base, the maths and the brand names, and have someone who did not make the deck read it against the brief.',
    sections: [
      {
        h: 'What should you check?',
        ordered: [
          'Source: can you point to the file, sheet and row? A link the AI gave you is not a source until you have opened it and seen the number.',
          'Match: is the figure in the text the same as the figure in the chart beside it?',
          'Unit and base: is it a percentage, an index or a multiple, and a percentage of whom?',
          'Maths: do the totals add up, and is the market size possible given the population it is cut from?',
          'Reach of the source: could this source know this? A keyword export cannot say what happens on a shop shelf.',
          'Names: is there another client, another brand or leftover template text anywhere, notes and file name included?',
          'The brief: does the slide answer a question the client asked?',
        ],
      },
      {
        h: 'Which errors are easiest to miss?',
        p: [
          'A true number with the wrong label. "1.4x" as an index against the average reads very much like "1.4 times more sales", and both look fine on a slide.',
          'Two slides that contradict each other. Each one passes when read alone, so read the numbers across the whole deck in one sitting.',
        ],
      },
      {
        h: 'Can AI check its own numbers?',
        p: [
          'Not by being asked "are you sure?". The same model can repeat the same mistake with more confidence. Checks that compare text with the source data work better, because the answer is either there or it is not.',
          'Even then, a check only finds what it was built to look for. A person still has to decide whether the slide is right for the client.',
        ],
      },
      {
        h: 'How does PRISM check numbers?',
        p: ['PRISM has seven automated checks for insight cards, and a strategist checks the deck against your brief. Among other things, the checks are built to:'],
        list: [
          'compare the numbers on each card with the chart data behind it, allowing for rounding',
          'flag claims that the source could not support',
          'flag market sizes and currency figures outside a realistic range',
          'flag unexpected brand names and leftover template text',
        ],
        after: 'A problem counts as confirmed when a second check or hard evidence backs it. The checks flag; a strategist fixes.',
      },
    ],
  },
  {
    slug: 'ai-chatbot-or-strategist-for-market-research',
    nav: 'AI chatbot or strategist?',
    title: 'AI chatbot or strategist for market research: which should you use?',
    description: 'When a general AI chatbot is enough for market research, when you need a strategist, and how to use both on one brief without losing track of your sources.',
    answer: 'Use a chatbot for speed on low-risk work, such as summarising a document you can check or drafting questions. Use a strategist when the answer decides a budget, when your sources conflict, or when a client will ask where a number came from. Many briefs need both, in that order of risk.',
    sections: [
      {
        h: 'Which one fits the job?',
        table: {
          head: ['The job', 'Chatbot', 'Strategist'],
          rows: [
            ['Summarise a report you have read', 'Good fit', 'Not needed'],
            ['Draft survey or interview questions', 'Good first draft', 'Edits and orders them'],
            ['Quote a market size', 'Only with a source you have opened', 'Traces it and states the base'],
            ['Join survey, search and sales data', 'Can help, but check every figure', 'Weighs which source to trust'],
            ['Decide what the brand should do', 'Offers options', 'Takes a position and defends it'],
          ],
        },
      },
      {
        h: 'What does a chatbot get wrong in research?',
        p: [
          'It can state a figure that is in none of your files, and it can answer the same question differently when you word it another way. Neither is a reason to avoid it. Both are reasons not to paste its output into a client deck unchecked.',
        ],
      },
      {
        h: 'How do you use both on one brief?',
        ordered: [
          'Write the question and list the files you hold.',
          'Let AI sort, summarise and draft from those files only.',
          'Have a person choose the insight and say why it matters.',
          'Trace each number to its file, then let AI help with layout and wording.',
          'Have a person sign off the final version against the brief.',
        ],
      },
      {
        h: 'Where does PRISM sit?',
        p: [
          'PRISM is a service with people in it, not a chatbot. Strategists find the insights in the research you upload. AI turns them into cards, charts and an editable PowerPoint deck, automated checks help flag doubtful numbers, and a strategist signs off.',
          'If you only need a quick summary, a chatbot is the simpler choice.',
        ],
      },
    ],
  },
];
