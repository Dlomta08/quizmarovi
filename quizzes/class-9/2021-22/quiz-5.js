quizData = [
  //1
  {
  image: "quizzes/class-9/images/image5.webp",
    question: "ნახაზზე მოცემულია პარაბოლის ფრაგმენტი. იპოვეთ მისი წვეროს ორდინატა.",
    options: ["$2$", "$3$", "$3{,}5$", "$4$", "$4{,}5$", "$5$"],
    correct: 3,
    solution: "ნახაზიდან პარაბოლის ნულებია $1$ და $5$, ხოლო $Oy$-ს კვეთს $-5$-ზე: $y=a(x-1)(x-5)$, $5a=-5$, $a=-1$.<br><br>წვეროს აბსცისა ნულების შუაშია: $x=3$, ორდინატა $-(3-1)(3-5)=4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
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
    solution: "$0{,}0016=0{,}2^4$, ამიტომ $0{,}0016^{-0{,}75}=0{,}2^{-3}=125$. $0{,}04^{-0{,}5}=0{,}2^{-1}=5$. $0{,}216=0{,}6^3$, $0{,}216^{-2/3}=0{,}6^{-2}=\\dfrac{25}{9}$.<br><br>$125-5+\\dfrac{25}{9}=122\\dfrac79$.<br><br><strong>პასუხი:</strong> გ) $122\\dfrac{7}{9}$.",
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

  //3
  {
    question: "$\\frac{(x^2 - 10x + 21)(x - 7)(x + 1)}{|x - 2|} \\leq 0$ უტოლობის მთელ ამონახსენთა რაოდენობაა:",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 4,
    solution: "$x^2-10x+21=(x-3)(x-7)$, უტოლობა: $\\dfrac{(x-3)(x-7)^2(x+1)}{|x-2|}\\le0$, $x\\ne2$.<br><br>$x=7$ ამონახსნია. დანარჩენ წერტილებში $(x-7)^2>0$, $|x-2|>0$, ამიტომ საჭიროა $(x-3)(x+1)\\le0$: $-1\\le x\\le3$, $x\\ne2$.<br><br>მთელი ამონახსნები: $-1,0,1,3,7$ — სულ $5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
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
    solution: "კენტი ფუნქციის არანულოვანი ნულები წყვილ-წყვილადაა ($x_0$ და $-x_0$), ამიტომ ნულების კენტი რაოდენობა ნიშნავს, რომ $0$-იც ნულია.<br><br>(ზოგადადაც, თუ $f$ განსაზღვრულია $0$-ში, $f(0)=-f(0)$, $f(0)=0$.)<br><br><strong>პასუხი:</strong> დ) $0$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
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
    solution: "აღვნიშნოთ $t=\\sqrt[4]{a}$. $\\dfrac{1}{t-1}-\\dfrac{t+1}{t^2}=\\dfrac{t^2-(t^2-1)}{t^2(t-1)}=\\dfrac{1}{t^2(t-1)}$.<br><br>$a-2\\sqrt[4]{a^3}+\\sqrt a=t^4-2t^3+t^2=t^2(t-1)^2$, ამიტომ გამოსახულება $\\dfrac{1}{t^2(t-1)}\\cdot t^2(t-1)^2=t-1$.<br><br>$a=\\sqrt2$: $t=\\sqrt[8]{2}$, პასუხი $\\sqrt[8]{2}-1$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt[8]{2}-1$.",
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
    solution: "წვერო $n=\\dfrac{19}{4}=4{,}75$, ამიტომ ვამოწმებთ $n=4$ და $n=5$.<br><br>$x_4=32-76+5=-39$, $x_5=50-95+5=-40$.<br><br><strong>პასუხი:</strong> ბ) $-40$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func","max-min"],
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
    solution: "$y=\\dfrac{1}{2x+1}$, ამიტომ $2x+1=\\dfrac1y$, $x=\\dfrac{1-y}{2y}$.<br><br>ცვლადების გადარქმევით: $y=\\dfrac{1-x}{2x}$.<br><br><strong>პასუხი:</strong> დ) $y=\\dfrac{1-x}{2x}$.",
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
    solution: "$x^2\\cdot x^{-13/6}=x^{-1/6}$.<br><br>$\\sqrt[5]{x^{-1/6}}=x^{-1/30}$.<br><br><strong>პასუხი:</strong> ბ) $x^{-\\frac{1}{30}}$.",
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
    solution: "$11\\equiv4 \\pmod 7$, $4^3=64\\equiv1 \\pmod 7$.<br><br>$43=3\\cdot14+1$, ამიტომ $11^{43}\\equiv4^{43}=(4^3)^{14}\\cdot4\\equiv4 \\pmod 7$.<br><br><strong>პასუხი:</strong> დ) $4$.",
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
    solution: "მეზობელი წევრების სხვაობები ტოლი უნდა იყოს. შუა სხვაობა: $(4y+13)-(3y+5)=y+8$.<br><br>$(3y+5)-(y^2-2y)=y+8$: $y^2-4y+3=0$, $y=1$ ან $y=3$. $(2y^2-y+25)-(4y+13)=y+8$: $y^2-3y+2=0$, $y=1$ ან $y=2$.<br><br>საერთოა $y=1$.<br><br><strong>პასუხი:</strong> ვ) $1$.",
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
    solution: "$a_5+a_{15}=2a_{10}$ და $a_{10}+a_{12}=2a_{11}$, ამიტომ $2(a_{10}+a_{11})=50$, $a_{10}+a_{11}=25$.<br><br>$a_1+a_{20}=a_{10}+a_{11}=25$, $S_{20}=\\dfrac{25\\cdot20}{2}=250$.<br><br><strong>პასუხი:</strong> გ) $250$.",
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
    solution: "$\\dfrac{S_n}{n}=n$, ანუ $S_n=n^2$ ყველა $n$-ზე.<br><br>$a_1=S_1=1$, $a_2=S_2-S_1=3$, $d=2$.<br><br><strong>პასუხი:</strong> ბ) $a_1=1;\\ d=2$.",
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
    solution: "რიცხვები: $b$, $bq$, $bq^2$, $b(1+q+q^2)=26$. არითმეტიკული პროგრესიიდან $2(bq+6)=b+1+bq^2+3$, ანუ $b(q-1)^2=8$.<br><br>$\\dfrac{1+q+q^2}{(q-1)^2}=\\dfrac{13}{4}$, $3q^2-10q+3=0$, $q=3$ ($b=2$) ან $q=\\dfrac13$ ($b=18$). ორივე შემთხვევაში რიცხვებია $2$, $6$, $18$.<br><br>ნამრავლი: $216$.<br><br><strong>პასუხი:</strong> დ) $216$.",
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
    solution: "სულ $36$ თანაბრად შესაძლო შედეგია. ჯამი $8$: $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$.<br><br>ალბათობა $\\dfrac{5}{36}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{5}{36}$.",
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
    solution: "წყვილი $(x;y)$ თანაბრად განაწილებულია $6\\times6$ კვადრატში (ფართობი $36$).<br><br>$x+y<1$ არე — მართკუთხა სამკუთხედი წვეროებით $(-2;-2)$, $(3;-2)$, $(-2;3)$, კათეტებით $5$: ფართობი $12{,}5$.<br><br>ალბათობა: $\\dfrac{12{,}5}{36}=\\dfrac{25}{72}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{25}{72}$.",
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
    solution: "წესიერი ხუთკუთხედის კუთხე $108^\\circ$-ია. $\\angle AEM=108^\\circ-60^\\circ=48^\\circ$, $EA=ED=EM$, ამიტომ $\\angle EMA=\\dfrac{180^\\circ-48^\\circ}{2}=66^\\circ$.<br><br>ანალოგიურად $\\angle DMC=66^\\circ$.<br><br>$\\angle AMC=360^\\circ-66^\\circ-60^\\circ-66^\\circ=168^\\circ$.<br><br><strong>პასუხი:</strong> ე) $168^{\\circ}$.",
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
    solution: "$BA=\\sqrt{1+9}=\\sqrt{10}$, $BC=\\sqrt{9+81}=3\\sqrt{10}$. ბისექტრისის თვისებით $AD:DC=1:3$.<br><br>$D=A+\\dfrac14(C-A)=\\left(1+\\dfrac24;\\,-5+\\dfrac{12}{4}\\right)=(1{,}5;-2)$.<br><br><strong>პასუხი:</strong> გ) $(1{,}5;-2)$.",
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
    solution: "$\\vec{OC}=-2\\vec a$, $\\vec{OD}=-\\dfrac34\\vec b$.<br><br>$\\vec{CD}=\\vec{OD}-\\vec{OC}=2\\vec a-0{,}75\\vec b$.<br><br><strong>პასუხი:</strong> ა) $2\\vec a-0{,}75\\vec b$.",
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
    solution: "$(\\vec m+3\\vec n)(\\vec m-\\vec n)=|\\vec m|^2+2\\vec m\\cdot\\vec n-3|\\vec n|^2=25+2\\vec m\\cdot\\vec n-12=23$, $\\vec m\\cdot\\vec n=5$.<br><br>$\\cos\\varphi=\\dfrac{5}{5\\cdot2}=\\dfrac12$, $\\varphi=60^\\circ$.<br><br><strong>პასუხი:</strong> ე) $60^{\\circ}$.",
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
    solution: "ერთი დიაგონალი გადავიტანოთ პარალელურად ფუძის გასწვრივ ფუძის სიგრძით: მივიღებთ სამკუთხედს გვერდებით $3$, $5$ და $a+b$, რომლის ფართობი ტრაპეციის ფართობის ტოლია. ფუძეების შუაწერტილების შემაერთებელი მონაკვეთი ამ სამკუთხედის მედიანაა.<br><br>$4\\cdot2^2=2\\cdot9+2\\cdot25-(a+b)^2$, $(a+b)^2=52$.<br><br>$3$ და $5$ გვერდებს შორის კუთხე: $\\cos\\varphi=\\dfrac{9+25-52}{30}=-\\dfrac35$, $\\sin\\varphi=\\dfrac45$.<br><br>$S=\\dfrac12\\cdot3\\cdot5\\cdot\\dfrac45=6$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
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
    solution: "ტოლგვერდა სამკუთხედის შიგა წერტილიდან გვერდებამდე მანძილების ჯამი სიმაღლის ტოლია: $h=\\dfrac{\\sqrt3}{2}\\cdot4\\sqrt3=6$.<br><br>$6-1-3=2$.<br><br><strong>პასუხი:</strong> გ) $2$.",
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
    solution: "$C$-დან დიდ ფუძეზე დაშვებული სიმაღლის ფუძე $H$: $HD=\\dfrac{25-7}{2}=9$, $AH=16$.<br><br>$ACD$ მართკუთხა სამკუთხედია ($C$ მართი), ამიტომ $CH^2=AH\\cdot HD=144$, $h=12$.<br><br>$S=\\dfrac{25+7}{2}\\cdot12=192$.<br><br><strong>პასუხი:</strong> დ) $192$სმ$^2$.",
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
    solution: "სიმაღლე (მართი ფერდი) $2r=24$. დიდი ფერდის ბოლოებიდან ცენტრი $90^\\circ$-ით ჩანს, ამიტომ შეხების წერტილით მიღებული მონაკვეთების ნამრავლი $r^2=144$: მეორე მონაკვეთი $\\dfrac{144}{16}=9$, ფერდი $25$.<br><br>წრეწირი ჩახაზულია: ფუძეების ჯამი $=24+25=49$.<br><br>$S=\\dfrac{49}{2}\\cdot24=588$.<br><br><strong>პასუხი:</strong> ა) $588$სმ$^2$.",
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
    solution: "მოცემული წრეწირის ცენტრი $(1;1)$, რადიუსი $2$. ცენტრებს შორის მანძილი $\\sqrt{9+16}=5$.<br><br>გარე შეხებისას $r=5-2=3$ (შიგა შეხებისას $r=5+2=7$, ეს პასუხებში არ არის).<br><br><strong>პასუხი:</strong> გ) $3$.",
    tags: [],
    area: "geometry",
    topics: ["line-circle-eq","chords-tangents"],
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
    solution: "ვთქვათ მესამე წვეროდან შეხების წერტილამდე მანძილი $x$-ია. გვერდები: $14$, $6+x$, $8+x$, $p=14+x$.<br><br>$S=rp=4(14+x)$ და ჰერონით $S=\\sqrt{(14+x)\\cdot x\\cdot8\\cdot6}$. $16(14+x)^2=48x(14+x)$, $16(14+x)=48x$, $x=7$.<br><br>დანარჩენი გვერდები $13$ და $15$, ჯამი $28$.<br><br><strong>პასუხი:</strong> ვ) $28$.",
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
