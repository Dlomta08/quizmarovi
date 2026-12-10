const quizData = [
  // 1
  {
    question: "მატარებლები მოძრაობენ პარალელურ რელსებზე. თუ პირველ მატარებელში მჯდომ მგზავრს მეორე მატარებელმა $t_1$ დროში ჩაუარა, ხოლო მეორე მატარებელში მჯდომ მგზავრს პირველმა მატარებელმა $t_2$ დროში, მაშინ მატარებლები ერთმანეთს ჩაუვლიან",
    options: ["$t_1 + t_2$ დროში", "$\\dfrac{t_1 t_2}{t_1 + t_2}$ დროში", "$\\dfrac{2t_1 t_2}{t_1 + t_2}$ დროში", "$\\sqrt{t_1^2 + t_2^2}$ დროში", "პასუხი დამოკიდებულია იმაზე, მატარებლები შემხვედრი, თუ ერთი მიმართულებით მოძრაობენ"],
    correct: 0,
    solution: "მატარებლების ფარდობითი სიჩქარე $u$, სიგრძეები $l_1$, $l_2$.<br><br>პირველის მგზავრს ჩაუვლის მეორე მატარებლის სიგრძე: $t_1=\\frac{l_2}u$; მეორის მგზავრს — პირველის: $t_2=\\frac{l_1}u$.<br><br>სრულ ჩავლას სჭირდება $\\frac{l_1+l_2}u=t_1+t_2$, მოძრაობის მიმართულებების მიუხედავად.<br><br><strong>პასუხი:</strong> ა) $t_1 + t_2$ დროში",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 2
  {
    question: "თუ $V_0$ საწყისი სიჩქარით წრფივად და თანაბარაჩქარებულად მოძრავი სხეულის სიჩქარე $t$ დროის შემდეგ $V$-ს ტოლი გახდა, მაშინ დროის ბოლო $\\dfrac{t}{3}$ შუალედში სხეულის საშუალო სიჩქარე არის",
    options: ["$\\dfrac{V_0 + 5V}{6}$", "$\\dfrac{3V - V_0}{2}$", "$\\dfrac{V + 4V_0}{5}$", "$\\dfrac{V + 2V_0}{3}$", "$\\dfrac{5V_0 + V}{6}$"],
    correct: 0,
    solution: "თანაბარაჩქარებულ მოძრაობაში შუალედის საშუალო სიჩქარე მისი შუა მომენტის სიჩქარის ტოლია.<br><br>ბოლო $\\frac t3$-ის შუა მომენტია $\\frac{5t}6$: $v_{საშ}=V_0+\\frac{V-V_0}{t}\\cdot\\frac{5t}{6}=\\frac{V_0+5V}{6}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{V_0 + 5V}{6}$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel","average-speed"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-1.webp",
    question: "სურ. 1-ის მიხედვით ვადგენთ: სხეულის გადაადგილების გეგმილი ($0$ წმ, $6$ წმ) დროის შუალედში არის",
    options: ["$-1{,}5$ მ", "$0$", "$1{,}5$ მ", "$3$ მ", "$4{,}5$ მ"],
    correct: 2,
    solution: "გადაადგილების გეგმილი — გრაფიკის ქვეშ ფართობი ნიშნით.<br><br>$0$–$3$ წმ: $-\\frac{3\\cdot1}{2}=-1{,}5$ მ; $3$–$6$ წმ: $+\\frac{3\\cdot2}{2}=3$ მ.<br><br>$s_x=-1{,}5+3=1{,}5$ მ.<br><br><strong>პასუხი:</strong> გ) $1{,}5$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 4
  {
    question: "$k$ და $2k$ სიხისტეების ზამბარები ჯერ შეაერთეს პარალელურად, შემდეგ კი მიმდევრობით. რისი ტოლია პირველ შემთხვევაში მიღებული ზამბარის სიხისტის შეფარდება მეორე შემთხვევაში მიღებული ზამბარის სიხისტესთან?",
    options: ["$3$", "$4{,}5$", "$6$", "$2$", "$9$"],
    correct: 1,
    solution: "პარალელურად: $k_1=k+2k=3k$.<br><br>მიმდევრობით: $\\frac1{k_2}=\\frac1k+\\frac1{2k}=\\frac3{2k}$ ⇒ $k_2=\\frac{2k}3$.<br><br>$\\frac{k_1}{k_2}=\\frac{3k}{2k/3}=4{,}5$.<br><br><strong>პასუხი:</strong> ბ) $4{,}5$",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "რისი ტოლია საბუქსირო გვარლის სიხისტე, თუ $2$ ტ მასის მანქანის ბუქსირებისას მისი წაგრძელება $1$ სმ-ია, ხოლო მანქანა მოძრაობის დაწყებიდან $10$ წმ-ში გადის $25$ მ მანძილს? წინააღმდეგობის ძალა უგულებელყავით.",
    options: ["$10^3$ ნ/მ", "$10^4$ ნ/მ", "$10^5$ ნ/მ", "$2 \\cdot 10^5$ ნ/მ", "$2 \\cdot 10^6$ ნ/მ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=2$ ტ $=2000$ კგ, $x=1$ სმ $=0{,}01$ მ, $t=10$ წმ, $s=25$ მ<br><strong>საძიებელია:</strong> $k$<br><br>$s=\\frac{at^2}2$ ⇒ $a=\\frac{2\\cdot25}{100}=0{,}5$ მ/წმ$^2$.<br><br>$F=ma=1000$ ნ; $k=\\frac Fx=\\frac{1000}{0{,}01}=10^5$ ნ/მ.<br><br><strong>პასუხი:</strong> გ) $10^5$ ნ/მ",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","newton-2","uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-2.webp",
    question: "თუ გლუვ ჰორიზონტალურ ზედაპირზე მდებარე, ერთმანეთზე ძაფით გადაბმულ $m$ და $2m$ მასის ძელაკებზე ერთხელ იმოქმედა მარჯვნივ მიმართულმა $F$ ძალამ, ხოლო მეორეჯერ მარცხნივ მიმართულმა $2F$ ძალამ (სურ. 2), მაშინ პირველ შემთხვევაში ძაფის დაჭიმულობის ძალის შეფარდება მეორე შემთხვევაში ძაფის დაჭიმულობის ძალასთან არის",
    options: ["$1/2$", "$1$", "$2$", "$3$", "$4$"],
    correct: 1,
    solution: "ორივე შემთხვევაში ძაფი აჩქარებს მხოლოდ იმ ძელაკს, რომელსაც უშუალოდ ძალა არ ედება.<br><br>$F$ მარჯვნივ ედება $m$-ს: $a=\\frac F{3m}$, ძაფი აჩქარებს $2m$-ს: $T_1=2m\\cdot\\frac F{3m}=\\frac{2F}3$.<br><br>$2F$ მარცხნივ ედება $2m$-ს: $a=\\frac{2F}{3m}$, ძაფი აჩქარებს $m$-ს: $T_2=m\\cdot\\frac{2F}{3m}=\\frac{2F}3$.<br><br>$\\frac{T_1}{T_2}=1$.<br><br><strong>პასუხი:</strong> ბ) $1$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-3.webp",
    question: "გარკვეული ძალების მოქმედებით ჭოჭონაქისა და სამი ძელაკის სისტემა მოძრაობს ჰორიზონტალურ ზედაპირზე ისე, როგორც სურ. 3-ზეა გამოსახული. ძაფები დაჭიმულია. პირველი ძელაკის აჩქარების მოდულია $a_1$, ხოლო მეორესი $a_2$ ($a_2 > a_1$). განსაზღვრეთ მესამე ძელაკის აჩქარების მიმართულება და მოდული.",
    options: ["მარჯვნივ, $\\dfrac{a_2 - a_1}{2}$", "მარჯვნივ, $\\dfrac{a_2 + a_1}{2}$", "მარჯვნივ, $a_2 - a_1$", "მარცხნივ, $\\dfrac{a_2 - a_1}{2}$", "მარცხნივ, $\\dfrac{a_2 + a_1}{2}$"],
    correct: 0,
    solution: "ძაფის სიგრძე მუდმივია: $(x_1-x_ჭ)+(x_2-x_ჭ)=\\text{const}$ ⇒ $a_ჭ=\\frac{a_{1x}+a_{2x}}2$.<br><br>$a_{1x}=-a_1$ (მარცხნივ), $a_{2x}=a_2$ ⇒ $a_ჭ=\\frac{a_2-a_1}2>0$ — მარჯვნივ.<br><br>მესამე ძელაკი ჭოჭონაქის ღერძზეა მიბმული და მასთან ერთად მოძრაობს.<br><br><strong>პასუხი:</strong> ა) მარჯვნივ, $\\dfrac{a_2 - a_1}{2}$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "თუ გლუვ დახრილ სიბრტყეზე ფუძიდან $4$ მ/წმ საწყისი სიჩქარით ასრიალებულმა ძელაკმა $2{,}5$ მ-ის გავლის შემდეგ დაიწყო ჩამოსრიალება, მაშინ სიბრტყის დახრის კუთხის სინუსია",
    options: ["$0{,}16$", "$0{,}24$", "$0{,}32$", "$0{,}4$", "$0{,}48$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $v_0=4$ მ/წმ, $s=2{,}5$ მ, სიბრტყე გლუვია<br><strong>საძიებელია:</strong> $\\sin\\alpha$<br><br>ასვლისას $a=g\\sin\\alpha$; გაჩერებამდე $v_0^2=2as$.<br><br>$16=2\\cdot10\\sin\\alpha\\cdot2{,}5$ ⇒ $\\sin\\alpha=0{,}32$.<br><br><strong>პასუხი:</strong> გ) $0{,}32$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "თუ დახრილ სიბრტყეზე, რომლის სიმაღლეა $3d$, ხოლო ფუძე $4d$, მოსრიალებს ძელაკი $0{,}4g$ აჩქარებით, მაშინ ძელაკსა და სიბრტყეს შორის ხახუნის კოეფიციენტია:",
    options: ["$0{,}2$", "$0{,}25$", "$0{,}3$", "$0{,}4$", "$0{,}5$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $h=3d$, ფუძე $4d$, $a=0{,}4g$<br><strong>საძიებელია:</strong> $\\mu$<br><br>სიგრძე $5d$ ⇒ $\\sin\\alpha=0{,}6$, $\\cos\\alpha=0{,}8$.<br><br>$a=g(\\sin\\alpha-\\mu\\cos\\alpha)$ ⇒ $0{,}4=0{,}6-0{,}8\\mu$ ⇒ $\\mu=0{,}25$.<br><br><strong>პასუხი:</strong> ბ) $0{,}25$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-4.webp",
    question: "თუ ჰორიზონტალურ ზედაპირზე საათის ისრის მიმართულებით წრეწირზე მბრუნავი სხეული თანდათან მუხრუჭდება ხახუნის ძალების მოქმედებით (სურ. 4), მაშინ $A$ წერტილში სხეულის აჩქარებას გამოსახავს ვექტორი:",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 1,
    solution: "საათის ისრის მიმართულებით ბრუნვისას $A$-ში სიჩქარე ქვევითაა მიმართული (ვექტორი $5$).<br><br>დამუხრუჭებისას მხები აჩქარება სიჩქარის საწინააღმდეგოა (ზევით), ცენტრისკენული — ცენტრისკენ (მარცხნივ). ჯამი მათ შორისაა — ვექტორი $2$.<br><br><strong>პასუხი:</strong> ბ) $2$",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "თუ $48$ მეტრი სიგრძის მეტროს ესკალატორს მასზე მდგომი მგზავრი აჰყავს $1$ წთ-ში, მაშინ მგზავრი რომ $0{,}4$ წთ-ში ამოვიდეს, საჭიროა მან იმოძრაოს ესკალატორის მიმართ",
    options: ["$0{,}8$ მ/წმ სიჩქარით ქვევით", "$0{,}8$ მ/წმ სიჩქარით ზევით", "$1{,}2$ მ/წმ სიჩქარით ქვევით", "$1{,}2$ მ/წმ სიჩქარით ზევით", "$0{,}4$ მ/წმ სიჩქარით ზევით"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $l=48$ მ, $t_1=1$ წთ $=60$ წმ, $t_2=0{,}4$ წთ $=24$ წმ<br><strong>საძიებელია:</strong> $v$<br><br>ესკალატორის სიჩქარე: $u=\\frac{48}{60}=0{,}8$ მ/წმ. საჭირო სიჩქარე მიწის მიმართ: $\\frac{48}{24}=2$ მ/წმ.<br><br>ესკალატორის მიმართ: $v=2-0{,}8=1{,}2$ მ/წმ, ზევით.<br><br><strong>პასუხი:</strong> დ) $1{,}2$ მ/წმ სიჩქარით ზევით",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "საათის წუთების მაჩვენებელი ისარი $1{,}5$-ჯერ გრძელია საათების მაჩვენებელ ისარზე. რამდენჯერ აღემატება წუთების მაჩვენებელი ისრის ბოლო წერტილის წირითი სიჩქარე საათების მაჩვენებელი ისრის ბოლო წერტილის წირით სიჩქარეს?",
    options: ["$9$-ჯერ", "$18$-ჯერ", "$24$-ჯერ", "$36$-ჯერ", "$72$-ჯერ"],
    correct: 1,
    solution: "წუთების ისარი ბრუნს $1$ სთ-ში აკეთებს, საათებისა — $12$ სთ-ში ⇒ $\\frac{\\omega_წ}{\\omega_ს}=12$.<br><br>$v=\\omega R$ ⇒ $\\frac{v_წ}{v_ს}=12\\cdot1{,}5=18$.<br><br><strong>პასუხი:</strong> ბ) $18$-ჯერ",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 13
  {
    question: "ორი ნივთიერი წერტილი მოდულით მუდმივი სიჩქარით მოძრაობს ორჯერ განსხვავებული რადიუსის წრეწირებზე, $R_1 = 2R_2$. განსაზღვრეთ, რისი ტოლია პირველის აჩქარების მოდულის შეფარდება მეორის აჩქარების მოდულთან ($a_1/a_2$), შესაბამისად, როცა ტოლია სხეულების ბრუნვის პერიოდები და როცა ტოლია წირითი სიჩქარეები.",
    options: ["$1/2$ და $2$", "$1/4$ და $4$", "$2$ და $1/4$", "$2$ და $1/2$", "$4$ და $1/4$"],
    correct: 3,
    solution: "ტოლი პერიოდებისას $a=\\omega^2R\\sim R$ ⇒ $\\frac{a_1}{a_2}=2$.<br><br>ტოლი წირითი სიჩქარეებისას $a=\\frac{v^2}R\\sim\\frac1R$ ⇒ $\\frac{a_1}{a_2}=\\frac12$.<br><br><strong>პასუხი:</strong> დ) $2$ და $1/2$",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 14
  {
    question: "როდესაც მოტორიზებული ქვეითი ჯარის კოლონა $1200$ მ-ზეა გაჭიმული და მოძრაობს $10$ მ/წმ სიჩქარით, მაშინ კოლონის ბოლოდან თავისკენ $15$ მ/წმ სიჩქარით მოძრავი მოტოციკლი კოლონის თავში მივა",
    options: ["$48$ წმ-ში", "$80$ წმ-ში", "$120$ წმ-ში", "$40$ წმ-ში", "$240$ წმ-ში"],
    correct: 4,
    solution: "კოლონის მიმართ მოტოციკლის სიჩქარეა $15-10=5$ მ/წმ.<br><br>$t=\\frac{1200}{5}=240$ წმ.<br><br><strong>პასუხი:</strong> ე) $240$ წმ-ში",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 15
  {
    question: "თუ სხეულის სიჩქარის გეგმილი დროის მიხედვით იცვლება $V_x = 12 - 4t$ (SI-ში) კანონით, მაშინ $4$ წმ-ში სხეულის გადაადგილების მოდულია",
    options: ["$20$ მ", "$16$ მ", "$32$ მ", "$80$ მ", "$18$ მ"],
    correct: 1,
    solution: "$v_0=12$ მ/წმ, $a=-4$ მ/წმ$^2$ ⇒ $x=12t-2t^2$.<br><br>$t=4$ წმ-ზე $x=48-32=16$ მ.<br><br><strong>პასუხი:</strong> ბ) $16$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "თუ სხეულის სიჩქარის გეგმილი დროის მიხედვით იცვლება $V_x = 12 - 4t$ (SI-ში) კანონით, მაშინ $4$ წმ-ში სხეულის საშუალო სიჩქარეა",
    options: ["$5$ მ/წმ", "$6$ მ/წმ", "$8$ მ/წმ", "$20$ მ/წმ", "$4{,}5$ მ/წმ"],
    correct: 0,
    solution: "სხეული $t=3$ წმ-ზე ჩერდება: ამ დრომდე გადის $12\\cdot3-2\\cdot9=18$ მ, შემდეგ $1$ წმ-ში უკან ბრუნდება $\\frac{4\\cdot1^2}{2}=2$ მ-ით.<br><br>გავლილი მანძილი $20$ მ ⇒ $v_{საშ}=\\frac{20}{4}=5$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $5$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel","average-speed"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-5.webp",
    question: "$m_1 = 2m$ მასის სხეული ჭერზე ძაფითაა დაკიდებული. მასზე მიმაგრებულია მსუბუქი ზამბარა, რომელზედაც ჩამოკიდებულია $m_2 = m$ მასის სხეული (სურ. 5). სხეულები უძრავია. ძაფი გადაწვეს. უშუალოდ ძაფის გადაწვის მომენტში პირველი და მეორე სხეულების აჩქარებებია:",
    options: ["$a_1 = g,\\ a_2 = 0$", "$a_1 = \\dfrac{3g}{2},\\ a_2 = \\dfrac{g}{2}$", "$a_1 = \\dfrac{3g}{2},\\ a_2 = 0$", "$a_1 = 2g,\\ a_2 = g$", "$a_1 = 2g,\\ a_2 = \\dfrac{g}{2}$"],
    correct: 2,
    solution: "წონასწორობისას ზამბარა $m_2$-ის წონით ($mg$) არის გაჭიმული; გადაწვის მომენტში მისი გაჭიმულობა ჯერ არ შეცვლილა.<br><br>$m_2$-ზე ისევ $mg-mg=0$ ⇒ $a_2=0$.<br><br>$m_1$-ზე: $2mg+mg=2ma_1$ ⇒ $a_1=\\frac{3g}2$.<br><br><strong>პასუხი:</strong> გ) $a_1 = \\dfrac{3g}{2},\\ a_2 = 0$",
    tags: [],
    area: "mechanics",
    topics: ["newton-2","elastic-force"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 18
  {
    question: "$20$ მ სიმაღლიდან ჰორიზონტალურად გასროლილი $1$ კგ მასის სხეულის ტრაექტორია აღიწერება $y = 20 - 0{,}05x^2$ განტოლებით (SI-ში). საწყის წერტილში $x = 0$. ჰაერის წინააღმდეგობას არ ვითვალისწინებთ. სხეულის საწყისი კინეტიკური ენერგიაა",
    options: ["$0{,}5$ ჯ", "$50$ ჯ", "$2$ ჯ", "$12{,}5$ ჯ", "$200$ ჯ"],
    correct: 1,
    solution: "ჰორიზონტალური სროლისას $y=h-\\frac{gx^2}{2v_0^2}$.<br><br>$\\frac{g}{2v_0^2}=0{,}05$ ⇒ $v_0^2=\\frac{10}{0{,}1}=100$.<br><br>$E_k=\\frac{mv_0^2}2=\\frac{1\\cdot100}2=50$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $50$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["horizontal-launch","kinetic-potential"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "რისი ტოლია ჰორიზონტისადმი $60^\\circ$ კუთხით $\\vec{V_0}$ სიჩქარით გასროლილი $m$ მასის სხეულის მაქსიმალური პოტენციური ენერგია? ჰაერის წინააღმდეგობა უგულებელყავით. გასროლის წერტილი ნულოვან დონეზეა.",
    options: ["$\\dfrac{3mV_0^2}{8}$", "$\\dfrac{mV_0^2}{2}$", "$\\dfrac{3mV_0}{8}$", "$\\dfrac{mV_0^2}{4}$", "$mV_0^2$"],
    correct: 0,
    solution: "უმაღლეს წერტილში რჩება მხოლოდ ჰორიზონტალური სიჩქარე $V_0\\cos60^\\circ$; ვერტიკალური მდგენელის ენერგია პოტენციურ ენერგიად გადაიქცა.<br><br>$E_p=\\frac{m(V_0\\sin60^\\circ)^2}2=\\frac{m\\cdot\\frac34V_0^2}{2}=\\frac{3mV_0^2}8$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{3mV_0^2}{8}$",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch","kinetic-potential"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 20
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-6.webp",
    question: "ორი სხეული ერთდროულად გაისროლეს ერთი და იმავე ადგილიდან $25$ მ/წმ სიჩქარით, ერთი ვერტიკალურად ზევით, მეორე კი ჰორიზონტისადმი $30^\\circ$ კუთხით (სურ. 6). განსაზღვრეთ მანძილი სხეულებს შორის გასროლიდან $2$ წამის შემდეგ. ჰაერის წინააღმდეგობის ძალა არ გაითვალისწინოთ.",
    options: ["$25$ მ", "$37{,}5$ მ", "$45$ მ", "$50$ მ", "$75$ მ"],
    correct: 3,
    solution: "ორივე სხეულს ერთნაირი აჩქარება $\\vec g$ აქვს, ამიტომ ერთმანეთის მიმართ ისინი თანაბრად მოძრაობენ საწყისი სიჩქარეების სხვაობით.<br><br>სიჩქარეებს შორის კუთხე $90^\\circ-30^\\circ=60^\\circ$, მოდულები ტოლია ⇒ ტოლგვერდა სამკუთხედი: $|\\Delta\\vec v|=25$ მ/წმ.<br><br>$d=25\\cdot2=50$ მ.<br><br><strong>პასუხი:</strong> დ) $50$ მ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch","relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 21
  {
    question: "$\\alpha$ კუთხით დახრილ სიბრტყეზე გარკვეული საწყისი სიჩქარით ასრიალებულმა ძელაკმა ჩამოსრიალებას $2$-ჯერ მეტი დრო მოანდომა, ვიდრე ასრიალებას. განსაზღვრეთ ხახუნის კოეფიციენტი ძელაკსა და დახრილ სიბრტყეს შორის.",
    options: ["$0{,}2\\operatorname{tg}\\alpha$", "$0{,}25\\operatorname{tg}\\alpha$", "$0{,}4\\operatorname{tg}\\alpha$", "$0{,}5\\operatorname{tg}\\alpha$", "$0{,}6\\operatorname{tg}\\alpha$"],
    correct: 4,
    solution: "ასვლისას $a_1=g(\\sin\\alpha+\\mu\\cos\\alpha)$, ჩამოსვლისას $a_2=g(\\sin\\alpha-\\mu\\cos\\alpha)$.<br><br>მანძილი ერთია: $a_1t_1^2=a_2t_2^2$, $t_2=2t_1$ ⇒ $a_1=4a_2$.<br><br>$\\sin\\alpha+\\mu\\cos\\alpha=4\\sin\\alpha-4\\mu\\cos\\alpha$ ⇒ $\\mu=0{,}6\\,\\mathrm{tg}\\,\\alpha$.<br><br><strong>პასუხი:</strong> ე) $0{,}6\\operatorname{tg}\\alpha$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "ექვსი ხოჭო ყოველ მომენტში $v$ სიჩქარით მიხოხავს საათის ისრის მოძრაობის მიმართულებით მყოფი მეზობლისაკენ. საწყის მომენტში ისინი იმყოფებიან $a$ გვერდიანი წესიერი ექვსკუთხედის წვეროებში. რა მანძილს გაივლის თითოეული ხოჭო შეხვედრამდე? $a$ გაცილებით მეტია ხოჭოების ზომებთან შედარებით.",
    options: ["$a$", "$2a$", "$3a$", "$4a$", "$6a$"],
    correct: 1,
    solution: "სიმეტრიის გამო ხოჭოები ყოველთვის წესიერი ექვსკუთხედის წვეროებში რჩება.<br><br>მეზობლისკენ მიმავალი ხოჭოს სიჩქარეა $v$, მეზობლის სიჩქარის გეგმილი მათ შემაერთებელ წრფეზე — $v\\cos60^\\circ=\\frac v2$ (მისგან შორდება).<br><br>დაახლოების სიჩქარე $v-\\frac v2=\\frac v2$ ⇒ შეხვედრამდე $t=\\frac{a}{v/2}=\\frac{2a}v$, გავლილი მანძილი $vt=2a$.<br><br><strong>პასუხი:</strong> ბ) $2a$",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "ნივთიერი წერტილი მოძრაობს წრეწირზე $\\omega$ კუთხური სიჩქარით (რად/წმ-ში). მან დაიწყო დამუხრუჭება $\\varepsilon$ კუთხური აჩქარებით (რად/წმ$^2$-ში). რამდენ ბრუნს გააკეთებს სხეული გაჩერებამდე?",
    options: ["$\\omega^2/4\\pi\\varepsilon$", "$\\omega^2/2\\pi\\varepsilon$", "$\\omega^2/\\pi\\varepsilon$", "$\\omega^2/2\\varepsilon$", "$\\omega^2/\\varepsilon$"],
    correct: 0,
    solution: "თანაბრად შენელებული ბრუნვისას $\\omega^2=2\\varepsilon\\varphi$ ⇒ $\\varphi=\\frac{\\omega^2}{2\\varepsilon}$.<br><br>ბრუნთა რიცხვი: $N=\\frac\\varphi{2\\pi}=\\frac{\\omega^2}{4\\pi\\varepsilon}$.<br><br><strong>პასუხი:</strong> ა) $\\omega^2/4\\pi\\varepsilon$",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "თავდაპირველად უძრავმა ნივთიერმა წერტილმა მუდმივი კუთხური აჩქარებით დაიწყო მოძრაობა წრეწირზე. განსაზღვრეთ სხეულის სიჩქარისა და აჩქარების ვექტორებს შორის კუთხე მოძრაობის დაწყებიდან ნახევარი ბრუნის ბოლოს.",
    options: ["$\\operatorname{tg}\\alpha = \\pi/2$", "$\\operatorname{tg}\\alpha = 2$", "$\\operatorname{tg}\\alpha = 4$", "$\\operatorname{tg}\\alpha = 2\\pi$", "$\\operatorname{tg}\\alpha = 4\\pi$"],
    correct: 3,
    solution: "ნახევარი ბრუნისას $\\varphi=\\pi$: $\\omega^2=2\\varepsilon\\pi$.<br><br>მხები აჩქარება $a_\\tau=\\varepsilon R$, ნორმალური $a_n=\\omega^2R=2\\pi\\varepsilon R$.<br><br>სიჩქარე მხების გასწვრივაა: $\\mathrm{tg}\\,\\alpha=\\frac{a_n}{a_\\tau}=2\\pi$.<br><br><strong>პასუხი:</strong> დ) $\\operatorname{tg}\\alpha = 2\\pi$",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-9/images/2019-20-q2-7.webp",
    question: "სურ. 7-ზე გამოსახულია $V$ სიჩქარით მიმავალი მანქანის საბურავი მასში ჩაჭედილი $a$ კენჭით გარკვეულ მომენტში. განსაზღვრეთ კენჭის სიჩქარე ამ მომენტში. საბურავი მიგორავს გასრიალების გარეშე.",
    options: ["$V/3$", "$V/\\sqrt{3}$", "$V$", "$V\\sqrt{3}$", "$3V$"],
    correct: 2,
    solution: "უსრიალოდ გორვისას ბორბალი ყოველ მომენტში ბრუნავს მიწასთან შეხების $P$ წერტილის გარშემო $\\omega=\\frac VR$ კუთხური სიჩქარით.<br><br>კენჭის რადიუსი ცენტრიდან ვერტიკალთან (ქვევით) $60^\\circ$-იან კუთხეს ადგენს ($150^\\circ-90^\\circ$) ⇒ $P$-დან კენჭამდე მანძილი $2R\\sin30^\\circ=R$.<br><br>$v=\\omega R=V$.<br><br><strong>პასუხი:</strong> გ) $V$",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform","relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  }
];
