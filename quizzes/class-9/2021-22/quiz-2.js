quizData = [
  // 1
  {
    question: "ამოხსენით უტოლობა: $\\frac{{(x - 2x^2)}^3{(3x + 9)}}{- x^2 + 5x - 6} \\leq 0 $",
    options: [],
    solution: "$x-2x^2=-x(2x-1)$, $3x+9=3(x+3)$, $-x^2+5x-6=-(x-2)(x-3)$. უტოლობა ასე ჩაიწერება: $\\dfrac{3x^3(2x-1)^3(x+3)}{(x-2)(x-3)}\\le0$.<br><br>კენტი ხარისხები ნიშანს არ ცვლის, ამიტომ ნიშანი ემთხვევა $\\dfrac{x(2x-1)(x+3)}{(x-2)(x-3)}$-ის ნიშანს. კრიტიკული წერტილები: $-3$, $0$, $\\dfrac12$, $2$, $3$.<br><br>ინტერვალების მეთოდით (მარჯვნიდან „$+$“): $(3;\\infty)$ $+$, $(2;3)$ $-$, $(\\tfrac12;2)$ $+$, $(0;\\tfrac12)$ $-$, $(-3;0)$ $+$, $(-\\infty;-3)$ $-$. ნულები $-3$, $0$, $\\dfrac12$ შედის, $2$ და $3$ — არა.<br><br><strong>პასუხი:</strong> $x\\in(-\\infty;-3]\\cup\\left[0;\\dfrac12\\right]\\cup(2;3)$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "სამკუთხედის სამი გვერდის სიგრძეა $13$სმ, $14$სმ და $15$სმ. იპოვეთ ამ სამკუთხედზე შემოხაზული და ამ სამკუთხედში ჩახაზული წრეწირების რადიუსები.",
    options: [],
    solution: "ნახევარპერიმეტრი $p=21$, ჰერონის ფორმულით $S=\\sqrt{21\\cdot8\\cdot7\\cdot6}=84$.<br><br>$R=\\dfrac{abc}{4S}=\\dfrac{13\\cdot14\\cdot15}{336}=\\dfrac{65}{8}$, $r=\\dfrac{S}{p}=\\dfrac{84}{21}=4$.<br><br><strong>პასუხი:</strong> $R=\\dfrac{65}{8}$ სმ, $r=4$ სმ.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ამოზნექილ $ABCD$ ოთხკუთხედში $AC$ და $BD$ დიაგონალები $O$ წერტილში იკვეთებიან. \nდაამტკიცეთ, რომ $AOB$ და $COD$ სამკუთხედების ფართობების ნამრავლი უდრის $BOC$ და $AOD$ სამკუთხედების ფართობების ნამრავლს.",
    options: [],
    solution: "ვთქვათ $\\angle AOB=\\varphi$, მაშინ $\\angle COD=\\varphi$, ხოლო $\\angle BOC=\\angle AOD=180^\\circ-\\varphi$ და $\\sin(180^\\circ-\\varphi)=\\sin\\varphi$.<br><br>$S_{AOB}\\cdot S_{COD}=\\dfrac12AO\\cdot BO\\sin\\varphi\\cdot\\dfrac12CO\\cdot DO\\sin\\varphi=\\dfrac14AO\\cdot BO\\cdot CO\\cdot DO\\sin^2\\varphi$.<br><br>$S_{BOC}\\cdot S_{AOD}=\\dfrac12BO\\cdot CO\\sin\\varphi\\cdot\\dfrac12AO\\cdot DO\\sin\\varphi$ — იგივე გამოსახულებაა.<br><br><strong>პასუხი:</strong> დამტკიცებულია: $S_{AOB}\\cdot S_{COD}=S_{BOC}\\cdot S_{AOD}$.",
    tags: [],
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 2,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "$a$ პარამეტრის რა მნიშვნელობებისათვის იქნება $ y = (x - 2a)^2 - 3a + 1 $ პარაბოლის წვერო მეორე მეოთხედში?",
    options: [],
    solution: "წვერო: $(2a;\\,1-3a)$.<br><br>მეორე მეოთხედში: $2a<0$ და $1-3a>0$, ანუ $a<0$ (მეორე პირობა მაშინ თავისთავად სრულდება).<br><br><strong>პასუხი:</strong> $a<0$.",
    tags: [],
    area: "algebra",
    topics: ["special-products","linear-func","quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ტრაპეციის დიაგონალი ამ ტრაპეციის ფართობს ყოფს შეფარდებით $3:5$. იპოვეთ რა შეფარდებით გაყოფს ამ ტრაპეციის ფართობს შუა ხაზი?",
    options: [],
    solution: "დიაგონალით მიღებულ ორ სამკუთხედს სიმაღლე საერთო აქვს, ამიტომ მათი ფართობები ფუძეების პროპორციულია: ფუძეები $3k$ და $5k$, შუახაზი $4k$.<br><br>შუახაზი ტრაპეციას ყოფს ორ ტრაპეციად $\\dfrac h2$ სიმაღლით: ფართობები $\\dfrac{3k+4k}{2}\\cdot\\dfrac h2$ და $\\dfrac{4k+5k}{2}\\cdot\\dfrac h2$.<br><br>შეფარდება $7:9$.<br><br><strong>პასუხი:</strong> $7:9$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ ცვლადის ყველა მნიშვნელობა, რომლისთვისაც სამართლიანია: <br><br> ა) $|x - 3| + |x + 2| = 5$ <br><br> ბ) $|x - 1| + |x - 8| > 9$",
    options: [],
    solution: "ა) $|x-3|+|x+2|$ არის $x$-დან $3$-მდე და $-2$-მდე მანძილების ჯამი. ის $\\ge5$-ია და $5$-ის ტოლია ზუსტად მაშინ, როცა $x$ ამ წერტილებს შორისაა: $-2\\le x\\le3$.<br><br>ბ) $1\\le x\\le8$-ზე ჯამი $7$-ია — არ გამოდგება. $x<1$-ზე $9-2x>9$, $x<0$. $x>8$-ზე $2x-9>9$, $x>9$.<br><br><strong>პასუხი:</strong> ა) $x\\in[-2;3]$; ბ) $x\\in(-\\infty;0)\\cup(9;+\\infty)$.",
    tags: [],
    area: "algebra",
    topics: ["abs-eq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
  image: "quizzes/class-9/images/image2.webp",
    question: "სამკუთხედის ფერდი დაყოფილია $4$ ტოლ ნაწილად და დაყოფის წერტილებიდან გავლებულია ფუძის პარალელური მონაკვეთები ისე, როგორც ნახაზზეა ნაჩვენები. \nრას უდრის სამკუთხედის გამუქებული და გაუმუქებული ნაწილების ფართობების შეფარდება?",
    options: [],
    solution: "ვთქვათ სამკუთხედის ფუძეა $b$, სიმაღლე $h$, ფართობი $S=\\dfrac{bh}{2}$. პარალელური მონაკვეთების სიგრძეებია $\\dfrac b4$, $\\dfrac{2b}{4}$, $\\dfrac{3b}{4}$, ზოლების სიმაღლე $\\dfrac h4$.<br><br>$x\\cdot b$ ფუძისა და $\\dfrac h4$ სიმაღლის სამკუთხედის ფართობია $\\dfrac{xS}{4}$. ყოველ ზოლში თეთრი სამკუთხედის ფუძე ზედა მონაკვეთია, შავისა — ქვედა.<br><br>შავი: ზედა სამკუთხედი $\\dfrac{S}{16}$ და ზოლებში $\\dfrac{2+3+4}{16}S$, სულ $\\dfrac{10}{16}S$. თეთრი: $\\dfrac{1+2+3}{16}S=\\dfrac{6}{16}S$.<br><br><strong>პასუხი:</strong> $5:3$.",
    tags: [],
  area: "geometry",
  topics: ["area-ratios"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },
  // 8
  {
    question: "მოცემულია $ x^2 + 2ax - 7a = 0$ კვადრატული განტოლება, რომლის ამონახსნებია $x_1$ და $x_2$. იპოვეთ $ x_1^2 + x_2^2 + x_1x_2$ გამოსახულების მინიმალური მნიშვნელობა.",
    options: [],
    solution: "ვიეტის თეორემით $x_1+x_2=-2a$, $x_1x_2=-7a$. $x_1^2+x_2^2+x_1x_2=(x_1+x_2)^2-x_1x_2=4a^2+7a$.<br><br>ფესვები ნამდვილია, როცა $\\dfrac D4=a^2+7a\\ge0$, ანუ $a\\le-7$ ან $a\\ge0$.<br><br>$4a^2+7a$-ის წვერო $a=-\\dfrac78$ ამ სიმრავლეს არ ეკუთვნის. $a\\ge0$-ზე უმცირესია $a=0$-ზე: $0$; $a\\le-7$-ზე უმცირესია $a=-7$-ზე: $147$.<br><br><strong>პასუხი:</strong> $0$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq","vieta"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$ABC$ სამკუთხედის $AB$ გვერდზე აღებულია $D$ წერტილი და $BC$ გვერდზე $E$ წერტილი ისე, რომ $AD:DB = 2:1$ და $BE:EC = 1:3$. $AE$ და $DC$ იკვეთება $K$ წერტილში. იპოვეთ $AKC$ და $ABC$ სამკუთხედების ფართობების შეფარდება.",
    options: [],
    solution: "მენელაოსის თეორემა $ABE$ სამკუთხედისთვის და $D$, $K$, $C$ წრფისთვის: $\\dfrac{AD}{DB}\\cdot\\dfrac{BC}{CE}\\cdot\\dfrac{EK}{KA}=1$, ანუ $2\\cdot\\dfrac43\\cdot\\dfrac{EK}{KA}=1$, $\\dfrac{EK}{KA}=\\dfrac38$.<br><br>$AK=\\dfrac{8}{11}AE$. $S_{AEC}=\\dfrac{EC}{BC}S_{ABC}=\\dfrac34S_{ABC}$.<br><br>$S_{AKC}=\\dfrac{8}{11}\\cdot\\dfrac34S_{ABC}=\\dfrac{6}{11}S_{ABC}$.<br><br><strong>პასუხი:</strong> $6:11$.",
    tags: [],
    area: "geometry",
    topics: ["area-ratios"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომლისთვისაც $ ax^2 + (2a - 1)x + a + 1 = 0 $ განტოლების ერთი ფესვი იქნება $(-1; 0)$ შუალედში, ხოლო მეორე ფესვი $(0; 1)$ შუალედში.",
    options: [],
    solution: "$f(x)=ax^2+(2a-1)x+a+1$, $a\\ne0$. ფესვი თითო $(-1;0)$-სა და $(0;1)$-ში ნიშნავს, რომ $f$ ნიშანს იცვლის ორივე შუალედზე: $f(-1)f(0)<0$ და $f(0)f(1)<0$.<br><br>$f(-1)=a-2a+1+a+1=2$, $f(0)=a+1$, $f(1)=4a$.<br><br>$f(-1)=2>0$, ამიტომ $f(0)<0$, ანუ $a<-1$. მაშინ $f(1)>0$ უნდა იყოს, ანუ $a>0$ — წინააღმდეგობაა.<br><br><strong>პასუხი:</strong> ასეთი $a$ არ არსებობს.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
