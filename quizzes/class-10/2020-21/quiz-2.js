quizData = [
  // Question 1
  {
    question: "$C_{10}^{2} + C_{10}^{3} = $",
    options: ["$60$", "$90$", "$100$", "$120$", "$165$", "$180$"],
    correct: 4,
    solution: "$\\binom{10}{2}=10\\cdot9/2=45$ და $\\binom{10}{3}=10\\cdot9\\cdot8/6=120$. მათი ჯამია $165$.<br><br><strong>პასუხი:</strong> ე) $165$.",
    tags: ["ბინომი", "კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 2
  {
    question: "თუ $\\vec{m}(2; -1; 3)$ $\\ \\vec{n}(1; 3; k)$ და $\\vec{m} \\perp \\vec{n}$ მაშინ $k$ $=$",
    options: ["$\\frac{1}{2}$", "$3$", "$\\frac{1}{3}$", "$5$", "$\\frac{7}{8}$", "$2$"],
    correct: 2,
    solution: "მართობულობის პირობაა $\\vec m\\cdot\\vec n=0$. კოორდინატებით $2-3+3k=0$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac13$.",
    tags: ["ვექტორები"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 3
  {
    question: "რამდენი განსხვავებული ხერხით შეიძლება $15$ ადამიანის თანაბრად გადანაწილება სამ $A$, $B$ და $C$ ჯგუფში?",
    options: ["$A_{15}^5 \\cdot A_{10}^5$", "$C_{15}^5 \\cdot A_{10}^5$", "$C_{15}^5 \\cdot C_{10}^5$", "$A_{15}^{10}$", "$C_{15}^5$", "$A_{15}^5$"],
    correct: 2,
    solution: "$A$ ჯგუფისთვის $15$ ადამიანიდან ავირჩიოთ $5$, შემდეგ $B$ ჯგუფისთვის დარჩენილი $10$-დან კიდევ $5$. დანარჩენი ხუთი ქმნის $C$ ჯგუფს. ჯგუფის შიგნით რიგს მნიშვნელობა არ აქვს.<br><br><strong>პასუხი:</strong> გ) $C_{15}^5C_{10}^5$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 4
  {
    question: "$ABC$ სამკუთხედში გავლებულია $AD$ ბისექტრისა. გამოსახეთ $\\vec{AD}$ ვექტორი $\\vec{AB}$ და $\\vec{AC}$ ვექტორების საშუალებით, თუ $AB = 4$ და $AC = 6$.",
    options: [
      "$3\\vec{AB} + 2\\vec{AC}$",
      "$3\\vec{AB} − 2\\vec{AC}$",
      "$\\frac{3}{10}\\vec{AB} + \\frac{2}{5}\\vec{AC}$",
      "$\\frac{3}{5}\\vec{AB} + \\frac{2}{5}\\vec{AC}$",
      "$\\frac{3}{10}\\vec{AB} − \\frac{2}{5}\\vec{AC}$",
      "$\\frac{3}{5}\\vec{AB} − \\frac{2}{5}\\vec{AC}$"
    ],
    correct: 3,
    solution: "ბისექტრისის თეორემით $BD:DC=AB:AC=2:3$. ამიტომ $\\overrightarrow{BD}=\\dfrac25(\\overrightarrow{AC}-\\overrightarrow{AB})$. ამას დავუმატოთ $\\overrightarrow{AB}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac35\\overrightarrow{AB}+\\dfrac25\\overrightarrow{AC}$.",
    tags: ["ვექტორები"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 5
  {
    question: "რისი ტოლია $\\vec{AB}$ ვექტორის სიგრძე თუ მოცემულია $\\vec{AC}(2, 6)$ და $\\vec{BC}(-1, 2)$ ვექტორები?",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"],
    correct: 3,
    solution: "$\\overrightarrow{AB}=\\overrightarrow{AC}-\\overrightarrow{BC}=(3;4)$. სიგრძეა $\\sqrt{3^2+4^2}$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: ["ვექტორები", "კუთხეს გამოთვლა"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 6
  {
    question: "ერთ წრფეზე $10$ წერტილია მონიშნული, მის პარალელურ წრფეზე კი $9$ წერტილი. რამდენი განსხვავებული ოთხკუთხედი არსებობს რომლის წვეროები მოცემულ წერტილებშია?",
    options: [
      "$A_{10}^2 \\cdot A_9^2$",
      "$C_{10}^2 \\cdot C_9^2$",
      "$10 \\cdot 9$",
      "$C_9^1 \\cdot C_{10}^3$",
      "$A_9^2 \\cdot 10$",
      "$A_{10}^2 \\cdot 9$"
    ],
    correct: 1,
    solution: "თუ ერთ წრფეზე სამი ან ოთხი წვეროა, ოთხკუთხედი გადაგვარებულია. ამიტომ თითოეული პარალელური წრფიდან ორ-ორ წერტილს ვირჩევთ. ყოველი ასეთი არჩევანი ერთ ამოზნექილ ოთხკუთხედს განსაზღვრავს.<br><br><strong>პასუხი:</strong> ბ) $C_{10}^2C_9^2$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 7
  {
    question: "რამდენი ექვსნიშნა რიცხვის დაწერაა შესაძლებელი $1, 2, 3, 4, 5, 6$ ციფრების გამოყენებით, თუ ყოველი ციფრი გვხვდება მხოლოდ ერთხელ და არცერთი ორი ლუწი ციფრი ერთმანეთის გვერდით არ დგას.",
    options: ["$36$", "$48$", "$72$", "$90$", "$144$", "$150$"],
    correct: 4,
    solution: "ჯერ დავალაგოთ სამი კენტი ციფრი $3!$ ხერხით. მათ შორის და ბოლოებში ოთხი თავისუფალი ადგილია. ლუწებისთვის ავირჩიოთ სამი ადგილი და სამი ლუწი ციფრი დავალაგოთ $3!$ ხერხით.<br><br><strong>პასუხი:</strong> ე) $3!\\binom43 3!=144$.",
    tags: ["კომბინატორიკა", "არითმეტიკა"],
    area: "prob-stats",
    topics: ["combinatorics","function-props"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 8
  {
    question: "იპოვეთ მანძილი საკოორდინატო სივრცეში მოცემული $A(1; 2; 3)$ წერტილიდან $OX$ ღერძამდე.",
    options: ["$\\sqrt{13}$", "$\\sqrt{32}$", "$\\sqrt{26}$", "$\\sqrt{34}$", "$\\sqrt{26}$", "$\\sqrt{29}$"],
    correct: 0,
    solution: "$A$-ს მართობული გეგმილი $Ox$ ღერძზეა $(1;0;0)$. მანძილის კვადრატია $2^2+3^2=13$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{13}$.",
    tags: ["გეომეტრია", "მანძილი წრფიდან"],
    area: "solid",
    topics: ["stereo-axioms"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 9
  {
    question: "ამოხსენით განტოლება: $11C_{2x}^{x} = 6C_{2x+1}^{x+1}$",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"],
    correct: 3,
    solution: "ფაქტორიალების შეკვეცით $\\dfrac{\\binom{2x+1}{x+1}}{\\binom{2x}{x}}=\\dfrac{2x+1}{x+1}$. ამიტომ $11(x+1)=6(2x+1)$, ანუ $x=5$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: ["კომბინატორიკა", "განტოლება"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 10
  {
    question: "$N$ წერტილის კოორდინატებია $(-1;1;-2)$ ხოლო K წერტილის $(1;-2;4)$. იპოვეთ კუთხის კოსინუსი $\\vec{NK}$ ვექტორსა და $OZ$ ღერძს შორის.",
    options: ["$\\frac{3}{4}$", "$\\frac{4}{5}$", "$\\frac{5}{6}$", "$\\frac{6}{7}$", "$\\frac{7}{8}$", "$\\frac{8}{9}$"],
    correct: 3,
    solution: "$\\overrightarrow{NK}=(2;-3;6)$, მისი სიგრძე კი $\\sqrt{4+9+36}=7$. დადებითი $Oz$ მიმართულების ერთეულოვან ვექტორთან სკალარული ნამრავლია $6$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac67$.",
    tags: ["კოსინუსი", "ვექტორები"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 11
  {
    question: "რამდენი განსხვავებული ამონახსნი გააჩნია $x - \\sqrt{-x} + 2 = 0$ განტოლებას?",
    options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "უამრავი"],
    correct: 1,
    solution: "დავსვათ $t=\\sqrt{-x}\\ge0$, ანუ $x=-t^2$. მივიღებთ $t^2+t-2=0$, რომლის ფესვებია $1$ და $-2$. დასაშვებია მხოლოდ $t=1$, რომელსაც შეესაბამება $x=-1$.<br><br><strong>პასუხი:</strong> ბ) $1$.",
    tags: ["რადიკალები", "განტოლება"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 12
  {
    question: "რამდენი განსხვავებული მთელი ამონახსნი გააჩნია $x < \\sqrt{x - 2}$ უტოლობას?",
    options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "უამრავი"],
    correct: 0,
    solution: "განსაზღვრის არეში $x\\ge2$, ამიტომ შეგვიძლია ორივე მხარე კვადრატში ავიყვანოთ. მივიღებთ $x^2-x+2<0$. მარცხენა მხარეა $(x-1/2)^2+7/4$ და ყოველთვის დადებითია.<br><br><strong>პასუხი:</strong> ა) არცერთი.",
    tags: ["უთანასწორობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 13
  {
    question: "რამდენი განსხვავებული მთელი ამონახსნი გააჩნია $x \\leq \\sqrt{x + 2}$ უტოლობას?",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "უამრავი"],
    correct: 3,
    solution: "განსაზღვრის არეში $x\\ge-2$. $x\\le0$-ისთვის პირობა ავტომატურად სრულდება. დადებით მხარეს კვადრატში აყვანით $(x-2)(x+1)\\le0$, ანუ $x\\le2$. მთელი ამონახსნებია $-2,-1,0,1,2$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: ["უთანასწორობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 14
  {
    question: "რამდენი განსხვავებული გზით შეუძლია იას $5$ სხვადასხვა რვეულის ორ კარადაში განაწილება (შესაძლებელია ყველა რვეული ერთ კარადაში ჩადოს)?",
    options: ["$5$", "$10$", "$16$", "$18$", "$32$", "$36$"],
    correct: 4,
    solution: "ყოველი ხუთი განსხვავებული რვეულისთვის დამოუკიდებლად შეგვიძლია ავირჩიოთ ორი კარადიდან ერთ-ერთი. ნამრავლის წესით $2^5=32$.<br><br><strong>პასუხი:</strong> ე) $32$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 15
  {
    question: "ნიკას მიუტანეს რამდენიმე სათამაშო. მან უნდა აირჩიოს $2$. მას არჩევა შეუძლია $78$ განსხვავებული გზით. სულ რამდენი სათამაშო მიუტანეს ნიკას?",
    options: ["$12$", "$13$", "$14$", "$15$", "$16$", "$17$"],
    correct: 1,
    solution: "თუ სათამაშოების რაოდენობაა $n$, მაშინ $\\binom n2=78$, ანუ $n(n-1)=156=13\\cdot12$. დადებითი მთელი ამონახსნია $13$.<br><br><strong>პასუხი:</strong> ბ) $13$.",
    tags: ["საშუალო", "არითმეტიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 16
  {
    question: "სულ რამდენი განსხვავებული განლაგება მიიღება ფერების მიხედვით, თუ ერთ რიგში დავაწყობთ $3$ შავ, $2$ თეთრ და $2$ წითელ ბურთს?",
    options: ["$120$", "$210$", "$90$", "$140$", "$70$", "$240$"],
    correct: 1,
    solution: "შავი ბურთებისთვის შვიდიდან ავირჩიოთ სამი ადგილი, შემდეგ თეთრებისთვის დარჩენილი ოთხიდან ორი. დარჩენილ ორ ადგილს წითელი ბურთები იკავებს.<br><br><strong>პასუხი:</strong> ბ) $\\binom73\\binom42=210$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 17
  {
    question: "$\\vec{a}$ და $\\vec{b}$ ვექტორებს შორის კუთხე $60^\\circ$-ია, ხოლო $\\vec{c}$ ვექტორი ორივეს პერპენდიკულარია. ამავე დროს $|\\vec{a}| = 3$, $|\\vec{b}| = 2$, $|c| = 1$. იპოვეთ $\\vec{a} - \\vec{b} + \\vec{c}$ ვექტორის სიგრძე.",
    options: ["$2\\sqrt{3}$", "$3\\sqrt{2}$", "$2\\sqrt{2}$", "$3\\sqrt{3}$", "$\\sqrt{6}$", "$4$"],
    correct: 2,
    solution: "ვინაიდან $\\vec c$ ორივე ვექტორის მართობულია, სიგრძის კვადრატია $3^2+2^2+1^2-2\\cdot3\\cdot2\\cos60^\\circ=8$.<br><br><strong>პასუხი:</strong> გ) $2\\sqrt2$.",
    tags: ["ვექტორები", "გეომეტრია"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 18
  {
    question: "თუ წესიერ ექვსკუთხა პირამიდაში წვეროსთან მდებარე ბრტყელი კუთხე $\\alpha$-ს ტოლია, ხოლო ფუძესთან მდებარე ორწახნაგა კუთხის სიდიდე $\\beta$-ს, მაშინ:",
    options: [
      "$\\cos \\beta = \\sqrt{3} \\operatorname{tg}\\frac{\\alpha}{2}$",
      "$\\cos \\beta = \\sqrt{2} \\operatorname{tg}\\frac{\\alpha}{2}$",
      "$\\cos \\beta = \\operatorname{tg}\\frac{\\alpha}{2}$",
      "$\\sin \\beta = \\sqrt{3} \\operatorname{tg}\\frac{\\alpha}{2}$",
      "$\\sin \\beta = \\sqrt{2} \\operatorname{tg}\\frac{\\alpha}{2}$",
      "$\\sin \\beta = \\operatorname{tg}\\frac{\\alpha}{2}$"
    ],
    correct: 0,
    solution: "ფუძის გვერდი იყოს $s$, აპოთემა კი $l$. გვერდითი წახნაგის ნახევარში $\\operatorname{tg}(\\alpha/2)=s/(2l)$. აპოთემის გეგმილი ფუძის ცენტრიდან გვერდის შუაწერტილამდე მონაკვეთია სიგრძით $\\sqrt3s/2$. აპოთემასა და მის გეგმილს შორის კუთხეა $\\beta$, ამიტომ $\\cos\\beta=(\\sqrt3s/2)/l$.<br><br><strong>პასუხი:</strong> ა) $\\cos\\beta=\\sqrt3\\operatorname{tg}(\\alpha/2)$.",
    tags: ["ტრიგონომეტრია"],
    area: "solid",
    topics: ["pyramid","angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 19
  {
    question: "მართკუთხა პარალელეპიპედის წახნაგების ფართობებია $4$, $9$ და $16$. იპოვეთ ამ პარალელეპიპედის უდიდესი წიბოს სიგრძე.",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$8$"],
    correct: 4,
    solution: "თუ წიბოებია $a\\le b\\le c$, წახნაგების ფართობები ზრდადობით არის $ab,ac,bc$. ამიტომ $c^2=(ac)(bc)/(ab)=9\\cdot16/4=36$.<br><br><strong>პასუხი:</strong> ე) $6$.",
    tags: ["რიცხვები", "მთელი რიცხვები"],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 20
  {
    question: "$\\sqrt[4]{x + 10} > \\sqrt{2 - x}$ უტოლობის ამონახსენია?",
    options: [
      "$(-10; 2]$",
      "$(-1; 5)$",
      "$(-10; -1)$",
      "$(-1; 2]$",
      "∅",
      "$\\mathbb{R}$"
    ],
    correct: 3,
    solution: "განსაზღვრის არეა $[-10;2]$. მეოთხე ხარისხში აყვანა ეკვივალენტურია, რადგან ორივე მხარე არაუარყოფითია. მივიღებთ $x+10>(2-x)^2$, ანუ $(x+1)(x-6)<0$. გადაკვეთა განსაზღვრის არესთან იძლევა პასუხს.<br><br><strong>პასუხი:</strong> დ) $(-1;2]$.",
    tags: ["უთანასწორობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots","nth-roots"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 21
  {
    image: "quizzes/class-10/images/image1.webp",
    question: "ნახაზზე კუთხის წვეროზე და გვერდებზე მონიშნულია $6$ წერტილი. რამდენი განსხვავებული სამკუთხედი არსებობს, რომელთა წვეროები მონიშნული წერტილებია?",
    options: ["$9$", "$18$", "$15$", "$6$", "$20$", "$10$"],
    correct: 2,
    solution: "სულ შეიძლება $\\binom63=20$ სამეულის არჩევა. მათგან გამოვაკლოთ ერთ წრფეზე მდებარე სამეულები: ქვედა სხივზეა ოთხი წერტილი, ზედაზე კი სამი, წვეროს ჩათვლით. ამიტომ გამოვაკლოთ $\\binom43+\\binom33=5$.<br><br><strong>პასუხი:</strong> გ) $15$.",
    tags: ["კომბინატორიკა", "პერმუტაციები"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 22
  {
    question: "$\\cos(\\operatorname{arctg} x) = $",
    options: [
      "$1 + x^2$",
      "$1 - x^2$",
      "$\\sqrt{1 + x^2}$",
      "$\\sqrt{1 - x^2}$",
      "$\\frac{1}{\\sqrt{1 + x^2}}$",
      "$\\frac{x}{\\sqrt{1 + x^2}}$"
    ],
    correct: 4,
    solution: "თუ $\\theta=\\operatorname{arctg} x$, მაშინ $\\operatorname{tg}\\theta=x$ და $-\\pi/2<\\theta<\\pi/2$, ამიტომ $\\cos\\theta>0$. იგივეობიდან $1+\\operatorname{tg}^2\\theta=1/\\cos^2\\theta$ მივიღებთ საძიებელ მნიშვნელობას.<br><br><strong>პასუხი:</strong> ე) $\\dfrac1{\\sqrt{1+x^2}}$.",
    tags: ["ტრიგონომეტრია", "ინვერსული"],
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 23
  {
    question: "$ABCD$ კვადრატის $BC$ გვერდზე აღებულია $M$ წერტილი ისე, რომ $BM:MC = 3:1$. $N$ წერტილი $CD$ გვერდის შუაწერტილია. იპოვეთ კუთხის კოსინუსი $AM$ და $BN$ წრფეებს შორის.",
    options: [
      "$\\frac{\\sqrt{3}}{5}$",
      "$\\frac{\\sqrt{2}}{8}$",
      "$\\frac{3}{\\sqrt{70}}$",
      "$\\frac{2\\sqrt{5}}{25}$",
      "$\\frac{\\sqrt{7}}{12}$",
      "$\\frac{\\sqrt{2}}{10}$"
    ],
    correct: 3,
    solution: "მასშტაბისთვის კვადრატის გვერდი ავიღოთ $4$. თუ $A=(0;0)$ და $B=(4;0)$, მაშინ $\\overrightarrow{AM}=(4;3)$ და $\\overrightarrow{BN}=(-2;4)$. სკალარული ნამრავლია $4$, სიგრძეების ნამრავლი $10\\sqrt5$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{2\\sqrt5}{25}$.",
    tags: ["გეომეტრია"],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 24
  {
    question: "$x, y, z$ არაუარყოფითი რიცხვებისათვის სრულდება $x + y + z = 14$ ტოლობა. იპოვეთ $\\sqrt{x} + 2\\sqrt{y} + 3\\sqrt{z}$ გამოსახულების უდიდესი მნიშვნელობა:",
    options: ["$12$", "$13$", "$14$", "$15$", "$16$", "$17$"],
    correct: 2,
    solution: "კოში–შვარცის უტოლობით $(\\sqrt x+2\\sqrt y+3\\sqrt z)^2\\le(x+y+z)(1^2+2^2+3^2)=196$. ტოლობა მიიღწევა, როცა $(\\sqrt x,\\sqrt y,\\sqrt z)=(1,2,3)$.<br><br><strong>პასუხი:</strong> გ) $14$.",
    tags: ["მინიმუმი", "ალგებრა"],
    area: "algebra",
    topics: ["max-min"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 25
  {
    question: "რამდენი განსხვავებული გზით შეგვიძლია რიცხვი $25$ წარმოვადგინოთ $6$ ნატურალური რიხცხვის ჯამის სახით (ჯამის წარმოდგენა განსხვავებულად ითვლება მაშინაც თუ მასში რომელიმე არატოლი შესაკრებები გადანაცვლებულია)?",
    options: ["$A_{25}^6$", "$C_{25}^6$", "$C_{24}^5$", "$C_{25}^5$", "$A_9^2 \\cdot 10$", "$A_{10}^2 \\cdot 9$"],
    correct: 2,
    solution: "$25$ ერთეული ერთ რიგად დავწეროთ. ექვსი დადებითი შესაკრების მისაღებად უნდა შევარჩიოთ ხუთი გამყოფი ერთეულებს შორის არსებული $24$ ადგილიდან. თითოეული არჩევანი შესაკრებების ერთ დალაგებულ ექვსეულს გვაძლევს.<br><br><strong>პასუხი:</strong> გ) $C_{24}^5$.",
    tags: ["კომბინატორიკა", "პერმუტაციები"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
