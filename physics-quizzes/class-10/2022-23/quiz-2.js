const quizData = [
  // #1
  {
    intro:"ელექტრული მუდმივა $\\varepsilon_0 = 9 \\cdot 10^{-12}$კ$^2$/ნ $\\cdot$ მ$^2$ <br><br> $1$ მგ$ = 10^{-6}$ კგ, $1$ მნ$ = 10^{-3}$ ნ, $1$ მკკ$ = 10^{-6}$ კ, $1$ ნკ$ = 10^{-9}$ კ, $1$ კვ/მ$ = 1000$ ვ/მ, $1$ მჯ$ = 10^{-3}$ ჯ, $1$ მა$ = 10^{-3}$ ა, $1$ კომი$ = 1000$ ომი",
    question: "$0{,}5$ ფ ელექტროტევადობის კონდენსატორი დამუხტულია $4$ვ ძაბვამდე. მას პარალელურად მიუერთეს იგივე ტევადობის დაუმუხტავი კონდენსატორი. რისი ტოლია ამ ორი კონდენსატორისაგან შედგენილი სისტემის ენერგია?",
    options: ["$2$ ჯ", "$4$ ჯ", "$8$ ჯ", "$1$ ჯ", "$32$ ჯ"],
    correct: 0,
    solution: "მუხტი $q=CU=0{,}5\\cdot4=2$ კ ინახება და ორ კონდენსატორზე ნაწილდება; სისტემის ტევადობა $1$ ფ.<br><br>$W=\\frac{q^2}{2C}=\\frac{4}{2}=2$ ჯ (ნაწილი ენერგიისა სადენებში სითბოდ გადაიქცა).<br><br><strong>პასუხი:</strong> ა) $2$ ჯ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #2
  {
    image: "physics-quizzes/class-10/images/image17.webp",
    question: "ნახაზზე მოცემულ წრედის უბანს $K$ ჩამრთველის ჩართვამდე ქონდა $3$ ნფ ელექტროტევადობა. $K$ ჩამრთველის ჩართვის შემდეგ მოცემული უბნის ელექტროტევადობა გახდა $4$ ნფ. რისი ტოლია უცნობი $C_x$ კონდენსატორის ელექტროტევადობა?",
    options: ["$7$ ნფ", "$12$ ნფ", "$6$ ნფ", "$18$ ნფ", "$1$ ნფ"],
    correct: 2,
    solution: "ჩამრთველის ჩართვამდე ოთხი $C$ მიმდევრობითაა: $\\frac C4=3$ ⇒ $C=12$ ნფ.<br><br>ჩართვის შემდეგ $C_x$ მეორე და მესამე კონდენსატორს ($\\frac C2=6$ ნფ) უერთდება პარალელურად.<br><br>$\\frac1{12}+\\frac1{12}+\\frac{1}{6+C_x}=\\frac14$ ⇒ $\\frac1{6+C_x}=\\frac1{12}$ ⇒ $C_x=6$ ნფ.<br><br><strong>პასუხი:</strong> გ) $6$ ნფ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #3
  {
    question: "$50$ მკფ ელექტროტევადობის კონდენსატორის ელექტრული ველის დაძაბულობის მოდული $200$ ვ/მ-ია. ფირფიტებს შორის მანძილი $2$ მმ-ია. რისი ტოლია კონდენსატორის მუხტი?",
    options: ["$40$ მკკ", "$100$ მკკ", "$20$ მკკ", "$50$ მკკ", "$80$ მკკ"],
    correct: 2,
    solution: "$U=Ed=200\\cdot0{,}002=0{,}4$ ვ.<br><br>$q=CU=50\\cdot10^{-6}\\cdot0{,}4=2\\cdot10^{-5}$ კ $=20$ მკკ.<br><br><strong>პასუხი:</strong> გ) $20$ მკკ",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #4
  {
    question: "$10$ მკფ ელექტროტევადობის კონდენსატორი მიერთებულია მუდმივი დენის წყაროსთან, რომლის ძაბვა $10$ ვ-ია. რისი ტოლი გახდება კონდენსატორის ენერგია თუ შემონაფენებს შორის სივრცეს შევავსებთ $\\varepsilon=2$ დიელექტრიკული შეღწევადობის მქონე დიელექტრიკით?",
    options: ["$0{,}5$ მჯ", "$1$ მჯ", "$2$ მჯ", "$4$ მჯ", "$20$ მჯ"],
    correct: 1,
    solution: "წყაროსთან მიერთებულ კონდენსატორზე ძაბვა $10$ ვ რჩება, ტევადობა ორჯერ იზრდება: $C=20$ მკფ.<br><br>$W=\\frac{CU^2}{2}=\\frac{20\\cdot10^{-6}\\cdot100}{2}=10^{-3}$ ჯ $=1$ მჯ.<br><br><strong>პასუხი:</strong> ბ) $1$ მჯ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #5
  {
    image: "physics-quizzes/class-10/images/image18.webp",
    question: "ბრტყელი ჰაერიანი კონდენსატორის შემონაფენების პარალელურად შეიტანეს $\\varepsilon=2$ დიელექტრიკული შეღწევადობის მქონე დიელექტრიკული ფირფიტა, როგორც ნახაზზე არის ნაჩვენები. ფირფიტებს შორის მანძილი არის $d$, შემონაფენების ფართობი $S$, ხოლო დიელექტრიკული ფირფიტის სისქე $d/2$. რამდენჯერ შეიცვლება კონდენსატორის ელექტროტევადობა მასში დიელექტრიკის შეტანის შემდეგ? (შემონაფენების ზომები გაცილებით დიდია მათ შორის მანძილზე. ნაპირა ეფექტები არ გაითვალისწინოთ).",
    options: ["$3$", "$\\frac{8}{5}$", "$\\frac{5}{3}$", "$4$", "$\\frac{7}{6}$"],
    correct: 4,
    solution: "დიელექტრიკი ფართობის ნახევარს ფარავს: ეს ორი პარალელური კონდენსატორია. $C_0=\\frac{\\varepsilon_0S}{d}$.<br><br>დიელექტრიკის გარეშე ნახევარი: $\\frac{C_0}{2}$.<br><br>მეორე ნახევარი — ორი მიმდევრობითი ფენა: ჰაერი $\\frac{\\varepsilon_0S/2}{d/2}=C_0$, დიელექტრიკი $2C_0$; ერთად $\\frac{2C_0}{3}$.<br><br>$C=\\frac{C_0}{2}+\\frac{2C_0}{3}=\\frac76C_0$.<br><br><strong>პასუხი:</strong> ე) $\\frac{7}{6}$",
    tags: [],
    area: "electricity",
    topics: ["capacitance","dielectrics","capacitor-circuits"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #6
  {
    image: "physics-quizzes/class-10/images/image19.webp",
    question: "$10^{-8}$გ მასისა და $-1,8\\cdot 10^{-14}$კ მუხტის მქონე მტვრის ნამცეცი შეიჭრა ბრტყელი ჰაერიანი კონდენსატორის ელექტრულ ველში ფირფიტებს შორის შუაწერტილში. რა მინიმალური სიჩქარით უნდა შეფრინდეს ნაწილაკი, რომ მან კონდენსატორი გაიაროს ისე, რომ ფირფიტებს არ შეეხოს. კონდენსატორის ფირფიტების სიგრძე $10$ სმ-ია, მათ შორის მანძილი $1$ სმ-ია, ხოლო ძაბვა ფირფიტებზე $5000$ ვ-ია. (ელექტროსტატიკური ძალის გარდა სხვა ძალები არ გაითვალისწინოთ)",
    options: ["$12$ მ/წმ", "$18$ მ/წმ", "$50$ მ/წმ", "$30$ მ/წმ", "$90$ მ/წმ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=10^{-11}$ კგ, $q=1{,}8\\cdot10^{-14}$ კ, $L=0{,}1$ მ, $d=0{,}01$ მ, $U=5000$ ვ<br><strong>საძიებელია:</strong> $v_{min}$<br><br>$E=\\frac Ud=5\\cdot10^5$ ვ/მ, $a=\\frac{qE}{m}=900$ მ/წმ$^2$ (დადებითი ფირფიტისკენ).<br><br>ფირფიტას რომ არ შეეხოს, გავლის დროში გადახრა $\\frac d2$-ს არ უნდა აღემატებოდეს: $\\frac{a}{2}\\left(\\frac Lv\\right)^2\\le0{,}005$.<br><br>$\\frac Lv\\le\\sqrt{\\frac{0{,}01}{900}}=\\frac1{300}$ წმ ⇒ $v\\ge30$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $30$ მ/წმ",
    tags: [],
    area: "electricity",
    topics: ["field-strength","horizontal-launch"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #7
  {
    image: "physics-quizzes/class-10/images/image20.webp",
    question: "ნახაზზე ნაჩვენებია თანაბრად დამუხტული ფირფიტები. $A$ წერტილში ელექტრული ველის დაძაბულობაა $3000$ ვ/მ. $B$ წერტილში ელექტრული ველის დაძაბულობაა $1000$ ვ/მ. ($A$ და $B$ წერტილი იმყოფება ფირფიტებთან ახლოს) იპოვეთ პირველი ფირფიტის მუხტის სიმკვრივე.",
    options: ["$3{,}6 \\cdot 10^{-8}$ კ/მ$^2$", "$1{,}8 \\cdot 10^{-8}$ კ/მ$^2$", "$9 \\cdot 10^{-9}$ კ/მ$^2$", "$7{,}2 \\cdot 10^{-8}$ კ/მ$^2$", "$2 \\cdot 10^{-8}$ კ/მ$^2$"],
    correct: 0,
    solution: "$A$ ფირფიტებს შორისაა: $E_A=\\frac{|\\sigma_1-\\sigma_2|}{2\\varepsilon_0}$; $B$ გარეთ: $E_B=\\frac{|\\sigma_1+\\sigma_2|}{2\\varepsilon_0}$.<br><br>$\\sigma_1-\\sigma_2=2\\varepsilon_0\\cdot3000$, $\\sigma_1+\\sigma_2=2\\varepsilon_0\\cdot1000$ ⇒ $\\sigma_1=\\varepsilon_0\\cdot4000=9\\cdot10^{-12}\\cdot4000=3{,}6\\cdot10^{-8}$ კ/მ$^2$.<br><br><strong>პასუხი:</strong> ა) $3{,}6 \\cdot 10^{-8}$ კ/მ$^2$",
    tags: [],
    area: "electricity",
    topics: ["gauss","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // #8
  {
    image: "physics-quizzes/class-10/images/image21.webp",
    question: "იპოვეთ ნახაზზე ნაჩვენები კონდენსატორთა ბატარეის ტევადობა. ყველა კონდენსატორის ტევადობაა $C$.",
    options: ["$\\frac{8}{5}C$", "$\\frac{6}{5}C$", "$\\frac{3}{4}C$", "$\\frac{5}{3}C$", "$\\frac{2}{3}C$"],
    correct: 3,
    solution: "ზედა სადენი მეორე კვანძს მარჯვენა მომჭერთან აერთებს, ამიტომ მესამე კონდენსატორი მეორის პარალელურია: $2C$.<br><br>მარცხენა მომჭერიდან მარჯვენამდე: პირველი $C$ პირდაპირ, და ქვედა $C$ მიმდევრობით $2C$-სთან: $\\frac{2C}{3}$.<br><br>$C_{ბ}=C+\\frac{2C}{3}=\\frac53C$.<br><br><strong>პასუხი:</strong> დ) $\\frac{5}{3}C$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #9
  {
    question: "ორ პარალელურ $q$ და $-q$ მუხტით დამუხტულ ფირფიტას შორის ელექტროსტატიკური ველის ენერგიის სიმკვრივე არის $0{,}02$ ჯ/მ$^3$. ფირფიტებს შორის ჰაერია. ფირფიტების ფართობია $100$ სმ$^2$. იპოვეთ ფირფიტების მუხტის მოდული.",
    options: ["$8$ ნკ", "$6$ ნკ", "$4$ ნკ", "$2$ ნკ", "$1$ ნკ"],
    correct: 1,
    solution: "$w=\\frac{\\varepsilon_0E^2}{2}$ და $E=\\frac{q}{\\varepsilon_0S}$ ⇒ $w=\\frac{q^2}{2\\varepsilon_0S^2}$.<br><br>$q=S\\sqrt{2\\varepsilon_0w}=10^{-2}\\sqrt{2\\cdot9\\cdot10^{-12}\\cdot0{,}02}=10^{-2}\\cdot6\\cdot10^{-7}=6\\cdot10^{-9}$ კ $=6$ ნკ.<br><br><strong>პასუხი:</strong> ბ) $6$ ნკ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","gauss"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #10
  {
    image: "physics-quizzes/class-10/images/image22.webp",
    question: "ნახაზზე მოცემულია გამტარში გამავალი მუხტის დროზე დამოკიდებულების გრაფიკი. რისი ტოლია დენის ძალა გამტარში?",
    options: ["$2$ ა", "$0{,}5$ ა", "$0{,}01$ ა", "$1$ ა", "$0{,}05$ ა"],
    correct: 4,
    solution: "$I=\\frac{\\Delta q}{\\Delta t}=\\frac{0{,}25}{5}=0{,}05$ ა.<br><br><strong>პასუხი:</strong> ე) $0{,}05$ ა",
    tags: [],
    area: "electricity",
    topics: ["current-voltage"],
    grade: 10,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },

  // #11
  {
    question: "$120$ ვ ძაბვის ქსელში მიმდევრობით ჩართეს ორი წინაღობა. დენის ძალა უბანზე აღმოჩნდა $3$ა, ხოლო იმავე ქსელში მათი პარალელურად ჩართვისას კი $16$ა. რისი ტოლია წინაღობები?",
    options: ["$5$ ომი და $35$ ომი", "$10$ ომი და $30$ ომი", "$20$ ომი და $20$ ომი", "$15$ ომი და $25$ ომი", "$18$ ომი და $22$ ომი"],
    correct: 1,
    solution: "მიმდევრობით: $R_1+R_2=\\frac{120}{3}=40$ ომი; პარალელურად: $\\frac{R_1R_2}{40}=\\frac{120}{16}=7{,}5$ ⇒ $R_1R_2=300$.<br><br>$R_1$ და $R_2$ არის $x^2-40x+300=0$-ის ფესვები: $10$ და $30$ ომი.<br><br><strong>პასუხი:</strong> ბ) $10$ ომი და $30$ ომი",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #12
  {
    question: "$R_1 = 3$ ომი წინაღობის და $R_2 = 6$ ომი წინაღობის რეზისტორი ჩართულია მიმდევრობით მუდმივი დენის წრედში. რისი ტოლია პირველ რეზისტორზე გამოყოფილი სიმძლავრის შეფარდება მეორე რეზისტორზე გამოყოფილ სიმძლავრესთან $\\frac{P_1}{P_2}$?",
    options: ["$0{,}5$", "$1$", "$1{,}5$", "$2$", "$2{,}5$"],
    correct: 0,
    solution: "მიმდევრობით დენი ერთნაირია, $P=I^2R\\sim R$: $\\frac{P_1}{P_2}=\\frac36=0{,}5$.<br><br><strong>პასუხი:</strong> ა) $0{,}5$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #13
  {
    image: "physics-quizzes/class-10/images/image23.webp",
    taskCount: 4,
    task:"ნახაზზე მოცემულ სქემაში $R_1=R_2=16$ ომი, $R_3 = 8$ ომი, $R_4=R_5=4$ ომი, $R_6 = 12$ ომი. ძაბვა $AB$ მომჭერებზე $44$ ვ-ია. მოცემული პირობის მიხედვით უპასუხეთ $13–16$ კითხვებს.",
    question: "იპოვეთ $AB$ უბნის სრული წინაღობა.",
    options: ["$44$ ომი", "$22$ ომი", "$11$ ომი", "$4$ ომი", "$2$ ომი"],
    correct: 2,
    solution: "$R_1\\|R_2\\|R_3$: $\\frac1R=\\frac1{16}+\\frac1{16}+\\frac18=\\frac14$ ⇒ $4$ ომი. $R_5\\|R_6=\\frac{4\\cdot12}{16}=3$ ომი.<br><br>$R=4+4+3=11$ ომი.<br><br><strong>პასუხი:</strong> გ) $11$ ომი",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #14
  {
    image: "physics-quizzes/class-10/images/image23.webp",
    question: "იპოვეთ დენის ძალა $R_1$ წინაღობაში.",
    options: ["$1{,}5$ ა", "$4$ ა", "$2$ ა", "$1$ ა", "$0{,}5$ ა"],
    correct: 3,
    solution: "$I=\\frac{44}{11}=4$ ა. სამი პარალელური რეზისტორის უბანზე $U=4\\cdot4=16$ ვ.<br><br>$I_1=\\frac{16}{16}=1$ ა.<br><br><strong>პასუხი:</strong> დ) $1$ ა",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #15
  {
    image: "physics-quizzes/class-10/images/image23.webp",
    question: "იპოვეთ ძაბვა $R_4$ წინაღობაზე.",
    options: ["$44$ ვ", "$12$ ვ", "$8$ ვ", "$22$ ვ", "$16$ ვ"],
    correct: 4,
    solution: "$R_4$-ში მთელი დენი გადის: $U_4=4\\cdot4=16$ ვ.<br><br><strong>პასუხი:</strong> ე) $16$ ვ",
    tags: [],
    area: "electricity",
    topics: ["ohm-section"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #16
  {
    image: "physics-quizzes/class-10/images/image23.webp",
    question: "იპოვეთ $CD$ უბანზე გამოყოფილი სიმძლავრე.",
    options: ["$121$ ვტ", "$16$ ვტ", "$9$ ვტ", "$48$ ვტ", "$176$ ვტ"],
    correct: 3,
    solution: "$CD$ უბნის წინაღობა $3$ ომი, დენი $4$ ა: $P=I^2R=16\\cdot3=48$ ვტ.<br><br><strong>პასუხი:</strong> დ) $48$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #17
  {
    question: "$9$ ვ იდეალური დენის წყაროს წრედში ჩართულია მხოლოდ $1$ კომი, $2$ კომი და $3$ კომი წინაღობის რეზისტორები. რისი ტოლია წრედში შესაძლო მაქსიმალური დენი? ცნობილია, რომ არცერთ წინაღობაზე ძაბვა ნული არ არის.",
    options: ["$18$ მა", "$16{,}5$ მა", "$27$ მა", "$3$ მა", "$1{,}5$ მა"],
    correct: 1,
    solution: "დენი მაქსიმალურია, როცა წინაღობა მინიმალურია; არცერთი რეზისტორი არ უნდა იყოს მოკლედ ჩართული. ყველაზე მცირე წინაღობას სამივეს პარალელური შეერთება იძლევა.<br><br>$\\frac1R=1+\\frac12+\\frac13=\\frac{11}6$ ⇒ $R=\\frac6{11}$ კომი, $I=\\frac{9\\cdot11}{6}=16{,}5$ მა.<br><br><strong>პასუხი:</strong> ბ) $16{,}5$ მა",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #18
  {
    image: "physics-quizzes/class-10/images/image24.webp",
    taskCount: 2,
    task:"ნახაზზე მოცემულ სქემაში ჩართულია რვა ერთნაირი ნათურა. ჩათვალეთ რომ ძაბვა $A$ და $B$ წერტილებს შორის უცვლელია და ნათურების წინაღობა დამოკიდებული არ არის ძაბვაზე. არცერთი ნათურა განხილულ შემთხვევებში არ იწვება. $K$ ჩამრთველი გამორთულ მდგომარეობაშია. პირველ ნათურაზე გამოყოფილი სიმძლავრეა $P$. მოცემული პირობის მიხედვით უპასუხეთ $18–19$ კითხვებს.",
    question: "განსაზღვრეთ $K$ ჩამრთველის ჩართვის შემდეგ პირველ ნათურაზე გამოყოფილი სიმძლავრე.",
    options: ["$0{,}36P$", "$0{,}72P$", "$1{,}44P$", "$2{,}16P$", "$2{,}88P$"],
    correct: 2,
    solution: "ჩამრთველის ჩართვამდე $1,2,3,4,5,6$ მიმდევრობითაა: $6R$, $P=\\frac{U^2}{36R}$.<br><br>ჩართვის შემდეგ $3$–$4$ ($2R$) და $7$–$8$ ($2R$) პარალელურია ($R$), სრული $5R$: $P_1'=\\frac{U^2}{25R}$.<br><br>$\\frac{P_1'}{P}=\\frac{36}{25}=1{,}44$.<br><br><strong>პასუხი:</strong> გ) $1{,}44P$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #19
  {
    image: "physics-quizzes/class-10/images/image24.webp",
    question: "განსაზღვრეთ $K$ ჩამრთველის ჩართვის შემდეგ მე-$8$ ნათურაზე გამოყოფილი სიმძლავრე.",
    options: ["$0{,}36P$", "$0{,}72P$", "$1{,}44P$", "$2{,}16P$", "$2{,}88P$"],
    correct: 0,
    solution: "მე-$8$ ნათურაში სრული დენის ნახევარი გადის: $I_8=\\frac{U}{10R}$.<br><br>$P_8=\\frac{U^2}{100R}=\\frac{36}{100}P=0{,}36P$.<br><br><strong>პასუხი:</strong> ა) $0{,}36P$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #20
  {
    image: "physics-quizzes/class-10/images/image24.webp",
    question: "ნახაზზე მოცემულ სქემაში ჩართული ერთნაირი ნათურები გაანგარიშებულია $200$ვ ძაბვაზე და $100$ ვტ სიძლავრეზე. იპოვეთ $AB$ უბანზე გამოყოფილი სიმძლავრე, თუ $A$ და $B$ წერტილებს შორის ძაბვა $100$ვ-ია და $K$ ჩამრთველი ჩართულია.",
    options: ["$5$ ვტ", "$10$ ვტ", "$20$ ვტ", "$40$ ვტ", "$100$ ვტ"],
    correct: 0,
    solution: "ნათურის წინაღობა: $R=\\frac{200^2}{100}=400$ ომი. ჩამრთველი ჩართულია — სრული წინაღობა $5R=2000$ ომი.<br><br>$P=\\frac{U^2}{5R}=\\frac{100^2}{2000}=5$ ვტ.<br><br><strong>პასუხი:</strong> ა) $5$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #21
  {
    question: "გამოსახეთ $k$ ელექტრული მუდმივას ერთეული $SI$ სისტემის სხვა ერთეულების (კგ,მ,წმ,კ) საშუალებით.",
    options: ["$\\frac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{კ}^2 \\cdot \\text{წმ}^2}$", "$\\frac{\\text{კგ} \\cdot \\text{მ}^3}{\\text{კ}^2 \\cdot \\text{წმ}^2}$", "$\\frac{\\text{კგ} \\cdot \\text{მ}}{\\text{კ} \\cdot \\text{წმ}^2}$", "$\\frac{\\text{კგ} \\cdot \\text{მ}^3}{\\text{კ} \\cdot \\text{წმ}^2}$", "$\\frac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{კ} \\cdot \\text{წმ}^2}$"],
    correct: 1,
    solution: "$k=\\frac{Fr^2}{q^2}$: $\\frac{\\text{კგ}\\cdot\\text{მ}\\cdot\\text{წმ}^{-2}\\cdot\\text{მ}^2}{\\text{კ}^2}=\\frac{\\text{კგ}\\cdot\\text{მ}^3}{\\text{კ}^2\\cdot\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{\\text{კგ} \\cdot \\text{მ}^3}{\\text{კ}^2 \\cdot \\text{წმ}^2}$",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // #22
  {
    question: "წერტილოვანი მუხტის ძალწირის $A$ და $B$ წერტილებში პოტენციალები შესაბამისად $16$ და $4$ ვოლტია. იპოვეთ პოტენციალი $AB$ მონაკვეთის შუაწერტილში.",
    options: ["$0{,}4$ ვ", "$0{,}8$ ვ", "$1{,}6$ ვ", "$3{,}2$ ვ", "$6{,}4$ ვ"],
    correct: 4,
    solution: "$\\varphi=\\frac{kq}{r}$: $r_A=\\frac{kq}{16}$, $r_B=\\frac{kq}{4}$ (ერთ ძალწირზე, ერთ მხარეს).<br><br>შუაწერტილი: $r=\\frac{r_A+r_B}{2}=\\frac{5kq}{32}$ ⇒ $\\varphi=\\frac{32}{5}=6{,}4$ ვ.<br><br><strong>პასუხი:</strong> ე) $6{,}4$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #23
  {
    question: "წერტილოვანი მუხტის ძალწირის $A$ და $B$ წერტილებში ელექტრული ველის დაძაბულობა შესაბამისად $1600$ და $100$ ვ/მ -ია. იპოვეთ ელექტრული ველის დაძაბულობა $AB$ მონაკვეთის შუაწერტილში.",
    options: ["$425$ ვ/მ", "$850$ ვ/მ", "$128$ ვ/მ", "$256$ ვ/მ", "$512$ ვ/მ"],
    correct: 3,
    solution: "$E=\\frac{kq}{r^2}$ ⇒ $r=\\sqrt{\\frac{kq}{E}}$: $r_A\\sim\\frac1{40}$, $r_B\\sim\\frac1{10}$.<br><br>შუაწერტილი: $r\\sim\\frac{1/40+4/40}{2}=\\frac1{16}$ ⇒ $E=16^2=256$ ვ/მ.<br><br><strong>პასუხი:</strong> დ) $256$ ვ/მ",
    tags: [],
    area: "electricity",
    topics: ["field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #24
  {
    question: "ერთგვაროვანი ელექტრული ველის დაძაბულობა $100$ ვ/მ -ია. რისი ტოლია ერთი და იგივე ძალწირის $5$ სმ-ით დაშორებულ ორ წერტილს შორის პოტენციალთა სხვაობა?",
    options: ["$20$ ვ", "$10$ ვ", "$5$ ვ", "$4$ ვ", "$25$ ვ"],
    correct: 2,
    solution: "$U=Ed=100\\cdot0{,}05=5$ ვ.<br><br><strong>პასუხი:</strong> გ) $5$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #25
  {
    question: "რამდენჯერ გაიზრდება ერთგვაროვან ელექტრულ ველში მოძრავი დამუხტული მტვრის ნამცეცის აჩქარება, თუ მის მუხტს გავზრდით $5$-ჯერ, ხოლო ველის დაძაბულობას შევამცირებთ $4$-ჯერ (სიმძიმის ძალა და ჰაერის წინააღმდეგობა არ გაითვალისწინოთ).",
    options: ["$3{,}25$", "$1{,}25$", "$1{,}5$", "$2$", "$2{,}25$"],
    correct: 1,
    solution: "$a=\\frac{qE}{m}$: $\\frac{5}{4}=1{,}25$-ჯერ.<br><br><strong>პასუხი:</strong> ბ) $1{,}25$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","newton-2"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  }
];
