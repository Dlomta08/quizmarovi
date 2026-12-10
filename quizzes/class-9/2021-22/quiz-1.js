//1
quizData = [
  //1
  {
    question: "იპოვეთ $𝑦 = \\frac{\\sqrt{𝑥^2−6𝑥+5}}{\\sqrt{25−𝑥^2}}$ ფუნქციის განსაზღვრის არე:",
    options: ["$]−∞; 5]$", "$]−5; 1[$", "$[5; ∞[$", "$]−5; 1]$", "$]−5; 5[$", "∅"],
    correct: 3,
    solution: "მრიცხველი: $x^2-6x+5\\ge0$, ანუ $(x-1)(x-5)\\ge0$, $x\\le1$ ან $x\\ge5$.<br><br>მნიშვნელი: $25-x^2>0$, $-5<x<5$.<br><br>თანაკვეთა: $]-5;1]$.<br><br><strong>პასუხი:</strong> დ) $]-5;1]$.",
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

//2
  {
    question: "$𝑦 = 𝑓(𝑥)$ ფუნქციის მნიშვნელობათა სიმრავლეა $[−5; 3]$. იპოვეთ $𝑦 = 3𝑓(𝑥) − 12$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: ["$[3; −3]$", "$[−9; 3]$", "$[−27; −3]$", "$[−12; −3]$", "$[−22; 3]$", "$[−12; −9]$"],
    correct: 2,
    solution: "$-5\\le f(x)\\le3$, ამიტომ $-15\\le3f(x)\\le9$ და $-27\\le3f(x)-12\\le-3$.<br><br><strong>პასუხი:</strong> გ) $[-27;-3]$.",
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

//3
  {
    question: "$𝑦 = 𝑎𝑥^2 + 𝑏𝑥 + 𝑐$ პარაბოლის წვერო მდებარეობს $(1; 8)$ წერტილში და გადის $(2; -12)$ წერტილში. იპოვეთ $𝑎 + 𝑏 + 𝑐$.",
    options: ["$6$", "$7$", "$8$", "$9$", "$10$", "$11$"],
    correct: 2,
    solution: "$a+b+c=y(1)$, ხოლო $x=1$-ზე პარაბოლა თავის წვეროშია: $y(1)=8$.<br><br><strong>პასუხი:</strong> გ) $8$.",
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

//4
  {
    question: "გამოთვალეთ $𝑓(5)$, თუ ცნობილია, რომ $𝑔(𝑥) = 𝑓(𝑥) + 𝑥^2$ ფუნქცია კენტია და $𝑓(−5) = 1$.",
    options: ["$-51$", "$51$", "$-50$", "$50$", "$-49$", "$49$"],
    correct: 0,
    solution: "$g(-5)=f(-5)+25=26$. $g$ კენტია, ამიტომ $g(5)=-26$.<br><br>$f(5)=g(5)-25=-51$.<br><br><strong>პასუხი:</strong> ა) $-51$.",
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
    question: "$y = f(x)$ ფუნქცია ლუწია და $f(3) + f(-5) = 7$. იპოვეთ $7f(3) + 8 f(-5) - 2f(-3) - 3f(5)$.",
    options: ["$30$", "$31$", "$32$", "$33$", "$34$", "$35$"],
    correct: 5,
    solution: "$f$ ლუწია: $f(-3)=f(3)$, $f(5)=f(-5)$.<br><br>$7f(3)+8f(-5)-2f(3)-3f(-5)=5\\big(f(3)+f(-5)\\big)=35$.<br><br><strong>პასუხი:</strong> ვ) $35$.",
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
  //6
  {
  image: "quizzes/class-9/images/image1.webp",
    question: "ნახაზზე მოცემული $𝑦 = 𝑎𝑥^2 + 𝑏𝑥 + 𝑐$ ფუნქციისათვის განსაზღვრეთ $𝑎$, $𝑏$ და $𝑐$ კოეფიციენტების ნიშნები:",
    options: ["$𝑎 > 0; 𝑏 > 0; 𝑐 > 0$", "$𝑎 < 0; 𝑏 > 0; 𝑐 > 0$", "$𝑎 < 0; 𝑏 < 0; 𝑐 > 0$", "$𝑎 < 0; 𝑏 < 0; 𝑐 < 0$", "$𝑎 < 0; 𝑏 > 0; 𝑐 < 0$", "$𝑎 > 0; 𝑏 < 0; 𝑐 > 0$"],
    correct: 2,
    solution: "პარაბოლის შტოები ქვემოთაა მიმართული: $a<0$.<br><br>წვეროს აბსცისა $-\\dfrac{b}{2a}<0$, ხოლო $a<0$, ამიტომ $b<0$.<br><br>$Oy$ ღერძს კვეთს დადებით ნაწილში: $c>0$.<br><br><strong>პასუხი:</strong> გ) $a<0;\\ b<0;\\ c>0$.",
    tags: [],
  area: "algebra",
  topics: ["quadratic-func"],
  grade: 9,
  difficulty: 1,
  type: ["graph"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },

//7
  {
    question: "იპოვეთ $𝑎$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑦 = 𝑥^2 − 6𝑎𝑥 + 4 + 8𝑎^2$ პარაბოლის წვერო მოთავსებულია მეორე მეოთხედში.",
    options: ["$𝑎 ∈ ]−2; 2[$", "$𝑎 ∈ ]−2; 0[$", "$𝑎 = −1$", "$𝑎 ∈ ]0; 2[$", "$𝑎 ∈ ]−4; 0[$", "$𝑎 < 0$"],
    correct: 1,
    solution: "წვერო: $x_0=3a$, $y_0=9a^2-18a^2+4+8a^2=4-a^2$.<br><br>მეორე მეოთხედში: $3a<0$ და $4-a^2>0$, ანუ $-2<a<0$.<br><br><strong>პასუხი:</strong> ბ) $a\\in\\,]-2;0[$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//8
  {
    question: "ცნობილია, რომ $𝑓(𝑥) = 𝑥^2 + 𝑏𝑥 + 𝑐$ ფუნქცია ღებულობს მხოლოდ არაუარყოფით მნიშვნელობებს. იპოვეთ $(b+c)$ გამოსახულების უმცირესი მნიშვნელობა.",
    options: ["$-3$", "$-1$", "$3$", "$5$", "$7$", "$8$"],
    correct: 1,
    solution: "$f(x)\\ge0$ ყველა $x$-ზე, ამიტომ $D=b^2-4c\\le0$, $c\\ge\\dfrac{b^2}{4}$.<br><br>$b+c\\ge b+\\dfrac{b^2}{4}=\\dfrac{(b+2)^2}{4}-1\\ge-1$. ტოლობა: $b=-2$, $c=1$.<br><br><strong>პასუხი:</strong> ბ) $-1$.",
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

//9
  {
    question: "$\\left\\{ \\begin{array}{l} -2x^2 - 5x + 18 \\ge 0 \\\\ x^2 + 4x - 5 \\le 0 \\end{array} \\right.$ უტოლობათა სისტემის მთელ ამონახსნთა რაოდენობაა:",
    options: ["$6$", "$5$", "$4$", "$3$", "$2$", "$1$"],
    correct: 0,
    solution: "$2x^2+5x-18\\le0$: ფესვები $-4{,}5$ და $2$, ამიტომ $-4{,}5\\le x\\le2$.<br><br>$(x+5)(x-1)\\le0$: $-5\\le x\\le1$.<br><br>თანაკვეთა $[-4{,}5;1]$, მთელი რიცხვები $-4,-3,-2,-1,0,1$ — სულ $6$.<br><br><strong>პასუხი:</strong> ა) $6$.",
    tags: [],
    area: "algebra",
    topics: ["diophantine","quadratic-ineq","linear-systems"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//10
  {
    question: "იპოვეთ $𝑎$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑎𝑥^2 + 2(1 + 𝑎)𝑥 + 9𝑎 + 4 < 0$ შესრულდება ცვლადის ნებისმიერი ნამდვილი მნიშვნელობისთვის:",
    options: ["$𝑎 < 0{,}25$", "$]−0{,}25; 0{,}5[$", "$]−1; 5[$", "$𝑎 > −1$", "$𝑎 < −0{,}5$", "$𝑎 > 2$"],
    correct: 4,
    solution: "$a=0$-ზე $2x+4<0$ ყველა $x$-ზე არ სრულდება. საჭიროა $a<0$ და $D<0$.<br><br>$\\dfrac{D}{4}=(1+a)^2-a(9a+4)=-8a^2-2a+1<0$, ანუ $8a^2+2a-1>0$, $a<-\\dfrac12$ ან $a>\\dfrac14$.<br><br>$a<0$-თან ერთად: $a<-0{,}5$.<br><br><strong>პასუხი:</strong> ე) $a<-0{,}5$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//11
  {
    question: "იპოვეთ $𝑐$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑦 = 𝑥^2 + 6𝑥 + 𝑐$ პარაბოლას წვერო დაშორებულია კოორდინატთა სათავიდან $5$ ერთეულის ტოლი მანძილით?",
    options: ["$5$ და $13$", "$5$", "$7$", "$3$ და $12$", "$1{,}3$ და $2$", "$13$"],
    correct: 0,
    solution: "წვერო: $(-3;\\,c-9)$. მანძილი სათავემდე: $9+(c-9)^2=25$.<br><br>$c-9=\\pm4$, $c=13$ ან $c=5$.<br><br><strong>პასუხი:</strong> ა) $5$ და $13$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//12
  {
    question: "$2x - y = 5$ წრფეზე იპოვეთ ისეთი $M$ წერტილი, რომ მანძილი $M$ წერტილიდან $A(-7; 1)$ წერტილამდე იყოს უმცირესი.",
    options: ["$(0; -5)$", "$(1; -5)$", "$(3; -5)$", "$(-2; -9)$", "$(0; -5)$", "$(1; -3)$"],
    correct: 5,
    solution: "უმცირესი მანძილი $A$-დან წრფეზე დაშვებული მართობის ფუძემდეა. წრფის ნორმალი $(2;-1)$, ამიტომ $M=(-7+2t;\\,1-t)$.<br><br>$2(-7+2t)-(1-t)=5$, $5t=20$, $t=4$, $M(1;-3)$.<br><br><strong>პასუხი:</strong> ვ) $(1;-3)$.",
    tags: [],
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//13
  {
    question: "იპოვეთ $𝑎$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑦 = 𝑥^2 − 2𝑎𝑥 + 5$ ფუნქცია იზრდება $[−3; −2]$ შუალედში?",
    options: ["$𝑎 = −3$", "$𝑎 ≤ −3$", "$𝑎 ∈ ]−3; 0[$", "$𝑎 ≥ −2$", "$𝑎 ≥ −3$", "$𝑎 = −4$"],
    correct: 1,
    solution: "პარაბოლის შტოები ზემოთაა, წვერო $x=a$-ზეა, ფუნქცია იზრდება $[a;+\\infty[$-ზე.<br><br>$[-3;-2]$ ამ შუალედში უნდა იყოს: $a\\le-3$.<br><br><strong>პასუხი:</strong> ბ) $a\\le-3$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//14
  {
    question: "$𝑓(𝑥)$ ფუნქცია განსაზღვრულია $ℝ$ სიმრავლეზე. მაშინ $𝑓(𝑥) + 𝑓(−𝑥)$ აუცილებლად:",
    options: ["ზრდადია", "კლებადია", "ლუწია", "კენტია", "აქვს ლუწი რაოდენობის ნული", "არც ერთი პასუხი არ არის სწორი"],
    correct: 2,
    solution: "$g(x)=f(x)+f(-x)$. $g(-x)=f(-x)+f(x)=g(x)$, ამიტომ $g$ ყოველთვის ლუწია.<br><br><strong>პასუხი:</strong> გ) ლუწია.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//15
  {
    question: "$𝑦 = 𝑓(𝑥)$ კენტი ფუნქციაა და განსაზღვრულია $ℝ$ სიმრავლეზე. თუ ამ ფუნქციას აქვს მხოლოდ ორი დადებითი ნული, მაშინ მისი ყველა ნულების რაოდენობა იქნება:",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "ვერ დავადგენთ"],
    correct: 3,
    solution: "კენტი ფუნქციისთვის $f(0)=0$, ხოლო ყოველ დადებით $x_0$ ნულს შეესაბამება $-x_0$ ნული.<br><br>ნულები: $0$, ორი დადებითი და ორი უარყოფითი — სულ $5$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//16
  {
    question: "მართკუთხა სამკუთხედში ჩახაზული წრეწირი, შეხების წერტილით ჰიპოტენუზას ყოფს $8$სმ და $12$სმ სიგრძის მონაკვეთებად. იპოვეთ ამ სამკუთხედის ფართობი.",
    options: ["$84$", "$88$", "$90$", "$92$", "$94$", "$96$"],
    correct: 5,
    solution: "ვთქვათ მართი კუთხის წვეროდან შეხების წერტილებამდე მანძილი $x$-ია. კათეტები $x+8$ და $x+12$, ჰიპოტენუზა $20$.<br><br>$(x+8)^2+(x+12)^2=400$, $x^2+20x-96=0$, $x=4$. კათეტები $12$ და $16$.<br><br>ფართობი: $\\dfrac{12\\cdot16}{2}=96$.<br><br><strong>პასუხი:</strong> ვ) $96$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle","inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//17
  {
    question: "$ABC$ მართკუთხა სამკუთხედში $AB$ ჰიპოტენუზისადმი გავლებულია $CM$ სიმაღლე. $ACM$ სამკუთხედის ფართობია $6$სმ$^2$, ხოლო $BCM$ სამკუთხედის ფართობი — $54$სმ$^2$. იპოვეთ $ABC$ სამკუთხედის კათეტთა ჯამი.",
    options: ["$10\\sqrt{12}$", "$12$", "$6\\sqrt{8}$", "$11$", "$8\\sqrt{10}$", "$9$"],
    correct: 4,
    solution: "$ACM$ და $CBM$ მსგავსია, ფართობების შეფარდება $6:54=1:9$, ამიტომ მსგავსების კოეფიციენტია $3$: $CB=3AC$.<br><br>$S_{ABC}=60=\\dfrac{AC\\cdot CB}{2}$, $3AC^2=120$, $AC=2\\sqrt{10}$, $CB=6\\sqrt{10}$.<br><br>ჯამი: $8\\sqrt{10}$.<br><br><strong>პასუხი:</strong> ე) $8\\sqrt{10}$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//18
  {
    question: "$ABC$ სამკუთხედში $∠A=30°$. $B$ და $C$ წვეროებიდან მოპირდაპირე გვერდებზე დაშვებული სიმაღლეები $2$სმ და $3$სმ-ის ტოლია. იპოვეთ $ABC$ სამკუთხედის ფართობი.",
    options: ["$7$სმ$^2$", "$6$სმ$^2$", "$7{,}5$სმ$^2$", "$8$სმ$^2$", "$6{,}5$სმ$^2$", "$8{,}5$სმ$^2$"],
    correct: 1,
    solution: "$B$-დან $AC$-ზე დაშვებული სიმაღლე $h_B=AB\\sin A$, ამიტომ $AB=\\dfrac{2}{\\sin30^\\circ}=4$.<br><br>$S=\\dfrac{AB\\cdot h_C}{2}=\\dfrac{4\\cdot3}{2}=6$.<br><br><strong>პასუხი:</strong> ბ) $6$სმ$^2$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//19
  {
    question: "$ABC$ სამკუთხედში გავლებულია $BM$ და $CN$ მედიანები, რომლებიც $K$ წერტილში იკვეთებიან. იპოვეთ $BKC$ სამკუთხედის ფართობი, თუ $ABC$ სამკუთხედის ფართობი $24$სმ$^2$-ია.",
    options: ["$4$", "$6$", "$8$", "$10$", "$11$", "$13$"],
    correct: 2,
    solution: "$K$ მედიანების გადაკვეთის წერტილია. $K$-დან $BC$-მდე მანძილი $A$-დან $BC$-მდე მანძილის $\\dfrac13$-ია.<br><br>$S_{BKC}=\\dfrac13S_{ABC}=8$.<br><br><strong>პასუხი:</strong> გ) $8$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//20
  {
    warning: "ყველა პასუხი ჩათვლილია",
    question: "სამკუთხედის გვერდის პარალელურმა წრფემ სამკუთხედის ფართობი გაყო შეფარდებით $16 : 25$. რა შეფარდებით გაყოფს ეს წრფე სამკუთხედის გვერდს, მასთან გადაკვეთის წერტილით.",
    options: ["$4 : 3$", "$3 : 7$", "$4 : 7$", "$2 : 3$", "$4 : 5$", "$2 : 5$"],
    correct: [0,1,2,3,4,5],
    solution: "<strong>ამ ამოცანაში ყველა პასუხი ჩაითვალა სწორად.</strong><br><br>წრფე ჩამოჭრის მსგავს სამკუთხედს. თუ მისი და დარჩენილი ტრაპეციის ფართობები $16:25$-ია, მცირე და მთელი სამკუთხედის ფართობები $16:41$-ია, მსგავსების კოეფიციენტი $\\dfrac{4}{\\sqrt{41}}$ და გვერდი იყოფა $4:(\\sqrt{41}-4)$ შეფარდებით — ეს პასუხებში არ არის.<br><br>თუ $16:25$ მცირე და მთელი სამკუთხედის შეფარდებად გავიგებთ, კოეფიციენტი $\\dfrac45$-ია და გვერდი $4:1$ შეფარდებით იყოფა — ესეც არ არის პასუხებში.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//21
  {
    question: "მართკუთხედის კუთხის ბისექტრისა მისსავე დიაგონალს ყოფს $1 : 4$ შეფარდებით. იპოვეთ მართკუთხედის პერიმეტრი, თუ მისი ფართობი $36$მ$^2$-ია.",
    options: ["$28$", "$30$", "$32$", "$31$", "$29$", "$26$"],
    correct: 1,
    solution: "$ABCD$ მართკუთხედში $A$ კუთხის ბისექტრისა $BD$ დიაგონალს კვეთს და $ABD$ სამკუთხედში ბისექტრისის თვისებით $AB:AD=1:4$.<br><br>$AB=x$, $AD=4x$, $4x^2=36$, $x=3$. გვერდები $3$ და $12$.<br><br>პერიმეტრი: $2(3+12)=30$.<br><br><strong>პასუხი:</strong> ბ) $30$.",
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

//22
  {
    question: "$ABC$ სამკუთხედში $AB=13$სმ, $BC=14$სმ, $AC=15$სმ. სამკუთხედის შიგნით აღებულია $M$ წერტილი, რომელიც $AB$ გვერდიდან დაშორებულია $6$სმ-ით, ხოლო $BC$ გვერდიდან — $3$სმ-ით. იპოვეთ მანძილი $M$ წერტილიდან $AC$ გვერდამდე.",
    options: ["$2{,}8$სმ", "$3{,}2$სმ", "$3{,}4$სმ", "$3{,}1$სმ", "$2{,}9$სმ", "$2{,}6$სმ"],
    correct: 1,
    solution: "ჰერონის ფორმულით $S_{ABC}=\\sqrt{21\\cdot8\\cdot7\\cdot6}=84$.<br><br>$S_{ABC}=S_{MAB}+S_{MBC}+S_{MAC}$: $84=\\dfrac{13\\cdot6}{2}+\\dfrac{14\\cdot3}{2}+\\dfrac{15x}{2}=39+21+7{,}5x$.<br><br>$7{,}5x=24$, $x=3{,}2$.<br><br><strong>პასუხი:</strong> ბ) $3{,}2$სმ.",
    tags: [],
    area: "geometry",
    topics: ["area-formulas","heron"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//23
  {
    question: "$KLM$ სამკუთხედის $KL$ და $LM$ გვერდებზე აღებულია $A$ და $B$ წერტილები. $KB$ და $MA$ მონაკვეთები იკვეთებიან $C$ წერტილში. $KAC$, $MBC$ და $KCM$ სამკუთხედების ფართობები შესაბამისად ტოლია $3$-ის, $1$-ის და $3$-ის. იპოვეთ $ALC$ სამკუთხედის ფართობი.",
    options: ["$1$", "$1{,}5$", "$2$", "$2{,}5$", "$3$", "$3{,}5$"],
    correct: 4,
    solution: "ვთქვათ $S_{ALC}=x$, $S_{LBC}=y$. საერთო სიმაღლის მქონე სამკუთხედების ფართობები ფუძეების პროპორციულია.<br><br>$\\dfrac{AC}{CM}=\\dfrac{S_{KAC}}{S_{KCM}}=\\dfrac33=1$ და $\\dfrac{AC}{CM}=\\dfrac{S_{LAC}}{S_{LCM}}=\\dfrac{x}{y+1}$, ამიტომ $x=y+1$.<br><br>$\\dfrac{KC}{CB}=\\dfrac{S_{KCM}}{S_{BCM}}=3$ და $\\dfrac{KC}{CB}=\\dfrac{S_{KCL}}{S_{BCL}}=\\dfrac{3+x}{y}$, ამიტომ $3y=3+x$.<br><br>$3y=y+4$, $y=2$, $x=3$.<br><br><strong>პასუხი:</strong> ე) $3$.",
    tags: [],
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//24
  {
    question: "$MN$ მონაკვეთი წრეწირის დიამეტრია, $K$ წერტილი კი ამ წრეწირის გარეთ მდებარეობს. $MK$ და $NK$ მონაკვეთები წრეწირს შესაბამისად $A$ და $B$ წერტილებში კვეთენ. $S_{AKB} : S_{MNK} = 1 : 4$. იპოვეთ $∠ANK$.",
    options: ["$75°$", "$60°$", "$50°$", "$45°$", "$30°$", "$15°$"],
    correct: 4,
    solution: "$KA\\cdot KM=KB\\cdot KN$, ამიტომ $AKB$ და $NKM$ მსგავსია ($A\\leftrightarrow N$, $B\\leftrightarrow M$). ფართობების შეფარდება $1:4$, მსგავსების კოეფიციენტი $\\dfrac12$: $\\dfrac{KA}{KN}=\\dfrac12$.<br><br>$MN$ დიამეტრია, ამიტომ $\\angle MAN=90^\\circ$ და $KAN$ მართკუთხა სამკუთხედია: $\\cos K=\\dfrac{KA}{KN}=\\dfrac12$, $\\angle K=60^\\circ$.<br><br>$\\angle ANK=90^\\circ-60^\\circ=30^\\circ$.<br><br><strong>პასუხი:</strong> ე) $30^\\circ$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//25
  {
    question: "$ABCD$ მართკუთხედში $B$ წერტილიდან $AC$ დიაგონალისადმი გავლებული მართობი $AD$ გვერდს $M$ წერტილში კვეთს. $M$ წერტილი თანაბრადაა დაშორებული $B$ და $D$ წვეროებიდან. იპოვეთ $S_{ABCD}$, თუ $BC = 9\\sqrt{3}$.",
    options: ["$54\\sqrt{3}$", "$27\\sqrt{3}$", "$36\\sqrt{6}$", "$45\\sqrt{6}$", "$63\\sqrt{6}$", "$81\\sqrt{3}$"],
    correct: 5,
    solution: "$A(0;0)$, $B(0;a)$, $C(b;a)$, $D(b;0)$, $b=9\\sqrt3$, $M(m;0)$.<br><br>$BM\\perp AC$: $mb-a^2=0$, $m=\\dfrac{a^2}{b}$. $MB=MD$: $m^2+a^2=(b-m)^2$, $a^2=b^2-2bm=b^2-2a^2$, $a^2=\\dfrac{b^2}{3}=81$, $a=9$.<br><br>$S=9\\cdot9\\sqrt3=81\\sqrt3$.<br><br><strong>პასუხი:</strong> ვ) $81\\sqrt{3}$.",
    tags: [],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
