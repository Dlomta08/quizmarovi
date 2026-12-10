const quizData = [
  // #1
  {
    intro:"მუხტის მიერ შექმნილი ველის პოტენციალი მისგან უსასრულოდ დაშორებულ წერტილში ნულის ტოლად ჩათვალეთ.",
    question:"განსაზღვრეთ ცილინდრული ფორმის გამტარში გამავალი დენის ძალის სიმკვრივე, თუ მის ბოლოებზე მოსდეს $U$ ძაბვა. გამტარის კუთრი წინაღობაა $\\rho$, ხოლო სიგრძე კი $L$-ის ტოლია.",
    options: ["$\\frac{U\\rho}{L}$", "$\\frac{U}{\\rho L}$", "$\\frac{UL}{\\rho}$", "$\\frac{U\\rho}{2L}$", "$\\frac{2U}{\\rho L}$"],
    correct: 1,
    solution: "$I=\\frac UR$, $R=\\rho\\frac LS$ ⇒ $j=\\frac IS=\\frac{U}{\\rho L}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{U}{\\rho L}$",
    tags: [],
    area: "electricity",
    topics: ["current-density","ohm-section"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #2
  {
    question:"დენის სიმკვრივე $j$ ორი ნივთიერების გამყოფი სიბრტყის მართობულია, რომელთა კუთრი წინაღობებია $2\\rho$ და $\\rho$. იპოვეთ როგორ შეიცვლება სიბრტყის ზედაპირული მუხტის სიმკვრივე, თუ $2\\rho$ კუთრი წინაღობის ნივთიერებას $3\\rho$ კუთრი წინაღობის ნივთიერებით ჩავანაცვლებთ.",
    options: ["$2$-ჯერ გაიზრდება", "$1{,}5$-ჯერ შემცირდება", "$1{,}5$-ჯერ გაიზრდება", "$3$-ჯერ გაიზრდება", "არ შეიცვლება"],
    correct: 0,
    solution: "დენის სიმკვრივე ორივე გარემოში ერთნაირია, ველი კი $E=\\rho j$. გამყოფ სიბრტყეზე მუხტი ველების სხვაობას ქმნის: $\\sigma=\\varepsilon_0(E_1-E_2)=\\varepsilon_0j(\\rho_1-\\rho_2)$.<br><br>თავიდან $\\rho_1-\\rho_2=\\rho$, შემდეგ $3\\rho-\\rho=2\\rho$ — სიმკვრივე $2$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ა) $2$-ჯერ გაიზრდება",
    tags: [],
    area: "electricity",
    topics: ["current-density","gauss"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #3
  {
    question:"$L$ სიგრძის გვერდის მქონე $ABC$ ტოლგვერდა სამკუთხედის $A$ და $B$ წვეროებში მოთავსებულია ორი ერთნაირი წერტილოვანი $q$ მუხტის მქონე ნაწილაკი. განსაზღვრეთ რისი ტოლია ამ მუხტების მიერ $C$ წერტილში შექმნილი ველის დაძაბულობის მოდული.",
    options: [
      "$\\frac{kq}{L^2}$",
      "$\\frac{2\\sqrt{3}kq}{L^2}$",
      "$\\frac{\\sqrt{3}kq}{L^2}$",
      "$\\frac{\\sqrt{3}kq}{2L^2}$",
      "$\\frac{2kq}{L^2}$"
    ],
    correct: 2,
    solution: "თითოეული ველი $\\frac{kq}{L^2}$-ია და მათ შორის კუთხე $60^\\circ$-ია.<br><br>$E=2\\frac{kq}{L^2}\\cos30^\\circ=\\frac{\\sqrt3kq}{L^2}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{\\sqrt{3}kq}{L^2}$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["superposition"],
    tagsReviewed: false
  },

  // #4
  {
    question:"მავთულის წინაღობა $0^\\circ C$-ზე $R$-ის ტოლია. განსაზღვრეთ მისი წინაღობა $1000^\\circ C$-ზე, თუ წინაღობის ტემპერატურული კოეფიციენტია $\\alpha=0{,}002$ $K^{-1}$.",
    options: ["$1{,}2R$", "$2R$", "$3R$", "$1{,}002R$", "$4R$"],
    correct: 2,
    solution: "$R_t=R(1+\\alpha t)=R(1+0{,}002\\cdot1000)=3R$.<br><br><strong>პასუხი:</strong> გ) $3R$",
    tags: [],
    area: "electricity",
    topics: ["resistance-temp"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #5
  {
    taskCount: 4,
    task:"ბრტყელი დამუხტული კონდენსატორი გამორთეს ძაბვის წყაროდან. ამ მომენტისთვის კონდენსატორის ტევადობა, მუხტი, ენერგია და ფირფიტიტებს შორის ელექტრული დაძაბულობის მოდული შესაბამისად $C,$ $Q,$ $W$ და $E$ -ს აღმოჩნდა. კონდენსატორის ფირფიტებს შორის მანძილი $2$-ჯერ გაზარდეს. მოცემული პირობის მიხედვით უპასუხეთ $5-8$ კითხვებს",
    question:"განსაზღვრეთ კონდენსატორის ტევადობა.",
    options: ["$C$", "$2C$", "$0{,}5C$", "$4C$", "$0{,}25C$"],
    correct: 2,
    solution: "$C=\\frac{\\varepsilon_0S}{d}$ ⇒ $d$-ს $2$-ჯერ გაზრდისას $0{,}5C$.<br><br><strong>პასუხი:</strong> გ) $0{,}5C$",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #6
  {
    question:"განსაზღვრეთ კონდენსატორის მუხტი.",
    options: ["$Q$", "$2Q$", "$0{,}5Q$", "$4Q$", "$0{,}25Q$"],
    correct: 0,
    solution: "კონდენსატორი წყაროდან გამორთულია — მუხტი ვერსად გადის: $Q$ არ იცვლება.<br><br><strong>პასუხი:</strong> ა) $Q$",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // #7
  {
    question:"განსაზღვრეთ კონდენსატორის ენერგია.",
    options: ["$W$", "$2W$", "$0{,}5W$", "$4W$", "$0{,}25W$"],
    correct: 1,
    solution: "$W=\\frac{Q^2}{2C}$; $Q$ მუდმივია, $C$ ორჯერ მცირდება ⇒ $2W$.<br><br><strong>პასუხი:</strong> ბ) $2W$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #8
  {
    question:"განსაზღვრეთ კონდენსატორის ფირფიტებს შორის ელექტრული დაძაბულობის მოდული.",
    options: ["$E$", "$2E$", "$0{,}5E$", "$4E$", "$0{,}25E$"],
    correct: 0,
    solution: "$E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0S}$ — მუხტი და ფართობი არ იცვლება ⇒ $E$ იგივეა.<br><br><strong>პასუხი:</strong> ა) $E$",
    tags: [],
    area: "electricity",
    topics: ["capacitance","field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #9
  {
    image: "physics-quizzes/class-10/images/image25.webp",
    taskCount: 3,
    task:"სურათზე გამოსახულია კონდენსატორების ბატარეა, რომელიც მიერთებულია მუდმივ ძაბვასთან. თითოეულ კონდენსატორს აწერია შესაბამისი ელექტრული ტევადობა. ცნობილია, რომ $C$ ტევადობის მქონე კონდენსატორი დამუხტულია $Q$ მუხტით. მოცემული პირობის მიხედვით უპასუხეთ $9-11$ კითხვებს",
    question:"განსაზღვრეთ კონდენსატორების ბატარეის სრული ტევადობა.",
    options: ["$C$", "$2C$", "$12C$", "$\\frac{11C}{12}$", "$\\frac{12C}{11}$"],
    correct: 1,
    solution: "ზედა შტო: $\\frac1{C'}=\\frac1{2C}+\\frac1{3C}+\\frac1{6C}=\\frac1C$ ⇒ $C'=C$.<br><br>ქვედა $C$ პარალელურია: $C_ს=2C$.<br><br><strong>პასუხი:</strong> ბ) $2C$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },

  // #10
  {
   image: "physics-quizzes/class-10/images/image25.webp",
    question:"განსაზღვრეთ $2C$ ტევადობის კონდენსატორის მუხტი.",
    options: ["$Q$", "$2Q$", "$\\frac{Q}{2}$", "$\\frac{Q}{3}$", "$\\frac{Q}{4}$"],
    correct: 0,
    solution: "ქვედა $C$-ზე ძაბვა $U=\\frac QC$. ზედა შტოს ტევადობაც $C$-ია, ამიტომ მასზე იგივე მუხტია: მიმდევრობით ჩართულ ყველა კონდენსატორზე $Q$.<br><br><strong>პასუხი:</strong> ა) $Q$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #11
  {
    image: "physics-quizzes/class-10/images/image25.webp",
    question: "განსაზღვრეთ $3C$ ტევადობის კონდენსატორზე მოდებული ძაბვა.",
    options: [
      "$\\frac{2Q}{C}$",
      "$\\frac{2Q}{3C}$",
      "$\\frac{Q}{3C}$",
      "$\\frac{3Q}{2C}$",
      "$\\frac{Q}{C}$"
    ],
    correct: 2,
    solution: "$3C$-ზე მუხტი $Q$-ია ⇒ $U=\\frac{Q}{3C}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{Q}{3C}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #12
  {
    question: "როგორ შეიცვლება $S$ განივკვეთის ფართობის და $L$ სიგრძის მქონე ერთგვაროვანი მავთულის კუთრი წინაღობა,, თუ მისი გადადნობის შედეგად მივიღებთ $S/2$ ფართობის და $2L$ სიგრძის იგივე ტემპერატურის მქონე მავთულს?",
    options: ["$2$-ჯერ გაიზრდება", "$4$-ჯერ შემცირდება", "$4$-ჯერ გაიზრდება", "$2$-ჯერ შემცირდება", "არ შეიცვლება"],
    correct: 4,
    solution: "კუთრი წინაღობა ნივთიერებისა და ტემპერატურის თვისებაა — ფორმის შეცვლით არ იცვლება (იცვლება მხოლოდ $R$).<br><br><strong>პასუხი:</strong> ე) არ შეიცვლება",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // #13
  {
    question: "$C=20$ მკფ ტევადობის კონდენსატორზე მოდებული ძაბვის $2$-ჯერ გაზრდისას კონდენსატორის ენერგია $1{,}2$ ჯ-ით გაიზარდა. განსაზღვრეთ საწყისი ძაბვა.",
    options: ["$40000$ ვ", "$80$ ვ", "$40$ ვ", "$1000$ ვ", "$200$ ვ"],
    correct: 4,
    solution: "$\\Delta W=\\frac{C(4U^2-U^2)}{2}=1{,}5CU^2$ ⇒ $U^2=\\frac{1{,}2}{1{,}5\\cdot2\\cdot10^{-5}}=4\\cdot10^4$ ⇒ $U=200$ ვ.<br><br><strong>პასუხი:</strong> ე) $200$ ვ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #14
  {
    question: "მოცემულია ორი გამტარი სფერო რომელთა მუხტებია $q_1=Q$ და $q_2=3Q$, ხოლო რადიუსები კი შესაბამისად $R_1=2R$ და $R_2=R$. განსაზღვრეთ სფეროების ელექტროტევადობების შეფარდება $C_1/C_2$.",
    options: ["$\\frac{2}{3}$", "$\\frac{3}{2}$", "$\\frac{1}{3}$", "$\\frac{2}{1}$", "$\\frac{1}{6}$"],
    correct: 3,
    solution: "განმარტოებული სფეროს ტევადობა $C=\\frac Rk$ — მუხტზე არ არის დამოკიდებული: $\\frac{C_1}{C_2}=\\frac{2R}{R}=2$.<br><br><strong>პასუხი:</strong> დ) $\\frac{2}{1}$",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #15
  {
    image: "physics-quizzes/class-10/images/image26.webp",
    question:"ჰაერიან $C$ ტევადობის ბრტყელ კონდენსატორში, მისი შიდა სივრცის $2/3$ შეავსეს $\\varepsilon$ შეღწევადობის მქონე დიელექტრიკით, ისე როგორც სურათზეა ნაჩვენები. მისი სისქე ფირფიტებს შორის მანძილის ტოლია. განსაზღვრეთ როგორ შეიცვალა კონდენსატორის ტევადობა. ",
    options: [
      "$\\frac{2\\varepsilon+1}{3}C$",
      "$\\frac{2+\\varepsilon}{3}C$",
      "$\\frac{\\varepsilon+1}{6}C$",
      "$\\frac{2\\varepsilon+3}{3}C$",
      "$\\frac{2+\\varepsilon}{6}C$"
    ],
    correct: 0,
    solution: "კონდენსატორი ორი პარალელური ნაწილია: ფართობის $\\frac23$ დიელექტრიკით ($\\frac23\\varepsilon C$) და $\\frac13$ ჰაერით ($\\frac13C$).<br><br>$C'=\\frac{2\\varepsilon+1}{3}C$.<br><br><strong>პასუხი:</strong> ა) $\\frac{2\\varepsilon+1}{3}C$",
    tags: [],
    area: "electricity",
    topics: ["capacitance","dielectrics"],
    grade: 10,
    difficulty: 2,
    type: ["formula","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },

  // #16
  {
    question:"$S$ განივკვეთის მქონე გამტარში, სადაც თავისუფალი ელექტრონების კონცენტრაციაა $n$-ის ტოლია, მიედინება მუდმივი $I$ დენი. ელექტრონის მუხტის მოდულია $e$. განსაზღვრეთ ელექტრონების მიმართული მოძრაობის საშუალო სიჩქარე.",
    options: ["$neSI$", "$\\frac{ne}{SI}$", "$\\frac{I}{neS}$", "$\\frac{SI}{ne}$", "$\\frac{In}{Se}$"],
    correct: 2,
    solution: "$I=neSv$ ⇒ $v=\\frac{I}{neS}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{I}{neS}$",
    tags: [],
    area: "electricity",
    topics: ["current-density"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #17
  {
    image: "physics-quizzes/class-10/images/image27.webp",
    question:"$3C$ ტევადობის კონდენსატორი დამუხტულია $U$ ძაბვამდე, ხოლო $2C$ ტევადობის კონდენსატორი კი დაუმუხტავია. რისი ტოლი გახდება მუხტი $3C$ კონდენსატორზე $K$ ჩამრთველის ჩართვის შემდეგ?",
    options: ["$0{,}8CU$", "$1{,}2CU$", "$1{,}6CU$", "$1{,}8CU$", "$2{,}4CU$"],
    correct: 3,
    solution: "ჩართვის შემდეგ კონდენსატორები პარალელურადაა და მუხტი ნაწილდება: $q_{სრ}=3CU$, $U'=\\frac{3CU}{5C}=0{,}6U$.<br><br>$q_3=3C\\cdot0{,}6U=1{,}8CU$.<br><br><strong>პასუხი:</strong> დ) $1{,}8CU$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #18
  {
    question: "თუ სფერული ფორმის ვერცხლისწყლის, მცირე ზომის, დამუხტული წვეთის პოტენციალია $\\varphi$, მაშინ $8$ ასეთი წვეთის გაერთიანებით მიღებული წვეთის პოტენციალი იქნება:",
    options: ["$\\varphi$", "$2\\varphi$", "$4\\varphi$", "$8\\varphi$", "$16\\varphi$"],
    correct: 2,
    solution: "$8$ წვეთის მოცულობა $8$-ჯერ მეტია ⇒ რადიუსი $2r$, მუხტი $8q$.<br><br>$\\varphi'=\\frac{k\\cdot8q}{2r}=4\\varphi$.<br><br><strong>პასუხი:</strong> გ) $4\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #19
  {
    question: "თუ $20$ სმ რადიუსის გამტარი სფეროს ზედაპირის პოტენციალია $4$ ვ-ია, მაშინ სფეროს ცენტრიდან $5$ სმ მანძილით დაშორებულ წერტილში პოტენციალი იქნება?",
    options: ["$0$ ვ", "$1$ ვ", "$2$ ვ", "$3$ ვ", "$4$ ვ"],
    correct: 4,
    solution: "გამტარი სფეროს შიგნით ველი ნულია, ამიტომ პოტენციალი ზედაპირის პოტენციალის ტოლია: $4$ ვ.<br><br><strong>პასუხი:</strong> ე) $4$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // #20
  {
    question:"თითოეული მუხტის $4$-ჯერ შემცირებით, მათი ურთიერთქმედების ძალა არ შეიცვლება, თუ მუხტებს შორის მანძილს:",
    options: ["$16$-ჯერ შევამცირებთ", "$16$-ჯერ გავზრდით", "$2$-ჯერ შევამცირებთ", "$4$-ჯერ შევამცირებთ", "$4$-ჯერ გავზრდით"],
    correct: 3,
    solution: "$F\\sim\\frac{q_1q_2}{r^2}$: მუხტების ნამრავლი $16$-ჯერ მცირდება ⇒ $r^2$ $16$-ჯერ უნდა შემცირდეს, $r$ — $4$-ჯერ.<br><br><strong>პასუხი:</strong> დ) $4$-ჯერ შევამცირებთ",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // #21
  {
    question:"რადიუსთან შედარებით დიდი მანძილით დაშორებული $2q$ და $-4q$ მუხტების მქონე ლითონის ერთნაირი ბურთულების შეხებისა და შემდეგ იმავე მანძილით დაშორებისას მათი ურთიერთქმედების ძალის მოდული",
    options: ["$2$-ჯერ შემცირდება", "$4$-ჯერ შემცირდება", "$4$-ჯერ გაიზრდება", "$8$-ჯერ შემცირდება", "$8$-ჯერ გაიზრდება"],
    correct: 3,
    solution: "თავიდან $F\\sim8q^2$; შეხების შემდეგ თითოეულზე $\\frac{2q-4q}{2}=-q$: $F'\\sim q^2$ — $8$-ჯერ მცირდება.<br><br><strong>პასუხი:</strong> დ) $8$-ჯერ შემცირდება",
    tags: [],
    area: "electricity",
    topics: ["coulomb","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #22
  {
    question:"თუ $R$ რადიუსიანი სფეროს მუხტია $q$ და მისი ცენტრიდან $2R$ მანძილზე მოვათავსებთ $-2q$ წერტილოვან მუხტს, მაშინ სფეროს ცენტრის პოტენციალი:",
    options: ["არ შეიცვლება", "ორჯერ შემცირდება", "ნულის ტოლი გახდება", "სამჯერ გაიზრდება", "შეიცვლის ნიშანს"],
    correct: 2,
    solution: "სფეროს ცენტრში: $\\varphi=\\frac{kq}{R}+\\frac{k(-2q)}{2R}=0$.<br><br><strong>პასუხი:</strong> გ) ნულის ტოლი გახდება",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["superposition"],
    tagsReviewed: false
  },

  // #23
  {
    question:"პოტენციალის განზომილება (ვოლტი) გამოსახეთ $SI$ სისტემის ძირითადი ერთეულებით (მ, წმ, კგ, ა).",
    options: [
      "$\\frac{კგ\\cdot მ^2}{ა^2\\cdot წმ^3}$",
      "$\\frac{კგ}{ა\\cdot წმ^2}$",
      "$\\frac{კგ\\cdot მ^2}{ა^2\\cdot წმ^2}$",
      "$\\frac{კგ\\cdot მ^2}{ა\\cdot წმ^3}$",
      "$\\frac{კგ\\cdot მ^3}{ა^2\\cdot წმ^4}$"
    ],
    correct: 3,
    solution: "$1$ ვ $=\\frac{ჯ}{კ}=\\frac{კგ\\cdot მ^2\\cdot წმ^{-2}}{ა\\cdot წმ}=\\frac{კგ\\cdot მ^2}{ა\\cdot წმ^3}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{კგ\\cdot მ^2}{ა\\cdot წმ^3}$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },

  // #24
  {
    question:"$q$ მუხტით დამუხტული $R_1$ რადიუსის მეტალის ბირთვი მოათავსეს $R_2$ რადიუსის დაუმუხტავი სფერული გამტარის შიგნით. რისი ტოლი გახდება ბირთვის მუხტი შეერთების შემდეგ?",
    options: ["$0$", "$q$", "$q\\frac{R_2}{R_1}$", "$q\\frac{R_1}{R_2}$", "$q\\left(1-\\frac{R_1}{R_2}\\right)$"],
    correct: 0,
    solution: "შეერთებისას ბირთვი და სფერო ერთ გამტარად იქცევა; გამტარში მუხტი მხოლოდ გარე ზედაპირზეა — მთელი მუხტი გარე სფეროზე გადადის. ბირთვზე $0$ რჩება.<br><br><strong>პასუხი:</strong> ა) $0$",
    tags: [],
    area: "electricity",
    topics: ["potential","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // #25
  {
    image: "physics-quizzes/class-10/images/image28.webp",
    question: "განსაზღვრეთ სურათზე მოცემული წრედის სრული წინაღობა, თუ $R=3$ ომი.",
    options: ["$12$ ომი", "$14$ ომი", "$18$ ომი", "$21$ ომი", "$24$ ომი"],
    correct: 1,
    solution: "$2R\\parallel R=\\frac{2R}{3}=2$ ომი; $R_ს=2+4R=2+12=14$ ომი.<br><br><strong>პასუხი:</strong> ბ) $14$ ომი",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  }
];
