// Exams 08-10 (Capstone). Same format as lib/exams.js.
const N = "None of these";
const mq = (text, o, a, why, none = true) => ({ cat: "Mathematics", text, options: none ? [...o, N] : o, answer: a, why });
const eq = (ctx, text, o, a, why) => ({ cat: "English", ctx, text, options: o, answer: a, why });
const aq = (ctx, text, o, a, why) => ({ cat: "Analytical", ctx, text, options: o, answer: a, why });
const S = "Part A,Part B,Part C,Part D,No error".split(",");

/* ===================== TEST 08 : ENGLISH 4 ===================== */
const P8 = `Questions 1 to 5: Read the passage and answer the questions based on what is stated or implied.

Organizations increasingly rely on data to guide their decisions. Sales figures, customer surveys, and performance indicators can reveal patterns that might otherwise remain unnoticed. Yet the availability of more data does not automatically lead to better decisions. Data must be interpreted within an appropriate context, and the quality of a conclusion depends partly on the assumptions used to analyze the evidence.

A retailer, for example, may observe that sales increase whenever it offers a discount. It might therefore conclude that discounts are the most effective way to increase revenue. However, if the retailer ignores the reduced profit margin or the possibility that customers would have purchased the products anyway, its conclusion may be misleading. A pattern in the data does not necessarily establish a causal relationship.

Effective decision-making consequently requires more than collecting information. Decision-makers must question their assumptions, consider alternative explanations, and distinguish between evidence that supports a conclusion and evidence that merely appears to support it. Data becomes valuable not simply when it is abundant, but when it is examined critically.`;
const E6 = "Questions 6 & 7: Choose the option that can be substituted for the underlined phrase.";
const E8 = "Questions 8 & 9: Choose the pair of words that best expresses a relationship similar to the one given.";
const E10 = "Questions 10 & 11: Choose the word that does NOT belong with the others.";
const E12 = "Questions 12 to 20: Choose the most appropriate word(s) to complete each sentence.";
const E21 = "Questions 21 to 23: Underlined parts may contain errors in grammar, diction, usage, or idiom. Choose the part that contains the error, or E if there is no error. (A part's letter is shown right after it.)";
const E24 = "Questions 24 to 27: Select the choice that best replaces the underlined part while keeping the original meaning intact.";
const E28 = "Questions 28 & 29: Identify the sentence(s) in which the given word is used correctly.";
const english4 = {
  id: "iba-mba-english-4", title: "IBA MBA Subject Test 08 (English 4)", source: "Capstone Education", minutes: 30, negative: 0.25,
  questions: [
    eq(P8, "The central argument of the passage is that:", ["organizations should prioritize customer surveys over sales figures.", "data-driven decisions are reliable only when based on large datasets.", "the usefulness of data depends on how critically and contextually it is interpreted.", "business decisions should be made primarily through experience rather than evidence.", "statistical patterns generally provide conclusive proof of causal relationships."], 2,
      `The passage argues that data become useful when interpreted critically and in context.`),
    eq(P8, "The retailer example primarily illustrates that:", ["discounts are rarely effective in increasing sales.", "an observed association may not establish a causal relationship.", "customers usually purchase products regardless of their prices.", "revenue is a more reliable measure than profit margin.", "retailers should avoid using historical sales data."], 1,
      `The retailer assumes discounts cause higher revenue without considering other factors such as profit margins.`),
    eq(P8, "According to the passage, a conclusion may be misleading when decision-makers:", ["collect information from several independent sources.", "examine whether a pattern occurs repeatedly.", "compare alternative explanations for an observed result.", "overlook relevant factors that affect the interpretation of evidence.", "question assumptions underlying their analysis."], 3,
      `Ignoring relevant factors can distort the interpretation of evidence.`),
    eq(P8, "The expression \"merely appears to support it\" most nearly suggests evidence that:", ["seems to strengthen a conclusion without necessarily establishing its validity.", "directly contradicts the conclusion being investigated.", "has been collected through an unreliable method.", "is irrelevant to the decision under consideration.", "conclusively demonstrates a causal relationship."], 0,
      `Evidence may look supportive without proving the claim.`),
    eq(P8, "Which conclusion would the author most likely endorse?", ["More data inevitably produces more accurate decisions.", "Decision-makers should disregard evidence that conflicts with established assumptions.", "A repeated pattern is sufficient to establish causation.", "Data analysis is useful only in organizations with substantial resources.", "Critical examination of evidence can reduce the risk of faulty decisions."], 4,
      `The author stresses critical evaluation as a way to reduce errors.`),
    eq(E6, "The negotiations reached an __impasse__ after neither side agreed to compromise.", ["A mutually beneficial agreement", "A temporary increase in activity", "A situation in which no further progress is possible", "A formal declaration of victory", "An unexpected financial advantage"], 2,
      `Impasse = deadlock.`),
    eq(E6, "The new evidence __threw cold water on__ the investigator's initial theory.", ["Strengthened the theory considerably", "Reduced enthusiasm for or cast doubt on the theory", "Made the theory easier to understand", "Confirmed the investigator's suspicions", "Encouraged further speculation without evidence"], 1,
      `To throw cold water on something = to discourage it or reduce enthusiasm for it.`),
    eq(E8, "Cartographer : Map", ["Archaeologist : Fossil", "Editor : Manuscript", "Architect : Building", "Curator : Museum", "Physician : Patient"], 2,
      `A cartographer creates a map, as an architect designs a building (professional : product).`),
    eq(E8, "Oxygen : Combustion", ["Water : Hydration", "Insulation : Temperature", "Catalyst : Reaction", "Chlorophyll : Photosynthesis", "Fertilizer : Agriculture"], 3,
      `Oxygen supports combustion, chlorophyll enables photosynthesis. The key says D is the closest match, though the relationships are not identical.`),
    eq(E10, "Which word does NOT belong with the others?", ["Mitigate", "Alleviate", "Ameliorate", "Exacerbate", "Assuage"], 3,
      `Mitigate, alleviate, ameliorate, assuage = ease or reduce. Exacerbate = make worse.`),
    eq(E10, "Which word does NOT belong with the others?", ["Taciturn", "Reticent", "Reserved", "Loquacious", "Uncommunicative"], 3,
      `The others mean speaking little. Loquacious = very talkative.`),
    eq(E12, "The consultant's recommendations were considered ______ because they were based on assumptions that had not been adequately tested.", ["tenable", "speculative", "conclusive", "impartial", "corroborative"], 1,
      `Speculative = based on uncertain or unverified assumptions.`),
    eq(E12, "The chairperson insisted that every proposal ______ carefully before a final decision was made.", ["is examined", "was examined", "be examined", "has been examined", "will be examined"], 2,
      `After insist / demand / recommend + that, use the subjunctive: be examined.`),
    eq(E12, "Neither the quality of the evidence nor the arguments presented in last year's research ______ sufficient to justify the conclusion.", ["were", "have been", "are", "was", "being"], 0,
      `With neither ... nor, the verb agrees with the nearer subject (arguments, plural): were.`),
    eq(E12, "The minister's statement was deliberately ______, allowing different groups to interpret it in ways that suited their interests.", ["unequivocal", "ambiguous", "explicit", "coherent", "transparent"], 1,
      `Ambiguous = open to more than one interpretation.`),
    eq(E12, "Had the warning been taken seriously, the company ______ the financial loss.", ["could prevent", "will have prevented", "would prevent", "would have prevented", "had prevented"], 3,
      `Third conditional: Had + subject + v3, would have + v3.`),
    eq(E12, "The scientist remained ______ about the preliminary results, refusing to draw conclusions before further testing.", ["skeptical", "credulous", "dogmatic", "complacent", "indifferent"], 0,
      `Skeptical = doubtful, unwilling to accept a claim without enough evidence.`),
    eq(E12, "The new policy is intended to ______ the disparity between rural and urban access to essential services.", ["exacerbate", "perpetuate", "alleviate", "intensify", "aggravate"], 2,
      `Alleviate = reduce the severity of a problem.`),
    eq(E12, "The board's decision was consistent ______ the principles outlined in its ethical guidelines.", ["to", "with", "for", "by", "on"], 1,
      `consistent with.`),
    eq(E12, "The number of applications received this year, along with the proportion of eligible candidates, ______ substantially.", ["have increased", "are increasing", "were increased", "have been increasing", "has increased"], 4,
      `The subject is "the number" (singular); "along with ..." does not change it.`),
    eq(E21, "Neither of the proposed solutions appear (A) practical enough to address (B) the underlying problem identified by the panel (C) during its review of the evidence (D). No Error (E)", S, 0,
      `"Neither" is singular: appears.`),
    eq(E21, "The manager asked the applicants why had they left (A) their previous positions before completing (B) the required period of service (C) at their respective organizations (D). No Error (E)", S, 0,
      `Indirect question: normal word order, "why they had left".`),
    eq(E21, "The revised guidelines apply to (A) all departments, regardless of (B) their size, location, or (C) the nature of their operations (D). No Error (E)", S, 4,
      `The sentence is correct: "apply to", "regardless of" and a parallel list.`),
    eq(E24, "The committee was unable to reach a decision because the available evidence was __too insufficient to support either interpretation__.", ["insufficient too much to support either interpretation", "too insufficient for supporting either interpretation", "so insufficient that it could support either interpretation", "insufficient enough to support either interpretation", "insufficient to support either interpretation"], 4,
      `"Too insufficient" is redundant: insufficient already means not enough.`),
    eq(E24, "No sooner had the research findings been published __when several experts questioned the methodology__.", ["than several experts questioned the methodology", "then several experts questioned the methodology", "when several experts had questioned the methodology", "that several experts questioned the methodology", "No improvement required"], 0,
      `No sooner ... than.`),
    eq(E24, "The director recommended that the proposal __is revised before submission__.", ["was revised before submission", "be revised before submission", "will be revised before submission", "has been revised before submission", "No improvement required"], 1,
      `recommend that + subjunctive (base form): be revised.`),
    eq(E24, "__Despite of the substantial investment__, the project failed to achieve its intended objectives.", ["Although the substantial investment", "In spite the substantial investment", "Despite the substantial investment", "Even though the substantial investment", "No improvement required"], 2,
      `Despite is followed directly by a noun phrase. (in spite OF)`),
    eq(E28, "Enervate\n\nI. The prolonged heat began to enervate the workers, leaving them exhausted.\nII. The new evidence helped enervate the theory by making it more convincing.\nIII. The medication was prescribed to enervate the patient after surgery.", ["I only", "II only", "I and II only", "II and III only", "All are correct"], 0,
      `Enervate = weaken, drain of energy. Only I fits.`),
    eq(E28, "Discriminate\n\nI. Employers must not discriminate against applicants on the basis of irrelevant personal characteristics.\nII. A skilled analyst can discriminate between reliable evidence and unsupported claims.\nIII. The committee decided to discriminate the report before publishing it.", ["I only", "II only", "I and II only", "II and III only", "All are correct"], 2,
      `discriminate against / discriminate between are correct. You cannot "discriminate a report".`),
    eq("Arrange the following segments in the most logical sequence.", "i. Consequently, the organization introduced a structured mentoring program.\nii. Exit interviews revealed that many junior employees felt uncertain about their career development.\niii. After a year, the organization recorded an improvement in employee retention.\niv. The human resources department analyzed the feedback and identified a lack of professional guidance.", ["ii, iv, i, iii", "iv, ii, iii, i", "i, iii, ii, iv", "ii, i, iv, iii", "iii, ii, iv, i"], 0,
      `Problem (ii) -> analysis (iv) -> action (i) -> result (iii).`),
  ],
};

/* ===================== TEST 09 : MATH 4 ===================== */
const math4 = {
  id: "iba-mba-math-4", title: "IBA MBA Subject Test 09 (Math 4)", source: "Capstone Education", minutes: 45, negative: 0.25,
  questions: [
    mq("Three bells ring at intervals of 12, 15 and 20 minutes. If they ring together at 9:00 a.m., at what time will they next ring together?", ["10:00 a.m.", "10:30 a.m.", "11:00 a.m.", "12:00 noon"], 0,
      `LCM(12, 15, 20) = 60 মিনিট। 9:00 এর 60 মিনিট পর = 10:00 a.m.।`),
    mq("A man spends 1/3 of his monthly salary on rent and 1/4 of the remainder on food. He saves the rest, which is Tk 12,000. What is his monthly salary?", ["Tk 18,000", "Tk 20,000", "Tk 24,000", "Tk 30,000"], 2,
      `Rent এর পর বাকি 2/3 S। Food = 1/4 × 2/3 S = 1/6 S। Savings = S - 1/3 S - 1/6 S = 1/2 S = 12000, S = 24000।`),
    mq("If a student walks to school at 4 km/h, he reaches 10 minutes late. If he walks at 5 km/h, he reaches 5 minutes early. What is the distance from his home to the school?", ["3 km", "4 km", "6 km", "7.5 km"], 4,
      `সময়ের পার্থক্য = 15 মিনিট = 1/4 ঘণ্টা। d/4 - d/5 = 1/4 ⟹ d = 5 km, যা A-D এ নেই।`),
    mq("If 30% of A is equal to 45% of B, then A is what percent of B?", ["66⅔%", "120%", "135%", "150%"], 3,
      `0.30A = 0.45B ⟹ A = 1.5B, অর্থাৎ 150%।`),
    mq("In triangle ABC (figure not shown), D is a point on AB and E is a point on AC such that DE is parallel to BC. If AD = 4 cm, DB = 6 cm and BC = 15 cm, what is the length of DE?", ["6 cm", "7.5 cm", "9 cm", "10 cm"], 0,
      `Triangle ADE ~ triangle ABC। DE/BC = AD/AB = 4/10 = 2/5, DE = 2/5 × 15 = 6 cm।\nসাধারণ ভুল: AD/DB = 4/6 ব্যবহার করলে 10 আসে।`),
    mq("A started a business with Tk 30,000. Some months later, B joined him with Tk 45,000. Profit is shared in proportion to capital and time, and at the end of the year A and B received equal shares of the profit. After how many months did B join?", ["3", "4", "6", "8"], 1,
      `B ছিল t মাস। 30000 × 12 = 45000 × t ⟹ t = 8। B যোগ দেয় 12 - 8 = 4 মাস পর।`),
    mq("A is twice as efficient as B. Working together, they can finish a job in 12 days. In how many days can A alone finish the job?", ["18", "24", "30", "36"], 0,
      `B = x, A = 2x। 3x = 1/12, x = 1/36। A = 2/36 = 1/18, তাই 18 days।`),
    mq("The average age of the 10 members of a team is 25 years. When the coach is included, the average age increases by 2 years. What is the age of the coach?", ["27 years", "37 years", "45 years", "47 years"], 3,
      `10 জনের মোট = 250। Coach সহ 11 × 27 = 297। Coach = 297 - 250 = 47।`),
    mq("How many three-digit even numbers can be formed using the digits 1, 2, 3, 4 and 5, if no digit is repeated?", ["12", "24", "30", "48"], 1,
      `একক স্থানে 2 বা 4: 2 উপায়। শতকে 4, দশকে 3। 2 × 4 × 3 = 24।`),
    mq("In parallelogram ABCD, ∠A = (2x + 20)° and ∠B = (4x - 20)°. What is the measure of ∠C?", ["30°", "50°", "60°", "80°"], 3,
      `পাশাপাশি কোণের যোগফল 180: 6x = 180, x = 30। ∠A = 80°। ∠C = ∠A = 80°।`),
    mq("A trader buys pens at 12 for Tk 100 and sells them at 10 for Tk 100. What is his profit percentage?", ["16⅔%", "18%", "20%", "25%"], 2,
      `60টি pen নিই: CP = 100/12 × 60 = 500, SP = 100/10 × 60 = 600। Profit = 20%।`),
    mq("A rectangular box measures 12 cm × 4 cm × 3 cm. What is the length of the longest rod that can be placed inside the box?", ["13 cm", "15 cm", "17 cm", "19 cm"], 0,
      `d = √(144 + 16 + 9) = √169 = 13 cm।`),
    mq("What is the greatest number that divides 1,657 and 2,037, leaving remainders 6 and 5 respectively?", ["107", "117", "127", "137"], 2,
      `1657 - 6 = 1651, 2037 - 5 = 2032। HCF(1651, 2032) = 127 (1651 = 127 × 13, 2032 = 127 × 16)।`),
    mq("If 5^(x+y) = 125 and 5^(x-y) = 1/25, what is the value of x?", ["-5/2", "-1/2", "1/4", "1/2"], 3,
      `x + y = 3, x - y = -2। যোগ করে 2x = 1, x = 1/2।`),
    mq("Operator X charges Tk 300 per month plus Tk 2 per minute of calls. Operator Y charges Tk 500 per month plus Tk 1.50 per minute of calls. For more than how many minutes of calls in a month is operator Y cheaper than operator X?", ["200", "300", "400", "500"], 2,
      `500 + 1.5m < 300 + 2m ⟹ 200 < 0.5m ⟹ m > 400।`),
    mq("In a group of 50 students, 35 like cricket and 30 like football. What is the least possible number of students who like both games?", ["5", "15", "20", "30"], 1,
      `Both = 35 + 30 - (at least one)। At least one সর্বোচ্চ 50, তাই least both = 15।`),
    mq("A sum of Tk 20,000 is divided into two parts. One part is lent at 8% simple interest per annum and the other at 10% per annum. If the total interest at the end of one year is Tk 1,760, how much was lent at 10%?", ["Tk 6,000", "Tk 8,000", "Tk 10,000", "Tk 12,000"], 1,
      `0.10x + 0.08(20000 - x) = 1760 ⟹ 0.02x = 160 ⟹ x = 8000।`),
    mq("The monthly incomes of A and B are in the ratio 5 : 4, and their monthly expenses are in the ratio 3 : 2. If each of them saves Tk 2,000 per month, what is A's monthly income?", ["Tk 4,000", "Tk 5,000", "Tk 6,000", "Tk 10,000"], 1,
      `5x - 3y = 2000, 4x - 2y = 2000। দ্বিতীয়টিকে 1.5 দিয়ে গুণ করে 6x - 3y = 3000। বিয়োগ করে x = 1000, A = 5000।`),
    mq("Two cards are drawn at random, without replacement, from a well-shuffled standard deck of 52 playing cards. What is the probability that both cards are kings?", ["1/221", "1/169", "1/26", "1/13"], 0,
      `4/52 × 3/51 = 12/2652 = 1/221।`),
    mq("A and B start running at the same time from the same point on a circular track of length 600 m, in opposite directions. A runs at 4 m/s and B runs at 6 m/s. After how many seconds will they meet for the first time at the starting point?", ["60", "100", "150", "300"], 3,
      `A এক চক্কর = 150 s, B = 100 s। LCM(150, 100) = 300 s।\nসাধারণ ভুল: 600/(4 + 6) = 60 s হলো track এর যেকোনো জায়গায় প্রথম দেখা।`),
    mq("A tank has two inlet pipes that can fill it in 10 hours and 15 hours respectively, and one outlet pipe. When all three pipes are open, the empty tank is filled in 18 hours. How long would the outlet pipe alone take to empty the full tank?", ["6 hours", "8 hours", "12 hours", "15 hours"], 4,
      `1/10 + 1/15 - 1/x = 1/18 ⟹ 1/x = 1/6 - 1/18 = 1/9, x = 9 hours, যা A-D এ নেই।`),
    mq("Each interior angle of a regular polygon is 150°. How many sides does the polygon have?", ["12", "15", "18", "24"], 0,
      `Exterior angle = 30°। n = 360/30 = 12।`),
    mq("A chord of length 16 cm is drawn in a circle of radius 10 cm. What is the distance of the chord from the centre of the circle?", ["4 cm", "6 cm", "8 cm", "12 cm"], 1,
      `অর্ধেক chord = 8। d = √(100 - 64) = 6 cm।`),
    mq("A conical vessel with base radius 6 cm and height 8 cm is full of water. The water is poured into an empty cylindrical vessel of base radius 4 cm. What will be the height of the water in the cylinder?", ["4 cm", "5 cm", "6 cm", "8 cm"], 2,
      `Cone = 1/3 π × 36 × 8 = 96π। π × 16 × h = 96π ⟹ h = 6 cm।`),
    mq("A 60-litre mixture of milk and water contains 20% water. How many litres of pure milk must be added so that water makes up 15% of the new mixture?", ["12", "15", "20", "25"], 2,
      `Water = 12 L। 12/(60 + m) = 0.15 ⟹ 60 + m = 80 ⟹ m = 20।`),
  ],
};

/* ===================== TEST 10 : ANALYTICAL 2 ===================== */
const B1 = `Questions 1 to 5:

Six friends, Kamal, Lima, Mitu, Nabil, Omar and Priya, live in a six-storey building, one on each floor (the 1st floor is the lowest and the 6th floor is the highest). Each of them likes a different fruit: apple, banana, guava, jackfruit, mango or orange. The following conditions apply:

1. Lima lives above Omar but below Priya.
2. The friend who likes mangoes lives on the 4th floor.
3. Kamal lives on the floor immediately above the friend who likes guavas.
4. Nabil likes oranges, and he lives neither on the 1st floor nor on the 6th floor.
5. The friend who likes bananas lives on the floor immediately below Priya.
6. Omar does not like apples.
7. Mitu lives either on the 1st floor or on the 6th floor.
Note: "above" and "below" do not necessarily mean "immediately above" or "immediately below".`;
const B6 = `Questions 6 to 8:

Eight friends, A, B, C, D, E, F, G and H, are sitting around a circular table, equally spaced, and all of them are facing the centre of the table. The following information is known:

1. G and E are the immediate neighbours of A.
2. D sits to the immediate right of G.
3. B sits third to the left of E.
4. H sits to the immediate left of C.`;
const B9 = `Questions 9 to 12:

Five friends, Rafi, Sumon, Tania, Urmi and Wasim, each travelled from Dhaka to a different city (Chattogram, Cox's Bazar, Khulna, Rajshahi or Sylhet). They travelled on five consecutive days of the same week, from Sunday to Thursday, one person per day. Their surnames are Ahmed, Chowdhury, Haque, Islam and Rahman, and their professions are banker, doctor, engineer, lawyer and teacher, in some order.

1. The doctor travelled on Sunday.
2. Tania is a lawyer.
3. The person whose surname is Islam travelled on the day after the doctor.
4. The person who went to Rajshahi travelled on Thursday.
5. Wasim went to Chattogram.
6. The engineer travelled on the day before Tania.
7. Sumon, whose surname is Chowdhury, is a banker.
8. The person who went to Cox's Bazar travelled on the day after Wasim.
9. Rafi travelled after Urmi but before Wasim.
10. The person whose surname is Haque went to Sylhet.
11. Wasim's surname is not Rahman.`;
const B13 = `Questions 13 to 16: Each question below is followed by two statements, labelled (1) and (2). Decide whether the data given in the statements are sufficient to answer the question, and choose:

A. Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.
B. Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.
C. BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.
D. EACH statement ALONE is sufficient.
E. Statements (1) and (2) TOGETHER are NOT sufficient.`;
const DS = ["Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.", "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.", "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.", "EACH statement ALONE is sufficient.", "Statements (1) and (2) TOGETHER are NOT sufficient."];
const analytical2 = {
  id: "iba-mba-analytical-2", title: "IBA MBA Subject Test 10 (Analytical 2)", source: "Capstone Education", minutes: 20, negative: 0.25,
  questions: [
    aq(B1, "Which of the following could be the list of the friends from the 1st floor to the 6th floor?", ["Mitu, Kamal, Omar, Nabil, Lima, Priya", "Omar, Lima, Kamal, Priya, Nabil, Mitu", "Mitu, Nabil, Kamal, Omar, Lima, Priya", "Omar, Kamal, Lima, Nabil, Priya, Mitu", "Kamal, Omar, Lima, Priya, Nabil, Mitu"], 1,
      `(A) Nabil 4th floor এ, কিন্তু 4th এ mango, Nabil orange। বাদ।\n(C) Kamal 3rd এ, guava 2nd এ, কিন্তু সেখানে Nabil (orange)। বাদ।\n(D) Nabil 4th floor এ। বাদ।\n(E) Kamal 1st এ, তার নিচে guava পছন্দ করার কেউ নেই। বাদ।\n(B) সব শর্ত মানে।`),
    aq(B1, "Which of the following friends CANNOT live on the 3rd floor?", ["Kamal", "Lima", "Mitu", "Nabil", "Priya"], 2,
      `Mitu থাকে শুধু 1st বা 6th floor এ, তাই 3rd floor এ নয়। বাকিরা পারে।`),
    aq(B1, "If Mitu lives on the 6th floor, which of the following must be true?", ["Omar lives on the 1st floor.", "Kamal lives on the 2nd floor.", "Priya likes mangoes.", "Mitu likes apples.", "Lima likes bananas."], 0,
      `1st floor এ কে? Kamal না (নিচে guava লাগবে), Nabil না, Lima ও Priya না (দুজনেই Omar এর উপরে)। তাই Omar = 1st floor।`),
    aq(B1, "If Lima likes guavas, which fruit does Priya like?", ["Apple", "Banana", "Guava", "Jackfruit", "Mango"], 4,
      `Lima guava পছন্দ করলে Kamal Lima এর ঠিক উপরে। একমাত্র arrangement: Omar, Lima, Kamal, Priya, Nabil, Mitu। Priya 4th floor এ, তাই mango।`),
    aq(B1, "How many of the six friends could be the one who likes guavas?", ["1", "2", "3", "4", "5"], 3,
      `Guava পছন্দ করতে পারে: Mitu, Omar, Lima, Priya। Kamal ও Nabil কখনো না। মোট 4 জন।`),
    aq(B6, "Who sits directly opposite C?", ["A", "D", "E", "F", "H"], 1,
      `C আছে seat 3 এ; তার বিপরীতে seat 7, যেখানে D।`),
    aq(B6, "Who sits second to the right of F?", ["A", "B", "E", "G", "H"], 4,
      `F আছে seat 6 এ। Right মানে anticlockwise: immediate right = seat 5 (B), second right = seat 4 (H)।`),
    aq(B6, "Who sits next to both B and D?", ["A", "E", "F", "G", "H"], 2,
      `B seat 5, D seat 7; দুজনের পাশের seat 6, যেখানে F।`),
    aq(B9, "Who travelled on Wednesday?", ["Rafi", "Sumon", "Tania", "Urmi", "Wasim"], 2,
      `Table অনুযায়ী Wednesday তে Tania (lawyer) Cox's Bazar এ গিয়েছে।`),
    aq(B9, "What is Wasim's surname?", ["Ahmed", "Chowdhury", "Haque", "Islam", "Rahman"], 0, `Wasim এর surname Ahmed।`),
    aq(B9, "Who went to Sylhet?", ["Rafi", "Sumon", "Tania", "Urmi", "Wasim"], 3, `Sylhet এ গিয়েছে Urmi Haque (Sunday, doctor)।`),
    aq(B9, "Which of the following is true?", ["Rafi is a lawyer.", "The person whose surname is Rahman went to Cox's Bazar.", "The banker went to Khulna.", "Urmi travelled on Monday.", "The person whose surname is Islam is an engineer."], 1,
      `(A) Rafi teacher। (B) Rahman হলো Tania, সে Cox's Bazar এ গিয়েছে। সত্য। (C) Banker (Sumon) Rajshahi। (D) Urmi Sunday। (E) Islam (Rafi) teacher।`),
    aq(B13, "What is the area of rectangle ABCD?\n(1) The perimeter of ABCD is 28 cm.\n(2) The length of diagonal AC is 10 cm.", DS, 2,
      `(1) l + w = 14, area 49 বা 40... Insufficient। (2) l² + w² = 100, area 48 বা 50... Insufficient।\nদুটো একসাথে: (l + w)² = l² + w² + 2lw ⟹ 196 = 100 + 2lw ⟹ lw = 48। Sufficient।`),
    aq(B13, "Every pen costs the same and every notebook costs the same. What is the price of one pen?\n(1) 3 pens and 2 notebooks cost Tk 120 in total, and 3 pens and 4 notebooks cost Tk 180 in total.\n(2) A notebook costs Tk 10 more than a pen.", DS, 0,
      `(1) বিয়োগ করে 2n = 60, n = 30, 3p = 60, p = 20। Sufficient। (2) শুধু n = p + 10, p নির্দিষ্ট নয়। Insufficient।`),
    aq(B13, "What is the value of x?\n(1) 3x - 7 = 11\n(2) x² - 12x + 36 = 0", DS, 3,
      `(1) x = 6। (2) (x - 6)² = 0, x = 6 (repeated root, একটিই মান)। দুটোই আলাদাভাবে Sufficient।`),
    aq(B13, "Is xy > 0?\n(1) x + y > 0\n(2) x - y > 0", DS, 4,
      `x = 2, y = 1 হলে xy > 0 (Yes); x = 2, y = -1 হলে xy < 0 (No)। দুটো statement ই দুই উদাহরণ মানে। একসাথেও উত্তর Yes/No দুটোই হয়। Insufficient।`),
    aq("Critical reasoning.", "A pharmacy chain in Dhaka found that its branches that stay open 24 hours earn, on average, 40 percent more revenue than its branches that close at midnight. The management therefore plans to keep all of its branches open 24 hours, expecting this to raise their revenue.\n\nWhich of the following, if true, most strongly supports the management's expectation?", ["Electricity and staff costs are higher at branches that stay open all night.", "The branches that now stay open 24 hours are located in areas with about the same population and sales potential as the branches that close at midnight.", "The branches that stay open 24 hours were chosen for 24-hour service because they already had the highest sales in the chain.", "Most customers prefer to buy medicine during the daytime.", "Several competing pharmacies are also planning to stay open 24 hours."], 1,
      `দুর্বলতা: 24 ঘণ্টার branch গুলো হয়তো আগে থেকেই ভালো জায়গায়। (B) বলছে এলাকা ও sales potential একই, তাই বাড়তি আয়ের কারণ 24 ঘণ্টা খোলা থাকা। Conclusion শক্ত হয়।\n(C) উল্টো, conclusion দুর্বল। (A) খরচের কথা। (D), (E) দুর্বল করে।`),
    aq("Critical reasoning.", "Every student who scored above 90 in the final examination had attended all of the optional revision classes. Rahim attended all of the optional revision classes. Therefore, Rahim must have scored above 90 in the final examination.\n\nThe reasoning above is flawed because it:", ["relies on the experience of a single student.", "assumes that the revision classes were useful for every student.", "ignores the possibility that some students did not attend any revision class.", "treats a condition that every high scorer met as if it guaranteed a high score.", "assumes that the final examination was difficult for most students."], 3,
      `সব class করা হলো 90+ পাওয়ার necessary শর্ত। Argument ধরে নিচ্ছে এটি sufficient। অনেকে সব class করেও কম পেতে পারে।`),
    aq("Critical reasoning.", "All employees of Nexa Bank who work in the credit department have passed the bank's risk-management course. Some employees who passed the risk-management course have also completed an MBA. No employee who has completed an MBA works as a cashier.\n\nIf the statements above are true, which of the following must also be true?", ["Some employees who passed the risk-management course are not cashiers.", "Some employees in the credit department have completed an MBA.", "No employee who passed the risk-management course works as a cashier.", "Every employee who has completed an MBA works in the credit department.", "Every cashier has passed the risk-management course."], 0,
      `কিছু course-pass employee MBA করেছে, আর MBA করা কেউ cashier নয়। তাই ওই কিছু employee cashier নয়। (A) সত্য।\n(B) credit department এর সাথে MBA এর সম্পর্ক বলা নেই। (C) MBA ছাড়া course-pass কেউ cashier হতে পারে।`),
    aq("Critical reasoning.", "Which of the following arguments has the pattern of reasoning: \"If P, then Q. Q did not happen. Therefore, P did not happen\"? [Note: the exam page showed a paragraph about private universities here that does not match the options; the official solution uses this pattern.]", ["If a student cheats in the examination, she is expelled. Sara was expelled, so she must have cheated.", "If the shop is open, its lights are on. The shop is closed, so its lights must be off.", "If prices rise, demand falls. Prices have risen, so demand will fall.", "Either the train is late or the station clock is wrong. The train is not late, so the clock is wrong.", "If an electricity bill is paid late, a fine is charged. No fine was charged on Karim's bill, so it was not paid late."], 4,
      `(E) If late payment, then fine. No fine. So no late payment: একই গঠন (modus tollens)।\n(A) Q হয়েছে তাই P: ভুল গঠন। (B) P হয়নি তাই Q হয়নি: ভুল গঠন। (C) P হয়েছে তাই Q হবে। (D) either-or।`),
  ],
};

export const moreExams2 = [english4, math4, analytical2];
