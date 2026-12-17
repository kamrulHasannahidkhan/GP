// More mock exams (Capstone). Same format as lib/exams.js.
const N = "None of these";
const mq = (text, o, a, why, none = true) => ({ cat: "Mathematics", text, options: none ? [...o, N] : o, answer: a, why });
const eq = (ctx, text, o, a, why) => ({ cat: "English", ctx, text, options: o, answer: a, why });
const aq = (ctx, text, o, a, why) => ({ cat: "Analytical", ctx, text, options: o, answer: a, why });
const S = "Part A,Part B,Part C,Part D,No error".split(",");

/* ===================== TEST 03 : MATH 2 ===================== */
const math2 = {
  id: "iba-mba-math-2", title: "IBA MBA Subject Test 03 (Math 2)", source: "Capstone Education", minutes: 45, negative: 0.25,
  questions: [
    mq("When a positive integer n is divided by 36, the remainder is 23. What is the remainder when n is divided by 12?", ["1", "5", "7", "11"], 3,
      `n = 36k + 23। 36 কে 12 দিয়ে ভাগ করলে ভাগশেষ 0।\n23 = 12 × 1 + 11, তাই ভাগশেষ 11।`),
    mq("If 1/x + 1/y = 1/4 and x = 2y, what is the value of y?", ["4", "6", "8", "12"], 1,
      `x = 2y বসাই: 1/2y + 1/y = 3/2y = 1/4, তাই 2y = 12 এবং y = 6।\nযাচাই: x = 12, 1/12 + 1/6 = 1/4।`),
    mq("A car travels from town X to town Y at 60 km/h and returns along the same road at 40 km/h. What is the car's average speed for the whole journey?", ["45 km/h", "50 km/h", "52 km/h", "54 km/h"], 4,
      `দূরত্ব সমান হলে average speed = 2 × 60 × 40 / (60 + 40) = 4800/100 = 48 km/h।\nসাধারণ ভুল: (60 + 40)/2 = 50 ধরা। 48 A-D এ নেই।`),
    mq("The population of a town increased by 10% in the first year and decreased by 10% in the second year. At the end of the second year, the population was 49,500. What was the population at the beginning of the first year?", ["45,000", "49,005", "50,000", "54,450"], 2,
      `P × 1.10 × 0.90 = 0.99P = 49500, তাই P = 50000।`),
    mq("In the figure (not shown), line l is parallel to line m, and point P lies between the two lines. If ∠CAP = 40° and ∠DBP = 35°, what is the measure of ∠APB? [Figure: A is on l, B is on m, and the 40° and 35° angles are the alternate angles that AP and BP make with l and m.]", ["75°", "95°", "105°", "140°"], 0,
      `P দিয়ে l এর সমান্তরাল একটি রেখা আঁকি। এটি ∠APB কে দুই ভাগ করে।\nAlternate angle: উপরের অংশ = 40°, নিচের অংশ = 35°।\n∠APB = 40° + 35° = 75°।`),
    mq("A and B started a business with Tk 40,000 and Tk 60,000 respectively. After 4 months, A invested another Tk 20,000. At the end of the year, the total profit was Tk 51,000. If the profit is shared in proportion to capital and time, what is A's share?", ["Tk 20,400", "Tk 22,500", "Tk 24,000", "Tk 27,000"], 2,
      `A = 40000 × 4 + 60000 × 8 = 640000। B = 60000 × 12 = 720000।\nA : B = 8 : 9। A's share = 51000 × 8/17 = 24000।`),
    mq("12 men can complete a piece of work in 15 days. In how many days can 20 men complete a piece of work that is twice as large? (Assume that all the men work at the same rate.)", ["9", "18", "20", "24"], 1,
      `প্রথম কাজ = 12 × 15 = 180 man-days। দ্বিগুণ = 360 man-days।\nDays = 360/20 = 18।`),
    mq("The average weight of the 20 boys in a class is 52 kg, and the average weight of the 30 girls in the same class is 47 kg. What is the average weight of all the students in the class?", ["49 kg", "49.5 kg", "50 kg", "51 kg"], 0,
      `Total = 20 × 52 + 30 × 47 = 1040 + 1410 = 2450। Average = 2450/50 = 49 kg।\nসাধারণ ভুল: (52 + 47)/2 = 49.5, কারণ ছেলে-মেয়ের সংখ্যা সমান নয়।`),
    mq("In how many different ways can the letters of the word LETTER be arranged?", ["180", "360", "540", "720"], 0,
      `6টি অক্ষর, E দুইবার, T দুইবার।\n6!/(2! × 2!) = 720/4 = 180।`),
    mq("The area of a rectangle is 120 cm² and its perimeter is 46 cm. What is the length of its diagonal?", ["13 cm", "15 cm", "17 cm", "23 cm"], 2,
      `l + w = 23, lw = 120। l² + w² = 23² - 2 × 120 = 529 - 240 = 289।\nDiagonal = √289 = 17 cm। (l = 15, w = 8)`),
    mq("A shopkeeper marks his goods 40% above the cost price and then allows a discount of 20% on the marked price. What is his profit percentage?", ["12%", "15%", "20%", "32%"], 0,
      `CP = 100, MP = 140, SP = 140 × 0.8 = 112। Profit = 12%।`),
    mq("A right circular cone has a base radius of 6 cm and a slant height of 10 cm. What is its volume?", ["96π cm³", "120π cm³", "288π cm³", "360π cm³"], 0,
      `h = √(10² - 6²) = 8। V = 1/3 × π × 36 × 8 = 96π cm³।`),
    mq("What is the units digit of 7^243?", ["1", "3", "7", "9"], 1,
      `7 এর power এর একক অঙ্ক: 7, 9, 3, 1 (প্রতি 4টিতে repeat)।\n243 = 4 × 60 + 3, তাই 7³ = 343 এর একক অঙ্ক 3।`),
    mq("In a survey of 100 people, 50 read newspaper A, 40 read newspaper B and 30 read newspaper C. 15 read both A and B, 12 read both B and C, and 10 read both A and C; each of these three numbers includes the 5 people who read all three newspapers. How many people read none of the three newspapers?", ["7", "15", "17", "22"], 4,
      `কমপক্ষে একটি = 50 + 40 + 30 - 15 - 12 - 10 + 5 = 88। None = 100 - 88 = 12।\n12 A-D এ নেই।`),
    mq("Two trains start at the same time, one from station P at 50 km/h and the other from station Q at 60 km/h, and travel towards each other. The stations are 330 km apart. At what distance from Q will the two trains meet?", ["150 km", "165 km", "180 km", "200 km"], 2,
      `Relative speed = 110 km/h। Time = 330/110 = 3 hours।\nQ থেকে: 60 × 3 = 180 km।`),
    mq("Tickets for a concert cost Tk 300 for adults and Tk 150 for children. A total of 500 tickets were sold for Tk 120,000. How many children's tickets were sold?", ["150", "200", "250", "300"], 1,
      `a + c = 500, 300a + 150c = 120000 ⟹ 2a + c = 800।\na = 300, c = 200।`),
    mq("A bag contains 1-taka, 2-taka and 5-taka coins whose numbers are in the ratio 5 : 4 : 2. If the total value of the coins is Tk 230, how many coins are there in the bag?", ["110", "115", "120", "230"], 0,
      `Value = 5k + 8k + 10k = 23k = 230, k = 10। Coins = 11k = 110।`),
    mq("A pipe can fill a tank in 6 hours. Because of a leak at the bottom of the tank, it takes 8 hours to fill the tank. If the tank is full, how long will the leak alone take to empty it?", ["12 hours", "14 hours", "16 hours", "24 hours"], 3,
      `Leak = 1/6 - 1/8 = 1/24 per hour, তাই 24 hours।`),
    mq("A sum of money doubles itself in 8 years at simple interest. In how many years will it become four times itself at the same rate of simple interest?", ["12 years", "16 years", "20 years", "24 years"], 3,
      `8 বছরে interest = P। চারগুণ হতে interest = 3P লাগবে, তাই 3 × 8 = 24 years।`),
    mq("A box contains 5 red balls and 3 blue balls. Two balls are drawn at random without replacement. What is the probability that both balls are of the same color?", ["3/28", "5/14", "13/28", "15/28"], 2,
      `মোট উপায় C(8,2) = 28। Both red = C(5,2) = 10, both blue = C(3,2) = 3।\nP = 13/28।`),
    mq("In a right-angled triangle, the hypotenuse is 13 cm and one of the other two sides is 5 cm. What is the length of the perpendicular drawn from the right-angled vertex to the hypotenuse?", ["4 cm", "60/13 cm", "5 cm", "6 cm"], 1,
      `অন্য বাহু = 12। Area = 1/2 × 5 × 12 = 30। 1/2 × 13 × h = 30, h = 60/13 cm।`),
    mq("If -3 ≤ x ≤ 2 and -1 ≤ y ≤ 4, what is the greatest possible value of x² - y?", ["5", "8", "9", "10"], 3,
      `x² সর্বোচ্চ = (-3)² = 9, y সর্বনিম্ন = -1। 9 - (-1) = 10।`),
    mq("A sector of a circle of radius 12 cm has a central angle of 60°. What is the perimeter of the sector, in cm?", ["4π", "12 + 4π", "24 + 2π", "24 + 4π"], 3,
      `Arc = 2π × 12 × 60/360 = 4π। Perimeter = 12 + 12 + 4π = 24 + 4π।`),
    mq("If x² - 5x + 6 = 0 and y² - 7y + 12 = 0, what is the greatest possible value of x/y?", ["1/2", "2/3", "3/4", "1"], 3,
      `x = 2 বা 3, y = 3 বা 4। সর্বোচ্চ x/y = 3/3 = 1।`),
    mq("A cube of side 4 cm is painted on all six faces and then cut into 64 small cubes, each of side 1 cm. How many of the small cubes have paint on exactly two faces?", ["8", "16", "24", "32"], 2,
      `প্রতিটি edge এ corner বাদে 2টি cube। 12 edge × 2 = 24।`),
  ],
};

/* ===================== TEST 04 : ENGLISH 2 ===================== */
const P4 = `Questions 1 to 5: Read the passage and answer the questions based on what is stated or implied.

The accumulation of wealth is often treated as an unquestionable indicator of progress. Yet wealth and well-being, although related, are not identical. A society may become materially richer while its members continue to experience insecurity, social isolation, or dissatisfaction. Economic growth can expand people's opportunities, but the benefits of growth depend on how resources are distributed and how they are used.

This distinction is especially important when evaluating individual success. A person may increase income by working longer hours, but if the additional income comes at the expense of health, relationships, or personal freedom, the overall improvement in well-being may be smaller than the financial figures suggest. Money provides access to goods and services, but beyond a certain point, additional material resources may not compensate for losses in other areas of life.

The sensible conclusion is not that wealth is undesirable. Rather, wealth should be understood as a means rather than an end. Its value depends partly on whether it enables individuals and societies to achieve objectives that they consider genuinely worthwhile.`;
const I6 = "Questions 6 to 8: Choose the meaning of the underlined idiom/phrase.";
const I9 = "Questions 9 to 15: Fill in the blanks with appropriate word(s).";
const I16 = "Questions 16 to 20: Select the choice that best replaces the underlined part keeping the original meaning intact.";
const I21 = "Questions 21 & 22: Choose the option which is closest in meaning to the given word.";
const I23 = "Questions 23 to 25: Choose the option which is opposite in meaning to the given word.";
const I26 = "Questions 26 & 27: Underlined parts of the following sentences may contain error(s). Choose the part that contains the error. (A part's letter is shown right after it.)";
const I28 = "Questions 28 & 29: Identify the sentence(s) in which the given word is used correctly.";
const english2 = {
  id: "iba-mba-english-2", title: "IBA MBA Subject Test 04 (English 2)", source: "Capstone Education", minutes: 30, negative: 0.25,
  questions: [
    eq(P4, "The passage suggests that economic growth alone may be an inadequate measure of social progress because:", ["economic growth inevitably increases social inequality", "material prosperity does not necessarily eliminate non-material sources of dissatisfaction", "societies generally value personal freedom more highly than economic prosperity", "additional resources become economically useless beyond a certain point", "wealth and well-being are largely unrelated concepts"], 1,
      `Paragraph 1: a society can become richer while people still feel insecurity, isolation or dissatisfaction.`),
    eq(P4, "According to the passage, a person who increases income by working longer hours may not experience a proportionate increase in well-being if:", ["the additional income is insufficient to purchase more goods and services", "the additional income is distributed among other members of society", "the increased earnings are accompanied by significant sacrifices in other aspects of life", "the person's previous income was already relatively high", "the individual uses the additional income primarily for consumption"], 2,
      `The passage names health, relationships and personal freedom: a trade-off.`),
    eq(P4, "The author's use of the expression \"a means rather than an end\" implies that the value of wealth should be assessed partly in terms of:", ["the amount accumulated by an individual or society", "the extent to which wealth facilitates objectives beyond material accumulation", "the rate at which income can be converted into consumer goods", "the degree to which wealth is distributed equally", "the sacrifices required to obtain it"], 1,
      `Money is valuable for what it enables people to achieve, not as the final goal.`),
    eq(P4, "Which of the following, if true, would BEST support the author's distinction between wealth and well-being?", ["Individuals with higher incomes generally have greater access to goods and services.", "Some societies with substantially different income levels report similar levels of life satisfaction.", "Economic growth allows governments to collect greater amounts of revenue.", "People with greater wealth are able to purchase more expensive goods.", "Increased income enables individuals to save more money for the future."], 1,
      `If wealth automatically meant well-being, very different incomes would give very different satisfaction. Similar satisfaction challenges that.`),
    eq(P4, "The passage would be LEAST consistent with which of the following conclusions?", ["Financial indicators can provide useful but incomplete information about prosperity.", "The consequences of acquiring additional income may affect whether it contributes to well-being.", "Wealth can be valuable when it enables individuals to pursue objectives they value.", "Once a person reaches a sufficiently high income, additional wealth necessarily reduces overall well-being.", "The distribution and use of economic resources can influence the benefits produced by economic growth."], 3,
      `The author says extra wealth may not compensate for losses, not that it necessarily reduces well-being. "Necessarily" makes D too absolute.`),
    eq(I6, "The proposal was rejected because it __cut no ice__ with the committee.", ["It was too expensive.", "It failed to persuade.", "It was accepted reluctantly.", "It created a conflict.", "It was submitted too late."], 1,
      `"Cut no ice" = have no influence, fail to convince.`),
    eq(I6, "The spokesperson's answer __begged the question__ of whether the figures had been independently verified.", ["Answered the question completely", "Raised or assumed the very issue at stake", "Changed the subject deliberately", "Provided conclusive evidence", "Avoided using statistics"], 1,
      `In logic, begging the question = assuming the conclusion. In general use, it means raising a further question.`),
    eq(I6, "By refusing to comment, the spokesperson __added fuel to the fire__.", ["Resolved the controversy", "Made an existing problem worse", "Ended the discussion", "Presented a balanced view", "Prevented further questions"], 1,
      `"Add fuel to the fire" = make a difficult situation worse.`),
    eq(I9, "The report was praised not for its length but for its ______ analysis and ______ conclusions.", ["superficial — tentative", "rigorous — well-substantiated", "haphazard — sweeping", "redundant — questionable", "fragmentary — arbitrary"], 1,
      `Rigorous = thorough and careful. Well-substantiated = supported by enough evidence.`),
    eq(I9, "The witness gave a/an ______ account, avoiding both exaggeration and unnecessary detail.", ["equivocal", "dispassionate", "erratic", "inflammatory", "speculative"], 1,
      `Dispassionate = not influenced by strong emotion.`),
    eq(I9, "The panel recommended that the application ______ reconsidered in light of the new evidence.", ["is", "was", "be", "has been", "will be"], 2,
      `After recommend / suggest / demand / insist + that, use the subjunctive (base form): be reconsidered.`),
    eq(I9, "The number of complaints, together with the severity of each complaint, ______ the review committee.", ["have concerned", "were concerning", "has concerned", "are concerning", "concern"], 2,
      `The subject is "the number" (singular). "together with ..." does not change it: has concerned.`),
    eq(I9, "Although the CEO appeared ______ during the interview, her answers revealed a ______ understanding of the problem.", ["complacent — cursory", "composed — nuanced", "agitated — superficial", "hostile — incoherent", "indifferent — careless"], 1,
      `Composed = calm. Nuanced = showing subtle distinctions.`),
    eq(I9, "The new regulations may ______ unintended consequences for small businesses.", ["effect", "affect", "effectuate to", "affecting", "effects"], 0,
      `Teacher's key: effect (verb) = to bring about / cause. Affect = influence.`),
    eq(I9, "The findings are intriguing, but the sample is too small to ______ broad conclusions.", ["warrant", "prohibit", "deter", "relinquish", "obscure"], 0,
      `Warrant = justify.`),
    eq(I16, "__Neither the director nor the assistants was available.__", ["No replacement required", "Neither the assistants nor the director were available.", "Neither the director nor the assistants were available.", "Neither the director or the assistants were available.", "Neither the director nor assistants is available yesterday."], 2,
      `With neither ... nor, the verb agrees with the nearest subject (assistants): were.`),
    eq(I16, "__Were I to have known__ about the change, I would have revised the schedule.", ["If I would know", "Had I known", "If I had knew", "Should I knew", "No improvement required"], 1,
      `Past unreal condition: If I had known / Had I known.`),
    eq(I16, "__The evidence was too compelling to be ignored by any reasonable person.__", ["so compelling that no reasonable person could ignore it", "too compelling that a reasonable person ignored it", "so compelling to ignore by reasonable people", "compelling enough that it cannot be ignored by no person", "too compelling to ignore by any reasonable person"], 0,
      `too ... to can be rewritten as so ... that.`),
    eq(I16, "The data __indicates that the hypothesis are flawed__.", ["No improvement required.", "The data indicate that the hypothesis is flawed.", "The data indicates that the hypothesis is flaw.", "The datas indicate that the hypothesis is flawed.", "The data have indicate that the hypothesis was flaw."], 1,
      `data is plural (datum), so "indicate"; hypothesis is singular: "is flawed".`),
    eq(I16, "__Having reviewed the figures, the discrepancies were obvious to the auditor.__", ["After reviewing the figures, the auditor noticed the discrepancies.", "The discrepancies, having reviewed the figures, were obvious.", "The figures were reviewed, and the auditor obvious the discrepancies.", "After the figures reviewed, the discrepancies were obvious to the auditor.", "No improvement required."], 0,
      `Dangling modifier: who reviewed the figures? The auditor, so the main clause must start with the auditor.`),
    eq(I21, "Obdurate", ["Flexible", "Stubborn", "Generous", "Indifferent", "Uncertain"], 1,
      `Obdurate = refusing to change one's opinion or behavior.`),
    eq(I21, "Ameliorate", ["Worsen", "Improve", "Conceal", "Postpone", "Measure"], 1,
      `Ameliorate = make better.`),
    eq(I23, "Evanescent", ["Fleeting", "Transient", "Enduring", "Momentary", "Fragile"], 2,
      `Evanescent = quickly vanishing. Opposite: enduring.`),
    eq(I23, "Intransigent", ["Unyielding", "Rigid", "Obstinate", "Accommodating", "Inflexible"], 3,
      `Intransigent = unwilling to compromise. Opposite: accommodating.`),
    eq(I23, "Parsimonious", ["Frugal", "Economical", "Miserly", "Lavish", "Thrifty"], 3,
      `Parsimonious = excessively unwilling to spend. Opposite: lavish.`),
    eq(I26, "No sooner had the announcement been made when (A) several employees (B) requested clarification (C) from the management (D). No error (E)", S, 0,
      `No sooner ... THAN (not when).`),
    eq(I26, "Each of the recommendations were (A) examined carefully (B) before the final report (C) was circulated (D). No error (E).", S, 0,
      `"Each" is singular: Each of the recommendations was examined.`),
    eq(I28, "Disinterested\n\nI. A disinterested mediator should not favour either side.\nII. She was disinterested in the lecture and kept checking her phone.\nIII. The disinterested judge disclosed a personal stake in the case.", ["I only", "II only", "I and II only", "I and III only", "All are correct"], 0,
      `Disinterested = impartial. Uninterested = not interested. Only I is correct.`),
    eq(I28, "Mitigate\n\nI. New safeguards may mitigate the risk of data loss.\nII. The apology did little to mitigate the anger of residents.\nIII. The committee mitigated the report before publishing it.", ["I only", "II only", "I and II only", "II and III only", "All are correct"], 2,
      `Mitigate = make less severe. You cannot "mitigate a report".`),
    eq("Arrange the following sentences in the most logical sequence.", "i. Consequently, the company revised its onboarding process.\nii. Exit interviews revealed that new employees felt unsupported.\niii. Within six months, employee retention improved noticeably.\niv. The HR team compared feedback across departments.", ["ii, iv, i, iii", "iv, ii, iii, i", "i, ii, iv, iii", "ii, i, iii, iv", "iii, iv, ii, i"], 0,
      `Problem (ii) -> investigation (iv) -> action (i, "Consequently") -> result (iii).`),
  ],
};

/* ===================== TEST 05 : ENGLISH 3 ===================== */
const P5 = `Questions 1 to 5: Read the passage and answer the questions based on what is stated or implied.

Failure occupies an uncomfortable position in modern organizations. Companies frequently celebrate innovation, yet innovation necessarily involves uncertainty, and uncertainty makes failure unavoidable. An organization that punishes every unsuccessful experiment may therefore create an environment in which employees avoid experimentation altogether.

This does not mean that every failure should be celebrated. A distinction must be made between intelligent experimentation and careless execution. A project may fail despite careful planning because an assumption about customers proves incorrect. Such a failure can generate valuable information. By contrast, a project may fail because employees ignored available evidence or neglected obvious risks. The latter offers little reason for celebration.

The challenge for managers is consequently to create an environment in which people can learn from reasonable failures without using "innovation" as an excuse for negligence. Organizations that accomplish this balance may be better positioned to experiment, learn, and adapt than organizations in which employees are encouraged to avoid all risks.`;
const english3 = {
  id: "iba-mba-english-3", title: "IBA MBA Subject Test 05 (English 3)", source: "Capstone Education", minutes: 30, negative: 0.25,
  questions: [
    eq(P5, "The passage indicates that an organization that punishes every unsuccessful experiment may inadvertently:", ["encourage employees to distinguish between intelligent and careless failure", "discourage employees from undertaking experiments involving uncertain outcomes", "increase the number of failures resulting from careless execution", "make employees more willing to challenge established organizational practices", "ensure that only highly profitable innovations are pursued"], 1,
      `The passage says such punishment may make employees avoid experimentation altogether.`),
    eq(P5, "According to the passage, which of the following failures would be most likely to generate useful information?", ["A project fails because employees disregard evidence that contradicts their assumptions.", "A project fails because employees neglect a risk that management had previously identified.", "A project fails because a carefully considered assumption about customer behavior proves incorrect.", "A project fails because employees do not follow an established procedure.", "A project fails because managers permit experimentation without establishing any objective."], 2,
      `Failure despite careful planning (a wrong customer assumption) yields valuable information.`),
    eq(P5, "The distinction between intelligent experimentation and careless execution is important to the author's argument because it:", ["establishes that some unsuccessful outcomes can be valuable while others need not be", "demonstrates that innovation is possible only when employees are permitted to ignore established procedures", "proves that managers should reward unsuccessful projects as generously as successful ones", "suggests that failure can be avoided when employees carefully examine available evidence", "establishes that most organizational failures are caused by employee negligence"], 0,
      `Not all failures should be treated equally: some are valuable, others are negligence.`),
    eq(P5, "Which of the following would the author MOST likely regard as an appropriate managerial policy?", ["Penalizing all unsuccessful projects equally in order to discourage unnecessary risk", "Rewarding every failed experiment so employees remain willing to innovate", "Permitting experimentation while evaluating whether the failure resulted from a reasonable and informed decision", "Preventing employees from undertaking projects whose outcomes cannot be predicted with certainty", "Allowing employees to disregard established evidence whenever they describe their actions as innovative"], 2,
      `Learn from reasonable failures while holding people accountable for negligence.`),
    eq(P5, "The final paragraph suggests that an organization is most likely to benefit from experimentation when it:", ["treats all failures as acceptable consequences of innovation", "minimizes uncertainty before permitting employees to experiment", "combines tolerance for reasonable failure with accountability for negligence", "encourages employees to avoid risks that could damage organizational performance", "separates experimentation completely from established organizational practices"], 2,
      `The balance between tolerance and accountability.`),
    eq("Questions 6 & 7: Choose the one which can be substituted for the underlined phrase.", "The director asked the team to __get the ball rolling__ on the project.", ["Stop the project", "Begin the activity", "Change the project leader", "Wait for instructions", "Finish the project immediately"], 1,
      `"Get the ball rolling" = start an activity.`),
    eq("Questions 6 & 7: Choose the one which can be substituted for the underlined phrase.", "After the announcement, the secret was __out in the open__.", ["Carefully hidden", "Widely misunderstood", "No longer secret", "Officially denied", "Forgotten by everyone"], 2,
      `"Out in the open" = publicly known.`),
    eq("Questions 8 & 9: Choose the most nearly opposite word.", "Ephemeral", ["Brief", "Temporary", "Passing", "Permanent", "Momentary"], 3, `Ephemeral = short-lived. Opposite: permanent.`),
    eq("Questions 8 & 9: Choose the most nearly opposite word.", "Candid", ["Frank", "Sincere", "Reticent", "Blunt", "Honest"], 2, `Candid = frank. Reticent = reserved, reluctant to speak freely.`),
    eq("Questions 10 & 11: Choose the most nearly similar word.", "Alleviate", ["Worsen", "Relieve", "Complicate", "Prohibit", "Conceal"], 1, `Alleviate = reduce the severity of something unpleasant.`),
    eq("Questions 10 & 11: Choose the most nearly similar word.", "Scrutinize", ["Examine", "Avoid", "Praise", "Predict", "Dismiss"], 0, `Scrutinize = examine carefully.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The proposal was rejected because its financial assumptions were ______ with the available data.", ["consistent", "compatible", "inconsistent", "identical", "familiar"], 2, `inconsistent with = not in agreement with.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The speaker's argument was persuasive because it was supported by ______ examples and presented in a ______ manner.", ["irrelevant — careless", "concrete — coherent", "vague — confusing", "limited — hostile", "emotional — disorganized"], 1, `Concrete = specific. Coherent = logical and clear.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The team worked collaboratively, and the success was ______ to the contribution of every member.", ["attributed", "prevented", "objected", "confined", "excluded"], 0, `attributed to = regarded as caused by.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The number of applicants ______ increased this year.", ["have", "are", "has", "were", "be"], 2, `"The number of" is singular: has. ("A number of ... have")`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "Had she followed the instructions, she ______ the mistake.", ["would avoid", "will avoid", "would have avoided", "avoids", "had avoided"], 2, `Third conditional: Had + subject + v3, ... would have + v3.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The professor gave the students useful ______ before their presentations.", ["advices", "advice", "an advice", "the advices", "advises"], 1, `advice is uncountable.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The new evidence may ______ the outcome of the investigation.", ["effect", "affect", "affects", "effective", "affecting"], 1, `After the modal "may": base verb affect (= influence).`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The company is committed ______ reducing its environmental impact.", ["for", "with", "to", "at", "by"], 2, `committed to + noun / gerund.`),
    eq("Questions 12 to 20: Fill in the blanks with appropriate words.", "The book, together with its notes, ______ on the desk.", ["are", "were", "have been", "is", "be"], 3, `The subject is "the book" (singular). "together with" does not change it.`),
    eq("Questions 21 to 23: Underlined parts of the sentences may contain error(s). Choose the part that contains the error. (A part's letter is shown right after it.)", "One of my colleagues (A) have applied (B) for the position (C) advertised last week (D). No error (E).", S, 1, `The subject is "One" (singular): has applied.`),
    eq("Questions 21 to 23: Underlined parts of the sentences may contain error(s). Choose the part that contains the error. (A part's letter is shown right after it.)", "The reason for his absence (A) is because he was ill (B) and unable to travel (C) to the office (D). No error (E).", S, 1, `"The reason ... is because" is faulty: use "is that".`),
    eq("Questions 21 to 23: Underlined parts of the sentences may contain error(s). Choose the part that contains the error. (A part's letter is shown right after it.)", "Nihal's predilection for (A) comedy movies are (B) not a reflection of what he truly enjoys, but (C) simply a representation of his tendency to waste (D) time carelessly. No error (E).", S, 1, `The subject "predilection" is singular: is.`),
    eq("Questions 24 to 27: Select the choice that best replaces the underlined part keeping the original meaning intact.", "She is __senior than me__ in the organization.", ["senior to me", "more senior than me", "senior from me", "more senior to me", "No improvement required"], 0, `senior / junior / superior / inferior take "to".`),
    eq("Questions 24 to 27: Select the choice that best replaces the underlined part keeping the original meaning intact.", "The meeting was postponed __due to the fact that__ the chairperson was absent.", ["because", "owing the fact", "due that", "for the reason of", "No improvement required"], 0, `Concise and correct: because.`),
    eq("Questions 24 to 27: Select the choice that best replaces the underlined part keeping the original meaning intact.", "The company __plans opening a new branch__ next year.", ["to opening a new branch", "open a new branch", "to open a new branch", "for open a new branch", "No improvement required"], 2, `plan + to-infinitive.`),
    eq("Questions 24 to 27: Select the choice that best replaces the underlined part keeping the original meaning intact.", "Scarcely had he entered the room __than__ the phone rang.", ["then", "when", "that", "while", "No improvement required"], 1, `Scarcely/Hardly ... when. No sooner ... than.`),
    eq("Questions 28 & 29: Identify the sentence(s) in which the given word is used correctly.", "Principal\n\ni. The school principal addressed the students.\nii. The principal reason for the delay was a technical problem.\niii. She paid back the principle amount with interest.", ["I only", "II only", "I and II only", "II and III only", "All are correct"], 2, `principal = head of a school / main / original sum of money. principle = rule or belief. III should be "principal amount".`),
    eq("Questions 28 & 29: Identify the sentence(s) in which the given word is used correctly.", "Discreet\n\ni. Please be discreet about the confidential discussion.\nii. He made a discreet effort to avoid drawing attention.\niii. The hotel has a discreet view of the sea.", ["I only", "II only", "I and II only", "II and III only", "All are correct"], 2, `discreet = careful and tactful. discrete = separate. A view cannot be discreet.`),
    eq("Find the correctly spelt word.", "Which spelling is correct?", ["Irresistable", "Irresistible", "Irresisteble", "Irresistiblee", "Irresistabale"], 1, `irresistible.`),
  ],
};

/* ===================== TEST 06 : ANALYTICAL 1 ===================== */
const A1 = `Questions 1 to 5:

A training institute will hold exactly seven workshops: Finance (F), HR (H), IT (I), Leadership (L), Marketing (M), Operations (O) and Strategy (S). One workshop will be held per day on seven consecutive days, from Sunday to Saturday. The schedule must satisfy the following conditions:

R1. The Leadership workshop is held either on Sunday or on Thursday.
R2. The Marketing workshop is held on the day immediately before or immediately after the Finance workshop.
R3. The IT workshop is held on a later day than the HR workshop but on an earlier day than the Strategy workshop.
R4. The Operations workshop is held exactly three days after the Finance workshop.`;
const A6 = `Questions 6 to 9:

An office network has seven computers: P, Q, R, S, T, U and V. A message can be sent directly from one computer to another only along the following one-way links:

P can send directly to Q and to R.
Q can send directly to S only.
R can send directly to S and to T.
S can send directly to U only.
T can send directly to U and to V.
U can send directly to V only.
V can send directly to Q only.

A message may pass through any number of computers before it reaches its destination.`;
const A10 = `Questions 10 to 12:

Five colleagues, Arif, Babu, Chaity, Dipa and Emon, live in a five-storey building, one on each floor (the 1st floor is the lowest and the 5th floor is the highest). Each of them works for a different organisation (a bank, an NGO, a pharmaceutical company, a telecom company or a university) and each keeps a different pet (a cat, a dog, a fish, a parrot or a rabbit).

1. Dipa lives on the top floor, and the bank employee lives on the floor immediately below her.
2. Arif keeps the parrot and lives on an odd-numbered floor.
3. The cat is kept by the bank employee.
4. Emon lives on a lower floor than Chaity, and Chaity does not work for the bank.
5. The NGO employee keeps the dog.
6. The telecom employee lives on the floor immediately above the person who keeps the dog.
7. The university employee lives on the floor immediately below the bank employee.
8. The pharmaceutical company employee does not keep the fish.`;
const A13 = `Questions 13 to 17: Each question below is followed by two statements, labelled (1) and (2). Decide whether the data given in the statements are sufficient to answer the question, and choose:

A. Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.
B. Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.
C. BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.
D. EACH statement ALONE is sufficient.
E. Statements (1) and (2) TOGETHER are NOT sufficient.`;
const DS = ["Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.", "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.", "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.", "EACH statement ALONE is sufficient.", "Statements (1) and (2) TOGETHER are NOT sufficient."];
const analytical1 = {
  id: "iba-mba-analytical-1", title: "IBA MBA Subject Test 06 (Analytical 1)", source: "Capstone Education", minutes: 20, negative: 0.25,
  questions: [
    aq(A1, "Which of the following could be the order of the workshops, from Sunday to Saturday?", ["Leadership, HR, Finance, Marketing, Operations, IT, Strategy", "HR, IT, Marketing, Finance, Leadership, Strategy, Operations", "Finance, Marketing, HR, Operations, Leadership, Strategy, IT", "Marketing, HR, Finance, IT, Leadership, Operations, Strategy", "HR, Leadership, Finance, Marketing, IT, Operations, Strategy"], 1,
      `প্রতিটি option এ rule check:\n(A) F = Tue হলে O = Fri হওয়ার কথা, কিন্তু O = Thu। R4 ভাঙে।\n(C) S = Fri, I = Sat, কিন্তু I কে S এর আগে হতে হবে। R3 ভাঙে।\n(D) M = Sun, F = Tue, পাশাপাশি না। R2 ভাঙে।\n(E) L = Mon, কিন্তু L = Sun অথবা Thu হতে হবে। R1 ভাঙে।\n(B) চারটি rule ই মানে।`),
    aq(A1, "Which of the following workshops CANNOT be held on Wednesday?", ["Finance", "HR", "IT", "Operations", "Strategy"], 4,
      `ধরি S = Wed। R3: H ও I কে Sun, Mon, Tue এর দুই দিনে বসতে হবে। R4: F = Sun হলে O = Wed (S এর দিন), তাই F = Mon বা Tue।\nতাহলে Sun, Mon, Tue = H, I, F আর Wed = S। R2: M কে F এর পাশে বসতে হবে, কিন্তু F এর দুই পাশ ভরা।\nতাই S কখনো Wednesday তে হতে পারে না।`),
    aq(A1, "If the Marketing workshop is held on Monday, which workshop must be held on Saturday?", ["HR", "IT", "Operations", "Strategy", "Leadership"], 3,
      `M = Mon হলে F = Sun বা Tue।\nF = Sun: O = Wed, L = Thu, বাকি Tue, Fri, Sat এ H < I < S, তাই S = Sat।\nF = Tue: O = Fri, L = Sun বা Thu, বাকি তিন দিনে H, I, S; দুই ক্ষেত্রেই S = Sat।`),
    aq(A1, "If the Finance workshop is held on Monday, how many days after the HR workshop is the Strategy workshop held?", ["One day", "Two days", "Three days", "Four days", "Five days"], 2,
      `F = Mon, O = Thu। L = Sun (Thu তে O)। M = Tue। বাকি Wed, Fri, Sat এ H, I, S।\nH = Wed, I = Fri, S = Sat। Wed থেকে Sat = 3 দিন।`),
    aq(A1, "If the Operations workshop is held on Saturday, which of the following must be true?", ["The Finance workshop is held on Wednesday.", "The HR workshop is held on Sunday.", "The Leadership workshop is held on Thursday.", "The IT workshop is held on Monday.", "The Marketing workshop is held on Tuesday."], 0,
      `O = Sat হলে F = Sat - 3 = Wed, তাই (A) অবশ্যই সত্য।\nঅন্যগুলো সবসময় নয়: যেমন L, H, I, F, M, S, O এ (B)-(E) মিথ্যা।`),
    aq(A6, "Which of the following is a possible route for a message sent from P to U?", ["P → Q → T → U", "P → S → U", "P → R → V → U", "P → Q → S → V → U", "P → R → S → U"], 4,
      `(A) Q → T নেই। (B) P → S নেই। (C) R → V নেই। (D) S → V নেই।\n(E) P → R, R → S, S → U তিনটি link ই আছে।`),
    aq(A6, "What is the minimum number of computers, other than R and Q, that a message sent from R to Q must pass through?", ["1", "2", "3", "4", "5"], 1,
      `Q তে সরাসরি পাঠাতে পারে শুধু P ও V। R থেকে P তে যাওয়ার পথ নেই, তাই V হয়ে।\nR সরাসরি V তে পারে না। সবচেয়ে ছোট route: R → T → V → Q। মাঝে T, V = 2টি।`),
    aq(A6, "If the link from T to V stops working, what is the minimum number of computers, other than R and Q, that a message sent from R to Q must then pass through?", ["1", "2", "3", "4", "5"], 2,
      `V তে আসার একমাত্র link এখন U → V। সবচেয়ে ছোট route: R → S → U → V → Q। মাঝে S, U, V = 3টি।`),
    aq(A6, "If a message passes through the same computer twice, that computer could be:", ["P", "R", "T", "U", "None of these"], 3,
      `একমাত্র loop: Q → S → U → V → Q। P, R, T কোনো loop এ নেই। তাই Q, S, U বা V; option এ U আছে।`),
    aq(A10, "Who lives on the 3rd floor?", ["Arif", "Babu", "Chaity", "Dipa", "Emon"], 0,
      `সব শর্ত মিলিয়ে: 5th = Dipa (pharma, rabbit), 4th = bank (cat), 3rd = Arif (university, parrot), 2nd = Chaity (telecom, fish), 1st = NGO (dog)।\n3rd floor এ Arif।`),
    aq(A10, "Which pet does the telecom company employee keep?", ["Cat", "Dog", "Fish", "Parrot", "Rabbit"], 2, `Telecom employee Chaity (2nd floor), সে fish রাখে।`),
    aq(A10, "Who keeps the rabbit?", ["Arif", "Babu", "Chaity", "Dipa", "Emon"], 3, `5th floor এর pharma employee Dipa rabbit রাখে।`),
    aq(A13, "If n is a positive integer, is n divisible by 6?\n(1) n² is divisible by 4.\n(2) n² is divisible by 9.", DS, 2,
      `(1) n জোড়, কিন্তু n = 2 হলে 6 দিয়ে বিভাজ্য নয়, n = 6 হলে বিভাজ্য। Insufficient।\n(2) n, 3 দিয়ে বিভাজ্য, n = 3 হলে না, n = 6 হলে হ্যাঁ। Insufficient।\nদুটো একসাথে: n জোড় এবং 3 দিয়ে বিভাজ্য, তাই 6 দিয়ে বিভাজ্য। Sufficient।`),
    aq(A13, "What is the value of x?\n(1) x² = 9\n(2) x³ = -27", DS, 1,
      `(1) x = 3 বা -3, Insufficient। (2) x = -3, একটিই মান। Sufficient।`),
    aq(A13, "A shop sold exactly 100 items yesterday, and every item was either a shirt or a pair of trousers. How many shirts did the shop sell yesterday?\n(1) The shop sold 20 more shirts than pairs of trousers.\n(2) Each shirt was sold for Tk 500 and each pair of trousers for Tk 800.", DS, 0,
      `s + t = 100। (1) s - t = 20 ⟹ s = 60। Sufficient।\n(2) মোট বিক্রির টাকা জানা নেই। Insufficient।`),
    aq(A13, "Each of the 30 students in a class studies exactly one of two languages, French or Spanish. How many students study French?\n(1) 12 students study Spanish.\n(2) The number of students who study French is 50% more than the number who study Spanish.", DS, 3,
      `(1) s = 12, f = 18। (2) f = 1.5s, 2.5s = 30, s = 12, f = 18। দুটোই আলাদাভাবে Sufficient।`),
    aq(A13, "What is the average (arithmetic mean) of x, y and z?\n(1) x + y = 10\n(2) y + z = 14", DS, 4,
      `x + y + z জানতে হবে। দুটো যোগ করলে x + 2y + z = 24, তাই x + y + z = 24 - y, যা y এর উপর নির্ভর করে।\ny = 0 হলে average 8, y = 3 হলে average 7। নির্দিষ্ট উত্তর নেই।`),
    aq("Critical reasoning.", "Last year, the city corporation of Rajshahi built separate bicycle lanes on its main roads. This year, the number of road accidents involving cyclists in the city fell by 30 percent. The mayor concluded that the new bicycle lanes have made cycling in the city safer.\n\nWhich of the following, if true, most seriously weakens the mayor's conclusion?", ["The number of people cycling in the city fell by about half this year because the price of bicycles rose sharply.", "Most of the cycling accidents last year took place on the roads that now have bicycle lanes.", "The bicycle lanes were built with funds from a foreign development partner.", "Many cyclists say that they feel more comfortable riding on roads with bicycle lanes.", "Several other cities in Bangladesh plan to build bicycle lanes next year."], 0,
      `(A) cyclist এর সংখ্যাই প্রায় অর্ধেক কমেছে, তাই accident কমার কারণ কম মানুষ cycle চালানো। প্রতি cyclist এ accident এর হার বরং বেড়েছে। Conclusion দুর্বল।\n(B) বরং সমর্থন করে। (C), (E) অপ্রাসঙ্গিক। (D) সামান্য সমর্থন।`),
    aq("Critical reasoning.", "Sales of Brand K instant noodles rose by 25 percent in the six months after the company started selling the noodles in smaller 50-gram packs priced at Tk 15. The company's marketing manager concluded that introducing the smaller, cheaper packs caused the rise in sales.\n\nThe manager's conclusion depends on which of the following assumptions?", ["The 50-gram packs earn a higher profit per gram than the regular packs.", "Most customers who buy the 50-gram packs are university students.", "The company will introduce even smaller packs in the future.", "No other factor, such as a shortage of a competing brand, was mainly responsible for the rise in sales during those six months.", "Total sales of instant noodles in Bangladesh rose by more than 25 percent during the same six months."], 3,
      `Negation test: অন্য কোনো কারণ (যেমন competitor এর shortage) মূলত দায়ী হলে conclusion ভেঙে পড়ে। তাই (D) assumption।\n(A) profit, (B), (C) অপ্রাসঙ্গিক। (E) সত্য হলে conclusion দুর্বল হয়।`),
    aq("Critical reasoning.", "Over the past ten years, the number of private universities in Bangladesh has more than doubled. Yet during the same period, the total number of students enrolled in private universities has risen by only about 20 percent.\n\nWhich of the following, if true, best explains the situation described above?", ["Private universities now offer more evening and weekend programmes than they did ten years ago.", "The number of students passing the HSC examination increased every year during this period.", "Some private universities have opened campuses outside Dhaka.", "Every private university must get approval from the University Grants Commission before admitting students.", "Most of the new private universities are small and admit only a few hundred students each, while several older and larger ones have reduced their intake."], 4,
      `Paradox: university দ্বিগুণ কিন্তু student মাত্র 20% বেশি। (E) নতুনগুলো ছোট, পুরনো বড়গুলো seat কমিয়েছে, তাই দুটো তথ্য মিলে যায়।\n(A), (B) student আরও বাড়ার কথা বলে। (C), (D) অপ্রাসঙ্গিক।`),
  ],
};

/* ===================== TEST 07 : MATH 3 ===================== */
const math3 = {
  id: "iba-mba-math-3", title: "IBA MBA Subject Test 07 (Math 3)", source: "Capstone Education", minutes: 45, negative: 0.25,
  questions: [
    mq("Three ropes are 84 m, 126 m and 210 m long. They are to be cut into pieces of equal length, each piece as long as possible, with no rope left over. How many pieces will there be in total?", ["10", "12", "14", "42"], 0,
      `HCF(84, 126, 210) = 42। Pieces = 2 + 3 + 5 = 10।`),
    mq("In an election between two candidates, 20% of the votes cast were declared invalid. The winner received 55% of the valid votes and won by 1,600 votes. How many votes were cast in total?", ["14,400", "16,000", "18,000", "20,000"], 3,
      `Valid = 0.8V। Margin = (55% - 45%) × 0.8V = 0.08V = 1600, V = 20000।`),
    mq("If 9^x = 27^(x-1), what is the value of x?", ["1", "3/2", "2", "3"], 3,
      `3^(2x) = 3^(3x - 3) ⟹ 2x = 3x - 3 ⟹ x = 3।`),
    mq("Two trains, 120 m and 180 m long, are running on parallel tracks in opposite directions at 54 km/h and 36 km/h respectively. How long will they take to cross each other completely?", ["10 seconds", "12 seconds", "15 seconds", "30 seconds"], 1,
      `Relative speed = 90 km/h = 25 m/s। Time = 300/25 = 12 seconds।`),
    mq("In what ratio must rice costing Tk 60 per kg be mixed with rice costing Tk 75 per kg so that the mixture costs Tk 66 per kg?", ["3 : 2", "2 : 3", "4 : 3", "5 : 4"], 0,
      `Alligation: (75 - 66) : (66 - 60) = 9 : 6 = 3 : 2।`),
    mq("A can finish a job in 10 days and B can finish it in 15 days. They work together and are paid Tk 6,000 for the whole job. If the money is shared in proportion to the work each person does, how much does B get?", ["Tk 2,000", "Tk 2,400", "Tk 3,000", "Tk 3,600"], 1,
      `A : B = 1/10 : 1/15 = 3 : 2। B = 6000 × 2/5 = 2400।`),
    mq("The average of seven consecutive integers is 20. What is the product of the smallest and the largest of these integers?", ["391", "399", "400", "437"], 0,
      `মাঝের সংখ্যা 20, তাই 17 থেকে 23। 17 × 23 = 391।`),
    mq("In triangle PQR, PQ = PR and ∠P = 40°. The side QR is extended beyond R to a point S. What is the measure of ∠PRS?", ["70°", "100°", "110°", "140°"], 2,
      `∠Q = ∠R = (180 - 40)/2 = 70°। Exterior ∠PRS = 180 - 70 = 110°।`),
    mq("A trader marks an item at Tk 5,000 and allows two successive discounts of 20% and 10%. He still makes a profit of 20%. What is the cost price of the item?", ["Tk 2,800", "Tk 3,000", "Tk 3,200", "Tk 3,600"], 1,
      `SP = 5000 × 0.8 × 0.9 = 3600। 1.2 × CP = 3600, CP = 3000।`),
    mq("At a meeting, every person shook hands exactly once with every other person. If there were 66 handshakes in total, how many people attended the meeting?", ["12", "13", "22", "33"], 0,
      `n(n - 1)/2 = 66 ⟹ n(n - 1) = 132 = 12 × 11, n = 12।`),
    mq("The parallel sides of a trapezium are 12 cm and 18 cm long, and its area is 150 cm². What is the distance between the parallel sides?", ["5 cm", "6 cm", "8 cm", "10 cm"], 3,
      `1/2 × (12 + 18) × h = 150 ⟹ h = 10 cm।`),
    mq("The curved surface area of a right circular cylinder is 880 cm² and its height is 20 cm. What is its volume? (Take π = 22/7)", ["2,240 cm³", "3,080 cm³", "3,520 cm³", "6,160 cm³"], 1,
      `2πrh = 880 ⟹ r = 7। V = 22/7 × 49 × 20 = 3080 cm³।`),
    mq("How many integers between 100 and 400 are divisible by 6 but not by 9?", ["30", "33", "34", "50"], 1,
      `6 এর গুণিতক: 102 থেকে 396 = 50টি। 18 এর গুণিতক: 108 থেকে 396 = 17টি।\n50 - 17 = 33।`),
    mq("The product of two consecutive positive odd integers is 323. What is their sum?", ["32", "34", "36", "38"], 2,
      `n(n + 2) = 323 ⟹ (n - 17)(n + 19) = 0, n = 17। সংখ্যা 17, 19; যোগফল 36।`),
    mq("If a < b < 0, which of the following must be true?\nI. a² > b²\nII. 1/a > 1/b\nIII. a + b < 2b", ["I only", "I and II only", "I and III only", "II and III only", "I, II and III"], 4,
      `a = -3, b = -2 নিয়ে দেখি।\nI: |a| > |b|, তাই a² > b²। সত্য।\nII: ab > 0, 1/a > 1/b ⟺ b > a। সত্য।\nIII: a + b < 2b ⟺ a < b। সত্য।`, false),
    mq("A company has 120 employees, of whom 70 are men. 64 employees are married, and 30 of the married employees are women. How many men in the company are unmarried?", ["30", "34", "36", "40"], 2,
      `Married men = 64 - 30 = 34। Unmarried men = 70 - 34 = 36।`),
    mq("The difference between the compound interest (compounded annually) and the simple interest on a certain sum of money for 2 years at 10% per annum is Tk 150. What is the sum?", ["Tk 1,500", "Tk 7,500", "Tk 12,000", "Tk 15,000"], 3,
      `CI - SI = P(r/100)² ⟹ 0.01P = 150 ⟹ P = 15000।`),
    mq("The ratio of the present ages of A and B is 4 : 5. After 6 years, the ratio of their ages will be 5 : 6. What is B's present age?", ["24 years", "25 years", "36 years", "40 years"], 4,
      `(4x + 6)/(5x + 6) = 5/6 ⟹ 24x + 36 = 25x + 30 ⟹ x = 6। B = 30, যা A-D এ নেই।`),
    mq("The probability that A hits a target is 1/3 and the probability that B hits it is 1/4. If both of them shoot at the target once, independently, what is the probability that the target is hit?", ["1/12", "5/12", "1/2", "7/12"], 2,
      `P(both miss) = 2/3 × 3/4 = 1/2। P(hit) = 1/2।\nসাধারণ ভুল: 1/3 + 1/4 = 7/12 (দুজনেই hit করার ঘটনা দুইবার গোনা হয়)।`),
    mq("The speed of a boat in still water is 15 km/h and the speed of the current is 3 km/h. How long will the boat take to go 36 km downstream and come back to the starting point?", ["4 hours", "4.8 hours", "5 hours", "6 hours"], 2,
      `Downstream 18, upstream 12। Time = 36/18 + 36/12 = 2 + 3 = 5 hours।`),
    mq("Two pipes can fill a tank in 20 minutes and 30 minutes respectively. Both pipes are opened together, but the first pipe is closed after 6 minutes. How long does it take to fill the tank in total?", ["15 minutes", "18 minutes", "20 minutes", "21 minutes"], 3,
      `6 মিনিটে: 6 × (1/20 + 1/30) = 1/2। বাকি 1/2 দ্বিতীয় pipe একা: 1/2 × 30 = 15 মিনিট। মোট 21 মিনিট।`),
    mq("From a point on the ground 30 m away from the foot of a tower, the angle of elevation of the top of the tower is 30°. What is the height of the tower?", ["10 m", "10√3 m", "15 m", "30√3 m"], 1,
      `tan 30° = h/30 ⟹ h = 30/√3 = 10√3 m।`),
    mq("In the figure (not shown), ABCD is a square of side 14 cm. Four quarter circles, each of radius 7 cm, are drawn inside the square with centres at A, B, C and D. What is the area of the shaded region, i.e. the part of the square not covered by the quarter circles? (Take π = 22/7)", ["42 cm²", "49 cm²", "56 cm²", "154 cm²"], 0,
      `চারটি quarter circle মিলে একটি পূর্ণ বৃত্ত: 22/7 × 49 = 154। Square = 196। Shaded = 196 - 154 = 42 cm²।`),
    mq("A solid metal sphere of radius 6 cm is melted and recast into small solid spheres, each of radius 2 cm. How many small spheres can be made? (Assume that no metal is lost.)", ["3", "9", "27", "36"], 2,
      `n = 6³/2³ = 216/8 = 27।`),
    mq("The sum of two numbers is 20 and their product is 96. What is the sum of their reciprocals?", ["5/24", "1/4", "5/12", "24/5"], 0,
      `1/x + 1/y = (x + y)/xy = 20/96 = 5/24। (সংখ্যা 8 ও 12)`),
  ],
};

export const moreExams = [math2, english2, english3, analytical1, math3];
