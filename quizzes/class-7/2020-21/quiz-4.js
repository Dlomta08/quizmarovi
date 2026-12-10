quizData = [
  // 1
  {
    image: "quizzes/class-7/images/image6.webp",
    question: "ნახაზზე მოცემულია $y = f(x)$ ფუნქციის გრაფიკი. გრაფიკის მიხედვით უპასუხეთ შეკითხვებს: <br><br> ა) იპოვეთ ფუნქციის განსაზღვრის არე. <br><br> ბ) იპოვეთ ფუნქციის მნიშვნელობათა სიმრავლე. <br><br> გ) იპოვეთ ფუნქციის კლებადობის შუალედები.<br><br> დ) რამდენი ამონახსნი გააჩნია $f(x) = 0$ განტოლებას?",
    options: [],
    solution: "გრაფიკის გარდატეხის წერტილები: $(-4;2)$, $(0;-2)$, $(2;3)$, $(4;-3)$, $(6;1)$.<br><br>ა) $x$ იცვლება $-4$-დან $6$-მდე: $D(f)=[-4;6]$.<br><br>ბ) უმცირესი მნიშვნელობა $-3$ ($x=4$), უდიდესი $3$ ($x=2$): $E(f)=[-3;3]$.<br><br>გ) გრაფიკი ქვევით მიდის $[-4;0]$-სა და $[2;4]$-ზე.<br><br>დ) გრაფიკი $Ox$ ღერძს კვეთს ოთხ წერტილში: $x=-2$, $x=0{,}8$, $x=3$, $x=5{,}5$.<br><br><strong>პასუხი:</strong> ა) $[-4;6]$; ბ) $[-3;3]$; გ) $[-4;0]$ და $[2;4]$; დ) $4$ ამონახსნი.",
    tags: [],
    area: "algebra",
    topics: ["function-basics"],
    grade: 7,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "ამოხსენით განტოლებათა სისტემა:\n$\\left\\{\\begin{aligned} \\dfrac{x + 1}{3} - \\dfrac{y + 2}{4} &= \\frac{2(x - y)}{5} \\\\ \\dfrac{x - 3}{4} - \\dfrac{y - 3}{3} &= 2y - x \\end{aligned}\\right.$",
    options: [],
    solution: "პირველი განტოლება გავამრავლოთ $60$-ზე: $20(x+1)-15(y+2)=24(x-y)$, ანუ $-4x+9y=10$.<br><br>მეორე გავამრავლოთ $12$-ზე: $3(x-3)-4(y-3)=24y-12x$, ანუ $15x-28y=-3$.<br><br>პირველიდან $x=\\dfrac{9y-10}{4}$; ჩავსვათ: $15(9y-10)-112y=-12$, $23y=138$, $y=6$, $x=11$.<br><br>შემოწმება: $\\dfrac{12}{3}-\\dfrac{8}{4}=2=\\dfrac{2\\cdot5}{5}$; $\\dfrac84-\\dfrac33=1=12-11$.<br><br><strong>პასუხი:</strong> $(11;6)$.",
    tags: [],
    area: "algebra",
    topics: ["linear-systems"],
    grade: 7,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "$ABCD$ მართკუთხედში $A$ წერტილის კოორდინატებია $(-2; 3)$, $B$ წერტილის $(-2; -1)$, $C$ წერტილის კი $(5; -1)$. იპოვეთ მართკუთხედის $D$ წვეროს კოორდინატები, მართკუთხედის პერიმეტრი და ფართობი.",
    options: [],
    solution: "მართკუთხედში $\\overrightarrow{AD}=\\overrightarrow{BC}$, ამიტომ $D=A+C-B=(-2+5+2;\\ 3-1+1)=(5;3)$.<br><br>$AB=3-(-1)=4$, $BC=5-(-2)=7$.<br><br>$P=2(4+7)=22$, $S=4\\cdot7=28$.<br><br><strong>პასუხი:</strong> $D(5;3)$, $P=22$, $S=28$.",
    tags: [],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "ორი გადამკვეთი ქორდის  ბოლოები წრეწირს  ყოფენ $4$ რკალად, რომელთა გრადუსული ზომები ისე შეეფარდება ერთმანეთს, როგორც $1:4:3:10$. იპოვეთ ქორდებს შორის კუთხე.",
    options: [],
    solution: "$1+4+3+10=18$ ნაწილი, ერთი ნაწილი $\\dfrac{360^\\circ}{18}=20^\\circ$: რკალები $20^\\circ,80^\\circ,60^\\circ,200^\\circ$.<br><br>ქორდების გადაკვეთის კუთხე მოპირდაპირე რკალების ნახევარჯამია: $\\dfrac{20^\\circ+60^\\circ}{2}=40^\\circ$, მოსაზღვრე კუთხე კი $\\dfrac{80^\\circ+200^\\circ}{2}=140^\\circ$.<br><br><strong>პასუხი:</strong> $40^\\circ$ (მოსაზღვრე კუთხე $140^\\circ$).",
    tags: [],
    area: "geometry",
    topics: ["circle-angles","chords-tangents"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "$A(2a − 1; 3a + 4)$ წერტილი $y = 2x − 6$ წრფეზე მდებარეობს. იპოვეთ $A$ წერტილის კოორდინატები.",
    options: [],
    solution: "$3a+4=2(2a-1)-6$, $3a+4=4a-8$, $a=12$.<br><br>$A(2\\cdot12-1;\\ 3\\cdot12+4)=(23;40)$. შემოწმება: $2\\cdot23-6=40$.<br><br><strong>პასუხი:</strong> $A(23;40)$.",
    tags: [],
    area: "algebra",
    topics: ["linear-func"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "მოცემულია საერთო ცენტრის მქონე ორი წრეწირი. დიდი წრეწირის ორი ურთიერთმართობული ქორდა მცირე წრეწირის მხებებს წარმოადგენს. იპოვეთ მცირე წრეწირის რადიუსი, თუ ქორდები გადაკვეთის წერტილით იყოფა მონაკვეთებად სიგრძეებით $4$ და $10$.",
    options: [],
    solution: "ქორდის სიგრძე $4+10=14$. ცენტრიდან ქორდაზე დაშვებული მართობი მას შუაზე ყოფს და მცირე წრეწირის მხების წერტილში ეცემა, ამიტომ ორივე ქორდა ცენტრიდან $r$-ითაა დაშორებული.<br><br>გადაკვეთის წერტილი პირველი ქორდის შუაწერტილიდან $7-4=3$-ითაა დაშორებული. ქორდები მართობულია, ამიტომ ეს მანძილი ტოლია ცენტრიდან მეორე ქორდამდე მანძილისა: $r=3$.<br><br><strong>პასუხი:</strong> $3$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","chords-tangents"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "მართკუთხა სამკუთხედზე შემოხაზული და ჩახაზული წრეწირების რადიუსთა ჯამი ამ სამკუთხედის ერთ-ერთი კათეტის ტოლია. იპოვეთ სამკუთხედის კუთხეები.",
    options: [],
    solution: "კათეტები $a,b$, ჰიპოტენუზა $c$: $R=\\dfrac c2$, $r=\\dfrac{a+b-c}{2}$.<br><br>$R+r=\\dfrac{a+b}{2}$. თუ ეს $a$-ს ტოლია, მაშინ $a+b=2a$, $b=a$ — სამკუთხედი მართკუთხა ტოლფერდაა.<br><br><strong>პასუხი:</strong> $90^\\circ$, $45^\\circ$, $45^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle","inscribed-circum"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "$b$ პარამეტრის რა მნიშვნელობისათვის იქნება $y = \\dfrac{2}{3}x + 12$ და $y = (b − 2) \\cdot x + 3$ ფუნქციების გრაფიკები\nა) პარალელური?\nბ) ურთიერთმართობული?",
    options: [],
    solution: "ა) პარალელურობისთვის დახრები ტოლი უნდა იყოს: $b-2=\\dfrac23$, $b=\\dfrac83$ (თავისუფალი წევრები $12\\ne3$, ამიტომ წრფეები არ ემთხვევა).<br><br>ბ) მართობულობისთვის დახრების ნამრავლი $-1$-ია: $\\dfrac23(b-2)=-1$, $b-2=-\\dfrac32$, $b=\\dfrac12$.<br><br><strong>პასუხი:</strong> ა) $b=\\dfrac{8}{3}$; ბ) $b=\\dfrac{1}{2}$.",
    tags: [],
    area: "algebra",
    topics: ["linear-func"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "ცნობილია, რომ $f(x) = 3x − 2$. ამოხსენით $f(f(x)) + 2f(x) = 8$ განტოლება.",
    options: [],
    solution: "$f(f(x))=3(3x-2)-2=9x-8$, $2f(x)=6x-4$.<br><br>$9x-8+6x-4=8$, $15x=20$, $x=\\dfrac43$.<br><br><strong>პასუხი:</strong> $x=\\dfrac{4}{3}$.",
    tags: [],
    area: "algebra",
    topics: ["linear-eq"],
    grade: 7,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "$ABC$ მართკუთხა სამკუთხედის $AC$ კათეტზე როგორც დიამეტრზე აგებული წრეწირი $AB$ ჰიპოტენუზას კვეთს $A$ და $E$ წერტილებში. $E$ წერტილზე გავლებული წრეწირის მხები $BC$ კათეტს კვეთს $D$ წერტილში. დაამტკიცეთ, რომ $BDE$ სამკუთხედი ტოლფერდაა.",
    options: [],
    solution: "$AC$ დიამეტრია, ამიტომ $\\angle AEC=90^\\circ$, ანუ $\\angle CEB=90^\\circ$. $BC\\perp AC$, ამიტომ $BC$ წრეწირს $C$-ში ეხება.<br><br>$D$-დან გავლებული მხებების მონაკვეთები ტოლია: $DE=DC$, ამიტომ $\\angle DEC=\\angle DCE$.<br><br>$CEB$ მართკუთხა სამკუთხედში $\\angle DBE=90^\\circ-\\angle DCE$ და $\\angle DEB=90^\\circ-\\angle DEC$. ეს კუთხეები ტოლია, ამიტომ $DE=DB$.<br><br><strong>პასუხი:</strong> დამტკიცებულია: $DB=DE$ (და $D$ არის $BC$-ის შუაწერტილი).",
    tags: [],
    area: "geometry",
    topics: ["isosceles","right-triangle","chords-tangents"],
    grade: 7,
    difficulty: 3,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
