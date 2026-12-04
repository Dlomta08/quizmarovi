quizData = [
  //1
  {
  image: "quizzes/class-9/images/image5.png",
    question: "ნახაზზე მოცემულია პარაბოლის ფრაგმენტი. იპოვეთ მისი წვეროს ორდინატა.",
    options: ["$2$", "$3$", "$3{,}5$", "$4$", "$4{,}5$", "$5$"],
    correct: 3,
    solution: "ნახაზიდან პარაბოლა $Ox$-ს კვეთს $x = 1$ და $x = 5$-ში, ხოლო $Oy$-ს — $-5$-ში: $y = a(x - 1)(x - 5)$, $5a = -5$, $a = -1$.<br><br>წვერო $x = 3$-ზეა: $y = -1 \\cdot 2 \\cdot (-2) = 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: [],
  area: "algebra",
  topics: ["quadratic-func"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },

  //2
  {
    question: "$0{,}0016^{-0{,}75} - 0{,}04^{-0{,}5} + 0{,}216^{-\\frac{2}{3}}$",
    options: ["$100$", "$120$", "$122\\frac{7}{9}$", "$125\\frac{2}{5}$", "$125$", "$130\\frac{4}{9}$"],
    correct: 2,
    solution: "$0{,}0016 = 0{,}2^4$: $0{,}2^{-3} = 125$. $0{,}04^{-0{,}5} = 0{,}2^{-1} = 5$. $0{,}216 = 0{,}6^3$: $0{,}6^{-2} = \\dfrac{25}{9} = 2\\dfrac{7}{9}$.<br><br>$125 - 5 + 2\\dfrac{7}{9} = 122\\dfrac{7}{9}$.<br><br><strong>პასუხი:</strong> გ) $122\\frac{7}{9}$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "$\\frac{(x^2 - 10x + 21)(x - 7)(x + 1)}{|x - 2|} \\leq 0$ უტოლობის მთელ ამონახსენთა რაოდენობაა:",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 4,
    solution: "$x^2 - 10x + 21 = (x - 3)(x - 7)$: $\\dfrac{(x - 3)(x + 1)(x - 7)^2}{|x - 2|} \\le 0$, $x \\ne 2$.<br><br>ამონახსნი: $x = 7$ ან $(x - 3)(x + 1) \\le 0$, ანუ $[-1; 3] \\setminus \\{2\\}$. მთელი: $-1, 0, 1, 3, 7$ — $5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq","interval-method"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "$y = f(x)$ კენტ ფუნქციას შვიდი ნული აქვს. იპოვეთ $f(0)$.",
    options: ["$3$", "$2$", "$1$", "$0$", "$-1$", "$-2$"],
    correct: 3,
    solution: "კენტი ფუნქციის ნულები წყვილ-წყვილადაა ($\\pm x_0$); კენტი რაოდენობა ($7$) ნიშნავს, რომ $0$-ც ნულია: $f(0) = 0$ (ზოგადად კენტი ფუნქციისთვის, თუ $0$ განსაზღვრის არეშია, $f(0) = -f(0)$).<br><br><strong>პასუხი:</strong> დ) $0$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "გამოთვალეთ $(\\frac{1}{\\sqrt[4]{a}-1} - \\frac{\\sqrt[4]{a}+1}{\\sqrt{a}}) \\div \\frac{1}{a - 2\\sqrt[4]{a^3} + \\sqrt{a}}$, თუ $a = \\sqrt{2}$.",
    options: ["$\\sqrt[8]{2} - 1$", "$1 - \\sqrt{2}$", "$\\sqrt[4]{2} + 1$", "$\\sqrt{2} - 1$", "$\\sqrt[6]{a} + 2$", "$2\\sqrt{2} - 0{,}5$"],
    correct: 0,
    solution: "$t = \\sqrt[4]{a}$: $\\dfrac{1}{t - 1} - \\dfrac{t + 1}{t^2} = \\dfrac{t^2 - (t^2 - 1)}{t^2(t - 1)} = \\dfrac{1}{t^2(t - 1)}$. $a - 2\\sqrt[4]{a^3} + \\sqrt{a} = t^2(t - 1)^2$.<br><br>შედეგი: $t - 1 = \\sqrt[8]{2} - 1$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt[8]{2} - 1$.",
    tags: [],
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //6
  {
    question: "იპოვეთ $x_n = 2n^2 - 19n + 5$ მიმდევრობის უმცირესი წევრი.",
    options: ["$-50$", "$-40$", "$-30$", "$-25$", "$-15$", "$-20$"],
    correct: 1,
    solution: "წვერო $n_0 = \\dfrac{19}{4} = 4{,}75$. $x_5 = 50 - 95 + 5 = -40$, $x_4 = -39$.<br><br><strong>პასუხი:</strong> ბ) $-40$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "იპოვეთ $y = \\frac{1}{2x+1}$ ფუნქციის შექცეული ფუნქცია.",
    options: ["$y = \\frac{1}{2x - 1}$", "$y = \\frac{x}{x+1}$", "$y = \\frac{x+2}{2x - 1}$", "$y = \\frac{1 - x}{2x}$", "$y = \\frac{x+1}{x - 1}$", "$y = \\frac{x+1}{2x}$"],
    correct: 3,
    solution: "$x = \\dfrac{1}{2y + 1}$ ⇒ $2y + 1 = \\dfrac{1}{x}$ ⇒ $y = \\dfrac{1 - x}{2x}$.<br><br><strong>პასუხი:</strong> დ) $y = \\frac{1 - x}{2x}$.",
    tags: [],
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "$\\sqrt[5]{x^2 \\sqrt[6]{x^{-13}}}$ =",
    options: ["$\\sqrt[30]{x^{-11}}$", "$x^{ - \\frac{1}{30}}$", "$\\\sqrt[30]{x^{-9}}$", "$x^{\\frac{1}{30}}$", "$\\sqrt[5]{x^{-11}}$", "$x^{-\\frac{3}{30}}$"],
    correct: 1,
    solution: "$x^2 \\cdot x^{-13/6} = x^{-1/6}$, მეხუთე ფესვი: $x^{-1/30}$.<br><br><strong>პასუხი:</strong> ბ) $x^{ - \\frac{1}{30}}$.",
    tags: [],
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "$11^{43}$-ის $7$-ზე გაყოფით მიღებული ნაშთია:",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 3,
    solution: "$11 \\equiv 4 \\pmod 7$, $4^3 = 64 \\equiv 1$. $43 = 3 \\cdot 14 + 1$, ამიტომ $4^{43} \\equiv 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "$y$-ის რა მნიშვნელობებისთვის იქნებიან $y^2 - 2y$, $3y + 5$, $4y + 13$ და $2y^2 - y + 25$ გამოსახულებათა მნიშვნელობები არითმეტიკული პროგრესიიის მომდევნო წევრები?",
    options: ["$7$", "$6$", "$8$", "$4$", "$3$", "$1$"],
    correct: 5,
    solution: "სხვაობები: $-y^2 + 5y + 5$, $y + 8$, $2y^2 - 5y + 12$ — ტოლი უნდა იყოს.<br><br>პირველი $=$ მეორე: $y^2 - 4y + 3 = 0$, $y = 1$ ან $3$. მესამე $=$ მეორე: $y^2 - 3y + 2 = 0$, $y = 1$ ან $2$. საერთო: $y = 1$.<br><br><strong>პასუხი:</strong> ვ) $1$.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  
  //11
  {
    question: "იპოვეთ არითმეტიკული პროგრესიიის პირველი ოცი წევრის ჯამი, თუ $a_5 + a_{10} + a_{12} + a_{15} = 50$",
    options: ["$150$", "$200$", "$250$", "$270$", "$300$", "$350$"],
    correct: 2,
    solution: "$a_5 + a_{10} + a_{12} + a_{15} = 4a_1 + 38d = 50$, ანუ $2a_1 + 19d = 25$.<br><br>$S_{20} = \\dfrac{20(2a_1 + 19d)}{2} = 10 \\cdot 25 = 250$.<br><br><strong>პასუხი:</strong> გ) $250$.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "იპოვეთ არითმეტიკული პროგრესიიის პირველი წევრი და სხვაობა, თუ პირველი $n$ წევრის საშუალო არითმეტიკული, $n$-ს ნებისმიერი მნიშვნელობისთვის, ამავე წევრთა რაოდენობის ტოლია.",
    options: ["$a_1 = 2; d = 2$", "$a_1 = 1; d = 2$", "$a_1 = 3; d = 1$", "$a_1 = 0{,}5; d = 3$", "$a_1 = -2; d = 1$", "$a_1 = 2; d = -1$"],
    correct: 1,
    solution: "$\\dfrac{S_n}{n} = n$, $S_n = n^2$: $a_1 = 1$, $a_2 = S_2 - S_1 = 3$, $d = 2$.<br><br><strong>პასუხი:</strong> ბ) $a_1 = 1; d = 2$.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog","statistics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "სამი რიცხვის ჯამი, რომლებიც გეომეტრიულ პროგრესიას ადგენენ, $26$-ის ტოლია. თუ ამ რიცხვებს დავუმატებთ შესაბამისად $1$-ს, $6$-ს და $3$-ს, მაშინ მიღებული რიცხვები შეადგენენ არითმეტიკულ პროგრესიას. იპოვეთ თავდაპირველი რიცხვების ნამრავლი.",
    options: ["$210$", "$212$", "$214$", "$216$", "$218$", "$224$"],
    correct: 3,
    solution: "$b, bq, bq^2$. არითმეტიკული: $2(bq + 6) = b + 1 + bq^2 + 3$, ანუ $b + bq^2 = 2bq + 8$. ჯამი: $3bq + 8 = 26$, $bq = 6$.<br><br>ნამრავლი: $b \\cdot bq \\cdot bq^2 = (bq)^3 = 216$.<br><br><strong>პასუხი:</strong> დ) $216$.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog","geometric-prog"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "იპოვეთ ალბათობა იმისა, რომ ორი კამათლის გაგორებისას მოსულ ქულათა ჯამი $8$-ის ტოლია.",
    options: ["$\\frac{2}{36}$", "$\\frac{3}{36}$", "$\\frac{4}{36}$", "$\\frac{5}{36}$", "$\\frac{6}{36}$", "$\\frac{7}{36}$"],
    correct: 3,
    solution: "ჯამი $8$: $(2;6), (3;5), (4;4), (5;3), (6;2)$ — $5$ შედეგი $36$-დან.<br><br><strong>პასუხი:</strong> დ) $\\frac{5}{36}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "$[-2;4]$ მონაკვეთზე შემთხვევით იღებენ ორ რიცხვს. რას უდრის იმის ალბათობა, რომ მათი ჯამი $1$-ზე ნაკლები იქნება?",
    options: ["$\\frac{1}{2}$", "$\\frac{25}{72}$", "$\\frac{5}{6}$", "$\\frac{25}{36}$", "$\\frac{7}{16}$", "$\\frac{5}{36}$"],
    correct: 1,
    solution: "$(x; y)$ თანაბრადაა განაწილებული $6 \\times 6$ კვადრატში (ფართობი $36$). $x + y < 1$ — სამკუთხედი წვეროებით $(-2; -2)$, $(-2; 3)$, $(3; -2)$, ფართობით $\\dfrac{25}{2}$.<br><br>$P = \\dfrac{25}{72}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{25}{72}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "მოცემულია $ABCDE$ წესიერი ხუთკუთხედი. ხუთკუთხედის შიგა არეში აღებულია $M$ წერტილი ისე, რომ $DEM$ სამკუთხედი ტოლგვერდაა. იპოვეთ $\\angle AMC$.",
    options: ["$120^{\\circ}$", "$130^{\\circ}$", "$135^{\\circ}$", "$160^{\\circ}$", "$168^{\\circ}$", "$175^{\\circ}$"],
    correct: 4,
    solution: "შიგა კუთხე $108°$. $EM = ED = EA$, $∠AEM = 48°$, ამიტომ $∠AME = 66°$; ანალოგიურად $∠CMD = 66°$.<br><br>$∠AMC = 360° - 66° - 60° - 66° = 168°$.<br><br><strong>პასუხი:</strong> ე) $168^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","regular-polygon"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "$ABC$ სამკუთხედის $B$ შიგა კუთხის ბისექტრისა $AC$ წრფეს $D$ წერტილში კვეთს. იპოვეთ $D$ წერტილის კოორდინატები, თუ $A(1;-5)$, $B(0;-2)$, $C(3;7)$.",
    options: ["$(-1; 2{,}3)$", "$(-2; 2{,}5)$", "$(1{,}5; -2)$", "$(3; 1{,}2)$", "$(1{,}5; 2{,}5)$", "$(0{,}8; -1{,}3)$"],
    correct: 2,
    solution: "$BA = \\sqrt{1 + 9} = \\sqrt{10}$, $BC = \\sqrt{9 + 81} = 3\\sqrt{10}$, ამიტომ $AD : DC = 1 : 3$.<br><br>$D = A + \\dfrac{1}{4}(C - A) = (1 + 0{,}5; -5 + 3) = (1{,}5; -2)$.<br><br><strong>პასუხი:</strong> გ) $(1{,}5; -2)$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "$ABCD$ ოთხკუთხედის დიაგონალები $O$ წერტილში იკვეთებიან ისე, რომ $AO:OC = 1:2$, $BO:OD = 4:3$. იპოვეთ $\\vec{CD}$, თუ $\\vec{OA} = \\vec{a}$, $\\vec{OB} = \\vec{b}$.",
    options: ["$2\\vec{a} - 0{,}75\\vec{b}$", "$2\\vec{a} + 0{,}5\\vec{b}$", "$\\vec{a} - 1{,}5\\vec{b}$", "$\\vec{a} + 0{,}8\\vec{b}$", "$4\\vec{a} - \\vec{b}$", "$-\\vec{a} + 2\\vec{b}$"],
    correct: 0,
    solution: "$\\vec{OC} = -2\\vec{a}$, $\\vec{OD} = -\\dfrac{3}{4}\\vec{b}$.<br><br>$\\vec{CD} = \\vec{OD} - \\vec{OC} = 2\\vec{a} - 0{,}75\\vec{b}$.<br><br><strong>პასუხი:</strong> ა) $2\\vec{a} - 0{,}75\\vec{b}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "იპოვეთ კუთხე $\\vec{m}$ და $\\vec{n}$ ვექტორებს შორის, თუ $(\\vec{m} + 3\\vec{n})(\\vec{m} - \\vec{n}) = 23$, $|\\vec{m}| = 5$, $|\\vec{n}| = 2$.",
    options: ["$0^{\\circ}$", "$20^{\\circ}$", "$30^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$90^{\\circ}$"],
    correct: 4,
    solution: "$m^2 + 2\\vec{m} \\cdot \\vec{n} - 3n^2 = 25 + 2\\vec{m} \\cdot \\vec{n} - 12 = 23$, $\\vec{m} \\cdot \\vec{n} = 5$.<br><br>$\\cos φ = \\dfrac{5}{5 \\cdot 2} = \\dfrac{1}{2}$, $φ = 60°$.<br><br><strong>პასუხი:</strong> ე) $60^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "ტრაპეციის დიაგონალები $3$-ის და $5$-ის ტოლია, ხოლო ფუძეთა შუა წერტილების შემაერთებელი მონაკვეთი $2$-ია. იპოვეთ ამ ტრაპეციის ფართობი.",
    options: ["$5$", "$6$", "$7$", "$6{,}5$", "$5{,}5$", "$4{,}5$"],
    correct: 1,
    solution: "ერთი დიაგონალი გადავიტანოთ მცირე ფუძის სიგრძით: მიიღება სამკუთხედი გვერდებით $3$, $5$ და $a + b$, რომლის ფართობი ტრაპეციისას უდრის, ხოლო $a + b$-ზე მედიანა $2$-ია (ფუძეების შუაწერტილების მონაკვეთი).<br><br>$4 \\cdot 4 = 2 \\cdot 9 + 2 \\cdot 25 - (a + b)^2$, $(a + b)^2 = 52$. $52 = 34 - 30\\cos γ$, $\\cos γ = -0{,}6$, $\\sin γ = 0{,}8$.<br><br>$S = \\dfrac{1}{2} \\cdot 3 \\cdot 5 \\cdot 0{,}8 = 6$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "$ABC$ ტოლგვერდა სამკუთხედის შიგნით მდებარე $M$ წერტილიდან $AC$ და $BC$ გვერდებამდე მანძილები შესაბამისად $1$-ის და $3$-ის ტოლია. იპოვეთ მანძილი $M$ წერტილიდან $AB$ გვერდამდე, თუ $AB = 4\\sqrt{3}$.",
    options: ["$1$", "$1{,}5$", "$2$", "$2{,}5$", "$3$", "$3{,}5$"],
    correct: 2,
    solution: "ტოლგვერდა სამკუთხედში შიგა წერტილიდან გვერდებამდე მანძილების ჯამი სიმაღლის ტოლია: $h = 4\\sqrt{3} \\cdot \\dfrac{\\sqrt{3}}{2} = 6$.<br><br>$6 - 1 - 3 = 2$.<br><br><strong>პასუხი:</strong> გ) $2$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "იპოვეთ ტოლფერდა ტრაპეციის ფართობი, თუ მისი ფუძეებია $25$სმ და $7$სმ, ხოლო დიაგონალი ფერდის მართობულია.",
    options: ["$186$სმ$²$", "$188$სმ$²$", "$190$სმ$²$", "$192$სმ$²$", "$194$სმ$²$", "$196$სმ$²$"],
    correct: 3,
    solution: "ფერდის გეგმილი $\\dfrac{25 - 7}{2} = 9$. $C$-დან სიმაღლის ფუძე $H$: $AH = 16$, $HD = 9$. მართკუთხა $ACD$-ში $CH^2 = 16 \\cdot 9$, $h = 12$.<br><br>$S = \\dfrac{25 + 7}{2} \\cdot 12 = 192$.<br><br><strong>პასუხი:</strong> დ) $192$სმ$²$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","isosceles"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "მართკუთხა ტრაპეციაში ჩახაზული წრეწირის რადიუსი $12$სმ-ია. დიდი ფერდი შეხების წერტილით იყოფა ორ მონაკვეთად, რომელთაგან დიდი $16$სმ-ია. იპოვეთ ტრაპეციის ფართობი.",
    options: ["$588$სმ$²$", "$560$სმ$²$", "$520$სმ$²$", "$565$სმ$²$", "$455$სმ$²$", "$445$სმ$²$"],
    correct: 0,
    solution: "ცენტრიდან დიდი ფერდი $90°$-ით ჩანს, ამიტომ შეხების მონაკვეთების ნამრავლი $r^2 = 144$: $16$ და $9$. მართი კუთხეების წვეროებიდან მხებები $12$-ია.<br><br>ფუძეები: $12 + 16 = 28$ და $12 + 9 = 21$, სიმაღლე $24$. $S = \\dfrac{49}{2} \\cdot 24 = 588$.<br><br><strong>პასუხი:</strong> ა) $588$სმ$²$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","divisibility","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "მოცემულია $(x - 1)^2 + (y - 1)^2 = 4$ წრეწირი. იპოვეთ იმ წრეწირის რადიუსი, რომელიც ეხება მოცემულ წრეწირს და რომლის ცენტრია $O_1(4;-3)$.",
    options: ["$1$", "$2{,}5$", "$3$", "$3{,}5$", "$4$", "$4{,}5$"],
    correct: 2,
    solution: "ცენტრი $(1; 1)$, $r = 2$. მანძილი $O_1$-მდე: $\\sqrt{9 + 16} = 5$. გარე შეხება: $R = 5 - 2 = 3$ (შიგა: $R = 7$).<br><br><strong>პასუხი:</strong> გ) $3$.",
    tags: [],
    area: "geometry",
    topics: [],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    question: "სამკუთხედში ჩახაზული წრეწირის რადიუსი $4$სმ-ია. შეხების წერტილი ერთ-ერთ გვერდს ყოფს $6$სმ და $8$სმ სიგრძის მონაკვეთებად. იპოვეთ დანარჩენი ორი გვერდის სიგრძეთა ჯამი.",
    options: ["$20$", "$22$", "$24$", "$25$", "$26$", "$28$"],
    correct: 5,
    solution: "მხებების სიგრძეები $6$, $8$, $z$; $p = 14 + z$. $S = rp = 4(14 + z)$, ჰერონით $S = \\sqrt{(14 + z) \\cdot 6 \\cdot 8 \\cdot z}$.<br><br>$16(14 + z) = 48z$, $z = 7$. გვერდები $13$ და $15$, ჯამი $28$.<br><br><strong>პასუხი:</strong> ვ) $28$.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
