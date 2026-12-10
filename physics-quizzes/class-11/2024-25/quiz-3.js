const quizData = [

  // 1
  {
    intro:"იდეალური აირის მუდმივაა $R = 8{,}31 \\ \\frac{ჯ}{K \\cdot მოლი}, $ ბოლცმანის მუდმივაა $\\quad k = 1{,}38 \\cdot 10^{-23} \\ \\frac{ჯ}{K}, \\quad \\pi^2 = g = 10$",
    question: "ცალი ბოლოთი ჭერზე მიმაგრებულ $1$მ სიგრძის უმასო, არადეფორმირებული ზამბარის მეორე ბოლოზე ჩამოკიდეს მცირე ზომის ტვირთი და გაუშვეს ხელი. ტვირთმა ზამბარა გაჭიმა და გაჩერდა, რის შედეგადაც ზამბარის სიგრძე $1{,}2 $მ გახდა. განსაზღვრეთ ამ სისტემის ვერტიკალური რხევის პერიოდი.",
    options: ["$2\\pi$ წმ", "$2\\sqrt{2}\\pi$ წმ", "$\\sqrt{2}\\pi$ წმ", "$\\frac{\\pi}{2}$ წმ", "$\\frac{\\pi\\sqrt{2}}{5}$ წმ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\Delta\\ell=0{,}2$ მ, $g=10$ მ/წმ²<br><strong>საძიებელია:</strong> $T$<br><br>წონასწორობაში $k\\Delta\\ell=mg$, ამიტომ $\\omega^2=\\frac km=\\frac{g}{\\Delta\\ell}=50$.<br><br>$T=\\frac{2\\pi}{\\sqrt{50}}=\\frac{2\\pi}{5\\sqrt2}=\\frac{\\pi\\sqrt2}{5}$ წმ.<br><br><strong>პასუხი:</strong> ე) $\\frac{\\pi\\sqrt{2}}{5}$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 2
  {
    image: "physics-quizzes/class-11/images/image18.webp",
    question: "ჭერზე მიმაგრებულია $1$მ სიგრძის უმასო და უჭიმვადი ძაფი, რომელსაც ქვედა წერტილში მიმაგრებული აქვს $20$გ მასის მცირე ზომის ბურთულა. ძაფი გადახარეს მცირე კუთხით ისე, რომ ბურთულა $A$ წერტილში აღმოჩნდა და გაუშვეს ხელი. წონასწორობის მდებარეობის გავლის მომენტში იგი წამოედო $O$ წერტილში არსებულ ლურსმანს და ამის შემდეგ მაქსიმალური გადახრისას ბურთულა აღმოჩნდა $C$ წერტილში. $OC=25 სმ$. იპოვეთ რა უმცირესი დრო დასჭირდება ბურთულას $A$ წერტილიდან $C$ წერტილში მისვლას.",
    options: ["$0{,}75$ წმ", "$1$ წმ", "$1{,}25$ წმ", "$1{,}5$ წმ", "$1{,}75$ წმ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\ell=1$ მ, $OC=0{,}25$ მ, $\\pi^2=g$<br><strong>საძიებელია:</strong> $t_{AC}$<br><br>$A$-დან $B$-მდე (წონასწორობამდე) $1$ მ-იანი ქანქარის მეოთხედი პერიოდია: $T_1=2\\pi\\sqrt{\\frac{1}{\\pi^2}}=2$ წმ, $\\frac{T_1}{4}=0{,}5$ წმ.<br><br>$B$-დან $C$-მდე ბურთულა $0{,}25$ მ-იან ქანქარასავით მოძრაობს: $T_2=1$ წმ, $\\frac{T_2}{4}=0{,}25$ წმ.<br><br>$t=0{,}75$ წმ.<br><br><strong>პასუხი:</strong> ა) $0{,}75$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // 3
  {
    question: "$q$ მუხტით დამუხტული კონდენსატორის ბოლოები შეუერთეს $L$ ინდუქციურობის მქონე კოჭას. წრედში აღძრული ელექტრული დენის დროზე დამოკიდებულება $SI$-ში მოიცემა შემდეგი განტოლებით $I(t) = 2 \\sin(800t)$ გამოთვალეთ $q$.",
    options: ["$2 \\cdot 10^{-3}$ კ", "$2{,}5 \\cdot 10^{-3}$ კ", "$4 \\cdot 10^{-3}$ კ", "$1{,}6 \\cdot 10^{-3}$ კ", "$0{,}4 \\cdot 10^{-3}$ კ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $I=2\\sin800t$<br><strong>საძიებელია:</strong> $q$<br><br>$I_m=\\omega q$: $q=\\frac{2}{800}=2{,}5\\cdot10^{-3}$ კ.<br><br><strong>პასუხი:</strong> ბ) $2{,}5\\cdot10^{-3}$ კ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 4
  {
    question: "წრფივ სიმზე წამოცმული მძივის რხევა წარმოადგენს ამავე სიმის გასწვრივი ორი ჰარმონიული რხევის ჯამს. რხევების სიხშირეები ერთნაირია და სიმის რხევის სიხშირის ტოლია. ამპლიტუდებია $2A$ და $3A$. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს ამ რხევებს შორის ფაზათა სხვაობა, თუ სიმის რხევის ამპლიტუდა $A\\sqrt{7}$-ის ტოლია?",
    options: ["$\\pi/6$", "$\\pi/3$", "$4\\pi/3$", "$5\\pi/6$", "$5\\pi/4$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $A_1=2A$, $A_2=3A$, ჯამი $A\\sqrt7$<br><strong>საძიებელია:</strong> $\\Delta\\varphi$<br><br>$7A^2=4A^2+9A^2+12A^2\\cos\\Delta\\varphi$, $\\cos\\Delta\\varphi=-\\frac12$.<br><br>$\\Delta\\varphi=\\frac{2\\pi}{3}$ ან $\\frac{4\\pi}{3}$; პასუხებში $\\frac{4\\pi}{3}$ არის.<br><br><strong>პასუხი:</strong> გ) $4\\pi/3$",
    tags: [],
    area: "oscillations",
    topics: ["wave-addition"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["superposition"],
    tagsReviewed: false
  },

  // 5
  {
    image: "physics-quizzes/class-11/images/image19.webp",
    question: "სურათზე გამოსახულია ჰარმონიულად ცვლადი ძაბვის წრედში ჩართული წრედი, რომელიც შედგება $20$ ომი წინაღობის რეზისტორისგან, იდეალური კოჭასაგან და კონდენსატორისგან. რეზისტორზე მოდებული ძაბვა იცვლება კანონით $U_R = 100 \\cos(\\omega t)$ (მონაცემები $SI$ სისტემაშია). კონდენსატორში გამავალი მაქსიმალური დენია $9ა$. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს კოჭაში გამავალი დენის ეფექტური მნიშვნელობა.",
    options: ["$2$ ა", "$3$ ა", "$4$ ა", "$2\\sqrt{2}$ ა", "$4\\sqrt{2}$ ა"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $R=20$ ომი, $U_R=100\\cos\\omega t$, $I_{C,m}=9$ ა<br><strong>საძიებელია:</strong> $I_{L,\\text{ეფ}}$<br><br>$R$-ში დენის ამპლიტუდა: $\\frac{100}{20}=5$ ა — ეს არის პარალელურად შეერთებული კოჭისა და კონდენსატორის ჯამური დენი.<br><br>კოჭისა და კონდენსატორის დენები საპირისპირო ფაზაშია: $|I_L-I_C|=5$, $I_{L,m}=4$ ან $14$ ა.<br><br>ეფექტური: $\\frac{4}{\\sqrt2}=2\\sqrt2$ ა (ან $7\\sqrt2$ ა, რომელიც პასუხებში არ არის).<br><br><strong>პასუხი:</strong> დ) $2\\sqrt{2}$ ა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // 6
  {
    question: "$10ლ$ მოცულობის ჭურჭელში მოთავსებულია $100კპა$ წნევის აირი, $40ლ$ მოცულობის მეორე ჭურჭელში კი იმავე ტემპერატურის $P$ წნევის აირი. ჭურჭლები შეაერთეს მცირე მოცულობის მილით რის შედეგადაც ორივე ჭურჭელში დამყარდა $120 კპა$ წნევა, ხოლო ტემპერატურა არ შეცვლილა. იპოვეთ $P$.",
    options: ["$110$ კპა", "$122$ კპა", "$125$ კპა", "$127$ კპა", "$130$ კპა"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $V_1=10$ ლ, $P_1=100$ კპა, $V_2=40$ ლ, $P$; საბოლოოდ $120$ კპა<br><strong>საძიებელია:</strong> $P$<br><br>$T=\\text{const}$, მოლების ჯამი ინახება: $P_1V_1+PV_2=P'(V_1+V_2)$.<br><br>$1000+40P=6000$, $P=125$ კპა.<br><br><strong>პასუხი:</strong> გ) $125$ კპა",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 7
  {
    question: "$100ლ$ მოცულობის ჭურჭელში მოთავსებულია $127^\\circ C$ ტემპერატურის აირი. გაჟონვის შედეგად წნევა $8{,}31 კპა$-თი შემცირდა. რამდენი მოლი აირი გამოვიდა ჭურჭლიდან თუ ტემპერატურა უცვლელია.",
    options: ["$0{,}5$ მოლი", "$0{,}1$ მოლი", "$0{,}4$ მოლი", "$0{,}2$ მოლი", "$0{,}25$ მოლი"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $V=0{,}1$ მ³, $T=400$ K, $\\Delta P=8310$ პა<br><strong>საძიებელია:</strong> $\\Delta\\nu$<br><br>$\\Delta PV=\\Delta\\nu RT$: $\\Delta\\nu=\\frac{8310\\cdot0{,}1}{8{,}31\\cdot400}=0{,}25$ მოლი.<br><br><strong>პასუხი:</strong> ე) $0{,}25$ მოლი",
    tags: [],
    area: "thermal",
    topics: ["mkt-equation","gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 8
  {
    question: "ქვედა ბოლოდან დახშულ ვერტიკალურ მილში გარკვეული მასის დგუშით ჩაკეტილია $20სმ$ სიმაღლის იდეალური აირი. აირის საწყისი ტემპერატურა $27^\\circ C$-ია. რა ტემპერატურამდე უნდა გავათბოთ აირი იმისათვის, რომ დგუშმა $5სმ$-ით აიწიოს (დგუშსა და მილის კედლებს შორის ხახუნი არ გაითვალისწინოთ) ატმოსფერული წნევა უცვლელია.",
    options: ["$47^\\circ C$-მდე", "$52^\\circ C$-მდე", "$77^\\circ C$-მდე", "$102^\\circ C$-მდე", "$127^\\circ C$-მდე"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $h_1=20$ სმ, $T_1=300$ K ($27^\\circ$C), $h_2=25$ სმ, $P=\\text{const}$<br><strong>საძიებელია:</strong> $T_2$<br><br>დგუშის წონა და ატმოსფერული წნევა არ იცვლება — პროცესი იზობარულია: $\\frac{V}{T}=\\text{const}$.<br><br>$T_2=300\\cdot\\frac{25}{20}=375$ K $=102^\\circ$C.<br><br><strong>პასუხი:</strong> დ) $102^\\circ C$-მდე",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 9
  {
    question: "იდეალურ აირში მოლეკულების საშუალო კვადრატული სიჩქარე $3$-ჯერ, ხოლო აირის მოცულობა $2$-ჯერ გაიზარდა. რისი ტოლი გახდება აირის წნევა, თუ საწყის მომენტში წნევა $P$-ს ტოლი იყო.",
    options: ["$\\frac{3P}{2}$", "$\\frac{9P}{2}$", "$\\frac{2P}{9}$", "$\\frac{3P}{4}$", "$6P$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $v_{\\text{კვ}}\\times3$, $V\\times2$<br><strong>საძიებელია:</strong> $P'$<br><br>$P=\\frac13nm_0v^2=\\frac{Nm_0v^2}{3V}$.<br><br>$P'=P\\cdot\\frac{9}{2}=\\frac{9P}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{9P}{2}$",
    tags: [],
    area: "thermal",
    topics: ["mkt-equation"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // 10
  {
    question: "განსაზღვრეთ ტბის სიღრმე თუ ტბის ფსკერიდან ზედაპირზე ამოტივტივებისას ჰაერის ბუშტის მოცულობა $1{,}2$-ჯერ გაიზარდა. ატმოსფერული წნევა $P_0 = 10^5$ პა, წყლის სიმკვრივე $\\rho = 10^3კგ/მ^3$. წყლის ტემპერატურა ტბის ფსკერზე $7^\\circ C$-ია, ტბის ზედაპირზე კი $27^\\circ C$.",
    options: ["$1{,}2$ მ", "$1{,}5$ მ", "$1{,}8$ მ", "$3$ მ", "$3{,}6$ მ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\frac{V_2}{V_1}=1{,}2$, $T_1=280$ K, $T_2=300$ K, $P_0=10^5$ პა<br><strong>საძიებელია:</strong> $h$<br><br>$\\frac{P_1V_1}{T_1}=\\frac{P_0V_2}{T_2}$: $P_1=P_0\\cdot1{,}2\\cdot\\frac{280}{300}=1{,}12P_0$.<br><br>$\\rho gh=P_1-P_0=0{,}12\\cdot10^5$ პა, $h=1{,}2$ მ.<br><br><strong>პასუხი:</strong> ა) $1{,}2$ მ",
    tags: [],
    area: "thermal",
    topics: ["gas-laws","hydrostatics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
 

  // 11
  {
    question: "აირი, რომლის მოცულობა $2ლ$ და წნევა $P_0$ იყო, იზობარულად გაფართოვდა $5ლ$ მოცულობამდე, შემდეგ შეიკუმშა $3ლ$ მოცულობამდე და ამ პროცესის ბოლოს აირის ტემპერატურა $3$-ჯერ მეტი აღმოჩნდა აირის სულ თავდაპირველ ტემპერატურასთან შედარებით. განსაზღვრეთ აირის საბოლოო წნევა.",
    options: ["$P_0$", "$1{,}2P_0$", "$2P_0$", "$2{,}4P_0$", "$3P_0$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $V_1=2$ ლ, $P_0$, $T_0$; საბოლოოდ $V=3$ ლ, $T=3T_0$<br><strong>საძიებელია:</strong> $P$<br><br>შუალედური მდგომარეობები მნიშვნელობას არ ჰქონია: $\\frac{PV}{T}=\\text{const}$.<br><br>$\\frac{P\\cdot3}{3T_0}=\\frac{P_0\\cdot2}{T_0}$, $P=2P_0$.<br><br><strong>პასუხი:</strong> გ) $2P_0$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 12
  {
    question: "სადაბლებელი ტრანსფორმატორის პირველადი გრაგნილი ჩართულია $240ვ$ ძაბვის ქსელში, მეორეული გრაგნილის წინაღობა $2$ ომია, ხოლო მასში დენი $1{,}5ა$. განსაზღვრეთ ძაბვა მეორეული გრაგნილის მომჭერებზე, თუ ტრანსფორმაციის კოეფიციენტი $12$-ის ტოლია. პირველად გრაგნილში დანაკარგებს ნუ გაითვალისწინებთ.",
    options: ["$12$ ვ", "$14$ ვ", "$15$ ვ", "$17$ ვ", "$20$ ვ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $U_1=240$ ვ, $k=12$, $r_2=2$ ომი, $I_2=1{,}5$ ა<br><strong>საძიებელია:</strong> $U_2$<br><br>$\\varepsilon_2=\\frac{240}{12}=20$ ვ; $U_2=\\varepsilon_2-I_2r_2=20-3=17$ ვ.<br><br><strong>პასუხი:</strong> დ) $17$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 13
  {
    question: "$20სმ$ სიმაღლისა და $9{,}9 სმ^2$ განივკვეთის ფართობის მქონე ვერტიკალურად მოთავსებული ჭურჭელი გაყოფილია ორ ტოლ ნაწილად $m$ მასის თხელი დგუშით. დგუში შეაკავეს და ჭურჭლის ორივე ნაწილი ერთი და იგივე აირით შეავსეს ერთნაირ $P=10^4$ პა წნევამდე. დგუშსა და ცილინდრის კედლებს შორის ხახუნი ძალიან მცირეა. დგუშის გათავისუფლების შემდეგ ის $1 სმ$-ით დაწეულ დონეზე გაწონასწორდა. აირის ტემპერატურა მთელ ამ პროცესში მუდმივად ჩათვალეთ და განსაზღვრეთ $m$.",
    options: ["$250$ გ", "$200$ გ", "$198$ გ", "$120$ გ", "$99$ გ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $H=20$ სმ, $S=9{,}9\\cdot10^{-4}$ მ², $P=10^4$ პა, დგუში $1$ სმ-ით დაეშვა<br><strong>საძიებელია:</strong> $m$<br><br>თითოეულ ნაწილში $10$ სმ. იზოთერმულად: ზედა $11$ სმ — $P_1=\\frac{10}{11}P$; ქვედა $9$ სმ — $P_2=\\frac{10}{9}P$.<br><br>დგუშის წონასწორობა: $mg=(P_2-P_1)S=10^5\\left(\\frac19-\\frac1{11}\\right)\\cdot9{,}9\\cdot10^{-4}=10^5\\cdot\\frac{2}{99}\\cdot9{,}9\\cdot10^{-4}=2$ ნ.<br><br>$m=0{,}2$ კგ $=200$ გ.<br><br><strong>პასუხი:</strong> ბ) $200$ გ",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },

  // 14
  {
    question: "განსაზღვრეთ, რამდენჯერ და როგორ იცვლება მოცემული მასის იდეალური აირის აბსოლუტური ტემპერატურა მოცულობის $4$-ჯერ გაზრდისას, თუ მისი მდგომარეობის ცვლილებისას მუდმივი რჩება წნევისა და მოცულობის კვადრატის ნამრავლი. $PV^2 = const$",
    options: ["მცირდება $16$-ჯერ", "მცირდება $4$-ჯერ", "იზრდება $2$-ჯერ", "იზრდება $4$-ჯერ", "იზრდება $16$-ჯერ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $PV^2=\\text{const}$, $V\\times4$<br><strong>საძიებელია:</strong> $T$-ის ცვლილება<br><br>$PV=\\nu RT$, ამიტომ $T\\sim PV=\\frac{PV^2}{V}\\sim\\frac1V$.<br><br>მოცულობის $4$-ჯერ გაზრდისას ტემპერატურა $4$-ჯერ მცირდება.<br><br><strong>პასუხი:</strong> ბ) მცირდება $4$-ჯერ",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 15
  {
    question: "როდესაც გარკვეული მასის იდეალური აირი იზოთერმულად $1$ ლიტრით შეკუმშეს, მისი წნევა $5$-ჯერ გაიზარდა. განსაზღვრეთ აირის საწყისი მოცულობა.",
    options: ["$1{,}25$ ლ", "$1{,}4$ ლ", "$1{,}5$ ლ", "$1{,}6$ ლ", "$1{,}75$ ლ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\Delta V=1$ ლ, $P_2=5P_1$, $T=\\text{const}$<br><strong>საძიებელია:</strong> $V_1$<br><br>$P_1V_1=5P_1(V_1-1)$, $4V_1=5$, $V_1=1{,}25$ ლ.<br><br><strong>პასუხი:</strong> ა) $1{,}25$ ლ",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 16
  {
    image: "physics-quizzes/class-11/images/image20.webp",
    taskCount: 3,
    task:"სურათზე მოცემულია ერთი მოლი ორატომიანი იდეალური აირის $1-2-3-1$ პროცესის $PV$ დიაგრამა. უპასუხეთ $N16,$ $N17$ და $N18$ კითხვებს.",
    question: "იპოვეთ აირის მუშაობა $1-2-3-1$ პროცესის დროს.",
    options: ["$10PV$", "$5PV$", "$4PV$", "$8PV$", "$16PV$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> ციკლი $1(V,P)\\to2(6V,3P)\\to3(6V,P)\\to1$<br><strong>საძიებელია:</strong> ციკლის მუშაობა<br><br>ჩაკეტილ ციკლში მუშაობა $PV$ დიაგრამაზე ციკლის ფართობის ტოლია (საათის ისრის მიმართულებით — დადებითი).<br><br>სამკუთხედი: $A=\\frac12\\cdot5V\\cdot2P=5PV$.<br><br><strong>პასუხი:</strong> ბ) $5PV$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 1,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },

  // 17
  {
    image: "physics-quizzes/class-11/images/image20.webp",
    question: "იპოვეთ აირის შინაგანი ენერგიის ცვლილება $1-2$ პროცესის დროს.",
    options: ["$40PV$", "$42{,}5PV$", "$45PV$", "$47{,}5PV$", "$50PV$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> ორატომიანი აირი, $1(V,P)\\to2(6V,3P)$<br><strong>საძიებელია:</strong> $\\Delta U_{12}$<br><br>ორატომიანი აირი: $U=\\frac52\\nu RT=\\frac52PV$.<br><br>$\\Delta U=\\frac52(3P\\cdot6V-PV)=\\frac52\\cdot17PV=42{,}5PV$.<br><br><strong>პასუხი:</strong> ბ) $42{,}5PV$",
    tags: [],
    area: "thermal",
    topics: ["first-law","gas-heat-capacity"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },

  // 18
  {
    image: "physics-quizzes/class-11/images/image20.webp",
    question: "იპოვეთ აირის გაცემული სითბოს მოდული $3-1$ პროცესის დროს.",
    options: ["$2{,}5PV$", "$5PV$", "$7{,}5PV$", "$10PV$", "$17{,}5PV$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> ორატომიანი აირი, $3(6V,P)\\to1(V,P)$, იზობარა<br><strong>საძიებელია:</strong> $|Q_{31}|$<br><br>იზობარულ პროცესში $Q=\\Delta U+A=\\frac52P\\Delta V+P\\Delta V=\\frac72P\\Delta V$.<br><br>$|Q|=\\frac72\\cdot P\\cdot5V=17{,}5PV$.<br><br><strong>პასუხი:</strong> ე) $17{,}5PV$",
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
  {
    question: "განსაზღვრეთ სამატომიანი იდეალური აირის კუთრი სითბოტევადობა იზობარული პროცესის დროს, თუ ცნობილია რომ იზოქორული პროცესისას არის $C_V = 12 \\frac{ჯ}{კგ\\cdot K}$.",
    options: ["$16 \\frac{ჯ}{კგ\\cdot K}$", "$20 \\frac{ჯ}{კგ\\cdot K}$", "$15 \\frac{ჯ}{კგ\\cdot K}$", "$18 \\frac{ჯ}{კგ\\cdot K}$", "$24 \\frac{ჯ}{კგ\\cdot K}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> სამატომიანი აირი, $c_V=12$ ჯ/(კგ·K)<br><strong>საძიებელია:</strong> $c_P$<br><br>სამატომიანი (არაწრფივი) მოლეკულისთვის თავისუფლების ხარისხი $i=6$: $C_V=3R$, $C_P=C_V+R=4R$.<br><br>$c_P=c_V\\cdot\\frac43=16$ ჯ/(კგ·K).<br><br><strong>პასუხი:</strong> ა) $16\\ \\frac{ჯ}{კგ\\cdot K}$",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 20
  {
    question: "ადიაბატურად გაფართოვებისას იდეალური აირის წნევა $16$ ჯერ შეიმცირდა. განსაზღვრეთ აირის საბოლოო მოცულობა, თუ საწყისი მოცულობა $V$-ს ტოლია, ხოლო ადიაბატის მაჩვენებელი კი $\\gamma = \\frac{4}{3}$.",
    options: ["$4V$", "$8V$", "$12V$", "$16V$", "$16\\sqrt[3]{4}V$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $P_2=\\frac{P_1}{16}$, $\\gamma=\\frac43$<br><strong>საძიებელია:</strong> $V_2$<br><br>ადიაბატა: $PV^\\gamma=\\text{const}$, $V_2=V\\cdot16^{1/\\gamma}=V\\cdot16^{3/4}=8V$.<br><br><strong>პასუხი:</strong> ბ) $8V$",
    tags: [],
    area: "thermal",
    topics: ["adiabatic"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 21
  {
    question: "ერთატომიანი იდეალური აირი შეკუმშეს, ისე რომ პროცესის განმავლობაში აირს გარემოდან არც მიუღია და არც გაუცია სითბოს რაოდენობა. განსაზღვრეთ რამდენჯერ შეიცვალა აირის ტემპერატურა, თუ ცნობილია რომ მისი საწყისი მოცულობა $8$-ჯერ შემცირდა.",
    options: ["$2$ ჯერ გაიზარდა", "$4$ ჯერ გაიზარდა", "$16$ ჯერ გაიზარდა", "$32$ ჯერ გაიზარდა", "არ შეიცვალა"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> ერთატომიანი აირი ($\\gamma=\\frac53$), $V_2=\\frac{V_1}{8}$<br><strong>საძიებელია:</strong> $\\frac{T_2}{T_1}$<br><br>ადიაბატა: $TV^{\\gamma-1}=\\text{const}$.<br><br>$\\frac{T_2}{T_1}=8^{2/3}=4$ — ტემპერატურა $4$-ჯერ გაიზარდა.<br><br><strong>პასუხი:</strong> ბ) $4$ ჯერ გაიზარდა",
    tags: [],
    area: "thermal",
    topics: ["adiabatic"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 22
  {
    question: "$200 გ$ მასის ერთატომიანი იდეალური აირის კუთრი სითბოტევადობა იზოქორულ პროცესში არის $C_v = 18 \\frac{ჯ}{კგ\\cdot K}$. აირის იზობარულად გათბობის დროს მისი ტემპერატურა $10℃$-ით გაიზარდა. განსაზღვრეთ აირზე გადაცემული სითბოს რაოდენობა.",
    options: ["$40$ ჯ", "$48$ ჯ", "$52$ ჯ", "$60$ ჯ", "$72$ ჯ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=0{,}2$ კგ, ერთატომიანი, $c_V=18$ ჯ/(კგ·K), $\\Delta T=10$ K<br><strong>საძიებელია:</strong> $Q$<br><br>ერთატომიანი აირი: $c_P=\\frac53c_V=30$ ჯ/(კგ·K).<br><br>$Q=c_Pm\\Delta T=30\\cdot0{,}2\\cdot10=60$ ჯ.<br><br><strong>პასუხი:</strong> დ) $60$ ჯ",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 23
  {
    question: "ბალონიდან, რომელშიც იდეალური აირის წნევა იყო $6 მგპა$, აბსოლუტური ტემპერატურა კი $300 K$, გამოუშვეს მასში მყოფი აირის $60\\%$. შემდეგ აირის წნევა ბალონში გახდა $3 მგპა$. განსაზღვრეთ, რამდენით გაიზარდა აირის ტემპერატურა ბალონში.",
    options: ["$25 K$-ით", "$50 K$-ით", "$100 K$-ით", "$200 K$-ით", "$75 K$-ით"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $P_1=6$ მგპა, $T_1=300$ K, დარჩა $40\\%$, $P_2=3$ მგპა<br><strong>საძიებელია:</strong> $\\Delta T$<br><br>$V$ მუდმივია: $\\frac{P_2}{P_1}=\\frac{\\nu_2T_2}{\\nu_1T_1}$, $\\frac12=0{,}4\\cdot\\frac{T_2}{300}$.<br><br>$T_2=375$ K, $\\Delta T=75$ K.<br><br><strong>პასუხი:</strong> ე) $75 K$-ით",
    tags: [],
    area: "thermal",
    topics: ["gas-laws","mkt-equation"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 24
  {
    question: "მოცემული მასის იდეალური აირის ტემპერატურა იცვლება მოცულობის კვადრატის პროპორციულად $(T = bV^2)$. აირმა $12 ჯ$ მუშაობა შეასრულა, ამ დროს მისი მოცულობა ორჯერ გაიზარდა. განსაზღვრეთ რა მუშაობას შეასრულებდა აირი თუ მისი მოცულობა ორის ნაცვლად სამჯერ გაიზრდებოდა.",
    options: ["$24$ ჯ", "$18$ ჯ", "$27$ ჯ", "$32$ ჯ", "$36$ ჯ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $T=bV^2$, $V\\to2V$: $A=12$ ჯ<br><strong>საძიებელია:</strong> $A'$ ($V\\to3V$)<br><br>$PV=\\nu RT=\\nu RbV^2$, ამიტომ $P=cV$ — $PV$ დიაგრამაზე სწორი ხაზი სათავიდან.<br><br>მუშაობა = ტრაპეციის ფართობი: $A=\\frac c2(V_2^2-V_1^2)$.<br><br>$\\frac c2V^2(4-1)=12$, $\\frac c2V^2=4$. სამჯერ: $A'=4\\cdot(9-1)=32$ ჯ.<br><br><strong>პასუხი:</strong> დ) $32$ ჯ",
    tags: [],
    area: "thermal",
    topics: ["thermo-work","gas-laws"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },

  // 25
  {
    question: "$0{,}5$ მოლი რაოდენობის იდეალურ აირს $\\Delta t$ კელვინით იზობარული გათბობისათვის მიაწოდეს $32 ჯ$ სითბოს რაოდენობა. საწყის ტემპერატურამდე იზოქორულად გასაცივებლად ამ აირს $15{,}38 ჯ$ სითბოს რაოდენობა წაართვეს. იპოვეთ $\\Delta t$.",
    options: ["$2 K$", "$3 K$", "$4 K$", "$4{,}6 K$", "$5{,}4 K$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\nu=0{,}5$, $Q_P=32$ ჯ, $Q_V=15{,}38$ ჯ<br><strong>საძიებელია:</strong> $\\Delta T$<br><br>ტემპერატურის ცვლილება ორივე პროცესში იგივეა. $Q_P-Q_V=\\nu(C_P-C_V)\\Delta T=\\nu R\\Delta T$ (იზობარული მუშაობა).<br><br>$\\Delta T=\\frac{32-15{,}38}{0{,}5\\cdot8{,}31}=\\frac{16{,}62}{4{,}155}=4$ K.<br><br><strong>პასუხი:</strong> გ) $4 K$",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity","first-law"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }

];