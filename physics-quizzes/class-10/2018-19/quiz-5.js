const quizData = [
  //1
  {
    question: "ლორენცის ძალის შესახებ მართებული მტკიცებაა:<br><br>$1$) ლორენცის ძალა $\\vec{B}$ ინდუქციის მაგნიტურ ველში $\\vec{v}$ სიჩქარით მოძრავ მუხტზე მოქმედი ძალაა.<br>$2$) ლორენცის ძალა ტოლია მუხტი გამრავლებული $\\vec{v}$ და $\\vec{B}$ ვექტორების ვექტორულ ნამრავლზე.<br>$3$) ლორენცის ძალა ტოლია მუხტი გამრავლებული $\\vec{v}$ და $\\vec{B}$ ვექტორების სკალარულ ნამრავლზე.<br>$4$) ლორენცის ძალა პარალელურია $\\vec{v}$ ვექტორის და მართობია $\\vec{B}$ ვექტორის.<br>$5$) ლორენცის ძალა მართობია როგორც $\\vec{v}$, ისე $\\vec{B}$ ვექტორის.<br>$6$) ლორენცის ძალა პარალელურია $\\vec{v}$ და $\\vec{B}$ ვექტორების.",
    options: ["$1$, $2$, $5$", "$1$, $2$, $6$", "$1$, $3$, $5$", "$1$, $3$, $6$", "$2$, $5$, $6$"],
    correct: 0,
    solution: "ლორენცის ძალა მაგნიტურ ველში მოძრავ მუხტზე მოქმედებს (1): $\\vec F=q\\,[\\vec v\\times\\vec B]$ — ვექტორული ნამრავლი (2), ამიტომ მართობულია როგორც $\\vec v$-ს, ისე $\\vec B$-ს (5).<br><br><strong>პასუხი:</strong> ა) $1$, $2$, $5$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "როდესაც ორ წრფივ პარალელურ დენიან გამტარში გადის მოდულით ტოლი და ერთი და იმავე მიმართულების დენი, მაშინ ამ დენების მიერ შექმნილი მაგნიტური ველის ინდუქცია გამტარებიდან ერთი და იმავე მანძილით დაშორებულ $O$ წერტილში სურათზე გამოსახულია (სურ. $1$)",
    image: "physics-quizzes/class-10/images/2018-19-q5-1.webp",
    options: ["$\\vec{A}$ ვექტორით", "$\\vec{B}$ ვექტორით", "$\\vec{C}$ ვექტორით", "$\\vec{D}$ ვექტორით", "$\\vec{E}$ ვექტორით"],
    correct: 0,
    solution: "ორივე გამტარში დენი ნახაზის სიბრტყისკენაა (ჩვენგან). თითოეული დენის ველი $O$-ში გამტარიდან $O$-მდე მონაკვეთის მართობულია და ბურღის წესით საათის ისრის მიმართულებით „ტრიალებს“.<br><br>მარცხენა გამტარის ველი $O$-ში ქვევით-მარჯვნივაა, მარჯვენასი — ზევით-მარჯვნივ. მოდულები ტოლია ⇒ ვერტიკალური მდგენელები ბათილდება, ჯამი მარჯვნივაა: $\\vec A$.<br><br><strong>პასუხი:</strong> ა) $\\vec{A}$ ვექტორით",
    tags: [],
    area: "magnetism",
    topics: ["field-straight"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  //3
  {
    question: "ინდუქციურობის ერთეული გამოსახული SI-ს ძირითადი ერთეულებით არის",
    options: ["$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^3}$", "$\\dfrac{\\text{ა}^2\\cdot\\text{წმ}^4}{\\text{კგ}\\cdot\\text{მ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^3}$"],
    correct: 1,
    solution: "$\\varepsilon=L\\frac{\\Delta I}{\\Delta t}$ ⇒ $[L]=\\frac{\\text{ვ}\\cdot\\text{წმ}}{\\text{ა}}$. ვოლტი $=\\frac{\\text{ჯ}}{\\text{კ}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{წმ}^2\\cdot\\text{ა}\\cdot\\text{წმ}}$.<br><br>$[L]=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^3}\\cdot\\frac{\\text{წმ}}{\\text{ა}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$",
    tags: [],
    area: "magnetism",
    topics: ["self-induction"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  //4
  {
    question: "თუ პირველი კოჭას ინდუქციურობა $2$-ჯერ მეტია მეორისაზე, ხოლო მასში გამავალი დენი $2$-ჯერ ნაკლები, მაშინ მისი მაგნიტური ველის ენერგიის შეფარდება მეორის ენერგიასთან არის",
    options: ["$2$", "$4$", "$1/2$", "$1/4$", "$1$"],
    correct: 2,
    solution: "$W=\\frac{LI^2}2$ ⇒ $\\frac{W_1}{W_2}=2\\cdot\\left(\\frac12\\right)^2=\\frac12$.<br><br><strong>პასუხი:</strong> გ) $1/2$",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //5
  {
    question: "ერთგვაროვან მაგნიტურ ველში ძალწირების მართობულად მოძრაობს ტოლი კინეტიკური ენერგიის მქონე პროტონი და $\\alpha$-ნაწილაკი. $\\alpha$-ნაწილაკს პროტონთან შედარებით ოთხჯერ მეტი მასა და ორჯერ მეტი მუხტი აქვს. პროტონი მოძრაობს $R$ რადიუსის წრეწირზე, ხოლო მისი ბრუნვის პერიოდია $T$. განსაზღვრეთ $\\alpha$-ნაწილაკის ტრაექტორიის რადიუსი და ბრუნვის პერიოდი.",
    options: ["$R$; $2T$", "$R$; $T/2$", "$2R$; $2T$", "$R/2$; $T$", "$2R$; $4T$"],
    correct: 0,
    solution: "$R=\\frac{mv}{qB}=\\frac{\\sqrt{2mE_k}}{qB}$: $\\alpha$-ნაწილაკისთვის $\\sqrt{4}=2$-ჯერ მეტი მრიცხველი და $2$-ჯერ მეტი მუხტი ⇒ რადიუსი იგივე $R$.<br><br>$T=\\frac{2\\pi m}{qB}$ ⇒ $\\frac42=2$-ჯერ მეტი: $2T$.<br><br><strong>პასუხი:</strong> ა) $R$; $2T$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //6
  {
    question: "ჰორიზონტალურ ზედაპირზე მოთავსებულ მაგიდაზე დგას ჭურჭელი, რომელშიც ასხია $h$ სიმაღლის წყალი (სურ. $2$). ფსკერიდან რა $x$ სიმაღლეზე უნდა გავუკეთოთ მცირე ნახვრეტი ჭურჭლის კედელს, რომ წყლის ჭავლი ჭურჭლიდან მაქსიმალური დაშორებით ესხმოდეს ზედაპირს?",
    image: "physics-quizzes/class-10/images/2018-19-q5-2.webp",
    options: ["$h/4$", "$h/3$", "$h/2$", "$2h/3$", "$3h/4$"],
    correct: 1,
    solution: "ნახვრეტიდან გამოსვლის სიჩქარე $v=\\sqrt{2g(h-x)}$; ჭავლი ჰორიზონტალურად ისროლება $x+\\frac h3$ სიმაღლიდან (მაგიდის სიმაღლე $\\frac h3$-ია).<br><br>ფრენის დრო $t=\\sqrt{\\frac{2(x+h/3)}g}$ ⇒ $L=vt=2\\sqrt{(h-x)\\left(x+\\frac h3\\right)}$.<br><br>ორი თანამამრავლის ჯამი მუდმივია ($\\frac{4h}3$), ამიტომ ნამრავლი მაქსიმალურია, როცა ისინი ტოლია: $h-x=x+\\frac h3$ ⇒ $x=\\frac h3$.<br><br><strong>პასუხი:</strong> ბ) $h/3$",
    tags: [],
    area: "mechanics",
    topics: ["bernoulli","horizontal-launch"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //7
  {
    question: "ორი წერტილოვანი მუხტის ვაკუუმიდან ნავთში ($\\varepsilon=2$) გადატანისას მათი ურთიერთქმედების ძალის მოდული რომ არ შეიცვალოს, საჭიროა, მუხტებს შორის მანძილი",
    options: ["$2$-ჯერ გავადიდოთ", "$2$-ჯერ შევამციროთ", "$\\sqrt{2}$-ჯერ გავადიდოთ", "$\\sqrt{2}$-ჯერ შევამციროთ", "არ შეიცვალოს"],
    correct: 3,
    solution: "გარემოში $F=\\frac{kq_1q_2}{\\varepsilon r^2}$. $\\varepsilon=2$-ისას ძალა რომ არ შეიცვალოს, $r^2$ $2$-ჯერ უნდა შემცირდეს ⇒ $r$ — $\\sqrt2$-ჯერ.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{2}$-ჯერ შევამციროთ",
    tags: [],
    area: "electricity",
    topics: ["coulomb","dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //8
  {
    question: "მიმდევრობით შეერთებული $A$ და $B$ ნათურებიდან $A$ ნათურამ $B$-ზე ორჯერ მეტი სიმძლავრე მოიხმარა. ამ ნათურების პარალელური შეერთებისას $A$ ნათურა",
    options: ["იმავე სიმძლავრეს მოიხმარს, რასაც $B$ ნათურა", "ისევ $B$-ზე ორჯერ მეტ სიმძლავრეს მოიხმარს", "$B$-ზე $4$-ჯერ მეტ სიმძლავრეს მოიხმარს", "$B$-ზე $4$-ჯერ ნაკლებ სიმძლავრეს მოიხმარს", "$B$-ზე ორჯერ ნაკლებ სიმძლავრეს მოიხმარს"],
    correct: 4,
    solution: "მიმდევრობით დენი საერთოა: $P=I^2R$ ⇒ $R_A=2R_B$.<br><br>პარალელურად ძაბვაა საერთო: $P=\\frac{U^2}R$ ⇒ $P_A=\\frac{P_B}2$.<br><br><strong>პასუხი:</strong> ე) $B$-ზე ორჯერ ნაკლებ სიმძლავრეს მოიხმარს",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //9
  {
    question: "რაღაც მანძილით დაშორებული $q$ და $-5q$ მუხტების ბურთულების შეხებისას და შემდეგ იმავე მანძილით დაშორებისას მათი ურთიერთქმედების ძალის მოდული",
    options: ["$1{,}25$-ჯერ გაიზარდა", "$1{,}25$-ჯერ შემცირდა", "$1{,}8$-ჯერ გაიზარდა", "$1{,}8$-ჯერ შემცირდა", "არ შეიცვალა"],
    correct: 1,
    solution: "შეხებისას ჯამური მუხტი $q-5q=-4q$ თანაბრად ნაწილდება: თითოეულზე $-2q$.<br><br>ადრე $F_1\\sim q\\cdot5q=5q^2$, შემდეგ $F_2\\sim2q\\cdot2q=4q^2$ ⇒ $\\frac{F_1}{F_2}=1{,}25$ — ძალა $1{,}25$-ჯერ შემცირდა.<br><br><strong>პასუხი:</strong> ბ) $1{,}25$-ჯერ შემცირდა",
    tags: [],
    area: "electricity",
    topics: ["coulomb","charge-conservation"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "თუ $20$ სმ რადიუსის გამტარი სფეროს ზედაპირის პოტენციალი $4$ ვ-ია, მაშინ სფეროს ცენტრიდან $10$ სმ-ით დაშორებული წერტილის პოტენციალია",
    options: ["$0$ ვ", "$1$ ვ", "$2$ ვ", "$4$ ვ", "$8$ ვ"],
    correct: 3,
    solution: "გამტარის შიგნით ველი არ არის, ამიტომ პოტენციალი მთელ მოცულობაში ზედაპირისას უდრის: $4$ ვ.<br><br><strong>პასუხი:</strong> დ) $4$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //11
  {
    question: "ელექტრული ველის ერთი წერტილიდან მეორეში $2$-ჯერ მეტი მუხტის გადატანისას ამ წერტილებს შორის ძაბვა",
    options: ["ორჯერ იზრდება", "ორჯერ მცირდება", "ოთხჯერ იზრდება", "ოთხჯერ მცირდება", "არ იცვლება"],
    correct: 4,
    solution: "ძაბვა $U=\\varphi_1-\\varphi_2$ ველის მახასიათებელია და გადატანილ მუხტზე არაა დამოკიდებული (მუშაობა $A=qU$ კი ორჯერ იზრდება).<br><br><strong>პასუხი:</strong> ე) არ იცვლება",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //12
  {
    question: "თუ ელექტრული ველი შექმნილია $A$ და $C$ წერტილებში მოთავსებული ტოლი წერტილოვანი მუხტებით და $A$ წერტილში მოთავსებული მუხტის მიერ შექმნილი ველის პოტენციალი $B$ წერტილში (სურ. $3$) არის $\\varphi$, მაშინ რეზულტატური ველის პოტენციალი $B$ წერტილში ტოლია",
    image: "physics-quizzes/class-10/images/2018-19-q5-3.webp",
    options: ["$\\dfrac{4}{3}\\varphi$", "$\\dfrac{9}{5}\\varphi$", "$\\dfrac{4}{5}\\varphi$", "$\\dfrac{9}{4}\\varphi$", "$\\dfrac{5}{3}\\varphi$"],
    correct: 1,
    solution: "$AB=4$ მ, $AC=3$ მ ⇒ $BC=5$ მ.<br><br>$\\varphi_A=\\frac{kq}4=\\varphi$, $\\varphi_C=\\frac{kq}5=\\frac45\\varphi$ ⇒ $\\varphi_B=\\varphi+\\frac45\\varphi=\\frac95\\varphi$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{9}{5}\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //13
  {
    question: "როცა დამუხტული ჰაერიანი ბრტყელი კონდენსატორი წრედიდანაა გამორთული, მაშინ შემონაფენებს შორის მანძილის $2$-ჯერ გადიდებით კონდენსატორის შემონაფენებს შორის ძაბვა",
    options: ["$2$-ჯერ იზრდება", "$2$-ჯერ მცირდება", "არ იცვლება", "$4$-ჯერ იზრდება", "$4$-ჯერ მცირდება"],
    correct: 0,
    solution: "გამორთულ კონდენსატორზე მუხტი $q$ მუდმივია. $C=\\frac{\\varepsilon_0S}d$ ⇒ $d$-ის გაორმაგებით $C$ $2$-ჯერ მცირდება.<br><br>$U=\\frac qC$ ⇒ ძაბვა $2$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ა) $2$-ჯერ იზრდება",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //14
  {
    question: "კონდენსატორის შემონაფენებზე ძაბვის ორჯერ გადიდებით მისი ენერგია",
    options: ["ორჯერ იზრდება", "ოთხჯერ იზრდება", "ორჯერ მცირდება", "ოთხჯერ მცირდება", "არ იცვლება"],
    correct: 1,
    solution: "$W=\\frac{CU^2}2$, $C$ არ იცვლება ⇒ ძაბვის გაორმაგებით ენერგია $4$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ბ) ოთხჯერ იზრდება",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //15
  {
    question: "$+q$ და $-q$ მუხტების მიერ შექმნილი ელექტრული ველის დაძაბულობის მიმართულებას $C$ წერტილში (სურ. $4$) გვიჩვენებს ისარი",
    image: "physics-quizzes/class-10/images/2018-19-q5-4.webp",
    options: ["$1$", "$2$", "$3$", "$4$", "$C$ წერტილში ელექტრული ველის დაძაბულობა ნულის ტოლია"],
    correct: 3,
    solution: "$C$ მონაკვეთის შუა მართობზეა. $+q$-ის ველი მისგან შორდება (ზევით-მარჯვნივ), $-q$-ისა მისკენაა (ქვევით-მარჯვნივ); მოდულები ტოლია.<br><br>ვერტიკალური მდგენელები ბათილდება, ჯამი მარჯვნივაა — ისარი $4$.<br><br><strong>პასუხი:</strong> დ) $4$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","superposition"],
    grade: 10,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //16
  {
    question: "დიდი ზომის ავზში ყოველ წამში ისხმება $2$ დმ$^3$ მოცულობის წყალი. ავზს ფსკერში აქვს $2$ სმ$^2$ ფართობის ნახვრეტი. იპოვეთ წყლის დამყარებული დონის სიმაღლე.",
    options: ["$5$ მ", "$4$ მ", "$3$ მ", "$2$ მ", "$1$ მ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $Q=2\\cdot10^{-3}$ მ$^3$/წმ, $S=2\\cdot10^{-4}$ მ$^2$<br><strong>საძიებელია:</strong> $h$<br><br>დამყარებულ რეჟიმში ნახვრეტიდან იმდენი გამოდის, რამდენიც ისხმება: $Q=Sv$ ⇒ $v=10$ მ/წმ.<br><br>ტორიჩელის ფორმულა $v=\\sqrt{2gh}$ ⇒ $h=\\frac{v^2}{2g}=\\frac{100}{20}=5$ მ.<br><br><strong>პასუხი:</strong> ა) $5$ მ",
    tags: [],
    area: "mechanics",
    topics: ["bernoulli"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //17
  {
    question: "თითოეული $m$ მასისა და $q$ მუხტის ორი ნაწილაკი ვაკუუმში ერთმანეთისაგან $d$ მანძილით არის დაშორებული. საწყის მომენტში ნაწილაკები უძრავია. ელექტრული ურთიერთგანზიდვის გამო ნაწილაკები ამოძრავდება. კულონის მუდმივაა $k$. ერთმანეთის მიმართ ნაწილაკების მაქსიმალური სიჩქარე ხდება",
    options: ["$\\dfrac{q}{d}\\sqrt{\\dfrac{k}{m}}$", "$\\dfrac{q}{d}\\sqrt{\\dfrac{2k}{m}}$", "$q\\sqrt{\\dfrac{2k}{md}}$", "$q\\sqrt{\\dfrac{k}{md}}$", "$2q\\sqrt{\\dfrac{k}{md}}$"],
    correct: 4,
    solution: "იმპულსის მუდმივობით ნაწილაკები ტოლი $v$ სიჩქარით საპირისპიროდ მოძრაობს. უდიდესი სიჩქარე დიდ მანძილზეა, როცა მთელი პოტენციალური ენერგია კინეტიკურად იქცა:<br><br>$\\frac{kq^2}d=2\\cdot\\frac{mv^2}2$ ⇒ $v=q\\sqrt{\\frac k{md}}$.<br><br>ფარდობითი სიჩქარე $2v=2q\\sqrt{\\frac k{md}}$.<br><br><strong>პასუხი:</strong> ე) $2q\\sqrt{\\dfrac{k}{md}}$",
    tags: [],
    area: "electricity",
    topics: ["charge-energy","momentum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //18
  {
    question: "თუ $C$ ტევადობის ბრტყელი ჰაერიანი კონდენსატორი ჩართულია მუდმივი $U$ ძაბვის დენის წყაროსთან, მაშინ ფირფიტებს შორის სივრცის $\\varepsilon$ დიელექტრიკული შეღწევადობის დიელექტრიკით შევსებისას დენის წყაროში გამავალი მუხტია",
    options: ["$\\varepsilon CU$", "$CU$", "$\\dfrac{CU}{\\varepsilon}$", "$(\\varepsilon-1)CU$", "$0$"],
    correct: 3,
    solution: "წყაროსთან ჩართულ კონდენსატორზე ძაბვა $U$ მუდმივია. დიელექტრიკით შევსებისას ტევადობა $\\varepsilon C$ ხდება.<br><br>მუხტი $CU$-დან $\\varepsilon CU$-მდე იზრდება ⇒ წყაროში გაივლის $\\Delta q=(\\varepsilon-1)CU$.<br><br><strong>პასუხი:</strong> დ) $(\\varepsilon-1)CU$",
    tags: [],
    area: "electricity",
    topics: ["capacitance","dielectrics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "როდესაც $C$ ტევადობის დაუმუხტავ კონდენსატორს პარალელურად მიუერთეს $q$ მუხტით დამუხტული იმავე ტევადობის კონდენსატორი, წონასწორობის დამყარების შემდეგ მიღებული სისტემის ელექტრული ენერგიაა",
    options: ["$\\dfrac{q^2}{2C}$", "$\\dfrac{q^2}{4C}$", "$\\dfrac{q^2}{C}$", "$0$", "$\\dfrac{q^2}{8C}$"],
    correct: 1,
    solution: "პარალელურად შეერთებისას მუხტი $q$ ინახება, ტევადობა $2C$ ხდება.<br><br>$W=\\frac{q^2}{2\\cdot2C}=\\frac{q^2}{4C}$ (საწყისი $\\frac{q^2}{2C}$-ის ნახევარი გადანაწილებისას სითბოდ იქცა).<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{q^2}{4C}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits","capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //20
  {
    question: "გამტარის ბოლოებზე ძაბვის ორჯერ გადიდებით ამ გამტარის წინაღობა",
    options: ["ორჯერ იზრდება", "ორჯერ მცირდება", "არ იცვლება", "ოთხჯერ იზრდება", "ოთხჯერ მცირდება"],
    correct: 2,
    solution: "წინაღობა გამტარის მასალასა და ზომებზეა დამოკიდებული ($R=\\rho\\frac lS$), არა ძაბვაზე: ძაბვის გაორმაგებით დენიც ორმაგდება, $R=\\frac UI$ კი იგივე რჩება.<br><br><strong>პასუხი:</strong> გ) არ იცვლება",
    tags: [],
    area: "electricity",
    topics: ["resistance","ohm-section"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //21
  {
    question: "თუ სფერული ფორმის ვერცხლისწყლის დამუხტული მცირე წვეთის პოტენციალია $\\varphi$, მაშინ $64$ ასეთი წვეთის გაერთიანებით მიღებული სფერული წვეთის პოტენციალი იქნება",
    options: ["$\\varphi$", "$2\\varphi$", "$4\\varphi$", "$8\\varphi$", "$16\\varphi$"],
    correct: 4,
    solution: "მოცულობა $64$-ჯერ იზრდება ⇒ რადიუსი $\\sqrt[3]{64}=4$-ჯერ; მუხტი $64$-ჯერ.<br><br>$\\varphi=\\frac{kQ}R$ ⇒ $\\frac{64}4=16$-ჯერ იზრდება: $16\\varphi$.<br><br><strong>პასუხი:</strong> ე) $16\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //22
  {
    question: "როდესაც ელექტროლიტის ხსნარში გამავალი დენი $2$-ჯერ შეამცირეს, ელექტროლიზის ხანგრძლივობა კი $4$-ჯერ გაადიდეს, მაშინ კათოდზე გამოყოფილი ნივთიერების მასა",
    options: ["გაიზარდა $8$-ჯერ", "გაიზარდა $2$-ჯერ", "შემცირდა $8$-ჯერ", "შემცირდა $2$-ჯერ", "არ შეიცვალა"],
    correct: 1,
    solution: "ფარადეის კანონი: $m=kIt$ ⇒ $\\frac12\\cdot4=2$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ბ) გაიზარდა $2$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["current-liquid"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //23
  {
    question: "თუ ნეონის ნათურას ორ ელექტროდს შორის მანძილია $d$, ნეონის იონიზაციის ენერგიაა $E_0$, თავისუფალი განარბენი $\\lambda$, ელექტრონის მუხტის მოდული $e$, მაშინ ნეონის ნათურა აინთება როცა ელექტროდებს შორის ძაბვა გახდება",
    options: ["$\\dfrac{E_0\\lambda}{ed}$", "$\\dfrac{e\\lambda}{E_0d}$", "$\\dfrac{E_0e}{\\lambda d}$", "$\\dfrac{E_0d}{e\\lambda}$", "$\\dfrac{E_0\\lambda d}{e}$"],
    correct: 3,
    solution: "დამოუკიდებელი განმუხტვა (ნათურის ანთება) იწყება, როცა ელექტრონი თავისუფალ განარბენზე იმდენ ენერგიას იძენს, რომ ატომს აიონებს: $eE\\lambda=E_0$.<br><br>ველი ელექტროდებს შორის $E=\\frac Ud$ ⇒ $\\frac{eU\\lambda}d=E_0$ ⇒ $U=\\frac{E_0d}{e\\lambda}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{E_0d}{e\\lambda}$",
    tags: [],
    area: "electricity",
    topics: ["current-gas"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //24
  {
    question: "თუ ორი დენის წყარო, რომელთა ემ ძალა და შიგა წინაღობაა $\\varepsilon_1=5$ ვ, $r_1=1$ ომი, $\\varepsilon_2=3$ ვ, $r_2=2$ ომი, შეერთებულია პარალელურად (პლუსები ერთმანეთთან და მინუსები ერთმანეთთან), მაშინ მათ მომჭერებზე ძაბვაა",
    options: ["$5$ ვ", "$\\approx 4{,}3$ ვ", "$3$ ვ", "$\\approx 1{,}7$ ვ", "$1$ ვ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\varepsilon_1=5$ ვ, $r_1=1$ ომი, $\\varepsilon_2=3$ ვ, $r_2=2$ ომი<br><strong>საძიებელია:</strong> $U$<br><br>გარე დატვირთვის გარეშე ორივე წყაროში ერთი დენი წრიულად გადის: $I=\\frac{\\varepsilon_1-\\varepsilon_2}{r_1+r_2}=\\frac23$ ა.<br><br>$U=\\varepsilon_1-Ir_1=5-\\frac23\\approx4{,}3$ ვ (შემოწმება: $\\varepsilon_2+Ir_2=3+\\frac43\\approx4{,}3$ ვ).<br><br><strong>პასუხი:</strong> ბ) $\\approx 4{,}3$ ვ",
    tags: [],
    area: "electricity",
    topics: ["kirchhoff","emf-full-circuit"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //25
  {
    question: "მე-$5$ სურათზე გამოსახულ იდეალურ ამპერმეტრში გამავალი დენია",
    image: "physics-quizzes/class-10/images/2018-19-q5-5.webp",
    options: ["$0$", "$0{,}5$ ა; მიმართულია $B$-დან $C$-სკენ", "$0{,}5$ ა; მიმართულია $C$-დან $B$-სკენ", "$1$ ა; მიმართულია $B$-დან $C$-სკენ", "$1$ ა; მიმართულია $C$-დან $B$-სკენ"],
    correct: 3,
    solution: "იდეალური ამპერმეტრი $B$-სა და $C$-ს აერთებს: ზედა $2$ და $2$ ომი პარალელურია ($1$ ომი), ქვედა $3$ და $1{,}5$ ომიც ($1$ ომი) ⇒ $\\varphi_B=\\varphi_C=6$ ვ (ქვედა კვანძის მიმართ).<br><br>ზედა რეზისტორებიდან თითოეულში $\\frac62=3$ ა მოდის. $3$ ომიანიდან გადის $\\frac63=2$ ა, $1{,}5$ ომიანიდან — $4$ ა.<br><br>$B$ კვანძს $1$ ა რჩება, $C$-ს $1$ ა აკლია ⇒ ამპერმეტრში $1$ ა, $B$-დან $C$-სკენ.<br><br><strong>პასუხი:</strong> დ) $1$ ა; მიმართულია $B$-დან $C$-სკენ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","kirchhoff"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  }
];
