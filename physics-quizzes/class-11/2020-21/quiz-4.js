const quizData = [

  // 1
  {
    intro:"ავოგადროს რიცხვი - $N_A= 6{,}02 \\cdot 10^{23}$ მოლი$^{-1}$ <br><br> აირის უნივერსალური მუდმივა - $R= 8{,}31$ ჯ/მოლი $\\cdot K$",
    question: "განსაზღვრეთ $27^\\circ C$ ტემპერატურისა და $4,14 \\cdot 10^5პა$ წნევის $1მ^3$ აირში მოლეკულების რაოდენობა.",
    options: ["$\\approx 10^{23}$", "$\\approx 4 \\cdot 10^{24}$", "$\\approx 10^{26}$", "$\\approx 10^{27}$", "$\\approx 2 \\cdot 10^{25}$"],
    correct: 2,
    solution: "$p=nkT$, $k=\\frac{R}{N_A}\\approx1{,}38\\cdot10^{-23}$ ჯ/K ⇒ $N=\\frac{pV}{kT}=\\frac{4{,}14\\cdot10^5\\cdot1}{1{,}38\\cdot10^{-23}\\cdot300}=\\frac{4{,}14\\cdot10^5}{4{,}14\\cdot10^{-21}}=10^{26}$.<br><br><strong>პასუხი:</strong> გ) $\\approx 10^{26}$",
    tags: [],
    area: "thermal",
    topics: ["mkt-equation"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 2
  {
    image: "physics-quizzes/class-11/images/image26.webp",
    question: "სურათზე გამოსახულია იდეალური აირის $1-2-3-4-1$ ციკლური პროცესი. იპოვეთ რომელ წერტილს შეესაბამება აირის მაქსიმალური ტემპერატურა.",
    options: ["$1$", "$2$", "$3$", "$4$", "ყველა წერტილში ერთნაირია"],
    correct: 2,
    solution: "$T\\sim pV$. $pV$ ნამრავლი უდიდესია მე-$3$ წერტილში ($3p\\cdot2V$).<br><br><strong>პასუხი:</strong> გ) $3$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },

  // 3
  {
    question: "როდესაც მოცემული მასის იდეალური აირის აბსოლუტური ტემპერატურის $3$-ჯერ გადიდებით წნევა $50\\%$-ით იზრდება, მაშინ მისი მოცულობა:",
    options: ["მცირდება $2$-ჯერ", "მცირდება $\\frac{4}{3}$-ჯერ", "იზრდება $\\frac{4}{3}$-ჯერ", "იზრდება $2$-ჯერ", "იზრდება $\\frac{3}{2}$-ჯერ"],
    correct: 3,
    solution: "$V\\sim\\frac Tp$ ⇒ $\\frac{V_2}{V_1}=\\frac{3}{1{,}5}=2$ — მოცულობა $2$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> დ) იზრდება $2$-ჯერ",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // 4
  {
    question: "როდესაც გარკვეული მასის იდეალური აირი იზოთერმულად $2მ^3$-ით შეკუმშეს, მისი წნევა $3$-ჯერ გაიზარდა. განსაზღვრეთ აირის საწყისი მოცულობა.",
    options: ["$5მ^3$", "$4მ^3$", "$4{,}5მ^3$", "$3მ^3$", "$3{,}5მ^3$"],
    correct: 3,
    solution: "$pV_0=3p(V_0-2)$ ⇒ $V_0=3V_0-6$ ⇒ $V_0=3$ მ$^3$.<br><br><strong>პასუხი:</strong> დ) $3მ^3$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 5
  {
    question: "იდეალურ სითბურ ძრავში სახურებლის აბსოლუტური ტემპერატურა $4$-ჯერ მეტია, ვიდრე მაცივრის. იპოვეთ ძრავის მარგი ქმედების კოეფიციენტი.",
    options: ["$50\\%$", "$80\\%$", "$25\\%$", "$75\\%$", "$100\\%$"],
    correct: 3,
    solution: "$\\eta=1-\\frac{T_2}{T_1}=1-\\frac14=75\\%$.<br><br><strong>პასუხი:</strong> დ) $75\\%$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 6
  {
    question: "როდესაც მუდმივი მოცულობის პირობებში იდეალური აირი $6^\\circ C$-ით გაათბეს და მისი წნევა $2\\%$-ით გაიზარდა, მაშინ მისი საწყისი ტემპერატურა ყოფილა:",
    options: ["$12^\\circ C$", "$6^\\circ C$", "$27^\\circ C$", "$300^\\circ C$", "$120^\\circ C$"],
    correct: 2,
    solution: "იზოქორულად $\\frac{\\Delta p}{p}=\\frac{\\Delta T}{T}$ ⇒ $T=\\frac{6}{0{,}02}=300$ K $=27^\\circ$C.<br><br><strong>პასუხი:</strong> გ) $27^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 7
  {
    question: "აირის ადიაბატური გაფართოებისას:",
    options: ["წნევა არ იცვლება", "მუშაობა არ სრულდება", "ტემპერატურა მცირდება", "ტემპერატურა იზრდება", "ტემპერატურა მუდმივია"],
    correct: 2,
    solution: "ადიაბატურად $Q=0$ ⇒ $\\Delta U=-A$. გაფართოებისას აირი დადებით მუშაობას ასრულებს, შინაგანი ენერგია და ტემპერატურა მცირდება.<br><br><strong>პასუხი:</strong> გ) ტემპერატურა მცირდება",
    tags: [],
    area: "thermal",
    topics: ["adiabatic","first-law"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // 8
  {
    question: "განსაზღვრეთ იდეალური აირის შინაგანი ენერგიის ცვლილება, თუ ცნობილია, რომ მასზე $30კჯ$ სითბოს გადაცემისას მან $40კჯ$ მუშაობა შეასრულა.",
    options: ["$70კჯ$", "$50კჯ$", "$10კჯ$", "$-70კჯ$", "$-10კჯ$"],
    correct: 4,
    solution: "$\\Delta U=Q-A=30-40=-10$ კჯ.<br><br><strong>პასუხი:</strong> ე) $-10კჯ$",
    tags: [],
    area: "thermal",
    topics: ["first-law"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 9
  {
    question: "პირველი ჭურჭლის მოცულობაა $8ლ$, ხოლო მასში არსებული აირის წნევა კი $2P$. მეორე ჭურჭლის მოცულობაა $2ლ$ და მასში არსებული აირის წნევა კი $7P$. რა იქნება წნევა ჭურჭლებში, თუ მათ მცირე მოცულობის მილით შევაერთებთ. ჩათვალეთ, რომ ორივე ჭურჭელში ერთნაირი ტემპერატურა იყო და პროცესი იზოთერმულია.",
    options: ["$2P$", "$3P$", "$4P$", "$5P$", "$4{,}5P$"],
    correct: 1,
    solution: "$p(V_1+V_2)=p_1V_1+p_2V_2$ ⇒ $p=\\frac{2P\\cdot8+7P\\cdot2}{10}=3P$.<br><br><strong>პასუხი:</strong> ბ) $3P$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 10
  {
    question: "თუ ცნობილია აირის მოლური მასა $M$, აირის უნივერსალური მუდმივა $R$ და კუთრი სითბოტევადობა მუდმივი წნევისას $C_p$, მაშინ კუთრი სითბოტევადობა მუდმივი მოცულობისას $C_v$ არის:",
    options: ["$C_p + \\frac{R}{M}$", "$C_p - \\frac{M}{R}$", "$\\frac{R}{M} - C_p$", "$C_p R - M$", "$C_p - \\frac{R}{M}$"],
    correct: 4,
    solution: "მაიერის თანაფარდობა მოლური სითბოტევადობებისთვის $C_p-C_V=R$; კუთრისთვის — $M$-ზე გაყოფით: $c_V=c_p-\\frac RM$.<br><br><strong>პასუხი:</strong> ე) $C_p - \\frac{R}{M}$",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 11
  {
    question: "განსაზღვრეთ ორატომიანი იდეალური აირის შინაგანი ენერგია, თუ ის მოთავსებულია $V$ მოცულობის ჭურჭელში და ქმნის $P$ წნევას.",
    options: ["$PV$", "$1{,}5PV$", "$2PV$", "$2{,}5PV$", "$3PV$"],
    correct: 3,
    solution: "ორატომიანი აირისთვის $U=\\frac52\\nu RT=\\frac52PV=2{,}5PV$.<br><br><strong>პასუხი:</strong> დ) $2{,}5PV$",
    tags: [],
    area: "thermal",
    topics: ["first-law","mkt-equation"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 12
  {
    question: "იდეალური აირის წნევა $P$-ს ტოლია. ადიაბატური პროცესის დროს აირის მოცულობა $4$ ჯერ გაიზარდა. განსაზღვრეთ აირის საბოლოო წნევა. ჩათვალეთ, რომ ადიაბატის მაჩვენებლი $\\gamma = 1{,}5$.",
    options: ["$\\frac{P}{2}$", "$\\frac{P}{4}$", "$\\frac{P}{8}$", "$\\frac{P}{16}$", "$P^{1{,}5}$"],
    correct: 2,
    solution: "$PV^\\gamma=$ const ⇒ $P_2=P\\left(\\frac{V}{4V}\\right)^{1{,}5}=\\frac{P}{4^{1{,}5}}=\\frac P8$.<br><br><strong>პასუხი:</strong> გ) $\\frac{P}{8}$",
    tags: [],
    area: "thermal",
    topics: ["adiabatic"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 13
  {
    question: "გარკვეულ ტემპერატურაზე ჰაერში წყლის ორთქლის სიმკვრივე $12გ/მ^3$-ია, ფარდობითი ტენიანობა კი $75\\%$. განსაზღვრეთ ნაჯერი ორთქლის სიმკვრივე ამ ტემპერატურაზე.",
    options: ["$9გ/მ^3$", "$15გ/მ^3$", "$16გ/მ^3$", "$12გ/მ^3$", "$3გ/მ^3$"],
    correct: 2,
    solution: "$\\varphi=\\frac{\\rho}{\\rho_ნ}$ ⇒ $\\rho_ნ=\\frac{12}{0{,}75}=16$ გ/მ$^3$.<br><br><strong>პასუხი:</strong> გ) $16გ/მ^3$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 14
  {
    question: "ჰერმეტულად დახურულ ოთახში, რომლის ზომებია $5მ \\times 4მ \\times 3მ$, ჰაერის ტემპერატურა $14C$-ია, ფარდობითი ტენიანობა კი $25\\%$. რა მასის წყალი უნდა აორთქლდეს ოთახში, რომ წყლის ორთქლი ნაჯერი გახდეს. ნაჯერი ორთქლის სიმკვრივე $14C$-ზე $12გ/მ^3$-ის ტოლია.",
    options: ["$720გ$", "$320გ$", "$180გ$", "$540გ$", "$480გ$"],
    correct: 3,
    solution: "$V=60$ მ$^3$; ახლა $\\rho=0{,}25\\cdot12=3$ გ/მ$^3$, უნდა გახდეს $12$ გ/მ$^3$.<br><br>$\\Delta m=(12-3)\\cdot60=540$ გ.<br><br><strong>პასუხი:</strong> დ) $540გ$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 15
  {
    question: "ცილინდრულ $V$ მოცულობის ჭურჭელში დგუშის ქვეშ იმყოფება $\\rho$ სიმკვრივის წყლის ორთქლი, ამ დროს ჰაერის ტენიანობა $50\\%$-ია. განსაზღვრეთ რა მასის წყლის ორთქლი კონდენსირდება, თუ მოცულობას $5$-ჯერ შევამცირებთ. პროცესი იზოთერმულია.",
    options: ["$0{,}6\\rho V$", "$0{,}3\\rho V$", "$0{,}2\\rho V$", "$0{,}4\\rho V$", "$0{,}5\\rho V$"],
    correct: 0,
    solution: "$\\varphi=50\\%$ ⇒ $\\rho_ნ=2\\rho$. იზოთერმულად $5$-ჯერ შეკუმშვისას სიმკვრივე ნაჯერს ვერ გადააჭარბებს.<br><br>ბოლოს ორთქლის მასა $\\rho_ნ\\cdot\\frac V5=0{,}4\\rho V$; თავიდან $\\rho V$ იყო.<br><br>კონდენსირდა $\\rho V-0{,}4\\rho V=0{,}6\\rho V$.<br><br><strong>პასუხი:</strong> ა) $0{,}6\\rho V$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 16
  {
    image: "physics-quizzes/class-11/images/image27.webp",
    taskCount: 5,
    task:"$16-20$ ტესტები შეასრულეთ სურათზე გამოსახული ერთატომიანი იდეალური აირის $1-2-3-1$ ციკლური პროცესის მიხედვით. $V_0$ და $P_0$ მოცემული სიდიდეებია. $1$ მდგომარებაში აირის ტემპერატურა $T_0$-ის ტოლია.",
    question: "განსაზღვრეთ აირის აბსოლუტური ტემპერატურა მე-3 მდგომაროებაში.",
    options: ["$T_0$", "$2T_0$", "$3T_0$", "$9T_0$", "$12T_0$"],
    correct: 3,
    solution: "$T\\sim pV$: $1$-ში $p_0V_0$, $3$-ში $3p_0\\cdot3V_0=9p_0V_0$ ⇒ $T_3=9T_0$.<br><br><strong>პასუხი:</strong> დ) $9T_0$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },

  // 17
  {image: "physics-quizzes/class-11/images/image27.webp",
    question: "იპოვეთ ერთი ციკლის განმავლობაში აირის მიერ შესრულებული მუშაობა.",
    options: ["$0$", "$P_0V_0$", "$2P_0V_0$", "$4P_0V_0$", "$6P_0V_0$"],
    correct: 2,
    solution: "ციკლის მუშაობა ჩაკეტილი წირის ფართობია — მართკუთხა სამკუთხედი კათეტებით $2p_0$ და $2V_0$: $A=\\frac12\\cdot2p_0\\cdot2V_0=2p_0V_0$.<br><br><strong>პასუხი:</strong> გ) $2P_0V_0$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },

  // 18
  {image: "physics-quizzes/class-11/images/image27.webp",
    question: "იპოვეთ $1-2$ პროცესში მიღებული სითბოს რაოდენობა.",
    options: ["$2P_0V_0$", "$3P_0V_0$", "$1{,}5P_0V_0$", "$2{,}5P_0V_0$", "$6P_0V_0$"],
    correct: 1,
    solution: "$1\\to2$ იზოქორაა: $A=0$, $Q=\\Delta U=\\frac32V_0(3p_0-p_0)=3p_0V_0$.<br><br><strong>პასუხი:</strong> ბ) $3P_0V_0$",
    tags: [],
    area: "thermal",
    topics: ["first-law","gas-heat-capacity"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },

  // 19
  {image: "physics-quizzes/class-11/images/image27.webp",
    question: "იპოვეთ $2-3$ პროცესში მიღებული სითბოს რაოდენობა.",
    options: ["$6P_0V_0$", "$9P_0V_0$", "$15P_0V_0$", "$18P_0V_0$", "$20P_0V_0$"],
    correct: 2,
    solution: "$2\\to3$ იზობარაა: $Q=\\frac52p\\Delta V=\\frac52\\cdot3p_0\\cdot2V_0=15p_0V_0$.<br><br><strong>პასუხი:</strong> გ) $15P_0V_0$",
    tags: [],
    area: "thermal",
    topics: ["first-law","gas-heat-capacity"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },

  // 20
  {image: "physics-quizzes/class-11/images/image27.webp",
    question: "იპოვეთ ამ ციკლით მომუშავე სითბური ძრავის მარგი ქმედების კოეფიციენტი.",
    options: ["$\\frac{2}{15}$", "$\\frac{1}{9}$", "$\\frac{2}{7}$", "$\\frac{1}{6}$", "$\\frac{2}{3}$"],
    correct: 1,
    solution: "$3\\to1$ წრფე კოორდინატთა სათავეზე გადის ($p\\sim V$): აირი იკუმშება და ცივდება, მთელ ამ უბანზე სითბოს გასცემს. მიღებული სითბო $Q_1=3p_0V_0+15p_0V_0=18p_0V_0$.<br><br>$\\eta=\\frac{A}{Q_1}=\\frac{2}{18}=\\frac19$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{1}{9}$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 3,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },

  // 21
  {
    image: "physics-quizzes/class-11/images/image26.webp",
    question: "იპოვეთ სურათზე გამოსახული იდეალური აირის ციკლური $1-2-3-4-1$ პროცესის დროს შესრულებული მუშაობა.",
    options: ["$PV$", "$2PV$", "$3PV$", "$4PV$", "$6PV$"],
    correct: 1,
    solution: "ციკლის მუშაობა მართკუთხედის ფართობია: $A=(3p-p)(2V-V)=2pV$.<br><br><strong>პასუხი:</strong> ბ) $2PV$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 1,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },

  // 22
  {
    question: "იდეალურ აირს გადაეცა $20კჯ$ სითბოს რაოდენობა, რის შედეგადაც ის იზოთერმულად გაფართოვდა. იპოვეთ შინაგანი ენერგიის ცვლილება.",
    options: ["$20კჯ$", "$10კჯ$", "$15კჯ$", "$5კჯ$", "$0$"],
    correct: 4,
    solution: "იდეალური აირის შინაგანი ენერგია მხოლოდ ტემპერატურაზეა დამოკიდებული; იზოთერმულად $\\Delta U=0$ (მთელი სითბო მუშაობას ხმარდება).<br><br><strong>პასუხი:</strong> ე) $0$",
    tags: [],
    area: "thermal",
    topics: ["first-law"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // 23
  {
    question: "განსაზღვრეთ იდეალური აირის მოლების რაოდენობა, თუ ცნობილია, რომ მისი $100^\\circ C$-ით იზობარულად გაფართოებისას შესრულდა $415ჯ$ მუშაობა.",
    options: ["$\\approx 0{,}5$ მოლი", "$\\approx 0{,}2$ მოლი", "$\\approx 2$ მოლი", "$\\approx 1{,}3$ მოლი", "$\\approx 4{,}15$ მოლი"],
    correct: 0,
    solution: "$A=\\nu R\\Delta T$ ⇒ $\\nu=\\frac{415}{8{,}31\\cdot100}\\approx0{,}5$ მოლი.<br><br><strong>პასუხი:</strong> ა) $\\approx 0{,}5$ მოლი",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 24
  {
    question: "იპოვეთ რა სითბოს რაოდენობა უნდა გადავცეთ სამატომიან იდეალურ აირს, რომ მან იზობარულად გაფართოვებისას $20კჯ$ მუშაობა შეასრულოს.",
    options: ["$20კჯ$", "$40კჯ$", "$60კჯ$", "$80კჯ$", "$100კჯ$"],
    correct: 3,
    solution: "სამატომიანი (არაწრფივი) მოლეკულისთვის $U=3\\nu RT$. იზობარულად $A=\\nu R\\Delta T$, $\\Delta U=3\\nu R\\Delta T=3A$.<br><br>$Q=\\Delta U+A=4A=80$ კჯ.<br><br><strong>პასუხი:</strong> დ) $80კჯ$",
    tags: [],
    area: "thermal",
    topics: ["first-law","gas-heat-capacity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 25
  {
    question: "ორატომიან იდეალურ აირზე ატარებენ $P=aV$ $(a=const)$ პროცესს. იპოვეთ ამ პროცესისთვის აირის მოლური სითბოტევადობა. იდეალური აირის უნივერსალური მუდმივა $R$-ის ტოლია.",
    options: ["$R$", "$2R$", "$1{,}5R$", "$3R$", "$2{,}5R$"],
    correct: 3,
    solution: "$p=aV$ და $pV=\\nu RT$ ⇒ $aV^2=\\nu RT$. მუშაობა: $A=\\int aV\\,dV=\\frac a2\\Delta(V^2)=\\frac12\\nu R\\Delta T$.<br><br>$Q=\\Delta U+A=\\frac52\\nu R\\Delta T+\\frac12\\nu R\\Delta T=3\\nu R\\Delta T$ ⇒ $C=3R$.<br><br><strong>პასუხი:</strong> დ) $3R$",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity","first-law"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }

];