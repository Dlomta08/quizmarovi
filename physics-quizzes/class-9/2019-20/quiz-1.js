const quizData = [
  // 1
  {
    question: "წინ წრფივი მოძრაობისას ბორბლის ქვედა წერტილი ველოსიპედის ჩარჩოს მიმართ",
    options: ["მოძრაობს წინ", "უძრავია", "მოძრაობს ქვევით", "მოძრაობს უკან", "მოძრაობს ზევით"],
    correct: 3,
    solution: "ბორბალი უსრიალოდ გორავს: ქვედა წერტილი გზის მიმართ უძრავია.<br><br>ჩარჩო გზის მიმართ წინ მოძრაობს, ამიტომ ჩარჩოს მიმართ ქვედა წერტილი უკან მოძრაობს.<br><br><strong>პასუხი:</strong> დ) მოძრაობს უკან",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 2
  {
    question: "როდესაც ველოსიპედი მოძრაობს მარჯვნივ $4$ მ/წმ სიჩქარით, მაშინ ბორბლის ყველაზე მარჯვენა წერტილის სიჩქარეა",
    options: ["$4\\sqrt{2}$ მ/წმ, მიმართულია მარჯვნივ", "$4$ მ/წმ, მიმართულია ქვევით", "$4\\sqrt{2}$ მ/წმ, მიმართულია მარჯვნივ ჰორიზონტისადმი $45^\\circ$-ით ქვევით", "$4$ მ/წმ, მიმართულია ზევით", "$4\\sqrt{2}$ მ/წმ, მიმართულია მარჯვნივ ჰორიზონტისადმი $45^\\circ$-ით ზევით"],
    correct: 2,
    solution: "ყოველი წერტილის სიჩქარე = ჩარჩოს სიჩქარე ($4$ მ/წმ მარჯვნივ) + ბრუნვის სიჩქარე ჩარჩოს მიმართ ($4$ მ/წმ, რადგან ქვედა წერტილი გზის მიმართ უძრავია).<br><br>მარჯვენა წერტილში ბრუნვის სიჩქარე ვერტიკალურად ქვევითაა (საათის ისრის მიმართულებით ბრუნვა).<br><br>ჯამი: $\\sqrt{4^2+4^2}=4\\sqrt2$ მ/წმ, მარჯვნივ, ჰორიზონტისადმი $45^\\circ$-ით ქვევით.<br><br><strong>პასუხი:</strong> გ) $4\\sqrt{2}$ მ/წმ, მიმართულია მარჯვნივ ჰორიზონტისადმი $45^\\circ$-ით ქვევით",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 3
  {
    question: "$X$ ღერძზე მოძრავი ორი სხეულის კოორდინატების დროზე დამოკიდებულების $x_1 = -5 + 2t$ (მ), $x_2 = 6 - 3t$ (მ) ფორმულებიდან ($t$ იზომება წმ-ით) ვადგენთ: სხეულები ერთმანეთს შეხვდებიან წერტილში, რომლის კოორდინატია",
    options: ["$0{,}6$ მ", "$-0{,}6$ მ", "$11$ მ", "$-11$ მ", "$0$ მ"],
    correct: 1,
    solution: "შეხვედრისას $x_1=x_2$: $-5+2t=6-3t$ ⇒ $t=2{,}2$ წმ.<br><br>$x=-5+2\\cdot2{,}2=-0{,}6$ მ.<br><br><strong>პასუხი:</strong> ბ) $-0{,}6$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "თუ $125$ მ და $150$ მ სიგრძის მატარებლები მოძრაობს ერთმანეთის შესახვედრად $15$ მ/წმ და $36$ კმ/სთ სიჩქარეებით, მაშინ მეორე მატარებელი პირველ მატარებელში მჯდომ მგზავრს ჩაუვლის",
    options: ["$6$ წმ-ში", "$11$ წმ-ში", "$5$ წმ-ში", "$55$ წმ-ში", "$30$ წმ-ში"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $l_2=150$ მ, $v_1=15$ მ/წმ, $v_2=36$ კმ/სთ $=10$ მ/წმ<br><strong>საძიებელია:</strong> $t$<br><br>პირველი მატარებლის მგზავრის მიმართ მეორე მატარებელი $v_1+v_2=25$ მ/წმ სიჩქარით მოძრაობს.<br><br>მგზავრს უნდა ჩაუაროს მეორე მატარებლის მთელმა სიგრძემ: $t=\\frac{150}{25}=6$ წმ.<br><br><strong>პასუხი:</strong> ა) $6$ წმ-ში",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 5
  {
    taskCount: 3,
    task: "სურ. 1-ზე გამოსახული უსაწყისო სიჩქარით თანაბარაჩქარებულად მოძრავი სხეულის გავლილი მანძილის დროზე დამოკიდებულების გრაფიკის მეშვეობით უპასუხეთ $5$–$7$ კითხვებს.",
    image: "physics-quizzes/class-9/images/2019-20-q1-1.webp",
    question: "სხეულის აჩქარებაა:",
    options: ["$4$ მ/წმ$^2$", "$2$ მ/წმ$^2$", "$0{,}5$ მ/წმ$^2$", "$0{,}25$ მ/წმ$^2$", "$1$ მ/წმ$^2$"],
    correct: 4,
    solution: "გრაფიკიდან: $t=2$ წმ-ში $s=2$ მ.<br><br>$s=\\frac{at^2}{2}$ ⇒ $a=\\frac{2s}{t^2}=\\frac{4}{4}=1$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ე) $1$ მ/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-1.webp",
    question: "სხეულის სიჩქარე $t = 2$ წმ მომენტში არის:",
    options: ["$0{,}5$ მ/წმ", "$2$ მ/წმ", "$1$ მ/წმ", "$8$ მ/წმ", "$4$ მ/წმ"],
    correct: 1,
    solution: "$v=at=1\\cdot2=2$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $2$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-1.webp",
    question: "საშუალო სიჩქარე დროის ($0$ წმ, $2$ წმ) შუალედში",
    options: ["$1$ მ/წმ", "$0{,}25$ მ/წმ", "$2$ მ/წმ", "$8$ მ/წმ", "$4$ მ/წმ"],
    correct: 0,
    solution: "$v_{საშ}=\\frac st=\\frac22=1$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $1$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel","average-speed"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    taskCount: 5,
    task: "სურ. 2-ზე გამოსახული $X$ ღერძზე მოძრავი სხეულის სიჩქარის გეგმილის დროზე დამოკიდებულების გრაფიკის მეშვეობით უპასუხეთ $8$–$12$ კითხვებს.",
    image: "physics-quizzes/class-9/images/2019-20-q1-2.webp",
    question: "სხეულის აჩქარების გეგმილი დროის ($6$ წმ, $8$ წმ) შუალედში არის:",
    options: ["$-0{,}5$ მ/წმ$^2$", "$0{,}5$ მ/წმ$^2$", "$-1$ მ/წმ$^2$", "$1$ მ/წმ$^2$", "$2$ მ/წმ$^2$"],
    correct: 3,
    solution: "$(6;\\,8)$ შუალედში სიჩქარე $-2$ მ/წმ-დან $0$-მდე იცვლება: $a_x=\\frac{0-(-2)}{2}=1$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> დ) $1$ მ/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-2.webp",
    question: "პირველ $6$ წმ-ში სხეულის გადაადგილების მოდულია:",
    options: ["$2$ მ", "$4$ მ", "$6$ მ", "$8$ მ", "$10$ მ"],
    correct: 1,
    solution: "გადაადგილება — გრაფიკის ქვეშ ფართობი ნიშნის გათვალისწინებით.<br><br>$0$–$2$ წმ: $+\\frac{2\\cdot2}2=2$ მ; $2$–$4$ წმ: $-2$ მ; $4$–$6$ წმ: $-2\\cdot2=-4$ მ.<br><br>$s_x=2-2-4=-4$ მ ⇒ მოდული $4$ მ.<br><br><strong>პასუხი:</strong> ბ) $4$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-2.webp",
    question: "სხეულის მიერ დროის ($0$ წმ, $8$ წმ) შუალედში გავლილი მანძილია:",
    options: ["$12$ მ", "$6$ მ", "$10$ მ", "$16$ მ", "$14$ მ"],
    correct: 2,
    solution: "მანძილი — ფართობების მოდულების ჯამი: $2+2+4+2=10$ მ (ბოლო $6$–$8$ წმ: $\\frac{2\\cdot2}2=2$ მ).<br><br><strong>პასუხი:</strong> გ) $10$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 11
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-2.webp",
    question: "სხეული დროის ($0$ წმ, $10$ წმ) შუალედში საწყის მდებარეობას მაქსიმალურად დაშორებულია",
    options: ["$2$ წმ მომენტში", "$4$ წმ მომენტში", "$6$ წმ მომენტში", "$8$ წმ მომენტში", "$10$ წმ მომენტში"],
    correct: 3,
    solution: "კოორდინატები: $t=2$ წმ — $+2$ მ, $t=4$ — $0$, $t=6$ — $-4$ მ, $t=8$ — $-6$ მ, $t=10$ — $-6+2=-4$ მ.<br><br>$8$ წმ-მდე სხეული უარყოფითი მიმართულებით მიდის, შემდეგ ბრუნდება — მაქსიმალური დაშორება $8$ წმ-ზეა ($6$ მ).<br><br><strong>პასუხი:</strong> დ) $8$ წმ მომენტში",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-2.webp",
    question: "სხეულის მიერ $X$ ღერძის საპირისპიროდ გავლილი მანძილია",
    options: ["$2$ მ", "$8$ მ", "$10$ მ", "$12$ მ", "$0$"],
    correct: 1,
    solution: "$v_x<0$ შუალედში ($2$–$8$ წმ): $2+4+2=8$ მ.<br><br><strong>პასუხი:</strong> ბ) $8$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 13
  {
    question: "თუ ნავმა ნაპირის მიმართ მდინარის დინების მიმართულებით $40$ წმ-ში $120$ მ გაიარა და ამის შემდეგ საწყის პუნქტში $60$ წმ-ში დაბრუნდა, მაშინ მდინარის სიჩქარეა",
    options: ["$3$ მ/წმ", "$2$ მ/წმ", "$1$ მ/წმ", "$0{,}5$ მ/წმ", "$1{,}5$ მ/წმ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $s=120$ მ, $t_1=40$ წმ, $t_2=60$ წმ<br><strong>საძიებელია:</strong> $u$<br><br>დინების მიმართულებით: $v+u=\\frac{120}{40}=3$ მ/წმ; საწინააღმდეგოდ: $v-u=\\frac{120}{60}=2$ მ/წმ.<br><br>$u=\\frac{3-2}{2}=0{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $0{,}5$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-3.webp",
    question: "როდესაც კოორდინატთა ღერძი შვეულად ზევითაა მიმართული, მაშინ სურ. 3-ზე გამოსახული გრაფიკებიდან ასროლილი და უკან დაბრუნებული სხეულის სიჩქარის მოდულის დროზე დამოკიდებულებას შეესაბამება (ჰაერის წინააღმდეგობას არ ვითვალისწინებთ)",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "არც ერთი პასუხი სწორი არ არის"],
    correct: 0,
    solution: "ასვლისას სიჩქარის მოდული წრფივად მცირდება ნულამდე, დაშვებისას კი წრფივად იზრდება — „V“-ს ფორმის გრაფიკი (სურათი ა).<br><br><strong>პასუხი:</strong> ა) სურათი ა",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "სხეულმა დაიწყო ჰაერში უსაწყისო სიჩქარით ვარდნა. როგორ იცვლება ვარდნილი სხეულის აჩქარების მოდული?",
    options: ["თავდაპირველად იზრდება", "თავდაპირველად მცირდება", "არ იცვლება", "ჯერ იზრდება, შემდეგ მცირდება", "ჯერ იზრდება, შემდეგ არ იცვლება"],
    correct: 1,
    solution: "დასაწყისში სიჩქარე ნულია და აჩქარება $g$-ს ტოლია. სიჩქარის ზრდასთან ერთად ჰაერის წინაღობა იზრდება: $a=g-\\frac{F_{წ}}{m}$ მცირდება.<br><br><strong>პასუხი:</strong> ბ) თავდაპირველად მცირდება",
    tags: [],
    area: "mechanics",
    topics: ["free-fall","newton-2"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "$30$ მ სიმაღლიდან შვეულად ქვევით $5$ მ/წმ სიჩქარით მოძრავი შვეულმფრენიდან ჩამოვარდნილი სხეული დედამიწის ზედაპირზე დაეცა",
    options: ["$1{,}6$ წმ-ში", "$1{,}8$ წმ-ში", "$2$ წმ-ში", "$2{,}2$ წმ-ში", "$3$ წმ-ში"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $h=30$ მ, $v_0=5$ მ/წმ (ქვევით)<br><strong>საძიებელია:</strong> $t$<br><br>$h=v_0t+\\frac{gt^2}2$ ⇒ $30=5t+5t^2$ ⇒ $t^2+t-6=0$ ⇒ $t=2$ წმ.<br><br><strong>პასუხი:</strong> გ) $2$ წმ-ში",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "ციგა $60$ მ სიგრძის ფერდობზე $5$ წმ-ში ჩამოსრიალდა. შემდეგ გაჩერებამდე $0{,}25$ წთ-ში $0{,}04$ კმ გაიარა. განსაზღვრეთ ციგის საშუალო სიჩქარე მთელ გზაზე",
    options: ["$50$ მ/წმ", "$0{,}5$ მ/წმ", "$5$ მ/წმ", "$36$ კმ/სთ", "$0{,}36$ კმ/სთ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $s_1=60$ მ, $t_1=5$ წმ, $t_2=0{,}25$ წთ $=15$ წმ, $s_2=0{,}04$ კმ $=40$ მ<br><strong>საძიებელია:</strong> $v_{საშ}$<br><br>$v_{საშ}=\\frac{s_1+s_2}{t_1+t_2}=\\frac{100}{20}=5$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $5$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "თუ თავისუფლად ვარდნილი სხეული დედამიწის ზედაპირზე დაეცა $10$ მ/წმ სიჩქარით, მაშინ მას ვარდნა დაუწყია",
    options: ["$3$ მ სიმაღლიდან", "$4$ მ სიმაღლიდან", "$5$ მ სიმაღლიდან", "$7$ მ სიმაღლიდან", "$10$ მ სიმაღლიდან"],
    correct: 2,
    solution: "$h=\\frac{v^2}{2g}=\\frac{100}{20}=5$ მ.<br><br><strong>პასუხი:</strong> გ) $5$ მ სიმაღლიდან",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "თუ დედამიწის ზედაპირიდან ასროლილი სხეული ასროლის წერტილში $6$ წმ-ში დაეცა, მაშინ ის ასულა",
    options: ["$180$ მ-ამდე", "$45$ მ-ამდე", "$30$ მ-ამდე", "$25$ მ-ამდე", "$90$ მ-ამდე"],
    correct: 1,
    solution: "ასვლის დრო ნახევარია: $3$ წმ.<br><br>$h=\\frac{gt^2}{2}=\\frac{10\\cdot9}2=45$ მ.<br><br><strong>პასუხი:</strong> ბ) $45$ მ-ამდე",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "$v_0$ საწყისი სიჩქარით წრფივად და თანაბარაჩქარებულად მოძრავი სხეულის სიჩქარე დროის $t$ მომენტში $v$-ს ტოლი გახდა. განსაზღვრეთ სხეულის საშუალო სიჩქარე დროის ბოლო $t/3$-ის განმავლობაში.",
    options: ["$\\dfrac{5v_0 + v}{6}$", "$\\dfrac{3v - v_0}{2}$", "$\\dfrac{v + 4v_0}{5}$", "$\\dfrac{v + 2v_0}{3}$", "$\\dfrac{v_0 + 5v}{6}$"],
    correct: 4,
    solution: "თანაბარაჩქარებულ მოძრაობაში შუალედის საშუალო სიჩქარე მისი შუა მომენტის სიჩქარის ტოლია.<br><br>ბოლო $\\frac t3$-ის შუა მომენტია $\\frac{5t}{6}$: $v_{საშ}=v_0+\\frac{v-v_0}{t}\\cdot\\frac{5t}6=\\frac{v_0+5v}{6}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{v_0 + 5v}{6}$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel","average-speed"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "წერტილი მოძრაობს სიბრტყეზე შემდეგი კანონის მიხედვით: $x = 3t - 2$; $y = t^2 - 2t - 2$, სადაც კოორდინატები იზომება მეტრებში, დრო კი წამებში. იპოვეთ წერტილის სიჩქარის მოდული $t = 3$ წმ მომენტში.",
    options: ["$1$ მ/წმ", "$2$ მ/წმ", "$3$ მ/წმ", "$4$ მ/წმ", "$5$ მ/წმ"],
    correct: 4,
    solution: "$v_x=3$ მ/წმ (მუდმივი), $v_y=2t-2$ ⇒ $t=3$ წმ-ზე $v_y=4$ მ/წმ.<br><br>$v=\\sqrt{3^2+4^2}=5$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $5$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel","vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "მატარებლები მოძრაობენ პარალელურ რელსებზე. პირველ მატარებელში მჯდომ მგზავრს მეორე მატარებელმა $t_1$ დროში ჩაუარა, ხოლო მეორე მატარებელში მჯდომ მგზავრს პირველმა მატარებელმა $t_2$ დროში. რა დროში ჩაუვლიდნენ მატარებლები ერთმანეთს?",
    options: ["$t_1 + t_2$", "$\\dfrac{t_1 t_2}{t_1 + t_2}$", "$\\dfrac{2t_1 t_2}{t_1 + t_2}$", "$\\sqrt{t_1^2 + t_2^2}$", "პასუხი დამოკიდებულია იმაზე, მატარებლები შემხვედრია, თუ ერთი მიმართულებით მოძრაობენ"],
    correct: 0,
    solution: "მატარებლების ფარდობითი სიჩქარე $u$, სიგრძეები $l_1$, $l_2$.<br><br>პირველის მგზავრს ჩაუვლის მეორის სიგრძე: $t_1=\\frac{l_2}u$; მეორის მგზავრს — პირველის: $t_2=\\frac{l_1}u$.<br><br>ერთმანეთის სრულ ჩავლას სჭირდება $\\frac{l_1+l_2}u=t_1+t_2$ — ეს ორივე შემთხვევაში (შემხვედრი თუ ერთი მიმართულებით) სწორია.<br><br><strong>პასუხი:</strong> ა) $t_1 + t_2$",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 23
  {
    question: "მდინარის სიგანე $60$ მ-ია, დინების სიჩქარე $2$ მ/წმ, ხოლო ნავის სიჩქარე წყლის მიმართ $1$ მ/წმ. ნაპირთან დაკავშირებულ ათვლის სისტემაში რა უმცირესი მანძილის გავლით შეუძლია ნავს მდინარის გადაცურვა?",
    options: ["$60$ მ", "$90$ მ", "$120$ მ", "$150$ მ", "$180$ მ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $d=60$ მ, $u=2$ მ/წმ, $v=1$ მ/წმ<br><strong>საძიებელია:</strong> $s_{min}$<br><br>$v<u$, ამიტომ ნავს დინება აუცილებლად წაიღებს. დრეიფი უმცირესია, როცა ნავის სიჩქარე ნაპირის მიმართ სიჩქარეს მართობულია: მაშინ მოძრაობის მიმართულება ნაპირისადმი $\\sin\\beta=\\frac vu=\\frac12$ კუთხითაა.<br><br>$s=\\frac{d}{\\sin\\beta}=\\frac{60}{1/2}=120$ მ.<br><br><strong>პასუხი:</strong> გ) $120$ მ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","vector-ops"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 24
  {
    question: "ერთი და იმავე ადგილიდან $v$ სიჩქარით ვერტიკალურად ზევით ისვრიან ორ ბურთულას $\\Delta t$ დროის ინტერვალით ($\\Delta t < 2v/g$). მეორე ბურთულას ასროლიდან რა დროის შემდეგ დაეჯახებიან ერთმანეთს ბურთულები?",
    options: ["$\\dfrac{v}{g}$", "$\\dfrac{2v}{g} - \\Delta t$", "$\\dfrac{2v}{g} + \\Delta t$", "$\\dfrac{v}{g} - \\dfrac{\\Delta t}{2}$", "$\\dfrac{v}{g} + \\dfrac{\\Delta t}{2}$"],
    correct: 3,
    solution: "მეორე ბურთულას ასროლიდან $t$ დროში სიმაღლეები ტოლია: $v(t+\\Delta t)-\\frac{g(t+\\Delta t)^2}2=vt-\\frac{gt^2}2$.<br><br>$v\\Delta t=\\frac g2(2t\\Delta t+\\Delta t^2)$ ⇒ $t=\\frac vg-\\frac{\\Delta t}2$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{v}{g} - \\dfrac{\\Delta t}{2}$",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-9/images/2019-20-q1-4.webp",
    question: "ტვირთს მაღლა სწევენ ორი უძრავი ჭოჭონაქის მეშვეობით ისე, რომ თოკის ბოლოებს აქვს მუდმივი $v$ სიჩქარე (სურ. 5). რისი ტოლია ტვირთის მოძრაობის სიჩქარე?",
    options: ["ნებისმიერ მომენტში არის $v/2$", "ნებისმიერ მომენტში არის $v$", "ნებისმიერ მომენტში არის $2v$", "დამოკიდებულია $\\alpha$ კუთხეზე კანონით $2v\\cos\\alpha$", "დამოკიდებულია $\\alpha$ კუთხეზე კანონით $v/\\cos\\alpha$"],
    correct: 4,
    solution: "ტვირთი ვერტიკალურად ადის $u$ სიჩქარით. თოკის თითოეული დახრილი ნაწილი ვერტიკალთან $\\alpha$ კუთხეს ადგენს.<br><br>თოკი უჭიმვადია: ტვირთის სიჩქარის გეგმილი თოკის მიმართულებაზე თოკის ბოლოს სიჩქარის ტოლია: $u\\cos\\alpha=v$.<br><br>$u=\\frac{v}{\\cos\\alpha}$ — დამოკიდებულია კუთხეზე.<br><br><strong>პასუხი:</strong> ე) დამოკიდებულია $\\alpha$ კუთხეზე კანონით $v/\\cos\\alpha$",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops","pulley"],
    grade: 9,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  }
];
