quizData = [
  //1
  {
    question: "გამოთვალეთ $\\arcsin\\left(-\\frac{\\sqrt3}{2}\\right)+\\arccos\\frac{\\sqrt2}{2}+\\operatorname{arctg}\\sqrt3+\\operatorname{arcctg}\\left(-\\frac{\\sqrt3}{3}\\right)$ გამოსახულების მნიშვნელობა.",
    options: [],
    solution: "ძირითადი მნიშვნელობებია $\\arcsin(-\\sqrt3/2)=-\\pi/3$, $\\arccos(\\sqrt2/2)=\\pi/4$ და $\\operatorname{arctg}\\sqrt3=\\pi/3$. $\\operatorname{arcctg}$-ის მნიშვნელობათა არეში $(0;\\pi)$ კოტანგენსი $-\\sqrt3/3$-ს უდრის $2\\pi/3$-ზე. შევკრიბოთ ოთხივე კუთხე.<br><br><strong>პასუხი:</strong> $\\dfrac{11\\pi}{12}$.",
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "ამოხსენით $\\sin 2x+2\\sin x>0$ უტოლობა.",
    options: [],
    solution: "$\\sin2x+2\\sin x=2\\sin x(1+\\cos x)$. მეორე მამრავლი არაუარყოფითია და მხოლოდ მაშინ ნულდება, როცა $\\sin x$-ც ნულია. ამიტომ ნამრავლი დადებითია ზუსტად მაშინ, როცა $\\sin x>0$.<br><br><strong>პასუხი:</strong> $x\\in(2\\pi k;\\pi+2\\pi k)$, $k\\in\\mathbb Z$.",
    area: "algebra",
    topics: ["trig-ineq","sum-formulas"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "$ABCDA_{1}B_{1}C_{1}D_{1}$ კუბში $M\\in BB_{1}$, $N\\in CC_{1}$ და $K$ არის $ABCD$-ს დიაგონალების გადაკვეთის წერტილი. $M$, $N$ და $K$ წერტილებზე ააგეთ კვეთა. განიხილეთ ორი შემთხვევა, როცა $MN$ წრფე პარალელურია $BC$ წრფის და როცა $MN$ წრფე გადაკვეთს $BC$ სხივს. (ააგეთ ნახაზი, აგების პროცესი აღწერეთ თანმიმდევრობით, თითოეული ნაბიჯი ახსენით თეორიულად).",
    options: [],
    solution: "ჯერ დავხაზოთ კუბი, აღვნიშნოთ $M,N$ გვერდით წიბოებზე და $K$ ფუძის ცენტრში. $MN$ არის საძიებელი სიბრტყის კვალი $BCC_1B_1$ წახნაგზე.<br><br>თუ $MN\\parallel BC$, ამ სიბრტყის კვალი ქვედა ფუძეზე არის $K$-ზე გავლებული $BC$-ის პარალელი. ის $AB$-სა და $CD$-ს კვეთს შუაწერტილებში $P,Q$. კვეთაა $PMNQ$, რადგან მისი ყოველი გვერდი კუბის ერთ წახნაგზე მდებარეობს.<br><br>თუ $MN$ კვეთს $BC$ სხივს $T$ წერტილში, $T$ ერთდროულად ეკუთვნის ქვედა ფუძის სიბრტყესა და საძიებელ სიბრტყეს. მათი საერთო წრფეა $KT$. მოვნიშნოთ $KT$-ის გადაკვეთის წერტილები ფუძის საზღვართან. $AB$ ან $CD$ გვერდზე მიღებული წერტილი შევაერთოთ, შესაბამისად, $M$-თან ან $N$-თან, რადგან ეს წყვილები ერთ გვერდით წახნაგზე მდებარეობს. თუ ფუძის კვალი $AD$ გვერდზე მთავრდება, $ADD_1A_1$ წახნაგზე ამ წერტილიდან გავავლოთ $MN$-ის პარალელი: საძიებელი სიბრტყის კვალი პარალელურ გვერდით წახნაგებზე პარალელურია. ის კუბის წიბოზე იძლევა მომდევნო წვეროს. დარჩენილ წახნაგებზე შევაერთოთ უკვე მიღებული ორი წერტილი, რომლებიც ერთსა და იმავე წახნაგზეა, და დავტოვოთ მხოლოდ კუბის შიგნით მდებარე მონაკვეთები. თუ $T=C$ და $N=C$, ეს წერტილი კვეთის ერთი საერთო წვეროა.",
    area: "prob-stats",
    topics: ["combinatorics","prism","cross-sections"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "დაამტკიცეთ $8\\cos^{4}\\gamma=3+4\\cos 2\\gamma+\\cos 4\\gamma$ იგივეობა.",
    options: [],
    solution: "$\\cos^2\\gamma=(1+\\cos2\\gamma)/2$. კვადრატში აყვანით $8\\cos^4\\gamma=2+4\\cos2\\gamma+2\\cos^22\\gamma$. ახლა $2\\cos^22\\gamma=1+\\cos4\\gamma$ ჩავანაცვლოთ და მივიღებთ $3+4\\cos2\\gamma+\\cos4\\gamma$-ს.",
    area: "algebra",
    topics: ["identities","product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "ამოხსენით $\\sin x\\cdot\\lvert\\cos x\\rvert=\\frac{\\sqrt{3}}{4}$ განტოლება.",
    options: [],
    solution: "მარჯვენა მხარე დადებითია, ამიტომ $\\sin x>0$. მეორე მხრივ, $2\\sin x\\lvert\\cos x\\rvert=\\lvert\\sin2x\\rvert$ ამ პირობით. ერთ პერიოდში $0<x<\\pi$-ზე ვხსნით $\\lvert\\sin2x\\rvert=\\sqrt3/2$-ს და ვიღებთ $2x=\\pi/3,2\\pi/3,4\\pi/3,5\\pi/3$.<br><br><strong>პასუხი:</strong> $x=2\\pi k+t$, სადაც $k\\in\\mathbb Z$ და $t\\in\\{\\pi/6,\\pi/3,2\\pi/3,5\\pi/6\\}$.",
    area: "algebra",
    topics: ["trig-eq","abs-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "$ABCS$ სამკუთხა პირამიდის $SC$ წიბო $ABC$ ფუძის მართობულია, დარჩენილი ორი გვერდითი წიბო კი ფუძესთან ადგენს $45^\\circ$-ისა და $60^\\circ$-ის ტოლ კუთხეებს. იპოვეთ ფუძის არამართობული გვერდითი წახნაგის ფუძესთან დახრის კუთხის ტანგენსი, თუ $\\angle ACB=90^\\circ$.",
    options: [],
    solution: "მოვნიშნოთ $SC=h$. ორი დახრილი წიბოს გეგმილებია კათეტები $AC,BC$, სიგრძეებით $h$ და $h/\\sqrt3$ რომელიღაც რიგით. ამიტომ ჰიპოტენუზაა $2h/\\sqrt3$, ხოლო $C$-დან მასზე დაშვებული სიმაღლეა $(h\\cdot h/\\sqrt3)/(2h/\\sqrt3)=h/2$. ეს სიმაღლე და $SC$ ქმნის ფუძესთან $SAB$ წახნაგის დახრის კუთხის მართობულ კვეთას.<br><br><strong>პასუხი:</strong> $2$.",
    area: "solid",
    topics: ["pyramid"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "ამოხსენით $\\cos x+\\frac{1+2\\cos 2x}{\\cos x-2}\\ge2\\sin^{2}\\frac{x}{2}$ უტოლობა.",
    options: [],
    solution: "დავსვათ $t=\\cos x$. რადგან $2\\sin^2(x/2)=1-t$ და $\\cos2x=2t^2-1$, უტოლობაა $(2t-1)+(4t^2-1)/(t-2)\\ge0$. $t-2<0$, ამიტომ $(3t-1)(2t-1)\\le0$, ანუ $1/3\\le t\\le1/2$.<br><br><strong>პასუხი:</strong> $x\\in[2\\pi k+\\pi/3;2\\pi k+\\arccos(1/3)]\\cup[2\\pi k-\\arccos(1/3);2\\pi k-\\pi/3]$, $k\\in\\mathbb Z$.",
    area: "algebra",
    topics: ["trig-ineq","sum-formulas","interval-method"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "წესიერი ოთხკუთხა პირამიდის ფუძის გვერდია $10$, გვერდითი წიბო კი — $5\\sqrt{5}$. იპოვეთ ფუძის გვერდზე გამავალი იმ კვეთის ფართობი, რომელიც ფუძის სიბრტყისადმი დახრილია $30^\\circ$-ის ტოლი კუთხით.",
    options: [],
    solution: "ფუძის ცენტრიდან წვერომდე მანძილია $5\\sqrt2$, ამიტომ პირამიდის სიმაღლეა $\\sqrt{(5\\sqrt5)^2-(5\\sqrt2)^2}=5\\sqrt3$. საწყისი ფუძის გვერდიდან სიღრმე იყოს $t$. კვეთის სიბრტყეზე სიმაღლეა $t\\operatorname{tg}30^\\circ=t/\\sqrt3$. მოპირდაპირე გვერდითი წახნაგის სიმაღლეა $\\sqrt3(10-t)$, რადგან იგი ფუძის ცენტრის თავზე $5\\sqrt3$-ს აღწევს. გატოლებით $t=15/2$. აქ სიმაღლეა $5\\sqrt3/2$, ხოლო კვეთის ზედა გვერდი მსგავსებით არის $10(1-(5\\sqrt3/2)/(5\\sqrt3))=5$. ტრაპეციის სიმაღლე კვეთის სიბრტყეშია $t/\\cos30^\\circ=5\\sqrt3$.<br><br><strong>პასუხი:</strong> $\\dfrac{75\\sqrt3}{2}$.",
    area: "solid",
    topics: ["pyramid","cross-sections"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომელთათვისაც $a\\cdot\\cos^{2}x+2(a+3)\\cos x+16=0$ განტოლებას $(\\frac{\\pi}{2}; \\pi)$ შუალედში ექნება ზუსტად ერთი ამონახსნი.",
    options: [],
    solution: "დავსვათ $u=-\\cos x$. მოცემულ შუალედში $u$ ყველა მნიშვნელობას $(0;1)$-დან ზუსტად ერთხელ იღებს. განტოლება იძლევა $a=(16-6u)/(2u-u^2)$. ამ ფუნქციის წარმოებულის ნიშანი ემთხვევა $-32+32u-6u^2$-ის ნიშანს, რომელიც $0<u<1$-ზე უარყოფითია. ბოლოებზე ზღვრებია $+\\infty$ და $10$, ამიტომ თითოეული $a>10$ ზუსტად ერთხელ მიიღება.<br><br><strong>პასუხი:</strong> $a\\in(10;+\\infty)$.",
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "წესიერი სამკუთხა წაკვეთილი პირამიდის შიგნით არსებობს ისეთი $I$ წერტილი, რომელიც პირამიდის ხუთივე წახნაგიდან $3$-ის ტოლი მანძილითაა დაშორებული. იგივე პირამიდისთვის არსებობს ისეთი $O$ წერტილი, რომელიც პირამიდის ექვსივე წვეროდან $R$-ის ტოლი მანძილითაა დაშორებული. იპოვეთ $R$, თუ პირამიდაში ქვედა ფუძესთან მდებარე ორწახნაგა კუთხე $60^\\circ$-ია.",
    options: [],
    solution: "$I$-ს ორივე ფუძემდე მანძილი $3$-ია, ამიტომ ფუძეებს შორის სიმაღლეა $6$. ტოლი მანძილებიდან $I$ სიმეტრიის ღერძზეა: მის დონეზე სამი გვერდითი წახნაგის კვალი ტოლგვერდა სამკუთხედს ქმნის და $I$ მისი ჩახაზული წრის ცენტრია. თუ ქვედა ფუძის ჩახაზული წრის რადიუსია $r$, მისი გვერდის შუაწერტილზე გავლებული მართობული კვეთით $(r-3\\operatorname{ctg}60^\\circ)\\sin60^\\circ=3$. ამიტომ $r=3\\sqrt3$, ხოლო ზედა ფუძის ჩახაზული რადიუსია $r-6\\operatorname{ctg}60^\\circ=\\sqrt3$. ფუძეთა შემოხაზული წრეების რადიუსებია $6\\sqrt3$ და $2\\sqrt3$. $O$ ორივე სამკუთხედის სიმეტრიის ღერძზეა. ქვედა ფუძის მიმართ მისი ნიშნიანი სიმაღლე იყოს $z$. მანძილების გატოლებით $108+z^2=12+(6-z)^2$, ანუ $z=-5$.<br><br><strong>პასუხი:</strong> $R=\\sqrt{133}$.",
    area: "solid",
    topics: ["pyramid","angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
