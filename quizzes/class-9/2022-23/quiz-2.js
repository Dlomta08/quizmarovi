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
    solution: "$h(-x) = (-x)^2 = h(x)$ — ლუწია. $g(-x) = -g(x)$ — კენტია. $f(-x) = -x^3 + x^2$, რაც არც $f(x)$-ს უდრის და არც $-f(x)$-ს.<br><br><strong>პასუხი:</strong> გ) მხოლოდ $h(x)$.",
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
    solution: "$2^4 = 16 \\le 19 < 81 = 3^4$, ამიტომ $2 \\le \\sqrt[4]{19} < 3$.<br><br><strong>პასუხი:</strong> ე) $2$.",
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
    solution: "$\\dfrac{1}{\\sqrt[7]{8}} = \\dfrac{1}{\\sqrt[7]{2^3}} = \\dfrac{\\sqrt[7]{2^4}}{\\sqrt[7]{2^7}} = \\dfrac{\\sqrt[7]{16}}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{\\sqrt[7]{16}}{2}$.",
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
    solution: "შუახაზი $\\dfrac{2 + 7}{2} = 4{,}5$, ის სიმაღლეს შუაზე ყოფს. ფართობები: $\\dfrac{2 + 4{,}5}{2} \\cdot \\dfrac{h}{2}$ და $\\dfrac{4{,}5 + 7}{2} \\cdot \\dfrac{h}{2}$.<br><br>შეფარდება: $6{,}5 : 11{,}5 = 13 : 23$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{13}{23}$.",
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
    solution: "$C$-ზე გავლებული $AB$-ს პარალელური წრფე $AD$-ს კვეთს $E$-ში: $ABCE$ პარალელოგრამია ($AE = 2$), $CED$ კი სამკუთხედი ($ED = 5$).<br><br>ფართობები: $2h$ და $\\dfrac{5h}{2}$, შეფარდება $4 : 5$.<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{4}{5}$.",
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
    solution: "პერიოდულობით $f(11) = f(11 - 12) = f(-1)$, ლუწობით $f(-1) = f(1)$, ხოლო $f(13) = f(13 - 12) = f(1) = 19$.<br><br><strong>პასუხი:</strong> ა) $19$.",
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
    solution: "$x = 0$: $y = 1 + 1 = 2$ — წერტილი $(0; 2)$. $y = 0$: $\\dfrac{1}{x - 1} = 1$, $x = 2$ — წერტილი $(2; 0)$.<br><br>მანძილი: $\\sqrt{4 + 4} = 2\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ა) $2\\sqrt{2}$.",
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
    solution: "$(\\sqrt[3]{40} - \\sqrt[3]{5}) \\cdot \\sqrt[3]{2} = \\sqrt[3]{80} - \\sqrt[3]{10} = 2\\sqrt[3]{10} - \\sqrt[3]{10} = \\sqrt[3]{10}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt[3]{10}$.",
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
    solution: "ტრაპეციაში ფერდებთან მდებარე ორი სამკუთხედის ფართობები ტოლია და უდრის ფუძეებთან მდებარე სამკუთხედების ფართობების ნამრავლის ფესვს. ამიტომ $1$ და $9$ ფუძეებთანაა, ხოლო $3 = \\sqrt{1 \\cdot 9}$ — ფერდებთან (ორი).<br><br>$S = 1 + 9 + 3 + 3 = 16$.<br><br><strong>პასუხი:</strong> ე) $16$.",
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
    solution: "$f(x - 2) - 3 = (x - 2)^2 - 3$ იღებს ყველა მნიშვნელობას $[-3; +\\infty)$-დან, მათ შორის $0$-საც. მოდული იძლევა $[0; +\\infty)$-ს.<br><br><strong>პასუხი:</strong> დ) $[0; +\\infty)$.",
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
    solution: "$f(x) = \\dfrac{1}{(x - 20)^{20}}$ სიმეტრიულია $x = 20$-ის მიმართ: $f(20 - t) = f(20 + t)$. $17 = 20 - 3$, $23 = 20 + 3$.<br><br><strong>პასუხი:</strong> ვ) $f(17) = f(23)$.",
    tags: ["functions", "symmetry", "properties"],
    area: "algebra",
    topics: [],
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
    solution: "კენტი $n$-ისთვის $(-1)^n = -1$, ლუწისთვის $(-1)^n = 1$. ამიტომ $(-1; -1)$ ძევს მხოლოდ კენტი $n$-ის გრაფიკებზე. ($(0; 0)$ და $(1; 1)$ ყველა $n$-ზე.)<br><br><strong>პასუხი:</strong> ვ) $(−1; −1)$.",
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
    solution: "ერთი დიაგონალი გადავიტანოთ მცირე ფუძის სიგრძით: მიიღება სამკუთხედი გვერდებით $\\sqrt{5}$, $\\sqrt{10}$ და ფუძეთა ჯამით, რომლის ფართობი ტრაპეციისას უდრის. დიაგონალების გეგმილები: $\\sqrt{5 - 1} = 2$ და $\\sqrt{10 - 1} = 3$, ფუძეთა ჯამი $5$ (ან $1$).<br><br>$S = \\dfrac{5 \\cdot 1}{2} = \\dfrac{5}{2}$ (ან $\\dfrac{1}{2}$, რაც პასუხებში არ არის).<br><br><strong>პასუხი:</strong> ა) $\\dfrac{5}{2}$.",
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
    solution: "$AM = 4$, $CN = 5$. მართკუთხა $ANH$-ში $AN = \\sqrt{4 - 1} = \\sqrt{3}$, $\\cos ∠NAH = \\dfrac{\\sqrt{3}}{2}$, ამიტომ $∠BAM = 30°$ და $∠B = 60°$.<br><br>მართკუთხა $CMH$-ში $CM = \\sqrt{16 - 4} = 2\\sqrt{3}$; $BM = \\dfrac{AM}{\\tan 60°} = \\dfrac{4}{\\sqrt{3}}$. $BC = \\dfrac{4}{\\sqrt{3}} + 2\\sqrt{3} = \\dfrac{10}{\\sqrt{3}}$.<br><br>$S = \\dfrac{1}{2} \\cdot \\dfrac{10}{\\sqrt{3}} \\cdot 4 = \\dfrac{20}{\\sqrt{3}}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{20}{\\sqrt{3}}$.",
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
    solution: "$y = \\dfrac{3x + 2}{5x + 4}$ ⇒ $x(5y - 3) = 2 - 4y$. $y = \\dfrac{3}{5}$-ზე მარცხნივ $0$, მარჯვნივ $2 - \\dfrac{12}{5} \\ne 0$ — ეს მნიშვნელობა მიუღწევადია; დანარჩენი ყველა მიიღწევა.<br><br><strong>პასუხი:</strong> ბ) $\\mathbb{R} \\setminus \\left\\{\\dfrac{3}{5}\\right\\}$.",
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
    solution: "$a \\cdot \\sqrt[3]{a} = a^{4/3}$, $\\sqrt[4]{a^{4/3}} = a^{1/3}$, $a \\cdot a^{1/3} = a^{4/3}$, $\\sqrt[5]{a^{4/3}} = a^{4/15}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt[15]{a^{4}}$.",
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
    solution: "$x$ მთელია, $0 \\le y < 1$, ამიტომ $3y = 199 - x \\in \\{0; 1; 2\\}$: $(x; y) = (199; 0), (198; \\frac{1}{3}), (197; \\frac{2}{3})$.<br><br>$xy$: $0$, $66$, $\\dfrac{394}{3}$ — სამი მნიშვნელობა.<br><br><strong>პასუხი:</strong> გ) სამი.",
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
    solution: "ცენტრი კუთხეების ბისექტრისებზეა. მართი კუთხის წვერომდე მანძილი $r\\sqrt{2} = \\sqrt{6}$, $r = \\sqrt{3}$. მახვილი კუთხის წვერომდე: $\\dfrac{r}{\\sin(α/2)} = 2\\sqrt{3}$, $\\sin\\dfrac{α}{2} = \\dfrac{1}{2}$, $α = 60°$.<br><br>მხებების სიგრძეები: მართ კუთხეებთან $\\sqrt{3}$, $60°$-თან $r\\cot 30° = 3$, $120°$-თან $r\\cot 60° = 1$. ფუძეები $3 + \\sqrt{3}$ და $1 + \\sqrt{3}$, სიმაღლე $2\\sqrt{3}$.<br><br>$S = (2 + \\sqrt{3}) \\cdot 2\\sqrt{3} = 4\\sqrt{3} + 6$.<br><br><strong>პასუხი:</strong> დ) $4\\sqrt{3} + 6$.",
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
    solution: "$ABD$-ში $BM$ მედიანაა: $169 = \\dfrac{2 \\cdot 100 + 2 \\cdot 576 - AD^2}{4}$, $AD^2 = 676$, $AD = 26$.<br><br>$10^2 + 24^2 = 26^2$ — $ABD$ მართკუთხაა, $S_{ABD} = 120$, პარალელოგრამის ფართობი $240$.<br><br><strong>პასუხი:</strong> ბ) $240$.",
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
    solution: "$[0; 2]$-ზე $x^2 - 2x = (x - 1)^2 - 1 \\in [-1; 0]$. კენტობით $[-2; 0]$-ზე მნიშვნელობები $[0; 1]$. პერიოდით $4$ ეს ორი მონაკვეთი მთელ ღერძს ფარავს.<br><br><strong>პასუხი:</strong> გ) $[-1; 1]$.",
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
    solution: "$y = kx + b$ ორდინატთა ღერძს კვეთს $(0; b)$-ში. შექცეული: $y = \\dfrac{x - b}{k}$, კვეთს $\\left(0; -\\dfrac{b}{k}\\right)$-ში. $-\\dfrac{b}{k} = b$ ყველა $b$-სთვის ⇒ $k = -1$.<br><br><strong>პასუხი:</strong> ა) $\\{-1\\}$.",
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
    solution: "$f(|x|) = |f(x)| \\ge 0$, ხოლო $x \\ge 0$-ზე $f(x) = |f(x)|$. თუ რომელიმე $x < 0$-ზე $f(x) < 0$, მაშინ იმ შუალედზე $-(ax^2 + bx + c) = ax^2 - bx + c$, ანუ $ax^2 + c = 0$ — შეუძლებელია შუალედზე. ამიტომ $f \\ge 0$ ყველგან ($a > 0$, $D \\le 0$) და $ax^2 + bx + c = ax^2 - bx + c$, ანუ $b = 0$.<br><br><strong>პასუხი:</strong> ე) $a>0, b=0, D≤0$.",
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
    solution: "ფართობების შეფარდებები ფორმაზე არ არის დამოკიდებული; ავიღოთ $A(0; 0)$, $D(2; 0)$, $B(0; 1)$, $C(1; 1)$. დიაგონალები იკვეთება $\\left(\\frac{2}{3}; \\frac{2}{3}\\right)$-ში, შუახაზი $y = \\dfrac{1}{2}$.<br><br>შვიდი ნაწილის ფართობები ($\\frac{1}{24}$-ის ერთეულებში): $1, 3, 3, 4, 5, 5, 15$ (ჯამი $36 = \\frac{3}{2} \\cdot 24$).<br><br>შუა რიცხვი $4$ ერთეული $= 60$, ერთეული $15$; მეორე რიცხვი $3 \\cdot 15 = 45$.<br><br><strong>პასუხი:</strong> ე) $45$.",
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
    solution: "ნახევარდიაგონალები $p, q$, კუთხე $φ$: $9 = p^2 + q^2 + 2pq\\cos φ$, $1 = p^2 + q^2 - 2pq\\cos φ$, ამიტომ $p^2 + q^2 = 5$, $pq\\cos φ = 2$.<br><br>$pq \\le \\dfrac{p^2 + q^2}{2} = \\dfrac{5}{2}$, ამიტომ $\\cos φ \\ge \\dfrac{4}{5}$ და $\\tan φ \\le \\dfrac{3/5}{4/5} = \\dfrac{3}{4}$ (მიიღწევა $p = q$-ზე, მართკუთხედისთვის).<br><br><strong>პასუხი:</strong> ვ) $\\frac{3}{4}$.",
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