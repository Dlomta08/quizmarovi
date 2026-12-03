quizData = [
  //1
  {
    question: "მართკუთხა სამკუთხედის მახვილი კუთხის სინუსია $3/5$. იპოვეთ ჰიპოტენუზის სიგრძის შეფარდება მასზე დაშვებული სიმაღლის სიგრძესთან.",
    options: ["$25/12$", "$2$", "$16/9$", "$9/5$", "$15/8$", "$3$"],
    correct: 0,
    solution: "მეორე მახვილი კუთხის სინუსია $4/5$. თუ ჰიპოტენუზაა $c$, კათეტებია $3c/5$ და $4c/5$. ფართობის ორი ფორმულით $ch=(3c/5)(4c/5)$.<br><br><strong>პასუხი:</strong> ა) $25/12$.",
    area: "geometry",
    topics: ["right-triangle","acute-trig"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "გაამარტივეთ $(\\sin\\gamma+\\cos\\gamma)^2-\\frac{2}{\\operatorname{tg}\\gamma+\\operatorname{ctg}\\gamma}$.",
    options: ["$0$", "$1$", "$-1$", "$2$", "$-2$", "$3$"],
    correct: 1,
    solution: "$\\operatorname{tg}\\gamma+\\operatorname{ctg}\\gamma=1/(\\sin\\gamma\\cos\\gamma)$. კვადრატის გაშლის შემდეგ $2\\sin\\gamma\\cos\\gamma$ იკვეცება და რჩება $\\sin^2\\gamma+\\cos^2\\gamma$.<br><br><strong>პასუხი:</strong> ბ) $1$.",
    area: "geometry",
    topics: ["acute-trig"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "რამდენი მთელი ამონახსნი აქვს უტოლობას $\\bigl\\lvert\\lvert x\\rvert-2\\bigr\\rvert\\le3$?",
    options: ["$9$", "$11$", "$6$", "$12$", "$10$", "$8$"],
    correct: 1,
    solution: "პირობა ტოლფასია $-3\\le\\lvert x\\rvert-2\\le3$-ის. ქვედა ზღვარი ავტომატურად სრულდება, ხოლო ზედა გვაძლევს $\\lvert x\\rvert\\le5$-ს. მთელი რიცხვებია $-5$-დან $5$-მდე.<br><br><strong>პასუხი:</strong> ბ) $11$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "გამოთვალეთ $\\frac{\\sqrt{x+2\\sqrt{x-3}-2}-1}{\\sqrt{x-3}}$, როცა $x=199$.",
    options: ["$9\\sqrt{22}+2$", "$\\sqrt3$", "$3\\sqrt{22}$", "$3\\sqrt6-\\sqrt3$", "$1$", "$9\\sqrt{22}$"],
    correct: 4,
    solution: "ფესვქვეშ გვაქვს $(\\sqrt{x-3}+1)^2$. ფესვის აღებისა და $1$-ის გამოკლების შემდეგ მრიცხველი მნიშვნელის ტოლია.<br><br><strong>პასუხი:</strong> ე) $1$.",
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
    question: "იპოვეთ $ABC$ სამკუთხედის $AC$ გვერდი, თუ მედიანების სიგრძეებია $AA_1=15$, $BB_1=18$ და $CC_1=21$.",
    options: ["$6\\sqrt{14}$", "$8\\sqrt7$", "$3\\sqrt6$", "$2\\sqrt{38}$", "$21$", "$\\sqrt{109}$"],
    correct: 1,
    solution: "მედიანების გადაკვეთის წერტილი იყოს $G$. სამკუთხედ $AGC$-ში $AG=10$, $CG=14$, ხოლო $G$-დან $AC$-ზე გავლებული მედიანაა $18/3=6$. აპოლონიუსის ფორმულით $(AC/2)^2=(10^2+14^2)/2-6^2=112$.<br><br><strong>პასუხი:</strong> ბ) $8\\sqrt7$.",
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
    question: "ამოხსენით $x^2+(\\sqrt{x+3})^2-14=0$.",
    options: ["$x=\\frac{-1\\pm\\sqrt{45}}4$", "$x=\\frac{1\\pm\\sqrt{45}}2$", "$x=\\frac{-1-\\sqrt{45}}2$", "$x=\\frac{-1+\\sqrt{45}}2$", "$x=\\frac{1-\\sqrt{45}}2$", "$x=\\frac{1+\\sqrt{45}}2$"],
    correct: 3,
    solution: "განსაზღვრის არეა $x\\ge-3$. კვადრატი ფესვს აუქმებს და რჩება $x^2+x-11=0$. ფესვებია $(-1\\pm\\sqrt{45})/2$, რომელთაგან უარყოფითი $-3$-ზე ნაკლებია.<br><br><strong>პასუხი:</strong> დ) $(-1+\\sqrt{45})/2$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "რამდენი მთელი $b$ არსებობს, რომლისთვისაც $x^2+bx-12=0$ განტოლების ორივე ფესვი მთელი რიცხვია?",
    options: ["$4$", "$12$", "$6$", "$9$", "$15$", "$3$"],
    correct: 2,
    solution: "ფესვების ნამრავლი $-12$-ია. მათი მოდულების დაუწყობელი წყვილებია $(1;12),(2;6),(3;4)$. ნიშნების ორი შესაძლო განაწილებით ფესვების ჯამებია $\\pm11,\\pm4,\\pm1$. $b$ ამ ჯამების მოპირდაპირე რიცხვია.<br><br><strong>პასუხი:</strong> გ) $6$.",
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
    question: "სამკუთხედის უმცირესი გვერდი უდიდესზე ორჯერ, ხოლო საშუალოზე $1{,}5$-ჯერ ნაკლებია. საშუალო გვერდისადმი გავლებული ბისექტრისის სიგრძეა $2\\sqrt6$. იპოვეთ პერიმეტრი.",
    options: ["$34$", "$22$", "$16$", "$28$", "$18$", "$30$"],
    correct: 4,
    solution: "გვერდები იყოს $2t,3t,4t$. ბისექტრისის სიგრძის კვადრატია $(2t)(4t)(1-(3t/6t)^2)=6t^2$. მოცემული სიგრძიდან $t=2$.<br><br><strong>პასუხი:</strong> ე) $18$.",
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "შეკვეცეთ $\\frac{2-3b-2b^2}{6b^2-5b+1}$.",
    options: ["$\\frac{b-2}{3b-1}$", "$\\frac{2-b}{3b+1}$", "$\\frac{b+2}{1-3b}$", "$\\frac{b+3}{1-2b}$", "$\\frac{3-b}{2b+1}$", "$\\frac{b-3}{2b+1}$"],
    correct: 2,
    solution: "მრიცხველია $(1-2b)(b+2)$, მნიშვნელი კი $(2b-1)(3b-1)$. დასაშვებ არეში საერთო მამრავლის შეკვეცით მივიღებთ პასუხს.<br><br><strong>პასუხი:</strong> გ) $(b+2)/(1-3b)$.",
    area: "algebra",
    topics: ["rational-expr","factoring"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "იპოვეთ $2x^2-\\frac{3x^2}{\\lvert x\\rvert}=0$ განტოლების ამონახსნთა კვადრატების ჯამი.",
    options: ["$2$", "$3{,}5$", "$6$", "$4{,}5$", "$5$", "$7{,}5$"],
    correct: 3,
    solution: "$x\\ne0$-ისთვის გავყოთ $x^2$-ზე. მივიღებთ $2=3/\\lvert x\\rvert$, ამიტომ $x=\\pm3/2$.<br><br><strong>პასუხი:</strong> დ) $2(3/2)^2=4{,}5$.",
    area: "algebra",
    topics: ["quadratic-eq","rational-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "სამკუთხედზე შემოხაზული წრეწირის რადიუსია $4$. სამკუთხედის ერთ-ერთი კუთხეა $60^\\circ$, ამ კუთხესთან მდებარე ერთ-ერთი გვერდი კი $6$-ის ტოლია. იპოვეთ ამ კუთხესთან მდებარე მეორე გვერდი.",
    options: ["$7$", "$3+\\sqrt{21}$", "$6\\pm\\sqrt{21}$", "$4{,}5$", "$5-\\sqrt3$", "$7{,}5$"],
    correct: 1,
    solution: "$60^\\circ$-ის მოპირდაპირე გვერდია $2\\cdot4\\sin60^\\circ=4\\sqrt3$. უცნობი გვერდი იყოს $t$. კოსინუსების თეორემით $48=36+t^2-6t$, ამიტომ $t=3\\pm\\sqrt{21}$. მხოლოდ პლუსით მიღებული მნიშვნელობაა დადებითი.<br><br><strong>პასუხი:</strong> ბ) $3+\\sqrt{21}$.",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "იპოვეთ $\\lvert x^2+6x+3\\rvert=\\lvert x^2+4x+5\\rvert$ განტოლების ფესვთა ნამრავლი.",
    options: ["$1$", "$3$", "$6$", "$4$", "$5$", "$7$"],
    correct: 3,
    solution: "მოდულების შიგნით გამოსახულებები ტოლია ან მოპირდაპირეა. პირველი შემთხვევა იძლევა $x=1$-ს, მეორე კი $x^2+5x+4=0$-ს, ფესვებით $-1,-4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "$a$-ს რა მნიშვნელობისთვისაა $x^2+ax+2a-6=0$ განტოლების ფესვთა კვადრატების ჯამი უმცირესი?",
    options: ["$2$", "$3$", "$6$", "$4$", "$5$", "$7$"],
    correct: 0,
    solution: "ვიეტის ფორმულებით კვადრატთა ჯამია $a^2-2(2a-6)=(a-2)^2+8$. მისი მინიმუმი მიიღება $a=2$-ზე, როცა განტოლების დისკრიმინანტი დადებითია.<br><br><strong>პასუხი:</strong> ა) $2$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "ბლაგვკუთხა სამკუთხედის ორი გვერდია $3$ სმ და $13$ სმ. იპოვეთ მესამე გვერდის ყველა შესაძლო მთელი სიგრძის ჯამი.",
    options: ["$26$", "$38$", "$40$", "$52$", "$15$", "$11$"],
    correct: 3,
    solution: "სამკუთხედის უტოლობით მესამე გვერდი შეიძლება იყოს $11,12,13,14,15$. ბლაგვობისთვის უდიდესი გვერდის კვადრატი დანარჩენთა კვადრატების ჯამზე მეტი უნდა იყოს. $11,12$-ისთვის $169>9+t^2$, $14,15$-ისთვის $t^2>178$, ხოლო $13$-ისთვის არცერთი პირობა არ სრულდება.<br><br><strong>პასუხი:</strong> დ) $52$.",
    area: "geometry",
    topics: ["triangle-ineq","pythagoras"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "ორობით სისტემაში ჩაწერილია $1101$ და $11100$. რას უდრის მათი ჯამი ორობით სისტემაში?",
    options: ["$101001$", "$100111$", "$111001$", "$11101$", "$11110$", "არცერთი წინა პასუხი სწორი არ არის"],
    correct: 0,
    solution: "ორობითი ჩანაწერების მნიშვნელობებია $8+4+1=13$ და $16+8+4=28$. ჯამია $41=32+8+1$.<br><br><strong>პასუხი:</strong> ა) $101001$.",
    area: "algebra",
    topics: ["number-systems"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "იპოვეთ $a^2-b^2$, თუ $f(x)=2x^3-x^2+ax+b$ მრავალწევრი იყოფა $g(x)=x^2-1$ მრავალწევრზე.",
    options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"],
    correct: 5,
    solution: "$1$ და $-1$ გამყოფის ფესვებია, ამიტომ $f(1)=1+a+b=0$ და $f(-1)=-3-a+b=0$. შეკრებით $b=1$, შემდეგ $a=-2$.<br><br><strong>პასუხი:</strong> ვ) $3$.",
    area: "algebra",
    topics: ["divisibility","polynomials"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "$MNK$ სამკუთხედში $MN:NK:KM=5:4:3$. იპოვეთ $M$ წვეროდან გავლებული ბისექტრისის იმ ორი მონაკვეთის სიგრძეთა შეფარდება (მცირე დიდთან), რომლებადაც მას ჩახაზული წრეწირის ცენტრი ყოფს.",
    options: ["$1:1$", "$1:2$", "$1:3$", "$1:4$", "$2:5$", "$3:5$"],
    correct: 1,
    solution: "ბისექტრისა $NK$-ს კვეთს $L$-ში. თუ ცენტრი $I$-ია, მაშინ $MI/ML$ უდრის $MNK$-ისა და $NIK$-ის სიმაღლეების სხვაობის შეფარდებას პირველი სამკუთხედის სიმაღლესთან. ფართობებით $S_{NIK}/S_{MNK}=NK/(MN+NK+KM)=1/3$, რადგან $S_{MNK}=rP/2$. ამიტომ $IL:MI=1:2$.<br><br><strong>პასუხი:</strong> ბ) $1:2$.",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "რამდენი ნამდვილი ამონახსნი აქვს $x^3-2x^2+18x=0$ განტოლებას?",
    options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "ხუთი"],
    correct: 1,
    solution: "განტოლებაა $x((x-1)^2+17)=0$. მეორე მამრავლი დადებითია ყველა ნამდვილ $x$-ზე.<br><br><strong>პასუხი:</strong> ბ) ერთი.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "ამოზნექილი ოთხკუთხედის მოპირდაპირე გვერდების შუაწერტილების შემაერთებელი მონაკვეთების სიგრძეებია $8$ სმ და $6$ სმ, მათ შორის კუთხე კი $60^\\circ$-ია. იპოვეთ უმცირესი დიაგონალის სიგრძე.",
    options: ["$2\\sqrt{19}$", "$\\sqrt{37}$", "$2\\sqrt{13}$", "$\\sqrt{23}$", "$10$", "არცერთი წინა პასუხი სწორი არ არის"],
    correct: 2,
    solution: "გვერდების შუაწერტილები პარალელოგრამს ქმნის, რომლის დიაგონალებიც $8$ და $6$ სიგრძისაა და შუაზე იყოფა. მცირე გვერდის კვადრატია $4^2+3^2-2\\cdot4\\cdot3\\cos60^\\circ=13$. ეს გვერდი საწყისი ოთხკუთხედის მცირე დიაგონალის ნახევარია.<br><br><strong>პასუხი:</strong> გ) $2\\sqrt{13}$.",
    area: "geometry",
    topics: ["polygon-basics"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "იპოვეთ $x^2+y^2$, თუ $\\begin{cases}x^2-xy=6\\\\y^2-xy=3\\end{cases}$.",
    options: ["$2$", "$11$", "$6$", "$9$", "$5$", "$3$"],
    correct: 4,
    solution: "გვაქვს $x(x-y)=6$ და $-y(x-y)=3$. შეკრებით $(x-y)^2=9$, ხოლო პირველი ტოლობის მეორეზე გაყოფით $x=-2y$. ამიტომ $9y^2=9$ და კვადრატთა ჯამია $5y^2$.<br><br><strong>პასუხი:</strong> ე) $5$.",
    area: "algebra",
    topics: ["nonlinear-systems","linear-systems"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "იპოვეთ $a$-ს ყველა მნიშვნელობა, რომლისთვისაც $x^2-(a+2)x+2a=0$ განტოლების ერთი ფესვი მეორის გაორმაგებულის ტოლია.",
    options: ["$1$ და $3$", "$2$ და $4$", "$3$ და $4$", "$0$ და $4$", "$1$ და $4$", "$2$ და $3$"],
    correct: 4,
    solution: "მარცხენა მხარეა $(x-a)(x-2)$. პირობა სრულდება, თუ $a=2\\cdot2$ ან $2=2a$.<br><br><strong>პასუხი:</strong> ე) $1$ და $4$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "სამკუთხედის ორი გვერდია $6$ და $12$, მესამე გვერდზე დაშვებული სიმაღლე კი $4$-ის ტოლია. იპოვეთ შემოხაზული წრეწირის რადიუსი.",
    options: ["$5$", "$6$", "$7$", "$8$", "$9$", "$10$"],
    correct: 4,
    solution: "თუ მესამე გვერდია $c$, ფართობია $4c/2=2c$. შემოხაზული წრის ფორმულით $R=6\\cdot12\\cdot c/(4S)$.<br><br><strong>პასუხი:</strong> ე) $9$.",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "ჭურჭელში $80\\%$-იანი სპირტის ხსნარი იყო. მას დაუმატეს $1$ ლ სუფთა წყალი, შემდეგ მიღებული ნარევიდან გადაასხეს $3$ ლ და კვლავ დაუმატეს $1$ ლ სუფთა წყალი. მიღებული ხსნარი $50\\%$-იანია. რამდენი ლიტრი ხსნარი იყო თავდაპირველად?",
    options: ["$10$", "$8$", "$6$", "$5$", "$4$", "$15$"],
    correct: 3,
    solution: "საწყისი მოცულობა იყოს $v>2$. პირველი დამატების შემდეგ კონცენტრაციაა $0{,}8v/(v+1)$. სამი ლიტრის გადასხმის შემდეგ რჩება $v-2$ ლ იმავე კონცენტრაციით. საბოლოო პირობაა $0{,}8v(v-2)/(v+1)=(v-1)/2$. გამარტივებით $(v-5)(3v-1)=0$, ამიტომ მხოლოდ $v=5$ გამოდგება.<br><br><strong>პასუხი:</strong> დ) $5$ ლ.",
    area: "algebra",
    topics: ["percent","word-problems"],
    grade: 8,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "ფირმა რეაქტივის შესაძენად $3000$ ლარის დახარჯვას გეგმავდა. შეთანხმებით მან დაგეგმილზე $200$ კგ-ით მეტი იყიდა და თითოეულ კილოგრამში $3$ ლარით ნაკლები გადაიხადა. სულ გადაიხადა $4800$ ლარი. რამდენი გადაიხადა ერთ კილოგრამში?",
    options: ["$11$ ლარი", "$12$ ლარი", "$13$ ლარი", "$14$ ლარი", "$17$ ლარი", "$16$ ლარი"],
    correct: 1,
    solution: "გადახდილი ფასი იყოს $p>0$, დაგეგმილი კი $p+3$. რაოდენობების პირობით $4800/p-3000/(p+3)=200$. გამარტივებით $p^2-6p-72=(p-12)(p+6)=0$.<br><br><strong>პასუხი:</strong> ბ) $12$ ლარი.",
    area: "algebra",
    topics: ["word-problems"],
    grade: 8,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "წრეწირზე მდებარე $B$ წერტილიდან გავლებულია $BC$, $BD$ და $BA$ ქორდები. ცნობილია, რომ $BC=2$, $BD=6$, $BA=1$ და $\\angle ABD=\\angle DBC$. იპოვეთ $ABCD$ ოთხკუთხედის პერიმეტრი.",
    options: ["$3+2\\sqrt{21}$", "$3+2\\sqrt{26}$", "$3+2\\sqrt{34}$", "$3+2\\sqrt{37}$", "$3+2\\sqrt{39}$", "$3+2\\sqrt{41}$"],
    correct: 2,
    solution: "ტოლი ჩახაზული კუთხეებიდან $AD=CD=d$. კოსინუსების თეორემით $d^2=37-12\\cos\\angle ABD=40-24\\cos\\angle ABD$. აქედან კოსინუსია $1/4$ და $d^2=34$.<br><br><strong>პასუხი:</strong> გ) $3+2\\sqrt{34}$.",
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
