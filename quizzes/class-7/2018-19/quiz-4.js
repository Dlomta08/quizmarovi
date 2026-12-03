quizData = [
  //1
  {
    question: "წრეწირის $AB$ და $CD$ ქორდები $M$ წერტილში იკვეთება ისე, რომ $\\angle AMC=40^\\circ$. იპოვეთ $AD$ რკალის გრადუსული ზომა, თუ ის $BC$ რკალის ზომაზე $20^\\circ$-ით მეტია.",
    options: [],
    solution: "გადაკვეთილი ქორდების კუთხის თეორემით $AC$ და $BD$ რკალების ჯამია $2\\cdot40^\\circ=80^\\circ$. ამიტომ დარჩენილი $AD$ და $BC$ რკალების ჯამია $280^\\circ$. მათ შორის სხვაობა $20^\\circ$-ია, ამიტომ დიდი რკალის ზომაა $(280^\\circ+20^\\circ)/2$.<br><br><strong>პასუხი:</strong> $150^\\circ$.",
    area: "geometry",
    topics: ["circle-angles","chords-tangents"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "იპოვეთ $y=2x$ წრფისა და $y=\\begin{cases}x+7,&x\\le6\\\\24-x,&x>6\\end{cases}$ ფუნქციის გრაფიკის გადაკვეთის წერტილის კოორდინატები.",
    options: [],
    solution: "თუ $x\\le6$, ტოლობა $2x=x+7$ იძლევა $x=7$-ს, რომელიც პირობას ვერ აკმაყოფილებს. თუ $x>6$, ტოლობა $2x=24-x$ იძლევა $x=8$-ს, რომელიც დასაშვებია. მაშინ $y=16$.<br><br><strong>პასუხი:</strong> $(8;16)$.",
    area: "algebra",
    topics: ["linear-systems"],
    grade: 7,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "იპოვეთ $x$, თუ $(x+3+y)^2+(4+x-y)^2=-2(x+3+y)(4+x-y)$.",
    options: [],
    solution: "მარჯვენა მხარის მარცხნივ გადატანით მიიღება $(x+3+y+4+x-y)^2=0$. ამიტომ $(2x+7)^2=0$ და $2x+7=0$.<br><br><strong>პასუხი:</strong> $x=-7/2$.",
    area: "algebra",
    topics: ["special-products","linear-systems"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "$b$ პარამეტრის რა მნიშვნელობისთვისაა $3x+2y-8=0$ და $2x-by=2y-5$ განტოლებებით მოცემული წრფეები ა) პარალელური, ბ) ურთიერთმართობული?",
    options: [],
    solution: "წრფეთა ნორმალებია $(3;2)$ და $(2;-b-2)$. პარალელურობისთვის მათი დეტერმინანტი ნულია: $-3(b+2)-4=0$. მიღებულ შემთხვევაში თავისუფალი წევრები იმავე პროპორციას არ ქმნის, ამიტომ წრფეები განსხვავებულია. მართობულობისთვის ნორმალთა სკალარული ნამრავლი ნულია: $6-2(b+2)=0$.<br><br><strong>პასუხი:</strong> ა) $b=-10/3$, ბ) $b=1$.",
    area: "algebra",
    topics: ["linear-func"],
    grade: 7,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "მოცემულია ორი საერთო ცენტრის მქონე წრეწირი. დიდი წრეწირის ორი ურთიერთმართობული ქორდა მცირე წრეწირის მხებებია. იპოვეთ მცირე წრეწირის რადიუსი, თუ ქორდების გადაკვეთის წერტილი თითოეულ ქორდას $4$ და $10$ სიგრძის მონაკვეთებად ყოფს.",
    options: [],
    solution: "თითოეული ქორდის სიგრძეა $4+10=14$. ცენტრიდან ქორდაზე დაშვებული მართობის ფუძე მისი შუაწერტილია, რომელიც ქორდების კვეთის წერტილიდან $7-4=3$-ით არის დაშორებული. თუ ქორდებს საკოორდინატო ღერძებად ავიღებთ, ცენტრის ორივე კოორდინატის მოდული $3$-ია, რადგან ორივე გეგმილი შუაწერტილია. ამიტომ ცენტრიდან თითოეულ ქორდამდე მართობული მანძილია $3$. ეს მანძილი მცირე წრეწირის რადიუსია.<br><br><strong>პასუხი:</strong> $3$.",
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "ცნობილია, რომ $f(x)=3x-2$. ამოხსენით $f(x)+2f(x-1)=8$.",
    options: [],
    solution: "$f(x-1)=3x-5$. ჩასმით $3x-2+2(3x-5)=8$, ანუ $9x=20$.<br><br><strong>პასუხი:</strong> $x=20/9$.",
    area: "algebra",
    topics: ["function-basics","linear-eq"],
    grade: 7,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "იყიდება ორი ცხენი უნაგირებით. კარგი უნაგირი $120$ ლარი ღირს, ცუდი კი $25$ ლარი. პირველი ცხენი კარგი უნაგირით სამჯერ ძვირია მეორე ცხენზე ცუდი უნაგირით, ხოლო მეორე ცხენი კარგი უნაგირით ორჯერ იაფია პირველ ცხენზე ცუდი უნაგირით. რა ღირს თითოეული ცხენი?",
    options: [],
    solution: "პირველი ცხენის ფასი იყოს $u$, მეორისა $v$. ფასების მიხედვით $u+120=3(v+25)$ და $2(v+120)=u+25$. აქედან $u=3v-45$ და $u=2v+215$. გატოლებით $v=260$, შემდეგ $u=735$.<br><br><strong>პასუხი:</strong> პირველი $735$ ლარი, მეორე $260$ ლარი.",
    area: "algebra",
    topics: ["word-problems"],
    grade: 7,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "$ABC$ ტოლფერდა სამკუთხედში $AB=BC$. ჩახაზული წრეწირი $AB$ ფერდს $M$ წერტილში ეხება. $BM$ მონაკვეთი $AC$ ფუძეზე $1$ სმ-ით გრძელია. სამკუთხედის პერიმეტრია $23$ სმ. იპოვეთ $AC$.",
    options: [],
    solution: "ფუძე იყოს $a$. $A$-დან და $C$-დან გავლებული მხებების სიგრძეები ტოლია, რადგან სამკუთხედი ტოლფერდაა, ამიტომ $AM=a/2$. პირობით $BM=a+1$. თითო ფერდია $a/2+a+1$, მთლიანი პერიმეტრი კი $2(a/2+a+1)+a=4a+2=23$.<br><br><strong>პასუხი:</strong> $AC=21/4$ სმ.",
    area: "geometry",
    topics: ["isosceles","inscribed-circum"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "იპოვეთ $a$-ს ყველა მნიშვნელობა, რომლისთვისაც $\\begin{cases}2(x+a)+3y=x-2\\\\2(y-a)+x=10-x\\end{cases}$ სისტემის ამონახსნი აკმაყოფილებს პირობას $3x-2y=5$.",
    options: [],
    solution: "მეორე განტოლება იძლევა $a=x+y-5$-ს. პირველში ჩასმით $3x+5y=8$. პირობასთან $3x-2y=5$ შედარებით $7y=3$, ამიტომ $y=3/7$ და $x=41/21$. ამ მნიშვნელობებით $a=41/21+3/7-5=-55/21$.<br><br><strong>პასუხი:</strong> $a=-55/21$.",
    area: "algebra",
    topics: ["linear-systems","linear-func"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "$ABC$ მართკუთხა სამკუთხედში $CD$ ჰიპოტენუზაზე დაშვებული სიმაღლეა. იპოვეთ სამკუთხედის მახვილი კუთხეები, თუ $BD-DA=AC$.",
    options: [],
    solution: "$AB=c$ და $AC=b$ ავიღოთ. კათეტის გეგმილის ფორმულით $DA=b^2/c$ და $BD=c-b^2/c$. პირობით $c-2b^2/c=b$. თუ $t=b/c>0$, მივიღებთ $2t^2+t-1=(2t-1)(t+1)=0$, ამიტომ $t=1/2$. $AC$ არის $B$ კუთხის მოპირდაპირე კათეტი, ამიტომ $\\angle B=30^\\circ$.<br><br><strong>პასუხი:</strong> $\\angle A=60^\\circ$, $\\angle B=30^\\circ$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
