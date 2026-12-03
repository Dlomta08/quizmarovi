quizData = [
  // 1
  {
    question: "იპოვეთ $1; 2; 2; 3; 3; 3; 4; 4; 5$ მონაცემების მოდა, მედიანა, საშუალო, გაბნევის დიაპაზონი, დისპერსია და საშუალო კვადრატული გადახრა.",
    options: [],
    solution: "ყველაზე ხშირად გვხვდება $3$ (სამჯერ) და დალაგებულ სიაში მეხუთე წევრიც $3$-ია. საშუალოა $27/9=3$, დიაპაზონი კი $5-1=4$. საშუალოდან გადახრების კვადრატთა ჯამია $4+1+1+0+0+0+1+1+4=12$, ამიტომ დისპერსიაა $12/9=4/3$.<br><br><strong>პასუხი:</strong> მოდა, მედიანა და საშუალო $3$, დიაპაზონი $4$, დისპერსია $\\dfrac43$, საშუალო კვადრატული გადახრა $\\dfrac{2\\sqrt3}{3}$.",
    tags: [],
    area: "prob-stats",
    topics: ["statistics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "ვთქვათ, ვაგორებთ ორ იდეალურ კამათელს. $A$ არის ხდომილობა იმისა, რომ ორივე კამათელზე მოსული რიცხვი კენტია, ხოლო $B$ არის ხდომილობა იმისა, რომ ორივე კამათელზე მოსული რიცხვი ლუწია. იპოვეთ $A$, $A \\cap B$, $A \\cup B$ და $A \\setminus B$ ხდომილობების ალბათობები.",
    options: [],
    solution: "ორივე კამათელს აქვს სამი კენტი და სამი ლუწი შედეგი. დამოუკიდებლობით $P(A)=P(B)=(3/6)^2=1/4$. ერთდროულად ორივე ხდომილობა შეუძლებელია, ამიტომ გაერთიანების ალბათობაა $1/4+1/4$, ხოლო სხვაობა $A\\setminus B$ ემთხვევა $A$-ს.<br><br><strong>პასუხი:</strong> $P(A)=\\dfrac14$, $P(A\\cap B)=0$, $P(A\\cup B)=\\dfrac12$, $P(A\\setminus B)=\\dfrac14$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","sets","function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "განსაზღვრეთ იმ მრავალკუთხედის გვერდების რაოდენობა, რომლის შიგა კუთხეების გრადუსული ზომები ადგენენ არითმეტიკულ პროგრესიას $120^\\circ$-ის ტოლი პირველი წევრით და $5^\\circ$-ის ტოლი სხვაობით.",
    options: [],
    solution: "$n$ კუთხის ჯამია $\\dfrac n2(240+5(n-1))=180(n-2)$. გამარტივებით მივიღებთ $n^2-25n+144=0$, ანუ $(n-9)(n-16)=0$. $n=9$-ისას ბოლო კუთხეა $160^\\circ$. $n=16$-ისას ბოლო კუთხეა $195^\\circ$, ამიტომ ეს მნიშვნელობა მხოლოდ ჩაზნექილი მრავალკუთხედის დაშვებისას განიხილება.<br><br><strong>პასუხი:</strong> ამოზნექილი მრავალკუთხედისთვის $9$ გვერდი.",
    tags: [],
    area: "algebra",
    topics: ["arithmetic-prog","polygon-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სამი მსროლელი ერთმანეთისგან დამოუკიდებლად თითოჯერ ესვრის მიზანში. პირველის მიერ მიზანში მოხვედრის ალბათობაა $0{,}6$, მეორის − $0{,}7$, მესამის − $0{,}8$. იპოვეთ ალბათობა იმისა, რომ <br><br> ა) სამივე ააცილებს მიზანს; <br><br> ბ) ერთი მაინც მოახვედრებს მიზანს; <br><br> გ) ზუსტად ერთი მოახვედრებს მიზანს.",
    options: [],
    solution: "აცილების ალბათობებია $0{,}4$, $0{,}3$ და $0{,}2$. დამოუკიდებლობით სამივეს აცილების ალბათობაა მათი ნამრავლი $0{,}024$. ერთხელ მაინც მოხვედრა ამის საწინააღმდეგო ხდომილობაა, ალბათობით $0{,}976$. ზუსტად ერთი მოხვედრისთვის სამი ურთიერთგამომრიცხავი შემთხვევაა და მათი ალბათობების ჯამია $0{,}6\\cdot0{,}3\\cdot0{,}2+0{,}4\\cdot0{,}7\\cdot0{,}2+0{,}4\\cdot0{,}3\\cdot0{,}8=0{,}188$.<br><br><strong>პასუხი:</strong> ა) $0{,}024$, ბ) $0{,}976$, გ) $0{,}188$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","linear-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ვირჩევთ შემთხვევით $x$ და $y$ ორ რიცხვს $[0; 4]$ შუალედიდან. იპოვეთ ალბათობა იმ ხდომილობისა, რომ $(x − 2)^2 + (y − 2)^2$ სიდიდე არ აღემატება $1$-ს.",
    options: [],
    solution: "თანაბრად და დამოუკიდებლად არჩეული $(x;y)$ წერტილი მდებარეობს $16$ ფართობის კვადრატში. ხელსაყრელი არე ცენტრით $(2;2)$ და რადიუსით $1$ მქონე წრეა, რომელიც მთლიანად კვადრატშია. მისი ფართობია $\\pi$.<br><br><strong>პასუხი:</strong> $\\dfrac{\\pi}{16}$.",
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
  // 6
  {
    question: "აჩვენეთ, რომ ნებისმიერი ნატურალური $n$ რიცხვისათვის $3^{n+1} \\cdot 5^n + 2^{3n+2}$ იყოფა $7$-ზე.",
    options: [],
    solution: "გამოსახულება ჩავწეროთ როგორც $3\\cdot15^n+4\\cdot8^n$. რადგან $15\\equiv8\\equiv1\\pmod7$, ჯამი შეედრება $3+4\\equiv0\\pmod7$-ს.<br><br><strong>პასუხი:</strong> გამოსახულება იყოფა $7$-ზე.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 9,
    difficulty: 3,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(1;1)$, $B(9; 7)$ და $C(1; 7)$ წერტილები. დაწერეთ $ABC$ სამკუთხედზე შემოხაზული წრეწირის განტოლება.",
    options: [],
    solution: "$AC$ ვერტიკალურია, $BC$ კი ჰორიზონტალური, ამიტომ $AB$ ჰიპოტენუზაა. შემოხაზული წრის ცენტრი მისი შუაწერტილია $(5;4)$, ხოლო რადიუსია $\\sqrt{8^2+6^2}/2=5$.<br><br><strong>პასუხი:</strong> $(x-5)^2+(y-4)^2=25$.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum","line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $3x − 2y = 7$ ტოლობით განსაზღვრული $a$ წრფე, $x + 2y = 13$ ტოლობით განსაზღვრული $b$ წრფე და $A(1; 1)$ წერტილი. იპოვეთ <br><br> ა) $a$ და $b$ წრფეების გადაკვეთის $B$ წერტილის კოორდინატები; <br><br> ბ) $a$ და $b$ წრფეებს შორის კუთხის კოსინუსი; <br><br> გ) მანძილი $A$ წერტილიდან $B$ წერტილამდე; <br><br> დ) მანძილი $A$ წერტილიდან $a$ წრფემდე.",
    options: [],
    solution: "განტოლებების შეკრებით $4x=20$, შემდეგ $y=4$, ამიტომ $B=(5;4)$. მიმართულების ვექტორებია $(2;3)$ და $(2;-1)$. მათ შორის მახვილი კუთხის კოსინუსია $\\dfrac{\\lvert4-3\\rvert}{\\sqrt{13}\\sqrt5}$. მანძილია $AB=\\sqrt{4^2+3^2}=5$. წერტილიდან წრფემდე მანძილის ფორმულით $d(A,a)=\\dfrac{\\lvert3-2-7\\rvert}{\\sqrt{3^2+(-2)^2}}$.<br><br><strong>პასუხი:</strong> ა) $(5;4)$, ბ) $\\dfrac1{\\sqrt{65}}$, გ) $5$, დ) $\\dfrac6{\\sqrt{13}}$.",
    tags: [],
    area: "geometry",
    topics: ["line-circle-eq","linear-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$ABCD$ პარალელოგრამში $\\vec{AB}$, $\\vec{AD}$ და $\\vec{BD}$ ვექტორების სიგრძეებია $a$, $b$ და $c$, შესაბამისად. იპოვეთ $\\vec{AC}$ და $\\vec{BC}$ ვექტორების სკალარული ნამრავლი.",
    options: [],
    solution: "დავწეროთ $\\vec u=\\overrightarrow{AB}$ და $\\vec v=\\overrightarrow{AD}$. მაშინ $c^2=\\lvert\\vec v-\\vec u\\rvert^2=a^2+b^2-2\\vec u\\cdot\\vec v$. აგრეთვე $\\overrightarrow{AC}=\\vec u+\\vec v$ და $\\overrightarrow{BC}=\\vec v$, ამიტომ საძიებელი ნამრავლია $\\dfrac{a^2+b^2-c^2}{2}+b^2$.<br><br><strong>პასუხი:</strong> $\\dfrac{a^2+3b^2-c^2}{2}$.",
    tags: [],
    area: "geometry",
    topics: ["parallelogram","dot-product","vectors"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(2;1)$, $B(4; 7)$ და $C(8; 3)$ წერტილები. იპოვეთ $ABC$ სამკუთხედის სიმაღლეების გადაკვეთის წერტილის კოორდინატები.",
    options: [],
    solution: "$BC$-ის დახრილობაა $-1$, ამიტომ $A$-დან გავლებული სიმაღლეა $y=x-1$. $AC$-ის დახრილობაა $1/3$, ამიტომ $B$-დან გავლებული სიმაღლეა $y-7=-3(x-4)$, ანუ $y=-3x+19$. მათი გადაკვეთაა $x=5$, $y=4$.<br><br><strong>პასუხი:</strong> $(5;4)$.",
    tags: [],
    area: "geometry",
    topics: ["notable-points","line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
