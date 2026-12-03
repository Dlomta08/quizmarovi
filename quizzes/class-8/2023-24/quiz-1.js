quizData = [
  // 1
  {
    question: "ჩაწერეთ $\\left(-\\frac{4}{3}a^3b^2\\right)^2 \\cdot \\left(2a^5b^7\\right)^3$ გამოსახულება სტანდარტული სახით.",
    options: [
      "$\\frac{16}{9}a^6b^4 \\cdot 8a^5b^7$",
      "$\\frac{64}{9}a^{15}b^{20}$",
      "$\\frac{128}{9}a^{21}b^{25}$",
      "$\\frac{4}{9}a^6b^4 \\cdot 8a^{15}b^{21}$",
      "$\\frac{8}{3}a^{13}b^{14}$",
      "$\\frac{16}{3}a^{15}b^{21}$"
    ],
    correct: 2,
    solution: "$\\left(-\\dfrac{4}{3}a^3b^2\\right)^2 = \\dfrac{16}{9}a^6b^4$, $\\left(2a^5b^7\\right)^3 = 8a^{15}b^{21}$.<br><br>ნამრავლი: $\\dfrac{16}{9} \\cdot 8 \\cdot a^{6+15}b^{4+21} = \\dfrac{128}{9}a^{21}b^{25}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{128}{9}a^{21}b^{25}$.",
    tags: [],
    area: "algebra",
    topics: ["powers","polynomials"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "$3$ ცალ ჩურჩხელასა და $2$ ცალ ნაზუქში გადაიხადეს $14$ ლარი, ხოლო $1$ ცალ ჩურჩხელასა და $4$ ცალ ნაზუქში $18$ ლარი. რა ღირს $2$ ჩურჩხელა და $3$ ნაზუქი?",
    options: [
      "$12$", "$16$", "$15$", "$13$", "$10$", "$9$"
    ],
    correct: 1,
    solution: "ვთქვათ, ჩურჩხელა ღირს $c$, ნაზუქი $n$ ლარი: $3c + 2n = 14$, $c + 4n = 18$.<br><br>მეორიდან $c = 18 - 4n$; ჩავსვათ: $54 - 12n + 2n = 14$, $n = 4$, $c = 2$.<br><br>$2c + 3n = 4 + 12 = 16$.<br><br><strong>პასუხი:</strong> ბ) $16$.",
    tags: [],
    area: "algebra",
    topics: ["word-problems"],
    grade: 8,
    difficulty: 1,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "იპოვეთ ჯამი იმ ორი არატოლი $x$ და $y$ რიცხვისა, რომლებიც $3x^2 - 2025x = 3y^2 - 2025y$ პირობას აკმაყოფილებენ.",
    options: [
      "$265$", "$2025$", "$675$", "$1065$", "$525$", "$1275$"
    ],
    correct: 2,
    solution: "$3(x^2 - y^2) = 2025(x - y)$, ანუ $3(x - y)(x + y) = 2025(x - y)$.<br><br>$x \\ne y$, ამიტომ $x + y = \\dfrac{2025}{3} = 675$.<br><br><strong>პასუხი:</strong> გ) $675$.",
    tags: [],
    area: "algebra",
    topics: ["factoring"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "ჩამოთვლილთაგან რისი ტოლი არ შეიძლება იყოს იმ ტეხილის სიგრძე, რომელიც შედგება $5$ მილიონი ისეთი მონაკვეთისგან, რომელთაგან თითოეულის სიგრძე აკმაყოფილებს პირობას $3\\text{სმ} \\leq a \\leq 4\\text{სმ}$?",
    options: [
      "$149\\text{კმ}$", "$159\\text{კმ}$", "$169\\text{კმ}$", "$179\\text{კმ}$", "$189\\text{კმ}$", "$199\\text{კმ}$"
    ],
    correct: 0,
    solution: "ტეხილის სიგრძე $L$ აკმაყოფილებს $5\\,000\\,000 \\cdot 3 \\le L \\le 5\\,000\\,000 \\cdot 4$ (სმ), ანუ $150\\text{ კმ} \\le L \\le 200\\text{ კმ}$.<br><br>$149$ კმ ამ შუალედში არ არის.<br><br><strong>პასუხი:</strong> ა) $149\\text{კმ}$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "მოცემულია $ABCD$ პარალელოგრამი $A$ მახვილი კუთხით. $AB$ და $CB$ სხივებზე შესაბამისად აღებულია $B$-სგან განსხვავებული $H$ და $K$ წერტილები ისე, რომ $CH = BC$ და $AK = AB$. იპოვეთ $\\angle AKD$, თუ $\\angle HDC = 30^\\circ$.",
    options: [
      "$20^\\circ$", "$30^\\circ$", "$40^\\circ$", "$45^\\circ$", "$60^\\circ$", "$70^\\circ$"
    ],
    correct: 1,
    solution: "$CH = CB$, ამიტომ $\\angle CHB = \\angle CBH = \\angle A$; ამასთან $CH = BC = AD$ და $AH \\parallel DC$ — $ADCH$ ტოლფერდა ტრაპეციაა. სიმეტრიის გამო $\\angle HDC = \\angle ACD$.<br><br>ანალოგიურად $AK = AB = DC$, $\\angle AKB = \\angle ABK = \\angle A$ და $KC \\parallel AD$ — $AKCD$ ტოლფერდა ტრაპეციაა, ამიტომ $\\angle AKD = \\angle DCA$.<br><br>$\\angle AKD = \\angle ACD = \\angle HDC = 30^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $30^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["parallelogram"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "შეაფასეთ $k$, სადაც $k = 3a - b$, თუ ცნობილია, რომ $2 < a < 5$ და $-4 < b < -1$.",
    options: [
      "$2 < k < 14$", "$-3 < k < 12$", "$-6 < k < 15$", "$7 < k < 19$", "$8 < k < 17$", "$12 < k < 21$"
    ],
    correct: 3,
    solution: "$6 < 3a < 15$ და $1 < -b < 4$. შევკრიბოთ: $7 < 3a - b < 19$.<br><br><strong>პასუხი:</strong> დ) $7 < k < 19$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "იპოვეთ $\\frac{x^2 - 4x}{(x - 5)(x + 1)} = \\frac{x^3 + x^2 - 29x}{(x - 5)(x + 1)}$ განტოლების ამონახსნთა ჯამი.",
    options: [
      "$-2$", "$-1$", "$0$", "$9$", "$-5$", "$4$"
    ],
    correct: 4,
    solution: "მნიშვნელები ტოლია, ამიტომ $x \\ne 5$, $x \\ne -1$ და $x^2 - 4x = x^3 + x^2 - 29x$, ანუ $x^3 - 25x = 0$, $x(x - 5)(x + 5) = 0$.<br><br>$x = 5$ არ გამოდგება; ამონახსნებია $0$ და $-5$, ჯამი $-5$.<br><br><strong>პასუხი:</strong> ე) $-5$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq","rational-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "გამოთვალეთ $\\frac{1}{(a - b)(a - c)} + \\frac{1}{(b - c)(b - a)} + \\frac{1}{(c - b)(c - a)}$ გამოსახულების მნიშვნელობა.",
    options: [
      "$0$", "$1$", "$3$", "$a + b + c$", "$abc$", "$\\frac{1}{abc}$"
    ],
    correct: 0,
    solution: "საერთო მნიშვნელი იყოს $D = (a - b)(b - c)(c - a)$. მაშინ<br><br>$\\dfrac{1}{(a - b)(a - c)} = -\\dfrac{b - c}{D}$, $\\dfrac{1}{(b - c)(b - a)} = -\\dfrac{c - a}{D}$, $\\dfrac{1}{(c - b)(c - a)} = -\\dfrac{a - b}{D}$.<br><br>ჯამი: $-\\dfrac{(b - c) + (c - a) + (a - b)}{D} = 0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
    tags: [],
    area: "algebra",
    topics: ["rational-expr"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: `ჩამოთვლილი ოთხი წინადადებიდან რომელი შეიძლება იყოს ჭეშმარიტი იმ სამკუთხედისთვის, რომლის წვეროები წრეწირზე მდებარეობენ? <br><br>
    $(A)$ სამკუთხედის სამივე გვერდი ამ წრეწირის რადიუსზე ნაკლებია. <br><br>
    $(B)$ სამკუთხედის ერთი გვერდი ამ წრეწირის დიამეტრის ტოლია. <br><br>
    $(C)$ სამკუთხედის სამივე გვერდი ამ წრეწირის დიამეტრზე ნაკლებია. <br><br>
     $(D)$ სამკუთხედის სამივე გვერდი ამ წრეწირის რადიუსზე მეტია.`,
    options: [
      "მხოლოდ $A$", "მხოლოდ $B$", "მხოლოდ $C$", "მხოლოდ $B,C$", "მხოლოდ $A,B,C$", "ყველა"
    ],
    correct: 5,
    solution: "სამკუთხედის გვერდი $2R\\sin\\alpha$-ა, სადაც $\\alpha$ მოპირდაპირე კუთხეა.<br><br>(A) კუთხეებით $160^\\circ, 10^\\circ, 10^\\circ$ ყველა გვერდი $R$-ზე ნაკლებია. (B) მართკუთხა სამკუთხედის ჰიპოტენუზა დიამეტრია. (C) ნებისმიერ არამართკუთხა სამკუთხედში ყველა გვერდი დიამეტრზე ნაკლებია. (D) ტოლგვერდა სამკუთხედის გვერდი $R\\sqrt{3} > R$.<br><br>ოთხივე შესაძლებელია.<br><br><strong>პასუხი:</strong> ვ) ყველა.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "წრეწირზე შემოხაზული $ABCD$ ოთხკუთხედის $AB, BC,CD, DA$ გვერდები ისე შეეფარდება ერთმანეთს, როგორც $2:3:5:x$. იპოვეთ $DA$ გვერდის სიგრძე, თუ ოთკუთხედის პერიმეტრია $112$სმ.",
    options: [
      "$24\\text{სმ}$", "$32\\text{სმ}$", "$36\\text{სმ}$", "$18\\text{სმ}$", "$22\\text{სმ}$", "შეუძლებელია"
    ],
    correct: 1,
    solution: "წრეწირზე შემოხაზულ ოთხკუთხედში მოპირდაპირე გვერდების ჯამები ტოლია: $2 + 5 = 3 + x$, $x = 4$.<br><br>$2 + 3 + 5 + 4 = 14$ წილი, ერთი წილი $112 : 14 = 8$. $DA = 4 \\cdot 8 = 32$ სმ.<br><br><strong>პასუხი:</strong> ბ) $32\\text{სმ}$.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 11
  {
    question: "ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს ისეთი $x$ და $y$ ნატურალური რიცხვების ნამრავლი, რომელთათვისაც $\\frac{4x - 7y}{5x^2 + 45y^2 - 30xy}$ გამოსახულება არ იქნება განსაზღვრული.",
    options: [
      "$-3$", "$-9$", "$-45$", "$6$", "$12$", "$36$"
    ],
    correct: 4,
    solution: "მნიშვნელი: $5(x^2 - 6xy + 9y^2) = 5(x - 3y)^2$. გამოსახულება განსაზღვრული არ არის, როცა $x = 3y$.<br><br>მაშინ $xy = 3y^2$. ჩამოთვლილთაგან ეს სახე აქვს მხოლოდ $12$-ს ($y = 2$, $x = 6$).<br><br><strong>პასუხი:</strong> ე) $12$.",
    tags: [],
    area: "algebra",
    topics: ["rational-expr","special-products"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 12
  {
    question: "იპოვეთ უდიდესი ნატურალური $n$ რიცხვი, რომელიც აკმაყოფილებს $n^{250} \\leq 5^{375}$ პირობას.",
    options: [
      "$26$", "$9$", "$17$", "$25$", "$23$", "$11$"
    ],
    correct: 5,
    solution: "$n^{250} \\le 5^{375}$ ტოლფასია $\\left(n^2\\right)^{125} \\le \\left(5^3\\right)^{125}$, ანუ $n^2 \\le 125$.<br><br>უდიდესი ნატურალური $n = 11$ ($11^2 = 121$, $12^2 = 144$).<br><br><strong>პასუხი:</strong> ვ) $11$.",
    tags: [],
    area: "algebra",
    topics: ["powers","linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 13
  {
    question: "რამდენი მთელი ამონახსნი აქვს განტოლებას? <br><br> $(x + 2022)(x + 2023)(x + 2024)(x + 2025) = (x + 2024)(x + 2025)(x + 2026)(x + 2027)$?",
    options: [
      "$2$", "$3$", "$4$", "$2022$", "$2023$", "$2024$"
    ],
    correct: 0,
    solution: "$(x + 2024)(x + 2025)\\left[(x + 2022)(x + 2023) - (x + 2026)(x + 2027)\\right] = 0$.<br><br>კვადრატულ ფრჩხილში: $-8x - 16196 = 0$, $x = -2024{,}5$ — მთელი არ არის.<br><br>მთელი ამონახსნებია $-2024$ და $-2025$ — სულ $2$.<br><br><strong>პასუხი:</strong> ა) $2$.",
    tags: [],
    area: "algebra",
    topics: ["linear-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 14
  {
    question: "$ABC$ სამკუთხედში გავლებულია $BK$ მედიანა. ცნობილია, რომ $\\angle KBA = 70^\\circ$, $\\angle BKC = 140^\\circ$. გამოთვალეთ $ABC$ სამკუთხედის უდიდესი და უმცირესი კუთხის სხვაობა.",
    options: [
      "$20^\\circ$", "$30^\\circ$", "$40^\\circ$", "$45^\\circ$", "$60^\\circ$", "$70^\\circ$"
    ],
    correct: 5,
    solution: "$\\angle BKA = 180^\\circ - 140^\\circ = 40^\\circ$, $\\angle A = 180^\\circ - 70^\\circ - 40^\\circ = 70^\\circ$. $ABK$-ში $\\angle A = \\angle KBA$, ამიტომ $KB = KA = KC$.<br><br>მედიანა გვერდის ნახევარია, ამიტომ $\\angle ABC = 90^\\circ$, $\\angle C = 20^\\circ$.<br><br>სხვაობა: $90^\\circ - 20^\\circ = 70^\\circ$.<br><br><strong>პასუხი:</strong> ვ) $70^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 15
  {
    question: "$ABC$ ტოლფერდა სამკუთხედში $\\angle ABC = 120^\\circ$. $AB$ სხივზე აღებულია $D$ წერტილი ისე, რომ $BD = 2AB$. გამოთვალეთ $CD$, თუ $AC = 12$.",
    options: [
      "$12$", "$6$", "$3$", "$4$", "$8$", "$24$"
    ],
    correct: 0,
    solution: "$D$ არის $AB$-ს გაგრძელებაზე $B$-ს იქით, $\\angle CBD = 180^\\circ - 120^\\circ = 60^\\circ$ და $BD = 2AB = 2BC$.<br><br>$BCD$ სამკუთხედში $60^\\circ$-იანი კუთხის მიმდებარე გვერდი მეორის ნახევარია, ამიტომ $\\angle BCD = 90^\\circ$, $\\angle D = 30^\\circ$.<br><br>$ABC$ ტოლფერდაა, ამიტომ $\\angle A = 30^\\circ = \\angle D$, ამიტომ $ACD$ ტოლფერდაა და $CD = AC = 12$.<br><br><strong>პასუხი:</strong> ა) $12$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 16
  {
    question: "$m$ და $n$ ისეთი ნატურალური რიცხვებია, რომ $\\frac{m - 5}{m} < \\frac{n - 5}{n}$. ქვემოთჩამოთვლილთაგან რომელია შეუძლებელი?",
    options: [
      "$n > m$", "$m = \\frac{n}{5}$", "$m = 3n$", "$n - m > 5$", "$m - n < 7$", "$m + n = 11$"
    ],
    correct: 2,
    solution: "$1 - \\dfrac{5}{m} < 1 - \\dfrac{5}{n} \\Rightarrow \\dfrac{5}{m} > \\dfrac{5}{n} \\Rightarrow m < n$.<br><br>$m = 3n$ ნიშნავს $m > n$-ს — შეუძლებელია.<br><br><strong>პასუხი:</strong> გ) $m = 3n$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 17
  {
    question: "იპოვეთ $\\frac{x - 3}{x + 2} - \\frac{2x + 1}{|1 - x|} = \\frac{-x^2 - 8x - 15}{(x + 2)(x - 1)}$ განტოლების იმ ამონახსნის ციფრთა ჯამი, რომელიც $3$-ზე მეტია.",
    options: [
      "$4$", "$5$", "$11$", "$14$", "$7$", "$8$"
    ],
    correct: 4,
    solution: "$x > 3$-ზე $|1 - x| = x - 1$. გავამრავლოთ $(x + 2)(x - 1)$-ზე:<br><br>$(x - 3)(x - 1) - (2x + 1)(x + 2) = -x^2 - 8x - 15$, ანუ $-x^2 - 9x + 1 = -x^2 - 8x - 15$, $x = 16$.<br><br>ციფრთა ჯამი: $1 + 6 = 7$.<br><br><strong>პასუხი:</strong> ე) $7$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","abs-eq","quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 18
  {
    question: "რისი ტოლია $\\frac{a^4 - 2a^2b^2 + 4b^4}{a^2b^2}$ გამოსახულების მნიშვნელობა, თუ $\\frac{a^2 + 2b^2}{ab} = 4$?",
    options: [
      "$16$", "$2$", "$12$", "$10$", "$8$", "$14$"
    ],
    correct: 3,
    solution: "$\\dfrac{a^2 + 2b^2}{ab} = \\dfrac{a}{b} + \\dfrac{2b}{a} = 4$.<br><br>$\\dfrac{a^4 - 2a^2b^2 + 4b^4}{a^2b^2} = \\dfrac{a^2}{b^2} + \\dfrac{4b^2}{a^2} - 2 = \\left(\\dfrac{a}{b} + \\dfrac{2b}{a}\\right)^2 - 4 - 2 = 16 - 6 = 10$.<br><br><strong>პასუხი:</strong> დ) $10$.",
    tags: [],
    area: "algebra",
    topics: ["rational-expr","special-products"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 19
  {
    question: "წრეწირზე შემოხაზული ტრაპეციის ფერდებია $3$ და $5$. მისი შუახაზი ტრაპეციას ორ ტრაპეციად ყოფს, რომელთა შუხაზები ისე შეეფარდება ერთმანეთს, როგორც $5 : 11$. იპოვეთ თავდაპირველი ტრაპეციის ფუძეთა სხვაობის მოდული.",
    options: [
      "$2$", "$6$", "$5$", "$3$", "$1$", "$4$"
    ],
    correct: 1,
    solution: "შემოხაზულ ტრაპეციაში ფუძეების ჯამი ფერდების ჯამის ტოლია: $a + b = 8$, შუახაზი $m = 4$.<br><br>ახალი ტრაპეციების შუახაზებია $\\dfrac{a + 4}{2}$ და $\\dfrac{4 + b}{2}$: $\\dfrac{a + 4}{b + 4} = \\dfrac{5}{11}$, $11a + 44 = 5(8 - a) + 20$, $a = 1$, $b = 7$.<br><br>$|b - a| = 6$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    tags: [],
    area: "geometry",
    topics: ["midline","trapezoid","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 20
  {
    question: "$ABC$ მართკუთხა სამკუთხედში $K$ წერტილი $AB$ ჰიპოტენუზის შუაწერტილია, ხოლო $M$ წერტილი $AC$ კათეტს ყოფს შეფარდებით $2:1$ ($A$ წვეროს მხრიდან). $MK$ მართობულია $AB$-სი. იპოვეთ $MK$, თუ $AC = 24$.",
    options: [
      "$6$", "$8$", "$12$", "$16$", "$18$", "$24$"
    ],
    correct: 1,
    solution: "$MK$ არის $AB$-ს შუამართობი, ამიტომ $MB = MA = 16$, ხოლო $MC = 8$.<br><br>$MBC$ მართკუთხა სამკუთხედში $MC = \\dfrac{MB}{2}$, ამიტომ $\\angle MBC = 30^\\circ$. $\\angle ABM = \\angle A$, ამიტომ $\\angle A + (\\angle A + 30^\\circ) = 90^\\circ$, $\\angle A = 30^\\circ$.<br><br>$AMK$ მართკუთხა სამკუთხედში $\\angle A = 30^\\circ$, ამიტომ $MK = \\dfrac{AM}{2} = 8$.<br><br><strong>პასუხი:</strong> ბ) $8$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 21
  {
    question: "რიცხვები $a$; &thinsp; $2a$; &thinsp; $b$; &thinsp; $11\\frac{89}{100}$ ზრდის მიხედვითაა დალაგებული. განსხვავება ყოველ ორ მეზობელ რიცხვს შორის $3$-ზე ნაკლებია. ჩამოთვლილთაგან რომლის ტოლი შეიძლება იყოს $b$ რიცხვი?",
    options: [
      "$8{,}55$", "$8{,}66$", "$8{,}77$", "$8{,}88$", "$8{,}99$", "$9{,}11$"
    ],
    correct: 4,
    solution: "$2a - a = a < 3$, $b - 2a < 3$, $11{,}89 - b < 3$.<br><br>ბოლოდან $b > 8{,}89$, ხოლო $b < 2a + 3 < 9$. ამიტომ $8{,}89 < b < 9$.<br><br>ჩამოთვლილთაგან მხოლოდ $8{,}99$.<br><br><strong>პასუხი:</strong> ე) $8{,}99$.",
    tags: [],
    area: "algebra",
    topics: ["numeric-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: ["estimation"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 22
  {
    question: "თუ $x$ და $y$ ისეთი მთელი რიცხვებია, რომ $5x - 16y$ იყოფა $29$-ზე, მაშინ ჩამოთვლილთაგან რომელი გაიყოფა $29$-ზე ნებისმიერი ასეთი $x$ და $y$ რიცხვებისთვის?",
    options: [
      "$9y - x$", "$2x + 5y$", "$3x - 4y$", "$2y - 7x$", "$5x + y$", "$y + 6x$"
    ],
    correct: 0,
    solution: "$5(x - 9y) = 5x - 45y = (5x - 16y) - 29y$ იყოფა $29$-ზე.<br><br>$5$ და $29$ ურთიერთმარტივია, ამიტომ $x - 9y$, ანუ $9y - x$, იყოფა $29$-ზე.<br><br><strong>პასუხი:</strong> ა) $9y - x$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 23
  {
    question: "გამოთვალეთ $x + y$, თუ $\\begin{cases} (x - 3)^2 + 4y = x^2 + 7 \\\\ (x - 2y)(x + 2y) - 4xy + 5x + 8y^2 = (x - 2y)^2 + y + 11 \\end{cases}$",
    options: [
      "$7$", "$9$", "$11$", "$-5$", "$-8$", "$15$"
    ],
    correct: 0,
    solution: "პირველი: $x^2 - 6x + 9 + 4y = x^2 + 7 \\Rightarrow 3x - 2y = 1$.<br><br>მეორე: $x^2 - 4y^2 - 4xy + 5x + 8y^2 = x^2 - 4xy + 4y^2 + y + 11 \\Rightarrow 5x = y + 11$.<br><br>$y = 5x - 11$, $3x - 10x + 22 = 1$, $x = 3$, $y = 4$. $x + y = 7$.<br><br><strong>პასუხი:</strong> ა) $7$.",
    tags: [],
    area: "algebra",
    topics: ["nonlinear-systems","special-products","linear-systems"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 24
  {
    question: "მართკუთხა ტრაპეციის უდიდესი ფერდის შუაწერტილი შეაერთეს ტრაპეციიის წვეროებთან, ამის შედეგად ტრაპეცია დაიყო სამ ტოლფერდა სამკუთხედად. ტრაპეციის მცირე ფერდი ერთ-ერთი სამკუთხედის ფუძეა. იპოვეთ ტრაპეციის მახვილი კუთხე.",
    options: [
      "$25^\\circ$", "$30^\\circ$", "$45^\\circ$", "$36^\\circ$", "$48^\\circ$", "$72^\\circ$"
    ],
    correct: 5,
    solution: "ვთქვათ $ABCD$ ($AD \\parallel BC$, $AB \\perp AD$), $M$ — $CD$-ს შუა წერტილი, $\\angle D = \\alpha$. $M$-ის გეგმილი $AB$-ზე $AB$-ს შუა წერტილია, ამიტომ $MA = MB$.<br><br>$C$ კუთხე ბლაგვია, ამიტომ $BCM$-ში $CB = CM$ და $\\angle CMB = \\dfrac{\\alpha}{2}$. $AMD$-ში $DA = DM$ შეუძლებელია ($AD = BC$ იქნებოდა), $MA = MD$ კი ნიშნავს $MB = MC$-ს — ესეც შეუძლებელია. ამიტომ $AM = AD$ და $\\angle AMD = \\alpha$.<br><br>$\\angle BMA = 180^\\circ - \\dfrac{3\\alpha}{2}$, მისი ნახევარი (შუახაზთან) $90^\\circ - \\dfrac{3\\alpha}{4}$ ტოლია ჯვარედინა $\\angle MAD = 180^\\circ - 2\\alpha$-ისა: $\\alpha = 72^\\circ$.<br><br><strong>პასუხი:</strong> ვ) $72^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","isosceles"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 25
  {
    question: "$ABCD$ ტრაპეციის $B$ ბლაგვი კუთხის ბისექტრისა $AD$ ფუძეს $M$ შუაწერტილში კვეთს. $N$ წერტილი $BC$ ფუძის შუაწერტილია. ცნობილია, რომ $AB = BC$. იპოვეთ $MN : BD$.",
    options: [
      "$1:3$", "$2:3$", "$1:2$", "$3:5$", "$1:1$", "$2:5$"
    ],
    correct: 2,
    solution: "$\\angle ABM = \\angle MBC = \\angle BMA$ (ჯვარედინა), ამიტომ $AM = AB = BC$. $ABCM$ რომბია, $MD = AM = a$, $AD = 2a$.<br><br>ვთქვათ $\\angle A = \\varphi$. მაშინ $\\angle BCM = \\varphi$. კოსინუსების თეორემით: $MN^2 = a^2 + \\dfrac{a^2}{4} - a^2\\cos\\varphi$ ($MCN$-ში), $BD^2 = a^2 + 4a^2 - 4a^2\\cos\\varphi$ ($ABD$-ში).<br><br>$BD^2 = 4MN^2$, ამიტომ $MN : BD = 1 : 2$.<br><br><strong>პასუხი:</strong> გ) $1:2$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
