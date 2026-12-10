const quizData = [
  // 1
  {
    question: "რამდენჯერ აღემატება $20$ სმ დიამეტრის მქონე განმხოლოებული ლითონის ბურთულას ელექტროტევადობა $2$ სმ რადიუსის მქონე განმხოლოებული ლითონის ბურთულას ელექტროტევადობას?",
    options: ["$10$-ჯერ", "$2$-ჯერ", "$21$-ჯერ", "$7$-ჯერ", "$5$-ჯერ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $D_1=20$ სმ ($R_1=10$ სმ), $R_2=2$ სმ<br><strong>საძიებელია:</strong> $\\frac{C_1}{C_2}$<br><br>განმხოლოებული ბურთულის ტევადობა $C=4\\pi\\varepsilon_0R$ რადიუსის პროპორციულია.<br><br>$\\frac{C_1}{C_2}=\\frac{10}{2}=5$.<br><br><strong>პასუხი:</strong> ე) $5$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 2
  {
    question: "მუდმივი ძაბვის წყაროსთან მიერთებული ბრტყელი კონდენსატორის შემონაფენებს შორის მანძილი $2$-ჯერ შეამცირეს. როგორ შეიცვალა კონდენსატორის ელ. ველის ენერგია?",
    options: ["გაიზარდა $2$-ჯერ", "შემცირდა $2$-ჯერ", "გაიზარდა $5$-ჯერ", "შემცირდა $5$-ჯერ", "არ შეიცვალა"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $U=\\text{const}$, $d'=\\frac d2$<br><strong>საძიებელია:</strong> $\\frac{W'}{W}$<br><br>$C=\\frac{\\varepsilon_0S}{d}$ ორჯერ იზრდება. ძაბვა უცვლელია: $W=\\frac{CU^2}{2}$ ორჯერ იზრდება.<br><br><strong>პასუხი:</strong> ა) გაიზარდა $2$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "ბატარეაში მიმდევრობით შეერთებულია ერთნაირი ტევადობის $12$ კონდენსატორი. როგორ შეიცვლება ბატარეის ტევადობა, თუ მასში არსებულ კონდენსატორებს პარალელურად ჩავრთავთ?",
    options: ["გაიზრდება $2$-ჯერ", "შემცირდება $2$-ჯერ", "გაიზრდება $144$-ჯერ", "შემცირდება $144$-ჯერ", "არ შეიცვლება"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $12$ ერთნაირი $C$<br><strong>საძიებელია:</strong> $\\frac{C_{\\text{პ}}}{C_{\\text{მ}}}$<br><br>მიმდევრობით: $\\frac{C}{12}$. პარალელურად: $12C$. შეფარდება $144$ — ტევადობა $144$-ჯერ გაიზრდება.<br><br><strong>პასუხი:</strong> გ) გაიზრდება $144$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 4
  {
    question: "წრედიდან გამორთული დამუხტული ბრტყელი ჰაერიანი კონდენსატორის ფირფიტებს შორის ელ. ველის დაძაბულობის მოდული $4096$ ვ/მ-ია. რამდენით შეიცვლება დაძაბულობის მოდული, თუ ფირფიტებს შორის სივრცეს ამოვავსებთ დიელექტრიკით, რომლის დიელექტრიკული შეღწევადობა $8$-ის ტოლია?",
    options: ["გაიზარდა $2048$-ით", "შემცირდა $256$-ით", "გაიზარდა $512$-ით", "შემცირდა $3584$-ით", "შემცირდა $1024$-ით"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $E_0=4096$ ვ/მ, $\\varepsilon=8$, $Q=\\text{const}$<br><strong>საძიებელია:</strong> $\\Delta E$<br><br>გამორთულ კონდენსატორზე მუხტი არ იცვლება, დიელექტრიკი ველს $\\varepsilon$-ჯერ ასუსტებს: $E=\\frac{4096}{8}=512$ ვ/მ.<br><br>ცვლილება: $4096-512=3584$ ვ/მ-ით შემცირდა.<br><br><strong>პასუხი:</strong> დ) შემცირდა $3584$-ით",
    tags: [],
    area: "electricity",
    topics: ["dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    image: "physics-quizzes/class-10/images/2025-26-q2-2.webp",
    question: "გამოთვალეთ <strong>რამდენი ნფ-ია</strong> სურ. 2-ზე გამოსახული კონდენსატორთა ბატარეის ტევადობა, თუ ცნობილია, რომ $C_1 = C_2 = 12$ ნფ; $C_3 = C_4 = 6$ ნფ; $C_5 = 9$ ნფ.",
    options: ["$2$", "$2{,}5$", "$3{,}2$", "$1{,}8$", "$4{,}5$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $C_1=C_2=12$, $C_3=C_4=6$, $C_5=9$ ნფ<br><strong>საძიებელია:</strong> $C$<br><br>$C_3$ და $C_4$ მიმდევრობით: $3$ ნფ. $C_1$ და $C_2$ მიმდევრობით: $6$ ნფ. ეს ორი შტო პარალელურადაა: $9$ ნფ.<br><br>მათ მიმდევრობით $C_5=9$ ნფ: $C=\\frac{9\\cdot9}{18}=4{,}5$ ნფ.<br><br><strong>პასუხი:</strong> ე) $4{,}5$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 6
  {
    question: "ვოლტმეტრს მიმდევრობით მიუერთეს $2000$ ომი დამატებითი წინაღობა, რომელმაც ვოლტმეტრის გაზომვის ზღვარი $11$-ჯერ გაზარდა. რამდენჯერ გაიზრდებოდა ვოლტმეტრის გაზომვის ზღვარი, თუ მას $2000$ ომის ნაცვლად $4000$ ომ დამატებით წინაღობასთან მიმდევრობით ჩავრთავდით?",
    options: ["$5$-ჯერ", "$22$-ჯერ", "$20$-ჯერ", "$21$-ჯერ", "$15$-ჯერ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $R_{\\text{დ}}=2000$ ომი → ზღვარი $\\times11$<br><strong>საძიებელია:</strong> $n$ ($4000$ ომი)<br><br>ზღვარი იზრდება $n=1+\\frac{R_{\\text{დ}}}{R_V}$-ჯერ. $11=1+\\frac{2000}{R_V}$, $R_V=200$ ომი.<br><br>$n'=1+\\frac{4000}{200}=21$.<br><br><strong>პასუხი:</strong> დ) $21$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "მუდმივი ძაბვის წყაროსთან მიერთებულ პირველ ნათურაზე გამოიყოფა $150$ ვტ სიმძლავრე, იმავე ძაბვის წყაროსთან მიერთებულ მეორე ნათურაზე გამოიყოფა $300$ ვტ სიმძლავრე. <strong>რამდენი ვატი</strong> სიმძლავრე გამოიყოფა ნათურებზე ჯამურად, თუ მათ შევაერთებთ მიმდევრობით და მივაერთებთ იგივე ძაბვის წყაროსთან?",
    options: ["$60$", "$100$", "$160$", "$50$", "$5$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $P_1=150$ ვტ, $P_2=300$ ვტ (ცალ-ცალკე, ერთი $U$)<br><strong>საძიებელია:</strong> $P$ (მიმდევრობით)<br><br>$R=\\frac{U^2}{P}$: $R_1+R_2=U^2\\left(\\frac1{150}+\\frac1{300}\\right)=\\frac{U^2}{100}$.<br><br>$P=\\frac{U^2}{R_1+R_2}=100$ ვტ.<br><br><strong>პასუხი:</strong> ბ) $100$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    image: "physics-quizzes/class-10/images/2025-26-q2-1.webp",
    question: "გამოთვალეთ $6C$ ტევადობის კონდენსატორის მუხტი (სურ. 1), თუ ცნობილია, რომ $C$ ტევადობის კონდენსატორის მუხტი $2q$-ს ტოლია.",
    options: ["$q$", "$2q$", "$3q$", "$4q$", "$5q$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> ზედა შტო: $2C$, $3C$, $6C$ მიმდევრობით; ქვედა: $C$ ($2q$)<br><strong>საძიებელია:</strong> $q_{6C}$<br><br>ზედა შტოს ტევადობა: $\\frac1{C_{\\text{ზ}}}=\\frac1{2C}+\\frac1{3C}+\\frac1{6C}=\\frac1C$, $C_{\\text{ზ}}=C$.<br><br>შტოები პარალელურია, ძაბვა ერთნაირია: ზედა შტოს მუხტიც $2q$-ია. მიმდევრობით შეერთებულ კონდენსატორებზე მუხტი ერთნაირია: $q_{6C}=2q$.<br><br><strong>პასუხი:</strong> ბ) $2q$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "ვაკუუმის $O$ წერტილში მოთავსებული უძრავი დამუხტული ნაწილაკის მიერ შექმნილი ელ. ველის პოტენციალი ძალწირის $A$ წერტილში $20$ ვ-ია, იმავე ძალწირის $B$ წერტილში — $60$ ვ. <strong>რამდენი ვოლტი</strong> იქნება პოტენციალთა სხვაობა ელ. ველის იმავე ძალწირზე მდებარე $A$ და $C$ წერტილებს შორის, თუ ცნობილია, რომ $OC$ მონაკვეთის სიგრძე $OA$ და $OB$ მონაკვეთების სიგრძეთა ჯამის ტოლია?",
    options: ["$5$", "$20$", "$80$", "$100$", "$160$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\varphi_A=20$ ვ, $\\varphi_B=60$ ვ, $OC=OA+OB$<br><strong>საძიებელია:</strong> $\\varphi_A-\\varphi_C$<br><br>$\\varphi=\\frac{kq}{r}$, ანუ $r=\\frac{kq}{\\varphi}$: $OA=\\frac{kq}{20}$, $OB=\\frac{kq}{60}$.<br><br>$OC=kq\\left(\\frac1{20}+\\frac1{60}\\right)=\\frac{kq}{15}$, $\\varphi_C=15$ ვ.<br><br>$\\varphi_A-\\varphi_C=5$ ვ.<br><br><strong>პასუხი:</strong> ა) $5$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "უძრავი დამუხტული ნაწილაკის მიერ შექმნილი ელ. ველის დაძაბულობის მოდული ძალწირის $A$ წერტილში $360$ ვ/მ-ია, იმავე ძალწირის $B$ წერტილში — $90$ ვ/მ. <strong>რამდენი ვ/მ</strong> იქნება დაძაბულობის მოდული $AB$ მონაკვეთის შუა წერტილში?",
    options: ["$60$", "$160$", "$150$", "$100$", "$5$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $E_A=360$ ვ/მ, $E_B=90$ ვ/მ<br><strong>საძიებელია:</strong> $E$ შუაში<br><br>$E\\sim\\frac1{r^2}$: $\\frac{r_B}{r_A}=\\sqrt{\\frac{360}{90}}=2$, $r_B=2r_A$.<br><br>შუა წერტილი (ძალწირზე, მუხტის ერთ მხარეს): $r=\\frac{r_A+2r_A}{2}=1{,}5r_A$.<br><br>$E=\\frac{360}{1{,}5^2}=160$ ვ/მ.<br><br><strong>პასუხი:</strong> ბ) $160$",
    tags: [],
    area: "electricity",
    topics: ["field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "$3$ მკფ ტევადობის გამტარი დამუხტულია $4$ ვ პოტენციალამდე, მისგან დიდი მანძილით დაშორებული $6$ მკფ ტევადობის გამტარი დამუხტულია $3$ ვ პოტენციალამდე. <strong>რამდენი მკკ</strong> მუხტი გაივლის მიმყვან სადენში, რომლითაც დამუხტულ გამტარებს ერთმანეთთან შევაერთებთ? მიიჩნიეთ, რომ მიმყვან სადენზე მუხტი არ გროვდება.",
    options: ["$0{,}4$", "$4{,}5$", "$2$", "$4$", "$7$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $C_1=3$ მკფ, $\\varphi_1=4$ ვ; $C_2=6$ მკფ, $\\varphi_2=3$ ვ<br><strong>საძიებელია:</strong> $\\Delta q$<br><br>მუხტები: $q_1=12$ მკკ, $q_2=18$ მკკ. შეერთების შემდეგ პოტენციალები თანაბრდება: $\\varphi=\\frac{12+18}{3+6}=\\frac{10}{3}$ ვ.<br><br>პირველზე დარჩა $3\\cdot\\frac{10}{3}=10$ მკკ — სადენში გაიარა $2$ მკკ.<br><br><strong>პასუხი:</strong> გ) $2$",
    tags: [],
    area: "electricity",
    topics: ["capacitance","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-10/images/2025-26-q2-3.webp",
    question: "$u$ ძაბვაზე გაანგარიშებული ერთნაირი ნათურები მიერთებულია ერთმანეთთან სურ. 3-ზე გამოსახული სქემის მიხედვით და ჩართულია $u$ მუდმივი ძაბვის ქსელში. დაადგინეთ <strong>რამდენი ვატია</strong> ერთი ნათურის ნომინალური (რაზეც არის გათვლილი) სიმძლავრე, თუ ცნობილია, რომ მოცემულ სქემაზე გამომუშავებული სიმძლავრე $90$ ვტ-ია.",
    options: ["$150$", "$50$", "$20$", "$70$", "$54$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> ნომინალური ძაბვა $u$, სქემის სიმძლავრე $90$ ვტ<br><strong>საძიებელია:</strong> $P_0$<br><br>ერთი ნათურის წინაღობა $R=\\frac{u^2}{P_0}$. პირველი ნათურის შემდეგ კვანძიდან ერთი ნათურა პირდაპირ ქვედა სადენზე მიდის, პარალელურად კი ორი მიმდევრობითი ($2R$).<br><br>$R_{\\text{ს}}=R+\\frac{R\\cdot2R}{3R}=\\frac{5R}{3}$.<br><br>$P=\\frac{u^2}{5R/3}=\\frac35P_0=90$ ვტ, $P_0=150$ ვტ.<br><br><strong>პასუხი:</strong> ა) $150$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 13
  {
    question: "ორი რეზისტორი ერთმანეთთან შეერთებულია მიმდევრობით და ჩართულია $24$ ვ მუდმივი ძაბვის წრედში. როდესაც ვოლტმეტრი მიაერთეს პირველი რეზისტორის მომჭერებთან, მან აჩვენა $6$ ვ, ხოლო როცა იგივე ვოლტმეტრი მიაერთეს მეორე რეზისტორის მომჭერებთან, აჩვენა $12$ ვ. დაადგინეთ პირველი რეზისტორის წინაღობის ფარდობა მეორე რეზისტორის წინაღობასთან $R_1/R_2$.",
    options: ["$1/3$", "$2/3$", "$1/2$", "$1/4$", "$3/4$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $U=24$ ვ, $U_{V1}=6$ ვ, $U_{V2}=12$ ვ<br><strong>საძიებელია:</strong> $\\frac{R_1}{R_2}$<br><br>ვოლტმეტრი $R_1$-ზე: $\\frac{R_1R_V}{R_1+R_V}:R_2=6:18$, ანუ $3R_1R_V=R_2(R_1+R_V)$.<br>ვოლტმეტრი $R_2$-ზე: $R_1:\\frac{R_2R_V}{R_2+R_V}=12:12$, ანუ $R_1(R_2+R_V)=R_2R_V$.<br><br>მეორიდან $R_1R_2=R_V(R_2-R_1)$; პირველიდან $R_1R_2=R_V(3R_1-R_2)$. ტოლობა: $R_2-R_1=3R_1-R_2$, $R_2=2R_1$.<br><br>$\\frac{R_1}{R_2}=\\frac12$ (ზოგადად ჩვენებების შეფარდება წინაღობების შეფარდებას უდრის: $\\frac{6}{12}$).<br><br><strong>პასუხი:</strong> გ) $1/2$",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "წრედიდან გამორთული დამუხტული ბრტყელი კონდენსატორის ელ. ველის ენერგიის სიმკვრივე $W_0$-ის ტოლია. თუ კონდენსატორის შემონაფენებს შორის მანძილს და მათ შორის სივრცის დიელექტრიკულ შეღწევადობას ორნახევარ-ორნახევარჯერ გავზრდით, მაშინ რისი ტოლი გახდება კონდენსატორის ელ. ველის ენერგიის სიმკვრივე?",
    options: ["$W_0$", "$2W_0$", "$0{,}2W_0$", "$0{,}4W_0$", "$4W_0$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $Q=\\text{const}$, $d'=2{,}5d$, $\\varepsilon'=2{,}5\\varepsilon$<br><strong>საძიებელია:</strong> $w'$<br><br>გამორთულ კონდენსატორზე მუხტი და ზედაპირული სიმკვრივე $\\sigma$ უცვლელია. $E=\\frac{\\sigma}{\\varepsilon\\varepsilon_0}$, სიმკვრივე $w=\\frac{\\varepsilon\\varepsilon_0E^2}{2}=\\frac{\\sigma^2}{2\\varepsilon\\varepsilon_0}$ — $d$-ზე არ არის დამოკიდებული.<br><br>$w'=\\frac{W_0}{2{,}5}=0{,}4W_0$.<br><br><strong>პასუხი:</strong> დ) $0{,}4W_0$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","dielectrics"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    image: "physics-quizzes/class-10/images/2025-26-q2-4.webp",
    question: "სურ. 4-ზე გამოსახულ წრედის უბანზე მოდებული ძაბვა მუდმივია. როცა $K$ ჩამრთველი გამორთულია, ამპერმეტრი $0{,}32$ ა-ს აჩვენებს. <strong>რამდენი ამპერი</strong> იქნება ამპერმეტრის ჩვენება, როცა $K$ ჩამრთველი ჩართულ მდგომარეობაშია?",
    options: ["$0{,}08$", "$4{,}5$", "$0$", "$0{,}2$", "$0{,}4$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $I_1=0{,}32$ ა ($K$ გამორთული)<br><strong>საძიებელია:</strong> $I_2$<br><br>$K$ ამპერმეტრის შემდეგ კვანძს წყაროს ქვედა სადენთან აერთებს, ანუ ჩართვისას პარალელურ წყვილს მოკლედ შეკრავს.<br><br>$K$ გამორთული: $R+R+\\frac R2=2{,}5R$, $I_1=\\frac{U}{2{,}5R}=0{,}32$ ა, $\\frac UR=0{,}8$ ა.<br>$K$ ჩართული: $I_2=\\frac{U}{2R}=0{,}4$ ა.<br><br><strong>პასუხი:</strong> ე) $0{,}4$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 16
  {
    image: "physics-quizzes/class-10/images/2025-26-q2-5.webp",
    question: "გამოთვალეთ <strong>რამდენი ომია</strong> სურ. 5-ზე მოცემული წრედის წინაღობა, თუ ცნობილია, რომ $R_1 = 80$ ომი; $R_2 = 30$ ომი; $R_3 = 100$ ომი; $R_4 = 60$ ომი.",
    options: ["$50$", "$60$", "$30$", "$40$", "$100$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $R_1=80$, $R_2=30$, $R_3=100$, $R_4=60$ ომი<br><strong>საძიებელია:</strong> $R$<br><br>ქვედა სადენი $R_3$-ის მარჯვენა ბოლოს გამოსასვლელ მომჭერთან აერთებს. $R_4$ და $R_2$ ორივე $R_1$-ის მარჯვენა კვანძიდან გამოსასვლელამდე მიდის — პარალელურია: $\\frac{60\\cdot30}{90}=20$ ომი.<br><br>$R_1+20=100$ ომი; ეს შტო პარალელურია $R_3$-ის: $\\frac{100\\cdot100}{200}=50$ ომი.<br><br><strong>პასუხი:</strong> ა) $50$",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 17
  {
    question: "რამდენ განსხვავებულ წინაღობიანი სქემის აწყობაა შესაძლებელი ერთი მაინც რეზისტორის გამოყენებით, თუ გვაქვს სამი ერთნაირი რეზისტორი?",
    options: ["$2$", "$5$", "$7$", "$4$", "$3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> სამი ერთნაირი $R$<br><strong>საძიებელია:</strong> განსხვავებული წინაღობების რაოდენობა<br><br>ერთი: $R$. ორი: $2R$, $\\frac R2$. სამი: $3R$, $\\frac R3$, $R+\\frac R2=\\frac{3R}{2}$, $\\frac{2R\\cdot R}{3R}=\\frac{2R}{3}$.<br><br>სულ $7$ განსხვავებული მნიშვნელობა.<br><br><strong>პასუხი:</strong> გ) $7$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "რამდენი ამპერია დენის ძალა გამტარში, თუ მის განივკვეთში $10^{20}$ ცალი ელექტრონი $4$ წმ-ის განმავლობაში გადის? ელემენტარული მუხტის მოდული $1{,}6 \\cdot 10^{-19}$ კულონია.",
    options: ["$3$", "$10$", "$7$", "$4$", "$5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $N=10^{20}$, $t=4$ წმ<br><strong>საძიებელია:</strong> $I$<br><br>$I=\\frac{Ne}{t}=\\frac{10^{20}\\cdot1{,}6\\cdot10^{-19}}{4}=4$ ა.<br><br><strong>პასუხი:</strong> დ) $4$",
    tags: [],
    area: "electricity",
    topics: ["current-voltage"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "ელექტროჩაიდანში წყლის ადუღებას სჭირდება $90$ წმ. გადამრთველის მეშვეობით შესაძლებელია ვარეგულიროთ ჩაიდნის სპირალის წინაღობა და, შესაბამისად, მასში დენის ძალის სიდიდე (ქსელში ძაბვა უცვლელია). რამდენი წთ დასჭირდება ჩაიდანში იგივე რაოდენობის და ტემპერატურის წყლის ადუღებას, თუ სპირალის წინაღობას გავზრდით $2$-ჯერ? მიიჩნიეთ, რომ სპირალში დენის გავლისას გამოყოფილი სითბო მთლიანად წყლის ადუღებას ხმარდება. გარემოზე და ჩაიდანზე გადაცემულ სითბოს რაოდენობას ნუ გაითვალისწინებთ.",
    options: ["$8$", "$3$", "$9$", "$4$", "$12$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $t=90$ წმ, $R'=2R$, $U=\\text{const}$<br><strong>საძიებელია:</strong> $t'$<br><br>$Q=\\frac{U^2}{R}t$ — იგივე სითბოსთვის $t\\sim R$. $t'=180$ წმ $=3$ წთ.<br><br><strong>პასუხი:</strong> ბ) $3$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 20
  {
    question: "ჰაერში მოთავსებული უსასრულო, თანაბრად დამუხტული სიბრტყის მუხტის ზედაპირული სიმკვრივეა $\\sigma$. რისი ტოლია სიბრტყის მიერ შექმნილი ელ. ველის დაძაბულობის მოდული?",
    options: ["$\\sigma/\\varepsilon_0$", "$2\\sigma/\\varepsilon_0$", "$\\sigma/(2\\varepsilon_0)$", "$4\\sigma/\\varepsilon_0$", "$\\sigma/(4\\varepsilon_0)$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> უსასრულო სიბრტყე, $\\sigma$<br><strong>საძიებელია:</strong> $E$<br><br>გაუსის თეორემა ცილინდრისთვის, რომელიც სიბრტყეს კვეთს: ნაკადი ორივე ფუძეზე $2ES=\\frac{\\sigma S}{\\varepsilon_0}$.<br><br>$E=\\frac{\\sigma}{2\\varepsilon_0}$.<br><br><strong>პასუხი:</strong> გ) $\\sigma/(2\\varepsilon_0)$",
    tags: [],
    area: "electricity",
    topics: ["gauss","field-strength"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "ჩაიდანს აქვს ორი სპირალი, მარტო პირველი სპირალი ჩაიდანში წყალს ადუღებს $6$ წთ-ში, როცა სპირალები შეერთებულია პარალელურად და ჩაიდანი ჩართულია ქსელში, წყალი დუღდება $4$ წთ-ში. რამდენ წუთში ადუღდება წყალი ჩაიდანში, თუ ქსელში ჩართული იქნება მხოლოდ მეორე სპირალი? სითბური დანაკარგები უგულებელყავით და გაითვალისწინეთ, რომ ჩაიდანი ყოველ ჯერზე ერთსა და იმავე ქსელშია ჩართული.",
    options: ["$2$", "$40$", "$9$", "$4$", "$12$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $t_1=6$ წთ, პარალელურად $4$ წთ<br><strong>საძიებელია:</strong> $t_2$<br><br>იგივე სითბოსთვის $P\\sim\\frac1t$. პარალელურად სიმძლავრეები იკრიბება: $\\frac1{4}=\\frac16+\\frac1{t_2}$.<br><br>$\\frac1{t_2}=\\frac1{12}$, $t_2=12$ წთ.<br><br><strong>პასუხი:</strong> ე) $12$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "ელექტრონების ნაკადში მუხტის მოცულობითი სიმკვრივეა $\\mu$, ხოლო დენის სიმკვრივე — $j$. დაადგინეთ ელექტრონების მიმართული მოძრაობის სიჩქარე.",
    options: ["$1/(\\mu j)$", "$\\mu j$", "$\\mu/j$", "$j/\\mu$", "$\\mu j^2$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\mu$ (კ/მ$^3$), $j$ (ა/მ$^2$)<br><strong>საძიებელია:</strong> $v$<br><br>$j=\\mu v$ (ერთეულ დროში ერთეულ ფართობზე გადის $v$ სიგრძის „სვეტის“ მუხტი).<br><br>$v=\\frac{j}{\\mu}$.<br><br><strong>პასუხი:</strong> დ) $j/\\mu$",
    tags: [],
    area: "electricity",
    topics: ["current-density"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // 23
  {
    question: "$9$ სმ რადიუსის გამტარი სფეროს ზედაპირზე ელ. ველის პოტენციალი $8$ ვ-ია. <strong>რამდენი ვ/მ-ის</strong> ტოლია ელ. ველის დაძაბულობის მოდული სფეროს ცენტრიდან $6$ სმ მანძილზე?",
    options: ["$0$", "$40$", "$6$", "$4$", "$12$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $R=9$ სმ, $\\varphi=8$ ვ, $r=6$ სმ<br><strong>საძიებელია:</strong> $E$<br><br>$6$ სმ $<9$ სმ — წერტილი გამტარი სფეროს შიგნითაა. გამტარის შიგნით (და დამუხტული გამტარი სფეროს ღრუში) ელ. ველი არ არის: $E=0$.<br><br><strong>პასუხი:</strong> ა) $0$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "ამპერმეტრის გაზომვის ზღვრის $10$-ჯერ გასაზრდელად მას პარალელურად მიუერთეს $1$ ომი წინაღობის გამტარი. რამდენი ომია ამპერმეტრის წინაღობა?",
    options: ["$0{,}4$", "$10$", "$9$", "$18$", "$12$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> ზღვარი $\\times10$, $R_{\\text{შ}}=1$ ომი<br><strong>საძიებელია:</strong> $R_A$<br><br>შუნტში უნდა გაიაროს დენის $\\frac{9}{10}$-მა, ამპერმეტრში — $\\frac1{10}$-მა. ძაბვა ერთნაირია: $R_A\\cdot I=R_{\\text{შ}}\\cdot9I$.<br><br>$R_A=9R_{\\text{შ}}=9$ ომი.<br><br><strong>პასუხი:</strong> გ) $9$",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-10/images/2025-26-q2-6.webp",
    question: "გამოთვალეთ <strong>რამდენი ომია</strong> სურ. 6-ზე მოცემული წრედის სრული წინაღობა $A$ და $B$ წერტილებს შორის, თუ $R = 20$ ომი.",
    options: ["$0$", "$10$", "$6$", "$40$", "$5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $R=20$ ომი<br><strong>საძიებელია:</strong> $R_{AB}$<br><br>$A$-დან: $2R$ პარალელურად $R+R=2R$-თან: $R$. ამ ბლოკის მეორე ბოლო ქვედა ჯგუფის ზედა სადენთანაა.<br><br>ქვედა ჯგუფი ($B$-მდე): სამი $6R$ და $R+R=2R$ — ყველა პარალელურად: $\\frac{6R}{3}=2R$, $2R\\parallel2R=R$.<br><br>$R_{AB}=R+R=2R=40$ ომი.<br><br><strong>პასუხი:</strong> დ) $40$",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  }
];
