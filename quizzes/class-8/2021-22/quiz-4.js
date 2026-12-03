quizData = [
// 1
{
  question: "ქვემოთ ჩამოთვლილი წერტილებიდან რომელი მდებარეობს $y = x^2$ ფუნქციის გრაფიკზე?",
  options: ["$(1; 2)$", "$(3; \\sqrt{3})$", "$(\\sqrt{3} − 1; 4 − 2\\sqrt{3})$", "$(\\sqrt{2} + \\sqrt{3}; 5)$", "$(\\sqrt{2} − 1; \\sqrt{8} − 3)$", "$(-2; \\sqrt{2})$"],
  correct: 2,
  solution: "წერტილი გრაფიკზეა, თუ ორდინატი აბსცისის კვადრატის ტოლია.<br><br>$(\\sqrt3-1)^2=3-2\\sqrt3+1=4-2\\sqrt3$ — სრულდება. დანარჩენებში: $1^2\\ne2$, $3^2\\ne\\sqrt3$, $(\\sqrt2+\\sqrt3)^2=5+2\\sqrt6\\ne5$, $(\\sqrt2-1)^2=3-\\sqrt8\\ne\\sqrt8-3$, $(-2)^2\\ne\\sqrt2$.<br><br><strong>პასუხი:</strong> გ) $(\\sqrt{3}-1;\\,4-2\\sqrt{3})$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 8,
  difficulty: 1,
  type: ["graph"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 2
{
  question: "ქვემოთ ჩამოთვლილი წრფეებიდან რომელი გადაკვეთს $y = x^2$ ფუნქციის გრაფიკს?",
  options: ["$y = -x - 1$", "$y = -x - 3$", "$y = -2x - 5$", "$y = x + 6$", "$y = x - 9$", "$y = x - 199$"],
  correct: 3,
  solution: "წრფე $y=kx+b$ კვეთს პარაბოლას, თუ $x^2-kx-b=0$-ს ფესვი აქვს.<br><br>$y=x+6$: $x^2-x-6=0$, $D=25>0$ — კვეთს. დანარჩენებისთვის მიიღება $x^2+x+1$, $x^2+x+3$, $x^2+2x+5$, $x^2-x+9$, $x^2-x+199$ — ყველას დისკრიმინანტი უარყოფითია.<br><br><strong>პასუხი:</strong> დ) $y=x+6$.",
  tags: [],
  area: "algebra",
  topics: ["linear-func"],
  grade: 8,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 3
{
  question: "$y = x^2$ განტოლებით მოცემულ პარაბოლაზე აღებულია $A$ და $B$ წერტილი, რომელთა აბცისების ჯამია $6$, ხოლო ორდინატების ჯამია $26$. იპოვეთ $A$ და $B$ წერტილების ორდინატებს შორის განსხვავება.",
  options: ["$24$", "$25$", "$32$", "$26$", "$62$", "$31$"],
  correct: 0,
  solution: "ვთქვათ აბსცისებია $a$ და $b$: $a+b=6$, $a^2+b^2=26$, ამიტომ $ab=\\dfrac{36-26}{2}=5$.<br><br>$a$ და $b$ არის $1$ და $5$, ორდინატები $1$ და $25$.<br><br>სხვაობა: $25-1=24$.<br><br><strong>პასუხი:</strong> ა) $24$.",
  tags: [],
  area: "algebra",
  topics: ["nonlinear-systems","quadratic-eq"],
  grade: 8,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 4
{
  question: `ფარგლისა და სახაზავის გამოყენებით, ქვემოთ ჩამოთვლილი შემთხვევებიდან, რომელ შემთხვევაშია შესაძლებელი სამკუთხედის აგება?<br><br>
I. მოცემული გვაქვს სამკუთხედის სამივე გვერდის სიგრძე;<br><br>
II. მოცემული გვაქვს სამკუთხედის ორი გვერდის სიგრძე და კუთხე ამ გვერდებს შორის;<br><br>
III. მოცემული გვაქვს სამკუთხედის ერთი გვერდის სიგრძე და ამ გვერდთან მდებარე ორი კუთხე;`,
  options: ["არცერთი", "მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "მხოლოდ II და III", "სამივე"],
  correct: 5,
  solution: "სამივე შემთხვევა სამკუთხედის ტოლობის ნიშნებს შეესაბამება და აგება ფარგლითა და სახაზავით ცნობილია: I — სამი გვერდით (ორი წრეწირის გადაკვეთა), II — ორი გვერდით და მათ შორის კუთხით (კუთხის გადატანა), III — გვერდითა და მასთან მდებარე ორი კუთხით.<br><br><strong>პასუხი:</strong> ვ) სამივე.",
  tags: [],
  area: "geometry",
  topics: ["constructions"],
  grade: 8,
  difficulty: 1,
  type: ["construction"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 5
{
  question: `ვთქვათ მოცემული გვაქვს $a$ და $b$ სიგრძის მონაკვეთები. რომელი სიგრძის მონაკვეთი აიგება ფარგლისა და სახაზავის საშუალებით?<br><br>
  I. \\( \\frac{a + b}{2} \\); &emsp;
  II. \\( \\sqrt{ab} \\); &emsp;
  III. \\( \\sqrt{a^2 + b^2} \\);`,
  options: ["არცერთი", "მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "მხოლოდ II და III", "სამივე"],
  correct: 5,
  solution: "I. $a+b$ მონაკვეთი ერთ წრფეზე გადაზომვით მიიღება, შუაზე გაყოფა შუამართობით.<br><br>II. $a+b$ დიამეტრზე ავაგოთ ნახევარწრეწირი; $a$ და $b$ მონაკვეთების გამყოფი წერტილიდან აღმართული მართობი $\\sqrt{ab}$-ა.<br><br>III. მართკუთხა სამკუთხედი $a$ და $b$ კათეტებით, მისი ჰიპოტენუზა $\\sqrt{a^2+b^2}$-ია.<br><br><strong>პასუხი:</strong> ვ) სამივე.",
  tags: [],
  area: "geometry",
  topics: ["constructions"],
  grade: 8,
  difficulty: 1,
  type: ["construction"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 6
{
  question: "იპოვეთ $|x − 3| = 11$ განტოლების ამონახსნთა ჯამი.",
  options: ["$6$", "$11$", "$22$", "$3$", "$5{,}5$", "$12$"],
  correct: 0,
  solution: "$x-3=11$ ან $x-3=-11$: $x=14$ ან $x=-8$.<br><br>ჯამი: $14-8=6$.<br><br><strong>პასუხი:</strong> ა) $6$.",
  tags: [],
  area: "algebra",
  topics: ["abs-eq"],
  grade: 8,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 7
{
  question: "ვთქვათ $x_1$ და $x_2$ არის $x^2 − 2x − 13 = 0$ განტოლების ფესვები. იპოვეთ $x_1^2 + x_2^2$.",
  options: ["$6$", "$12$", "$20$", "$30$", "$42$", "$56$"],
  correct: 3,
  solution: "ვიეტის თეორემით $x_1+x_2=2$, $x_1x_2=-13$.<br><br>$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4+26=30$.<br><br><strong>პასუხი:</strong> დ) $30$.",
  tags: [],
  area: "algebra",
  topics: ["vieta","quadratic-eq"],
  grade: 8,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 8
{ 
  // ორი პასუხია სწორი 
  warning: "ორი პასუხია ჩათვლილი",
  question: "$2$, $3$, $4$ და $5$ სიგრძის მონაკვეთებით შეადგინეს ყველა შესაძლო სამკუთხედი. რამდენი იქნება მათ შორის სხვადასხვაგვერდა ბლაგვკუთხა?",
  options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "ყველა წინა პასუხი მცდარია"],
  correct: [2,3],
  solution: "<strong>ამ ამოცანაში სწორად ჩაითვალა გ) და დ).</strong><br><br>სამი სხვადასხვა მონაკვეთის არჩევა: $(2,3,4)$: $16>4+9$ — ბლაგვკუთხაა; $(2,3,5)$: $2+3=5$ — სამკუთხედი არ გამოდის (გადაგვარებულია); $(2,4,5)$: $25>4+16$ — ბლაგვკუთხაა; $(3,4,5)$: $25=9+16$ — მართკუთხაა.<br><br>ნამდვილი სხვადასხვაგვერდა ბლაგვკუთხა სამკუთხედი ორია; თუ გადაგვარებულ $(2,3,5)$-საც ჩავთვლით, სამი გამოდის.<br><br><strong>პასუხი:</strong> გ) ორი ან დ) სამი.",
  tags: [],
  area: "geometry",
  topics: ["triangle-ineq","pythagoras"],
  grade: 8,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 9
{
  question: "ქვემოთჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $a$, რომ სამკუთხედი, რომლის გვერდების სიგრძეებია $6$, $10$ და $a$ იყოს მახვილკუთხა?",
  options: ["$5$", "$6$", "$7$", "$11$", "$12$", "$13$"],
  correct: 3,
  solution: "სამკუთხედი მახვილკუთხაა, თუ უდიდესი გვერდის კვადრატი დანარჩენი ორის კვადრატების ჯამზე ნაკლებია.<br><br>თუ უდიდესია $10$: $100<36+a^2$, $a>8$. თუ უდიდესია $a$: $a^2<136$, $a<\\sqrt{136}\\approx11{,}66$.<br><br>$8<a<\\sqrt{136}$, ჩამოთვლილთაგან მხოლოდ $11$.<br><br><strong>პასუხი:</strong> დ) $11$.",
  tags: [],
  area: "geometry",
  topics: ["pythagoras","triangle-ineq"],
  grade: 8,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 10
{
  question: "ქვემოთ მოცემული მრავალწევრებიდან რომელი იყოფა $(x − 2)$-ზე?",
  options: ["$x^2 + 2x$", "$x^3 + x + 4$", "$x^4 − 3x^3 + 4$", "$x^3 − 8x$", "$(x − 2)^{199} − 3(x − 2)^{13} + (x + 2)^3$", "$x^4 − 8x$"],
  correct: 5,
  solution: "მრავალწევრი იყოფა $(x-2)$-ზე, თუ $x=2$-ზე ის $0$-ის ტოლია (ბეზუს თეორემა).<br><br>$x^4-8x$: $16-16=0$. დანარჩენები $x=2$-ზე იძლევა $8$, $14$, $-4$, $-8$ და $64$-ს.<br><br><strong>პასუხი:</strong> ვ) $x^4-8x$.",
  tags: [],
  area: "algebra",
  topics: ["divisibility","polynomials"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 11
{
  question: "ქვემოთ მოცემული ტოლობებიდან რომელი სრულდება $x$-ის ნებისმიერი დადებითი მნიშვნელობისთვის?",
  options: [
    "$\\frac{x^2 - 5x}{x^2 + 3x} = \\frac{x + 5}{x - 3}$",
    "$\\frac{x^2 - 5x + 6}{x^2 - 3x + 2} = \\frac{x - 3}{x - 1}$",
    "$\\frac{x + 4}{x + 5} = \\frac{x + 3}{x + 4}$",
    "$\\frac{x^2 + 8x + 7}{x^2 + 6x + 5} = \\frac{x + 7}{x + 5}$",
    "$\\frac{x^2 + 18}{x^2 + 12} = \\frac{x + 3}{x + 2}$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 3,
  solution: "დ) $\\dfrac{x^2+8x+7}{x^2+6x+5}=\\dfrac{(x+1)(x+7)}{(x+1)(x+5)}=\\dfrac{x+7}{x+5}$ — ნებისმიერ დადებით $x$-ზე სრულდება.<br><br>ბ)-ში $\\dfrac{(x-2)(x-3)}{(x-1)(x-2)}$ არ არის განსაზღვრული $x=2$-ზე, დანარჩენები კი, მაგალითად, $x=1$-ზე არ სრულდება.<br><br><strong>პასუხი:</strong> დ).",
  tags: [],
  area: "algebra",
  topics: ["rational-expr","factoring"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 12
{
  question: "იპოვეთ $p + q$, თუ ნებისმიერი $x$-თვის სრულდება $(x - 5)(x - p) = (x + 3)(x + q)$ ტოლობა.",
  options: ["$-12$", "$-10$", "$-8$", "$6$", "$8$", "$14$"],
  correct: 2,
  solution: "გავხსნათ ფრჩხილები: $x^2-(5+p)x+5p=x^2+(3+q)x+3q$.<br><br>კოეფიციენტების ტოლობა: $-(5+p)=3+q$, ანუ $p+q=-8$ (და $5p=3q$, საიდანაც $p=-3$, $q=-5$).<br><br><strong>პასუხი:</strong> გ) $-8$.",
  tags: [],
  area: "algebra",
  topics: ["polynomials"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 13
{
  question: "იპოვეთ $ABC$ სამკუთხედში $\\angle B$ კუთხის კოსინუსი , თუ ამ სამკუთხედში $CM$ მედიანაა და სრულდება $\\frac{CA}{6} = \\frac{CB}{8} = \\frac{CM}{5}$ პირობა.",
  options: ["$\\frac{2}{3}$", "$\\frac{1}{3}$", "$\\frac{4}{5}$", "$\\frac{2\\sqrt{2}}{5}$", "$\\frac{2}{5}$", "$\\frac{1}{5}$"],
  correct: 2,
  solution: "$CA=6k$, $CB=8k$, $CM=5k$. მედიანის ფორმულა: $4CM^2=2CA^2+2CB^2-AB^2$, $100k^2=72k^2+128k^2-AB^2$, $AB=10k$.<br><br>$6^2+8^2=10^2$, ამიტომ $C$ მართი კუთხეა.<br><br>$\\cos B=\\dfrac{BC}{AB}=\\dfrac{8}{10}=\\dfrac{4}{5}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{4}{5}$.",
  tags: [],
  area: "geometry",
  topics: ["cevians"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 14
{
  question: "საკოორდინატო სიბრტყეზე მოცემულია სამი წერტილი $A(3; 0)$, $B(5; 0)$ და $C(5; 4)$. იპოვეთ $BAC$ კუთხის კოსინუსი.",
  options: ["$\\frac{1}{\\sqrt{2}}$", "$\\frac{1}{\\sqrt{3}}$", "$\\frac{1}{\\sqrt{5}}$", "$\\frac{1}{\\sqrt{6}}$", "$\\frac{1}{\\sqrt{7}}$", "$\\frac{1}{\\sqrt{8}}$"],
  correct: 2,
  solution: "$ABC$ სამკუთხედში $B$ მართი კუთხეა: $AB=2$, $BC=4$, $AC=\\sqrt{4+16}=2\\sqrt5$.<br><br>$\\cos\\angle BAC=\\dfrac{AB}{AC}=\\dfrac{2}{2\\sqrt5}=\\dfrac{1}{\\sqrt5}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{1}{\\sqrt{5}}$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 15
{
  question: "ქვემოთჩამოთვლილთაგან $a$ პარამეტრის რომელი მნიშვნელობისთვის აქვს $x^2 + ax − 2 = 0$ განტოლებას მთელი ფესვები?",
  options: ["$6$", "$5$", "$4$", "$3$", "$2$", "$1$"],
  correct: 5,
  solution: "ფესვების ნამრავლი $-2$-ია, ამიტომ მთელი ფესვები შეიძლება იყოს $1$ და $-2$ ან $-1$ და $2$.<br><br>ფესვების ჯამი $-a$: $-1$ ან $1$, ანუ $a=1$ ან $a=-1$. ჩამოთვლილთაგან $1$.<br><br><strong>პასუხი:</strong> ვ) $1$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq"],
  grade: 8,
  difficulty: 2,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 16
{
  question: "იპოვეთ $a$ პარამეტრის მნიშვნელობა,რომლისთვისაც $x^2 - 3x + a = 0$ განტოლების $x_1$ და $x_2$ ფესვები აკმაყოფილებენ $x_1x_2 + 3x_1 + 3x_2 = 5$ პირობას.",
  options: ["$3$", "$2$", "$11$", "$0$", "$-1$", "$-4$"],
  correct: 5,
  solution: "ვიეტის თეორემით $x_1+x_2=3$, $x_1x_2=a$.<br><br>$a+3\\cdot3=5$, $a=-4$. დისკრიმინანტი $9+16>0$, ფესვები არსებობს.<br><br><strong>პასუხი:</strong> ვ) $-4$.",
  tags: [],
  area: "algebra",
  topics: ["vieta","quadratic-eq"],
  grade: 8,
  difficulty: 2,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 17
{
  question: "იპოვეთ $x^2 + x + \\frac{1}{x} + \\frac{1}{x^2} = 4$ განტოლების ფესვთა ნამრავლი.",
  options: ["$3$", "$2$", "$1$", "$0$", "$-1$", "$-2$"],
  correct: 2,
  solution: "აღვნიშნოთ $t=x+\\dfrac{1}{x}$, მაშინ $x^2+\\dfrac{1}{x^2}=t^2-2$: $t^2+t-6=0$, $t=2$ ან $t=-3$.<br><br>$x+\\dfrac1x=2$: $x=1$. $x+\\dfrac1x=-3$: $x^2+3x+1=0$, ორი ნამდვილი ფესვი ნამრავლით $1$.<br><br>ფესვთა ნამრავლი: $1\\cdot1=1$.<br><br><strong>პასუხი:</strong> გ) $1$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq","rational-eq"],
  grade: 8,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 18
{
  question: "პარალელოგრამის მცირე დიაგონალი მცირე გვერდზე $\\sqrt{2}$-ჯერ დიდია. რას უდრის დიდი დიაგონალის სიგრძის შეფარდება დიდი გვერდის სიგრძესთან?",
  options: ["$1$", "$\\sqrt{2}$", "$\\sqrt{3}$", "$2$", "$\\sqrt{6}$", "$\\sqrt{8}$"],
  correct: 1,
  solution: "ვთქვათ გვერდებია $a<b$, დიაგონალები $d_1<d_2$. $d_1^2+d_2^2=2(a^2+b^2)$.<br><br>$d_1^2=2a^2$, ამიტომ $d_2^2=2b^2$ და $\\dfrac{d_2}{b}=\\sqrt2$.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt{2}$.",
  tags: [],
  area: "geometry",
  topics: ["parallelogram"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 19
{ 
  question: "სხვადასხვაგვერდა $ABC$ სამკუთხედის $AC$ გვერდზე აღებულია $L$ წერტილი ისე, რომ სრულდება $BL^2 = AB \\cdot BC - AL \\cdot LC$ ტოლობა. ქვემოთ ჩამოთვლილი პირობებიდან რომელი არის აუცილებლად მართალი? I. $BL$ სამკუთხედის მედიანაა; II. $BL$ სამკუთხედის ბისექტრისაა; III. $BL$ სამკუთხედის სიმაღლეა;",
  options: ["არცერთი", "მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "მხოლოდ I და III", "სამივე"],
  correct: 2,
  solution: "აღვნიშნოთ $AL=x$, $LC=y$, $AB=c$, $BC=a$. სტიუარტის თეორემით $BL^2=\\dfrac{c^2y+a^2x}{x+y}-xy$.<br><br>პირობიდან $ac(x+y)=c^2y+a^2x$, ანუ $(a-c)(cy-ax)=0$.<br><br>სამკუთხედი სხვადასხვაგვერდაა, $a\\ne c$, ამიტომ $\\dfrac{x}{y}=\\dfrac{c}{a}$ — $BL$ ბისექტრისაა. მედიანა ან სიმაღლე ის აუცილებლად არ არის.<br><br><strong>პასუხი:</strong> გ) მხოლოდ II.",
  tags: [],
  area: "geometry",
  topics: ["cevians"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 20
{
  question: "ქალაქიდან სოფლამდე მანძილი $120$კმ-ია. ველოსიპედისტმა გზის პირველი ნახევარი მუდმივი სიჩქარით გაიარა, ხოლო მეორე ნახევარზე სიჩქარე შეამცირა $3$კმ/სთ-ით და მთელ გზაზე $9$სთ დახარჯა. იპოვეთ ველოსიპედისტის სიჩქარე გზის პირველ ნახევარზე.",
  options: ["$18$კმ/სთ", "$15$კმ/სთ", "$16$კმ/სთ", "$15{,}2$კმ/სთ", "$14{,}2$კმ/სთ", "$14$კმ/სთ"],
  correct: 1,
  solution: "ვთქვათ პირველ ნახევარზე სიჩქარე $v$-ა: $\\dfrac{60}{v}+\\dfrac{60}{v-3}=9$.<br><br>$60(2v-3)=9v(v-3)$, $3v^2-49v+60=0$, $v=\\dfrac{49\\pm41}{6}$: $v=15$ ან $v=\\dfrac{4}{3}$ (მეორე უვარგისია, რადგან $v-3>0$).<br><br><strong>პასუხი:</strong> ბ) $15$ კმ/სთ.",
  tags: [],
  area: "algebra",
  topics: ["word-problems"],
  grade: 8,
  difficulty: 3,
  type: ["word"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 21
{
  question: "წრფეზე აღებულია $A$, $B$, $C$ წერტილები ამ თანმიმდევრობით. ცნობილია, რომ $BC = 1$ და $\\frac{AB}{BC} = \\frac{BC}{AC}$. იპოვეთ $AB$.",
  options: ["$\\frac{\\sqrt{5}}{2}$", "$\\frac{\\sqrt{2} - 1}{2}$", "$\\frac{\\sqrt{3} - 1}{2}$", "$\\frac{1}{2}$", "$\\frac{\\sqrt{5} - 1}{2}$", "$\\frac{\\sqrt{6} - 1}{2}$"],
  correct: 4,
  solution: "ვთქვათ $AB=x$, მაშინ $AC=x+1$ და $\\dfrac{x}{1}=\\dfrac{1}{x+1}$.<br><br>$x^2+x-1=0$, დადებითი ფესვი $x=\\dfrac{\\sqrt5-1}{2}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{\\sqrt{5}-1}{2}$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 22
{
  question: "რამდენი ამონახსნი აქვს $x^2 - 4x + 4 = |x - 2|$ განტოლებას?",
  options: ["ექვსი", "ხუთი", "სამი", "ორი", "ერთი", "არც ერთი"],
  correct: 2,
  solution: "$x^2-4x+4=(x-2)^2=|x-2|^2$. აღვნიშნოთ $t=|x-2|\\ge0$: $t^2=t$, $t=0$ ან $t=1$.<br><br>$x=2$, $x=1$, $x=3$ — სამი ამონახსნი.<br><br><strong>პასუხი:</strong> გ) სამი.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq"],
  grade: 8,
  difficulty: 3,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 23
{
  question: "სამკუთხედის გვერდებია $6$, $10$, და $8$. იპოვეთ შემოხაზული წრეწირის დიამეტრი.",
  options: ["$6$", "$8$", "$16$", "$10$", "$18$", "$9$"],
  correct: 3,
  solution: "$6^2+8^2=10^2$, ამიტომ სამკუთხედი მართკუთხაა.<br><br>მართკუთხა სამკუთხედზე შემოხაზული წრეწირის დიამეტრი ჰიპოტენუზაა: $10$.<br><br><strong>პასუხი:</strong> დ) $10$.",
  tags: [],
  area: "geometry",
  topics: ["inscribed-circum"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 24
{
  question: "სამკუთხედში ერთი წვეროდან გავლებული სიმაღლე $1$-ის ტოლია და დანარჩენ ორ წვეროსთან მდებარე კუთხეები კი უდრის $30^\\circ$-სა და $45^\\circ$-ს. იპოვეთ ამ სამკუთხედზე შემოხაზული წრეწირის რადიუსი.",
  options: ["$\\sqrt{2}$", "$\\sqrt{3}$", "$1$", "$\\frac{1}{\\sqrt{2}} + 1$", "$\\frac{1}{\\sqrt{3}} + 1$", "$\\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{3}}$"],
  correct: 0,
  solution: "ვთქვათ $AH=1$ სიმაღლეა, $\\angle B=30^\\circ$, $\\angle C=45^\\circ$. $ABH$ მართკუთხა სამკუთხედიდან $AB=\\dfrac{AH}{\\sin30^\\circ}=2$.<br><br>სინუსების თეორემით $2R=\\dfrac{AB}{\\sin C}=\\dfrac{2}{\\sin45^\\circ}=2\\sqrt2$, $R=\\sqrt2$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{2}$.",
  tags: [],
  area: "geometry",
  topics: ["inscribed-circum"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 25
{
  question: "ვთქვათ $m^2 - 8m - 7 = 0$. იპოვეთ $\\frac{m^2 + 2m - 1}{m^2 - 3m - 4}$ გამოსახულების მნიშნველობა.",
  options: ["$-3$", "$-2$", "$-1$", "$0$", "$1$", "$2$"],
  correct: 5,
  solution: "$m^2=8m+7$, ამიტომ მრიცხველი $8m+7+2m-1=10m+6$, მნიშვნელი $8m+7-3m-4=5m+3$.<br><br>$\\dfrac{10m+6}{5m+3}=2$ ($5m+3\\ne0$, რადგან $m=-0{,}6$ განტოლებას არ აკმაყოფილებს).<br><br><strong>პასუხი:</strong> ვ) $2$.",
  tags: [],
  area: "algebra",
  topics: ["rational-expr"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: ["substitution"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];


