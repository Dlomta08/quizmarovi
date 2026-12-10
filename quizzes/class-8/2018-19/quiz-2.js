quizData = [
  //1
  {
    question: "ჩაწერეთ $0{,}2(88)$ წილადის სახით.",
    options: ["$17/99$", "$19/90$", "$23/135$", "$42/55$", "$13/45$", "$7/33$"],
    correct: 4,
    solution: "თუ $u=0{,}2888\\ldots$, მაშინ $10u=2{,}888\\ldots$ და $100u=28{,}888\\ldots$. გამოკლებით $90u=26$.<br><br><strong>პასუხი:</strong> ე) $13/45$.",
    area: "algebra",
    topics: ["fractions"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "იპოვეთ $y=\\sqrt{-\\sqrt{-x}}$ ფუნქციის განსაზღვრის არე.",
    options: ["$\\varnothing$", "$\\mathbb R$", "$x\\le0$", "$x\\ge0$", "$x=0$", "$x<0$"],
    correct: 4,
    solution: "შიდა ფესვისთვის $x\\le0$. გარე ფესვისთვის $-\\sqrt{-x}\\ge0$, ხოლო ეს გამოსახულება არადადებითია. ამიტომ $\\sqrt{-x}=0$.<br><br><strong>პასუხი:</strong> ე) $x=0$.",
    area: "algebra",
    topics: ["function-basics"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "იპოვეთ სამკუთხედის მედიანების გადაკვეთის წერტილიდან გვერდამდე მანძილი, თუ ამ გვერდზე დაშვებული სიმაღლე $18$-ის ტოლია.",
    options: ["პირობა არასაკმარისია", "$6$", "$5$", "$8$", "$9$", "$12$"],
    correct: 1,
    solution: "მედიანების გადაკვეთის წერტილი მედიანას წვეროდან $2:1$ შეფარდებით ყოფს. მონაკვეთზე გვერდიდან მართობული მანძილი წრფივად იცვლება. ამიტომ ცენტროიდის მანძილი გვერდამდე წვეროს სიმაღლის მესამედია.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    area: "geometry",
    topics: ["notable-points"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "გამოთვალეთ $\\lvert1-\\sqrt{199}\\rvert+\\lvert2-\\sqrt{199}\\rvert+\\cdots+\\lvert28-\\sqrt{199}\\rvert$.",
    options: ["$196$", "$0$", "$200-14\\sqrt{199}$", "$28\\sqrt{199}$", "$128$", "$28$"],
    correct: 0,
    solution: "$14<\\sqrt{199}<15$, ამიტომ პირველი $14$ მოდული არის $\\sqrt{199}-k$, ხოლო შემდეგი $14$ არის $k-\\sqrt{199}$. დავაწყვილოთ $k$ და $k+14$, სადაც $1\\le k\\le14$. თითოეული წყვილის ჯამია $14$.<br><br><strong>პასუხი:</strong> ა) $196$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "$ABC$ სამკუთხედში $\\angle B=120^\\circ$ და $BK$ ბისექტრისაა. $K$ წერტილზე გავლებული $AB$-ს პარალელური წრფე $BC$-ს კვეთს $D$ წერტილში. იპოვეთ $BC$, თუ $AB=3$ და $BD=2$.",
    options: ["$2{,}4$", "$6$", "$3{,}6$", "$8$", "$4{,}8$", "$5$"],
    correct: 1,
    solution: "$\\angle KBD=60^\\circ$, რადგან $BK$ ბისექტრისაა. $KD\\parallel AB$-ის გამო $\\angle BDK=180^\\circ-120^\\circ=60^\\circ$. ამიტომ $BDK$ ტოლგვერდაა და $DK=2$. $CDK\\sim CBA$, ამიტომ $CD/BC=DK/AB=2/3$. აქედან $BD=BC/3=2$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "ამოხსენით $\\sqrt{-3x-2}<1$.",
    options: ["$x>-1$", "$x<-1$", "$x\\in(-1;-2/3]$", "$\\varnothing$", "$x\\in(-2;-1/3)$", "$\\mathbb R$"],
    correct: 2,
    solution: "ფესვის დასაშვებად საჭიროა $-3x-2\\ge0$. ორივე მხარის კვადრატში აყვანით დამატებით $-3x-2<1$. ერთად მივიღებთ $0\\le-3x-2<1$.<br><br><strong>პასუხი:</strong> გ) $(-1;-2/3]$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "იპოვეთ $\\sqrt{x^2+4-4x}=3$ განტოლების ფესვთა ჯამი.",
    options: ["$2$", "$0$", "$3$", "$1$", "$4$", "$5$"],
    correct: 4,
    solution: "ფესვქვეშა გამოსახულებაა $(x-2)^2$, ამიტომ $\\lvert x-2\\rvert=3$. ფესვებია $5$ და $-1$.<br><br><strong>პასუხი:</strong> ე) $4$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    image: "quizzes/class-8/images/2018-19-q2-1.webp",
    question: "$ABCD$ პარალელოგრამში $M$ წერტილი $BC$ გვერდზეა, $N$ კი $AD$ გვერდზე. $AM$ და $BN$ იკვეთება $K$ წერტილში. იპოვეთ $BK:KN$, თუ $BM:MC=3:1$ და $AN:ND=1:2$.",
    options: ["$4:3$", "$5:2$", "$8:7$", "$7:2$", "$8:5$", "$9:4$"],
    correct: 5,
    solution: "$BM\\parallel AN$, ამიტომ $BKM$ და $NKA$ სამკუთხედები მსგავსია. მაშასადამე $BK/KN=BM/AN$. $BM=3BC/4$, $AN=AD/3$ და $BC=AD$.<br><br><strong>პასუხი:</strong> ვ) $9:4$.",
    area: "geometry",
    topics: ["parallelogram"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "ცნობილია, რომ $\\sqrt{xy}=\\sqrt x\\cdot\\sqrt{-y}$. რომელი პირობაა აუცილებლად ჭეშმარიტი?",
    options: ["$x+y>0$", "$x-y>0$", "$xy=0$", "$x>0$", "$x^2+y>4$", "$y>0$"],
    correct: 2,
    solution: "თუ ყველა ფესვი განსაზღვრულია, ორივე მხარე არაუარყოფითია. ტოლობის კვადრატში აყვანით $xy=x(-y)=-xy$, ამიტომ $2xy=0$.<br><br><strong>პასუხი:</strong> გ) $xy=0$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    image: "quizzes/class-8/images/2018-19-q2-2.webp",
    question: "რომელი უტოლობის ამონახსნთა სიმრავლეა სურათზე დაშტრიხული არე?",
    options: ["$3y+2x\\ge6$", "$3x+2y\\le6$", "$3y-2x\\ge6$", "$3x-2y\\le6$", "$3y+2x\\ge5$", "$3y-2x\\le1$"],
    correct: 0,
    solution: "საზღვარი გადის $(3;0)$ და $(0;2)$ წერტილებზე, ამიტომ მისი განტოლებაა $2x+3y=6$. დაშტრიხულია წრფის ზემოთ მდებარე მხარე და საზღვარიც შედის.<br><br><strong>პასუხი:</strong> ა) $3y+2x\\ge6$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "$a$ წრფის სხვადასხვა მხარეს მდებარე $E$ და $F$ წერტილებიდან წრფემდე მანძილებია $1{,}2$ და $1{,}8$. $EF$ მონაკვეთზე $ET:TF=1:4$. იპოვეთ მანძილი $T$ წერტილიდან $a$ წრფემდე.",
    options: ["$0{,}3$", "$0{,}4$", "$0{,}5$", "$0{,}6$", "$0{,}8$", "$0{,}9$"],
    correct: 3,
    solution: "ავიღოთ $E$-ს ნიშნიანი მანძილი $1{,}2$, ხოლო $F$-ისა $-1{,}8$. $T$ მონაკვეთის მეხუთედზეა $E$-დან, ამიტომ მისი ნიშნიანი მანძილია $1{,}2+(-1{,}8-1{,}2)/5=0{,}6$.<br><br><strong>პასუხი:</strong> დ) $0{,}6$.",
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "გამოთვალეთ $\\sqrt{16+6\\sqrt7}+\\sqrt{32-10\\sqrt7}$.",
    options: ["$2\\sqrt7$", "$2-\\sqrt7$", "$3$", "$8$", "$2+\\sqrt7$", "$5$"],
    correct: 3,
    solution: "$16+6\\sqrt7=(3+\\sqrt7)^2$, ხოლო $32-10\\sqrt7=(5-\\sqrt7)^2$. ორივე საფუძველი დადებითია, ამიტომ ფესვების ჯამია $3+\\sqrt7+5-\\sqrt7$.<br><br><strong>პასუხი:</strong> დ) $8$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "ამოხსენით $-4\\le1-\\frac{x-2}{3}\\le-3$.",
    options: ["$4\\le x\\le15$", "$14\\le x\\le17$", "$-14\\le x\\le-7$", "$8\\le x\\le13$", "$-6\\le x\\le-7$", "$9\\le x\\le10$"],
    correct: 1,
    solution: "გამოვაკლოთ $1$: $-5\\le-(x-2)/3\\le-4$. $-3$-ზე გამრავლებით და ნიშნების შებრუნებით $12\\le x-2\\le15$.<br><br><strong>პასუხი:</strong> ბ) $14\\le x\\le17$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "$A$ წერტილიდან წრეწირის უახლოეს წერტილამდე მანძილია $2$ სმ, ხოლო $A$-დან გავლებული მხების სიგრძეა $2\\sqrt6$ სმ. იპოვეთ რადიუსი.",
    options: ["$5$ სმ", "$4$ სმ", "$6$ სმ", "$2{,}5$ სმ", "$3{,}6$ სმ", "$3$ სმ"],
    correct: 0,
    solution: "თუ რადიუსია $r$, ცენტრიდან $A$-მდე მანძილია $r+2$. შეხების წერტილში რადიუსი მხების მართობულია, ამიტომ $(r+2)^2=r^2+(2\\sqrt6)^2$. გამარტივებით $4r+4=24$.<br><br><strong>პასუხი:</strong> ა) $5$ სმ.",
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "გამოთვალეთ $\\frac{\\sqrt3}{\\sqrt{\\sqrt3+4}+2}-\\frac{\\sqrt3}{\\sqrt{\\sqrt3+4}-2}$.",
    options: ["$-2$", "$\\sqrt3$", "$3$", "$\\sqrt3+2$", "$-4$", "$\\sqrt3-1$"],
    correct: 4,
    solution: "დავსვათ $t=\\sqrt{\\sqrt3+4}$. საერთო მნიშვნელზე გადაყვანით სხვაობაა $\\sqrt3((t-2)-(t+2))/(t^2-4)$. მნიშვნელი $\\sqrt3$-ია, მრიცხველი კი $-4\\sqrt3$.<br><br><strong>პასუხი:</strong> ე) $-4$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "ზრდადობით დაალაგეთ $a=\\sqrt2+\\sqrt7$, $b=5-\\sqrt2$, $c=\\sqrt{11}-\\sqrt3$.",
    options: ["$a, b, c$", "$a, c, b$", "$b, a, c$", "$b, c, a$", "$c, a, b$", "$c, b, a$"],
    correct: 5,
    solution: "$1{,}4<\\sqrt2<1{,}5$ და $\\sqrt7>2{,}6$, ამიტომ $a>4$, ხოლო $3{,}5<b<3{,}6$. $\\sqrt{11}<3{,}4$ და $\\sqrt3>1{,}7$, ამიტომ $c<1{,}7$.<br><br><strong>პასუხი:</strong> ვ) $c,b,a$.",
    area: "algebra",
    topics: ["numeric-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "$ABCD$ რომბის დიაგონალებია $AC=16$ და $BD=8$. იპოვეთ $BCD$ სამკუთხედზე შემოხაზული წრეწირის რადიუსი.",
    options: ["$2$", "$3{,}5$", "$4$", "$4{,}5$", "$5$", "$6{,}5$"],
    correct: 4,
    solution: "რომბის დიაგონალები შუაზე იყოფა და მართობულია. ამიტომ $BC=CD=\\sqrt{8^2+4^2}=\\sqrt{80}$. $BCD$-ის ფართობია $8\\cdot8/2=32$. შემოხაზული წრის ფორმულით $R=BC\\cdot CD\\cdot BD/(4S)=80\\cdot8/(4\\cdot32)$.<br><br><strong>პასუხი:</strong> ე) $5$.",
    area: "geometry",
    topics: ["inscribed-circum","rhombus-rect-sq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "იპოვეთ უდიდესი მთელი რიცხვი, რომელიც $\\sqrt{48}-\\sqrt{75}$-ზე ნაკლებია.",
    options: ["$-2$", "$0$", "$-3$", "$1$", "$-4$", "$-5$"],
    correct: 0,
    solution: "$\\sqrt{48}-\\sqrt{75}=4\\sqrt3-5\\sqrt3=-\\sqrt3$. ეს რიცხვი $-2$-სა და $-1$-ს შორისაა.<br><br><strong>პასუხი:</strong> ა) $-2$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "$ABC$ სამკუთხედის $AB$ გვერდზე აღებულია $M$ ისე, რომ $AM:MB=3:2$. რა შეფარდებით ყოფს $BK$ მედიანა $MC$ მონაკვეთს ($M$-დან ათვლით)?",
    options: ["$1/6$", "$5/8$", "$1/4$", "$2/5$", "$2/9$", "$1/3$"],
    correct: 3,
    solution: "$A$ ავიღოთ სათავედ, ხოლო $\\overrightarrow{AB}=\\vec u$ და $\\overrightarrow{AC}=\\vec v$. მაშინ $M=3\\vec u/5$ და $K=\\vec v/2$. გადაკვეთის წერტილი $MC$-ზე არის $(1-t)3\\vec u/5+t\\vec v$, ხოლო $BK$-ზე $(1-s)\\vec u+s\\vec v/2$. კოეფიციენტების შედარებით $s=2t$ და $3(1-t)/5=1-2t$, ამიტომ $t=2/7$.<br><br><strong>პასუხი:</strong> დ) $2/5$.",
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "$100$ პერიმეტრის ტოლფერდა ტრაპეციაში ჩახაზულია $r$ რადიუსის წრეწირი. რამდენი სხვადასხვა ნატურალური მნიშვნელობა შეიძლება მიიღოს $r$-მა?",
    options: ["$2$", "$4$", "$6$", "$8$", "$10$", "$12$"],
    correct: 5,
    solution: "ჩახაზული წრის გამო ფუძეების ჯამი ფერდების ჯამის ტოლია. პერიმეტრი $100$-ია, ამიტომ თითო ფერდი $25$-ია. სიმაღლეა $2r$ და ნამდვილ ტრაპეციაში $0<2r<25$. ყოველი ასეთი $r$ მიიღწევა: ავიღოთ სიმაღლე $2r$ და ფუძეები $25\\pm\\sqrt{25^2-4r^2}$. ორივე დადებითია და ფერდები $25$ გამოდის. ფუძეების შუაწერტილებს შორის შუა წერტილი ოთხივე გვერდიდან $r$-ითაა დაშორებული: ფუძეებიდან ეს სიმაღლის ნახევარია, ფერდებიდან კი შუახაზის ნახევარი გამრავლებული ფერდისა და ფუძის კუთხის სინუსზე, ანუ $(25/2)(2r/25)=r$.<br><br><strong>პასუხი:</strong> ვ) $12$.",
    area: "geometry",
    topics: ["trapezoid","isosceles"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "იპოვეთ $p$, რომლისთვისაც $\\begin{cases}px+9y\\ge27\\\\9x+py\\ge18\\end{cases}$ სისტემას ამონახსნი არ აქვს.",
    options: ["$3$", "$-3$", "$1$", "$-1$", "$9$", "$-9$"],
    correct: 5,
    solution: "თუ $p\\ne\\pm9$, შესაბამის წრფივ განტოლებებს ერთადერთი საერთო წერტილი აქვს, რომელიც ორივე არამკაცრ უტოლობას აკმაყოფილებს. $p=9$-ზე საკმარისია $x+y\\ge3$. $p=-9$-ზე კი უტოლობების შეკრებით მივიღებთ $0\\ge45$-ს, რაც შეუძლებელია.<br><br><strong>პასუხი:</strong> ვ) $-9$.",
    area: "algebra",
    topics: ["linear-systems"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "იპოვეთ იმ მთელი $a$ და $b$ რიცხვების ჯამი, რომლებისთვისაც $(3\\sqrt{20}-2\\sqrt{15})^2=a+b\\sqrt3$.",
    options: ["$30$", "$60$", "$90$", "$120$", "$150$", "$180$"],
    correct: 3,
    solution: "კვადრატში აყვანით მივიღებთ $9\\cdot20+4\\cdot15-12\\sqrt{300}=240-120\\sqrt3$. ამიტომ $a=240$, $b=-120$.<br><br><strong>პასუხი:</strong> დ) $120$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "იპოვეთ $a$-ს მნიშვნელობები, რომელთათვისაც $3x+a>1$ უტოლობის ყოველი ამონახსნი $x-2>a$ უტოლობასაც აკმაყოფილებს.",
    options: ["$[4;+\\infty)$", "$(-14{,}5;-10)$", "$(2{,}5;+\\infty)$", "$(-\\infty;-5/4]$", "$(-\\infty;1{,}25]$", "$(2{,}5;5)$"],
    correct: 3,
    solution: "პირველი უტოლობაა $x>(1-a)/3$, მეორე კი $x>a+2$. პირველი ნახევარწრფე მეორეში შედის მაშინ და მხოლოდ მაშინ, როცა $(1-a)/3\\ge a+2$. ამიტომ $-5\\ge4a$.<br><br><strong>პასუხი:</strong> დ) $(-\\infty;-5/4]$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "$ABC$ სამკუთხედში $A$ და $C$ წვეროებზე გავლებული წრეწირი $AB$ და $BC$ გვერდებს შესაბამისად $M$ და $N$ წერტილებშიც კვეთს. იპოვეთ $MB:BN$, თუ $MB+BN=5$, $AM=2$ და $NC=3$.",
    options: ["$4:3$", "$5:2$", "$8:7$", "$7:2$", "$8:5$", "$9:4$"],
    correct: 2,
    solution: "დავწეროთ $MB=x$, მაშინ $BN=5-x$. წერტილის ხარისხით $BM\\cdot BA=BN\\cdot BC$, ამიტომ $x(x+2)=(5-x)(8-x)$. ფრჩხილების გახსნით $15x=40$, ანუ $x=8/3$. ამიტომ $BN=7/3$.<br><br><strong>პასუხი:</strong> გ) $8:7$.",
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    image: "quizzes/class-8/images/2018-19-q2-3.webp",
    question: "$ABC$ მართკუთხა სამკუთხედში $AK$ და $CM$ მედიანები $T$ წერტილში იკვეთება. $AK$ მედიანის შუაწერტილზე გავლებული $CM$-ის პარალელური წრფე $AB$ ჰიპოტენუზას $N$ წერტილში კვეთს. იპოვეთ $CT$, თუ $MN=1$.",
    options: ["$16/3$", "$14/3$", "$10/3$", "$8/3$", "$4/3$", "$2/3$"],
    correct: 3,
    solution: "$A$ ავიღოთ სათავედ და დავწეროთ $B=\\vec u$, $C=\\vec v$. $AK$-ს შუაწერტილია $(\\vec u+\\vec v)/4$ და $CM$-ის მიმართულებაა $\\vec u/2-\\vec v$. შუაწერტილს დავუმატოთ ამ მიმართულების მეოთხედი და მივიღებთ $N=3\\vec u/8$, რომელიც $AB$-ზეა. $M=\\vec u/2$, ამიტომ $MN=AB/8=1$. მართკუთხა სამკუთხედში $CM=AB/2=4$. მედიანების გადაკვეთის წერტილამდე წვეროდან მანძილია მედიანის $2/3$.<br><br><strong>პასუხი:</strong> დ) $8/3$.",
    area: "geometry",
    topics: ["right-triangle","parallel-lines"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
