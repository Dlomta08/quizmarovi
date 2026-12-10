const quizData = [
  // 1
  {
    question: "განმხოლოებული ბურთულას რადიუსი და მუხტი ორ-ორჯერ გაადიდეს, რის შედეგადაც ბურთულას ელექტროტევადობა",
    options: ["გაიზარდა ორჯერ", "გაიზარდა ოთხჯერ", "არ შეიცვალა", "შემცირდა ორჯერ", "შემცირდა ოთხჯერ"],
    correct: 0,
    solution: "განმხოლოებული ბურთულის ტევადობა $C=4\\pi\\varepsilon_0R$ — დამოკიდებულია მხოლოდ რადიუსზე, მუხტზე არა. რადიუსი ორჯერ გაიზარდა ⇒ ტევადობაც.<br><br><strong>პასუხი:</strong> ა) გაიზარდა ორჯერ",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "$\\varphi$ პოტენციალამდე დამუხტული $R_1$ რადიუსის მეტალის ბირთვი მოათავსეს $R_2$ რადიუსის დაუმუხტავი სფერული გამტარის შიგნით. რისი ტოლი გახდა ბირთვის პოტენციალი სფეროსთან შეერთების შემდეგ?",
    options: ["$0$", "$\\varphi$", "$\\varphi\\dfrac{R_2}{R_1}$", "$\\varphi\\dfrac{R_1}{R_2}$", "$\\varphi\\left(1 - \\dfrac{R_1}{R_2}\\right)$"],
    correct: 3,
    solution: "ბირთვის მუხტი: $q=\\frac{\\varphi R_1}k$.<br><br>შეერთების შემდეგ მთელი მუხტი გარე სფეროს ზედაპირზე გადადის, ბირთვის პოტენციალი კი სფეროსას უდრის: $\\varphi'=k\\frac q{R_2}=\\varphi\\frac{R_1}{R_2}$.<br><br><strong>პასუხი:</strong> დ) $\\varphi\\dfrac{R_1}{R_2}$",
    tags: [],
    area: "electricity",
    topics: ["potential","capacitance"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "თუ ბრტყელი ჰაერიანი კონდენსატორი ჩართულია მუდმივი ძაბვის წრედში და მისი ენერგიაა $E_{\\text{ელ}}$, მაშინ კონდენსატორის ყველა გეომეტრიული ზომის $K$-ჯერ გადიდებისას მისი ენერგია გახდება",
    options: ["$K^2 E_{\\text{ელ}}$", "$\\dfrac{E_{\\text{ელ}}}{K}$", "$K E_{\\text{ელ}}$", "$E_{\\text{ელ}}$", "$(K - 1)E_{\\text{ელ}}$"],
    correct: 2,
    solution: "$C=\\frac{\\varepsilon_0S}d$: $S$ იზრდება $K^2$-ჯერ, $d$ — $K$-ჯერ ⇒ $C$ იზრდება $K$-ჯერ.<br><br>ძაბვა მუდმივია: $W=\\frac{CU^2}2$ ⇒ ენერგია $K$-ჯერ იზრდება: $KE_{ელ}$.<br><br><strong>პასუხი:</strong> გ) $K E_{\\text{ელ}}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","capacitance"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 4
  {
    question: "როდესაც $4$ მკფ ტევადობის კონდენსატორს პარალელურად მიუერთეს მეორე კონდენსატორი, ძაბვა კონდენსატორთა ბატარეაზე გახდა $100$ ვ, ხოლო ენერგია $2{,}5 \\cdot 10^{-2}$ ჯ. რისი ტოლია მეორე კონდენსატორის ელექტროტევადობა?",
    options: ["$0{,}5$ მკფ", "$1$ მკფ", "$1{,}5$ მკფ", "$2{,}0$ მკფ", "$4{,}0$ მკფ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $C_1=4$ მკფ, $U=100$ ვ, $W=2{,}5\\cdot10^{-2}$ ჯ<br><strong>საძიებელია:</strong> $C_2$<br><br>$W=\\frac{CU^2}2$ ⇒ $C=\\frac{2W}{U^2}=\\frac{5\\cdot10^{-2}}{10^4}=5\\cdot10^{-6}$ ფ $=5$ მკფ.<br><br>პარალელურად $C=C_1+C_2$ ⇒ $C_2=1$ მკფ.<br><br><strong>პასუხი:</strong> ბ) $1$ მკფ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","capacitor-circuits"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "$C$ ტევადობის ჰაერიანი კონდენსატორი შეავსეს $\\varepsilon = 6$ დიელექტრიკული შეღწევადობის დიელექტრიკით. რა ტევადობის კონდენსატორი უნდა მივუერთოთ მიმდევრობით მოცემულ კონდენსატორს, რომ მიღებული ბატარეის ელექტროტევადობა ისევ $C$ იყოს?",
    options: ["$6C$", "$3C$", "$2C$", "$1{,}2C$", "$1{,}5C$"],
    correct: 3,
    solution: "დიელექტრიკით ტევადობა $6C$ გახდა.<br><br>მიმდევრობით: $\\frac1C=\\frac1{6C}+\\frac1X$ ⇒ $\\frac1X=\\frac5{6C}$ ⇒ $X=1{,}2C$.<br><br><strong>პასუხი:</strong> დ) $1{,}2C$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits","dielectrics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "გამტარის სიგრძისა და განივკვეთის ფართობის ორ-ორჯერ გადიდებისას გამტარის წინაღობა და კუთრი წინაღობა შესაბამისად",
    options: ["ორჯერ იზრდება; ორჯერ იზრდება", "ორჯერ მცირდება; ორჯერ მცირდება", "არ იცვლება; არ იცვლება", "არ იცვლება; ორჯერ მცირდება", "ორჯერ მცირდება; არ იცვლება"],
    correct: 2,
    solution: "$R=\\rho\\frac lS$: $\\frac{2l}{2S}=\\frac lS$ ⇒ წინაღობა არ იცვლება. კუთრი წინაღობა ნივთიერების თვისებაა — არც ის იცვლება.<br><br><strong>პასუხი:</strong> გ) არ იცვლება; არ იცვლება",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "კუთრი წინაღობის ერთეული $SI$-ის ძირითადი ერთეულებით შემდეგნაირად გამოისახება",
    options: ["$\\text{კგ} \\cdot \\text{მ}^3 \\cdot \\text{ა}^{-2} \\cdot \\text{წმ}^{-3}$", "$\\text{კგ} \\cdot \\text{მ}^3 \\cdot \\text{ა}^{-2} \\cdot \\text{წმ}^{-4}$", "$\\text{კგ} \\cdot \\text{მ} \\cdot \\text{ა}^{-1} \\cdot \\text{წმ}^{-3}$", "$\\text{კგ} \\cdot \\text{მ}^3 \\cdot \\text{ა}^{-1} \\cdot \\text{წმ}^{-3}$", "$\\text{კგ}^{-1} \\cdot \\text{მ}^{-2} \\cdot \\text{ა}^2 \\cdot \\text{წმ}^4$"],
    correct: 0,
    solution: "$\\rho=\\frac{RS}l$ ⇒ $[\\rho]=$ ომი$\\cdot$მ.<br><br>ომი $=\\frac{\\text{ვ}}{\\text{ა}}=\\frac{\\text{ჯ}}{\\text{ა}^2\\cdot\\text{წმ}}=\\text{კგ}\\cdot\\text{მ}^2\\cdot\\text{ა}^{-2}\\cdot\\text{წმ}^{-3}$.<br><br>$[\\rho]=\\text{კგ}\\cdot\\text{მ}^3\\cdot\\text{ა}^{-2}\\cdot\\text{წმ}^{-3}$.<br><br><strong>პასუხი:</strong> ა) $\\text{კგ} \\cdot \\text{მ}^3 \\cdot \\text{ა}^{-2} \\cdot \\text{წმ}^{-3}$",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 10,
    difficulty: 2,
    type: ["conceptual"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // 8
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-1.webp",
    question: "სურ. 1-ზე გამოსახული გამტარებიდან დროის ერთსა და იმავე შუალედში ყველაზე მეტი სითბო გამოიყოფა",
    options: ["$R_1$-ზე", "$R_2$-ზე", "$R_3$-ზე", "$R_4$-ზე", "ყველა რეზისტორზე გამოიყოფა ერთი და იგივე სითბოს რაოდენობა"],
    correct: 0,
    solution: "ორი შტო პარალელურია, ძაბვა მათზე ერთია: $R_2+R_1=3$ ომი, $R_4+R_3=6$ ომი.<br><br>დენები: $I_1=\\frac U3$, $I_2=\\frac U6$.<br><br>$P=I^2R$: $R_1$ — $\\frac{2U^2}9$, $R_2$ — $\\frac{U^2}9$, $R_3$ — $\\frac{U^2}9$, $R_4$ — $\\frac{U^2}{18}$. უდიდესია $R_1$-ზე.<br><br><strong>პასუხი:</strong> ა) $R_1$-ზე",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "როგორ იცვლება გაჭიმვით ორჯერ დაგრძელებისას ლითონის მავთულის ელექტრული წინაღობა?",
    options: ["არ იცვლება", "$2$-ჯერ მცირდება", "$2$-ჯერ იზრდება", "$4$-ჯერ მცირდება", "$4$-ჯერ იზრდება"],
    correct: 4,
    solution: "გაჭიმვისას მოცულობა მუდმივია: $l$ ორჯერ იზრდება ⇒ $S$ ორჯერ მცირდება.<br><br>$R=\\rho\\frac lS$ ⇒ $4$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ე) $4$-ჯერ იზრდება",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 10
  {
    question: "რისი ტოლი იყო დენის ძალა მუდმივი ძაბვის წრედში, თუ დენის გასაზომად ჩართულმა ამპერმეტრმა გვიჩვენა $10$ ა და მისი წინაღობა $100$-ჯერ ნაკლებია წრედის წინაღობაზე?",
    options: ["$9{,}9$ ა", "$10$ ა", "$9{,}999$ ა", "$10{,}1$ ა", "$10{,}01$ ა"],
    correct: 3,
    solution: "ამპერმეტრის გარეშე $I_0=\\frac UR$; ამპერმეტრით $I=\\frac U{R+0{,}01R}=\\frac{I_0}{1{,}01}$.<br><br>$I_0=1{,}01\\cdot10=10{,}1$ ა.<br><br><strong>პასუხი:</strong> დ) $10{,}1$ ა",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-2.webp",
    question: "თუ სურ. 2-ზე გამოსახულ წრედში გადის $3$ ა დენი და თითოეული გამტარის წინაღობაა $2$ ომი, მაშინ $A$ და $B$ წერტილებს შორის ძაბვაა",
    options: ["$24$ ვ", "$18$ ვ", "$12$ ვ", "$3$ ვ", "$3{,}6$ ვ"],
    correct: 4,
    solution: "მარჯვენა ორი $R$ პარალელურია: $\\frac R2$; მათ მიმდევრობით ზედა $R$: $1{,}5R$.<br><br>ეს შტო პარალელურია $A$ და $B$-ს შორის მდებარე $R$-თან: $R_{AB}=\\frac{R\\cdot1{,}5R}{2{,}5R}=0{,}6R=1{,}2$ ომი.<br><br>$U=IR_{AB}=3\\cdot1{,}2=3{,}6$ ვ.<br><br><strong>პასუხი:</strong> ე) $3{,}6$ ვ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 12
  {
    question: "$R_1$ წინაღობის მადუღარა წყალს ადუღებს დროის $t_1$ შუალედში. რა $t_2$ დროში ადუღებს იმავე ქსელში ჩართული $R_2$ წინაღობის მადუღარა იმავე მასისა და საწყისი ტემპერატურის წყალს? გარემოში სითბოს დანაკარგები უგულებელყავით.",
    options: ["$t_2 = \\dfrac{R_2}{R_1}t_1$", "$t_2 = \\dfrac{R_1}{R_2}t_1$", "$t_2 = \\dfrac{R_1 + R_2}{R_1}t_1$", "$t_2 = \\dfrac{R_2 - R_1}{R_1}t_1$", "$t_2 = \\dfrac{R_1 + R_2}{R_2}t_1$"],
    correct: 0,
    solution: "ძაბვა ერთია: $Q=\\frac{U^2}Rt$; საჭირო სითბო ერთნაირია ⇒ $\\frac{t_1}{R_1}=\\frac{t_2}{R_2}$ ⇒ $t_2=\\frac{R_2}{R_1}t_1$.<br><br><strong>პასუხი:</strong> ა) $t_2 = \\dfrac{R_2}{R_1}t_1$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 13
  {
    question: "წერტილოვანი მუხტის ელექტრულ ველში $A$ წერტილიდან $B$-ში გადაადგილებისას ველის პოტენციალი გაიზარდა $40\\%$-ით. რამდენი პროცენტით გაიზარდა ველის დაძაბულობის მოდული?",
    options: ["$20\\%$", "$40\\%$", "$64\\%$", "$80\\%$", "$96\\%$"],
    correct: 4,
    solution: "$\\varphi\\sim\\frac1r$: $\\varphi$ $1{,}4$-ჯერ გაიზარდა ⇒ $r$ $1{,}4$-ჯერ შემცირდა.<br><br>$E\\sim\\frac1{r^2}$ ⇒ $1{,}4^2=1{,}96$-ჯერ — გაიზარდა $96\\%$-ით.<br><br><strong>პასუხი:</strong> ე) $96\\%$",
    tags: [],
    area: "electricity",
    topics: ["potential","field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-3.webp",
    question: "დიაგრამის ხუთი წერტილი (სურ. 3) გამოხატავს $5$ სხვადასხვა რეზისტორზე მოდებულ ძაბვებსა და მათში გამავალ დენის ძალებს. რომელ რეზისტორზე გამოიყოფა ყველაზე დიდი სიმძლავრე?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 2,
    solution: "$P=UI$ (ბადის ერთეულებში): $1$ — $1\\cdot6=6$, $2$ — $2\\cdot4=8$, $3$ — $3\\cdot3=9$, $4$ — $4\\cdot2=8$, $5$ — $6\\cdot1=6$.<br><br>უდიდესია $3$-ზე.<br><br><strong>პასუხი:</strong> გ) $3$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-4.webp",
    question: "სურ. 4-ზე გამოსახული I და II წერტილები მცირე ზომის დამუხტული ბურთულებიდან ტოლი მანძილებითაა დაშორებული. დიაგრამის რომელი წერტილები შეიძლება ასახავდნენ ელექტრული ველის დაძაბულობის $E$ მოდულს და ველის $\\varphi$ პოტენციალს I და II წერტილებში? ღერძების გადაკვეთის წერტილი ნულია ორივე ღერძისათვის.",
    options: ["I – $a$, II – $c$", "I – $c$, II – $a$", "I – $b$, II – $a$", "I – $b$, II – $d$", "I – $d$, II – $b$"],
    correct: 3,
    solution: "I წერტილი $+q$ და $+q$-ს შუაშია: დაძაბულობები ბათილდება ($E=0$), პოტენციალები იკრიბება ($\\varphi>0$) — წერტილი $b$.<br><br>II წერტილი $+q$ და $-q$-ს შუაშია: პოტენციალი ნულია, დაძაბულობები იკრიბება ($E\\ne0$) — წერტილი $d$.<br><br><strong>პასუხი:</strong> დ) I – $b$, II – $d$",
    tags: [],
    area: "electricity",
    topics: ["superposition","potential"],
    grade: 10,
    difficulty: 2,
    type: ["graph"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 16
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-5.webp",
    question: "დიაგრამაზე (სურ. 5) გამოსახულია ერთმანეთისაგან დიდი მანძილით დაშორებული ლითონის ექვსი ბურთულას რადიუსები და მუხტები. რომელი ბურთულა უნდა შევუერთოთ მავთულით $A$ ბურთულას, რომ შემაერთებელ მავთულში დენმა არ გაიაროს?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 4,
    solution: "დენი არ გაივლის, თუ ბურთულების პოტენციალები ტოლია: $\\varphi=k\\frac qR$ ⇒ $\\frac qR$ ერთნაირი უნდა იყოს.<br><br>ბადის ერთეულებით $A$-სთვის $\\frac qR=\\frac14$; $5$-ისთვის $\\frac28=\\frac14$ (დანარჩენებისთვის $1$, $3$, $6$, $\\frac34$).<br><br><strong>პასუხი:</strong> ე) $5$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "ერთმანეთისგან $d$ მანძილით დაშორებული ორი წერტილოვანი $q$ მუხტი დამაგრებულია. მუხტები ურთიერთქმედებენ $F$ ძალით. რა მინიმალური მუშაობა უნდა შევასრულოთ, რომ ამ მუხტებიდან ძალიან დიდი მანძილით დაშორებული წერტილიდან უძრავი $q$ წერტილოვანი მუხტი დამაგრებული მუხტების შემაერთებელი მონაკვეთის შუა წერტილში გადავიტანოთ?",
    options: ["$\\dfrac{Fd}{2}$", "$Fd$", "$2Fd$", "$2{,}5Fd$", "$4Fd$"],
    correct: 4,
    solution: "შუა წერტილის პოტენციალი: $2k\\frac q{d/2}=\\frac{4kq}d$.<br><br>მინიმალური მუშაობა: $A=q\\varphi=\\frac{4kq^2}d=4Fd$ (რადგან $F=\\frac{kq^2}{d^2}$).<br><br><strong>პასუხი:</strong> ე) $4Fd$",
    tags: [],
    area: "electricity",
    topics: ["field-work","potential"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 18
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-6.webp",
    question: "თუ წრედის $AB$ უბანი შედგება ერთმანეთთან პარალელურად შეერთებული ცხრა რეზისტორისაგან (სურ. 6), მაშინ $AB$ უბნის წინაღობაა",
    options: ["$\\dfrac{r}{45}$", "$\\dfrac{r}{36}$", "$\\dfrac{r}{25}$", "$\\dfrac{r}{18}$", "$\\dfrac{r}{10}$"],
    correct: 0,
    solution: "პარალელურად გამტარებლობები იკრიბება: $\\frac1R=\\frac1r(1+2+\\dots+9)=\\frac{45}r$ ⇒ $R=\\frac r{45}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{r}{45}$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "დამუხტული ბრტყელი კონდენსატორის ფირფიტებს შორის მანძილი $2$-ჯერ შეამცირეს. პირველ შემთხვევაში მანძილის შეცვლის წინ კონდენსატორი გამორთეს დენის წყაროდან, ხოლო მეორე შემთხვევაში მიერთებული დატოვეს დენის წყაროსთან. რამდენჯერ შეიცვალა კონდენსატორის ენერგია თითოეულ შემთხვევაში?",
    options: ["ორივე შემთხვევაში შემცირდა $2$-ჯერ", "პირველ შემთხვევაში შემცირდა $2$-ჯერ, მეორე შემთხვევაში გაიზარდა ორჯერ", "პირველ შემთხვევაში გაიზარდა $2$-ჯერ, მეორე შემთხვევაში შემცირდა ორჯერ", "ორივე შემთხვევაში გაიზარდა $2$-ჯერ", "პირველ შემთხვევაში გაიზარდა $4$-ჯერ, მეორე შემთხვევაში შემცირდა $4$-ჯერ"],
    correct: 1,
    solution: "$d$ ორჯერ მცირდება ⇒ $C$ ორჯერ იზრდება.<br><br>გამორთულზე მუხტი მუდმივია: $W=\\frac{q^2}{2C}$ — ორჯერ მცირდება.<br><br>მიერთებულზე ძაბვა მუდმივია: $W=\\frac{CU^2}2$ — ორჯერ იზრდება.<br><br><strong>პასუხი:</strong> ბ) პირველ შემთხვევაში შემცირდა $2$-ჯერ, მეორე შემთხვევაში გაიზარდა ორჯერ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-7.webp",
    question: "სურ. 7-ზე გამოსახული $2C$ ტევადობის კონდენსატორი დამუხტულია $U$ ძაბვამდე. $C$ ტევადობის კონდენსატორი კი დაუმუხტავია. ჩამრთველის ჩართვის შემდეგ $C$ კონდენსატორზე ძაბვა გახდება:",
    options: ["$\\dfrac{U}{3}$", "$\\dfrac{U}{2}$", "$\\dfrac{2U}{3}$", "$\\dfrac{3U}{2}$", "$2U$"],
    correct: 2,
    solution: "ჩართვის შემდეგ კონდენსატორები ერთ შეკრულ კონტურს ქმნის და მათზე ძაბვა ერთნაირი ხდება.<br><br>ერთმანეთთან შეერთებული ფირფიტების ჯამური მუხტი ინახება: $2CU=2CU'+CU'$ ⇒ $U'=\\frac{2U}3$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{2U}{3}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "გვაქვს ორი გამტარი. პირველის წინაღობა $0^\\circ$C-ზე არის $R_0$, ხოლო წინაღობის ტემპერატურული კოეფიციენტი $\\alpha$. მეორე გამტარის წინაღობა $0^\\circ$C-ზე არის $2R_0$, ხოლო წინაღობის ტემპერატურული კოეფიციენტი $\\alpha/2$. გამტარები ერთმანეთთან მიმდევრობით შეაერთეს. რისი ტოლია მიღებული გამტარის წინაღობის ტემპერატურული კოეფიციენტი?",
    options: ["$\\alpha/3$", "$3\\alpha/2$", "$2\\alpha$", "$2\\alpha/3$", "$\\alpha$"],
    correct: 3,
    solution: "$R=R_0(1+\\alpha t)+2R_0\\left(1+\\frac\\alpha2t\\right)=3R_0+2R_0\\alpha t=3R_0\\left(1+\\frac{2\\alpha}3t\\right)$.<br><br>ტემპერატურული კოეფიციენტი $\\frac{2\\alpha}3$.<br><br><strong>პასუხი:</strong> დ) $2\\alpha/3$",
    tags: [],
    area: "electricity",
    topics: ["resistance-temp","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "დენი მიედინება პირველი გარემოდან მეორისკენ მათი გამყოფი სიბრტყის მართობულად. ამ სიბრტყეზე მუხტის ზედაპირული სიმკვრივეა $\\sigma$. პირველი გარემოს კუთრი წინაღობაა $\\rho_1$, მეორისა კი $\\rho_2$. ელექტრული მუდმივაა $\\varepsilon_0$. რისი ტოლია დენის ძალის სიმკვრივე?",
    options: ["$\\sigma/\\varepsilon_0(\\rho_2 - \\rho_1)$", "$\\sigma/\\varepsilon_0(\\rho_2 + \\rho_1)$", "$\\sigma\\varepsilon_0(\\rho_2 - \\rho_1)$", "$\\sigma\\varepsilon_0(\\rho_2 + \\rho_1)$", "$\\sigma(\\rho_2 - \\rho_1)/\\varepsilon_0\\rho_1\\rho_2$"],
    correct: 0,
    solution: "ომის კანონი ლოკალურად: $E_1=\\rho_1j$, $E_2=\\rho_2j$ (დენი უწყვეტია).<br><br>გამყოფ სიბრტყეზე ველი ახტომით იცვლება: $E_2-E_1=\\frac\\sigma{\\varepsilon_0}$.<br><br>$j(\\rho_2-\\rho_1)=\\frac\\sigma{\\varepsilon_0}$ ⇒ $j=\\frac{\\sigma}{\\varepsilon_0(\\rho_2-\\rho_1)}$.<br><br><strong>პასუხი:</strong> ა) $\\sigma/\\varepsilon_0(\\rho_2 - \\rho_1)$",
    tags: [],
    area: "electricity",
    topics: ["current-density","gauss"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "გამტარი ბირთვის ცენტრში მოთავსებულია $q$ წერტილოვანი მუხტი. გამტარის კუთრი წინაღობაა $\\rho$, ელექტრული მუდმივაა $\\varepsilon_0$. რისი ტოლია დენის ძალა, რომელიც მიედინება ბირთვში, სანამ მუხტის ცვლილება შესამჩნევი გახდება?",
    options: ["$q/4\\pi\\varepsilon_0\\rho$", "$q/2\\pi\\varepsilon_0\\rho$", "$2\\pi q/\\varepsilon_0\\rho$", "$4\\pi q/\\varepsilon_0\\rho$", "$q/\\varepsilon_0\\rho$"],
    correct: 4,
    solution: "$r$ რადიუსზე ველი $E=\\frac{q}{4\\pi\\varepsilon_0r^2}$, დენის სიმკვრივე $j=\\frac E\\rho$.<br><br>სფეროში გამავალი დენი: $I=j\\cdot4\\pi r^2=\\frac{q}{\\varepsilon_0\\rho}$ — $r$-ზე არ არის დამოკიდებული.<br><br><strong>პასუხი:</strong> ე) $q/\\varepsilon_0\\rho$",
    tags: [],
    area: "electricity",
    topics: ["current-density","gauss"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    image: "physics-quizzes/class-10/images/2019-20-q2-8.webp",
    question: "ორ უსასრულო სიბრტყეს შორის კუთხეა $\\alpha$ (სურ. 8). სიბრტყეები დამუხტულია $\\sigma$ ზედაპირული სიმკვრივით. ელექტრული მუდმივაა $\\varepsilon_0$. რისი ტოლია ველის დაძაბულობა $1$ არეში?",
    options: ["$(\\sigma/2\\varepsilon_0)\\sin\\dfrac{\\alpha}{2}$", "$(\\sigma/\\varepsilon_0)\\cos\\dfrac{\\alpha}{2}$", "$(\\sigma/2\\varepsilon_0)\\cos\\dfrac{\\alpha}{2}$", "$(\\sigma/\\varepsilon_0)\\sin\\dfrac{\\alpha}{2}$", "$(\\sigma/\\varepsilon_0)\\operatorname{tg}\\alpha$"],
    correct: 3,
    solution: "თითოეული სიბრტყის ველი $\\frac\\sigma{2\\varepsilon_0}$-ია, სიბრტყის მართობული და მისგან მიმართული.<br><br>$1$ არეში (კუთხე $\\alpha$) ეს ველები ერთმანეთს $180^\\circ-\\alpha$ კუთხით ხვდება: ჯამი $2\\cdot\\frac\\sigma{2\\varepsilon_0}\\sin\\frac\\alpha2=\\frac\\sigma{\\varepsilon_0}\\sin\\frac\\alpha2$.<br><br><strong>პასუხი:</strong> დ) $(\\sigma/\\varepsilon_0)\\sin\\dfrac{\\alpha}{2}$",
    tags: [],
    area: "electricity",
    topics: ["gauss","superposition"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 25
  {
    question: "$R$ რადიუსის ნახევარრგოლზე თანაბრადაა განაწილებული $Q$ მუხტი. ელექტრული მუდმივაა $\\varepsilon_0$. რისი ტოლია ველის დაძაბულობა ცენტრში?",
    options: ["$Q/4\\pi^2\\varepsilon_0 R^2$", "$Q/2\\pi^2\\varepsilon_0 R^2$", "$Q/\\varepsilon_0 R^2$", "$Q/\\pi^2\\varepsilon_0 R^2$", "$Q/\\pi\\varepsilon_0 R^2$"],
    correct: 1,
    solution: "სიმეტრიის გამო რჩება მხოლოდ სიმეტრიის ღერძის გასწვრივი მდგენელი.<br><br>$\\lambda=\\frac Q{\\pi R}$; $E=\\int_{-\\pi/2}^{\\pi/2}\\frac{k\\lambda R\\,d\\theta}{R^2}\\cos\\theta=\\frac{2k\\lambda}R=\\frac{2kQ}{\\pi R^2}=\\frac{Q}{2\\pi^2\\varepsilon_0R^2}$.<br><br><strong>პასუხი:</strong> ბ) $Q/2\\pi^2\\varepsilon_0 R^2$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","superposition"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  }
];
