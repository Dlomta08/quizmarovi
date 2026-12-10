quizData = [

  //1
  {
    question: "იპოვეთ უსჯ$(18;15)$ + უსგ$(48;45)$.",
    options: ["$56$", "$89$", "$93$", "$17$", "$37$", "$258$"],
    correct: 2,
    solution: "$18=2\\cdot3^2$, $15=3\\cdot5$, ამიტომ უსჯ$(18;15)=2\\cdot3^2\\cdot5=90$.<br><br>$48=2^4\\cdot3$, $45=3^2\\cdot5$, ამიტომ უსგ$(48;45)=3$.<br><br>ჯამი: $90+3=93$.<br><br><strong>პასუხი:</strong> გ) $93$.",
    tags: [],
    area: "algebra",
    topics: ["gcd-lcm"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "რა ნაშთი მიიღება $11 \\cdot 13 \\cdot 15 \\cdot 17 \\cdot 19 - 12 \\cdot 14 \\cdot 16$ გამოსახულების მნიშვნელობის $13$-ზე გაყოფისას?",
    options: ["$3$", "$6$", "$7$", "$8$", "$9$", "$10$"],
    correct: 0,
    solution: "პირველი ნამრავლი შეიცავს $13$-ს, ამიტომ $13$-ზე იყოფა.<br><br>მეორე ნამრავლში $12\\equiv-1$, $14\\equiv1$, $16\\equiv3 \\pmod{13}$, ამიტომ $12\\cdot14\\cdot16\\equiv-3 \\pmod{13}$.<br><br>სხვაობა: $0-(-3)=3 \\pmod{13}$, ნაშთია $3$.<br><br><strong>პასუხი:</strong> ა) $3$.",
    tags: [],
    area: "algebra",
    topics: ["poly-division"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "სიბრტყეზე გავლებულია საერთო სათავის მქონე $𝑎, 𝑏, 𝑐$ სხივები ისე, რომ ∠($𝑎𝑏$)=$40^\\circ$, ∠($𝑐𝑏$) $24^\\circ$-ით ნაკლებია ∠($𝑎𝑐$)-ზე. იპოვეთ ∠($𝑎𝑐$).",
    options: ["$22^\\circ$", "$28^\\circ$", "$36^\\circ$", "$14^\\circ$", "$32^\\circ$", "$18^\\circ$"],
    correct: 4,
    solution: "თუ $b$ სხივი $a$-სა და $c$-ს შორისაა, მაშინ $\\angle(ac)=40^\\circ+\\angle(cb)$, ანუ სხვაობა $40^\\circ$ იქნებოდა და არა $24^\\circ$. ამიტომ $c$ სხივი $a$-სა და $b$-ს შორისაა: $\\angle(ac)+\\angle(cb)=40^\\circ$.<br><br>$\\angle(ac)-\\angle(cb)=24^\\circ$, აქედან $2\\angle(ac)=64^\\circ$, $\\angle(ac)=32^\\circ$.<br><br><strong>პასუხი:</strong> ე) $32^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    image: "quizzes/class-7/images/image11.webp",
    question: "$𝐴𝐵$ წრფეზე მდებარე $𝑂$ წერტილიდან გავლებულ $𝑂𝐶$ და $𝑂𝐷$ სხივებს შორის კუთხე $90^\\circ$-ის ტოლია. იპოვეთ  კუთხე $𝐴𝑂𝐶$ და $𝐵𝑂𝐷$ კუთხის ბისექტრისებს შორის.",
    options: ["$110^\\circ$", "$115^\\circ$", "$120^\\circ$", "$125^\\circ$", "$130^\\circ$", "$135^\\circ$"],
    correct: 5,
    solution: "რადგან $AB$ წრფეა, $\\angle AOC+\\angle COD+\\angle DOB=180^\\circ$, ანუ $\\angle AOC+\\angle BOD=180^\\circ-90^\\circ=90^\\circ$.<br><br>ბისექტრისებს შორის კუთხე შედგება $\\angle COD$-ისა და ორივე კუთხის ნახევრისგან: $90^\\circ+\\dfrac{\\angle AOC+\\angle BOD}{2}=90^\\circ+45^\\circ=135^\\circ$.<br><br><strong>პასუხი:</strong> ვ) $135^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "რამდენი ნატურალური გამყოფი აქვს $A$ რიცხვს, სადაც $A$ = უ.ს.ჯ $(90;144)$.",
    options: ["$25$", "$24$", "$15$", "$18$", "$30$", "$32$"],
    correct: 4,
    solution: "$90=2\\cdot3^2\\cdot5$, $144=2^4\\cdot3^2$, ამიტომ $A=2^4\\cdot3^2\\cdot5=720$.<br><br>გამყოფების რაოდენობა: $(4+1)(2+1)(1+1)=30$.<br><br><strong>პასუხი:</strong> ე) $30$.",
    tags: [],
    area: "algebra",
    topics: ["gcd-lcm","prime-factor"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //6
  {
    question: "გამოთვალეთ: $(4 − 3{,}5(2\\dfrac{1}{7} − 1\\dfrac{1}{5})) : 0{,}14$.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 4,
    solution: "$2\\dfrac{1}{7}-1\\dfrac{1}{5}=\\dfrac{15}{7}-\\dfrac{6}{5}=\\dfrac{75-42}{35}=\\dfrac{33}{35}$.<br><br>$3{,}5\\cdot\\dfrac{33}{35}=\\dfrac{7}{2}\\cdot\\dfrac{33}{35}=\\dfrac{33}{10}=3{,}3$.<br><br>$(4-3{,}3):0{,}14=0{,}7:0{,}14=5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
    tags: [],
    area: "algebra",
    topics: ["fractions"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "თუ $a ∇ b = \\left( \\dfrac{a}{b} − \\dfrac{b}{a} \\right) \\cdot a^{2}b^{2}$, მაშინ $2{,}5 ∇ 1{,}5=$.",
    options: ["$25$", "$24$", "$15$", "$18$", "$30$", "$32$"],
    correct: 2,
    solution: "გავამარტივოთ: $\\left(\\dfrac{a}{b}-\\dfrac{b}{a}\\right)a^2b^2=\\dfrac{a^2-b^2}{ab}\\cdot a^2b^2=(a^2-b^2)ab$.<br><br>$a=2{,}5$, $b=1{,}5$: $(6{,}25-2{,}25)\\cdot2{,}5\\cdot1{,}5=4\\cdot3{,}75=15$.<br><br><strong>პასუხი:</strong> გ) $15$.",
    tags: [],
    area: "algebra",
    topics: ["new-operations"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "მოსაზღვრე კუთხეებიდან ერთი მათგანის გაოთხკეცებული ნამრავლი $40^\\circ$-ით მეტია მეორეზე. იპოვეთ ამ კუთხეებიდან უდიდესი.",
    options: ["$122^\\circ$", "$128^\\circ$", "$136^\\circ$", "$154^\\circ$", "$166^\\circ$", "$172^\\circ$"],
    correct: 2,
    solution: "მოსაზღვრე კუთხეების ჯამი $180^\\circ$-ია: $x+y=180^\\circ$, $4x=y+40^\\circ$.<br><br>შევკრიბოთ: $5x=220^\\circ$, $x=44^\\circ$, $y=136^\\circ$.<br><br><strong>პასუხი:</strong> გ) $136^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["angle-pairs"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    image: "quizzes/class-7/images/image12.webp",
    question: "ცნობილია, რომ $𝐵𝐸$ წრფე $𝐴𝐷$ წრფის პარალელურია. $BAD$ კუთხის ბისექტრისა $BE$ წრფეს კვეთს $C$ წერტილში, ხოლო $ACE$ კუთხის ბისექტრისა $AD$ წრფეს კვეთს $D$ წერტილში. იპოვეთ ∠$𝐴𝐵𝐶$ თუ ∠$𝐴𝐷𝐶$ = $74^\\circ$.",
    options: ["$104^\\circ$", "$112^\\circ$", "$108^\\circ$", "$116^\\circ$", "$102^\\circ$", "$124^\\circ$"],
    correct: 3,
    solution: "აღვნიშნოთ $\\angle BAC=\\angle CAD=\\alpha$. $BE\\parallel AD$, ამიტომ $\\angle BCA=\\angle CAD=\\alpha$ (შიგა ჯვარედინა კუთხეები), და $\\angle ACE=180^\\circ-\\alpha$.<br><br>$CD$ ბისექტრისაა: $\\angle DCE=\\dfrac{180^\\circ-\\alpha}{2}$. შიგა ჯვარედინა კუთხეებია $\\angle ADC=\\angle DCE$, ამიტომ $\\dfrac{180^\\circ-\\alpha}{2}=74^\\circ$, $\\alpha=32^\\circ$.<br><br>$\\angle BAD=64^\\circ$, ხოლო $\\angle ABC$ და $\\angle BAD$ შიგა ცალმხრივი კუთხეებია: $\\angle ABC=180^\\circ-64^\\circ=116^\\circ$.<br><br><strong>პასუხი:</strong> დ) $116^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "ორი პარალელური წრფიდან ერთზე აღებულია $4$, მეორეზე კი $3$ წერტილი. რამდენი სამკუთხედი მიიღება, რომელთა წვეროები მოცემულ წერტილებშია?",
    options: ["$30$", "$16$", "$24$", "$18$", "$20$", "$12$"],
    correct: 0,
    solution: "სამკუთხედის სამი წვერო ერთ წრფეზე არ შეიძლება იყოს, ამიტომ ორი წვერო ერთ წრფეზეა და ერთი — მეორეზე.<br><br>ორი წვერო პირველ წრფეზე: $\\dfrac{4\\cdot3}{2}\\cdot3=18$; ორი წვერო მეორე წრფეზე: $\\dfrac{3\\cdot2}{2}\\cdot4=12$.<br><br>სულ $18+12=30$.<br><br><strong>პასუხი:</strong> ა) $30$.",
    tags: [],
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Continue adding to the same quizData array

  //11
  {
    question: "რიცხვი $0{,}6$ დაყოფილია  $\\dfrac{5}{2}$-ის, $\\dfrac{5}{3}$-ის და $\\dfrac{5}{7}$-ის უკუპროპორციულ ნაწილებად. იპოვეთ მათ შორის უდიდესი.",
    options: ["$\\dfrac{7}{20}$", "$\\dfrac{4}{9}$", "$\\dfrac{6}{7}$", "$\\dfrac{4}{15}$", "$\\dfrac{7}{8}$", "$\\dfrac{9}{10}$"],
    correct: 0,
    solution: "$\\dfrac{5}{2},\\dfrac{5}{3},\\dfrac{5}{7}$-ის უკუპროპორციული ნაწილები პროპორციულია $\\dfrac{2}{5},\\dfrac{3}{5},\\dfrac{7}{5}$-ის, ანუ $2:3:7$-ის.<br><br>სულ $12$ წილი, უდიდესი ნაწილი: $0{,}6\\cdot\\dfrac{7}{12}=0{,}35=\\dfrac{7}{20}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{7}{20}$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "$40$ ტურისტიდან $65\\%$ საუბრობს გერმანულ ენაზე, $85\\%$ ფრანგულ ენაზე, ხოლო $70\\%$ ინგლისურ ენაზე. რა უმცირესი რაოდენობა საუბრობს სამივე ენაზე?",
    options: ["$20$", "$14$", "$15$", "$8$", "$6$", "$7$"],
    correct: 3,
    solution: "გერმანულზე საუბრობს $26$, ფრანგულზე $34$, ინგლისურზე $28$ ტურისტი. მაშასადამე, გერმანულზე არ საუბრობს $14$, ფრანგულზე $6$, ინგლისურზე $12$.<br><br>ვინც სამივე ენაზე არ საუბრობს, ერთ-ერთი ენა მაინც არ იცის, ასეთები არაუმეტეს $14+6+12=32$-ია. ამიტომ სამივე ენაზე საუბრობს სულ მცირე $40-32=8$.<br><br>$8$ მიიღწევა, როცა ეს სამი ჯგუფი არ იკვეთება.<br><br><strong>პასუხი:</strong> დ) $8$.",
    tags: [],
    area: "algebra",
    topics: ["percent"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    image: "quizzes/class-7/images/image13.webp",
    question: "$𝐴𝑂𝐵$ და $𝐶𝑂𝐷$ კუთხეების ჯამი $110^\\circ$-ის ტოლია. $𝑂𝐸$ სხივი $𝐶𝑂𝐷$ კუთხეს ყოფს ორ ნაწილად ისე, რომ $∠𝐶𝑂𝐸:∠𝐸𝑂𝐷=1:4.$ იპოვეთ $𝐵𝑂𝐸$ კუთხის სიდიდე.",
    options: ["$172^\\circ$", "$169^\\circ$", "$187^\\circ$", "$157^\\circ$", "$188^\\circ$", "$173^\\circ$"],
    correct: 1,
    solution: "$\\angle AOB$ და $\\angle COD$ ვერტიკალური კუთხეებია, ამიტომ თითოეული $55^\\circ$-ია.<br><br>$\\angle COE=\\dfrac{1}{5}\\cdot55^\\circ=11^\\circ$.<br><br>$OB$ და $OC$ ერთი წრფის საპირისპირო სხივებია, ამიტომ $\\angle BOE=180^\\circ-\\angle COE=180^\\circ-11^\\circ=169^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $169^\\circ$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "კედლის რა ნაწილის მოპირკეთებაა შესაძლებელი $3$ საათსა და $20$ წუთში, თუ ამავე კედლის $\\dfrac{2}{5}$ ნაწილის მოსაპირკეთებლად $2$ საათი და $40$ წუთია საჭირო?",
    options: ["$\\dfrac{2}{5}$", "$\\dfrac{5}{9}$", "$\\dfrac{3}{7}$", "$\\dfrac{3}{5}$", "$\\dfrac{1}{2}$", "$\\dfrac{5}{8}$"],
    correct: 4,
    solution: "$2$ სთ $40$ წთ $=160$ წთ კედლის $\\dfrac{2}{5}$-ზე, ამიტომ მთელ კედელზე საჭიროა $160:\\dfrac{2}{5}=400$ წთ.<br><br>$3$ სთ $20$ წთ $=200$ წთ, ეს არის $\\dfrac{200}{400}=\\dfrac{1}{2}$ კედელი.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{1}{2}$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "სულ მცირე რამდენი შესაკრები უნდა ავიღოთ, რომ თითოეული მათგანი არ აღემატებოდეს $7{,}6$-ს და ყველა მათგანის ჯამი იყოს $54{,}16$.",
    options: ["$5$", "$6$", "$7$", "$8$", "$9$", "$10$"],
    correct: 3,
    solution: "$k$ შესაკრების ჯამი არაუმეტეს $7{,}6k$-ია, ამიტომ $7{,}6k\\ge54{,}16$, $k\\ge7{,}12\\ldots$, ანუ $k\\ge8$.<br><br>$8$ შესაკრები საკმარისია: მაგალითად, $7$-ჯერ $7{,}6$ და ერთი $54{,}16-53{,}2=0{,}96$.<br><br><strong>პასუხი:</strong> დ) $8$.",
    tags: [],
    area: "algebra",
    topics: ["fractions"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: ["estimation"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "წრფეზე აღებულია ოთხი წერტილი შემდეგი მიმდევრობით: $𝐴, 𝐵, 𝐶$ და $𝐷$. ცნობილია, რომ $𝐴𝐵:𝐵𝐶=1:2$, $𝐵𝐶:𝐶𝐷=3:4$. იპოვეთ $𝐴𝐷$ და $𝐵𝐶$ მონაკვეთების სიგრძეთა შეფარდება.",
    options: ["$\\dfrac{17}{6}$", "$\\dfrac{15}{8}$", "$\\dfrac{16}{7}$", "$\\dfrac{14}{5}$", "$\\dfrac{13}{3}$", "$\\dfrac{11}{2}$"],
    correct: 0,
    solution: "$AB:BC=1:2=3:6$, $BC:CD=3:4=6:8$. ავიღოთ $AB=3$, $BC=6$, $CD=8$.<br><br>$AD=3+6+8=17$, ამიტომ $AD:BC=\\dfrac{17}{6}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{17}{6}$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    image: "quizzes/class-7/images/image14.webp",
    question: "ნახაზის მიხედვით იპოვეთ უცნობი კუთხე, თუ წრფეები პარალელურია, ხოლო ოთხკუთხედი კვადრატია.",
    options: ["$102^\\circ$", "$106^\\circ$", "$112^\\circ$", "$122^\\circ$", "$130^\\circ$", "$132^\\circ$"],
    correct: 0,
    solution: "ზედა მონაკვეთი ზედა წრფესთან ადგენს $16^\\circ$-ს, ხოლო კვადრატის გვერდთან $42^\\circ$-ს, ამიტომ კვადრატის ზედა გვერდი ჰორიზონტალთან ადგენს $42^\\circ-16^\\circ=26^\\circ$-ს (დახრილია ქვემოთ).<br><br>კვადრატის მეზობელი გვერდი მასზე მართობულია, ამიტომ ქვედა წვეროდან ზემოთ მიმავალი გვერდი ჰორიზონტალთან ადგენს $90^\\circ-26^\\circ=64^\\circ$-ს.<br><br>ქვედა მონაკვეთი ქვედა წრფესთან ადგენს $38^\\circ$-ს, ანუ ჰორიზონტალიდან $38^\\circ$-ით ქვემოთაა მიმართული.<br><br>$x=64^\\circ+38^\\circ=102^\\circ$.<br><br><strong>პასუხი:</strong> ა) $102^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["parallel-lines","rhombus-rect-sq"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "ორი ნატურალური რიცხვის ნამრავლი უდრის $8000$. ცნობილია, რომ არცერთი მათგანი $0$-ით არ ბოლოვდება. იპოვეთ ამ რიცხვებია ჯამი.",
    options: ["$156$", "$189$", "$126$", "$283$", "$140$", "$157$"],
    correct: 1,
    solution: "$8000=2^6\\cdot5^3$. თუ რიცხვი $2$-ზეც და $5$-ზეც იყოფა, $0$-ით ბოლოვდება. ამიტომ ერთ რიცხვს ყველა ორიანი ერგება, მეორეს — ყველა ხუთიანი: $64$ და $125$.<br><br>ჯამი: $64+125=189$.<br><br><strong>პასუხი:</strong> ბ) $189$.",
    tags: [],
    area: "algebra",
    topics: ["prime-factor"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "$m$ ნატურალური რიცხგის $5$-ზე გაყოფისას ნაშთში $3$ მიიღება, ხოლო $n$ ნატურალური რიცხვის $3$-ზე გაყოფისას $2$. რა ნაშთი მიიღება $3m+5n$ რიცხვის $15$-ზე გაყოფისას?",
    options: ["$0$", "$6$", "$4$", "$8$", "$3$", "$9$"],
    correct: 2,
    solution: "$m=5a+3$, $n=3b+2$. მაშინ $3m+5n=15a+9+15b+10=15(a+b)+19=15(a+b+1)+4$.<br><br>ნაშთია $4$.<br><br><strong>პასუხი:</strong> გ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["poly-division"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "$𝑀𝑁$ მონაკვეთზე აღებულია $𝐾$ და $𝑃$ წერტილები ისე, რომ $K$ წერტილი მდებარეობს $P$  და $M$ წერტილებს შორის. ცნობილია, რომ $𝑀𝑃:𝑁𝐾=2:3$, ხოლო $𝐾𝑃=𝑃𝑁$. იპოვეთ $𝑀𝐾$ მონაკვეთის სიგრძე, თუ $𝑀𝑁=28$.",
    options: ["$10$", "$6$", "$4$", "$8$", "$3$", "$9$"],
    correct: 2,
    solution: "წერტილების რიგი: $M,K,P,N$. ვთქვათ $KP=PN=t$, მაშინ $NK=2t$ და $MP=\\dfrac{2}{3}\\cdot2t=\\dfrac{4t}{3}$.<br><br>$MN=MP+PN=\\dfrac{4t}{3}+t=\\dfrac{7t}{3}=28$, $t=12$.<br><br>$MK=MP-KP=16-12=4$.<br><br><strong>პასუხი:</strong> გ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Continue adding to the same quizData array

  //21
  {
    question: "მასწავლებელმა პარაგრაფში მყოფი პირველი $50$ ამოცანიდან $6$-ის ჯერადი ნომრები კლასში გაარჩია, დარჩენილი ნომრებიდან $4$-ის ჯერადები დამოუკიდებელ სამუშაოდ მისცა, ხოლო რაც დარჩა საშინაო დავალებად. რამდენი ნომრის შესრულება მოუწევს მოსწავლეს სახლში?",
    options: ["$22$", "$24$", "$26$", "$28$", "$32$", "$34$"],
    correct: 5,
    solution: "$1$-დან $50$-მდე $6$-ის ჯერადია $8$ რიცხვი.<br><br>$4$-ის ჯერადია $12$ რიცხვი, მათგან $12$-ის ჯერადები ($12,24,36,48$) უკვე გარჩეულია, დარჩა $12-4=8$.<br><br>სახლში: $50-8-8=34$.<br><br><strong>პასუხი:</strong> ვ) $34$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","word-problems"],
    grade: 7,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "იპოვეთ კუთხე საათისა და წუთების ისრებს შორის $12$ საათსა და $24$ წუთზე.",
    options: ["$132^\\circ$", "$124^\\circ$", "$140^\\circ$", "$116^\\circ$", "$130^\\circ$", "$128^\\circ$"],
    correct: 0,
    solution: "წუთის ისარი წუთში $6^\\circ$-ს გადის, საათის ისარი — $0{,}5^\\circ$-ს.<br><br>$12{:}24$-ზე წუთის ისარი $12$-დან $24\\cdot6^\\circ=144^\\circ$-ზეა, საათის ისარი — $24\\cdot0{,}5^\\circ=12^\\circ$-ზე.<br><br>კუთხე: $144^\\circ-12^\\circ=132^\\circ$.<br><br><strong>პასუხი:</strong> ა) $132^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "რამდენი ლიტრი წყალი უნდა დაემატოს $15\\%$ შაქრის შემცველ $24$ ლიტრ სიროფს, რომ მივიღოთ $9\\%$ შააქრის შემცველი სიროფი.",
    options: ["$15$", "$20$", "$16$", "$12$", "$6$", "$9$"],
    correct: 2,
    solution: "სიროფში შაქარია $24\\cdot0{,}15=3{,}6$ ლ. წყლის დამატებისას ის არ იცვლება.<br><br>$9\\%$-იან სიროფში ეს $3{,}6$ ლ იქნება, როცა მთელი მოცულობაა $3{,}6:0{,}09=40$ ლ.<br><br>დასამატებელია $40-24=16$ ლ.<br><br><strong>პასუხი:</strong> გ) $16$.",
    tags: [],
    area: "algebra",
    topics: ["percent","word-problems"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "დაფაზე ეწერა $10$ მომდევნო ნატურალური რიცხვი. როცა ერთ-ერთი მათგანი წაშალეს დაფაზე დარჩენილი რიცხვების ჯამი $2021$-ის ტოლი აღმოჩნდა. რა რიცხვი წაუშლიათ?",
    options: ["$222$", "$224$", "$226$", "$228$", "$232$", "$234$"],
    correct: 1,
    solution: "რიცხვები: $n,n+1,\\ldots,n+9$, ჯამი $10n+45$. წაშალეს $n+k$ ($0\\le k\\le9$): $9n+45-k=2021$, ანუ $9n=1976+k$.<br><br>$1976$ $9$-ზე გაყოფისას $5$ ნაშთს იძლევა, ამიტომ $k=4$, $9n=1980$, $n=220$.<br><br>წაშლილი რიცხვია $220+4=224$.<br><br><strong>პასუხი:</strong> ბ) $224$.",
    tags: [],
    area: "algebra",
    topics: ["word-problems"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    question: "გამოიანგარიშეთ: $\\dfrac{1}{2}+\\dfrac{1}{6}+\\dfrac{1}{12}+\\dfrac{1}{20}+\\dfrac{1}{30}+\\dfrac{1}{42}+\\dfrac{1}{56}$.",
    options: ["$\\dfrac{5}{6}$", "$\\dfrac{8}{9}$", "$\\dfrac{6}{7}$", "$\\dfrac{4}{5}$", "$\\dfrac{7}{8}$", "$\\dfrac{9}{10}$"],
    correct: 4,
    solution: "ყოველი შესაკრები არის $\\dfrac{1}{k(k+1)}=\\dfrac{1}{k}-\\dfrac{1}{k+1}$ ($k=1,\\ldots,7$).<br><br>ჯამში შუა წევრები ბათილდება: $1-\\dfrac{1}{8}=\\dfrac{7}{8}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{7}{8}$.",
    tags: [],
    area: "algebra",
    topics: ["fractions"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }

];
