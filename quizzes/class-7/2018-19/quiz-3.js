quizData = [
  //1
  {
    question: "რა ხარისხისაა ერთწევრი $(-199p^6t^3)^5(99pq^4)^3$?",
    options: ["$60$", "$36$", "$47$", "$79$", "$81$", "$55$"],
    correct: 0,
    solution: "ხარისხში აყვანით ცვლადების ნაწილი ხდება $p^{30}t^{15}p^3q^{12}=p^{33}t^{15}q^{12}$. ერთწევრის ხარისხია მაჩვენებლების ჯამი $33+15+12$.<br><br><strong>პასუხი:</strong> ა) $60$.",
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "გაამარტივეთ $(x-1)(1+x+x^2+x^3+\\cdots+x^{20})$.",
    options: ["$x^{20}+1$", "$x^{21}+1$", "$x^{21}+x^{11}+1$", "$x^{21}-x^{10}+1$", "$x^{21}+x^{11}$", "$x^{21}-1$"],
    correct: 5,
    solution: "გავამრავლოთ ჯამი ჯერ $x$-ზე და შემდეგ გამოვაკლოთ საწყისი ჯამი. $x$-დან $x^{20}$-მდე ყველა წევრი ქრება და რჩება $x^{21}-1$.<br><br><strong>პასუხი:</strong> ვ) $x^{21}-1$.",
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "ამოხსენით $(x-5)(x+3)-(x-3)^2=6$.",
    options: ["$4{,}5$", "$5{,}5$", "$6{,}5$", "$7{,}5$", "$8{,}5$", "$9{,}5$"],
    correct: 3,
    solution: "ფრჩხილების გახსნით მივიღებთ $x^2-2x-15-(x^2-6x+9)=6$, ანუ $4x-24=6$.<br><br><strong>პასუხი:</strong> დ) $7{,}5$.",
    area: "algebra",
    topics: ["linear-eq","special-products"],
    grade: 7,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "გაამარტივეთ $1\\frac{11}{25}a^7b^2(-\\frac56 a^2b^7)^2$.",
    options: ["$\\frac56a^{14}b^{16}$", "$a^{18}b^{11}$", "$\\frac16a^{12}b^{13}$", "$a^9b^9$", "$a^{11}b^{16}$", "$-a^{16}b^{11}$"],
    correct: 4,
    solution: "შერეული რიცხვია $36/25$. კვადრატში აყვანის შემდეგ გვაქვს $(25/36)a^4b^{14}$. კოეფიციენტები იკვეცება, ხოლო ერთი და იმავე ფუძის მაჩვენებლები იკრიბება.<br><br><strong>პასუხი:</strong> ე) $a^{11}b^{16}$.",
    area: "algebra",
    topics: ["powers","polynomials"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "იპოვეთ $k$, თუ $(a-b)^2=(a+b)^2+kab$ იგივეობაა.",
    options: ["$1$", "$-1$", "$2$", "$-2$", "$4$", "$-4$"],
    correct: 5,
    solution: "ფრჩხილების გახსნით $(a-b)^2-(a+b)^2=-4ab$. ამიტომ $kab=-4ab$ ყველა $a,b$-სთვის.<br><br><strong>პასუხი:</strong> ვ) $-4$.",
    area: "algebra",
    topics: ["identities","special-products"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "რომელ ნატურალურ რიცხვზე იყოფა $2^{16}+2^{15}+2^{14}$?",
    options: ["$24$", "$25$", "$26$", "$27$", "$28$", "$29$"],
    correct: 4,
    solution: "გამოვიტანოთ $2^{14}$. ნამრავლია $2^{14}(4+2+1)=2^{14}\\cdot7$, რომელიც იყოფა $4\\cdot7=28$-ზე. დანარჩენი ვარიანტები შეიცავს $2$-ისა და $7$-ისგან განსხვავებულ მარტივ მამრავლებს.<br><br><strong>პასუხი:</strong> ე) $28$.",
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "$ABC$ სამკუთხედის $A$ წვეროსთან მდებარე გარე კუთხისა და $B$ წვეროსთან მდებარე შიგა კუთხის სხვაობაა $64^\\circ$. იპოვეთ $\\angle ACB$.",
    options: ["$26^\\circ$", "$48^\\circ$", "$52^\\circ$", "$64^\\circ$", "$68^\\circ$", "$72^\\circ$"],
    correct: 3,
    solution: "$A$ წვეროსთან გარე კუთხე უდრის $\\angle B+\\angle C$-ს. თუ ამ ჯამს $\\angle B$ გამოვაკლებთ, დარჩება $\\angle C$.<br><br><strong>პასუხი:</strong> დ) $64^\\circ$.",
    area: "geometry",
    topics: ["angle-sum"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "ცნობილია, რომ $3x^3y=4$ და $x^2z^3=-3$. გამოთვალეთ $-x^9z^9y$.",
    options: ["$-81$", "$27$", "$-28$", "$42$", "$-54$", "$36$"],
    correct: 5,
    solution: "$3x^3y=4$-დან $x^3y=4/3$. მეორე ტოლობის კუბია $x^6z^9=-27$. ამიტომ $-x^9z^9y=-(x^3y)(x^6z^9)=-(4/3)(-27)$.<br><br><strong>პასუხი:</strong> ვ) $36$.",
    area: "algebra",
    topics: ["powers"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "$a,b,c,d$ ოთხი განსხვავებული პარალელური წრფეა. $a$-სა და $b$-ს შორის მანძილია $1$, $b$-სა და $c$-ს შორის $3$, ხოლო $c$-სა და $d$-ს შორის $7$. რა შეიძლება იყოს $a$-სა და $d$-ს შორის მანძილი?",
    options: ["$4$", "$7$", "$10$", "$13$", "$8$", "$9$"],
    correct: 5,
    solution: "წრფეების საერთო მართობზე ავიღოთ მათი კვეთის კოორდინატები. თუ $a$ არის $0$, $b$ არის $1$, $c$ არის $-2$, ხოლო $d$ არის $-9$, მაშინ მიმდევრობითი მანძილებია $1,3,7$. ამ განლაგებაში $a$ და $d$ ერთმანეთისგან $9$-ითაა დაშორებული. ზოგადად $\\lvert\\pm1\\pm3\\pm7\\rvert$ იძლევა მხოლოდ $3,5,9,11$-ს.<br><br><strong>პასუხი:</strong> ვ) $9$.",
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "დაშალეთ მამრავლებად $x^3+3x^2y+3xy^2+2y^3$.",
    options: ["$(x+2y)(x^2+xy+y^2)$", "$(x+2y)(x^2-xy+y^2)$", "$(x-2y)(x^2-xy+y^2)$", "$(x+y)(x^2+xy+2y^2)$", "$(x-y)(x^2-xy+2y^2)$", "$(x-2y)(x^2+xy+y^2)$"],
    correct: 0,
    solution: "გამოსახულება არის $(x+y)^3+y^3$. კუბთა ჯამის ფორმულით ეს უდრის $(x+2y)((x+y)^2-y(x+y)+y^2)$-ს. მეორე მამრავლი მარტივდება $x^2+xy+y^2$-მდე.<br><br><strong>პასუხი:</strong> ა) $(x+2y)(x^2+xy+y^2)$.",
    area: "algebra",
    topics: ["factoring"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "იპოვეთ $2^{n+1}3^{n+2}$ ნამრავლის ბოლო ციფრი, თუ $n$ ნატურალური რიცხვია.",
    options: ["$2$", "$4$", "$6$", "$8$", "$9$", "დადგენა შეუძლებელია"],
    correct: 3,
    solution: "$2^{n+1}3^{n+2}=18\\cdot6^n$. ყოველი დადებითი მთელი $n$-ისთვის $6^n$ მთავრდება $6$-ით. ამიტომ ნამრავლის ბოლო ციფრი იგივეა, რაც $8\\cdot6=48$-ის.<br><br><strong>პასუხი:</strong> დ) $8$.",
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "რომელია $9(x-3)^2-4(x-1)^2=0$ განტოლების ამონახსნი?",
    options: ["$2\\frac37$", "$1\\frac78$", "$2\\frac34$", "$2\\frac59$", "$1\\frac89$", "$2\\frac15$"],
    correct: 5,
    solution: "კვადრატების სხვაობით გვაქვს $[3(x-3)-2(x-1)][3(x-3)+2(x-1)]=(x-7)(5x-11)=0$. ფესვებია $7$ და $11/5$. მათგან მოცემულია მხოლოდ $11/5$.<br><br><strong>პასუხი:</strong> ვ) $2\\dfrac15$.",
    area: "algebra",
    topics: ["linear-eq"],
    grade: 7,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "იპოვეთ $69+8xy+6x-y^2-25x^2$ გამოსახულების უდიდესი მნიშვნელობა.",
    options: ["$42$", "$63$", "$70$", "$76$", "$35$", "$56$"],
    correct: 2,
    solution: "$8xy-y^2-16x^2=-(y-4x)^2$. დარჩენილი $69+6x-9x^2$ არის $70-(3x-1)^2$. ჯამი მაქსიმალურია, როცა ორივე კვადრატი ნულდება, ანუ $x=1/3$, $y=4/3$.<br><br><strong>პასუხი:</strong> გ) $70$.",
    area: "algebra",
    topics: ["special-products"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: ["full-square"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "$ABC$ სამკუთხედის $A$ კუთხისა და $B$ წვეროსთან მდებარე გარე კუთხის ბისექტრისები $D$ წერტილში იკვეთება. იპოვეთ $\\angle C$, თუ $\\angle ADB=38^\\circ$.",
    options: ["$76^\\circ$", "$58^\\circ$", "$46^\\circ$", "$54^\\circ$", "$68^\\circ$", "$86^\\circ$"],
    correct: 0,
    solution: "$ABD$ სამკუთხედში ნახაზის მიხედვით $\\angle BAD=\\angle A/2$, ხოლო $\\angle ABD=180^\\circ-(180^\\circ-\\angle B)/2=90^\\circ+\\angle B/2$. ამიტომ $\\angle ADB=90^\\circ-(\\angle A+\\angle B)/2=\\angle C/2$.<br><br><strong>პასუხი:</strong> ა) $76^\\circ$.",
    image: "quizzes/class-7/images/2018-19-q3-1.webp",
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "კვადრატის ორი წვერო ტოლფერდა მართკუთხა სამკუთხედის ჰიპოტენუზაზეა, ორი კი კათეტებზე, როგორც ნახაზზეა ნაჩვენები. იპოვეთ ჰიპოტენუზის სიგრძე, თუ კვადრატის პერიმეტრია $1\\frac13$.",
    options: ["$0{,}9$", "$0{,}8$", "$1{,}2$", "$1$", "$1{,}1$", "დადგენა შეუძლებელია"],
    correct: 3,
    solution: "კვადრატის გვერდია $(4/3)/4=1/3$. ჰიპოტენუზის ბოლოებთან კვადრატის გარეთ მიღებული სამკუთხედები ტოლფერდა მართკუთხაა. თითოეულში ჰიპოტენუზის გასწვრივ მდებარე კათეტი კვადრატის გვერდის ტოლია. მთლიანი ჰიპოტენუზა კვადრატის გვერდის სამი ტოლი მონაკვეთისგან შედგება.<br><br><strong>პასუხი:</strong> დ) $1$.",
    image: "quizzes/class-7/images/2018-19-q3-2.webp",
    area: "geometry",
    topics: ["isosceles","right-triangle","rhombus-rect-sq"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "მართკუთხა სამკუთხედში მართი კუთხის წვეროდან გავლებული ბისექტრისისა და მედიანის შორის კუთხე $25^\\circ$-ია. იპოვეთ სამკუთხედის უდიდესი მახვილი კუთხე.",
    options: ["$80^\\circ$", "$55^\\circ$", "$65^\\circ$", "$70^\\circ$", "$60^\\circ$", "$75^\\circ$"],
    correct: 3,
    solution: "თუ კათეტების სიგრძეებია $a,b$, მათი გასწვრივ ღერძების არჩევით ჰიპოტენუზის შუაწერტილია $(a/2;b/2)$. მედიანის კუთხის ტანგენსი პირველ კათეტთან არის $b/a$, რაც ერთ-ერთი მახვილი კუთხის ტანგენსსაც უდრის. მართი კუთხის ბისექტრისა პირველ კათეტთან $45^\\circ$-ს ქმნის, ამიტომ მახვილი კუთხეებია $45^\\circ-25^\\circ$ და $45^\\circ+25^\\circ$.<br><br><strong>პასუხი:</strong> დ) $70^\\circ$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "ტოლფერდა სამკუთხედის ფუძე ფერდზე ოთხჯერ ნაკლებია. მედიანა სამკუთხედს ორ სამკუთხედად ყოფს, რომელთა პერიმეტრების სხვაობა $6$ სმ-ია. იპოვეთ ფერდის სიგრძე.",
    options: ["$8$ სმ", "$12$ სმ", "$16$ სმ", "$20$ სმ", "$4$ სმ", "$10$ სმ"],
    correct: 0,
    solution: "ფუძეზე გავლებული მედიანა ტოლ პერიმეტრებს იძლევა, ამიტომ მოცემული მედიანა ფერდს შუაზე ყოფს. ორი პატარა სამკუთხედის პერიმეტრების სხვაობაში მედიანა და ფერდის ორი ტოლი ნახევარი უქმდება. რჩება მეორე ფერდისა და ფუძის სხვაობა. თუ ფერდია $s$, გვაქვს $s-s/4=6$.<br><br><strong>პასუხი:</strong> ა) $8$ სმ.",
    area: "geometry",
    topics: ["isosceles"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "$ABC$ სამკუთხედში $AB=4$, $BC=5$ და $AC=6$. $A$ და $C$ კუთხეების ბისექტრისები $O$ წერტილში იკვეთება. $O$-ზე გავლებული $AC$-ს პარალელური წრფე $AB$-სა და $BC$-ს შესაბამისად $M$ და $K$ წერტილებში კვეთს. იპოვეთ $MBK$ სამკუთხედის პერიმეტრი.",
    options: ["$8$", "$9$", "$10$", "$11$", "$12$", "$6$"],
    correct: 1,
    solution: "$MO\\parallel AC$ და $AO$ ბისექტრისაა, ამიტომ $\\angle MAO=\\angle AOM$ და $AM=MO$. ანალოგიურად $CK=OK$. ამიტომ $MK=AM+CK$, ხოლო $MB+BK+MK=MB+AM+BK+CK=AB+BC$.<br><br><strong>პასუხი:</strong> ბ) $9$.",
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "$ABC$ სამკუთხედში $AB=2$ სმ, $\\angle A=60^\\circ$ და $\\angle B=70^\\circ$. $AC$ გვერდზე აღებულია $D$ ისე, რომ $AD=1$ სმ. იპოვეთ $\\angle DBC$.",
    options: ["$15^\\circ$", "$20^\\circ$", "$30^\\circ$", "$40^\\circ$", "$45^\\circ$", "$60^\\circ$"],
    correct: 3,
    solution: "$D$-დან $AB$-ზე დავუშვათ მართობი $DH$. $AD=1$ და $\\angle DAH=60^\\circ$, ამიტომ $AH=1/2$ და $DH=\\sqrt3/2$. აქედან $BH=3/2$, ამიტომ $\\operatorname{tg}\\angle ABD=(\\sqrt3/2)/(3/2)=1/\\sqrt3$. მივიღებთ $\\angle ABD=30^\\circ$.<br><br><strong>პასუხი:</strong> დ) $70^\\circ-30^\\circ=40^\\circ$.",
    area: "geometry",
    topics: ["right-triangle","angle-sum"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "$MKE$ მართკუთხა სამკუთხედში $\\angle K=90^\\circ$, $\\angle E=30^\\circ$ და $KE=12$. იპოვეთ $M$ კუთხის ბისექტრისის სიგრძე.",
    options: ["$5$", "$6$", "$7$", "$8$", "$9$", "$10$"],
    correct: 3,
    solution: "$\\angle M=60^\\circ$ და $MK=12\\operatorname{tg}30^\\circ=12/\\sqrt3$. თუ $MC$ ბისექტრისაა, $MKC$ მართკუთხა სამკუთხედში $\\angle KMC=30^\\circ$, ამიტომ $MC=MK/\\cos30^\\circ$.<br><br><strong>პასუხი:</strong> დ) $8$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "მიიყვანეთ $(4x^2y^2-x)^3-(8x^3y^3-x)^2$ სტანდარტულ სახემდე და იპოვეთ მიღებული მრავალწევრის ხარისხი.",
    options: ["$6$", "$7$", "$8$", "$9$", "$10$", "$12$"],
    correct: 3,
    solution: "კუბისა და კვადრატის გახსნით ორივე ნაწილში უდიდესი წევრია $64x^6y^6$ და ისინი ქრება. დარჩენილი მრავალწევრია $-48x^5y^4+12x^4y^2-x^3+16x^4y^3-x^2$. უდიდესი ხარისხის წევრია $-48x^5y^4$.<br><br><strong>პასუხი:</strong> დ) $9$.",
    area: "algebra",
    topics: ["polynomials"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "დაშალეთ მამრავლებად $x^2-y^2-4y-4$.",
    options: ["$(x+y-2)(x+y+2)$", "$(x-y+2)(x+y+2)$", "$(x+y-2)^2$", "$(x-y-2)(x-y+2)$", "$(x-y-2)(x+y+2)$", "$(x-y-2)(x+y-2)$"],
    correct: 4,
    solution: "$y^2+4y+4=(y+2)^2$. ამიტომ საწყისი გამოსახულება არის კვადრატების სხვაობა $x^2-(y+2)^2$.<br><br><strong>პასუხი:</strong> ე) $(x-y-2)(x+y+2)$.",
    area: "algebra",
    topics: ["factoring"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "გამოთვალეთ $4(x-3)^2-8(x-3)(x+1)+(2x+2)^2$, თუ $x=199$.",
    options: ["$27$", "$64$", "$81$", "$-24$", "$25$", "$36$"],
    correct: 1,
    solution: "სამივე წევრი ქმნის სრულ კვადრატს $[2(x-3)-2(x+1)]^2$. შიგნით $x$ უქმდება და რჩება $-8$, ამიტომ მნიშვნელობა $x$-ზე დამოკიდებული არ არის.<br><br><strong>პასუხი:</strong> ბ) $64$.",
    area: "algebra",
    topics: ["special-products"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "თუ $x^3-y^2=2$, გამოთვალეთ $x^9-6x^3y^2-y^6$.",
    options: ["$27$", "$-9$", "$8$", "$-24$", "$12$", "$36$"],
    correct: 2,
    solution: "ავიღოთ $u=x^3$ და $v=y^2$, მაშინ $u-v=2$. კუბთა სხვაობით $u^3-v^3=(u-v)^3+3uv(u-v)$. საწყის გამოსახულებაში $6uv$ გამოაკლდება და რჩება $2^3$.<br><br><strong>პასუხი:</strong> გ) $8$.",
    area: "algebra",
    topics: ["special-products"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "რამდენი განსხვავებული სამკუთხედი არსებობს, რომლის გვერდების სიგრძეები ერთმანეთისგან განსხვავებული ნატურალური რიცხვებია და $2$-დან $7$-მდეა, საზღვრების ჩათვლით?",
    options: ["$10$", "$9$", "$12$", "$15$", "$13$", "$14$"],
    correct: 4,
    solution: "თუ უდიდესი გვერდია $c$, საჭიროა ორი დანარჩენი გვერდის ჯამი $c$-ზე დიდი იყოს. $c=4,5,6,7$-ისთვის დასაშვები წყვილების რაოდენობებია შესაბამისად $1,2,4,6$: $c=4$-ზე $(2,3)$, $c=5$-ზე $(2,4),(3,4)$, $c=6$-ზე $(2,5),(3,4),(3,5),(4,5)$, $c=7$-ზე $(2,6),(3,5),(3,6),(4,5),(4,6),(5,6)$.<br><br><strong>პასუხი:</strong> ე) $13$.",
    area: "geometry",
    topics: ["triangle-ineq"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
