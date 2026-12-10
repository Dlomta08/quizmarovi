quizData = [
  //1
  {
    question: "ტოლფერდა ტრაპეციის ფერდი მცირე ფუძის ტოლია, დიაგონალი კი დიდი ფუძის. რას უდრის ტრაპეციის მახვილი კუთხე?",
    options: ["$18^\\circ$", "$30^\\circ$", "$36^\\circ$", "$45^\\circ$", "$54^\\circ$", "$72^\\circ$"],
    correct: 5,
    solution: "$AD$ დიდი ფუძე იყოს, $BC$ კი მცირე. ავიღოთ $\\angle A=\\alpha$. რადგან $AC=AD$, სამკუთხედ $ACD$-ში $\\angle ACD=\\angle CDA=\\alpha$. პარალელურობით $\\angle BCA=\\angle CAD=180^\\circ-2\\alpha$. $AB=BC$-დან $\\angle BAC=\\angle BCA$. მაშასადამე $\\alpha=\\angle BAC+\\angle CAD=2(180^\\circ-2\\alpha)$.<br><br><strong>პასუხი:</strong> ვ) $72^\\circ$.",
    area: "geometry",
    topics: ["trapezoid","isosceles"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "გიას აქვს $28$ მონეტა, ყველა $2$- ან $5$-თეთრიანი. მათი ჯამური ღირებულება $89$ თეთრია. რამდენი $2$-თეთრიანი მონეტა აქვს გიას?",
    options: ["$11$", "$14$", "$16$", "$18$", "$15$", "$17$"],
    correct: 5,
    solution: "თუ ორთეთრიანების რაოდენობაა $x$, ხუთთეთრიანებისაა $28-x$. ღირებულების ტოლობაა $2x+5(28-x)=89$. აქედან $3x=51$.<br><br><strong>პასუხი:</strong> ვ) $17$.",
    area: "algebra",
    topics: ["linear-systems","word-problems"],
    grade: 8,
    difficulty: 1,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "ტრაპეციის სამი მომდევნო კუთხის შეფარდება $3:2:1$-ია. იპოვეთ უდიდესი კუთხე.",
    options: ["$120^\\circ$", "$108^\\circ$", "$150^\\circ$", "$144^\\circ$", "$124^\\circ$", "$130^\\circ$"],
    correct: 3,
    solution: "სამი კუთხე იყოს $3t,2t,t$. მათგან ერთ-ერთი მეზობელი წყვილი ერთ ფერდთან მდებარეობს და ჯამში $180^\\circ$-ს იძლევა. თუ $3t+2t=180^\\circ$, მაშინ $t=36^\\circ$ და მეოთხე კუთხე $144^\\circ$-ია. თუ $2t+t=180^\\circ$, მაშინ $3t=180^\\circ$, რაც ტრაპეციის შიგა კუთხისთვის შეუძლებელია.<br><br><strong>პასუხი:</strong> დ) $144^\\circ$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "ტოლფერდა ტრაპეციის ბლაგვი კუთხე $120^\\circ$-ია. ფუძეებისა და დიაგონალების შუაწერტილებით მიღებული ოთხკუთხედის მცირე დიაგონალია $3{,}2$. იპოვეთ ტრაპეციის ფერდი.",
    options: ["$9{,}6$", "$4{,}4$", "$6{,}4$", "$4{,}8$", "$5{,}2$", "$7{,}2$"],
    correct: 2,
    solution: "ფუძეების შუაწერტილები ტრაპეციის სიმეტრიის ღერძზეა და მათ შორის მანძილი სიმაღლეს უდრის. დიაგონალების შუაწერტილების მანძილი ფუძეების სხვაობის ნახევარია, ანუ ერთი ფერდის გეგმილი ფუძეზე. მახვილი კუთხეა $60^\\circ$, ამიტომ ფერდისთვის $s$ ეს ორი სიგრძეა $s\\sin60^\\circ$ და $s\\cos60^\\circ$. მცირეა მეორე, ანუ $s/2$.<br><br><strong>პასუხი:</strong> გ) $6{,}4$.",
    area: "geometry",
    topics: ["trapezoid","isosceles"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "სამკუთხედის ერთი გვერდია $b$. იპოვეთ დანარჩენი ორი გვერდისადმი გავლებული მედიანების შუაწერტილებს შორის მანძილი.",
    options: ["$b/4$", "$b/3$", "$b/6$", "$2b/9$", "$3b/8$", "$5b/12$"],
    correct: 0,
    solution: "თუ მოცემული გვერდია $AC$, განვიხილოთ $A$-დან და $C$-დან გავლებული მედიანები. ფიქსირებული სათავის მიმართ თუ წვეროების ვექტორებია $\\vec a,\\vec b,\\vec c$, მედიანების შუაწერტილების ვექტორებია $(2\\vec a+\\vec b+\\vec c)/4$ და $(2\\vec c+\\vec a+\\vec b)/4$. სხვაობაა $(\\vec c-\\vec a)/4$.<br><br><strong>პასუხი:</strong> ა) $b/4$.",
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "$ABC$ ტოლფერდა სამკუთხედის ჩახაზული და შემოხაზული წრეწირების ცენტრები თანაბრადაა დაშორებული $AC$ ფუძიდან. რომელი შეიძლება იყოს წვეროსთან მდებარე კუთხე?",
    options: ["$120^\\circ$", "$108^\\circ$", "$150^\\circ$", "$144^\\circ$", "$124^\\circ$", "$130^\\circ$"],
    correct: 1,
    solution: "საკმარისია ვაჩვენოთ, რომ ჩამოთვლილი კუთხეებიდან ერთ-ერთი გამოდგება. ავიღოთ $B=108^\\circ$, ფერდის სიგრძე $s$ და $t=\\sin54^\\circ=\\cos36^\\circ=(1+\\sqrt5)/4$. მაშინ ფუძის ნახევარია $st$, ხოლო სიმაღლე $h=s\\cos54^\\circ$. ჩახაზული წრის რადიუსია $r=ht/(1+t)$. შემოხაზული წრის რადიუსია $R=s/(2\\cos54^\\circ)$, მისი ცენტრის ნიშნიანი სიმაღლე კი $h-R$. რადგან $4t^2-2t-1=0$, მივიღებთ $2(1-t)(1+2t)=1$, რაც ტოლფასია $R=h(1+2t)/(1+t)=h+r$-ის. ამიტომ შემოხაზული წრის ცენტრი ფუძის მეორე მხარესაა და ფუძიდან მისი მანძილიც $r$-ია.<br><br><strong>პასუხი:</strong> ბ) $108^\\circ$.",
    area: "geometry",
    topics: ["isosceles","inscribed-circum"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "$ABCD$ პარალელოგრამში $B$ წვეროდან $AD$ და $CD$ გვერდების შემცველ წრფეებზე დაშვებული სიმაღლეებია $3$ სმ და $4$ სმ. მათ შორის კუთხე $30^\\circ$-ია. იპოვეთ პარალელოგრამის პერიმეტრი.",
    options: ["$26$ სმ", "$28$ სმ", "$24$ სმ", "$30$ სმ", "$32$ სმ", "$35$ სმ"],
    correct: 1,
    solution: "სიმაღლეების შემცველ წრფეებს შორის მცირე კუთხე იგივეა, რაც $AD$ და $CD$ წრფეებს შორის, რადგან ორივე მიმართულება $90^\\circ$-ით არის მობრუნებული. ამიტომ პარალელოგრამის შესაბამისი შიგა კუთხის სინუსია $\\sin30^\\circ=1/2$. $AD$-ზე სიმაღლე არის $AB/2=3$, ხოლო $CD$-ზე სიმაღლეა $BC/2=4$. პერიმეტრია $2(6+8)$.<br><br><strong>პასუხი:</strong> ბ) $28$ სმ.",
    area: "geometry",
    topics: ["parallelogram"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "თუ $a^2+b^2+c^2=30$ და $a-b-c=4$, იპოვეთ $bc-ac-ab$.",
    options: ["$6$", "$7$", "$8$", "$-6$", "$-7$", "$-8$"],
    correct: 4,
    solution: "კვადრატში აყვანით $(a-b-c)^2=a^2+b^2+c^2+2(bc-ac-ab)$. ამიტომ $16=30+2(bc-ac-ab)$.<br><br><strong>პასუხი:</strong> ე) $-7$.",
    area: "algebra",
    topics: ["special-products"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "რომელ შუალედში იღებს მნიშვნელობებს $s=(4a-2)/(a-3)$, თუ $4<a<5$?",
    options: ["$(4;10)$", "$(9;14)$", "$(2;8)$", "$(5;13)$", "$(3;8)$", "$(9;12)$"],
    correct: 1,
    solution: "წილადი გადავწეროთ როგორც $4+10/(a-3)$. რადგან $1<a-3<2$, მეორე წევრი $(5;10)$ შუალედში იღებს ყველა მნიშვნელობას. ოთხის დამატებით მივიღებთ პასუხს.<br><br><strong>პასუხი:</strong> ბ) $(9;14)$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "იპოვეთ $2018^{2019}$ რიცხვის ბოლო ციფრი.",
    options: ["$1$", "$2$", "$3$", "$4$", "$6$", "$8$"],
    correct: 1,
    solution: "ბოლო ციფრი იგივეა, რაც $8^{2019}$-ის. $8$-ის ხარისხების ბოლო ციფრები ციკლურია: $8,4,2,6$. $2019$ ოთხზე გაყოფისას ნაშთად $3$-ს ტოვებს.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "მართკუთხა სამკუთხედში ჩახაზული და შემოხაზული წრეწირების რადიუსების ჯამი ერთ-ერთი კათეტის ტოლია. იპოვეთ მახვილი კუთხეების სხვაობის მოდული.",
    options: ["$10^\\circ$", "$15^\\circ$", "$20^\\circ$", "$35^\\circ$", "$45^\\circ$", "არცერთი წინა პასუხი არ არის სწორი"],
    correct: 5,
    solution: "თუ კათეტებია $a,b$ და ჰიპოტენუზა $c$, მაშინ $r=(a+b-c)/2$ და $R=c/2$. ამიტომ $r+R=(a+b)/2$. ეს ერთ-ერთ კათეტს მხოლოდ მაშინ უდრის, როცა $a=b$. მახვილი კუთხეები ორივე $45^\\circ$-ია, სხვაობა კი $0^\\circ$, რომელიც ვარიანტებში არ არის.<br><br><strong>პასუხი:</strong> ვ) არცერთი წინა პასუხი არ არის სწორი.",
    area: "geometry",
    topics: ["right-triangle","inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "$ABCD$ პარალელოგრამის $A$ და $B$ კუთხეების ბისექტრისები $CD$ გვერდის შემცველ წრფეს $M$ და $N$ წერტილებში კვეთს. იპოვეთ $MN$, თუ $AB=8$ სმ და $BC=10$ სმ.",
    options: ["$10$ სმ", "$12$ სმ", "$14$ სმ", "$16$ სმ", "$18$ სმ", "$20$ სმ"],
    correct: 1,
    solution: "$AB\\parallel CD$-ის გამო $A$-ს ბისექტრისა $ADM$ სამკუთხედში $A$ და $M$ კუთხეებს ტოლს ხდის. ამიტომ $DM=AD=10$. ანალოგიურად $CN=BC=10$. $DC$ წრფეზე $D$-ს კოორდინატი იყოს $0$, $C$-სი $8$. მაშინ $M$-ის კოორდინატია $10$, $N$-ისა $8-10=-2$.<br><br><strong>პასუხი:</strong> ბ) $12$ სმ.",
    image: "quizzes/class-8/images/2018-19-q1-1.webp",
    area: "geometry",
    topics: ["parallelogram"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "გაამარტივეთ $-\\left(-1\\frac12(-a^3)^4b^2\\right)^3\\left(-1\\frac13a^4(-b)^5\\right)^3$.",
    options: ["$12a^7b^9$", "$-3a^{72}b^{25}$", "$8a^{48}b^{21}$", "$-9a^{72}b^{25}$", "$-8a^{70}b^{25}$", "$18a^{72}b^{30}$"],
    correct: 2,
    solution: "პირველი ფრჩხილი არის $-\\dfrac32a^{12}b^2$, მეორე კი $\\dfrac43a^4b^5$. მათი ნამრავლი $-2a^{16}b^7$-ია. კუბში აყვანით და გარეთა მინუსის გათვალისწინებით მივიღებთ დადებით კოეფიციენტს $8$.<br><br><strong>პასუხი:</strong> გ) $8a^{48}b^{21}$.",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "იპოვეთ $x^2+y^2$, თუ $\\begin{cases}x+y=xy/2\\\\1/x-1/y=1/6\\end{cases}$.",
    options: ["$24$", "$36$", "$45$", "$50$", "$60$", "$37$"],
    correct: 2,
    solution: "პირველი განტოლება $xy$-ზე გაყოფით იძლევა $1/x+1/y=1/2$-ს. მეორე განტოლებასთან შეკრებით $2/x=2/3$, ამიტომ $x=3$. შემდეგ $1/y=1/6$ და $y=6$.<br><br><strong>პასუხი:</strong> გ) $45$.",
    area: "algebra",
    topics: ["nonlinear-systems","linear-systems"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "ამოხსენით $\\frac{x}{x+2}-\\frac{x-1}{2x}=\\frac12$.",
    options: ["$1/2$", "$-2/5$", "$3/4$", "$-5/6$", "$2/3$", "$-4/9$"],
    correct: 4,
    solution: "დასაშვებია $x\\ne0,-2$. მეორე წილადის მარჯვნივ გადატანით $x/(x+2)=(2x-1)/(2x)$. ჯვარედინი გამრავლებით $2x^2=(x+2)(2x-1)=2x^2+3x-2$.<br><br><strong>პასუხი:</strong> ე) $2/3$.",
    area: "algebra",
    topics: ["rational-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "$a$ და $b$ მთელი რიცხვებია, $a>3$ და $b\\le-4$. იპოვეთ $3a-4b$ გამოსახულების უმცირესი მნიშვნელობა.",
    options: ["$28$", "$32$", "$30$", "$24$", "$25$", "$26$"],
    correct: 0,
    solution: "რადგან $a$ მთელია და $a>3$, გვაქვს $a\\ge4$. ასევე $b\\le-4$-დან $-4b\\ge16$. ამიტომ $3a-4b\\ge12+16$, და ტოლობა მიიღწევა $a=4,b=-4$-ზე.<br><br><strong>პასუხი:</strong> ა) $28$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "მოტორიანი ნავი $A$-დან $B$-მდე დინების მიმართულებით $2$ საათში მიდის, უკან კი $4$ საათში ბრუნდება. რა დროში გაივლის ამ მანძილს ტივი $A$-დან $B$-მდე?",
    options: ["$5$ სთ", "$6$ სთ", "$7$ სთ", "$8$ სთ", "$9$ სთ", "$10$ სთ"],
    correct: 3,
    solution: "თუ მანძილია $d$, ნავის სიჩქარეები ნაპირის მიმართ არის $d/2$ და $d/4$. მათი სხვაობის ნახევარი დინების სიჩქარეა, ანუ $d/8$. ტივი დინების სიჩქარით მოძრაობს.<br><br><strong>პასუხი:</strong> დ) $8$ სთ.",
    area: "algebra",
    topics: ["word-problems"],
    grade: 8,
    difficulty: 2,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "ტოლფერდა მართკუთხა სამკუთხედში ჩახაზული კვადრატის ორი წვერო კათეტებზეა, დანარჩენი ორი კი ჰიპოტენუზაზე. იპოვეთ კვადრატის პერიმეტრი, თუ ჰიპოტენუზის სიგრძეა $2\\frac14$.",
    options: ["$2{,}1$", "$3{,}2$", "$4{,}5$", "$4$", "$3{,}6$", "$3$"],
    correct: 5,
    solution: "კვადრატის გვერდი იყოს $s$. ჰიპოტენუზის ბოლოებთან კვადრატის გარეთ დარჩენილი ორი სამკუთხედი ასევე ტოლფერდა მართკუთხაა. თითოეულში კვადრატის გვერდი და ჰიპოტენუზის თავისუფალი ნაწილი ტოლი კათეტებია. ამიტომ ჰიპოტენუზა უდრის $3s=9/4$, საიდანაც $s=3/4$.<br><br><strong>პასუხი:</strong> ვ) $3$.",
    area: "geometry",
    topics: ["isosceles","right-triangle","rhombus-rect-sq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "ბაღში მხოლოდ ვაშლისა და მსხლის ხეებია. მსხმოიარე მსხლის ხეების რაოდენობა არამსხმოიარე ვაშლის ხეების რაოდენობის ტოლია. სულ რამდენი მსხმოიარე ხეა, თუ ბაღში $25$ ვაშლის ხეა?",
    options: ["$20$", "$50$", "$15$", "$10$", "$25$", "დადგენა შეუძლებელია"],
    correct: 4,
    solution: "თუ მსხმოიარე ვაშლის ხეების რაოდენობაა $x$, არამსხმოიარე ვაშლის ხეებია $25-x$. პირობით მსხმოიარე მსხლებიც $25-x$ არის. სულ მსხმოიარეა $x+(25-x)$.<br><br><strong>პასუხი:</strong> ე) $25$.",
    area: "algebra",
    topics: ["word-problems"],
    grade: 8,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "$(1;-1)$ და $(-1;2)$ არის $ax+by=c$ განტოლების ამონახსნები. თუ $c\\ne0$, იპოვეთ $(a+b)/c$.",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"],
    correct: 3,
    solution: "წერტილების ჩასმით $a-b=c$ და $-a+2b=c$. შეკრებით მივიღებთ $b=2c$-ს, შემდეგ $a=3c$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    area: "algebra",
    topics: ["linear-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "ამოხსენით $\\frac1{(x+1)(x+2)}+\\frac1{(x+2)(x+3)}+\\cdots+\\frac1{(x+9)(x+10)}=\\frac{10}{(x+1)(x+10)}$.",
    options: ["ამონახსნი არ აქვს", "$x\\in\\mathbb R$", "$x=0$", "$x=1$", "$x=5$", "$x=-5$"],
    correct: 0,
    solution: "თითოეული შესაკრები იშლება $\\dfrac1{(x+k)(x+k+1)}=\\dfrac1{x+k}-\\dfrac1{x+k+1}$ სახით. შეკრებისას რჩება $1/(x+1)-1/(x+10)=9/((x+1)(x+10))$. დასაშვებ არეში საწყისი ტოლობა მაშინ მოითხოვს $9=10$-ს.<br><br><strong>პასუხი:</strong> ა) ამონახსნი არ აქვს.",
    area: "algebra",
    topics: ["rational-eq","rational-expr"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "$\\frac a{x+1}+\\frac b{x-1}$ და $\\frac{7x+10}{x^2-1}$ იგივურად ტოლია. იპოვეთ $a^2-b^2$.",
    options: ["$-70$", "$45$", "$-35$", "$10$", "$-5$", "$0$"],
    correct: 0,
    solution: "საერთო მნიშვნელზე გადაყვანით მარცხენა მრიცხველია $a(x-1)+b(x+1)=(a+b)x+(b-a)$. კოეფიციენტების შედარებით $a+b=7$, $b-a=10$.<br><br><strong>პასუხი:</strong> ა) $a^2-b^2=(a-b)(a+b)=-70$.",
    area: "algebra",
    topics: ["rational-expr","linear-systems"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "იპოვეთ $\\frac1{1+\\frac1{1+\\frac1{3+\\frac1{4+\\cdots+\\frac1n}}}}+\\frac1{2+\\frac1{3+\\frac1{4+\\cdots+\\frac1n}}}$ გამოსახულების მნიშვნელობა.",
    options: ["$1/2$", "$1$", "$n/4$", "$n/(n+1)$", "$(n+1)/3$", "$(n+1)/5$"],
    correct: 1,
    solution: "საერთო ჩადგმული ნაწილი იყოს $t=\\dfrac1{3+\\dfrac1{4+\\cdots+\\dfrac1n}}$. მაშინ პირველი შესაკრებია $1/(1+1/(1+t))=(1+t)/(2+t)$, მეორე კი $1/(2+t)$. მათი ჯამი $1$-ია.<br><br><strong>პასუხი:</strong> ბ) $1$.",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "გაამარტივეთ $\\frac{y^2}{y-1}-\\frac{1-2y}{1-y}$.",
    options: ["$0$", "$1$", "$-1$", "$1-y$", "$y$", "$y-1$"],
    correct: 5,
    solution: "$1-y=-(y-1)$, ამიტომ $y\\ne1$-ზე საერთო მნიშვნელზე მივიღებთ $(y^2+1-2y)/(y-1)=(y-1)^2/(y-1)$.<br><br><strong>პასუხი:</strong> ვ) $y-1$.",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "წრეწირის დიამეტრია $AC$, $B$ წერტილი კი წრეწირზეა. $K$ არის $ABC$ სამკუთხედში ჩახაზული წრეწირის ცენტრი. იპოვეთ $\\angle AKC$.",
    options: ["$120^\\circ$", "$108^\\circ$", "$150^\\circ$", "$135^\\circ$", "$124^\\circ$", "დადგენა შეუძლებელია"],
    correct: 3,
    solution: "თალესის თეორემით $\\angle ABC=90^\\circ$. რადგან $AK$ და $CK$ ბისექტრისებია, $\\angle KAC+\\angle KCA=(180^\\circ-90^\\circ)/2=45^\\circ$. ამიტომ $\\angle AKC=180^\\circ-45^\\circ$.<br><br><strong>პასუხი:</strong> დ) $135^\\circ$.",
    image: "quizzes/class-8/images/2018-19-q1-2.webp",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
