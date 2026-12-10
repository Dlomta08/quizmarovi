const quizData = [
// Task 1
{
  question: "სხეული მოძრაობს წრფივად და თანაბარაჩქარებულად $X$ ღერძის გასწვრივ ისე, რომ მისი კოორდინატის დროზე დამოკიდებულება $\\text{SI}$-სისტემაში აღიწერება $x=0{,}5t^{2}-5t+10$ განტოლებით. იპოვეთ სხეულის მიერ პირველ $8$ წამში გავლილი მანძილი. დროის ათვლა იწყება $t=0$ წმ მომენტიდან.",
  options: [
      "$9$ მ",
      "$20\\sqrt{3}$ მ",
      "$120$ მ",
      "$15$ მ",
      "$17$ მ"
    ],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $x=0{,}5t^2-5t+10$, $t=8$ წმ<br><strong>საძიებელია:</strong> გავლილი მანძილი $s$<br><br>სიჩქარე: $v=t-5$. სხეული $t=5$ წმ-ზე ჩერდება და უკან ბრუნდება, ამიტომ მანძილი ორ ნაწილად ვითვალოთ.<br><br>$x(0)=10$ მ, $x(5)=12{,}5-25+10=-2{,}5$ მ, $x(8)=32-40+10=2$ მ.<br><br>$s=|{-2{,}5}-10|+|2-(-2{,}5)|=12{,}5+4{,}5=17$ მ.<br><br><strong>პასუხი:</strong> ე) $17$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 2
{
  question: "წრეწირზე მბრუნავი ნივთიერი წერტილი დროის ათვლის დასაწყისში მოძრაობს $30$ რად/წმ კუთხური სიჩქარით და ამუხრუჭებს $\\epsilon=2\\text{ რად/წმ}^{2}$ კუთხური აჩქარებით. ამ მომენტიდან რა დროში გახდება ნივთიერი წერტილის კუთხური სიჩქარე $10$ რად/წმ?",
   options: [
      "$8$ წმ",
      "$10$ წმ",
      "$15$ წმ",
      "$18$ წმ",
      "$20$ წმ"
    ],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\omega_0=30$ რად/წმ, $\\varepsilon=2$ რად/წმ² (მუხრუჭობა), $\\omega=10$ რად/წმ<br><strong>საძიებელია:</strong> $t$<br><br>$\\omega=\\omega_0-\\varepsilon t$, $t=\\frac{30-10}{2}=10$ წმ.<br><br><strong>პასუხი:</strong> ბ) $10$ წმ",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 3
{image: "physics-quizzes/class-9/images/image-23.webp",
  question: "სურათზე გამოსახულია $X$ ღერძზე მოძრავი ნივთიერი წერტილის სიჩქარის გეგმილის დროზე დამოკიდებულების გრაფიკი. განსაზღვრეთ ნივთიერი წერტილის მიერ $t=0$ წმ მომენტიდან $t=30$ წმ მომენტის ჩათვლით გავლილი მანძილის შეფარდება დროის ამავე შუალედში მის მიერ შესრულებულ გადაადგილების მოდულთან.",
  options: [
      "$9{,}5$",
      "$10$",
      "$12{,}5$",
      "$13$",
      "$14{,}5$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $v_x(t)$ გრაფიკი, $0\\ldots30$ წმ<br><strong>საძიებელია:</strong> $\\frac{s}{|\\Delta x|}$<br><br>გადაადგილება = გრაფიკის ქვეშ მოთავსებული ფართობი (ღერძს ქვევით უარყოფითია), მანძილი = ფართობების მოდულების ჯამი.<br><br>$0$–$5$ წმ: $+50$ მ; $5$–$10$ წმ: $+25$ მ; $10$–$15$ წმ: $-25$ მ; $15$–$25$ წმ: $-50$ მ; $25$–$30$ წმ (სიჩქარე $0$-დან $5$ მ/წმ-მდე): $+12{,}5$ მ.<br><br>$s=50+25+25+50+12{,}5=162{,}5$ მ, $\\Delta x=50+25-25-50+12{,}5=12{,}5$ მ.<br><br>$\\frac{s}{|\\Delta x|}=13$.<br><br><strong>პასუხი:</strong> დ) $13$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },

// Task 4
{
  question: "ჰორიზონტისადმი $30^{\\circ}$ კუთხით $20$ მ/წმ სიჩქარით გასროლილი სხეული საწყის დონეზე დავარდა. გასროლის ადგილიდან რა მანძილზე დავარდა სხეული? $g\\approx10\\text{ მ/წმ}^{2}$.",
    options: [
      "$120$ მ",
      "$17$ მ",
      "$20\\sqrt{3}$ მ",
      "$9$ მ",
      "$40$ მ"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $v_0=20$ მ/წმ, $\\alpha=30^\\circ$<br><strong>საძიებელია:</strong> ფრენის სიშორე $L$<br><br>$L=\\frac{v_0^2\\sin2\\alpha}{g}=\\frac{400\\cdot\\frac{\\sqrt3}{2}}{10}=20\\sqrt3$ მ.<br><br><strong>პასუხი:</strong> გ) $20\\sqrt{3}$ მ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 5
{
  question: "ავტომობილმა გასავლელი $40$ კმ-ის პირველი $12$ კმ გაიარა მუდმივი $20$ მ/წმ სიჩქარით, დარჩენილი მანძილი კი $20$ წუთში მუდმივი სიჩქარით დაფარა. განსაზღვრეთ ავტომობილის საშუალო სიჩქარე მთელ გზაზე.",
  options: [
      "$20$ კმ/სთ",
      "$80$ კმ/სთ",
      "$90$ კმ/სთ",
      "$72$ კმ/სთ",
      "$108$ კმ/სთ"
    ],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $s=40$ კმ, $s_1=12$ კმ, $v_1=20$ მ/წმ $=72$ კმ/სთ, $t_2=20$ წთ<br><strong>საძიებელია:</strong> $v_{\\text{საშ}}$<br><br>$t_1=\\frac{12}{72}=\\frac16$ სთ $=10$ წთ. მთელი დრო: $10+20=30$ წთ $=0{,}5$ სთ.<br><br>$v_{\\text{საშ}}=\\frac{40}{0{,}5}=80$ კმ/სთ.<br><br><strong>პასუხი:</strong> ბ) $80$ კმ/სთ",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 6
{
  question: "$70$ მ სიგრძის მეტროს ესკალატორს მასზე უძრავად მდგომი მგზავრი აჰყავს $70$ წამში. რა სიჩქარით უნდა იმოძრაოს მგზავრმა ესკალატორის მიმართ, რომ ამავე ესკალატორზე $25$ წამში ავიდეს?",
  options: [
      "$1{,}2$ მ/წმ",
      "$1{,}6$ მ/წმ",
      "$1{,}8$ მ/წმ",
      "$2$ მ/წმ",
      "$2{,}2$ მ/წმ"
    ],
     correct: 2,
    solution: "<strong>მოცემულია:</strong> $L=70$ მ, $t_0=70$ წმ, $t=25$ წმ<br><strong>საძიებელია:</strong> მგზავრის სიჩქარე ესკალატორის მიმართ $v$<br><br>ესკალატორის სიჩქარე: $u=\\frac{70}{70}=1$ მ/წმ. საჭირო სიჩქარე მიწის მიმართ: $\\frac{70}{25}=2{,}8$ მ/წმ.<br><br>$v=2{,}8-1=1{,}8$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $1{,}8$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 7
{
  question: "დედამიწის ზედაპირიდან $80$ მ სიმაღლეზე არსებული აივნიდან ერთდროულად ისროლეს ორი ქვა თითოეული $30$ მ/წმ სიჩქარით. პირველი ვერტიკალურად ზევით, მეორე ვერტიკალურად ქვევით. განსაზღვრეთ დედამიწიდან რა სიმაღლეზე იქნება პირველი ქვა მეორე ქვის დედამიწაზე დაცემის მომენტში. $g\\approx10\\text{ მ/წმ}^{2}$.",
   options: [
      "$17$ მ",
      "$100$ მ",
      "$20\\sqrt{3}$ მ",
      "$120$ მ",
      "$9$ მ"
    ],
     correct: 3,
    solution: "<strong>მოცემულია:</strong> $H=80$ მ, $v_0=30$ მ/წმ (ერთი ზევით, მეორე ქვევით)<br><strong>საძიებელია:</strong> პირველი ქვის სიმაღლე<br><br>მეორე ქვა: $80=30t+5t^2$, $t^2+6t-16=0$, $t=2$ წმ.<br><br>პირველი ქვა ამ დროს: $y=80+30\\cdot2-5\\cdot4=120$ მ.<br><br><strong>პასუხი:</strong> დ) $120$ მ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 8
{
  question: "ლიფტის ჭერზე ძაფზე დაკიდებულია ბურთულა. განსაზღვრეთ ბურთულის მასა, თუ ლიფტის ზევით მიმართული $5\\text{ მ/წმ}^{2}$ აჩქარებით მოძრაობისას ძაფის დაჭიმულობის ძალა $7{,}2\\text{ ნ}$-ით მეტია, ვიდრე ძაფის დაჭიმულობის ძალა ლიფტის ქვევით მიმართული $3\\text{ მ/წმ}^{2}$ აჩქარებით მოძრაობისას. $g\\approx10\\text{ მ/წმ}^{2}$.",
   options: [
      "$0{,}9$ კგ",
      "$0{,}8$ კგ",
      "$0{,}7$ კგ",
      "$0{,}6$ კგ",
      "$0{,}5$ კგ"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $a_1=5$ მ/წმ² ზევით, $a_2=3$ მ/წმ² ქვევით, $T_1-T_2=7{,}2$ ნ<br><strong>საძიებელია:</strong> $m$<br><br>ზევით აჩქარებისას $T_1=m(g+a_1)=15m$, ქვევით აჩქარებისას $T_2=m(g-a_2)=7m$.<br><br>$15m-7m=7{,}2$, $m=0{,}9$ კგ.<br><br><strong>პასუხი:</strong> ა) $0{,}9$ კგ",
    tags: [],
    area: "mechanics",
    topics: ["newton-2"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },

// Task 9
{
  question: "ჰორიზონტისადმი $30^{\\circ}$-ით დახრილი სიბრტყის ფუძიდან საწყისი $3$ მ/წმ საწყისი სიჩქარით ასრიალება დაიწყო მცირე ზომის ძელაკმა. ხახუნის კოეფიციენტი სხეულსა და დახრილი სიბრტყის ზედაპირს შორის არის $\\frac{\\sqrt{3}}{6}$. რა მაქსიმალურ $h$ სიმაღლეს მიაღწია ძელაკმა? $g\\approx10\\text{ მ/წმ}^{2}$.",
   options: [
      "$80$ სმ",
      "$5$ სმ",
      "$40$ სმ",
      "$35$ სმ",
      "$30$ სმ"
    ],
     correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\alpha=30^\\circ$, $v_0=3$ მ/წმ, $\\mu=\\frac{\\sqrt3}{6}$<br><strong>საძიებელია:</strong> $h$<br><br>ასვლისას: $a=g(\\sin\\alpha+\\mu\\cos\\alpha)=10\\left(\\frac12+\\frac{\\sqrt3}{6}\\cdot\\frac{\\sqrt3}{2}\\right)=7{,}5$ მ/წმ².<br><br>სიბრტყეზე გავლილი მანძილი: $s=\\frac{v_0^2}{2a}=\\frac{9}{15}=0{,}6$ მ.<br><br>$h=s\\sin\\alpha=0{,}3$ მ $=30$ სმ.<br><br><strong>პასუხი:</strong> ე) $30$ სმ",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },

// Task 10
{image: "physics-quizzes/class-9/images/image-24.webp",
  question: "$m=2\\text{ კგ}$ და $M=6\\text{ კგ}$ მასის სხეულები მსუბუქი თოკით არიან გადაბმული. $m$ მასის სხეულზე მოქმედებს ვერტიკალურად ზევით მიმართული $F=108\\text{ ნ}$ ძალა. განსაზღვრეთ სხეულების დამაკავშირებელი თოკის დაჭიმულობის ძალა. $g=10\\text{ მ/წმ}^{2}$.",
  options: [
      "$68$ ნ",
      "$81$ ნ",
      "$75$ ნ",
      "$72$ ნ",
      "$100$ ნ"
    ],
     correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=2$ კგ, $M=6$ კგ, $F=108$ ნ<br><strong>საძიებელია:</strong> $T$<br><br>მთელი სისტემა: $a=\\frac{F-(m+M)g}{m+M}=\\frac{108-80}{8}=3{,}5$ მ/წმ².<br><br>ქვედა სხეულზე: $T-Mg=Ma$, $T=6\\cdot(10+3{,}5)=81$ ნ.<br><br><strong>პასუხი:</strong> ბ) $81$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },

// Task 11
{
  question: "დიდი ვარსკვლავის გარშემო ბრუნავს ორი მცირე ზომის პლანეტა, $R_{1}$ და $R_{2}$ რადიუსის წრიულ ორბიტებზე. პლანეტების ვარსკვლავის გარშემო ბრუნვის პერიოდებია შესაბამისად $T_{1}$ და $T_{2}$. რისი ტოლი იქნება $\\frac{T_{1}}{T_{2}}$, თუ $\\frac{R_{1}}{R_{2}}=64$?",
     options: [
      "$1^3$",
      "$64$",
      "$512$",
      "$32$",
      "$256$"
    ],
     correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\frac{R_1}{R_2}=64$<br><strong>საძიებელია:</strong> $\\frac{T_1}{T_2}$<br><br>კეპლერის მესამე კანონი: $\\frac{T_1^2}{T_2^2}=\\frac{R_1^3}{R_2^3}$.<br><br>$\\frac{T_1}{T_2}=64^{3/2}=8^3=512$.<br><br><strong>პასუხი:</strong> გ) $512$",
    tags: [],
    area: "mechanics",
    topics: ["kepler"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },

// Task 12
{
  question: "თუ პლანეტის გარშემო წრიულ ორბიტაზე მოძრავი თანამგზავრის კინეტიკური ენერგია არის $K$. რისი ტოლი იქნება მისი პლანეტასთან ურთიერთქმედების პოტენციალური ენერგია? პოტენციური ენერგია ნულის ტოლად უსასრულობაში მიიჩნიეთ.",
     options: [
      "$K$",
      "$-K$",
      "$-\\frac{1}{2}K$",
      "$-2K$",
      "$2K$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> წრიული ორბიტა, კინეტიკური ენერგია $K$<br><strong>საძიებელია:</strong> $U$<br><br>$\\frac{mv^2}{r}=\\frac{GMm}{r^2}$, ამიტომ $K=\\frac{mv^2}{2}=\\frac{GMm}{2r}$.<br><br>$U=-\\frac{GMm}{r}=-2K$.<br><br><strong>პასუხი:</strong> დ) $-2K$",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy","satellites"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

// Task 13
{
  question: "ქვემოთ ჩამოთვლილთაგან, რომელი გამოსახულება შეესაბამება დედამიწის გარშემო $2R$ რადიუსის წრიულ ორბიტაზე მბრუნავი $m$ მასის თანამგზავრის კინეტიკურ ენერგიას ($R$-დედამიწის რადიუსია, $g$-თავისუფალი ვარდნის აჩქარებაა დედამიწის ზედაპირზე)?",
  options: [
      "$\\frac{1}{4}mgR$",
      "$\\frac{1}{3}mgR$",
      "$\\frac{1}{2}mgR$",
      "$mgR$",
      "$2mgR$"
    ],
     correct: 0,
    solution: "<strong>მოცემულია:</strong> ორბიტის რადიუსი $2R$, $GM=gR^2$<br><strong>საძიებელია:</strong> $K$<br><br>$\\frac{mv^2}{2R}=\\frac{GMm}{4R^2}$, $v^2=\\frac{GM}{2R}=\\frac{gR}{2}$.<br><br>$K=\\frac{mv^2}{2}=\\frac14mgR$.<br><br><strong>პასუხი:</strong> ა) $\\frac{1}{4}mgR$",
    tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

// Task 14
{
  question: "დედამიწისთვის პირველი კოსმოსური სიჩქარეა $8\\text{ კმ/წმ}$. რისი ტოლი იქნება პირველი კოსმოსური სიჩქარე პლანეტისთვის, რომლის სიმკვრივე დედამიწის სიმკვრივეს აღემატება $2{,}25$-ჯერ, რადიუსი კი დედამიწის რადიუსს აღემატება $2$-ჯერ?",
    options: [
      "$8\\sqrt{2}$ კმ/წმ",
      "$4\\sqrt{2}$ კმ/წმ",
      "$8$ კმ/წმ",
      "$4$ კმ/წმ",
      "$24$ კმ/წმ"
    ],
     correct: 4,
    solution: "<strong>მოცემულია:</strong> $v_{\\text{დ}}=8$ კმ/წმ, $\\rho=2{,}25\\rho_{\\text{დ}}$, $R=2R_{\\text{დ}}$<br><strong>საძიებელია:</strong> $v_1$<br><br>$v_1=\\sqrt{\\frac{GM}{R}}$, $M=\\frac43\\pi R^3\\rho$, ამიტომ $v_1=R\\sqrt{\\frac43\\pi G\\rho}\\sim R\\sqrt\\rho$.<br><br>$\\frac{v_1}{v_{\\text{დ}}}=2\\cdot\\sqrt{2{,}25}=3$, $v_1=24$ კმ/წმ.<br><br><strong>პასუხი:</strong> ე) $24$ კმ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 2,
    type: ["formula","compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

// Task 15
{image: "physics-quizzes/class-9/images/image-25.webp",
  question: "ჰორიზონტალურ ჭერზე ორი ერთნაირი სიგრძის თოკით ჩამოკიდებული ერთგვაროვანი წვრილი ღერო მიაბეს კედელზე ისე, რომ ჭერზე ჩამოკიდებულმა თოკებმა ვერტიკალთან $45^{\\circ}$-იანი კუთხე შეადგინეს. ღერო და კედელზე მიბმული თოკი ჰორიზონტალურია. განსაზღვრეთ კედელზე მიბმული თოკის დაჭიმულობის ძალა $T$, თუ ღეროს მასა $10\\text{ კგ}$-ია. ჩათვალეთ, რომ $g=10\\text{ მ/წმ}^{2}$.",
    options: [
      "$100\\sqrt{2}$ ნ",
      "$100$ ნ",
      "$50\\sqrt{2}$ ნ",
      "$81$ ნ",
      "$100\\sqrt{3}$ ნ"
    ],
     correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=10$ კგ, თოკები ვერტიკალთან $45^\\circ$-ზე<br><strong>საძიებელია:</strong> $T$<br><br>ორივე დახრილი თოკი პარალელურია, მათი დაჭიმულობების ჯამი $T_0$ მიმართულია ვერტიკალთან $45^\\circ$-ით.<br><br>ვერტიკალურად: $T_0\\cos45^\\circ=mg$; ჰორიზონტალურად: $T=T_0\\sin45^\\circ$.<br><br>$T=mg\\operatorname{tg}45^\\circ=100$ ნ.<br><br><strong>პასუხი:</strong> ბ) $100$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },

// Task 16
{
  question: "$100\\text{ გ}$ და $300\\text{ გ}$ მასის სხეულები მოძრაობენ შემხვედრი მიმართულებით ერთ წრფეზე, ერთმანეთისკენ, შესაბამისად $15\\text{ მ/წმ}$ და $25\\text{ მ/წმ}$ სიჩქარეებით. რა სიჩქარით იმოძრავებენ ისინი აბსოლუტურად არადრეკადი შეჯახების შემდეგ? სხეულთა ბრუნვა არ გაითვალისწინოთ.",
   options: [
      "$15$ მ/წმ",
      "$5$ მ/წმ",
      "$10$ მ/წმ",
      "$80$ კმ/სთ",
      "$24$ მ/წმ"
    ],
   correct: 0,
    solution: "<strong>მოცემულია:</strong> $m_1=0{,}1$ კგ, $v_1=15$ მ/წმ; $m_2=0{,}3$ კგ, $v_2=25$ მ/წმ (შემხვედრი)<br><strong>საძიებელია:</strong> $u$<br><br>ავიღოთ დადებით მიმართულებად მეორე სხეულის მოძრაობა: $m_2v_2-m_1v_1=(m_1+m_2)u$.<br><br>$u=\\frac{7{,}5-1{,}5}{0{,}4}=15$ მ/წმ (მეორე სხეულის მოძრაობის მიმართულებით).<br><br><strong>პასუხი:</strong> ა) $15$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },

// Task 17
{image: "physics-quizzes/class-9/images/image-26.webp",
  question: "კედელს ეჯახება $500\\text{ გ}$ მასის $4\\text{ მ/წმ}$ სიჩქარით მოძრავი ბურთი. განსაზღვრეთ ბურთის იმპულსის ცვლილება კედელთან აბსოლუტურად დრეკადი დაჯახების შემდეგ. ბურთის დაცემის კუთხეა $30^{\\circ}$ (არეკვლა იგივე კუთხით ხდება). სიმძიმის ძალით გამოწვეული იმპულსის ცვლილება არ გაითვალისწინოთ.",
   options: [
      "$2$ კგ$\\cdot$მ/წმ",
      "$4$ კგ$\\cdot$მ/წმ",
      "$\\sqrt{3}$ კგ$\\cdot$მ/წმ",
      "$2\\sqrt{3}$ კგ$\\cdot$მ/წმ",
      "$2\\sqrt{2}$ კგ$\\cdot$მ/წმ"
    ],
     correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=0{,}5$ კგ, $v=4$ მ/წმ, კუთხე კედლის ნორმალთან $30^\\circ$<br><strong>საძიებელია:</strong> $|\\Delta\\vec p|$<br><br>დრეკადი დაჯახებისას კედლის გასწვრივი მდგენელი არ იცვლება, ნორმალური მდგენელი კი ნიშანს იცვლის.<br><br>$|\\Delta\\vec p|=2mv\\cos30^\\circ=2\\cdot0{,}5\\cdot4\\cdot\\frac{\\sqrt3}{2}=2\\sqrt3$ კგ·მ/წმ.<br><br><strong>პასუხი:</strong> დ) $2\\sqrt{3}$ კგ·მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

// Task 18
{image: "physics-quizzes/class-9/images/image-27.webp",
  question: "სურათზე გამოსახული მაგიდის ზედაპირი ჰორიზონტალურია, ჭოჭონაქები იდეალური, თოკები უმასო. სხეულების მასებია $m_{1} = 4\\text{ კგ}$, $m_{2} = 1\\text{ კგ}$, $m_{3} = 5\\text{ კგ}$. ხახუნის კოეფიციენტი $m_{3}$ მასის სხეულსა და მაგიდის ზედაპირს შორის არის $0{,}2$. $g\\approx10\\text{ მ/წმ}^{2}$. განსაზღვრეთ სხეულების აჩქარება.",
  options: [
      "$1{,}8$ მ/წმ$^2$",
      "$2{,}5$ მ/წმ$^2$",
      "$2$ მ/წმ$^2$",
      "$1{,}5$ მ/წმ$^2$",
      "$1$ მ/წმ$^2$"
    ],
  correct: 2,
    solution: "<strong>მოცემულია:</strong> $m_1=4$ კგ, $m_2=1$ კგ, $m_3=5$ კგ, $\\mu=0{,}2$<br><strong>საძიებელია:</strong> $a$<br><br>$m_1$ ქაჩავს სისტემას, $m_2$ და ხახუნი ეწინააღმდეგება. მთელი სისტემა:<br>$(m_1+m_2+m_3)a=m_1g-m_2g-\\mu m_3g$.<br><br>$a=\\frac{40-10-10}{10}=2$ მ/წმ².<br><br><strong>პასუხი:</strong> გ) $2$ მ/წმ²",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },

// Task 19
{
  question: "დედამიწის ზედაპირიდან რა მაქსიმალურ სიმაღლეს მიაღწევს პოლუსიდან ვერტიკალურად ზევით $v=\\frac{\\sqrt{gR}}{4}$ სიჩქარით ასროლილი ქვა? $g$ არის თავისუფალი ვარდნის აჩქარება დედამიწის ზედაპირზე, $R$ დედამიწის რადიუსი.",
  options: [
      "$\\frac{R}{31}$",
      "$R$",
      "$\\frac{R}{16}$",
      "$\\frac{R}{4}$",
      "$\\frac{R}{2}$"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $v=\\frac{\\sqrt{gR}}{4}$, $GM=gR^2$<br><strong>საძიებელია:</strong> $h$<br><br>სიმაღლე დიდია, ამიტომ $mgh$ არ გამოდგება — ვიყენებთ $U=-\\frac{GMm}{r}$:<br>$\\frac{mv^2}{2}-\\frac{GMm}{R}=-\\frac{GMm}{R+h}$.<br><br>$\\frac{gR}{32}=gR^2\\left(\\frac1R-\\frac{1}{R+h}\\right)=\\frac{gRh}{R+h}$.<br><br>$R+h=32h$, $h=\\frac{R}{31}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{R}{31}$",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

// Task 20
{
  question: "მსუბუქ ძაფზე დაკიდებულ $990\\text{ გ}$ მასის ხის ძელს მოხვდა და შიგ ჩარჩა ჰორიზონტალურად $100\\text{ მ/წმ}$ სიჩქარით მოძრავი $10\\text{ გ}$ მასის ტყვია. რა სიმაღლეზე აიწია (ვერტიკალურად) სხეულის მასათა ცენტრი? $g\\approx10\\text{ მ/წმ}^{2}$.",
   options: [
      "$80$ სმ",
      "$5$ სმ",
      "$20$ სმ",
      "$25$ სმ",
      "$30$ სმ"
    ],
     correct: 1,
    solution: "<strong>მოცემულია:</strong> $M=0{,}99$ კგ, $m=0{,}01$ კგ, $v=100$ მ/წმ<br><strong>საძიებელია:</strong> $h$<br><br>დაჯახება: $mv=(M+m)u$, $u=\\frac{1}{1}=1$ მ/წმ.<br><br>შემდეგ ენერგია ინახება: $h=\\frac{u^2}{2g}=0{,}05$ მ $=5$ სმ.<br><br><strong>პასუხი:</strong> ბ) $5$ სმ",
    tags: [],
    area: "mechanics",
    topics: ["energy-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation","energy-conservation"],
    tagsReviewed: false
  },

// Task 21
{
  question: "დედამიწის ზედაპირიდან ვერტიკალურად ზევით $30\\text{ მ/წმ}$ სიჩქარით აისროლეს სხეული. რა სიმაღლეზე იქნება ამ სხეულის კინეტიკური ენერგია პოტენციალურზე $4$-ჯერ მეტი? პოტენციური ენერგიის ნულოვან დონედ დედამიწის ზედაპირი მიიჩნიეთ. $g\\approx10\\text{ მ/წმ}^{2}$.",
    options: [
      "$3$ მ",
      "$5$ მ",
      "$6$ მ",
      "$9$ მ",
      "$17$ მ"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $v_0=30$ მ/წმ, $E_k=4E_p$<br><strong>საძიებელია:</strong> $h$<br><br>სრული ენერგია: $\\frac{mv_0^2}{2}=450m$. $E_k+E_p=5E_p=450m$, $E_p=90m$.<br><br>$mgh=90m$, $h=9$ მ.<br><br><strong>პასუხი:</strong> დ) $9$ მ",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","kinetic-potential"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

// Task 22
{
  question: "რა დროში აიტანს $8\\text{ კვტ}$ სიმძლავრის ამწე $2\\text{ ტ}$ მასის ტვირთს $10$ მ სიმაღლეზე? ტვირთი მოძრაობს თანაბრად. $g\\approx10\\text{ მ/წმ}^{2}$. ამწეს მიერ განვითარებული სიმძლავრე მთლიანად ტვირთის ატანას ხმარდება.",
  options: [
      "$15$ წმ",
      "$20$ წმ",
      "$25$ წმ",
      "$28$ წმ",
      "$10$ წმ"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $N=8$ კვტ, $m=2000$ კგ, $h=10$ მ<br><strong>საძიებელია:</strong> $t$<br><br>$t=\\frac{A}{N}=\\frac{mgh}{N}=\\frac{2\\cdot10^5}{8\\cdot10^3}=25$ წმ.<br><br><strong>პასუხი:</strong> გ) $25$ წმ",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 23
{
  question: "ჰორიზონტალურ იატაკზე გასრიალებული ძელაკის სიჩქარე $25$ მ მანძილზე გასრიალებისას შეამცირდა $54\\text{ კმ/სთ}$-დან $18\\text{ კმ/სთ}$-მდე. განსაზღვრეთ ხახუნის კოეფიციენტი იატაკსა და ძელაკის შორის. $g\\approx10\\text{ მ/წმ}^{2}$.",
   options: [
      "$0{,}1$",
      "$0{,}2$",
      "$0{,}3$",
      "$0{,}4$",
      "$0{,}9$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $s=25$ მ, $v_1=15$ მ/წმ, $v_2=5$ მ/წმ<br><strong>საძიებელია:</strong> $\\mu$<br><br>ხახუნის მუშაობა კინეტიკური ენერგიის ცვლილებაა: $\\mu mgs=\\frac{m(v_1^2-v_2^2)}{2}$.<br><br>$\\mu=\\frac{225-25}{2\\cdot10\\cdot25}=0{,}4$.<br><br><strong>პასუხი:</strong> დ) $0{,}4$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy","friction"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

// Task 24
{image: "physics-quizzes/class-9/images/image-28.webp",
  question: "თანამგზავრი ბრუნავს დედამიწის გარშემო $9R$ რადიუსის წრიულ ორბიტაზე, სადაც $R$ დედამიწის რადიუსია. ამ დროს თანამგზავრის ბრუნვის პერიოდია $T$. სამუხრუჭე მოწყობილობის მცირე დროით ჩართვის შემდეგ თანამგზავრის სიჩქარე შემცირდა, რის გამო მან დაიწყო მოძრაობა დედამიწის შემხებ ელიფსურ ორბიტაზე. სიჩქარის შემცირებიდან რა დროის შემდეგ დაეშვება თანამგზავრი დედამიწაზე? (ანუ რა დროში მივა $A$ წერტილიდან $B$ წერტილში)",
    options: [
      "$\\frac{\\sqrt{725}}{54}T$",
      "$\\frac{\\sqrt{500}}{54}T$",
      "$\\frac{\\sqrt{250}}{54}T$",
      "$\\frac{\\sqrt{225}}{54}T$",
      "$\\frac{\\sqrt{125}}{54}T$"
    ],
      correct: 4,
    solution: "<strong>მოცემულია:</strong> წრიული ორბიტა $9R$, პერიოდი $T$; ელიფსი $9R$-დან $R$-მდე<br><strong>საძიებელია:</strong> $t_{AB}$<br><br>ელიფსის დიდი ნახევარღერძი: $a=\\frac{9R+R}{2}=5R$.<br><br>კეპლერის მესამე კანონი: $T_{\\text{ელ}}=T\\left(\\frac{5}{9}\\right)^{3/2}=\\frac{5\\sqrt5}{27}T$.<br><br>$A$-დან $B$-მდე ნახევარი ბრუნია: $t=\\frac{5\\sqrt5}{54}T=\\frac{\\sqrt{125}}{54}T$.<br><br><strong>პასუხი:</strong> ე) $\\frac{\\sqrt{125}}{54}T$",
    tags: [],
    area: "mechanics",
    topics: ["kepler"],
    grade: 9,
    difficulty: 3,
    type: ["formula","diagram"],
    method: ["ratio"],
    tagsReviewed: false
  },

// Task 25
{image: "physics-quizzes/class-9/images/image-29.webp",
  question: "ჰორიზონტალურ ზედაპირზე მოთავსებული $1$ მ სიმაღლის ცილინდრული ფორმის კასრი გავსებულია წყლით. ფუძიდან $0{,}2$ მ სიმაღლეზე კასრს გაუკეთეს მცირე განივკვეთის ნახვრეტი. ნახვრეტიდან გამოსვლის მომენტში წყლის ჭავლი მიმართულია ჰორიზონტალურად. კასრის ფუძიდან რა მანძილზე ესხმევა წყალი ზედაპირს? $g\\approx10\\text{ მ/წმ}^{2}$.",
 options: [
      "$80$ სმ",
      "$75$ სმ",
      "$60$ სმ",
      "$5$ სმ",
      "$30$ სმ"
    ],
     correct: 0,
    solution: "<strong>მოცემულია:</strong> $H=1$ მ, $h=0{,}2$ მ<br><strong>საძიებელია:</strong> $x$<br><br>$v=\\sqrt{2g(H-h)}=4$ მ/წმ; ვარდნის დრო $t=\\sqrt{\\frac{2h}{g}}=0{,}2$ წმ.<br><br>$x=vt=0{,}8$ მ $=80$ სმ.<br><br><strong>პასუხი:</strong> ა) $80$ სმ",
    tags: [],
    area: "mechanics",
    topics: ["torricelli","horizontal-launch"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  }
]