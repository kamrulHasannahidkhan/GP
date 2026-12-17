import { moreExams } from "./exams-more";
import { moreExams2 } from "./exams-more2";
// Mock exams. To add a new exam, copy one block, give it a new id, and append it to EXAMS.
// answer = index of the correct option (0 = A ... 4 = E). Put text between __ and __ to underline it.
const S = "Part A,Part B,Part C,Part D,No error".split(",");
const NONE = "None of these";

const math1 = {
  id: "iba-mba-math-1",
  title: "IBA MBA Subject Test 01 (Math 1)",
  source: "Capstone Education",
  minutes: 45,
  negative: 0.25,
  questions: [
    { cat: "Mathematics", text: "The HCF of two numbers is 12 and their LCM is 360. If one of the numbers is 72, what is the other number?", options: ["60", "72", "84", "120", NONE], answer: 0,
      why: `দুইটি সংখ্যার গুণফল = HCF × LCM।\n72 × x = 12 × 360, তাই x = (12 × 360) / 72 = 60।\nযাচাই: 72 ও 60 এর HCF 12 এবং LCM 360।` },
    { cat: "Mathematics", text: "The price of a jacket was first increased by 20% and then decreased by 25%. If the final price was Tk 2,700, what was the original price?", options: ["Tk 2,430", "Tk 2,700", "Tk 2,970", "Tk 3,000", NONE], answer: 3,
      why: `ধরি আসল দাম x। 20% বাড়ালে 1.2x, তারপর 25% কমালে 0.75 × 1.2x = 0.9x।\n0.9x = 2700, তাই x = 3000।` },
    { cat: "Mathematics", text: "If 2^(x+3) - 2^(x+1) = 192, what is the value of x?", options: ["3", "4", "5", "6", NONE], answer: 2,
      why: `2^(x+1) common নিই: 2^(x+1)(2^2 - 1) = 3 × 2^(x+1) = 192।\n2^(x+1) = 64 = 2^6, তাই x + 1 = 6 এবং x = 5।` },
    { cat: "Mathematics", text: "A train 150 m long crosses a platform 250 m long in 20 seconds. What is the speed of the train?", options: ["27 km/h", "45 km/h", "54 km/h", "72 km/h", NONE], answer: 3,
      why: `Distance = 150 + 250 = 400 m। Speed = 400 / 20 = 20 m/s।\nkm/h এ: 20 × 18/5 = 72 km/h।` },
    { cat: "Mathematics", text: "In triangle ABC, ∠A is 20° greater than ∠B, and ∠C is twice ∠B. What is the measure of ∠A?", options: ["20°", "40°", "50°", "60°", NONE], answer: 3,
      why: `∠B = x, ∠A = x + 20°, ∠C = 2x।\n(x + 20) + x + 2x = 180, 4x = 160, x = 40°।\n∠A = 60°।` },
    { cat: "Mathematics", text: "A 40-litre mixture contains milk and water in the ratio 3 : 1. How many litres of water must be added so that the ratio of milk to water becomes 3 : 2?", options: ["5", "8", "15", "20", NONE], answer: 4,
      why: `Milk = 30 L, water = 10 L। Milk একই থাকে: 30 / water = 3/2, water = 20।\nযোগ করতে হবে 20 - 10 = 10 L, যা A-D এর কোনোটিতে নেই।` },
    { cat: "Mathematics", text: "A can complete a piece of work in 12 days, and B can complete it in 18 days. They work together for 4 days, and then A leaves. In how many more days will B finish the remaining work?", options: ["8", "9", "10", "12", NONE], answer: 0,
      why: `1 দিনে একসাথে: 1/12 + 1/18 = 5/36। 4 দিনে: 5/9। বাকি 4/9।\nB একা: 4/9 × 18 = 8 days।` },
    { cat: "Mathematics", text: "The average of five numbers is 24. If one of the numbers is removed, the average of the remaining four numbers becomes 22. What is the number that was removed?", options: ["26", "32", "34", "42", NONE], answer: 1,
      why: `5টি সংখ্যার যোগফল = 120। 4টির যোগফল = 88।\nRemoved number = 120 - 88 = 32।` },
    { cat: "Mathematics", text: "A circular garden has a circumference of 88 m. A path 3.5 m wide runs all around the outside of the garden. What is the area of the path? (Take π = 22/7)", options: ["269.5 m²", "346.5 m²", "385 m²", "616 m²", NONE], answer: 1,
      why: `2πr = 88, r = 14 m। বাইরের radius = 14 + 3.5 = 17.5 m।\nPath area = π(17.5² - 14²) = 22/7 × 110.25 = 346.5 m²।` },
    { cat: "Mathematics", text: "By selling an article for Tk 1,080, a shopkeeper loses 10%. At what price should he sell the article to make a profit of 15%?", options: ["Tk 1,188", "Tk 1,242", "Tk 1,320", "Tk 1,380", NONE], answer: 3,
      why: `0.9 × CP = 1080, CP = 1200।\n15% profit: SP = 1.15 × 1200 = 1380।` },
    { cat: "Mathematics", text: "Two fair dice are rolled together. What is the probability that the sum of the two numbers is 8?", options: ["5/36", "1/6", "7/36", "2/9", NONE], answer: 0,
      why: `মোট outcome 36। যোগফল 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5টি।\nP = 5/36।` },
    { cat: "Mathematics", text: "The total surface area of a cube is 216 cm². What is the length of the longest diagonal of the cube?", options: ["6√2 cm", "6√3 cm", "12 cm", "12√3 cm", NONE], answer: 1,
      why: `6a² = 216, a = 6। Longest diagonal = a√3 = 6√3 cm।` },
    { cat: "Mathematics", text: "How many positive divisors of 720 are even numbers?", options: ["6", "18", "24", "30", NONE], answer: 2,
      why: `720 = 2^4 × 3^2 × 5। মোট divisor = 5 × 3 × 2 = 30।\nOdd divisor = 3 × 2 = 6। Even = 30 - 6 = 24।` },
    { cat: "Mathematics", text: "In a class of 60 students, 35 study Accounting, 28 study Economics, and 10 study neither of these subjects. How many students study exactly one of the two subjects?", options: ["13", "25", "37", "50", NONE], answer: 2,
      why: `অন্তত একটি পড়ে = 60 - 10 = 50। 50 = 35 + 28 - Both, Both = 13।\nশুধু একটি: 50 - 13 = 37।` },
    { cat: "Mathematics", text: "A boat travels 30 km downstream in 2 hours and returns the same distance upstream in 3 hours. What is the speed of the current?", options: ["2.5 km/h", "5 km/h", "10 km/h", "12.5 km/h", NONE], answer: 0,
      why: `Downstream = 15 km/h, upstream = 10 km/h।\nCurrent = (15 - 10) / 2 = 2.5 km/h।` },
    { cat: "Mathematics", text: "If 3/(x-2) = 5/(x+2), what is the value of x?", options: ["2", "4", "6", "8", NONE], answer: 3,
      why: `Cross multiply: 3(x + 2) = 5(x - 2)।\n3x + 6 = 5x - 10, 2x = 16, x = 8।` },
    { cat: "Mathematics", text: "Five years ago, a father was seven times as old as his son. Five years from now, the father will be three times as old as his son. What is the son's present age?", options: ["10 years", "12 years", "15 years", "40 years", NONE], answer: 0,
      why: `ছেলে s, বাবা f। f - 5 = 7(s - 5) ⟹ f = 7s - 30। f + 5 = 3(s + 5) ⟹ f = 3s + 10।\n7s - 30 = 3s + 10, s = 10।` },
    { cat: "Mathematics", text: "A ladder 10 m long leans against a vertical wall and makes an angle of 60° with the ground. How high up the wall does the top of the ladder reach?", options: ["5 m", "5√2 m", "5√3 m", "10√3 m", NONE], answer: 2,
      why: `h = 10 sin 60° = 10 × √3/2 = 5√3 m।` },
    { cat: "Mathematics", text: "A sum of money, invested at compound interest compounded annually, amounts to Tk 6,050 in 2 years and to Tk 6,655 in 3 years. What is the sum?", options: ["Tk 4,500", "Tk 4,800", "Tk 5,500", "Tk 6,000", NONE], answer: 4,
      why: `6655 / 6050 = 1.1, তাই rate = 10%।\nP × 1.21 = 6050, P = 5000, যা A-D এ নেই।` },
    { cat: "Mathematics", text: "A committee of 4 members is to be formed from 6 men and 4 women. In how many ways can the committee be formed if it must include at least 2 women?", options: ["90", "105", "114", "115", NONE], answer: 3,
      why: `2 women: C(4,2) × C(6,2) = 6 × 15 = 90\n3 women: C(4,3) × C(6,1) = 24\n4 women: 1\nTotal = 115।` },
    { cat: "Mathematics", text: "Pipes A and B can fill a tank in 6 hours and 8 hours respectively. Pipe C can empty the full tank in 12 hours. If all three pipes are opened together when the tank is empty, how long will it take to fill the tank?", options: ["4 h 24 min", "4 h 48 min", "5 h 12 min", "6 h", NONE], answer: 1,
      why: `1/6 + 1/8 - 1/12 = 5/24। Time = 24/5 = 4.8 hours = 4 h 48 min।` },
    { cat: "Mathematics", text: "How many integers x satisfy |2x - 5| < 9?", options: ["7", "8", "9", "10", NONE], answer: 1,
      why: `-9 < 2x - 5 < 9 ⟹ -2 < x < 7।\nInteger: -1, 0, 1, 2, 3, 4, 5, 6 = 8টি।` },
    { cat: "Mathematics", text: "The diagonals of a rhombus are 16 cm and 12 cm long. What is the perimeter of the rhombus?", options: ["28 cm", "40 cm", "48 cm", "56 cm", NONE], answer: 1,
      why: `অর্ধেক diagonal 8 ও 6। Side = √(64 + 36) = 10।\nPerimeter = 40 cm।` },
    { cat: "Mathematics", text: "A cylindrical tank of radius 7 m and height 10 m is completely full of water. All the water is pumped into an empty rectangular tank whose base measures 22 m by 14 m. What will be the depth of the water in the rectangular tank? (Take π = 22/7)", options: ["3.5 m", "4 m", "5 m", "7 m", NONE], answer: 2,
      why: `Volume = 22/7 × 49 × 10 = 1540 m³। Base = 22 × 14 = 308 m²।\nDepth = 1540 / 308 = 5 m।` },
    { cat: "Mathematics", text: "If x and y are positive integers and x² - y² = 45, how many ordered pairs (x, y) are possible?", options: ["1", "2", "3", "4", NONE], answer: 2,
      why: `(x - y)(x + y) = 45। Factor pair: (1,45), (3,15), (5,9)।\n(23,22), (9,6), (7,2): মোট 3টি।` },
  ],
};

const IN1 = "Questions 1 & 2: Choose the one alternative which can be substituted for the underlined phrase.";
const IN7 = "Questions 7 to 15: Fill in the blanks with appropriate words.";
const IN16 = "Questions 16 to 20: Underlined parts of the following sentences may contain error(s) in grammar, diction, usage or idiom. Choose the part that contains the error. (A part's letter is shown right after it.)";
const IN21 = "Questions 21 to 24: The underlined part of the sentence may contain an error. Select the choice that best replaces the underlined part keeping the original meaning intact.";
const IN25 = "Questions 25 & 26: Choose the option that correctly arranges the segments i-iv to form a meaningful passage.";
const PASSAGE = `Questions 27 to 30: Read the passage and answer the questions based on what is stated or implied.

People often describe themselves as rational decision-makers. In practice, however, decisions are influenced by emotions, habits, social expectations, and previous experiences. A consumer may claim to choose a product because it offers the best value while being influenced, perhaps unconsciously, by the reputation of its brand. An investor may insist that a decision is based on careful analysis while simultaneously responding to fear generated by the behavior of other investors.

This does not mean that human beings are incapable of reasoning. Rather, reasoning operates within a psychological environment that can influence which facts people notice and how they interpret them. Two individuals presented with the same information may reach different conclusions because they attach different significance to the information.

Recognizing these limitations does not require abandoning rational analysis. On the contrary, awareness of one's own biases can make rational decision-making more effective. The objective is not to eliminate emotion or experience, which would be impossible, but to understand how these influences may distort judgment.`;

const english1 = {
  id: "iba-mba-english-1",
  title: "IBA MBA Subject Test 02 (English 1)",
  source: "Capstone Education",
  minutes: 30,
  negative: 0.25,
  questions: [
    { cat: "English", ctx: IN1, text: "The intern was told not to __jump to conclusions__ before checking the facts.", options: ["Make decisions too quickly", "Avoid making any decision", "Repeat the same conclusion", "Ask everyone for permission", "Ignore the evidence"], answer: 0,
      why: `The idiom "jump to conclusions" means to form an opinion too quickly without considering all the facts.` },
    { cat: "English", ctx: IN1, text: "The company had to __tighten its belt__ after revenue declined.", options: ["Expand its workforce", "Spend more on advertising", "Reduce spending", "Borrow from competitors", "Increase salaries"], answer: 2,
      why: `"Tighten one's belt" means to reduce spending because of financial difficulty.` },
    { cat: "English", ctx: "Questions 3 & 4: Choose the most nearly similar word.", text: "Eloquent", options: ["Articulate", "Silent", "Unclear", "Hesitant", "Ordinary"], answer: 0,
      why: `Eloquent = fluent, persuasive, effective in expressing ideas. Articulate is the closest synonym.` },
    { cat: "English", ctx: "Questions 3 & 4: Choose the most nearly similar word.", text: "Obsolete", options: ["Modern", "Outdated", "Useful", "Essential", "Flexible"], answer: 1,
      why: `Obsolete = outdated, no longer in use because something newer has replaced it.` },
    { cat: "English", ctx: "Questions 5 & 6: Choose the most nearly opposite word.", text: "Hostile", options: ["Aggressive", "Unfriendly", "Antagonistic", "Amicable", "Resentful"], answer: 3,
      why: `Hostile = unfriendly, antagonistic. Amicable = friendly and peaceful, so it is the antonym.` },
    { cat: "English", ctx: "Questions 5 & 6: Choose the most nearly opposite word.", text: "Reluctant", options: ["Unwilling", "Hesitant", "Eager", "Doubtful", "Cautious"], answer: 2,
      why: `Reluctant = unwilling. Eager = enthusiastic and willing.` },
    { cat: "English", ctx: IN7, text: "The auditor remained ______ and refused to approve the accounts without adequate evidence.", options: ["gullible", "impartial", "impulsive", "careless", "biased"], answer: 1,
      why: `Impartial = fair and unbiased. Gullible = easily deceived; impulsive = acting without thought; careless = not attentive; biased = prejudiced.` },
    { cat: "English", ctx: IN7, text: "The instructions were so ______ that even experienced staff found them difficult to ______.", options: ["lucid — follow", "ambiguous — interpret", "brief — ignore", "accurate — understand", "simple — explain"], answer: 1,
      why: `Ambiguous = unclear or open to several meanings; if instructions are ambiguous, staff find them hard to interpret.` },
    { cat: "English", ctx: IN7, text: "The researcher's claim was rejected because it was not supported by ______ evidence.", options: ["anecdotal", "adequate", "irrelevant", "contradictory", "imaginary"], answer: 1,
      why: `Adequate = sufficient. A claim lacking adequate evidence cannot be justified.` },
    { cat: "English", ctx: IN7, text: "Each of the proposals ______ carefully examined before the meeting.", options: ["were", "have been", "was", "are", "being"], answer: 2,
      why: `"Each of the proposals" is singular (each), so the verb is singular: was examined.` },
    { cat: "English", ctx: IN7, text: "Barely had the guests arrived ______ dinner was served.", options: ["when", "than", "then", "while", "that"], answer: 0,
      why: `Barely/Hardly/Scarcely ... when. No sooner ... than.` },
    { cat: "English", ctx: IN7, text: "As per everyone's speculation, the manager along with his two impetuous assistants ______ attending the conference.", options: ["are", "were", "have been", "is", "be"], answer: 3,
      why: `The subject is "the manager". "along with his two assistants" does not change the number, so: is.` },
    { cat: "English", ctx: IN7, text: "Regardless of rank, the new policy will ______ all employees.", options: ["effect", "affecting", "affects", "affect", "effective"], answer: 3,
      why: `After the modal "will" use the base form. Affect (verb) = influence; effect (noun) = result.` },
    { cat: "English", ctx: IN7, text: "The candidate was praised ______ her ability to solve complex problems.", options: ["for", "with", "at", "on", "of"], answer: 0,
      why: `praised for (the reason for praise).` },
    { cat: "English", ctx: IN7, text: "If he ______ earlier, he would not have missed the interview.", options: ["leaves", "had left", "would leave", "has left", "left"], answer: 1,
      why: `Third conditional: if + past perfect, would have + v3.` },
    { cat: "English", ctx: IN16, text: "Each (A) of the applicants were required (B) to provide a recent photograph before he or she could proceed (C) to the final stage of the selection process (D). No Error (E)", options: S, answer: 1,
      why: `"Each of the applicants" is singular, so "were required" (B) is wrong: was required.` },
    { cat: "English", ctx: IN16, text: "She asked me (A) where was I going (B) after the class (C) that afternoon (D). No error (E).", options: S, answer: 1,
      why: `Embedded question: "where I was going", not "where was I going".` },
    { cat: "English", ctx: IN16, text: "Neither of the two explanations are (A) convincing enough (B) to resolve (C) the disagreement (D). No error (E).", options: S, answer: 0,
      why: `"Neither of the two explanations" is singular: is convincing.` },
    { cat: "English", ctx: IN16, text: "The committee discussed about (A) the proposal (B) for nearly (C) two hours before voting (D). No error (E).", options: S, answer: 0,
      why: `discuss does not take "about": discussed the proposal.` },
    { cat: "English", ctx: IN16, text: "Having completed the assignment, the television (A) was switched on (B) by Rina to relax (C) for a while (D). No error (E).", options: S, answer: 0,
      why: `Dangling modifier: the one who completed the assignment is Rina, so: Having completed the assignment, Rina switched on the television.` },
    { cat: "English", ctx: IN21, text: "The report __comprises of__ five main sections.", options: ["is comprised with", "comprises", "comprises from", "is comprising of", "No improvement required"], answer: 1,
      why: `comprise = consist of / include, and takes no "of": The report comprises five main sections. (Or: is composed of.)` },
    { cat: "English", ctx: IN21, text: "__Despite of__ the heavy rain, the match continued.", options: ["although the heavy rain", "in spite the heavy rain", "despite the heavy rain", "even the heavy rain", "No improvement required"], answer: 2,
      why: `Despite takes no "of" (in spite OF does).` },
    { cat: "English", ctx: IN21, text: "__If the parent would have shown more interest__, the daughter would have been in college today.", options: ["If the parent would have shown more interest", "If the parent had shown more interest", "If the parent showed more interest", "If the parent would have showed more interest", "If the parent had been showing more interest"], answer: 1,
      why: `No "would" in the if-clause. Use past perfect: If the parent had shown more interest...` },
    { cat: "English", ctx: IN21, text: "The chairperson asked that every member __is present__ at the next meeting.", options: ["was present", "be present", "would be present", "to be present", "No improvement required"], answer: 1,
      why: `After ask/demand/request/recommend + that, the subjunctive (base form) is used: be present.` },
    { cat: "English", ctx: IN25, text: "i. As a result, many employees began to arrive late.\nii. The city introduced major road repairs near the business district.\niii. Companies responded by allowing flexible starting times.\niv. The repairs caused severe traffic congestion during rush hour.", options: ["ii, iv, i, iii", "iv, ii, iii, i", "i, iii, ii, iv", "ii, i, iii, iv", "iii, ii, iv, i"], answer: 0,
      why: `Cause and effect: ii (repairs) -> iv (congestion) -> i (As a result, late) -> iii (companies respond).` },
    { cat: "English", ctx: IN25, text: "i. Finally, she submitted the revised report.\nii. Her supervisor pointed out several weaknesses in the first draft.\niii. She reviewed the comments and gathered additional information.\niv. She then rewrote the sections that lacked evidence.", options: ["i, ii, iii, iv", "ii, iii, iv, i", "iii, ii, i, iv", "ii, iv, i, iii", "iv, iii, ii, i"], answer: 1,
      why: `Chronological: ii -> iii -> iv ("then") -> i ("Finally").` },
    { cat: "English", ctx: PASSAGE, text: "The passage suggests that describing human beings as \"rational decision-makers\" is potentially misleading because:", options: ["people are incapable of distinguishing reliable information from unreliable information", "decisions that appear rational may also be affected by psychological and social influences", "emotions generally play a more important role than reasoning in every decision", "people tend to make different decisions even when they possess different information", "rational analysis is useful only when individuals have no previous experience"], answer: 1,
      why: `Apparently rational decisions can be influenced by emotions, habits and social expectations (brand reputation, investor fear). The other options claim things the passage does not say.` },
    { cat: "English", ctx: PASSAGE, text: "According to the passage, two people may reach different conclusions from the same information because they:", options: ["possess fundamentally different abilities to reason", "have been exposed to different quantities of information", "may assign different importance to particular facts", "are influenced by different objective circumstances", "consciously choose to interpret the information incorrectly"], answer: 2,
      why: `Paragraph 2: they "attach different significance to the information".` },
    { cat: "English", ctx: PASSAGE, text: "The author mentions the consumer and the investor primarily to illustrate that:", options: ["different groups of people are affected by different forms of irrationality", "apparently rational decisions can be influenced by factors that the decision-maker may not consciously recognize", "consumers rely more heavily on emotions than investors do", "brand reputation is more important than analytical evaluation", "financial decisions are generally less rational than purchasing decisions"], answer: 1,
      why: `Both examples show unconscious influences (brand reputation, fear of others) behind seemingly rational choices.` },
    { cat: "English", ctx: PASSAGE, text: "Which of the following can be inferred from the passage?", options: ["Eliminating emotional influences would necessarily produce completely rational decisions.", "Previous experience is generally an obstacle to rational decision-making.", "Recognizing the possible influence of one's biases may improve, although not perfect, the quality of one's judgment.", "Individuals who reach different conclusions from identical information must have interpreted at least one fact incorrectly.", "Rational decision-making requires individuals to disregard their existing preferences."], answer: 2,
      why: `The last paragraph says awareness of biases makes rational decision-making more effective, but never promises perfection. The author calls eliminating emotion impossible.` },
  ],
};

export const EXAMS = [math1, english1, ...moreExams, ...moreExams2].map((e) => ({
  ...e,
  questions: e.questions.map((q, i) => ({ ...q, n: i + 1 })),
}));

export const examById = (id) => EXAMS.find((e) => e.id === id);
