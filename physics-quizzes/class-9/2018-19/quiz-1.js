const quizData = [
  //1
  {
    question: "როდესაც $\\vec v_1$ მდინარის დინების სიჩქარეა, ხოლო $\\vec v_2$ ნავის სიჩქარე წყლის მიმართ, მაშინ ნავის სიჩქარე ნაპირის მიმართ არის",
    options: ["$\\vec v_2$", "$\\vec v_2-\\vec v_1$", "$v_1+v_2$", "$\\vec v_1-\\vec v_2$", "$\\vec v_2+\\vec v_1$"],
    correct: 4,
    solution: "სიჩქარეების შეკრების წესი: ნაპირის მიმართ სიჩქარე = წყლის მიმართ სიჩქარე + წყლის (დინების) სიჩქარე: $\\vec v=\\vec v_2+\\vec v_1$.<br><br><strong>პასუხი:</strong> ე) $\\vec v_2+\\vec v_1$",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","vector-ops"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "$A$ წერტილიდან გამოსულმა ნავმა (სურ. $2$) მდინარე უმცირეს დროში რომ გადალახოს, საჭიროა კურსი აიღოს",
    image: "physics-quizzes/class-9/images/2018-19-q1-1.webp",
    options: ["$D$ წერტილისკენ", "$B$ წერტილისკენ", "$C$ წერტილისკენ", "ან $B$ ან $C$ წერტილისკენ", "ნებისმიერი მიმართულებით"],
    correct: 1,
    solution: "გადაკვეთის დრო დამოკიდებულია მხოლოდ ნაპირის მართობულ სიჩქარეზე: $t=\\frac d{v_{2\\perp}}$; დინება მას არ ცვლის.<br><br>დრო უმცირესია, როცა ნავი წყლის მიმართ ნაპირის მართობულად, $B$-სკენ მიემართება.<br><br><strong>პასუხი:</strong> ბ) $B$ წერტილისკენ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //3
  {
    question: "წრფივად მოძრავი სხეულის სიჩქარის გეგმილის დროზე დამოკიდებულების გრაფიკის (სურ. $3$) მეშვეობით შეიძლება ვთქვათ, რომ სხეულის საშუალო სიჩქარეა",
    image: "physics-quizzes/class-9/images/2018-19-q1-2.webp",
    options: ["$0$", "$3$ მ/წმ", "$\\approx4{,}3$ მ/წმ", "$6$ მ/წმ", "$5$ მ/წმ"],
    correct: 2,
    solution: "გავლილი მანძილი — ტრაპეციის ფართობი: $\\frac{3\\cdot6}2+3\\cdot6+\\frac{1\\cdot6}2=30$ მ.<br><br>$v_{საშ}=\\frac{30}7\\approx4{,}3$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $\\approx4{,}3$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  //4
  {
    question: "მე-$4$ სურათზე გამოსახული გრაფიკით ვადგენთ: სხეულის აჩქარების გეგმილი დროის ($5$ წმ, $9$ წმ) შუალედში არის",
    image: "physics-quizzes/class-9/images/2018-19-q1-3.webp",
    options: ["$-2$ მ/წმ$^2$", "$-\\dfrac{9}{8}$ მ/წმ$^2$", "$-\\dfrac{8}{9}$ მ/წმ$^2$", "$\\dfrac{8}{9}$ მ/წმ$^2$", "$2$ მ/წმ$^2$"],
    correct: 0,
    solution: "$(5;\\,9)$ წმ შუალედში სიჩქარე $8$ მ/წმ-დან $0$-მდე მცირდება: $a_x=\\frac{0-8}{4}=-2$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ა) $-2$ მ/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "მე-$4$ სურათზე გამოსახული გრაფიკით ვადგენთ: პირველ სამ წამში სხეულის გადაადგილების მოდულია",
    image: "physics-quizzes/class-9/images/2018-19-q1-3.webp",
    options: ["$4$ მ", "$6$ მ", "$8$ მ", "$12$ მ", "$16$ მ"],
    correct: 1,
    solution: "$0$–$3$ წმ შუალედში სიჩქარე $-4$-დან $8$ მ/წმ-მდე იზრდება ($a=4$ მ/წმ$^2$) და $t=1$ წმ-ზე ნულია.<br><br>$0$–$1$ წმ: $-\\frac{1\\cdot4}2=-2$ მ; $1$–$3$ წმ: $\\frac{2\\cdot8}2=8$ მ ⇒ $s_x=6$ მ.<br><br><strong>პასუხი:</strong> ბ) $6$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  //6
  {
    question: "მე-$4$ სურათზე გამოსახული გრაფიკით ვადგენთ: სხეულის მიერ დროის ($1$ წმ, $5$ წმ) შუალედში გავლილი მანძილია",
    image: "physics-quizzes/class-9/images/2018-19-q1-3.webp",
    options: ["$12$ მ", "$16$ მ", "$24$ მ", "$30$ მ", "$36$ მ"],
    correct: 2,
    solution: "$1$–$3$ წმ: $8$ მ; $3$–$5$ წმ: $8\\cdot2=16$ მ. სულ $24$ მ.<br><br><strong>პასუხი:</strong> გ) $24$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  //7
  {
    question: "მე-$4$ სურათზე გამოსახული გრაფიკით ვადგენთ: სხეულის გადაადგილების მოდული ნულის ტოლია დროის საწყისი მომენტიდან",
    image: "physics-quizzes/class-9/images/2018-19-q1-3.webp",
    options: ["$1$ წმ-ში", "$2$ წმ-ში", "$3$ წმ-ში", "$8$ წმ-ში", "$9$ წმ-ში"],
    correct: 1,
    solution: "პირველ წამში სხეული უკან $2$ მ-ს გადის. $t=1$ წმ-ის შემდეგ $1$ წმ-ში წინ $\\frac{1\\cdot4}2=2$ მ-ს გადის ⇒ $t=2$ წმ-ზე საწყის წერტილშია.<br><br><strong>პასუხი:</strong> ბ) $2$ წმ-ში",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  //8
  {
    question: "როდესაც სხეული ათვლის სათავის მარჯვნივაა და მოძრაობს მარცხნივ (სურ. $5$), მაშინ აჩქარების გეგმილი მითითებულ ღერძზე",
    image: "physics-quizzes/class-9/images/2018-19-q1-4.webp",
    options: ["დადებითია", "უარყოფითია", "როდესაც სიჩქარის მოდული იზრდება, დადებითია", "როდესაც სიჩქარის მოდული იზრდება, უარყოფითია", "განყენებული რიცხვია"],
    correct: 3,
    solution: "მარცხნივ მოძრაობისას $v_x<0$. სიჩქარის მოდული რომ იზრდებოდეს, აჩქარება სიჩქარის თანამიმართული უნდა იყოს ⇒ $a_x<0$.<br><br><strong>პასუხი:</strong> დ) როდესაც სიჩქარის მოდული იზრდება, უარყოფითია",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //9
  {
    question: "როდესაც $1{,}5$ მ სიგანისა და $0{,}6$ მ სიღრმის არხი ყოველ წამში ატარებს $0{,}27$ მ$^3$ წყალს, მაშინ წყლის სიჩქარე არხში არის",
    options: ["$0{,}1$ მ/წმ", "$0{,}2$ მ/წმ", "$0{,}3$ მ/წმ", "$0{,}4$ მ/წმ", "$0{,}03$ მ/წმ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $b=1{,}5$ მ, $h=0{,}6$ მ, $Q=0{,}27$ მ$^3$/წმ<br><strong>საძიებელია:</strong> $v$<br><br>$Q=Sv=bhv$ ⇒ $v=\\frac{0{,}27}{1{,}5\\cdot0{,}6}=0{,}3$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $0{,}3$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "როდესაც ყმაწვილი ადის მოძრავ ესკალატორზე ესკალატორის მოძრაობის საპირისპიროდ, მაშინ ის ესკალატორის მიმართ",
    options: ["გადის ესკალატორის სიგრძეზე მეტ მანძილს", "გადის ესკალატორის სიგრძეზე ნაკლებ მანძილს", "ჩქარა ასვლისას გადის ესკალატორის სიგრძეზე ნაკლებ მანძილს, ნელი ასვლისას მეტს", "გადის ესკალატორის სიგრძის ტოლ მანძილს", "გადის ესკალატორის სიგრძეზე $1{,}5$-ჯერ მეტ მანძილს"],
    correct: 3,
    solution: "ესკალატორის მიმართ ყმაწვილი მისი ქვედა ბოლოდან ზედამდე გადის — ესკალატორის სიგრძეს, სიჩქარის მიუხედავად (დედამიწის მიმართ კი მეტს გადის).<br><br><strong>პასუხი:</strong> დ) გადის ესკალატორის სიგრძის ტოლ მანძილს",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //11
  {
    question: "როდესაც ველოსიპედის სიჩქარის მოდული $4$ მ/წმ-ია, მაშინ ველოსიპედის ბორბლის $D$ წერტილის (სურ. $6$) სიჩქარის მოდულია (ბორბალი არ სრიალებს გზაზე)",
    image: "physics-quizzes/class-9/images/2018-19-q1-5.webp",
    options: ["$8$ მ/წმ", "$4$ მ/წმ", "$4\\sqrt{2}$ მ/წმ", "$0$", "$4\\sqrt{3}$ მ/წმ"],
    correct: 2,
    solution: "წერტილის სიჩქარე = ცენტრის სიჩქარე ($4$ მ/წმ, მარჯვნივ) + ბრუნვის სიჩქარე ($4$ მ/წმ, რადგან ქვედა წერტილი უძრავია).<br><br>$D$ (მარცხენა) წერტილში ბრუნვის სიჩქარე ვერტიკალურია ⇒ $v=\\sqrt{4^2+4^2}=4\\sqrt2$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $4\\sqrt{2}$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //12
  {
    question: "როდესაც არათანაბარი მოძრაობისას ავტომობილმა $180$ კმ $2$ სთ-ში დაფარა, მაშინ არასწორია გამონათქვამი",
    options: ["ავტომობილის საშუალო სიჩქარეა $90$ კმ/სთ", "$0{,}5$ სთ-ში ავტომობილმა გაირა $45$ კმ", "ამოცანის პირობის მიხედვით, შეუძლებელია $0{,}5$ სთ-ში ავტომობილის მიერ გავლილი მანძილის განსაზღვრა", "ამოცანის პირობის მიხედვით, შეუძლებელია ავტომობილის მეყსეული სიჩქარის განსაზღვრა", "ამოცანის პირობის მიხედვით შეუძლებელია $1{,}5$ სთ-ში ავტომობილის გადაადგილების განსაზღვრა"],
    correct: 1,
    solution: "საშუალო სიჩქარე $\\frac{180}2=90$ კმ/სთ, მაგრამ მოძრაობა არათანაბარია — $0{,}5$ სთ-ში გავლილი მანძილი შეიძლება $45$ კმ-ს არ უდრიდეს. არასწორია ბ.<br><br><strong>პასუხი:</strong> ბ) $0{,}5$ სთ-ში ავტომობილმა გაირა $45$ კმ",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //13
  {
    question: "$X$ ღერძზე მოძრავი ორი სხეულის კოორდინატის დროზე დამოკიდებულების $x_1=-5+2t$, $x_2=6-3t$ ფორმულებიდან (SI-ში) ვადგენთ: მეორე სხეულის სიჩქარის გეგმილი $X$ ღერძზე პირველ სხეულთან დაკავშირებულ ათვლის სისტემაში არის",
    options: ["$5$ მ/წმ", "$\\sqrt{13}$ მ/წმ", "$-3$ მ/წმ", "$2$ მ/წმ", "$-5$ მ/წმ"],
    correct: 4,
    solution: "$v_{1x}=2$ მ/წმ, $v_{2x}=-3$ მ/წმ.<br><br>$v_{21x}=v_{2x}-v_{1x}=-3-2=-5$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $-5$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","uniform-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //14
  {
    question: "როდესაც ტვირთს მაღლა სწევენ ორი უძრავი ჭოჭონაქის მეშვეობით ისე, რომ თოკის ბოლოებს აქვთ მუდმივი $v$ სიჩქარე (სურ. $7$), მაშინ ტვირთი მოძრაობს სიჩქარით, რომლის მოდული არის",
    image: "physics-quizzes/class-9/images/2018-19-q1-6.webp",
    options: ["$v$", "$2v$", "$2v\\cos \\alpha$", "$\\dfrac{v}{\\cos\\alpha}$", "$0{,}5v$"],
    correct: 3,
    solution: "ტვირთი ვერტიკალურად $u$ სიჩქარით ადის; თოკის თითოეული დახრილი ნაწილი ვერტიკალთან $\\alpha$ კუთხეს ადგენს.<br><br>უჭიმვადი თოკის გამო ტვირთის სიჩქარის გეგმილი თოკზე თოკის ბოლოს სიჩქარის ტოლია: $u\\cos\\alpha=v$ ⇒ $u=\\frac v{\\cos\\alpha}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{v}{\\cos\\alpha}$",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops","pulley"],
    grade: 9,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //15
  {
    question: "ნივთიერი წერტილი სიბრტყეზე მოძრაობს $x=4-3t+t^2$, $y=1+4t$ კანონით (SI-ში). ამ დამოკიდებულებებიდან ვადგენთ: ნივთიერი წერტილის სიჩქარის გეგმილები $X$ და $Y$ ღერძებზე, შესაბამისად, არის",
    options: ["$v_x=-3$ მ/წმ, $v_y=4$ მ/წმ", "$v_x=-3+2t$ (მ/წმ), $v_y=4$ მ/წმ", "$v_x=-3+2t$ (მ/წმ), $v_y=4t$ (მ/წმ)", "$v_x=2t$ მ/წმ, $v_y=4$ მ/წმ", "$v_x=4$ (მ/წმ), $v_y=-3+2t$ (მ/წმ)"],
    correct: 1,
    solution: "$x=4-3t+t^2$ ⇒ $v_{0x}=-3$, $a_x=2$ ⇒ $v_x=-3+2t$.<br><br>$y=1+4t$ — თანაბარი მოძრაობა: $v_y=4$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $v_x=-3+2t$ (მ/წმ), $v_y=4$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //16
  {
    question: "გიორგიმ ჰორიზონტალურ ზედაპირზე ჯერ გაიარა სამხრეთით $2$ კმ, შემდეგ ჩრდილო-აღმოსავლეთით $1$ კმ და ბოლოს აღმოსავლეთით $2$ კმ. გიორგის გადაადგილების მოდულია",
    options: ["$5$ კმ", "$(1+2\\sqrt2)$ კმ", "$3\\sqrt2$ კმ", "$(2+\\sqrt2)$ კმ", "$3$ კმ"],
    correct: 4,
    solution: "აღმოსავლეთი — $x$, ჩრდილოეთი — $y$.<br><br>$x=\\frac{1}{\\sqrt2}+2$, $y=-2+\\frac1{\\sqrt2}$ კმ.<br><br>$s^2=x^2+y^2=4+\\frac{4}{\\sqrt2}+\\frac12+4-\\frac4{\\sqrt2}+\\frac12=9$ ⇒ $s=3$ კმ.<br><br><strong>პასუხი:</strong> ე) $3$ კმ",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //17
  {
    question: "ავტომობილის მოძრაობისას მისი ბორბლის $B$ წერტილის (სურ. $8$) ტრაექტორია გზატკეცილის მიმართ არის (ბორბლების გასრიალება არ ხდება; შესაძლო წირები ნაჩვენებია სურათზე, ბორბლის ქვემოთ)",
    image: "physics-quizzes/class-9/images/2018-19-q1-7.webp",
    options: ["წერტილი", "წრფე", "წრეწირი", "მარცხენა წირი", "მარჯვენა წირი"],
    correct: 3,
    solution: "$B$ ბორბლის რკალზეა. ის ყოველ ბრუნზე ერთხელ ეხება გზას (სიჩქარე ნულია, წვეტი), შემდეგ $2R$ სიმაღლემდე ადის; ერთ ბრუნში ბორბალი $2\\pi R$-ს გადის.<br><br>ეს ციკლოიდაა — მარცხენა წირი (მარჯვენა მარყუჟებიანი წირი რკალის გარეთა წერტილისაა).<br><br><strong>პასუხი:</strong> დ) მარცხენა წირი",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform","relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //18
  {
    question: "ვექტორის გეგმილი ღერძზე უარყოფითია, როდესაც ის ღერძის დადებით მიმართულებასთან ქმნის $\\alpha$ კუთხეს, რომელიც აკმაყოფილებს პირობას",
    options: ["$0^\\circ\\le\\alpha<90^\\circ$ ან $270^\\circ<\\alpha\\le360^\\circ$", "$90^\\circ<\\alpha<270^\\circ$", "$270^\\circ<\\alpha<360^\\circ$", "$\\alpha=90^\\circ$ ან $\\alpha=270^\\circ$", "$\\alpha<180^\\circ$"],
    correct: 1,
    solution: "გეგმილი $S\\cos\\alpha$ უარყოფითია, როცა $\\cos\\alpha<0$, ე.ი. $90^\\circ<\\alpha<270^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $90^\\circ<\\alpha<270^\\circ$",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "$4\\vec S_1$ და $-3\\vec S_1$ ვექტორების ჯამი და სხვაობა, შესაბამისად, არის",
    options: ["$\\vec S_1$ და $7\\vec S_1$", "$7\\vec S_1$ და $\\vec S_1$", "$7\\vec S_1$ და $-\\vec S_1$", "$-\\vec S_1$ და $-7\\vec S_1$", "$\\vec S_1$ და $-7\\vec S_1$"],
    correct: 0,
    solution: "ჯამი: $4\\vec S_1+(-3\\vec S_1)=\\vec S_1$.<br><br>სხვაობა: $4\\vec S_1-(-3\\vec S_1)=7\\vec S_1$.<br><br><strong>პასუხი:</strong> ა) $\\vec S_1$ და $7\\vec S_1$",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //20
  {
    question: "$9$.1 და $9$.2 სურათებზე გამოსახული $\\vec S_1$ და $\\vec S_2$ ვექტორების სხვაობის მოდულია",
    image: "physics-quizzes/class-9/images/2018-19-q1-8.webp",
    options: ["$0$", "$1$ მ", "$2$ მ", "$12$ მ", "$6$ მ"],
    correct: 4,
    solution: "ნახაზიდან: $\\vec S_1$ — $(2;1)$-დან $(8;4)$-მდე: $(6;\\,3)$; $\\vec S_2$ — $(2;4)$-დან $(8;1)$-მდე: $(6;\\,-3)$.<br><br>$\\vec S_1-\\vec S_2=(0;\\,6)$ ⇒ მოდული $6$ მ.<br><br><strong>პასუხი:</strong> ე) $6$ მ",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //21
  {
    question: "როდესაც მატარებლები მოძრაობენ პარალელურ რელსებზე და პირველ მატარებელში მჯდომ მგზავრს მეორე მატარებელმა $t_1$ დროში ჩაუარა, ხოლო მეორე მატარებელში მჯდომ მგზავრს პირველმა მატარებელმა - $t_2$ დროში, მაშინ დროის შუალედი რომელშიც მატარებლები ერთმანეთს ჩაუვლიან ტოლია",
    options: ["$t_1+t_2$", "$\\dfrac{t_1t_2}{t_1+t_2}$", "$\\dfrac{2t_1t_2}{t_1+t_2}$", "$\\sqrt{t_1^2+t_2^2}$", "პასუხი დამოკიდებულია იმაზე, მატარებლები შემხვედრია, თუ ერთი მიმართულებით მოძრაობენ"],
    correct: 0,
    solution: "ფარდობითი სიჩქარე $u$, სიგრძეები $l_1$, $l_2$: $t_1=\\frac{l_2}u$, $t_2=\\frac{l_1}u$.<br><br>სრული ჩავლა: $\\frac{l_1+l_2}u=t_1+t_2$ — მოძრაობის მიმართულებების მიუხედავად.<br><br><strong>პასუხი:</strong> ა) $t_1+t_2$",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //22
  {
    intro: "ამოცანებში $22$–$25$ ჰაერის წინააღმდეგობას ნუ გაითვალისწინებთ.",
    question: "როდესაც კოორდინატთა ღერძი შვეულად ზევითაა მიმართული, მაშინ მე-$10$ სურათზე გამოსახული გრაფიკებიდან ასროლილი და უკან დაბრუნებული სხეულის სიჩქარის გეგმილის დროზე დამოკიდებულებას შეესაბამება",
    image: "physics-quizzes/class-9/images/2018-19-q1-9.webp",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "არც ერთი პასუხი სწორი არ არის"],
    correct: 1,
    solution: "ღერძი ზევითაა: $v_y=v_0-gt$ — წრფივად მცირდება, ნულს გადაკვეთს და უარყოფითი ხდება (სურათი ბ).<br><br><strong>პასუხი:</strong> ბ) სურათი ბ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //23
  {
    question: "როდესაც კოორდინატთა ღერძი შვეულად ზევითაა მიმართული, მაშინ მე-$10$ სურათზე გამოსახული გრაფიკებიდან ასროლილი და უკან დაბრუნებული სხეულის აჩქარების გეგმილის დროზე დამოკიდებულებას შეესაბამება",
    image: "physics-quizzes/class-9/images/2018-19-q1-9.webp",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "არც ერთი პასუხი სწორი არ არის"],
    correct: 3,
    solution: "აჩქარება მთელი მოძრაობისას მუდმივია და ქვევითაა: $a_y=-g$ — ჰორიზონტალური წრფე ღერძის ქვემოთ (სურათი დ).<br><br><strong>პასუხი:</strong> დ) სურათი დ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //24
  {
    question: "როდესაც კოორდინატის ათვლის სათავე სხეულის ასროლის წერტილშია და ღერძი მიმართულია შვეულად ქვევით, მაშინ მე-$11$ სურათზე გამოსახული გრაფიკებიდან ასროლილი და უკან დაბრუნებული სხეულის გავლილი მანძილის დროზე დამოკიდებულებას შეესაბამება",
    image: "physics-quizzes/class-9/images/2018-19-q1-10.webp",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "არც ერთი პასუხი სწორი არ არის"],
    correct: 3,
    solution: "გავლილი მანძილი არასოდეს მცირდება. ასვლისას ზრდა ნელდება, ზედა წერტილში სიჩქარე ნულია (გრაფიკი ჰორიზონტალურია), შემდეგ ზრდა ისევ ჩქარდება (სურათი დ).<br><br><strong>პასუხი:</strong> დ) სურათი დ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //25
  {
    question: "როდესაც კოორდინატის ათვლის სათავე სხეულის ასროლის წერტილშია და ღერძი მიმართულია შვეულად ქვევით, მაშინ მე-$11$ სურათზე გამოსახული გრაფიკებიდან ასროლილი და უკან დაბრუნებული სხეულის კოორდინატის დროზე დამოკიდებულებას შეესაბამება",
    image: "physics-quizzes/class-9/images/2018-19-q1-10.webp",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "არც ერთი პასუხი სწორი არ არის"],
    correct: 1,
    solution: "ღერძი ქვევითაა, ასროლის წერტილი სათავეა: ასვლისას კოორდინატი უარყოფითი ხდება, ზედა წერტილში მინიმუმს აღწევს და ნულს უბრუნდება — პარაბოლა ღერძის ქვემოთ (სურათი ბ).<br><br><strong>პასუხი:</strong> ბ) სურათი ბ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  }
];
