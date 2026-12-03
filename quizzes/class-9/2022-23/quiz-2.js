//1
quizData = [
  {
    question: "$f(x) = x^3 + x^2$, $g(x) = x^3$ და $h(x) = x^2$ ფუქნციებიდან რომელია ლუწი?",
    options: [
      "მხოლოდ $f(x)$",
      "მხოლოდ $g(x)$",
      "მხოლოდ $h(x)$",
      "მხოლოდ $f(x)$ და $g(x)$",
      "მხოლოდ $f(x)$ და $h(x)$",
      "მხოლოდ $g(x)$ და $h(x)$"
    ],
    correct: 2,
    solution: "$h(-x) = (-x)^2 = h(x)$ — ლუწია. $g(-x) = -g(x)$ — კენტია. $f(-x) = -x^3 + x^2$, რაც არც $f(x)$-ის ტოლია, არც $-f(x)$-ის.<br><br><strong>პასუხი:</strong> გ) მხოლოდ $h(x)$.",
    tags: ["functions", "even-odd"],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "იპოვეთ $\\left[ {\\sqrt[4]{19}} \\right]$. (აქ $[a]$ არის $a$-ს მთელი ნაწილი)",
    options: ["$3$", "$5$", "$4$", "$0$", "$2$", "$1$"],
    correct: 4,
    solution: "$2^4 = 16 < 19 < 81 = 3^4$, ამიტომ $2 < \\sqrt[4]{19} < 3$.<br><br><strong>პასუხი:</strong> ე) $2$.",
    tags: ["irrational", "floor function"],
    area: "algebra",
    topics: ["integer-part","nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "ჩამოთვლილთაგან რომლის ტოლია $\\dfrac{1}{\\sqrt[7]{8}}$?",
    options: [
      "$\\dfrac{\\sqrt[7]{4}}{2}$",
      "$\\dfrac{\\sqrt[7]{16}}{2}$",
      "$\\sqrt[7]{8}$",
      "$\\dfrac{\\sqrt[7]{2}}{2}$",
      "$\\dfrac{\\sqrt[7]{8}}{2}$",
      "$\\sqrt[7]{16}$"
    ],
    correct: 1,
    solution: "$\\dfrac{1}{\\sqrt[7]{8}} = 2^{-\\frac{3}{7}} = \\dfrac{2^{\\frac{4}{7}}}{2} = \\dfrac{\\sqrt[7]{16}}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{\\sqrt[7]{16}}{2}$.",
    tags: ["roots", "simplification"],
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "ტრაპეციის ფუძეების სიგრძეებია $2$ და $7$. რა შეფარდებით გაყოფს ტრაპეციის ფართობს ტრაპეციის შუახაზი?",
    options: [
      "$\\dfrac{19}{29}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{13}{23}$",
      "$\\dfrac{11}{21}$",
      "$\\dfrac{4}{5}$"
    ],
    correct: 3,
    solution: "შუახაზი $\\dfrac{2 + 7}{2} = 4{,}5$. ორ ნაწილს ერთნაირი სიმაღლე აქვს, ამიტომ ფართობების შეფარდება $\\dfrac{2 + 4{,}5}{4{,}5 + 7} = \\dfrac{6{,}5}{11{,}5} = \\dfrac{13}{23}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{13}{23}$.",
    tags: ["geometry", "trapezoid", "area ratio"],
    area: "geometry",
    topics: ["trapezoid","midline"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "$ABCD$ ტრაპეციის $BC$ და $AD$ ფუძეების სიგრძეებია $2$ და $7$, შესაბამისად. რა შეფარდებით გაყოფს ტრაპეციის ფართობს ტრაპეციის $C$ წვეროზე გავლებული $AB$ ფერდის პარალელური წრფე?",
    options: [
      "$\\dfrac{19}{29}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{13}{23}$",
      "$\\dfrac{11}{21}$",
      "$\\dfrac{4}{5}$"
    ],
    correct: 5,
    solution: "წრფე $AD$-ს $E$-ში კვეთს: $ABCE$ პარალელოგრამია, $AE = 2$, $ED = 5$.<br><br>ფართობები: პარალელოგრამის $2h$, სამკუთხედის $\\dfrac{5h}{2}$. შეფარდება $\\dfrac{2}{2{,}5} = \\dfrac{4}{5}$.<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{4}{5}$.",
    tags: ["geometry", "trapezoid", "parallel line"],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    //6
  {
    question: "$f(x)$ ლუწი და პერიოდული ფუნქციაა, რომლის უმცირესი დადებითი პერიოდი $6$-ის ტოლია. იპოვეთ $f(11)$, თუ $f(13) = 19$.",
    options: ["$19$", "$-19$", "$11$", "$-11$", "$13$", "$-13$"],
    correct: 0,
    solution: "$f(11) = f(11 - 12) = f(-1) = f(1) = f(1 + 12) = f(13) = 19$.<br><br><strong>პასუხი:</strong> ა) $19$.",
    tags: ["functions", "periodic", "even"],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "იპოვეთ $y = 1 - \\dfrac{1}{x - 1}$ ფუნქციის გრაფიკის ღერძებთან კვეთის წერტილებს შორის მანძილი.",
    options: ["$2\\sqrt{2}$", "$3$", "$\\sqrt{3}$", "$4$", "$\\sqrt{7}$", "$2$"],
    correct: 0,
    solution: "$x = 0$: $y = 2$. $y = 0$: $\\dfrac{1}{x - 1} = 1$, $x = 2$.<br><br>$(0; 2)$ და $(2; 0)$ წერტილებს შორის მანძილი $2\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ა) $2\\sqrt{2}$.",
    tags: ["functions", "geometry", "distance"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "ჩამოთვლილთაგან რომლის ტოლია $(\\sqrt[3]{40} + \\sqrt[3]{-5}) \\cdot \\sqrt[3]{2}$ გამოსახულება?",
    options: [
      "$\\sqrt[3]{70}$",
      "$\\sqrt[3]{7}$",
      "$\\sqrt[3]{10}$",
      "$5$",
      "$0$",
      "$2$"
    ],
    correct: 2,
    solution: "$\\sqrt[3]{40} = 2\\sqrt[3]{5}$, $\\sqrt[3]{-5} = -\\sqrt[3]{5}$. ფრჩხილი $\\sqrt[3]{5}$-ის ტოლია.<br><br>$\\sqrt[3]{5} \\cdot \\sqrt[3]{2} = \\sqrt[3]{10}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt[3]{10}$.",
    tags: ["expressions", "complex", "radicals"],
    area: "algebra",
    topics: ["square-roots","nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "ტრაპეციის დიაგონალების გატარებით მიღებული ოთხი სამკუთხედიდან რომელიღაც სამის ფართობებია $1$, $3$ და $9$. იპოვეთ ტრაპეციის ფართობი.",
    options: ["$14$", "$14{,}5$", "$15$", "$15{,}5$", "$16$", "$14{,}5$"],
    correct: 4,
    solution: "ფერდებთან მდებარე ორი სამკუთხედის ფართობები ტოლია, ხოლო ფუძეებთან მდებარე $S_1$ და $S_2$-ისთვის $S_1S_2 = S_3^2$.<br><br>$1 \\cdot 9 = 3^2$, ამიტომ ფართობებია $1, 9, 3, 3$; ჯამი $16$.<br><br><strong>პასუხი:</strong> ე) $16$.",
    tags: ["geometry", "trapezoid", "area"],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "$ABC$ სამკუთხედის $AB$, $BC$ და $AC$ გვერდებზე, აღებულია $K$, $M$ და $N$ წერტილები, შესაბამისად. ცნობილია, რომ $AK : KB = 2 : 7$, $BM : MC = 1 : 2$ და $CN : NA = 5 : 4$. $ABC$ სამკუთხედის ფართობის რა ნაწილს შეადგენს $AKMN$ ოთხკუთხედის ფართობი?",
    options: [
      "$\\dfrac{7}{20}$",
      "$\\dfrac{10}{27}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{11}{32}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{7}$"
    ],
    correct: 1,
    solution: "$S_{KBM} = \\dfrac{7}{9} \\cdot \\dfrac{1}{3}S = \\dfrac{7}{27}S$, $S_{MCN} = \\dfrac{2}{3} \\cdot \\dfrac{5}{9}S = \\dfrac{10}{27}S$.<br><br>$S_{AKMN} = S - \\dfrac{17}{27}S = \\dfrac{10}{27}S$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{10}{27}$.",
    tags: ["geometry", "ratio", "area"],
    area: "algebra",
    topics: ["proportion"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "მოცემულია $f(x) = x^2$ ფუნქცია. იპოვეთ $y = |f(x - 2) - 3|$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: [
      "$[2; +\\infty)$",
      "$[3; +\\infty)$",
      "$[5; +\\infty)$",
      "$[0; +\\infty)$",
      "$[−2; +\\infty)$",
      "$[−3; +\\infty)$"
    ],
    correct: 3,
    solution: "$f(x - 2) - 3 = (x - 2)^2 - 3$ იღებს ყველა მნიშვნელობას $[-3; +\\infty)$-დან, მათ შორის $0$-ს.<br><br>მოდული: $[0; +\\infty)$.<br><br><strong>პასუხი:</strong> დ) $[0; +\\infty)$.",
    tags: ["functions", "absolute value", "range"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "ჩამოთვლილთაგან $f(x) = (x - 20)^{-20}$ ფუნქციისათვის რომელი ტოლობაა ჭეშმარიტი?",
    options: [
      "$f(5) = f(15)$",
      "$f(-20) = 0$",
      "$f(0) = f(10)$",
      "$f(-21) = f(-19)$",
      "$f(-1) = f(1)$",
      "$f(17) = f(23)$"
    ],
    correct: 5,
    solution: "$f(x) = \\dfrac{1}{(x - 20)^{20}}$ სიმეტრიულია $x = 20$ წრფის მიმართ: $f(20 - t) = f(20 + t)$.<br><br>$17 = 20 - 3$, $23 = 20 + 3$, ამიტომ $f(17) = f(23)$.<br><br><strong>პასუხი:</strong> ვ) $f(17) = f(23)$.",
    tags: ["functions", "symmetry", "properties"],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "ჩამოთვლილთაგან რომელ წერტილზე გაივლის $f(x) = x^n$ ფუნქციის გრაფიკი ნებისმიერი კენტი $n$-სთვის და არცერთი ლუწი $n$-სთვის?",
    options: [
      "$(0; 1)$",
      "$(1; −1)$",
      "$(−1; 1)$",
      "$(1; 1)$",
      "$(0; 0)$",
      "$(−1; −1)$"
    ],
    correct: 5,
    solution: "$(-1)^n = -1$ ყოველი კენტი $n$-სთვის და $1$ ყოველი ლუწისთვის. დანარჩენი წერტილები ან ორივე შემთხვევაში ეკუთვნის გრაფიკს, ან არცერთში.<br><br><strong>პასუხი:</strong> ვ) $(−1; −1)$.",
    tags: ["functions", "even-odd powers", "graph"],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს ტრაპეციის ფართობი, თუ მისი სიმაღლის სიგრძე $1$-ის ტოლია, დიაგონალების სიგრძეები კი $\\sqrt{5}$-ისა და $\\sqrt{10}$-ის ტოლია.",
    options: [
      "$\\dfrac{5}{2}$",
      "$2$",
      "$4$",
      "$\\dfrac{7}{2}$",
      "$3$",
      "$\\dfrac{9}{2}$"
    ],
    correct: 0,
    solution: "დიაგონალების გეგმილები ფუძეზე: $\\sqrt{5 - 1} = 2$ და $\\sqrt{10 - 1} = 3$.<br><br>ერთი დიაგონალის მცირე ფუძით გადატანისას მიიღება სამკუთხედი, რომლის ფუძე ტრაპეციის ფუძეების ჯამია: $2 + 3 = 5$ (ან $3 - 2 = 1$).<br><br>$S = \\dfrac{5}{2} \\cdot 1 = \\dfrac{5}{2}$ (მეორე შემთხვევაში $\\dfrac{1}{2}$ — ასეთი პასუხი ჩამონათვალში არ არის).<br><br><strong>პასუხი:</strong> ა) $\\dfrac{5}{2}$.",
    tags: ["geometry", "trapezoid", "area"],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "მახვილკუთხა $ABC$ სამკუთხედის $AM$ და $CN$ სიმაღლეები $H$ წერტილში იკვეთებიან. იპოვეთ სამკუთხედის ფართობი, თუ $AH = HM = 2$, $CH = 4$ და $HN = 1$.",
    options: [
      "$\\dfrac{40}{\\sqrt{7}}$",
      "$\\dfrac{35}{\\sqrt{6}}$",
      "$\\dfrac{30}{\\sqrt{5}}$",
      "$\\dfrac{25}{2}$",
      "$\\dfrac{20}{\\sqrt{3}}$",
      "$\\dfrac{15}{\\sqrt{2}}$"
    ],
    correct: 4,
    solution: "$AHN$ მართკუთხა სამკუთხედში $\\sin \\angle HAN = \\dfrac{HN}{AH} = \\dfrac{1}{2}$, ამიტომ $\\angle MAB = 30^\\circ$ და $\\angle B = 60^\\circ$.<br><br>$AM = 4$, $BM = \\dfrac{4}{\\sqrt{3}}$, $MC = \\sqrt{CH^2 - HM^2} = 2\\sqrt{3}$, $BC = \\dfrac{4}{\\sqrt{3}} + 2\\sqrt{3} = \\dfrac{10}{\\sqrt{3}}$.<br><br>$S = \\dfrac{1}{2} \\cdot \\dfrac{10}{\\sqrt{3}} \\cdot 4 = \\dfrac{20}{\\sqrt{3}}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{20}{\\sqrt{3}}$.",
    tags: ["geometry", "triangle", "area"],
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "იპოვეთ $f(x) = \\dfrac{3x + 2}{5x + 4}$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: [
      "$\\mathbb{R}$",
      "$\\mathbb{R} \\setminus \\left\\{\\dfrac{3}{5}\\right\\}$",
      "$\\mathbb{R} \\setminus \\left\\{\\dfrac{1}{2}\\right\\}$",
      "$\\mathbb{R} \\setminus \\left\\{\\dfrac{3}{4}\\right\\}$",
      "$\\mathbb{R} \\setminus \\left\\{\\dfrac{2}{5}\\right\\}$",
      "$\\mathbb{R} \\setminus \\left\\{\\dfrac{5}{9}\\right\\}$"
    ],
    correct: 1,
    solution: "$\\dfrac{3x + 2}{5x + 4} = \\dfrac{3}{5} - \\dfrac{2}{5(5x + 4)}$. მეორე შესაკრები ყველა არანულოვან მნიშვნელობას იღებს.<br><br>მნიშვნელობათა სიმრავლე $\\mathbb{R} \\setminus \\left\\{\\dfrac{3}{5}\\right\\}$.<br><br><strong>პასუხი:</strong> ბ) $\\mathbb{R} \\setminus \\left\\{\\dfrac{3}{5}\\right\\}$.",
    tags: ["functions", "rational", "range"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "ჩამოთვლილთაგან რომლის ტოლია $\\sqrt[5]{a \\cdot \\sqrt[4]{a \\cdot \\sqrt[3]{a}}}$?",
    options: [
      "$\\sqrt[15]{a^{7}}$",
      "$\\sqrt[12]{a^{5}}$",
      "$\\sqrt[20]{a}$",
      "$\\sqrt[15]{a^{4}}$",
      "$\\sqrt[60]{a^{7}}$",
      "$\\sqrt[20]{a^{9}}$"
    ],
    correct: 3,
    solution: "$a \\cdot a^{\\frac{1}{3}} = a^{\\frac{4}{3}}$, $\\sqrt[4]{a^{\\frac{4}{3}}} = a^{\\frac{1}{3}}$. $a \\cdot a^{\\frac{1}{3}} = a^{\\frac{4}{3}}$, $\\sqrt[5]{a^{\\frac{4}{3}}} = a^{\\frac{4}{15}}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt[15]{a^{4}}$.",
    tags: ["exponents", "roots", "simplification"],
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "ცნობილია, რომ $x = [x]$, $y = \\{y\\}$ და $x + 3y = 199$. რამდენი განსხვავებული მნიშვნელობის მიღება შეუძლია $xy$ ნამრავლს? (აქ $[a]$ არის $a$-ს მთელი ნაწილი, $\\{a\\} = a − [a]$)",
    options: ["ერთი", "ორი", "სამი", "ოთხი", "ხუთი", "ექვსი"],
    correct: 2,
    solution: "$x$ მთელია, $0 \\le y < 1$. $3y = 199 - x$ მთელია და $[0; 3)$-შია: $y = 0, \\frac{1}{3}, \\frac{2}{3}$, შესაბამისად $x = 199, 198, 197$.<br><br>$xy = 0$, $66$, $\\dfrac{394}{3}$ — სამი მნიშვნელობა.<br><br><strong>პასუხი:</strong> გ) სამი.",
    tags: ["number theory", "floor", "fractional"],
    area: "algebra",
    topics: ["integer-part"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "იპოვეთ მართკუთხა ტრაპეციის ფართობი, თუ მასში ჩახაზული წრეწირის ცენტრიდან მართი კუთხის წვერომდე და მახვილი კუთხის წვერომდე მანძილები $\\sqrt{6}$-ისა და $2\\sqrt{3}$-ის ტოლია, შესაბამისად.",
    options: [
      "$18$",
      "$3\\sqrt{2} + 6$",
      "$12$",
      "$4\\sqrt{3} + 6$",
      "$6\\sqrt{2}$",
      "$2\\sqrt{6} + 3\\sqrt{2}$"
    ],
    correct: 3,
    solution: "ცენტრი კუთხეების ბისექტრისებზეა. მართი კუთხის წვერომდე მანძილი $r\\sqrt{2} = \\sqrt{6}$, $r = \\sqrt{3}$.<br><br>მახვილი კუთხის წვერომდე $\\dfrac{r}{\\sin\\frac{\\alpha}{2}} = 2\\sqrt{3}$, $\\sin\\dfrac{\\alpha}{2} = \\dfrac{1}{2}$, $\\alpha = 60^\\circ$.<br><br>სიმაღლე $2\\sqrt{3}$, დახრილი ფერდი $\\dfrac{2\\sqrt{3}}{\\sin 60^\\circ} = 4$. ფუძეების ჯამი ფერდების ჯამის ტოლია: $4 + 2\\sqrt{3}$.<br><br>$S = \\dfrac{4 + 2\\sqrt{3}}{2} \\cdot 2\\sqrt{3} = 4\\sqrt{3} + 6$.<br><br><strong>პასუხი:</strong> დ) $4\\sqrt{3} + 6$.",
    tags: ["geometry", "trapezoid", "circle"],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "$ABCD$ პარალელოგრამში $M$ არის $AD$ გვერდის შუაწერტილი. იპოვეთ $ABCD$ პარალელოგრამის ფართობი, თუ $CD = 10$, $BD = 24$ და $BM = 13$.",
    options: ["$320$", "$240$", "$260$", "$280$", "$360$", "$390$"],
    correct: 1,
    solution: "$BM$ — $ABD$ სამკუთხედის მედიანა ($AB = CD = 10$): $4BM^2 = 2AB^2 + 2BD^2 - AD^2$, $676 = 200 + 1152 - AD^2$, $AD = 26$.<br><br>$10^2 + 24^2 = 26^2$, ამიტომ $\\angle ABD = 90^\\circ$, $S_{ABD} = 120$.<br><br>პარალელოგრამის ფართობი $240$.<br><br><strong>პასუხი:</strong> ბ) $240$.",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["parallelogram"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
//21
  {
    question: "მოცემულია $f(x)$ კენტი ფუნქცია, რომელიც $x \\in [0; 2]$ არგუმენტებისათვის $f(x) = x^2 - 2x$ ფორმულით განისაზღვრება. ეს ფუნქცია აგრეთვე არის პერიოდული, რომლის პერიოდი $4$-ის ტოლია. იპოვეთ $f(x)$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: ["$[-1; 0]$", "$[-2; 2]$", "$[-1; 1]$", "$[-2; 1]$", "$[0; 1]$", "$[-1; +\\infty)$"],
    correct: 2,
    solution: "$[0; 2]$-ზე $x^2 - 2x$ იღებს $[-1; 0]$-ს, კენტობის გამო $[-2; 0]$-ზე — $[0; 1]$-ს.<br><br>$[-2; 2]$ ერთი სრული პერიოდია, ამიტომ მნიშვნელობათა სიმრავლე $[-1; 1]$.<br><br><strong>პასუხი:</strong> გ) $[-1; 1]$.",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["parallelogram","function-basics","function-props"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "იპოვეთ $k$ პარამეტრის ყველა შესაძლო მნიშვნელობათა სიმრავლე, თუ $b$ პარამეტრის ყოველი მნიშვნელობისათვის $y=kx+b$ ფუნქციის გრაფიკი და მისი შექცეული ფუნქციის გრაფიკი $y$ ღერძს ერთი და იგივე წერტილში გადაკვეთენ.",
    options: ["$\\{-1\\}$", "$\\{1\\}$", "$\\{\\pm 1\\}$", "$\\{\\pm 1; 2\\}$", "$\\{\\pm 1; -2\\}$", "$\\{\\pm 1; \\pm 2\\}$"],
    correct: 0,
    solution: "$y = kx + b$ ღერძს $(0; b)$-ში კვეთს. შექცეული: $y = \\dfrac{x - b}{k}$, ღერძს კვეთს $\\left(0; -\\dfrac{b}{k}\\right)$-ში.<br><br>$b = -\\dfrac{b}{k}$ ყოველი $b$-სთვის, ამიტომ $k = -1$.<br><br><strong>პასუხი:</strong> ა) $\\{-1\\}$.",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["parallelogram","function-basics","linear-func"],
    grade: 9,
    difficulty: 3,
    type: ["graph"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "$f(x) = ax^2+bx+c$ კვადრატული ფუნქციაა, $a \\neq 0$, $b$ და $c$ პარამეტრებია და $D=b^2-4ac$. თუ $y=|f(x)|$ და $y=f(|x|)$ ფუნქციების გრაფიკები ერთმანეთს ემთხვევა, მაშინ აუცილებლად...",
    options: ["$a>0, b<0, D≤0$", "$a<0, b<0, D≥0$", "$a>0, b>0, D≤0$", "$a<0, b>0, D≥0$", "$a>0, b=0, D≤0$", "$a<0, b=0, D≥$"],
    correct: 4,
    solution: "$f(|x|)$ ლუწია, ამიტომ $|f(x)| = |f(-x)|$, ანუ ყველა $x$-ისთვის $f(x) = \\pm f(-x)$. მრავალწევრებისთვის ეს ნიშნავს $f(x) = f(-x)$ ($b = 0$) — მეორე შემთხვევა $a \\ne 0$-ის გამო შეუძლებელია.<br><br>ახლა $|f(x)| = f(x)$, ანუ $f(x) = ax^2 + c \\ge 0$ ყველგან: $a > 0$, $D \\le 0$.<br><br><strong>პასუხი:</strong> ე) $a>0, b=0, D≤0$.",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["parallelogram"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter","absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "ტრაპეციაში, რომლის დიდი ფუძე მცირე ფუძეზე ორჯერ მეტია, გაატარეს დიაგონალები და შუახაზი. მიღებული შვიდი ნაწილის ფართობები მწკრივში ზრდადობით დალაგებული ამოწერეს. იპოვეთ მწკრივის მეორე რიცხვი, თუ მწკრივის შუა რიცხვი $60$-ის ტოლია.",
    options: ["$30$", "$36$", "$40$", "$42$", "$45$", "$48$"],
    correct: 4,
    solution: "ფართობების შეფარდებები აფინური გარდაქმნით არ იცვლება, ამიტომ ავიღოთ $A(0; 0)$, $D(2; 0)$, $B(0; 2)$, $C(1; 2)$. დიაგონალები $O\\left(\\frac{2}{3}; \\frac{4}{3}\\right)$-ში იკვეთება, შუახაზი $y = 1$.<br><br>შვიდი ნაწილის ფართობები: $\\dfrac{1}{12}, \\dfrac{1}{4}, \\dfrac{1}{4}, \\dfrac{1}{3}, \\dfrac{5}{12}, \\dfrac{5}{12}, \\dfrac{5}{4}$, ანუ $1 : 3 : 3 : 4 : 5 : 5 : 15$.<br><br>შუა რიცხვი $4$-ს შეესაბამება: $4 \\to 60$, ამიტომ მეორე რიცხვი $3 \\cdot 15 = 45$.<br><br><strong>პასუხი:</strong> ე) $45$.",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["midline","trapezoid","parallelogram"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "პარალელოგრამის გვერდების სიგრძეებია $1$ და $3$. იპოვეთ ამ პარალელოგრამის დიაგონალებს შორის კუთხის ტანგენსის მაქსიმალური შესაძლო მნიშვნელობა.",
    options: ["$\\frac{5}{3}$", "$\\frac{3}{5}$", "$\\sqrt{3}$", "$\\frac{1}{\\sqrt{3}}$", "$\\frac{4}{3}$", "$\\frac{3}{4}$"],
    correct: 5,
    solution: "გვერდების ვექტორებით $\\vec{u}$, $\\vec{v}$: $|\\vec{d_1} \\cdot \\vec{d_2}| = |\\vec{u}^2 - \\vec{v}^2| = 8$, ანუ $d_1d_2\\cos\\varphi = 8$.<br><br>ფართობი $S = \\dfrac{1}{2}d_1d_2\\sin\\varphi = 3\\sin\\alpha$ ($\\alpha$ — პარალელოგრამის კუთხე).<br><br>$\\operatorname{tg}\\varphi = \\dfrac{2S}{8} = \\dfrac{3\\sin\\alpha}{4} \\le \\dfrac{3}{4}$, ტოლობა მართკუთხედისთვის.<br><br><strong>პასუხი:</strong> ვ) $\\frac{3}{4}$.",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["parallelogram"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
]