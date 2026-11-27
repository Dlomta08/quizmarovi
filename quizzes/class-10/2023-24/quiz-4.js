quizData = [
// 1
{
  random: 1,
  intro: `
    <p><strong>ბილეთში ყველგან:</strong></p>
    <p>
      \\( P_n = n! \\quad A^k_n = \\frac{n!}{(n-k)!} \\quad C^k_n = \\frac{n!}{k!(n-k)!} \\)
    </p>
    <p>
      \\( \\vec{a} \\times \\vec{b} \\) – ვექტორული ნამრავლი<br>
      \\( \\vec{c} \\cdot \\vec{d} \\) – სკალარული ნამრავლი
    </p>
  `,
  question: "ბანქოს დასტაში $52$ ბარათია, რომელთაგან ზუსტად $13$ აგურია და ზუსტად $13$ გულია. იპოვეთ ალბათობა იმისა, რომ ამ დასტიდან შემთხვევით შერჩეულ $5$ ბარათში ზუსტად $2$ აგური და ზუსტად $3$ გული იქნება.",
  options: [
    "$\\frac{C_{13}^{2} \\cdot C_{13}^{3}}{C_{52}^{5}}$",
    "$\\frac{2! \\cdot 3! \\cdot 1!}{52!}$",
    "$\\frac{A_{13}^{2} \\cdot A_{13}^{3}}{A_{52}^{6}}$",
    "$\\frac{C_{13}^{2} \\cdot C_{13}^{3} \\cdot C_{26}^{1}}{C_{52}^{6}}$",
    "$\\frac{2! \\cdot 3! \\cdot 1!}{13! \\cdot 13! \\cdot 26!}$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 0,
  solution: "ხელსაყრელი შემთხვევები: $13$ აგურიდან $2$-ის არჩევა ($C_{13}^2$) და $13$ გულიდან $3$-ის არჩევა ($C_{13}^3$). ყველა შემთხვევა: $C_{52}^5$.<br><br>$P = \\dfrac{C_{13}^2 \\cdot C_{13}^3}{C_{52}^5}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{C_{13}^{2} \\cdot C_{13}^{3}}{C_{52}^{5}}$.",
  tags: ["probability", "combinatorics"],
  area: "prob-stats",
  topics: ["probability","combinatorics","dot-product"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "რამდენნაირად შეიძლება $K$, $M$, $R$, $V$ და $A$ ხუთი ასოს ისე გადანაცვლება, რომ პირველ ადგილზე $A$ ასო იყოს?",
  options: ["$18$", "$2 \\cdot C_5^2$", "$A_5^2$", "$20$", "$25$", "$P_4$"],
  correct: 5,
  solution: "$A$ პირველ ადგილზე ფიქსირებულია, დანარჩენი $4$ ასო ნებისმიერად გადანაცვლდება: $4! = P_4 = 24$.<br><br><strong>პასუხი:</strong> ვ) $P_4$.",
  tags: ["permutation", "letters"],
  area: "prob-stats",
  topics: ["combinatorics"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 3
{
  question: "რამდენი ხუთნიშნა ნატურალური რიცხვი არსებობს, რომლის პირველი სამი ციფრი განსხვავებული კენტი ციფრებია, ბოლო ორი ციფრი კი − განსხვავებული ლუწი ციფრებია?",
  options: [
    "$4 \\cdot 5^4$",
    "$5^5$",
    "$A_5^3 \\cdot A_5^2$",
    "$1500$",
    "$P_3 \\cdot P_2$",
    "$90000 - C_5^3 \\cdot C_5^2$"
  ],
  correct: 2,
  solution: "კენტი ციფრი $5$-ია: პირველი სამი ადგილისთვის — $A_5^3$ (პირველი ციფრი $0$ ვერ იქნება, მაგრამ $0$ ლუწია). ლუწი ციფრიც $5$-ია ($0, 2, 4, 6, 8$): ბოლო ორისთვის — $A_5^2$.<br><br><strong>პასუხი:</strong> გ) $A_5^3 \\cdot A_5^2$.",
  tags: ["number", "counting"],
  area: "algebra",
  topics: ["function-props","combinatorics"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "მართკუთხა საკოორდინატო სივრცის $A(-1; 0; 3)$, $B(2; -3; 0)$ და $C(0; 1; -2)$ წერტილები დაალაგეთ საკოორდინატო სათავემდე დაშორების ზრდის მიხედვით.",
  options: ["$A, B, C$", "$A, C, B$", "$B, A, C$", "$B, C, A$", "$C, A, B$", "$C, B, A$"],
  correct: 4,
  solution: "$|OA|^2 = 1 + 0 + 9 = 10$, $|OB|^2 = 4 + 9 + 0 = 13$, $|OC|^2 = 0 + 1 + 4 = 5$.<br><br>რიგი: $C, A, B$.<br><br><strong>პასუხი:</strong> ე) $C, A, B$.",
  tags: ["geometry", "distance"],
  area: "algebra",
  topics: ["numeric-ineq"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 5
{
  question: "მართკუთხა საკოორდინატო სიბრტყის $A(1; 1)$, $B(1; 2)$ და $C(2; 1)$ წერტილები საკოორდინატო სათავის მიმართ $k = 2$ კოეფიციენტით ჰომოთეტიისას შესაბამისად $A_1$, $B_1$ და $C_1$ წერტილებში აისახებიან. იპოვეთ $A_1B_1C_1$ სამკუთხედის ფართობი.",
  options: ["$8$", "$4$", "$0{,}5$", "$2$", "$1$", "$0{,}25$"],
  correct: 3,
  solution: "$ABC$ მართკუთხაა კათეტებით $1$ და $1$, ფართობი $\\dfrac{1}{2}$.<br><br>$k = 2$ ჰომოთეტია ფართობს $k^2 = 4$-ჯერ ზრდის: $2$.<br><br><strong>პასუხი:</strong> დ) $2$.",
  tags: ["geometry", "homothety"],
  area: "geometry",
  topics: ["similar-figures","combinatorics","line-circle-eq"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "ჩამოთვლილთაგან რომელია $\\sqrt{x} \\geq x$ და $\\sqrt{x} \\leq x$ უტოლობათა ამონახსნთა სიმრავლეების თანაკვეთა?",
  options: ["\∅", "$\\mathbb{R} \\setminus \\{0\\}$", "$\\{0; -2\\}$", "$\\{0; -1\\}$", "$\\{0; 2\\}$", "$\\{0; 1\\}$"],
  correct: 5,
  solution: "$x \\geq 0$. $\\sqrt{x} \\geq x$ ⟺ $x \\in [0; 1]$; $\\sqrt{x} \\leq x$ ⟺ $x = 0$ ან $x \\geq 1$.<br><br>თანაკვეთა: $\\{0; 1\\}$.<br><br><strong>პასუხი:</strong> ვ) $\\{0; 1\\}$.",
  tags: ["inequality", "intersection"],
  area: "algebra",
  topics: ["sets"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "სალომემ და დათომ სტანდარტული კამათელი თითოჯერ გააგორეს და ცნობილია, რომ სალომეს კამათელზე მეტი რიცხვი დაჯდა. იპოვეთ ალბათობა იმისა, რომ სალომეს კამათელზე დაჯდა $6$.",
  options: ["$\\frac{4}{5}$", "$\\frac{3}{5}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$", "$1$"],
  correct: 4,
  solution: "$36$ შედეგიდან $6$-ში რიცხვები ტოლია, დანარჩენი $30$-დან ნახევარში — $15$-ში — სალომეს რიცხვია მეტი.<br><br>მათგან სალომეს $6$ ჯდება $5$ შემთხვევაში (დათოს $1$–$5$): $\\dfrac{5}{15} = \\dfrac{1}{3}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{1}{3}$.",
  tags: ["probability", "dice"],
  area: "prob-stats",
  topics: ["probability"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "რამდენნაირად შეუძლია $50$ ადამიანს $30$ ერთნაირი ოქროს მონეტის განაწილება ისე, რომ თითოეულს $0$ ან $1$ მონეტა შეხვდეს?",
  options: ["$A_{50}^{30}$", "$C_{50}^{30}$", "$\\frac{50!}{30!}$", "$A_{49}^{29}$", "$C_{49}^{29}$", "$\\frac{49!}{29!}$"],
  correct: 1,
  solution: "მონეტები ერთნაირია, ამიტომ საკმარისია ავირჩიოთ, რომელ $30$ ადამიანს შეხვდება მონეტა: $C_{50}^{30}$.<br><br><strong>პასუხი:</strong> ბ) $C_{50}^{30}$.",
  tags: ["combinatorics", "distribution"],
  area: "prob-stats",
  topics: ["combinatorics","probability"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "ჩამოთვლილთაგან რომელი ფუნქციის გრაფიკი აისახება თავის თავში $\\vec{a}(1; 2)$ ვექტორის გასწვრივ პარალელური გადატანისას?",
  options: ["$y = -x$", "$y = -2$", "$y = 2x + 1$", "$y = -x - 2$", "$y = 3$", "$y = x + 2$"],
  correct: 2,
  solution: "გრაფიკი თავის თავში აისახება, თუ ის წრფეა, რომელიც $\\vec{a}(1; 2)$-ის პარალელურია, ანუ კუთხური კოეფიციენტი $2$-ია.<br><br>ჩამოთვლილთაგან — $y = 2x + 1$.<br><br><strong>პასუხი:</strong> გ) $y = 2x + 1$.",
  tags: ["transformation", "function"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 1,
  type: ["graph"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "მოცემულია $\\vec{a}(1; 1; 1)$, $\\vec{b}(1; 1; 2)$ და $\\vec{c}(3; 1; 2)$ ვექტორები. იპოვეთ $(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}$.",
  options: ["$-5$", "$4$", "$-3$", "$2$", "$-1$", "$0$"],
  correct: 3,
  solution: "$\\vec{a} \\times \\vec{b} = (1 \\cdot 2 - 1 \\cdot 1;\\ 1 \\cdot 1 - 1 \\cdot 2;\\ 1 \\cdot 1 - 1 \\cdot 1) = (1; -1; 0)$.<br><br>$(1; -1; 0) \\cdot (3; 1; 2) = 3 - 1 + 0 = 2$.<br><br><strong>პასუხი:</strong> დ) $2$.",
  tags: ["vector", "crossdot"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "იპოვეთ დადებითი $x$ რიცხვი, თუ $(3 + 2x)^{25}$ ბინომის განაშალის შუა ორი წევრი ერთმანეთის ტოლია.",
  options: ["$2$", "$\\frac{3}{2}$", "$\\frac{4}{3}$", "$1$", "$\\frac{3}{4}$", "$\\frac{1}{2}$"],
  correct: 1,
  solution: "განაშალს $26$ წევრი აქვს, შუა ორია $C_{25}^{12}3^{13}(2x)^{12}$ და $C_{25}^{13}3^{12}(2x)^{13}$.<br><br>$C_{25}^{12} = C_{25}^{13}$, ამიტომ ტოლობიდან $3 = 2x$, $x = \\dfrac{3}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{3}{2}$.",
  tags: ["binomial", "algebra"],
  area: "prob-stats",
  topics: ["binomial"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "ალბათობები იმისა, რომ ევროპის ჩემპიონატის ჯგუფურ ეტაპზე საქართველო ჯგუფში გავა პირველ, მეორე, მესამე და მეოთხე ადგილზე შესაბამისად $0{,}3$, $0{,}4$, $0{,}2$-ისა და $0{,}1$-ის ტოლია. ჯგუფში პირველ ან მეორე ადგილზე გასვლის შემთხვევაში საქართველო აუცილებლად ითამაშებს მეორე ეტაპზე, მესამე ადგილზე გასვლის შემთხვევაში $0{,}8$ ალბათობით ითამაშებს მეორე ეტაპზე, ხოლო მეოთხე ადგილზე გასვლის შემთხვევაში აუცილებლად ვერ ითამაშებს მეორე ეტაპზე. იპოვეთ ალბათობა იმისა, რომ საქართველო ითამაშებს მეორე ეტაპზე.",
  options: ["$0{,}78$", "$0{,}81$", "$0{,}86$", "$0{,}89$", "$0{,}91$", "$0{,}99$"],
  correct: 2,
  solution: "სრული ალბათობის ფორმულით: $0{,}3 \\cdot 1 + 0{,}4 \\cdot 1 + 0{,}2 \\cdot 0{,}8 + 0{,}1 \\cdot 0 = 0{,}86$.<br><br><strong>პასუხი:</strong> გ) $0{,}86$.",
  tags: ["probability"],
  area: "prob-stats",
  topics: ["probability"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 13
{
  question: "იპოვეთ $3x + 4y$ გამოსახულების მაქსიმალური შესაძლო მნიშვნელობა, თუ ცნობილია, რომ სრულდება $x + 2y \\leq 15$ და $3x + y \\leq 20$ პირობები.",
  options: ["$35$", "$30$", "$28$", "$40$", "$42$", "$36$"],
  correct: 0,
  solution: "$3x + 4y = \\dfrac{9}{5}(x + 2y) + \\dfrac{2}{5}(3x + y) \\leq \\dfrac{9}{5} \\cdot 15 + \\dfrac{2}{5} \\cdot 20 = 35$.<br><br>ტოლობა, როცა ორივე პირობა ტოლობად სრულდება: $x = 5$, $y = 5$.<br><br><strong>პასუხი:</strong> ა) $35$.",
  tags: ["inequality", "optimization"],
  area: "algebra",
  topics: ["max-min","linear-ineq"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "$k$ და $m$ არანულოვანი პარამეტრებია. ჩამოთვლილთაგან რომელი ფუნქციის გრაფიკია $y = kx + m$ ფუნქციის გრაფიკის სიმეტრიული საკოორდინატო სათავის მიმართ?",
  options: ["$y = kx + m$", "$y = kx - m$", "$y = kx$", "$y = -kx + m$", "$y = -kx - m$", "$y = -kx$"],
  correct: 1,
  solution: "სათავის მიმართ სიმეტრია $(x; y)$-ს გადაიყვანს $(-x; -y)$-ში: $-y = -kx + m$, ანუ $y = kx - m$.<br><br><strong>პასუხი:</strong> ბ) $y = kx - m$.",
  tags: ["geometry", "reflection"],
  area: "algebra",
  topics: ["graph-transform"],
  grade: 10,
  difficulty: 2,
  type: ["graph"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "$\\vec{a}$ და $\\vec{b}$ ვექტორების ვექტორული ნამრავლის სიგრძე $6$-ის ტოლია. იპოვეთ $(\\vec{a} + 2\\vec{b})$ და $(3\\vec{a} + 4\\vec{b})$ ვექტორების ვექტორული ნამრავლის სიგრძე.",
  options: ["$9$", "$18$", "$12$", "$4$", "$3$", "$15$"],
  correct: 2,
  solution: "$(\\vec{a} + 2\\vec{b}) \\times (3\\vec{a} + 4\\vec{b}) = 4\\,\\vec{a} \\times \\vec{b} + 6\\,\\vec{b} \\times \\vec{a} = -2\\,\\vec{a} \\times \\vec{b}$ (რადგან $\\vec{a} \\times \\vec{a} = \\vec{0}$, $\\vec{b} \\times \\vec{a} = -\\vec{a} \\times \\vec{b}$).<br><br>სიგრძე: $2 \\cdot 6 = 12$.<br><br><strong>პასუხი:</strong> გ) $12$.",
  tags: ["vector", "crossproduct"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "ჩამოთვლილთაგან რომელია $\\sqrt{x^2 + x - 12} < x - 2$ უტოლობის ამონახსნი?",
  options: ["$\\pi$", "$2{,}8$", "$2{,}9$", "$3{,}3$", "$2 + \\sqrt{3}$", "$2\\sqrt{3}$"],
  correct: 0,
  solution: "საჭიროა $x - 2 > 0$ და $x^2 + x - 12 \\geq 0$, ანუ $x \\geq 3$. კვადრატში აყვანით: $x^2 + x - 12 < x^2 - 4x + 4$, $x < 3{,}2$.<br><br>ამონახსნი: $[3; 3{,}2)$. ჩამოთვლილთაგან მასში მხოლოდ $\\pi \\approx 3{,}14$ ხვდება.<br><br><strong>პასუხი:</strong> ა) $\\pi$.",
  tags: ["inequality", "radicals"],
  area: "algebra",
  topics: ["square-roots","quadratic-ineq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 17
{
  question: "რომელ ტრიგონომეტრიულ მეოთხედებშია $\\frac{\\tan x}{1 + \\tan x} > 2$ უტოლობის ყველა ამონახსნი?",
  options: ["I და II", "I და III", "I და IV", "II და III", "II და IV", "III და IV"],
  correct: 4,
  solution: "$t = \\text{tg}\\,x$: $\\dfrac{t}{1 + t} - 2 > 0$ ⟺ $\\dfrac{-t - 2}{1 + t} > 0$ ⟺ $-2 < t < -1$.<br><br>ტანგენსი უარყოფითია II და IV მეოთხედებში.<br><br><strong>პასუხი:</strong> ე) II და IV.",
  tags: ["trigonometry", "inequality"],
  area: "algebra",
  topics: ["trig-ineq","interval-method"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "$(a + b)^{10}$ ბინომის განაშალი ($11$-წევრი) გაამრავლეს $a + b$ ორწევრზე. მიღებულ $22$ ერთწევრში მსგავსი წევრების დაჯგუფებისას, ჩამოთვლილთაგან რომელი ორის დაჯგუფებისას მიიღება $C_{11}^{7} a^7b^4$ წევრი?",
  options: [
    "$C_{10}^{6} a^7b^4 + C_{10}^{7} a^7b^4$",
    "$C_{10}^{7} a^7b^4 + C_{10}^{8} a^7b^4$",
    "$C_{10}^{8} a^7b^4 + C_{10}^{9} a^7b^4$",
    "$C_{10}^{5} a^7b^4 + C_{10}^{6} a^7b^4$",
    "$C_{10}^{5} a^7b^4 + C_{10}^{7} a^7b^4$",
    "$C_{10}^{3} a^7b^4 + C_{10}^{7} a^7b^4$"
  ],
  correct: 0,
  solution: "$a^7b^4$ მიიღება $a \\cdot C_{10}^4a^6b^4$-დან და $b \\cdot C_{10}^3a^7b^3$-დან. $C_{10}^4 = C_{10}^6$, $C_{10}^3 = C_{10}^7$.<br><br>$C_{10}^6 + C_{10}^7 = C_{11}^7$.<br><br><strong>პასუხი:</strong> ა) $C_{10}^{6} a^7b^4 + C_{10}^{7} a^7b^4$.",
  tags: ["binomial", "algebra"],
  area: "prob-stats",
  topics: ["binomial","combinatorics"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "იპოვეთ $k$ პარამეტრის მნიშვნელობა, თუ $\\vec{a}(k; 1; 2)$, $\\vec{b}(3; 2; 1)$ და $\\vec{c}(1; 1; 0)$ ვექტორები კომპლანარულია.",
  options: ["$-3$", "$3$", "$-2$", "$2$", "$-1$", "$1$"],
  correct: 1,
  solution: "კომპლანარულობა ნიშნავს, რომ შერეული ნამრავლი ნულია: $\\begin{vmatrix} k & 1 & 2 \\\\ 3 & 2 & 1 \\\\ 1 & 1 & 0 \\end{vmatrix} = k(0 - 1) - 1(0 - 1) + 2(3 - 2) = 3 - k$.<br><br>$k = 3$.<br><br><strong>პასუხი:</strong> ბ) $3$.",
  tags: ["vector", "coplanar"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["parameter","vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "მართკუთხა საკოორდინატო სივრცეში მოცემულია $ABCD A_1B_1C_1D_1$ პარალელეპიპედი. მისი ოთხი წვეროს კოორდინატებია: $A(1; 1; 2)$, $B(2; 5; 4)$, $D(6; 3; 3)$, $A_1(4; 4; 7)$. იპოვეთ $D_1$ წვეროს კოორდინატები.",
  options: ["$D_1(6; 9; 8)$", "$D_1(6; 8; 9)$", "$D_1(8; 9; 6)$", "$D_1(8; 6; 9)$", "$D_1(9; 8; 6)$", "$D_1(9; 6; 8)$"],
  correct: 5,
  solution: "$\\vec{DD_1} = \\vec{AA_1} = (3; 3; 5)$.<br><br>$D_1 = (6 + 3; 3 + 3; 3 + 5) = (9; 6; 8)$.<br><br><strong>პასუხი:</strong> ვ) $D_1(9; 6; 8)$.",
  tags: ["3D", "coordinates"],
  area: "prob-stats",
  topics: ["combinatorics","prism"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "ჩამოთვლილთაგან რომელი უტოლობის ამონახსნია $x \\in \\left(\\frac{\\pi k}{2}; \\frac{\\pi}{4} + \\frac{\\pi k}{2}\\right),\\ k \\in \\mathbb{Z}$?",
  options: ["$\\tan^3x < \\tan x$", "$\\sin^2x < \\frac{1}{2}$", "$\\cos^2x > \\frac{1}{2}$", "$\\tan x < 1$", "$|\\sin x| > |\\cos x|$", "$\\sin x > \\cos x$"],
  correct: 0,
  solution: "$\\text{tg}^3x < \\text{tg}\\,x$ ⟺ $\\text{tg}\\,x(\\text{tg}^2x - 1) < 0$ ⟺ $0 < \\text{tg}\\,x < 1$ ან $\\text{tg}\\,x < -1$.<br><br>ეს იძლევა $\\left(\\pi k; \\dfrac{\\pi}{4} + \\pi k\\right)$ და $\\left(\\dfrac{\\pi}{2} + \\pi k; \\dfrac{3\\pi}{4} + \\pi k\\right)$, რაც ერთად არის $\\left(\\dfrac{\\pi k}{2}; \\dfrac{\\pi}{4} + \\dfrac{\\pi k}{2}\\right)$.<br><br><strong>პასუხი:</strong> ა) $\\tan^3x < \\tan x$.",
  tags: ["trig", "intervals"],
  area: "algebra",
  topics: ["linear-ineq"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "გვაქვს ათი მონეტა. მათგან ხუთი ჩვეულებრივია, მათ ერთ მხარეზე საფასურია, მეორე მხარეზე − გერბი. დანარჩენი ხუთი ყალბი მონეტიდან სამის ორივე მხარეზე საფასურია და ორის ორივე მხარეზე გერბი. ეს ათი მონეტა აურიეს, შეარჩიეს შემთხვევით ერთი მონეტა, ააგდეს და საფასურზე დაჯდა. იპოვეთ ალბათობა იმისა, რომ ამ მონეტის მეორე გვერდზეც საფასური იქნება.",
  options: ["$\\frac{2}{10}$", "$\\frac{4}{11}$", "$\\frac{7}{10}$", "$\\frac{6}{11}$", "$\\frac{5}{8}$", "$\\frac{6}{8}$"],
  correct: 3,
  solution: "ყველა $20$ მხარე თანაბრად სავარაუდოა. საფასურიანი მხარეა $5 + 2 \\cdot 3 = 11$.<br><br>მათგან $6$ ყალბ მონეტას ეკუთვნის, რომლის მეორე მხარეც საფასურია: $\\dfrac{6}{11}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{6}{11}$.",
  tags: ["probability"],
  area: "prob-stats",
  topics: ["probability"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "$|x| + |y| < a$ უტოლობის ისეთ $(x; y)$ ამონახსნთა რაოდენობა, რომელთაგან $x$-იცა და $y$-იც მთელი რიცხვია არის $K$. ნებისმიერი $2$-ზე მეტი $a$ პარამეტრისათვის $K$ აუცილებლად არის … (იგულისხმება, რომ $(5;7)$ და $(7;5)$ ამონახსნთა სხვადასხვა წყვილია)",
  options: ["ლუწი", "მარტივი", "შედგენილი", "ნატურალური რიცხვის კვადრატი", "$5$-ის ჯერადი ნატურალური რიცხვი", "$4$-ის ჯერადის მომდევნო ნატურალური რიცხვი"],
  correct: 5,
  solution: "ვთქვათ, $n$ არის $a$-ზე ნაკლები უდიდესი მთელი. $|x| + |y| = 0$-ს $1$ ამონახსნი აქვს, ხოლო $|x| + |y| = j$-ს ($j \\geq 1$) — $4j$.<br><br>$K = 1 + 4(1 + 2 + \\ldots + n) = 1 + 2n(n + 1)$. $n(n + 1)$ ლუწია, ამიტომ $K = 4m + 1$.<br><br><strong>პასუხი:</strong> ვ) $4$-ის ჯერადის მომდევნო ნატურალური რიცხვი.",
  tags: ["absolute", "counting"],
  area: "algebra",
  topics: ["linear-ineq"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "რომელი ფუნქციის გრაფიკის წერტილებში გადაიყვანს საკოორდინატო სათავის გარშემო საათის ისრის მოძრაობის მიმართულებით $90^{\\circ}$-იანი კუთხით მობრუნება $y = \\sqrt{x}$ და $y = -\\sqrt{x}$ ფუნქციების გრაფიკების წერტილთა ერთობლიობას?",
  options: [
    "$y = -x^2 - 14x - 51$",
    "$y = -x^2 - 14x - 50$",
    "$y = -x^2 - 12x - 39$",
    "$y = -x^2 - 12x - 37$",
    "$y = -x^2 - 12x - 38$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 5,
  solution: "ორივე გრაფიკი ერთად არის $x = y^2$ წირი, ანუ წერტილები $(t^2; t)$. საათის ისრის მიმართულებით $90^\\circ$-ით მობრუნება $(x; y)$-ს გადაიყვანს $(y; -x)$-ში: $(t; -t^2)$.<br><br>მიიღება $y = -x^2$, რაც ჩამოთვლილთაგან არცერთს არ ემთხვევა.<br><br><strong>პასუხი:</strong> ვ) ყველა წინა პასუხი მცდარია.",
  tags: ["function", "rotation"],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 3,
  type: ["graph"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "$SABCD$ პირამიდის $ABCD$ ფუძე ტრაპეციაა, რომლის $BC$ და $AD$ ფუძეების სიგრძეები ისე შეეფარდება ერთმანეთს, როგორც $3:5$. $\\vec{SA} = \\vec{a}$, $\\vec{SB} = \\vec{b}$, $\\vec{SC} = \\vec{c}$ და $\\vec{SD} = \\vec{d}$ ვექტორებისთვის ჩამოთვლილთაგან რომელი ტოლობაა აუცილებლად ჭეშმარიტი?",
  options: [
    "$(\\vec{a} - \\vec{c}) \\cdot (\\vec{b} - \\vec{d}) = 0$",
    "$\\vec{a} - \\vec{c} = \\frac{3}{5}(\\vec{b} - \\vec{d})$",
    "$\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d} = \\vec{0}$",
    "$\\vec{a} + \\vec{c} = \\frac{3}{5}(\\vec{b} + \\vec{d})$",
    "$3\\vec{a} + 5\\vec{c} = 3\\vec{d} + 5\\vec{b}$",
    "$(\\vec{a} + \\vec{c}) \\cdot (\\vec{b} + \\vec{d}) = |\\vec{a} + \\vec{c}| \\cdot |\\vec{b} + \\vec{d}|$"
  ],
  correct: 4,
  solution: "$BC \\parallel AD$ და $BC = \\dfrac{3}{5}AD$, ამიტომ $\\vec{BC} = \\dfrac{3}{5}\\vec{AD}$: $5(\\vec{c} - \\vec{b}) = 3(\\vec{d} - \\vec{a})$.<br><br>$3\\vec{a} + 5\\vec{c} = 3\\vec{d} + 5\\vec{b}$.<br><br><strong>პასუხი:</strong> ე) $3\\vec{a} + 5\\vec{c} = 3\\vec{d} + 5\\vec{b}$.",
  tags: ["vector", "geometry"],
  area: "geometry",
  topics: ["vectors","trapezoid","pyramid"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
