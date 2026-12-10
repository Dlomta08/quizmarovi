quizData = [
  //1
  {
    question: "ცნობილია, რომ $P(A)=0{,}5; P(B)=0{,}3;$ ხოლო $A$ და $B$ ხდომილობების სხვაობის ალბათობაა $P(A\\backslash B)=0{,}2$. იპოვეთ რისი ტოლია $A$ და $B$ ხდომილობების გაერთიანების ალბათობა?",
    options: ["$0{,}3$", "$0{,}5$", "$0{,}8$", "$0{,}2$", "$0{,}6$", "$1$"],
    correct: 1,
    solution: "$P(A\\backslash B)=P(A)-P(A\\cap B)$, ამიტომ $P(A\\cap B)=0{,}5-0{,}2=0{,}3$.<br><br>$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=0{,}5+0{,}3-0{,}3=0{,}5$.<br><br><strong>პასუხი:</strong> ბ) $0{,}5$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","sets"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    warning: "ორი პასუხია ჩათვლილი",
    question: "აგორებენ და აკვირდებიან სტანდარტულ კამათელს და ამოწერილია ჩატარებული $6$ ექსპერიმენტის შედეგი: $2; 4; 5; 1; 5; 6$. რა არის იმის ალბათობა, რომ მე-$7$ გაგორებისას ექსპერიმენტის შედეგი იქნება მონაცემთა მედიანაზე მეტი?",
    options: ["$\\frac{2}{5}$", "$\\frac{1}{6}$", "$\\frac{1}{5}$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
    correct: [1,5],
    solution: "<strong>ამ ამოცანაში სწორად ჩაითვალა ბ) და ვ).</strong><br><br>დალაგებული მონაცემები: $1;2;4;5;5;6$, მედიანა $\\dfrac{4+5}{2}=4{,}5$.<br><br>$4{,}5$-ზე მეტია $5$ და $6$, ალბათობა $\\dfrac26=\\dfrac13$. (თუ მედიანის ნაცვლად $5$-ს ავიღებთ, მიიღება $\\dfrac16$.)<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{1}{3}$ ან ბ) $\\dfrac{1}{6}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","statistics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
  image: "quizzes/class-9/images/image4.webp",
    question: "ატარებენ $20$ ექსპერიმენტს. მოცემულია დაკვირვებულ მონაცემთა ფარდობით სიხშირეთა ცხრილი. იპოვეთ მონაცემთა მედიანის, მოდის და საშუალო არითმეტიკულის ჯამი.",
    options: ["$10{,}2$", "$10{,}4$", "$9{,}9$", "$9{,}6$", "$9{,}2$", "$11{,}1$"],
    correct: 2,
    solution: "$20$ ექსპერიმენტში სიხშირეები: $2$ — $7$-ჯერ, $4$ — $5$-ჯერ, $5$ — $4$-ჯერ, $6$ — $4$-ჯერ.<br><br>მედიანა მე-$10$ და მე-$11$ მნიშვნელობების საშუალოა: ორივე $4$-ია, მედიანა $4$. მოდა $2$-ია. საშუალო: $2\\cdot0{,}35+4\\cdot0{,}25+5\\cdot0{,}2+6\\cdot0{,}2=3{,}9$.<br><br>ჯამი: $4+2+3{,}9=9{,}9$.<br><br><strong>პასუხი:</strong> გ) $9{,}9$.",
    tags: [],
  area: "prob-stats",
  topics: ["statistics"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },

  //4
  {
    question: "საკოორდინატო სიბრტყეზე შემთხვევით ვირჩევთ წერტილს $ABCD$ კვადრატის შიგნით, კვადრატის წვეროების კოორდინატებია $A(1;1), B(1;-1), C(-1;-1), D(-1;1)$. იპოვეთ ალბათობა იმისა, რომ შემთხვევით არჩეული წერტილის $x$ და $y$ კოორდინატები აკმაყოფილებენ პირობას $y+x>1$.",
    options: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$", "$\\frac{3}{8}$", "$\\frac{1}{8}$", "$\\frac{5}{8}$"],
    correct: 4,
    solution: "კვადრატის ფართობი $4$-ია. $x+y>1$ არე კვადრატში არის სამკუთხედი წვეროებით $(0;1)$, $(1;0)$, $(1;1)$, ფართობით $\\dfrac12$.<br><br>ალბათობა: $\\dfrac{1/2}{4}=\\dfrac18$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{1}{8}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","line-circle-eq","rhombus-rect-sq"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "მოცემულია მიმდევრობის ზოგადი წევრის ფორმულა $a_n = \\sqrt{2}n^2 - \\sqrt{199}n + 17$. მიმდევრობის რომელი წევრი იქნება უმცირესი?",
    options: ["მე$-5$", "მე$-10$", "მე$-12$", "მე$-7$", "$21$-ე", "$30$-ე"],
    correct: 0,
    solution: "$a_n$ არის $n$-ის კვადრატული ფუნქცია, შტოები ზემოთ, წვერო $n_0=\\dfrac{\\sqrt{199}}{2\\sqrt2}=\\sqrt{\\dfrac{199}{8}}=\\sqrt{24{,}875}\\approx4{,}99$.<br><br>წვეროსთან უახლოესი ნატურალური რიცხვია $5$, ამიტომ უმცირესია მე-$5$ წევრი.<br><br><strong>პასუხი:</strong> ა) მე-$5$.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
 
  //6
  {
    question: "საკოორდინატო სიბრტყეზე მოცემულია სამი წერტილი $A(1;2), B(3;-1)$ და $C(4;4)$. იპოვეთ $ABC$ სამკუთხედზე შემოხაზული წრეწირის ცენტრის კოორდინატები.",
    options: ["$(3{,}5; 1{,}5)$", "$(2{,}5; 2{,}5)$", "$(3{,}4; 1{,}4)$", "$(3{,}3; 1{,}6)$", "$(3{,}1; 1{,}3)$", "$(3; 1{,}2)$"],
    correct: 0,
    solution: "$\\vec{AB}=(2;-3)$, $\\vec{AC}=(3;2)$, $\\vec{AB}\\cdot\\vec{AC}=6-6=0$, ამიტომ $A$ მართი კუთხეა.<br><br>მართკუთხა სამკუთხედზე შემოხაზული წრეწირის ცენტრი ჰიპოტენუზის შუაწერტილია: $\\left(\\dfrac{3+4}{2};\\dfrac{-1+4}{2}\\right)=(3{,}5;1{,}5)$.<br><br><strong>პასუხი:</strong> ა) $(3{,}5;1{,}5)$.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum","line-circle-eq"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "$ABC$ სამკუთხედის გვერდებია: $AB=4; BC=5; AC=3$. $B$ წვეროდან გავლებულია სამკუთხედის $BD$ ბისექტრისა. გამოსახეთ $\\vec{BD}$ ვექტორი $\\vec{BA} = \\vec{a}$ და $\\vec{BC} = \\vec{b}$.",
    options: ["$\\vec{BD} = \\frac{4}{5}\\vec{a} + \\frac{5}{4}\\vec{b}$", "$\\vec{BD} = \\frac{5}{4}\\vec{a} + \\frac{4}{5}\\vec{b}$", "$\\vec{BD} = \\frac{4}{9}\\vec{a} + \\frac{5}{9}\\vec{b}$", "$\\vec{BD} = \\frac{5}{9}\\vec{a} + \\frac{4}{9}\\vec{b}$", "$\\vec{BD} = \\frac{5}{18}\\vec{a} + \\frac{4}{18}\\vec{b}$", "$\\vec{BD} = \\frac{4}{3}\\vec{a} + \\frac{5}{3}\\vec{b}$"],
    correct: 3,
    solution: "ბისექტრისის თვისებით $AD:DC=BA:BC=4:5$, ამიტომ $\\vec{AD}=\\dfrac49\\vec{AC}=\\dfrac49(\\vec b-\\vec a)$.<br><br>$\\vec{BD}=\\vec a+\\dfrac49(\\vec b-\\vec a)=\\dfrac59\\vec a+\\dfrac49\\vec b$.<br><br><strong>პასუხი:</strong> დ) $\\vec{BD}=\\dfrac{5}{9}\\vec a+\\dfrac{4}{9}\\vec b$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "იპოვეთ კუთხის კოსინუსი $2y + 3x = 1$ და $x - y = 2$ წრფეებს შორის.",
    options: ["$\\frac{1}{2\\sqrt{5}}$", "$\\frac{2}{3\\sqrt{2}}$", "$\\frac{3}{\\sqrt{29}}$", "$\\frac{1}{\\sqrt{29}}$", "$\\frac{1}{\\sqrt{39}}$", "$\\frac{1}{\\sqrt{26}}$"],
    correct: 5,
    solution: "ნორმალის ვექტორები: $(3;2)$ და $(1;-1)$.<br><br>$\\cos\\varphi=\\dfrac{|3-2|}{\\sqrt{13}\\cdot\\sqrt2}=\\dfrac{1}{\\sqrt{26}}$.<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{1}{\\sqrt{26}}$.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "საკოორდინატო სიბრტყეზე დახაზულია ორი წრეწირი $(x - 3)^2 + (y + 1)^2 = 26$ და $x^2 + y^2 - 2x - 4y = 0$. იპოვეთ ამ წრეწირთა ცენტრებს შორის მანძილი.",
    options: ["$\\sqrt{13}$", "$\\sqrt{11}$", "$\\sqrt{10}$", "$2\\sqrt{3}$", "$3\\sqrt{2}$", "$\\sqrt{15}$"],
    correct: 0,
    solution: "პირველის ცენტრი $(3;-1)$. მეორე: $(x-1)^2+(y-2)^2=5$, ცენტრი $(1;2)$.<br><br>მანძილი: $\\sqrt{2^2+3^2}=\\sqrt{13}$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{13}$.",
    tags: [],
    area: "geometry",
    topics: ["line-circle-eq","quadratic-eq"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "ნატურალური $x$ რიცხვისთვის ცნობილია, რომ $199 \\equiv x$ $(mod$ $20)$ ასევე ცნობილია, რომ $99 \\equiv x$ $(mod$ $11)$. იპოვეთ $x$-ის ციფრთა ჯამი, თუ $x$ $200$-ზე ნაკლებია.",
    options: ["$10$", "$19$", "$2$", "$1$", "$18$", "$14$"],
    correct: 4,
    solution: "$x\\equiv19 \\pmod{20}$ და $x\\equiv0 \\pmod{11}$. $200$-ზე ნაკლები კანდიდატები: $19,39,59,79,99,119,139,159,179,199$.<br><br>$11$-ზე იყოფა მხოლოდ $99$. ციფრთა ჯამი $18$.<br><br><strong>პასუხი:</strong> ე) $18$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //11
  {
    question: "იპოვეთ კუთხის კოსინუსი რომელსაც ადგენს $\\vec{a} = 3\\vec{i} - 2\\vec{j}$ ვექტორი აბცისთა ღერძის დადებით მიმართულებასთან. სადაც $\\vec{i}$ და $\\vec{j}$ ვექტორები ღერძების მიმმართველი ერთეულოვანი ვექტორებია.",
    options: ["$\\frac{3}{\\sqrt{5}}$", "$\\frac{1}{3\\sqrt{2}}$", "$\\frac{2}{\\sqrt{6}}$", "$\\frac{5}{\\sqrt{29}}$", "$\\frac{2}{\\sqrt{39}}$", "$\\frac{3}{\\sqrt{13}}$"],
    correct: 5,
    solution: "$|\\vec a|=\\sqrt{9+4}=\\sqrt{13}$, $\\vec a\\cdot\\vec i=3$.<br><br>$\\cos\\varphi=\\dfrac{3}{\\sqrt{13}}$.<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{3}{\\sqrt{13}}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "შეიძლება თუ არა არსებობდეს ისეთი სამკუთხედი, რომლის კუთხეები არითმეტიკულ პროგრესიას, ხოლო გვერდები გეომეტრიულ პროგრესიას ადგენენ?",
    options: ["არ არსებობს.", "ასეთი მხოლოდ ტოლგვერდა არსებობს.", "არსებობს ასეთი ბლაგვკუთხა.", "არსებობს ასეთი მართკუთხა.", "არსებობს ასეთი სხვადასხვა გვერდა სამკუთხედი.", "ყველა სამკუთხედი ასეთია."],
    correct: 1,
    solution: "კუთხეები $60^\\circ-\\delta$, $60^\\circ$, $60^\\circ+\\delta$-ია. დიდ კუთხეს დიდი გვერდი შეესაბამება, ამიტომ შუა $b$ გვერდი $60^\\circ$-ის პირდაპირაა და $b^2=ac$.<br><br>კოსინუსების თეორემით $b^2=a^2+c^2-ac$, ამიტომ $ac=a^2+c^2-ac$, $(a-c)^2=0$, $a=c$ — მაშინ $b=a=c$.<br><br><strong>პასუხი:</strong> ბ) ასეთი მხოლოდ ტოლგვერდა არსებობს.",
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
 
  //13
  {
    question: "საკოორდინატო სიბრტყეზე მოცემულია სამი წერტილი $A(1;5)$, $B(3;6)$, $C(-1;7)$. $ABC$ სამკუთხედის მედიანების გადაკვეთის წერტილია $M$. დაწერეთ $\\vec{MO}$ ვექტორის კოორდინატები, სადაც $O$ კოორდინატთა სათავეა.",
    options: ["$(-1;-6)$", "$(-1;6)$", "$(2;5)$", "$(-2;-5)$", "$(-2;5)$", "$(2;-5)$"],
    correct: 0,
    solution: "$M=\\left(\\dfrac{1+3-1}{3};\\dfrac{5+6+7}{3}\\right)=(1;6)$.<br><br>$\\vec{MO}=O-M=(-1;-6)$.<br><br><strong>პასუხი:</strong> ა) $(-1;-6)$.",
    tags: [],
    area: "geometry",
    topics: ["notable-points","vectors","line-circle-eq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "$a_n = \\frac{n^2 - 9}{n^2 + 10n + 26}$ მიმდევრობის რამდენი წევრია უარყოფითი?",
    options: ["$6$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 2,
    solution: "მნიშვნელი $(n+5)^2+1>0$, ამიტომ $a_n<0$, როცა $n^2<9$.<br><br>$n=1$ და $n=2$ — ორი წევრი.<br><br><strong>პასუხი:</strong> გ) $2$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "მოცემულია უსასრულო გეომეტრიული პროგრესია, რომლის $b_1 = 1$ და $q = \\frac{1}{2}$. იპოვეთ ამ პროგრესიის მე-$2$, მე-$5$, მე-$8$, მე-$11$, მე-$14$ და ა.შ. (წევრების ნომრები $3$-ზე გაყოფისას ნაშთს გვაძლევს $2$-ს) წევრთა ჯამი.",
    options: ["$-\\frac{2}{3}$", "$\\frac{4}{7}$", "$\\frac{2}{9}$", "$-\\frac{4}{7}$", "$\\frac{1}{7}$", "$-\\frac{4}{9}$"],
    correct: 1,
    solution: "$b_2=\\dfrac12$, ხოლო მომდევნო შესაკრებები ყოველ ჯერზე $q^3=\\dfrac18$-ზე მრავლდება.<br><br>ჯამი: $\\dfrac{1/2}{1-1/8}=\\dfrac47$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{4}{7}$.",
    tags: [],
    area: "algebra",
    topics: ["geometric-prog","divisibility"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "სამი დადებითი რიცხვი, რომელთა ჯამი $21$-ია, არითმეტიკულ პროგრესიას ადგენენ. თუ მათ შესაბამისად $2$-ით, $3$-ით და $9$-ით გავადიდებთ მივიღებთ ზრდად გეომეტრიულ პროგრესიას. იპოვეთ ამ გეომეტრიული პროგრესიის მნიშვნელი.",
    options: ["$-3$", "$-2$", "$2$", "$3$", "$4$", "$5$"],
    correct: 2,
    solution: "რიცხვები: $7-d$, $7$, $7+d$ (რადგან $3\\cdot7=21$). ახალი რიცხვები $9-d$, $10$, $16+d$: $100=(9-d)(16+d)$, $d^2+7d-44=0$, $d=4$ ან $d=-11$.<br><br>$d=-11$-ზე $7+d<0$, ამიტომ $d=4$: $5;10;20$, მნიშვნელი $2$.<br><br><strong>პასუხი:</strong> გ) $2$.",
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

  //17
  {
    question: "არითმეტიკულ პროგრესიაში $a_6 = 6$; $d$-ს რა მნიშვნელობისათვის მიიღებს $a_7 \\cdot a_5 + a_7 \\cdot a_3 + a_5 \\cdot a_3$ გამოსახულება უდიდეს მნიშვნელობას?",
    options: ["$-18$", "$36$", "$18$", "$9$", "$12$", "არც ერთი პასუხი სწორი არ არის"],
    correct: 0,
    solution: "$a_7=6+d$, $a_5=6-d$, $a_3=6-3d$.<br><br>$a_7a_5+a_7a_3+a_5a_3=(36-d^2)+(36-12d-3d^2)+(36-24d+3d^2)=108-36d-d^2$.<br><br>შტოები ქვემოთაა, მაქსიმუმი წვეროში: $d=-18$.<br><br><strong>პასუხი:</strong> ა) $-18$.",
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

  //18
  {
    question: "ტოლი სიგრძის $\\vec{a}$ და $\\vec{b}$ ვექტორებს შორის კუთხე $60^{\\circ}$-ია. რისი ტოლია $k$, თუ ცნობილია, რომ $3\\vec{a} + \\vec{b}$ და $k\\vec{a} - \\vec{b}$ ვექტორები ურთიერთმართობულია.",
    options: ["$\\frac{2}{3}$", "$-0{,}2$", "$-1{,}5$", "$-1$", "$\\frac{5}{7}$", "$-5$"],
    correct: 4,
    solution: "ვთქვათ $|\\vec a|=|\\vec b|=1$, მაშინ $\\vec a\\cdot\\vec b=\\dfrac12$.<br><br>$(3\\vec a+\\vec b)\\cdot(k\\vec a-\\vec b)=3k-\\dfrac32+\\dfrac k2-1=\\dfrac{7k-5}{2}=0$.<br><br>$k=\\dfrac57$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{5}{7}$.",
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
    question: "$KA_1A_2\\dots A_{11}$ წესიერი $12$ კუთხედის, გვერდის სიგრძე არის $1$. იპოვეთ $\\vec{KA_3} \\cdot \\vec{KA_9}$ სკალარული ნამრავლი.",
    options: ["$0{,}3$", "$0{,}5$", "$0{,}8$", "$0{,}2$", "$0{,}6$", "$0$"],
    correct: 5,
    solution: "წვეროები შემოხაზულ წრეწირზეა, $A_3$-დან $A_9$-მდე $6$ გვერდია, ანუ $A_3A_9$ დიამეტრია.<br><br>ამიტომ $\\angle A_3KA_9=90^\\circ$ და სკალარული ნამრავლი $0$-ია.<br><br><strong>პასუხი:</strong> ვ) $0$.",
    tags: [],
    area: "geometry",
    topics: ["dot-product","vectors"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "$ABCD$ კვადრატის $AB$, $BC$, $CD$ და $DA$ გვერდებზე შესაბამისად აღებულია $M$, $N$, $K$ და $P$ წერტილები ისე, რომ $AM:MB=1:6$, $BN:NC=2:5$, $CK:KD=5:2$ და $DP:PA=4:3$. იპოვეთ კუთხე $MK$ და $NP$ მონაკვეთებს შორის.",
    options: ["$60^{\\circ}$", "$85^{\\circ}$", "$90^{\\circ}$", "$80^{\\circ}$", "$75^{\\circ}$", "$45^{\\circ}$"],
    correct: 2,
    solution: "ავიღოთ გვერდი $7$: $A(0;0)$, $B(7;0)$, $C(7;7)$, $D(0;7)$. მაშინ $M(1;0)$, $N(7;2)$, $K(2;7)$, $P(0;3)$.<br><br>$\\vec{MK}=(1;7)$, $\\vec{NP}=(-7;1)$, $\\vec{MK}\\cdot\\vec{NP}=-7+7=0$.<br><br>კუთხე $90^\\circ$-ია.<br><br><strong>პასუხი:</strong> გ) $90^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "იპოვეთ $a$-ს დადებითი მნიშვნელობა, რომლისთვისაც $x^3 - (2a + 5)x^2 + (a^2 + 5a)x = 0$ განტოლებას აქვს სამი განსხვავებული ამონახსნი, რომლებიც ქმნიან ზრდად არითმეტიკულ პროგრესიას.",
    options: ["$6$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 5,
    solution: "$x\\big(x^2-(2a+5)x+a(a+5)\\big)=0$, ფესვები: $0$, $a$, $a+5$.<br><br>$a>0$-ზე $0<a<a+5$, პროგრესიისთვის $2a=0+(a+5)$, $a=5$.<br><br><strong>პასუხი:</strong> ვ) $5$.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "იპოვეთ ყველა ისეთი $a$, რომ $a - 2$ და $a^2 - 2a$ ზრდადი გეომეტრიული პროგრესიის პირველი და მესამე წევრებია.",
    options: ["$a \\in (0; 1) \\cup (2; +\\infty)$", "$a \\in (0; 1)$", "$a \\in (2; +\\infty)$", "$a \\in (0; +\\infty)$", "$a \\in (1; 2)$", "$a \\in (1;+\\infty)$"],
    correct: 0,
    solution: "$b_3=b_1q^2$: $a(a-2)=(a-2)q^2$. $a\\ne2$ (წინააღმდეგ შემთხვევაში წევრები $0$-ია), ამიტომ $q^2=a>0$; ზრდადობისთვის $q>0$, $q=\\sqrt a$.<br><br>თუ $b_1=a-2>0$, საჭიროა $q>1$: $a>2$. თუ $b_1<0$, საჭიროა $0<q<1$: $0<a<1$.<br><br><strong>პასუხი:</strong> ა) $a\\in(0;1)\\cup(2;+\\infty)$.",
    tags: [],
    area: "algebra",
    topics: ["geometric-prog"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "იპოვეთ ყველა ისეთი ნატურალური რიცხვების ჯამი, რომელიც $15$-ის ჯერადი არაა და ნაკლებია $120$-ზე.",
    options: ["$5140$", "$6240$", "$6620$", "$6720$", "$7140$", "$7220$"],
    correct: 3,
    solution: "$1$-დან $119$-მდე ჯამი: $\\dfrac{119\\cdot120}{2}=7140$. $15$-ის ჯერადები: $15(1+2+\\dots+7)=420$.<br><br>$7140-420=6720$.<br><br><strong>პასუხი:</strong> დ) $6720$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "ზრდად გეომეტრიულ პროგრესიაში სამი წევრია. მათი ჯამი $26$, ხოლო მათი კვადრატების ჯამი $364$. იპოვეთ მნიშნველი.",
    options: ["$6$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 3,
    solution: "$b(1+q+q^2)=26$, $b^2(1+q^2+q^4)=364$. $1+q^2+q^4=(1+q+q^2)(1-q+q^2)$, ამიტომ $b(1-q+q^2)=14$.<br><br>$\\dfrac{1+q+q^2}{1-q+q^2}=\\dfrac{13}{7}$, $3q^2-10q+3=0$, $q=3$ ან $q=\\dfrac13$.<br><br>ზრდადი პროგრესია: $q=3$ ($2;6;18$).<br><br><strong>პასუხი:</strong> დ) $3$.",
    tags: [],
    area: "algebra",
    topics: ["geometric-prog"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    warning: "ყველა პასუხი ჩათვლილია",
    question: "განტოლებათა მიმდევრობას $x^2 + b_nx + c_n = 0$ სადაც $b_n$ ისეთი გეომეტრიული პროგრესიაა, რომლის მნიშვნელი არის $2$, ხოლო $c_n$ დადებითი წევრებიანი არითმეტიკული პროგრესიაა, აქვს ამონახსნი ნებისმიერი $n$-ის თვის. რომელია აუცილებლად სამართლიანი $c_n$ მიმდევრობის $d$ სხვაობისთვის?",
    options: ["$d \\leq c_1$", "$d \\geq 2c_1$", "$d \\geq c_1$", "$d \\geq 3c_1$", "$d \\geq 4c_1$", "$d \\leq 3c_1$"],
    correct: [0,1,2,3,4,5],
    solution: "<strong>ამ ამოცანაში ყველა პასუხი ჩაითვალა სწორად.</strong><br><br>პირობა: $b_1^2\\cdot4^{n-1}\\ge4\\big(c_1+(n-1)d\\big)$ ყველა $n$-ზე. მარცხენა მხარე ექსპონენციურად იზრდება, ამიტომ საკმარისად დიდი $b_1$-ით ის სრულდება ნებისმიერი $d\\ge0$-ისთვის.<br><br>მაგალითად, $b_1=100$, $c_1=1$: გამოდგება $d=0$ (არღვევს ბ, გ, დ, ე) და $d=10$ (არღვევს ა და ვ). ამიტომ ჩამოთვლილთაგან არცერთი არ არის აუცილებლად სამართლიანი.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog","geometric-prog"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
