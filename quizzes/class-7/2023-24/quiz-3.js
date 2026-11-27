quizData = [

  //1
  {
    question: "წარმოადგინეთ $5a^3b \\cdot \\left( \\dfrac{1}{2}a^4b^7 \\right)^3 \\cdot 24bc^2$ სტანდარტული სახის ერთწევრად.",
    options: ["$12a^{13}b^6c^4$", "$9a^{13}b^9c^2$", "$15a^{15}b^{23}c^2$", "$24a^{13}b^{19}c^2$", "$20a^{11}b^{15}c^2$", "$10a^{23}b^{23}c^2$"],
    correct: 2,
    solution: "$\\left(\\dfrac{1}{2}a^4b^7\\right)^3 = \\dfrac{1}{8}a^{12}b^{21}$.<br><br>$5 \\cdot \\dfrac{1}{8} \\cdot 24 = 15$; $a^{3 + 12} = a^{15}$; $b^{1 + 21 + 1} = b^{23}$; $c^2$.<br><br><strong>პასუხი:</strong> გ) $15a^{15}b^{23}c^2$.",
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
    solution: "$x^2 + 2x + 4 = (x + 1)^2 + 3 \\geq 3$, და ტოლობა მიიღწევა $x = -1$-ზე.<br><br><strong>პასუხი:</strong> ა) $3$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "$ABC$ სამკუთხედში $AB = 3$, $BC = 7$. ქვემოთჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $BM$ მედიანის სიგრძე?",
    options: ["$6$", "$2$", "$4$", "$1$", "$7$", "$5$"],
    correct: 2,
    solution: "გავაგრძელოთ $BM$ მედიანა $M$-ს იქით თავისი სიგრძით $D$ წერტილამდე. $ABCD$ პარალელოგრამია, ამიტომ $ABD$ სამკუთხედის გვერდებია $3$, $7$ და $2BM$.<br><br>სამკუთხედის უტოლობიდან: $7 - 3 < 2BM < 7 + 3$, ანუ $2 < BM < 5$. ჩამოთვლილთაგან შესაფერისია $4$.<br><br><strong>პასუხი:</strong> გ) $4$.",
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
    solution: "გარე კუთხე $110^\\circ$-ია, ამიტომ მისი მოსაზღვრე შიგა კუთხე $70^\\circ$-ია.<br><br>თუ $70^\\circ$ წვეროსთანაა: კუთხეებია $70^\\circ, 55^\\circ, 55^\\circ$, ორი კუთხის უდიდესი ჯამი $125^\\circ$.<br><br>თუ $70^\\circ$ ფუძესთანაა: კუთხეებია $70^\\circ, 70^\\circ, 40^\\circ$, უდიდესი ჯამი $140^\\circ$.<br><br><strong>პასუხი:</strong> დ) $140^\\circ$.",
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
    solution: "$3^7 + 3^5 + 3^3 = 3^3(3^4 + 3^2 + 1) = 3^3 \\cdot 91 = 3^3 \\cdot 7 \\cdot 13$.<br><br>ჩამოთვლილთაგან $3^3$-ს, $7$-ს და $13$-ს ერთად შეიცავს მხოლოდ $3^3 \\cdot 11 \\cdot 7 \\cdot 13$.<br><br><strong>პასუხი:</strong> ბ) $3^3 \\cdot 11 \\cdot 7 \\cdot 13$.",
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
    solution: "ნამრავლია $171x^7y^{4 + k}z^3c^3$, მისი ხარისხი: $7 + (4 + k) + 3 + 3 = 17 + k$.<br><br>$17 + k = 23$, საიდანაც $k = 6$.<br><br><strong>პასუხი:</strong> ე) $6$.",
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
    solution: "$77^3 - 43^3 = (77 - 43)(77^2 + 77 \\cdot 43 + 43^2) = 34 \\cdot 11089 = 2 \\cdot 17 \\cdot 11089$.<br><br>$11089$ კენტია, ამიტომ რიცხვი $4$-ზე არ იყოფა (არც $16$-ზე და $20$-ზე). $77 \\equiv 2$, $43 \\equiv 1 \\pmod 3$, ამიტომ $77^3 - 43^3 \\equiv 8 - 1 = 7 \\equiv 1 \\pmod 3$ — $3$-ზე არ იყოფა (არც $15$-ზე, $18$-ზე, $21$-ზე).<br><br>რჩება მხოლოდ $17$.<br><br><strong>პასუხი:</strong> გ) მხოლოდ $17$-ზე.",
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
    solution: "მესამე გვერდი $c$ აკმაყოფილებს $12 - 7 < c < 12 + 7$, ანუ $5 < c < 19$.<br><br>მთელი მნიშვნელობებია $6, 7, \\ldots, 18$ — $13$ ცალი.<br><br><strong>პასუხი:</strong> ა) $13$.",
    tags: [],
    area: "geometry",
    topics: [],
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
    solution: "$AO = CO$, ამიტომ $\\angle OAC = \\angle C = 44^\\circ$. $AO = BO$, ამიტომ $\\angle BAO = \\angle B$.<br><br>$\\angle A = \\angle B + 44^\\circ$ და $\\angle A + \\angle B + 44^\\circ = 180^\\circ$, საიდანაც $2\\angle B = 92^\\circ$, $\\angle B = 46^\\circ$.<br><br>$\\angle BAO = 46^\\circ$.<br><br><strong>პასუხი:</strong> ე) $46^\\circ$.",
    tags: [],
    area: "geometry",
    topics: [],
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
    solution: "$x^2 - 3x + 2 = (x - 1)(x - 2)$. ნაშთი პირველი ხარისხისაა: $ax + b$.<br><br>$P(1) = 2 - 9 + 14 - 4 = 3$, ამიტომ $a + b = 3$. $P(2) = 16 - 36 + 28 - 4 = 4$, ამიტომ $2a + b = 4$.<br><br>$a = 1$, $b = 2$, ნაშთია $x + 2$.<br><br><strong>პასუხი:</strong> ე) $x + 2$.",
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
    solution: "მეორე ტოლობის კვადრატში აყვანით: $a^{10}b^6 = m^2 = a^3b^7$, საიდანაც $b = a^7$.<br><br>$m = a^5b^3 = a^5 \\cdot a^{21} = a^{26}$.<br><br><strong>პასუხი:</strong> ვ) $m$.",
    tags: [],
    area: "algebra",
    topics: [],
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
    solution: "$(2a + 3b)^3 = 8a^3 + 36a^2b + 54ab^2 + 27b^3$.<br><br>გამოკლების შემდეგ: $8a^3 + 20a^2b + ab^2 + 27b^3$, ანუ $k = 8$, $m = 20$, $n = 1$, $d = 27$.<br><br>$\\dfrac{k + m}{n + d} = \\dfrac{28}{28} = 1$.<br><br><strong>პასუხი:</strong> ა) $1$.",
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
    solution: "თუ $a > 1$, მაშინ $a + 3 < 2a + 2 < 4a$, ამიტომ $4a(a + 3) = 112$, $a^2 + 3a - 28 = 0$, $a = 4$.<br><br>თუ $a \\leq 1$, მაშინ $4a$ უმცირესია და $a + 3$ უდიდესი — იგივე განტოლება იძლევა $a = 4$-ს, რაც ეწინააღმდეგება პირობას.<br><br>გვერდებია $16$, $7$, $10$ ($7 + 10 > 16$), პერიმეტრი $33$.<br><br><strong>პასუხი:</strong> დ) $33$.",
    tags: [],
    area: "geometry",
    topics: [],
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
    solution: "$x - 2$-ზე გაყოფის ნაშთი $P(2)$-ია (ბეზუს თეორემა).<br><br>$P(2) = 8 - 12 + 6 - 3 = -1$.<br><br><strong>პასუხი:</strong> ე) $-1$.",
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
    solution: "წევრების ხარისხებია $18$, $8$, $n + 10$ და $9$. თუ პირველი და მესამე წევრი არ გაბათილდა, მრავალწევრის ხარისხი მინიმუმ $18$-ია.<br><br>ისინი ბათილდება, როცა $n - 2 = 6$, ანუ $n = 8$. მაშინ რჩება $9a^4b^3z - 9x^7c^2$, რომლის ხარისხი $9$-ია — ეს მინიმალურია.<br><br><strong>პასუხი:</strong> ბ) $8$.",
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
    solution: "$\\angle C = 180^\\circ - \\alpha - (120^\\circ + \\alpha) = 60^\\circ - 2\\alpha$, ბისექტრისა მას ყოფს $30^\\circ - \\alpha$-იან ნაწილებად.<br><br>ვთქვათ, ბისექტრისა $AB$-ს $L$-ში კვეთს. $ALC$ სამკუთხედში: $\\angle ALC = 180^\\circ - (120^\\circ + \\alpha) - (30^\\circ - \\alpha) = 30^\\circ$.<br><br><strong>პასუხი:</strong> ა) $30^\\circ$.",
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
    solution: "დავუშვათ $A$-დან მართობი $BD$-ზე, $K$ ფუძით. $ADK$ სამკუთხედში $\\angle ADK = 60^\\circ$, ამიტომ $\\angle DAK = 30^\\circ$ და $DK = \\dfrac{AD}{2} = 1 = DC$.<br><br>$DKC$ ტოლფერდაა, $\\angle KDC = 120^\\circ$, ამიტომ $\\angle DKC = \\angle DCK = 30^\\circ$. მაშინ $\\angle KAC = \\angle KCA = 30^\\circ$, ანუ $KA = KC$.<br><br>$\\angle KCB = 45^\\circ - 30^\\circ = 15^\\circ$ და $\\angle KBC = 180^\\circ - 120^\\circ - 45^\\circ = 15^\\circ$, ამიტომ $KB = KC = KA$. $AKB$ ტოლფერდა მართკუთხა სამკუთხედია, $\\angle KAB = 45^\\circ$.<br><br>$\\angle A = 30^\\circ + 45^\\circ = 75^\\circ$.<br><br><strong>პასუხი:</strong> დ) $75^\\circ$.",
    tags: [],
    area: "geometry",
    topics: [],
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
    solution: "ბეზუს თეორემით ნაშთი $a^2 - 6a + 10$-ია. $a^2 - 6a + 10 = 1$, ანუ $(a - 3)^2 = 0$, $a = 3$.<br><br><strong>პასუხი:</strong> დ) $3$.",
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
    solution: "$b = a^k$ და $b = 16a$, ამიტომ $a^{k - 1} = 16$ ($a = 1$ არ გამოდგება).<br><br>$16 = 16^1 = 4^2 = 2^4$, ანუ $a = 16, 4, 2$ (შესაბამისად $b = 256, 64, 32$) — $3$ წყვილი.<br><br><strong>პასუხი:</strong> გ) $3$.",
    tags: [],
    area: "algebra",
    topics: [],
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
    solution: "$4x - 4x^2 + a = -4\\left(x - \\dfrac{1}{2}\\right)^2 + 1 + a$.<br><br>უდიდესი მნიშვნელობაა $1 + a = 5$, საიდანაც $a = 4$.<br><br><strong>პასუხი:</strong> ე) $4$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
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
    solution: "$BDMK$ ოთხკუთხედში $D$-სთან და $K$-სთან მართი კუთხეებია, ამიტომ $\\angle DMK = 180^\\circ - \\angle B$. $\\angle AMC$ მისი ვერტიკალურია.<br><br>$180^\\circ - \\angle B = 4\\angle B$, საიდანაც $\\angle B = 36^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $36^\\circ$.",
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
    solution: "ბისექტრისები $I$-ში იკვეთება და $\\angle AIC = 90^\\circ + \\dfrac{\\angle B}{2} > 90^\\circ$. მიღებული სამკუთხედის კუთხე $I$-სთან არის $180^\\circ - \\angle AIC = 90^\\circ - \\dfrac{\\angle B}{2}$, რაც მართი ვერ იქნება, ამიტომ ის $45^\\circ$-ია: $\\angle B = 90^\\circ$.<br><br>მართი კუთხე ერთ-ერთ ბისექტრისასა და $BM$ მედიანას შორისაა, ვთქვათ $A$-ს ბისექტრისა $\\perp BM$. მაშინ $ABM$ ტოლფერდაა: $AB = AM = \\dfrac{AC}{2}$.<br><br>მართკუთხა სამკუთხედში კათეტი ჰიპოტენუზის ნახევარია, ამიტომ $\\angle C = 30^\\circ$, $\\angle A = 60^\\circ$.<br><br><strong>პასუხი:</strong> ე) $30^{\\circ}, 60^{\\circ}, 90^{\\circ}$.",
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
    solution: "გარე კუთხეები შეეფარდება როგორც $\\dfrac{1}{22} : \\dfrac{1}{30} : \\dfrac{1}{33} = 15 : 11 : 10$ (გავამრავლეთ $330$-ზე).<br><br>მათი ჯამი $360^\\circ$-ია: $36$ ნაწილი $= 360^\\circ$, ერთი ნაწილი $10^\\circ$. გარე კუთხეებია $150^\\circ, 110^\\circ, 100^\\circ$, შიგა — $30^\\circ, 70^\\circ, 80^\\circ$.<br><br>სხვაობა: $80^\\circ - 30^\\circ = 50^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $50^{\\circ}$.",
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
