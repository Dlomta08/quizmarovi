quizData = [
  // 1
  {
    question: "ამოხსენით უტოლობა: $\\sqrt{x^2 - x - 2} < x - 2$.",
    options: [],
    solution: "ფესვი არაუარყოფითია, ამიტომ აუცილებელია $x-2>0$. ამ შემთხვევაში კვადრატში აყვანა გვაძლევს $x^2-x-2<(x-2)^2$, ანუ $3x<6$. ეს ეწინააღმდეგება $x>2$ პირობას.<br><br><strong>პასუხი:</strong> $\\varnothing$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "სიბრტყის $f$ გარდაქმნა არის ცენტრული სიმეტრია $A(1; 0)$ წერტილის მიმართ. სიბრტყის $g$ გარდაქმნა არის ღერძული სიმეტრია $y = x$ წრფის მიმართ. რომელ წერტილში გადაიყვანს $B(2; -2)$ წერტილს $f \\circ g$ გარდაქმნა?",
    options: [],
    solution: "ჯერ გამოვიყენოთ $g$, რომელიც კოორდინატებს ადგილებს უცვლის, ამიტომ $g(B)=(-2;2)$. შემდეგ $f$ წერტილს გადაიყვანს $(2-x;-y)$-ში, რათა საწყისი წერტილისა და ანასახის შუაწერტილი იყოს $(1;0)$.<br><br><strong>პასუხი:</strong> $(4;-2)$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "მოცემულია ოთხი წერტილი: $A(0, 1, -1)$, $B(1, -1, 2)$, $C(3, 1, 0)$, $D(2, -3, 1)$. იპოვეთ $\\vec{AB}$ და $\\vec{CD}$ ვექტორებს შორის კუთხის კოსინუსი.",
    options: [],
    solution: "$\\overrightarrow{AB}=(1;-2;3)$ და $\\overrightarrow{CD}=(-1;-4;1)$. მათი სკალარული ნამრავლია $-1+8+3=10$, სიგრძეები კი $\\sqrt{14}$ და $\\sqrt{18}$.<br><br><strong>პასუხი:</strong> $\\dfrac{10}{\\sqrt{14}\\sqrt{18}}=\\dfrac5{3\\sqrt7}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სასროლეთში (ტირში) არის $8$ ცალი ერთი ტიპის პისტოლეტი, $7$ ცალი მეორე ტიპის პისტოლეტი და $5$ ცალი მესამე ტიპის პისტოლეტი, რომლებიდანაც მიზანში მოხვედრის ალბათობა შესაბამისად $0{,}5$, $0{,}7$ და $0{,}8$-ის ტოლია. მსროლელი შემთხვევით იღებს ერთ პისტოლეტს და ისვრის მიზანში. იპოვეთ იმის ალბათობა, რომ მსროლელი მიზანს მოარტყამს.",
    options: [],
    solution: "სულ $20$ პისტოლეტია. სრული ალბათობის ფორმულით თითოეული ტიპის არჩევის ალბათობა გავამრავლოთ მისი მოხვედრის ალბათობაზე და შევკრიბოთ. მივიღებთ $\\dfrac8{20}\\cdot0{,}5+\\dfrac7{20}\\cdot0{,}7+\\dfrac5{20}\\cdot0{,}8$.<br><br><strong>პასუხი:</strong> $0{,}645$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "იპოვეთ სისტემით შემოფარგლული არეს ფართობი:\n\\[ \n\\begin{cases}\n  y \\ge -1 \\\\ \n  y \\le 0{,}25x + 6 \\\\ \n  y \\le -0{,}5x + 3\n\\end{cases}\n\\]",
    options: [],
    solution: "ზედა ორი წრფე იკვეთება $0{,}25x+6=-0{,}5x+3$ ამოხსნით, წერტილში $(-4;5)$. ჰორიზონტალურ წრფეს $y=-1$ ისინი კვეთენ, შესაბამისად, $x=-28$-სა და $x=8$-ზე. მიღებული სამკუთხედის ფუძეა $36$ და სიმაღლე $6$.<br><br><strong>პასუხი:</strong> $108$.",
    tags: [],
    area: "geometry",
    topics: ["constructions"],
    grade: 10,
    difficulty: 2,
    type: ["construction"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "ყუთში $3$ შავი, $3$ თეთრი და რამოდენიმე მწვანე ბურთია. ალბათობა იმისა, რომ ყუთიდან შემთხვევით ამოღებული ორი ბურთულიდან ორივეს ერთი და იგივე ფერი ექნება $\\frac{4}{15}$-ის ტოლია. რამდენი მწვანე ბურთულაა ყუთში?",
    options: [],
    solution: "თუ მწვანე ბურთების რაოდენობაა $m$, თანაბარი ფერის წყვილების რაოდენობაა $2\\binom32+\\binom m2$. ყველა წყვილის რაოდენობაა $\\binom{m+6}2$. მათი შეფარდების $\\dfrac4{15}$-თან გატოლებით მიიღება $11m^2-59m+60=0$, ანუ $(m-4)(11m-15)=0$.<br><br><strong>პასუხი:</strong> $4$ მწვანე ბურთი.",
    tags: [],
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "ამოხსენით განტოლებათა სისტემა:\n\\[\n\\begin{cases}\nA_{x}^{y} + 3C_{x}^{y} = 90 \\\\ \nA_{x}^{y} - 2C_{x}^{y} = 40\n\\end{cases}\n\\]",
    options: [],
    solution: "განტოლებების გამოკლებით $5C_x^y=50$, ამიტომ $C_x^y=10$ და $A_x^y=60$. რადგან $A_x^y=y!C_x^y$, მივიღებთ $y!=6$, ანუ $y=3$. პირობა $\\binom x3=10$ სრულდება $x=5$-ზე და ეს ერთადერთია, რადგან $x\\ge3$-ზე კომბინაციების რაოდენობა იზრდება.<br><br><strong>პასუხი:</strong> $(x;y)=(5;3)$.",
    tags: [],
    area: "algebra",
    topics: ["linear-systems"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "გამოთვალეთ $ABC$ სამკუთხედის $BD$ მედიანის სიგრძე, თუ $\\vec{AB} = 3\\vec{m} - 4\\vec{n}$ და $\\vec{BC} = \\vec{m} + 5\\vec{n}$, სადაც $\\vec{m}$ და $\\vec{n}$ ურთიერთმართობული, ერთეულოვანი ვექტორებია.",
    options: [],
    solution: "რადგან $D$ არის $AC$-ის შუაწერტილი, $\\overrightarrow{BD}=\\dfrac12(\\overrightarrow{BA}+\\overrightarrow{BC})=\\dfrac12(-2\\vec m+9\\vec n)$. ვექტორების მართობულობისა და ერთეულოვანი სიგრძეების გამო $BD^2=(4+81)/4$.<br><br><strong>პასუხი:</strong> $\\dfrac{\\sqrt{85}}2$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$x$-ის რა მნიშვნელობებისთვისაა $(5 + 3x)^{10}$ განაშალში მეოთხე წევრი უდიდესი?",
    options: [],
    solution: "თუ $x\\le0$, მეოთხე წევრი არადადებითია, პირველი კი დადებითია. $x>0$-ისთვის ავიღოთ $z=3x/5$. მიმდევრობითი წევრების შეფარდებაა $T_{k+1}/T_k=\\dfrac{11-k}{k}z$, რომელიც კლებულობს. ამიტომ მეოთხე წევრი უდიდესია, როცა $T_4/T_3=\\dfrac83z\\ge1$ და $T_5/T_4=\\dfrac74z\\le1$. აქედან $\\dfrac38\\le z\\le\\dfrac47$.<br><br><strong>პასუხი:</strong> $\\dfrac58\\le x\\le\\dfrac{20}{21}$. საზღვარზე მეზობელი წევრიც იმავე მნიშვნელობისაა.",
    tags: [],
    area: "prob-stats",
    topics: ["binomial"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$ABC$ სამკუთხედის $AC$ გვერდის პარალელურად გავლებულია სიბრტყე რომელიც კვეთს სამკუთხედის $AB$ და $BC$ გვერდებს. მანძილი $AC$ წრფიდან ამ სიბრტყემდე $1$-ის ტოლია, ხოლო მანძილი $B$ წვეროდან ამ სიბრტყემდე $99$-ის. იპოვეთ მანძილი სამკუთხედის მედიანების გადაკვეთის წერტილიდან ამ სიბრტყემდე.",
    options: [],
    solution: "სიბრტყიდან ნიშნიანი მანძილი მონაკვეთზე წრფივად იცვლება. $A$ და $C$ ერთ მხარესაა და ნიშნიანი მანძილი მათთვის $-1$ ავიღოთ. რადგან სიბრტყე $AB$-სა და $BC$-ს კვეთს, $B$-ს ნიშნიანი მანძილია $99$. მედიანების გადაკვეთის წერტილისთვის ეს სამი მნიშვნელობის საშუალოა.<br><br><strong>პასუხი:</strong> $\\dfrac{97}{3}$.",
    tags: [],
    area: "geometry",
    topics: ["notable-points","distances-space","cross-sections"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
