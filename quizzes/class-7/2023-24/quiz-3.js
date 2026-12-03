quizData = [

  //1
  {
    question: "წარმოადგინეთ $5a^3b \\cdot \\left( \\dfrac{1}{2}a^4b^7 \\right)^3 \\cdot 24bc^2$ სტანდარტული სახის ერთწევრად.",
    options: ["$12a^{13}b^6c^4$", "$9a^{13}b^9c^2$", "$15a^{15}b^{23}c^2$", "$24a^{13}b^{19}c^2$", "$20a^{11}b^{15}c^2$", "$10a^{23}b^{23}c^2$"],
    correct: 2,
    solution: "$\\left(\\dfrac{1}{2}a^4b^7\\right)^3 = \\dfrac{1}{8}a^{12}b^{21}$.<br><br>$5 \\cdot \\dfrac{1}{8} \\cdot 24 = 15$, ხარისხები: $a^{3+12} = a^{15}$, $b^{1+21+1} = b^{23}$, $c^2$.<br><br><strong>პასუხი:</strong> გ) $15a^{15}b^{23}c^2$.",
    tags: [],
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "იპოვეთ $x^2 + 2x + 4$ სამწევრის უმცირესი მნიშვნელობა.",
    options: ["$3$", "$4$", "$5$", "$1$", "$7$", "$6$"],
    correct: 0,
    solution: "$x^2 + 2x + 4 = (x + 1)^2 + 3 \\ge 3$, ტოლობა $x = -1$-ზე.<br><br><strong>პასუხი:</strong> ა) $3$.",
    tags: [],
    area: "algebra",
    topics: ["special-products"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: ["full-square"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "$ABC$ სამკუთხედში $AB = 3$, $BC = 7$. ქვემოთჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $BM$ მედიანის სიგრძე?",
    options: ["$6$", "$2$", "$4$", "$1$", "$7$", "$5$"],
    correct: 2,
    solution: "გავაგრძელოთ $BM$ მედიანა $M$-ის იქით $MD = BM$ მონაკვეთით. $ABCD$ პარალელოგრამია, ამიტომ $AD = BC = 7$.<br><br>$ABD$ სამკუთხედში $BD = 2BM$ და სამკუთხედის უტოლობით $7 - 3 < 2BM < 7 + 3$, ანუ $2 < BM < 5$.<br><br>ჩამოთვლილთაგან ეს მხოლოდ $4$-ია.<br><br><strong>პასუხი:</strong> გ) $4$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "ტოლფერდა სამკუთხედის ერთ-ერთი გარე კუთხე $110^{\\circ}$-ის ტოლია. იპოვეთ ამ სამკუთხედის შიგა ორი კუთხის ჯამის უდიდესი შესაძლო მნიშვნელობა.",
    options: ["$110^{\\circ}$", "$115^{\\circ}$", "$125^{\\circ}$", "$140^{\\circ}$", "$150^{\\circ}$", "$160^{\\circ}$"],
    correct: 3,
    solution: "$110^\\circ$-იანი გარე კუთხის მოსაზღვრე შიგა კუთხეა $70^\\circ$.<br><br>თუ $70^\\circ$ ფუძესთანაა, კუთხეებია $70^\\circ, 70^\\circ, 40^\\circ$ — ორი კუთხის უდიდესი ჯამი $140^\\circ$. თუ $70^\\circ$ წვეროსთანაა, კუთხეებია $70^\\circ, 55^\\circ, 55^\\circ$ — უდიდესი ჯამი $125^\\circ$.<br><br><strong>პასუხი:</strong> დ) $140^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "ჩამოთვლილთაგან რომელია უმცირესი რიცხვი, რომელიც უნაშთოდ იყოფა $3^7 + 3^5 + 3^3$ რიცხვზე?",
    options: ["$3^4 \\cdot 7 \\cdot 11$", "$3^3 \\cdot 11 \\cdot 7 \\cdot 13$", "$3^4 \\cdot 7 \\cdot 54$", "$3^2 \\cdot 14 \\cdot 13$", "$28 \\cdot 12$", "$2 \\cdot 3^7$"],
    correct: 1,
    solution: "$3^7 + 3^5 + 3^3 = 3^3(81 + 9 + 1) = 3^3 \\cdot 91 = 3^3 \\cdot 7 \\cdot 13$.<br><br>ჩამოთვლილთაგან მხოლოდ $3^3 \\cdot 11 \\cdot 7 \\cdot 13$ შეიცავს სამივე მამრავლს $3^3$, $7$ და $13$.<br><br><strong>პასუხი:</strong> ბ) $3^3 \\cdot 11 \\cdot 7 \\cdot 13$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //6
  {
    question: "ჩამოთვლილთაგან რას უდრის $k$, თუ $19x^4y^4z^3 \\cdot 9x^3y^kc^3$ გამოსახულების სტანდარტული სახის ერთწევრად გადაქცევისას მიღებული ერთწევრის ხარისხია $23$?",
    options: ["$5$", "$4$", "$7$", "$3$", "$6$", "$8$"],
    correct: 4,
    solution: "სტანდარტული სახე: $171x^7y^{4+k}z^3c^3$. ხარისხი: $7 + (4 + k) + 3 + 3 = 17 + k = 23$.<br><br>$k = 6$.<br><br><strong>პასუხი:</strong> ე) $6$.",
    tags: [],
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "მოცემულია რიცხვები: $15, 16, 17, 18, 20, 21$. რომელ მათგანზე იყოფა $77^3 - 43^3$ უნაშთოდ?",
    options: ["მხოლოდ $15$-ზე", "მხოლოდ $16$-ზე", "მხოლოდ $17$-ზე", "მხოლოდ $17$-ზე და $20$-ზე", "მხოლოდ $18$-ზე და $20$-ზე", "მხოლოდ $15$-ზე და $16$-ზე"],
    correct: 2,
    solution: "$77^3 - 43^3 = (77 - 43)(77^2 + 77 \\cdot 43 + 43^2) = 34 \\cdot 11089 = 2 \\cdot 17 \\cdot 11089$.<br><br>$11089$ კენტია, $3$-ზე არ იყოფა (ციფრთა ჯამი $19$) და $5$-ზე არ იყოფა. ამიტომ რიცხვი იყოფა $17$-ზე, მაგრამ არა $15, 16, 18, 20, 21$-ზე.<br><br><strong>პასუხი:</strong> გ) მხოლოდ $17$-ზე.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "რამდენი სამკუთხედი არსებობს, რომლის ყველა გვერდი მთელი რიცხვით გამოისახება, თუ ცნობილია, რომ მისი ორი გვერდის სიგრძეა $7$ და $12$?",
    options: ["$13$", "$7$", "$18$", "$12$", "$5$", "$9$"],
    correct: 0,
    solution: "სამკუთხედის უტოლობით მესამე გვერდი $c$ აკმაყოფილებს $12 - 7 < c < 12 + 7$, ანუ $5 < c < 19$.<br><br>მთელი მნიშვნელობებია $6, 7, \\ldots, 18$ — სულ $13$.<br><br><strong>პასუხი:</strong> ა) $13$.",
    tags: [],
    area: "geometry",
    topics: ["triangle-ineq"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "$ABC$ სამკუთხედის $BC$ გვერდზე აღებულია $O$ წერტილი ისე, რომ $AO = BO = CO$. იპოვეთ $\\angle BAO$ კუთხე, თუ $\\angle ACB = 44^{\\circ}$.",
    options: ["$90^{\\circ}$", "$30^{\\circ}$", "$22^{\\circ}$", "$44^{\\circ}$", "$46^{\\circ}$", "$88^{\\circ}$"],
    correct: 4,
    solution: "$O$ არის $BC$-ს შუა წერტილი და $AO = \\dfrac{BC}{2}$, ამიტომ $\\angle BAC = 90^\\circ$ (მედიანა ჰიპოტენუზის ნახევარია).<br><br>$AOC$ ტოლფერდაა: $\\angle OAC = \\angle ACB = 44^\\circ$. მაშინ $\\angle BAO = 90^\\circ - 44^\\circ = 46^\\circ$.<br><br><strong>პასუხი:</strong> ე) $46^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","angle-sum"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "რა ნაშთი მიიღება $2x^3 - 9x^2 + 14x - 4$ მრავალწევრის $x^2 - 3x + 2$ მრავალწევრზე გაყოფისას?",
    options: ["$6$", "$4$", "$1$", "$x - 3$", "$x + 2$", "$2x - 1$"],
    correct: 4,
    solution: "$x^2 - 3x + 2 = (x - 1)(x - 2)$, ნაშთი პირველი ხარისხისაა: $r(x) = px + q$.<br><br>$P(1) = 2 - 9 + 14 - 4 = 3$, $P(2) = 16 - 36 + 28 - 4 = 4$. ამიტომ $p + q = 3$, $2p + q = 4$, საიდანაც $p = 1$, $q = 2$.<br><br><strong>პასუხი:</strong> ე) $x + 2$.",
    tags: [],
    area: "algebra",
    topics: ["poly-division","polynomials"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //11
  {
    question: "ცნობილია, რომ $a^3b^7 = m^2$ და $a^5b^3 = m$. ჩამოთვლილთაგან რისი ტოლია $a^{26}$?",
    options: ["$m^{13}$", "$m^{12}$", "$m^8$", "$m^3$", "$m^2$", "$m$"],
    correct: 5,
    solution: "$m^2 = (a^5b^3)^2 = a^{10}b^6$ და $m^2 = a^3b^7$, ამიტომ $a^{10}b^6 = a^3b^7$, ანუ $b = a^7$.<br><br>მაშინ $m = a^5b^3 = a^5 \\cdot a^{21} = a^{26}$.<br><br><strong>პასუხი:</strong> ვ) $m$.",
    tags: [],
    area: "algebra",
    topics: ["powers"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "რისი ტოლია $\\dfrac{k+m}{n+d}$, თუ $(2a + 3b)^3 - 16a^2b - 53ab^2$ და $ka^3 + ma^2b + nab^2 + db^3$ იგივურად ტოლი გამოსახულებებია?",
    options: ["$1$", "$2$", "$3$", "$\\dfrac{1}{2}$", "$\\dfrac{2}{5}$", "$\\dfrac{3}{2}$"],
    correct: 0,
    solution: "$(2a + 3b)^3 = 8a^3 + 36a^2b + 54ab^2 + 27b^3$.<br><br>გამოვაკლოთ $16a^2b + 53ab^2$: $8a^3 + 20a^2b + ab^2 + 27b^3$. აქედან $k = 8$, $m = 20$, $n = 1$, $d = 27$.<br><br>$\\dfrac{k + m}{n + d} = \\dfrac{28}{28} = 1$.<br><br><strong>პასუხი:</strong> ა) $1$.",
    tags: [],
    area: "algebra",
    topics: ["special-products"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "სამკუთხედის უდიდესი და უმცირესი გვერდების ნამრავლი $112$-ია. ჩამოთვლილთაგან რისი ტოლია ამ სამკუთხედის პერიმეტრი, თუ მისი გვერდების სიგრძეებია $4a$, $a+3$ და $2a+2$?",
    options: ["$67$", "$47$", "$57$", "$33$", "$40$", "$50$"],
    correct: 3,
    solution: "თუ $a > 1$, მაშინ $4a > 2a + 2 > a + 3$, ე.ი. უდიდესი გვერდია $4a$, უმცირესი $a + 3$: $4a(a + 3) = 112$, $a^2 + 3a - 28 = 0$, $a = 4$.<br><br>გვერდებია $16, 7, 10$ ($7 + 10 > 16$ — სამკუთხედი არსებობს). ($a \\le 1$-ზე იგივე განტოლება მიიღება, რომლის დადებითი ამონახსნი $4$-ია — წინააღმდეგობა.)<br><br>პერიმეტრი: $16 + 7 + 10 = 33$.<br><br><strong>პასუხი:</strong> დ) $33$.",
    tags: [],
    area: "geometry",
    topics: ["triangle-ineq"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "იპოვეთ $17x^{6n-n^2}y^2$ ერთწევრის უდიდესი შესაძლო ხარისხი.",
    options: ["$6$", "$9$", "$17$", "$3$", "$8$", "$11$"],
    correct: 5,
    solution: "ერთწევრის ხარისხია $6n - n^2 + 2 = 11 - (n - 3)^2$.<br><br>უდიდესი მნიშვნელობა $11$-ია, $n = 3$-ზე.<br><br><strong>პასუხი:</strong> ვ) $11$.",
    tags: [],
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "რა ნაშთი მიიღება, თუ $x^3 - 3x^2 + 3x - 3$ მრავალწევრს გავყოფთ $x - 2$ მრავალწევრზე?",
    options: ["$0$", "$3$", "$1$", "$2$", "$-1$", "$-3$"],
    correct: 4,
    solution: "ბეზუს თეორემით ნაშთი $P(2)$-ია: $8 - 12 + 6 - 3 = -1$.<br><br><strong>პასუხი:</strong> ე) $-1$.",
    tags: [],
    area: "algebra",
    topics: ["poly-division","polynomials"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "$n$-ის რომელი ნატურალური მნიშვნელობისთვის იქნება $9x^7y^6z^5 + 9a^4b^3z - 9x^7y^{n-2}z^5 - 9x^7c^2$ მრავალწევრის ხარისხი მინიმალური?",
    options: ["$6$", "$8$", "$1$", "$2$", "$4$", "$9$"],
    correct: 1,
    solution: "წევრების ხარისხებია $18$, $8$, $10 + n$ და $9$.<br><br>თუ $n - 2 = 6$, ანუ $n = 8$, პირველი და მესამე წევრი ერთმანეთს აბათილებს და მრავალწევრის ხარისხი $9$ ხდება. სხვა $n$-ზე ხარისხი $18$-ზე ნაკლები არ არის.<br><br><strong>პასუხი:</strong> ბ) $8$.",
    tags: [],
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "სამკუთხედში $\\angle B = \\alpha$ და $\\angle A = 120^{\\circ} + \\alpha$. იპოვეთ უმცირესი კუთხე სამკუთხედის $C$ კუთხის ბისექტრისასა და $AB$ გვერდს შორის.",
    options: ["$30^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$\\alpha$", "$15^{\\circ}$", "$60^{\\circ} - \\alpha$"],
    correct: 0,
    solution: "$\\angle C = 180^\\circ - \\alpha - (120^\\circ + \\alpha) = 60^\\circ - 2\\alpha$, ბისექტრისა ყოფს მას $30^\\circ - \\alpha$ კუთხეებად.<br><br>ვთქვათ, ბისექტრისა $AB$-ს $L$ წერტილში კვეთს. $ACL$ სამკუთხედში $\\angle ALC = 180^\\circ - (120^\\circ + \\alpha) - (30^\\circ - \\alpha) = 30^\\circ$.<br><br><strong>პასუხი:</strong> ა) $30^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "$ABC$ სამკუთხედში $AC$ გვერდზე აღებულია $D$ წერტილი ისე, რომ $AD = 2$ და $CD = 1$. იპოვეთ $\\angle A$, თუ $\\angle C = 45^{\\circ}$ და $\\angle ADB = 60^{\\circ}$.",
    options: ["$30^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$75^{\\circ}$", "$90^{\\circ}$", "$115^{\\circ}$"],
    correct: 3,
    solution: "$\\angle BDC = 120^\\circ$, $\\angle DBC = 180^\\circ - 120^\\circ - 45^\\circ = 15^\\circ$.<br><br>$DB$-ზე ავიღოთ $H$ ისე, რომ $DH = 1$. $ADH$ სამკუთხედში $\\angle D = 60^\\circ$ და $DH = \\dfrac{AD}{2}$, ამიტომ $\\angle AHD = 90^\\circ$, $\\angle HAD = 30^\\circ$.<br><br>$DHC$ ტოლფერდაა ($DH = DC = 1$, $\\angle HDC = 120^\\circ$): $\\angle DHC = \\angle DCH = 30^\\circ$. მაშინ $\\angle HCB = 45^\\circ - 30^\\circ = 15^\\circ = \\angle HBC$, ე.ი. $HB = HC$. ასევე $\\angle HAC = \\angle HCA = 30^\\circ$, ე.ი. $HA = HC$.<br><br>$HA = HB$ და $\\angle AHB = 90^\\circ$, ამიტომ $\\angle HAB = 45^\\circ$. $\\angle A = 45^\\circ + 30^\\circ = 75^\\circ$.<br><br><strong>პასუხი:</strong> დ) $75^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["angle-sum","right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "ჩამოთვლილთაგან რისი ტოლია $a$, თუ $x^2 - 6x + 10$ მრავალწევრის $x - a$ მრავალწევრზე გაყოფისას ნაშთია $1$.",
    options: ["$1$", "$1{,}5$", "$2$", "$3$", "$-1$", "$-2{,}5$"],
    correct: 3,
    solution: "ბეზუს თეორემით ნაშთი $P(a) = a^2 - 6a + 10 = 1$, ანუ $(a - 3)^2 = 0$.<br><br>$a = 3$.<br><br><strong>პასუხი:</strong> დ) $3$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","polynomials"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "$a$ და $b$ ნატურალური რიცხვების რამდენი ისეთი წყვილი არსებობს, რომ $b$ რიცხვი იყოს $a$ რიცხვის ნატურალური ხარისხი და $b$ რიცხვი $16$-ჯერ მეტი იყოს $a$ რიცხვზე?",
    options: ["$1$", "$2$", "$3$", "$4$", "$8$", "$12$"],
    correct: 2,
    solution: "$b = a^k$ და $b = 16a$, ამიტომ $a^{k-1} = 16$.<br><br>$16 = 16^1 = 4^2 = 2^4$, ამიტომ წყვილებია $(16; 256)$, $(4; 64)$, $(2; 32)$ — სულ $3$.<br><br><strong>პასუხი:</strong> გ) $3$.",
    tags: [],
    area: "algebra",
    topics: ["powers"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "იპოვეთ $a$, თუ $4x - 4x^2 + a$ სამწევრის უდიდესი მნიშვნელობა $5$-ის ტოლია.",
    options: ["$-2$", "$-5$", "$2$", "$3$", "$4$", "$5$"],
    correct: 4,
    solution: "$4x - 4x^2 + a = -(2x - 1)^2 + 1 + a$. უდიდესი მნიშვნელობა $1 + a$-ა ($x = \\dfrac{1}{2}$-ზე).<br><br>$1 + a = 5$, $a = 4$.<br><br><strong>პასუხი:</strong> ე) $4$.",
    tags: [],
    area: "algebra",
    topics: ["special-products"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: ["full-square"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "გამოთვალეთ $\\dfrac{12^3 \\cdot 28^5}{14^5 \\cdot 6^3 \\cdot 8^2}$.",
    options: ["$3$", "$1$", "$2$", "$4$", "$8$", "$6$"],
    correct: 3,
    solution: "$\\dfrac{12^3}{6^3} = 2^3 = 8$, $\\dfrac{28^5}{14^5} = 2^5 = 32$, $8^2 = 64$.<br><br>$\\dfrac{8 \\cdot 32}{64} = 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["powers"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "$ABC$ მახვილკუთხა სამკუთხედში გავლებულია $AK$ და $CD$ სიმაღლეები, რომლებიც $M$ წერტილში იკვეთებიან. ცნობილია, რომ $\\angle AMC = 4\\angle ABC$. იპოვეთ $B$ კუთხის გრადუსული ზომა.",
    options: ["$30^{\\circ}$", "$36^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$72^{\\circ}$", "$75^{\\circ}$"],
    correct: 1,
    solution: "$BKMD$ ოთხკუთხედში $\\angle BKM = \\angle BDM = 90^\\circ$, ამიტომ $\\angle KMD = 180^\\circ - \\angle B$. $\\angle AMC = \\angle KMD$ (ვერტიკალური კუთხეები).<br><br>$180^\\circ - \\angle B = 4\\angle B$, $\\angle B = 36^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $36^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "$ABC$ სამკუთხედში $A$ და $C$ კუთხიდან გავლებული ბისექტრისებისა და $B$ კუთხიდან გავლებული მედიანის წყვილ-წყვილად გადაკვეთისას მიიღება ტოლფერდა მართკუთხა სამკუთხედი. იპოვეთ $ABC$ სამკუთხედის კუთხეები.",
    options: ["$20^{\\circ}, 80^{\\circ}, 80^{\\circ}$", "$40^{\\circ}, 70^{\\circ}, 70^{\\circ}$", "$30^{\\circ}, 30^{\\circ}, 120^{\\circ}$", "$60^{\\circ}, 60^{\\circ}, 60^{\\circ}$", "$30^{\\circ}, 60^{\\circ}, 90^{\\circ}$", "$40^{\\circ}, 60^{\\circ}, 80^{\\circ}$"],
    correct: 4,
    solution: "ბისექტრისები $I$ წერტილში იკვეთება და $\\angle AIC = 90^\\circ + \\dfrac{\\angle B}{2}$, ამიტომ მათ შორის მახვილი კუთხეა $90^\\circ - \\dfrac{\\angle B}{2}$. ტოლფერდა მართკუთხა სამკუთხედის კუთხეებია $90^\\circ, 45^\\circ, 45^\\circ$; $90^\\circ - \\dfrac{\\angle B}{2}$ ვერ იქნება $90^\\circ$, ამიტომ ის $45^\\circ$-ია: $\\angle B = 90^\\circ$.<br><br>მაშინ $MB = MC$ და $\\angle MBC = \\angle C$. მართი კუთხე მედიანასა და, მაგალითად, $C$-ს ბისექტრისას შორისაა: $180^\\circ - \\angle C - \\dfrac{\\angle C}{2} = 90^\\circ$, $\\angle C = 60^\\circ$, $\\angle A = 30^\\circ$.<br><br><strong>პასუხი:</strong> ე) $30^{\\circ}, 60^{\\circ}, 90^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    question: "სამკუთხედის გარე კუთხეები $22$-ის, $30$-ისა და $33$-ის უკუპროპორციულია. იპოვეთ სამკუთხედის შიგა უდიდესი და უმცირესი კუთხეების სხვაობა.",
    options: ["$80^{\\circ}$", "$50^{\\circ}$", "$40^{\\circ}$", "$30^{\\circ}$", "$20^{\\circ}$", "$10^{\\circ}$"],
    correct: 1,
    solution: "გარე კუთხეები პროპორციულია $\\dfrac{1}{22} : \\dfrac{1}{30} : \\dfrac{1}{33} = 15 : 11 : 10$. გარე კუთხეების ჯამია $360^\\circ$, ერთი წილი $360^\\circ : 36 = 10^\\circ$.<br><br>გარე კუთხეებია $150^\\circ, 110^\\circ, 100^\\circ$, შიგა კი $30^\\circ, 70^\\circ, 80^\\circ$.<br><br>სხვაობა: $80^\\circ - 30^\\circ = 50^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $50^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["angle-sum","proportion"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }

];
