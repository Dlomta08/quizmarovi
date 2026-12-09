const quizData = [
  // #1
  {
    question: "დადებითი წერტილოვანი მუხტის ველში $A$ წერტილიდან $B$ წერტილში გადაადგილებისას ველის დაძაბულობის მოდული შემცირდა $64\\%$-ით. რამდენი პროცენტით შემცირდა ველის პოტენციალი?",
    options: ["$20\\%$-ით", "$36\\%$-ით", "$40\\%$-ით", "$64\\%$-ით", "$80\\%$-ით"],
    correct: 2,
    solution: "$E\\sim\\frac1{r^2}$: $\\frac{E_B}{E_A}=0{,}36$ ⇒ $\\frac{r_A}{r_B}=0{,}6$.<br><br>$\\varphi\\sim\\frac1r$: $\\frac{\\varphi_B}{\\varphi_A}=0{,}6$ — პოტენციალი $40\\%$-ით შემცირდა.<br><br><strong>პასუხი:</strong> გ) $40\\%$-ით",
    tags: [],
    area: "electricity",
    topics: ["field-strength","potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #2
  {
    question: "სფერული ფორმის ვერცხლისწყლის დამუხტული მცირე წვეთის პოტენციალი $2$ვ-ია და ელექტროტევადობაა $C_1$, ხოლო $27$ ასეთივე წვეთის გაერთიანებით მიღებული წვეთის პოტენციალი $18$ვ-ია და ელექტროტევადობა $C_2$. იპოვეთ $\\frac{C_2}{C_1}$. პოტენციალი ნულის ტოლად უსასრულობაში ჩათვალეთ.",
    options: ["$2$", "$3$", "$9$", "$27$", "$81$"],
    correct: 1,
    solution: "$27$ წვეთის მოცულობა $27$-ჯერ მეტია, ამიტომ რადიუსი $3$-ჯერ მეტია.<br><br>სფეროს ტევადობა $C=4\\pi\\varepsilon_0R\\sim R$: $\\frac{C_2}{C_1}=3$ (პოტენციალების მონაცემი ამას ადასტურებს: $\\frac{27q/C_2}{q/C_1}=9$).<br><br><strong>პასუხი:</strong> ბ) $3$",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #3
  {
    question: "წესიერი ექვსკუთხედის წვეროებში განლაგებულია $5$ ცალი $20$ მკკ და $1$ ცალი $(-20)$ მკკ მუხტი. ურთიერთქმედების ძალის მოდული ნებისმიერ ორ უახლოეს მეზობელ მუხტს შორის არის $3$ მნ. იპოვეთ ამ მუხტების მიერ, ექვსკუთხედის ცენტრში შექმნილი ველის დაძაბულობის რიცხვითი მნიშვნელობა.",
    options: ["$60$ ვ/მ", "$90$ ვ/მ", "$100$ ვ/მ", "$120$ ვ/მ", "$300$ ვ/მ"],
    correct: 4,
    solution: "ექვსკუთხედის გვერდი ცენტრამდე მანძილის ტოლია: $\\frac{kq^2}{a^2}=3\\cdot10^{-3}$ ნ ⇒ $\\frac{kq}{a^2}=\\frac{3\\cdot10^{-3}}{20\\cdot10^{-6}}=150$ ვ/მ.<br><br>მოპირდაპირე ტოლი მუხტების ველები ცენტრში ერთმანეთს აბათილებს. რჩება $-q$ და მის მოპირდაპირე $+q$: ორივეს ველი $-q$-სკენაა.<br><br>$E=2\\cdot150=300$ ვ/მ.<br><br><strong>პასუხი:</strong> ე) $300$ ვ/მ",
    tags: [],
    area: "electricity",
    topics: ["superposition","coulomb"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #4
  {
    question: "უსასრულოდ გრძელი, თხელკედლიანი $r$ რადიუსიანი ცილინდრის ზედაპირი თანაბრადაა დამუხტული $\\sigma$ მუხტის ზედაპირული სიმკვრივით. იპოვეთ ამ ცილინდრის მიერ მისი ღერძიდან $R>r$ მანძილით დაშორებულ წერტილში შექმნილი ველის დაძაბულობის მოდული.",
    options: ["$\\frac{\\sigma r}{\\varepsilon_0 R}$", "$\\frac{\\sigma r}{2\\pi\\varepsilon_0 R}$", "$\\frac{\\sigma}{2\\pi\\varepsilon_0 R}$", "$\\frac{\\sigma r}{2\\pi\\varepsilon_0 (R-r)}$", "$\\frac{\\sigma r}{\\varepsilon_0 (R-r)}$"],
    correct: 0,
    solution: "გაუსის თეორემა $R$ რადიუსისა და $l$ სიგრძის ცილინდრისთვის: $E\\cdot2\\pi Rl=\\frac{\\sigma\\cdot2\\pi rl}{\\varepsilon_0}$.<br><br>$E=\\frac{\\sigma r}{\\varepsilon_0R}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{\\sigma r}{\\varepsilon_0 R}$",
    tags: [],
    area: "electricity",
    topics: ["gauss"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #5
  {
    task:"$AB =$ $4\\sqrt{3}$ მ სიგრძის მონაკვეთის ბოლოებში დამაგრებულ $+q$ და $-q$ მუხტებს შორის ელექტრული მიზიდულობის ძალის მოდული $F$-ის ტოლია. მუხტების შემაერთებელი მონაკვეთის შუამართობზე, მონაკვეთის შუაწერტილიდან $x$ მანძილზე მოთავსებულია მესამე $+q$ მუხტი. მესამე მუხტზე მოქმედი ძალების ტოლქმედის მოდული $F$-ის ტოლია. ამ პირობის მიხედვით უპასუხეთ $5-6$ კითხვებს:",
    question: "იპოვეთ $x$",
    options: ["$\\sqrt{3}$ მ", "$2$ მ", "$2\\sqrt{3}$ მ", "$6$ მ", "$4\\sqrt{3}$ მ"],
    correct: 3,
    solution: "$F=\\frac{kq^2}{48}$ ($AB^2=48$). მესამე მუხტი თითოეულიდან $d=\\sqrt{12+x^2}$-ზეა.<br><br>განზიდვისა და მიზიდვის ძალების ტოლქმედი $AB$-ს პარალელურია: $2\\frac{kq^2}{d^2}\\cdot\\frac{2\\sqrt3}{d}=\\frac{kq^2}{48}$ ⇒ $d^3=192\\sqrt3=(4\\sqrt3)^3$.<br><br>$d^2=48$, $x^2=36$, $x=6$ მ.<br><br><strong>პასუხი:</strong> დ) $6$ მ",
    tags: [],
    area: "electricity",
    topics: ["superposition","coulomb"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #6
  {
    question: "რა მინიმალური მუშაობა უნდა შევასრულოთ იმისათვის, რომ მესამე მუხტი მივიტანოთ $AB$ მონაკვეთის შუაწერტილში?",
    options: ["$0$", "$2F$", "$3F$", "$2\\sqrt{3}F$", "$4\\sqrt{3}F$"],
    correct: 0,
    solution: "$+q$ და $-q$ მუხტების შუამართობის ყველა წერტილის პოტენციალი ნულია: $\\frac{kq}{d}-\\frac{kq}{d}=0$.<br><br>მუხტი ეკვიპოტენციურ წირზე გადაადგილდება, ამიტომ მუშაობა $0$-ია.<br><br><strong>პასუხი:</strong> ა) $0$",
    tags: [],
    area: "electricity",
    topics: ["field-work","potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #7
  {
    question: "ურთიერთგადამფარავი ფართობის შეუცვლელად, ბრტყელი ჰაერიანი კონდენსატორის ფირფიტებს შორის მანძილი $2$-ჯერ გაზარდეს, ისე რომ კონდენსატორი მიერთებული იყო მუდმივი $U$ ძაბვის ქსელთან. თავდაპირველად ფირფიტებს შორის ელეტრული ველის დაძაბულობა იყო $E$, ხოლო კონდენსატორის მუხტი იყო $q$. მანძილის შეცვლის გამო ფირფიტებს შორის ელექტრული ველის დაძაბულობა გახდა $nE$ ხოლო კონდენსატორის მუხტი კი $mq$. იპოვეთ $m+n$.",
    options: ["$0{,}5$", "$1$", "$1{,}5$", "$2{,}5$", "$4$"],
    correct: 1,
    solution: "ძაბვა მუდმივია: $E=\\frac Ud$ — $2$-ჯერ მცირდება, $n=0{,}5$.<br><br>$C=\\frac{\\varepsilon_0S}{d}$ $2$-ჯერ მცირდება, $q=CU$ — $m=0{,}5$.<br><br>$m+n=1$.<br><br><strong>პასუხი:</strong> ბ) $1$",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #8
  {
    question: "$20$ სმ რადიუსის ლითონის ბურთულა დამუხტულია $50$ ვ პოტენციალამდე. რისი ტოლია პოტენციალთა სხვაობა ისეთ ორ წერტილს შორის, რომლებიც ბურთულას ცენტრიდან $10$სმ და $50$სმ მანძილებზე მდებარეობს? პოტენციალი უსასრულობაში ნულის ტოლად ითვლება.",
    options: ["$80$ ვ", "$192$ ვ", "$42$ ვ", "$70$ ვ", "$30$ ვ"],
    correct: 4,
    solution: "გამტარის შიგნით ($10$ სმ) პოტენციალი ზედაპირისას უდრის: $50$ ვ.<br><br>გარეთ $\\varphi\\sim\\frac1r$: $50$ სმ-ზე $\\varphi=50\\cdot\\frac{20}{50}=20$ ვ.<br><br>სხვაობა: $30$ ვ.<br><br><strong>პასუხი:</strong> ე) $30$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #9
  {
    question: "$50$ მკკ მუხტით დამუხტული მცირე ზომის ბურთულა, $200$ ვ/მ დაძაბულობის ერთგვაროვან ელექტრულ ველში ჯერ გადააადგილეს ძალწირების მიმართულებით $30$ სმ მანძილზე, ხოლო შემდეგ ძალწირების მართობულად $40$ სმ მანძილზე. იპოვეთ ამ პროცესში ელექტრული ველის მიერ ბურთულაზე შესრულებული მუშაობა.",
    options: ["$5$ მჯ", "$4$ მჯ", "$3$ მჯ", "$2$ მჯ", "$-5$ მჯ"],
    correct: 2,
    solution: "ძალწირების მართობულად გადაადგილებისას ველი მუშაობას არ ასრულებს.<br><br>$A=qEd=50\\cdot10^{-6}\\cdot200\\cdot0{,}3=3\\cdot10^{-3}$ ჯ $=3$ მჯ.<br><br><strong>პასუხი:</strong> გ) $3$ მჯ",
    tags: [],
    area: "electricity",
    topics: ["field-work"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #10
  {
    image: "physics-quizzes/class-10/images/image11.png",
    question: "წრედიდან გამორთული, ჰაერიანი ბრტყელი კონდენსატორის შემონაფენებს შორის შეიტანეს შემონაფენების ფართობის მქონე, $d$ სისქის და $\\varepsilon = 4$ შეღწევადობის მქონე დიელექტრიკის ფირფიტა. შემონაფენებს შორის მანძილია $L = 4d$. შემონაფენებს შორის ძაბვა დიელექტრიკის შეტანამდე იყო $64$ ვ. რისი ტოლი გახდა შემონაფენებს შორის ძაბვა დიელექტრიკის შეტანის შემდეგ?",
    options: ["$120$ ვ", "$90$ ვ", "$80$ ვ", "$45$ ვ", "$52$ ვ"],
    correct: 4,
    solution: "მუხტი მუდმივია, ამიტომ $E_0$ ჰაერში არ იცვლება; დიელექტრიკში ველი $4$-ჯერ სუსტია.<br><br>$U_0=E_0\\cdot4d=64$ ვ, $E_0d=16$ ვ.<br><br>$U=E_0\\cdot3d+\\frac{E_0}{4}d=48+4=52$ ვ.<br><br><strong>პასუხი:</strong> ე) $52$ ვ",
    tags: [],
    area: "electricity",
    topics: ["dielectrics","capacitance"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #11
  {
    question: "$0{,}2$ფ ელექტროტევადობის კონდენსატორი დამუხტულია $6$ვ ძაბვამდე. მას პარალელურად მიუერთეს $0{,}4$ფ ელექტროტევადობის დაუმუხტავი კონდენსატორი. რისი ტოლია ამ ორი კონდენსატორისაგან შედგენილი სისტემის ენერგია?",
    options: ["$1{,}2$ ჯ", "$0{,}6$ ჯ", "$1{,}8$ ჯ", "$0{,}9$ ჯ", "$3{,}6$ ჯ"],
    correct: 0,
    solution: "$q=0{,}2\\cdot6=1{,}2$ კ — მუხტი ინახება. პარალელურად $C=0{,}6$ ფ.<br><br>$W=\\frac{q^2}{2C}=\\frac{1{,}44}{1{,}2}=1{,}2$ ჯ.<br><br><strong>პასუხი:</strong> ა) $1{,}2$ ჯ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #12
  {
    image: "physics-quizzes/class-10/images/image12.png",
    task:"კონდენსატორები $AB$ ძაბვის ქსელში ისეა ჩართული როგორც სურათზეა გამოსახული. ჩათვალეთ, რომ ვოლტმეტრი იდეალურია და უჩვენებს $10$ ვ ძაბვას. კონდენსატორების ტევადობები ნახაზზეა ნაჩვენები, ჩათვალეთ რომ $C=10$ ნფ. მოცემული პირობის მიხედვით უპასუხეთ $12-14$ კითხვებს:",
    question: "იპოვეთ ამ წრედის სრული ტევადობა.",
    options: ["$35$ ნფ", "$55$ ნფ", "$140$ ნფ", "$170$ ნფ", "$70$ ნფ"],
    correct: 1,
    solution: "ზედა შტო: $\\frac1{C_1}=\\frac1{2C}+\\frac1{3C}+\\frac1{6C}=\\frac1C$ — $C_1=C$. შუა: $C$ და $C$ მიმდევრობით — $\\frac C2$. ქვედა: $4C$.<br><br>შტოები პარალელურია: $C+\\frac C2+4C=5{,}5C=55$ ნფ.<br><br><strong>პასუხი:</strong> ბ) $55$ ნფ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #13
  {
    image: "physics-quizzes/class-10/images/image12.png",
    question: "იპოვეთ $4C$ ტევადობის მქონე კონდენსატორის მუხტი.",
    options: ["$220$ ნკ", "$440$ ნკ", "$120$ ნკ", "$880$ ნკ", "$480$ ნკ"],
    correct: 4,
    solution: "ვოლტმეტრი ჩართულია $2C$ და $3C$ კონდენსატორების წყვილზე: $q\\left(\\frac1{2C}+\\frac1{3C}\\right)=\\frac{5q}{6C}=10$ ვ ⇒ $q=12C=120$ ნკ.<br><br>$U_{AB}=\\frac{q}{C_1}=\\frac{120}{10}=12$ ვ.<br><br>$q_4=4C\\cdot U_{AB}=40\\cdot12=480$ ნკ.<br><br><strong>პასუხი:</strong> ე) $480$ ნკ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #14
  {
    image: "physics-quizzes/class-10/images/image12.png",
    question: "იპოვეთ ერთ-ერთი $C$ ტევადობის მქონე კონდენსატორის ელექტრული ველის ენერგია.",
    options: ["$60$ ნჯ", "$121$ ნჯ", "$180$ ნჯ", "$240$ ნჯ", "$605$ ნჯ"],
    correct: 2,
    solution: "$U_{AB}=12$ ვ (წინა ამოცანიდან). შუა შტოს ორ ტოლ $C$-ზე თითო $6$ ვ-ია.<br><br>$W=\\frac{CU^2}{2}=\\frac{10\\cdot36}{2}=180$ ნჯ.<br><br><strong>პასუხი:</strong> გ) $180$ ნჯ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #15
  {
    image: "physics-quizzes/class-10/images/image13.png",
    question: "სურათზე გამოსახულ წრედის უბანზე $R$ წინაღობის გამტარში დენის ძალაა $6$ა. განსაზღვრეთ სრული დენის ძალა $AB$ უბანზე.",
    options: ["$36$ ა", "$27$ ა", "$20$ ა", "$11$ ა", "$9$ ა"],
    correct: 3,
    solution: "პარალელურ შტოებზე ძაბვა ერთია: $U=6R$.<br><br>$I=\\frac{6R}{R}+\\frac{6R}{2R}+\\frac{6R}{3R}=6+3+2=11$ ა.<br><br><strong>პასუხი:</strong> დ) $11$ ა",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #16
  {
    image: "physics-quizzes/class-10/images/image14.png",
    task:"სურათზე გამოსახულია $5$ ცალი ერთნაირი $7$ ომის მქონე რეზისტორისგან შექმნილი წრედი. წრედში ჩართული იდეალური ამპერმეტრის ჩვენება არის $2$ა. ამ პირობის მიხედვით უპასუხეთ $16-19$ კითხვებს:",
    question: "იპოვეთ $№5$ რეზისტორში $5$ წამში გასული მუხტი.",
    options: ["$20$ კ", "$10$ კ", "$5$ კ", "$0{,}8$ კ", "$0{,}4$ კ"],
    correct: 0,
    solution: "$3$ და $4$ პარალელურია და ერთნაირი: $I_3=I_4=2$ ა.<br><br>ორივე დენი $5$-ში გადის: $I_5=4$ ა, $q=I_5t=4\\cdot5=20$ კ.<br><br><strong>პასუხი:</strong> ა) $20$ კ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #17
  {
    image: "physics-quizzes/class-10/images/image14.png",
    question: "იპოვეთ წრედის სრული წინაღობა.",
    options: ["$6$ ომი", "$8$ ომი", "$21$ ომი", "$24$ ომი", "$35$ ომი"],
    correct: 0,
    solution: "ზედა შტო: $7+7=14$ ომი. ქვედა: $\\frac72+7=10{,}5$ ომი.<br><br>$R=\\frac{14\\cdot10{,}5}{24{,}5}=6$ ომი.<br><br><strong>პასუხი:</strong> ა) $6$ ომი",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #18
  {
    image: "physics-quizzes/class-10/images/image14.png",
    question: "იპოვეთ წრედზე მოდებული $U_{AB}$ ძაბვა.",
    options: ["$30$ ვ", "$42$ ვ", "$56$ ვ", "$70$ ვ", "$147$ ვ"],
    correct: 1,
    solution: "ქვედა შტოში დენი $4$ ა, წინაღობა $10{,}5$ ომი: $U_{AB}=42$ ვ.<br><br><strong>პასუხი:</strong> ბ) $42$ ვ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #19
  {
    image: "physics-quizzes/class-10/images/image14.png",
    question: "იპოვეთ $№1$ რეზისტორში გამოყოფილი სიმძლავრე.",
    options: ["$90$ ვტ", "$21$ ვტ", "$63$ ვტ", "$45$ ვტ", "$60$ ვტ"],
    correct: 2,
    solution: "ზედა შტოში: $I_1=\\frac{42}{14}=3$ ა.<br><br>$P_1=I_1^2R=9\\cdot7=63$ ვტ.<br><br><strong>პასუხი:</strong> გ) $63$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #20
  {
    question: "$U$ ძაბვაში ჩართვისას ერთი ნათურის მიერ განვითარებული სიმძლავრე არის $10$ ვტ, ხოლო ამავე ძაბვაში ცალკე ჩართული მეორე ნათურის მიერ განვითარებული სიმძლავრე არის $90$ ვტ. ეს ორი ნათურა შეაერთეს მიმდევრობით და ჩართეს $2U$ ძაბვის ქსელში, იპოვეთ ამ დროს მეორე ნათურის მიერ განვითარებული სიმძლავრე.",
    options: ["$0{,}9$ ვტ", "$100$ ვტ", "$22{,}5$ ვტ", "$50$ ვტ", "$3{,}6$ ვტ"],
    correct: 4,
    solution: "$R_1=\\frac{U^2}{10}$, $R_2=\\frac{U^2}{90}$.<br><br>მიმდევრობით $2U$-ზე: $I=\\frac{2U}{U^2/10+U^2/90}=\\frac{18}{U}$.<br><br>$P_2=I^2R_2=\\frac{324}{U^2}\\cdot\\frac{U^2}{90}=3{,}6$ ვტ.<br><br><strong>პასუხი:</strong> ე) $3{,}6$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #21
  {
    image: "physics-quizzes/class-10/images/image15.png",
    question: "სურათზე მოყვანილ წრედში $R_1 = 3$ ომი, $R_2 = 9$ ომი, $R_3 = R_4 = R_6 = 6$ ომი, $R_5 = 4$ ომი, ხოლო $R_x$ წინაღობა $0$-ის ტოლია. წრედი ჩართულია $U_{AB} = 12$ ვ ძაბვის ქსელში. იპოვეთ წრედზე გამოყოფილი სიმძლავრე.",
    options: ["$24$ ვტ", "$48$ ვტ", "$60$ ვტ", "$96$ ვტ", "$120$ ვტ"],
    correct: 1,
    solution: "$R_x=0$-ისას მთელი ქვედა სადენი $B$-ს უერთდება: $R_4$ — $A$-სა და $B$-ს შორის, $R_5$ — $R_1R_2$ კვანძსა და $B$-ს შორის, $R_6$ და $R_3$ — $R_2R_3$ კვანძსა და $B$-ს შორის.<br><br>$R_3\\parallel R_6=3$ ომი; $+R_2$: $12$ ომი; $\\parallel R_5$: $3$ ომი; $+R_1$: $6$ ომი; $\\parallel R_4$: $3$ ომი.<br><br>$P=\\frac{U^2}{R}=\\frac{144}{3}=48$ ვტ.<br><br><strong>პასუხი:</strong> ბ) $48$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","current-work-power"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #22
  {
    question: "თუ ბრტყელი დამუხტული ჰაერიანი კონდენსატორი გამორთულია დენის წყაროდან და მისი ენერგიაა $30$ ჯ, მაშინ ფირფიტებს შორის მანძილის $4$-ჯერ გადიდებისას შესრულებული მუშაობაა.",
    options: ["$7{,}5$ ჯ", "$10$ ჯ", "$60$ ჯ", "$90$ ჯ", "$120$ ჯ"],
    correct: 3,
    solution: "გამორთული კონდენსატორის მუხტი მუდმივია, $W=\\frac{q^2}{2C}$, ხოლო $C\\sim\\frac1d$ — ენერგია $4$-ჯერ იზრდება: $120$ ჯ.<br><br>გარე ძალების მუშაობა ენერგიის ზრდის ტოლია: $120-30=90$ ჯ.<br><br><strong>პასუხი:</strong> დ) $90$ ჯ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #23
  {
    question: "$L$ სიგრძის, ცილინდრული ფორმის, წრფივ მავთულში დენის ძალის სიმკვრივე არის $j$. მავთულის კუთრი წინაღობა არის $\\rho$. იპოვეთ ძაბვა ამ მავთულის ბოლოებზე.",
    options: ["$\\frac{\\rho j}{L}$", "$\\frac{\\rho L}{j}$", "$\\frac{j L}{\\rho}$", "$\\frac{L}{\\rho j}$", "$\\rho j L$"],
    correct: 4,
    solution: "$U=IR=jS\\cdot\\rho\\frac LS=\\rho jL$.<br><br><strong>პასუხი:</strong> ე) $\\rho j L$",
    tags: [],
    area: "electricity",
    topics: ["current-density","resistance"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #24
  {
    image: "physics-quizzes/class-10/images/image16.png",
    question: "$\\rho$ და $3\\rho$ კუთრიწინაღობის ნივთიერებების გამყოფი საზღვარი დამუხტულია დადებითი $\\sigma$ მუხტის ზედაპირული სიმკვრივით. დენის ძალის სიმკვრივე ნივთიერებების გამყოფი საზღვრის მართობულია. იპოვეთ დენის ძალის სიმკვრივე.",
    options: ["$\\frac{\\sigma}{2\\varepsilon_0\\rho}$ მიმართული მარჯვნივ", "$\\frac{\\sigma}{2\\varepsilon_0\\rho}$ მიმართული მარცხნივ", "$\\frac{\\sigma}{\\varepsilon_0\\rho}$ მიმართული მარჯვნივ", "$\\frac{\\sigma}{\\varepsilon_0\\rho}$ მიმართული მარცხნივ", "$0$"],
    correct: 0,
    solution: "დენის სიმკვრივე საზღვარზე უწყვეტია: $E_1=\\rho j$, $E_2=3\\rho j$.<br><br>გაუსის თეორემით საზღვარზე: $\\frac{\\sigma}{\\varepsilon_0}=E_2-E_1=2\\rho j$ (დენი მარჯვნივ, ანუ $\\rho$-დან $3\\rho$-კენ).<br><br>$j=\\frac{\\sigma}{2\\varepsilon_0\\rho}$, მიმართული მარჯვნივ.<br><br><strong>პასუხი:</strong> ა) $\\frac{\\sigma}{2\\varepsilon_0\\rho}$ მიმართული მარჯვნივ",
    tags: [],
    area: "electricity",
    topics: ["current-density","gauss"],
    grade: 10,
    difficulty: 3,
    type: ["formula","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #25
  {
    image: "physics-quizzes/class-10/images/image15.png",
    question: "სურათზე მოცემულია $6$ ცალი ერთნაირი $20$ ომის მქონე რეზისტორისაგან და ერთი $R_x$ რეოსტატისგან შედგენილი წრედი. რისი ტოლი უნდა იყოს რეოსტატის $R_x$ წინაღობა იმისათვის, რომ $R_5$ რეზისტორში დენმა არ გაიაროს.",
    options: ["$10$ ომი", "$15$ ომი", "$20$ ომი", "$30$ ომი", "არცერთი წინა პასუხი არაა სწორი"],
    correct: 3,
    solution: "$R_5$-ის ქვედა ბოლოს კვანძი $A$-ს $R_4$-ით უერთდება, $B$-ს — $R_x$-ით; ზედა ბოლოს კვანძი $A$-ს $R_1$-ით, $B$-ს — $R_2+R_3\\parallel R_6=20+10=30$ ომით.<br><br>$R_5$-ში დენი არ გადის, თუ ხიდი გაწონასწორებულია: $\\frac{R_4}{R_x}=\\frac{R_1}{30}$.<br><br>$R_x=30$ ომი.<br><br><strong>პასუხი:</strong> დ) $30$ ომი",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  }
];
