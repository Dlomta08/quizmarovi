quizData = [
  //1
  {
    question: "$(2x+3)^{13}$ ნიუტონის ბინომის განაშალში შუა ორი წევრი ერთმანეთის ტოლია. იპოვეთ $x$.",
    options: ["$2$", "$2{,}25$", "$1{,}5$", "$1$", "$3$", "$1{,}75$"],
    tags: [],
    correct: 2,
    area: "prob-stats",
    topics: ["binomial"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "ვახო და დიმა თამაშობენ: $36$ ბანქოიან დასტას ინაწილებენ თანაბრად. მოგებულია ის, ვისაც მეტი ტუზი აღმოაჩნდება. იპოვეთ ალბათობა იმისა, რომ თამაში დამთავრდება ფრედ.",
    options: ["$\\frac{C_{4}^{2}\\cdot C_{32}^{16}}{C_{36}^{18}}$", "$\\frac{1}{2}$", "$\\frac{C_{4}^{2}}{C_{36}^{18}}+\\frac{C_{32}^{16}}{C_{36}^{18}}$", "$\\frac{2!}{4!}$", "$\\frac{C_{4}^{2}}{36!}$", "$\\frac{C_{4}^{2}}{C_{32}^{16}}$"],
    tags: [],
    correct: 0,
    area: "prob-stats",
    topics: ["probability","combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე განხილულია არე, რომლის წერტილებიც აკმაყოფილებენ $x^2+y^2\\ge9$; $0\\le x\\le5$; $0\\le y\\le5$; $x+y\\le7$ პირობებს. იპოვეთ ამ არეში მდებარე ყველა $(x;y)$ კოორდინატებიანი წერტილებისათვის $3x+2y$ გამოსახულების მაქსიმალური მნიშვნელობა.",
    options: ["$15$", "$16$", "$17$", "$18$", "$19$", "$20$"],
    tags: [],
    correct: 4,
    area: "geometry",
    topics: ["line-circle-eq","max-min"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "მართკუთხა საკოორდინატო სივრცის ჩამოთვლილთაგან რომელი წერტილი მდებარეობს $O(0;0;0)$, $M(1;1;2)$ და $N(1;2;2)$ წერტილებზე გამავალ სიბრტყეზე?",
    options: ["$A(1;2;3)$", "$B(2;3;4)$", "$C(3;4;5)$", "$D(4;5;6)$", "$E(1;3;5)$", "$F(2;4;6)$"],
    tags: [],
    correct: 1,
    area: "geometry",
    topics: [],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "მართკუთხა საკოორდინატო სივრცეში მოცემულია სამი $\\vec{i}(1;0;0)$, $\\vec{j}(0;1;0)$ და $\\vec{k}(0;0;1)$ ვექტორი. იპოვეთ კუთხე $\\vec{i}\\times\\vec{j}$ და $\\vec{i}\\times\\vec{k}$ ვექტორებს შორის.",
    options: ["$\\arccos 0{,}2$", "$\\arccos 0{,}25$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
    tags: [],
    correct: 5,
    area: "geometry",
    topics: ["vectors","inverse-trig"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "$a$ პარამეტრის რომელი მნიშვნელობებისათვის ექნება $\\sqrt{2\\sin x-a}=a$ განტოლებას ამონახსნი? $a\\in$?",
    options: ["$(-\\infty;1]$", "$[0;1]$", "$[-2;1]$", "$(-\\infty;-2]$", "$[0; +\\infty]$", "$\\mathbb{R}$"],
    tags: [],
    correct: 1,
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "ამოხსენით $\\begin{cases}3\\sin x+4\\sin y=6\\\\4\\cos x+3\\cos y=6\\end{cases}$ განტოლებათა სისტემა ($k,p\\in\\mathbb{Z}$).",
    options: ["$(\\operatorname{arctg} \\frac{3}{4}+\\pi k; \\operatorname{arcctg} \\frac{3}{4}+\\pi p)$", "$(\\pm\\arccos \\frac{2}{3}+2\\pi k; (-1)^{k}\\arcsin \\frac{2}{3}+\\pi p)$", "$(\\pm\\arccos \\frac{2}{3}+2\\pi k; \\pm\\frac{\\pi}{3}+2\\pi p)$", "$((-1)^{k}\\frac{\\pi}{6}+\\pi k; (-1)^{k}\\arcsin \\frac{2}{3}+\\pi p)$", "$((-1)^{k}\\frac{\\pi}{6}+\\pi k; \\pm\\frac{\\pi}{3}+2\\pi p)$", "ამ სისტემას ამონახსნი არ აქვს"],
    tags: [],
    correct: 5,
    area: "algebra",
    topics: ["trig-eq","linear-systems","inverse-trig"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "თითოეულ შეხვედრაში ტოჩინოშინის მოგების ალბათობა არის $0{,}8$. იპოვეთ ალბათობა იმისა, რომ ტოჩინოშინი $15$ შეხვედრიდან ზუსტად $12$ მოგებას დააგროვებს.",
    options: ["$\\frac{3^{14}\\cdot5\\cdot7}{2^{30}}$", "$(\\frac{1}{5})^{3}\\cdot(\\frac{4}{5})^{12}$", "$C_{15}^{12}\\cdot(\\frac{4}{5})^{12}$", "$\\frac{2^{24}\\cdot7\\cdot13}{5^{14}}$", "$1$", "$C_{15}^{3}\\cdot(\\frac{1}{5})^{3}$"],
    tags: [],
    correct: 3,
    area: "prob-stats",
    topics: ["probability","combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "$MABCD$ წესიერი ოთხკუთხა პირამიდის სიმაღლის სიგრძეა $2$, $ABCD$ ფუძის გვერდის სიგრძე კი — $4$. $MC$ წიბოს შუაწერტილია $K$. იპოვეთ $AK$ და $BD$ წრფეებს შორის კუთხის კოსინუსი.",
    options: ["$\\frac{1}{\\sqrt{57}}$", "$\\frac{5}{\\sqrt{38}}$", "$\\frac{\\sqrt{3}}{\\sqrt{19}}$", "$\\frac{4}{\\sqrt{19}}$", "$\\frac{\\sqrt{3}}{2\\sqrt{19}}$", "$0$"],
    tags: [],
    correct: 5,
    area: "solid",
    topics: ["pyramid"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე განიხილეს $f$ გარდაქმნა: მობრუნება $O(0;0)$ წერტილის მიმართ საათის ისრის საწინააღმდეგო მიმართულებით $240^\\circ$-ით. შემდეგ განიხილეს $g$ გარდაქმნა: ღერძული სიმეტრია $Oy$ ღერძის მიმართ. რა კოორდინატებიან წერტილში გადავა $K(\\sqrt{3};-1)$ წერტილი ამ $g \\circ f$ კომპოზიციის შედეგად?",
    options: ["$(\\sqrt{3};0)$", "$(-\\sqrt{3};0)$", "$(-\\sqrt{3};1)$", "$(-\\sqrt{3};-1)$", "$(\\sqrt{3};-1)$", "$(\\sqrt{3};1)$"],
    tags: [],
    correct: 4,
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "აგორებენ კამათელს. შემდეგი ოთხი ხდომილობიდან — $A$: გაგორდა $1$, $2$ ან $3$; $B$: გაგორდა $1$ ან $4$; $C$: გაგორდა $1$, $4$ ან $6$; $D$: გაგორდა $2$ ან $3$ — რომელი ორია დამოუკიდებელი (თანაკვეთის ალბათობა ტოლია ალბათობების ნამრავლის)?",
    options: ["$A$ და $B$", "$A$ და $C$", "$A$ და $D$", "$B$ და $C$", "$B$ და $D$", "$C$ და $D$"],
    tags: [],
    correct: 0,
    area: "prob-stats",
    topics: ["probability","sets"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "რამდენი $x$ რიცხვი არსებობს, რომელთათვისაც სრულდება $\\cos 7x=1$ ტოლობა, თუ $x\\in(0;2\\pi)$?",
    options: ["$12$", "$7$", "$10$", "$9$", "$6$", "$5$"],
    tags: [],
    correct: 4,
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "ყუთში მოთავსებულია $5$ თეთრი და $10$ შავი ბურთი. ყუთში ჩაუხედავად ვიღებთ შემთხვევით $3$ ბურთს. რა არის ალბათობა იმისა, რომ ამოღებულ ბურთებს შორის $1$ თეთრი და $2$ შავი აღმოჩნდება?",
    options: ["$\\frac{1}{25}$", "$\\frac{1}{5}$", "$\\frac{45}{91}$", "$1$", "$\\frac{6}{13}$", "$\\frac{100}{199}$"],
    tags: [],
    correct: 2,
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე განიხილეს ჰომოთეტია $O(0;0)$ წერტილის მიმართ $k=3$ კოეფიციენტით. რომელი ფუნქციის გრაფიკში აისახება $y=x^{2}+1$ ფუნქციის გრაფიკი ამ გარდაქმნის შედეგად?",
    options: ["$y=x^{2}+3$", "$y=4x^{2}+3$", "$y=x^{2}+2x+3$", "$y=\\frac{1}{3}x^{2}+3$", "$y=3x^{2}+1$", "$y=x^{2}-2x+3$"],
    tags: [],
    correct: 3,
    area: "geometry",
    topics: ["similar-figures","line-circle-eq","quadratic-func"],
    grade: 10,
    difficulty: 2,
    type: ["graph"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "არანულოვანი სივრცული $\\vec{a}$ და $\\vec{b}$ ვექტორებისათვის სრულდება $\\lvert \\vec{a}+\\vec{b}\\rvert<\\lvert \\vec{a}-\\vec{b}\\rvert$ უტოლობა. $\\vec{a}$ და $\\vec{b}$ ვექტორები აუცილებლად",
    options: ["თანამიმართულია", "საპირისპიროდ მიმართულია", "ადგენენ ბლაგვ ან გაშლილ კუთხეს", "ადგენენ მართ კუთხეს", "ადგენენ მახვილ კუთხეს", "ასეთი ვექტორები არ არსებობენ"],
    tags: [],
    correct: 2,
    area: "geometry",
    topics: ["vectors","linear-ineq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "სამიზნის დაზიანების ალბათობა $a$, $b$ და $c$ მსროლელებისთვის არის $0{,}7$, $0{,}8$ და $0{,}9$, შესაბამისად. სამივე მსროლელმა ერთდროულად გაისროლა და სამიზნე მხოლოდ ერთმა მათგანმა დააზიანა. რას უდრის ალბათობა იმისა, რომ სამიზნე $a$ მსროლელმა დააზიანა?",
    options: ["$0{,}504$", "$\\frac{7}{46}$", "$\\frac{1}{3}$", "$0{,}7$", "$0{,}014$", "$\\frac{7}{24}$"],
    tags: [],
    correct: 1,
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "ამოხსენით $\\sqrt{x^{2}+1}\\le x+1$ უტოლობა. $x\\in$ ?",
    options: ["$[-1; +\\infty)$", "$[-0{,}5;0{,}5]$", "$(-\\infty;0]$", "$[0; +\\infty)$", "$[-1;0]$", "$\\mathbb{R}$"],
    tags: [],
    correct: 3,
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "ცვლადების დასაშვები მნიშვნელობებისათვის $P_{n}$ გადანაცვლებისათვის, $A_{n}^{m}$ წყობისათვის და $C_{n}^{m}$ ჯუფდებისათვის ქვემოთ ჩამოთვლილთაგან რომელია მცდარი ტოლობა?",
    options: ["$A_{n}^{m}=C_{n}^{m}\\cdot P_{m}$", "$A_{n}^{1}=C_{n}^{1}$", "$C_{n}^{m}=C_{n}^{n-m}$", "$A_{n}^{n}=P_{n}$", "$A_{n}^{2}=2\\cdot C_{n}^{2}$", "ყველა წინა ჭეშმარიტია"],
    tags: [],
    correct: 5,
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "$k$ პარამეტრის რომელი მნიშვნელობისათვის იქნება $A(1+k;2+k;3+k)$ და $B(2-k;3-k;4-k)$ წერტილებს შორის მანძილი უმცირესი?",
    options: ["$1{,}5$", "$0$", "$-1{,}5$", "$0{,}5$", "$1$", "$-1$"],
    tags: [],
    correct: 3,
    area: "algebra",
    topics: [],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "მართკუთხა საკოორდინატო სივრცის რომელ წერტილში გადავა $K(201;-99;1)$ წერტილი $O(200;50;100)$ წერტილის მიმართ ცენტრული სიმეტრიისას?",
    options: ["$A(200{,}5; -24{,}5; 50{,}5)$", "$B(199; 199; 199)$", "$C(0{,}5; -74{,}5; -49{,}5)$", "$D(401; -49; 101)$", "$E(-0{,}5; 74{,}5; 49{,}5)$", "$F(198; 199; 200)$"],
    tags: [],
    correct: 1,
    area: "geometry",
    topics: [],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "$1$, $1$, $2$, $2$, $3$ ციფრების გადანაცვლებით რამდენი ისეთი ხუთნიშნა რიცხვი მიიღება, რომლებშიც ათეულების ციფრი მეტია ერთეულების ციფრზე?",
    options: ["$60$", "$40$", "$12$", "$6$", "$120$", "$9$"],
    tags: [],
    correct: 2,
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "ფერების მიხედვით რამდენნაირად შეიძლება დავალაგოთ მწკრივში $4$ თეთრი და $6$ შავი ბურთი?",
    options: ["$A_{10}^{6}$", "$C_{10}^{4}+C_{10}^{6}$", "$4!\\cdot6!$", "$A_{10}^{6}-A_{10}^{4}$", "$C_{10}^{4}$", "$\\frac{4!\\cdot6!}{10!}$"],
    tags: [],
    correct: 4,
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "$(\\sqrt2+\\sqrt[3]3)^{30}$ ნიუტონის ბინომის განაშალის $31$ შესაკრებიდან რამდენია ნატურალური?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    tags: [],
    correct: 5,
    area: "prob-stats",
    topics: ["binomial"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "$\\vec{a}$ და $\\vec{b}$ ურთიერთმართობული ვექტორებია და $\\vec{c}$ ვექტორი ორივე მათგანთან $60^\\circ$-ის ტოლ კუთხეს ადგენს. იპოვეთ $\\vec{a}+\\vec{b}+\\vec{c}$ ვექტორის სიგრძე, თუ $\\lvert \\vec{a}\\rvert=\\lvert \\vec{b}\\rvert=\\lvert \\vec{c}\\rvert=199$.",
    options: ["$199\\sqrt{5}$", "$3\\sqrt{199}$", "$199\\sqrt{199}$", "$199\\sqrt{41}$", "$199\\sqrt{7}$", "$199\\sqrt{3}$"],
    tags: [],
    correct: 0,
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "$\\vec{m}+\\vec{n}$, $\\vec{m}\\cdot\\vec{n}$ და $\\vec{m}\\times\\vec{n}$ ნიშნავს ვექტორთა ჯამს, სკალარულ ნამრავლსა და ვექტორულ ნამრავლს, შესაბამისად. ნებისმიერი $\\vec{a}$, $\\vec{b}$ და $\\vec{c}$ ვექტორებისათვის რომელი არ არის ჭეშმარიტი ტოლობა?",
    options: ["$\\vec{a}\\cdot(\\vec{b}+\\vec{c})=\\vec{a}\\cdot\\vec{b}+\\vec{a}\\cdot\\vec{c}$", "$\\vec{a}\\times(\\vec{b}+\\vec{c})=\\vec{a}\\times\\vec{b}+\\vec{a}\\times\\vec{c}$", "$\\vec{a}+\\vec{b}=\\vec{b}+\\vec{a}$", "$\\vec{a}\\times\\vec{b}=\\vec{b}\\times\\vec{a}$", "$\\vec{a}\\cdot\\vec{b}=\\vec{b}\\cdot\\vec{a}$", "ყველა ჭეშმარიტია"],
    tags: [],
    correct: 3,
    area: "geometry",
    topics: ["dot-product","vectors"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
