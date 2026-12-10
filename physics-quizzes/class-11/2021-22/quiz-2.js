const quizData = [
  // #1
  {
    question: "რხევითი კონტური შედგება $C$ ტევადობის კონდენსატორისაგან და $L$ ინდუქციურობის კოჭასაგან. როგორ შეიცვლება ამ კონტურში თავისუფალი ელექტრომაგნიტური რხევის პერიოდი, თუ კონდენსატორის ტევადობასა და კოჭას ინდუქციურობას $3$-ჯერ გავზრდით.",
    options: ["$3$-ჯერ გაიზრდება", "არ შეიცვლება", "$3$-ჯერ შემცირდება", "$9$-ჯერ გაიზრდება", "$9$-ჯერ შემცირდება"],
    correct: 0,
    solution: "$T=2\\pi\\sqrt{LC}$. თუ $L$ და $C$ ორივე $3$-ჯერ იზრდება, ნამრავლი $LC$ იზრდება $9$-ჯერ, ფესვი კი $3$-ჯერ.<br><br><strong>პასუხი:</strong> ა) $3$-ჯერ გაიზრდება",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #2
  {
    question: "რხევით კონტურში თავისუფალი რხევისას დენის ძალის ამპლიტუდა $100$ მა-ია, კონდენსატორის ტევადობა $1$ მკფ, ხოლო კოჭას ინდუქციურობა $1$ ჰნ. მაშინ რხევითი კონტურის კონდენსატორზე ძაბვის ამპლიტუდაა (აქტიური წინაღობა არ გაითვალისწინოთ):",
    options: ["$10$ ვ", "$50$ ვ", "$150$ ვ", "$75$ ვ", "$100$ ვ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $I_m=0{,}1$ ა, $C=10^{-6}$ ფ, $L=1$ ჰნ<br><strong>საძიებელია:</strong> $U_m$<br><br>ენერგია კოჭიდან კონდენსატორზე გადადის: $\\frac{LI_m^2}{2}=\\frac{CU_m^2}{2}$.<br><br>$U_m=I_m\\sqrt{\\frac LC}=0{,}1\\cdot\\sqrt{10^6}=100$ ვ.<br><br><strong>პასუხი:</strong> ე) $100$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // #3
  {
    question: "რხევითი კონტურის კონდენსატორის შემონაფენებზე მუხტი იცვლება კანონით: $q = 3 \\cdot 10^{-7} \\cdot \\cos (800 \\pi t)$. კოჭას ინდუქციურობაა $2$ ჰნ. მაშინ კონდენსატორის ტევადობაა (აქტიური წინაღობა არ გაითვალისწინოთ):",
    options: ["$\\frac{1}{800 \\pi}$", "$\\frac{3}{800 \\pi}$", "$\\frac{1}{2(800 \\pi)^2}$", "$\\frac{3}{(800 \\pi)^2}$", "$\\frac{3}{400 \\pi}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\omega=800\\pi$ რად/წმ, $L=2$ ჰნ<br><strong>საძიებელია:</strong> $C$<br><br>$\\omega=\\frac{1}{\\sqrt{LC}}$ ⇒ $C=\\frac{1}{\\omega^2L}=\\frac{1}{2(800\\pi)^2}$ ფ.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{2(800 \\pi)^2}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #4
  {
    taskCount: 3,
    task:"$220$ ვ მაქსიმალური ძაბვისა და $50$ ჰც სიხშირის ჰარმონიულად ცვლადი დენის წრედში მიმდევრობით ჩართულია $0,04$ ჰნ ინდუქციურობის კოჭა (კოჭა იდეალურია) და $3 \\pi$ ომი წინაღობის რეზისტორი. უპასუხეთ $4-6$ კითხვებს:",
    question: "რისი ტოლია კოჭას ინდუქციური წინაღობა?",
    options: ["$5 \\pi$ ომი", "$4 \\pi$ ომი", "$16 \\pi$ ომი", "$25 \\pi$ ომი", "$3 \\pi$ ომი",],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $U_m=220$ ვ, $\\nu=50$ ჰც, $L=0{,}04$ ჰნ, $R=3\\pi$ ომი<br><strong>საძიებელია:</strong> $X_L$<br><br>$X_L=\\omega L=2\\pi\\nu L=100\\pi\\cdot0{,}04=4\\pi$ ომი.<br><br><strong>პასუხი:</strong> ბ) $4 \\pi$ ომი",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #5
  {
    question: "რისი ტოლია კოჭაში დენის მაქსიმალური მნიშვნელობა?",
    options: ["$\\frac{88}{\\pi}$ა", "$\\frac{22}{\\pi}$ა", "$\\frac{44}{3\\pi}$ა", "$\\frac{44}{\\pi}$ა", "$\\frac{22}{3\\pi}$ა"],
    correct: 3,
    solution: "სრული წინაღობა: $Z=\\sqrt{R^2+X_L^2}=\\sqrt{(3\\pi)^2+(4\\pi)^2}=5\\pi$ ომი.<br><br>$I_m=\\frac{U_m}{Z}=\\frac{220}{5\\pi}=\\frac{44}{\\pi}$ ა.<br><br><strong>პასუხი:</strong> დ) $\\frac{44}{\\pi}$ა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #6
  {
    question: "რისი ტოლია რეზისტორში დენის მაქსიმალური სიმძლავრე?",
    options: ["$\\frac{7744}{\\pi}$ვტ", "$\\frac{9680}{\\pi}$ვტ", "$\\frac{2904}{\\pi}$ვტ", "$\\frac{5808}{\\pi}$ვტ", "$\\frac{3872}{\\pi}$ვტ"],
    correct: 3,
    solution: "სიმძლავრე გამოიყოფა მხოლოდ რეზისტორში; მაქსიმალური მყისიერი სიმძლავრე $P_m=I_m^2R$.<br><br>$P_m=\\frac{44^2}{\\pi^2}\\cdot3\\pi=\\frac{1936\\cdot3}{\\pi}=\\frac{5808}{\\pi}$ ვტ.<br><br><strong>პასუხი:</strong> დ) $\\frac{5808}{\\pi}$ვტ",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit","ac-power"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #7
  {
    image: "physics-quizzes/class-11/images/image12.webp",
    question: "ნახაზზე გამოსახულია ოთხი რხევითი კონტურის კონდენსატორების ტევადობები და კოჭების ინდუქციურობები. რომელ ორ კონტურშია რხევის სიხშირეები ერთმანეთის ტოლი?",
    options: ["$1$ და $2$", "$1$ და $3$", "$1$ და $4$", "$2$ და $3$", "$3$ და $4$"],
    correct: 0,
    solution: "$\\nu=\\frac{1}{2\\pi\\sqrt{LC}}$, ამიტომ სიხშირეები ტოლია, როცა ნამრავლი $LC$ ტოლია.<br><br>ბადის უჯრებით: 1 — $L=1,\\ C=4$ ($LC=4$); 2 — $L=2,\\ C=2$ ($LC=4$); 3 — $L=1,\\ C=1$ ($LC=1$); 4 — $L=3,\\ C=1$ ($LC=3$).<br><br>ტოლია 1-ისა და 2-ის ნამრავლები.<br><br><strong>პასუხი:</strong> ა) $1$ და $2$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #8
  {
    question: "ჩარჩო ბრუნავს ერთგვაროვან მაგნიტურ ველში. ჩარჩოში აღძრული ინდუქციის ე.მ.ძ იცვლება კანონით $\\mathcal{E} = 80 \\sin 25 \\pi t$. რა დროში აკეთებს ჩარჩო ერთ ბრუნს?",
    options: ["$0,02$ წმ", "$0,05$ წმ", "$0,04$ წმ", "$0,06$ წმ", "$0,08$ წმ"],
    correct: 4,
    solution: "$\\mathcal{E}=\\mathcal{E}_m\\sin\\omega t$, სადაც $\\omega=25\\pi$ რად/წმ.<br><br>ერთი ბრუნის დრო $T=\\frac{2\\pi}{\\omega}=\\frac{2\\pi}{25\\pi}=0{,}08$ წმ.<br><br><strong>პასუხი:</strong> ე) $0,08$ წმ",
    tags: [],
    area: "magnetism",
    topics: ["motor-generator","osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #9
  {
    image: "physics-quizzes/class-11/images/image13.webp",
    question: "ჰარმონიულად ცვლადი ძაბვის წრედში მიმდევრობით ჩართულია რეზისტორი და კონდენსატორი, განსაზღვრეთ კონდენსატორის ტევადობა თუ სიხშირე $50$ ჰც-ია. ვოლტმეტრებისა და ამპერმეტრის ჩვენება შესაბამისად ტოლია: $U = 125$ ვ, $U_R = 100$ ვ, $I = 2{,}5$ ა.",
    options: ["$\\frac{1}{5000\\pi}$ფ", "$\\frac{1}{4000\\pi}$ფ", "$\\frac{1}{3000\\pi}$ფ", "$\\frac{1}{2000\\pi}$ფ", "$\\frac{1}{1000\\pi}$ფ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $U=125$ ვ, $U_R=100$ ვ, $I=2{,}5$ ა, $\\nu=50$ ჰც<br><strong>საძიებელია:</strong> $C$<br><br>მიმდევრობით წრედში ძაბვები ვექტორულად იკრიბება: $U^2=U_R^2+U_C^2$ ⇒ $U_C=\\sqrt{125^2-100^2}=75$ ვ.<br><br>$X_C=\\frac{U_C}{I}=\\frac{75}{2{,}5}=30$ ომი.<br><br>$X_C=\\frac{1}{2\\pi\\nu C}$ ⇒ $C=\\frac{1}{100\\pi\\cdot30}=\\frac{1}{3000\\pi}$ ფ.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{3000\\pi}$ფ",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #10
  {
    image: "physics-quizzes/class-11/images/image14.webp",
    question: "ნახაზის მიხედვით განსაზღვრეთ დენის ძალის ეფექტური მნიშვნელობა.",
    options: ["$\\frac{1}{\\sqrt{10}}$ა", "$\\sqrt{10}$ა", "$\\sqrt{5}$ა", "$\\frac{1}{\\sqrt{5}}$ა", "$2$ა"],
    correct: 1,
    solution: "ეფექტური დენი ისეთი მუდმივი დენია, რომელიც პერიოდში იმავე სითბოს გამოყოფს.<br><br>ნახევარ პერიოდში დენი $4$ ა-ია, ნახევარში — $2$ ა: $I_{ef}^2RT=4^2R\\frac T2+2^2R\\frac T2$.<br><br>$I_{ef}=\\sqrt{\\frac{16+4}{2}}=\\sqrt{10}$ ა.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt{10}$ა",
    tags: [],
    area: "oscillations",
    topics: ["ac-power"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // #11
  {
    question: "განსაზღვრეთ ელექტრომაგნიტური ტალღების სიგრძე ჰაერში, რომელსაც გამოასხივებს რხევითი კონტური კონდენსატორის ტევადობით $3$ ნფ და $0,012$ ჰნ ინდუქციურობის კოჭათი (სინათლის სიჩქარე ჩათვალეთ ტოლია $3 \\cdot 10^8$ მ/წმ, კონტურის აქტიური წინაღობა ნულის ტოლად ჩათვალეთ)",
    options: ["$4 \\cdot 10^3 \\cdot \\pi \\; \\text{მ}$", "$3,6 \\cdot 10^3 \\cdot \\pi \\; \\text{მ}$", "$3,2 \\cdot 10^3 \\cdot \\pi \\; \\text{მ}$", "$2,8 \\cdot 10^3 \\cdot \\pi \\; \\text{მ}$", "$2,2 \\cdot 10^3 \\cdot \\pi \\; \\text{მ}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $C=3\\cdot10^{-9}$ ფ, $L=0{,}012$ ჰნ, $c=3\\cdot10^8$ მ/წმ<br><strong>საძიებელია:</strong> $\\lambda$<br><br>$T=2\\pi\\sqrt{LC}=2\\pi\\sqrt{3{,}6\\cdot10^{-11}}=2\\pi\\cdot6\\cdot10^{-6}$ წმ.<br><br>$\\lambda=cT=3\\cdot10^8\\cdot12\\pi\\cdot10^{-6}=3{,}6\\cdot10^3\\pi$ მ.<br><br><strong>პასუხი:</strong> ბ) $3,6 \\cdot 10^3 \\cdot \\pi \\; \\text{მ}$",
    tags: [],
    area: "oscillations",
    topics: ["em-waves","lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #12
  {
    question: "რადიოსადგური მუშაობს $12$ მგჰც სიხშირეზე. მაშინ გამოსხივებული რადიოტალღების სიგრძეა (სინათლის სიჩქარეა $3 \\cdot 10^8$ მ/წმ)",
    options: ["$12$ მ", "$32$ მ", "$25$ მ", "$45$ მ", "$40$ მ"],
    correct: 2,
    solution: "$\\lambda=\\frac c\\nu=\\frac{3\\cdot10^8}{12\\cdot10^6}=25$ მ.<br><br><strong>პასუხი:</strong> გ) $25$ მ",
    tags: [],
    area: "oscillations",
    topics: ["em-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #13
  {
    question: "ჰარმონიულად ცვლადი ძაბვის წრედში პარალელურად არის ჩართული რეზისტორი და ინდუქციურობის კოჭა. რეზისტორში დენის მაქსიმალური მნიშვნელობაა $2$ ა, ხოლო კოჭაში $3$ ა. განსაზღვრეთ მთლიან წრედში დენის ძალის ეფექტური მნიშვნელობა:",
    options: ["$\\sqrt{\\frac{5}{2}}$ ა","$\\sqrt{\\frac{11}{2}}$ ა", "$\\sqrt{\\frac{14}{3}}$ ა","$\\sqrt{\\frac{13}{2}}$ ა","$\\sqrt{\\frac{15}{4}}$ ა", ],
    correct: 3,
    solution: "პარალელურ შეერთებაზე ძაბვა საერთოა; რეზისტორის დენი ძაბვასთან ფაზაშია, კოჭის დენი კი მას $\\frac\\pi2$-ით ჩამორჩება.<br><br>ამიტომ დენის ამპლიტუდები ვექტორულად იკრიბება: $I_m=\\sqrt{2^2+3^2}=\\sqrt{13}$ ა.<br><br>$I_{ef}=\\frac{I_m}{\\sqrt2}=\\sqrt{\\frac{13}{2}}$ ა.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{\\frac{13}{2}}$ ა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit","ac-power"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #14
  {
    question: "ტრანსფორმატორის პირველადი გრაგნილის ხვიების რაოდენობაა $2000$, ხოლო მეორადისა $5000$. მეორადი გრაგნილის ბოლოზე ძაბვა $50$ ვ-ია. მაშინ პირველად გრაგნილისზე ძაბვა არის (ტრანსფორმატორის გრაგნილების აქტიური წინაღობა უგულვებელყავით)",
    options: ["$25$ ვ", "$2$ ვ", "$5$ ვ", "$50$ ვ", "$20$ ვ"],
    correct: 4,
    solution: "$\\frac{U_1}{U_2}=\\frac{N_1}{N_2}$ ⇒ $U_1=50\\cdot\\frac{2000}{5000}=20$ ვ.<br><br><strong>პასუხი:</strong> ე) $20$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #15
  {
    question: "ტრანსფორმატორის გრაგნილი $95$ ხვიასაგან შედგება. მას განჭოლავს მაგნიტური ნაკადი, რომელიც იცვლება ერთ ხვიაში კანონით $\\Phi = 0{,}01 \\sin (100 \\pi t)$. მაშინ გრაგნილის ე.მ.ძალა დროზე დამოკიდებულია კანონით:",
    options: ["$95 \\pi \\sin(100 \\pi t - \\frac{\\pi}{2})$", "$95 \\pi \\sin(100 \\pi t)$", "$95 \\pi \\cos(100 \\pi t - \\frac{\\pi}{2})$", "$0.01 \\pi \\cos(100 \\pi t)$", "$0.01 \\pi \\cos(100 \\pi t - \\frac{\\pi}{2})$"],
    correct: 0,
    solution: "$\\mathcal{E}=-N\\Phi'=-95\\cdot0{,}01\\cdot100\\pi\\cos(100\\pi t)=-95\\pi\\cos(100\\pi t)$.<br><br>რადგან $-\\cos\\alpha=\\sin(\\alpha-\\frac\\pi2)$, $\\mathcal{E}=95\\pi\\sin(100\\pi t-\\frac\\pi2)$.<br><br><strong>პასუხი:</strong> ა) $95 \\pi \\sin(100 \\pi t - \\frac{\\pi}{2})$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law","transformer"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #16
  {
    question: "როდესაც $200$ გ მასის სხეული ირხევა $720$ ნ/მ სიხისტის ზამბარაზე და რხევისას სხეულის მაქსიმალური სიჩქარეა $12$ მ/წმ, მაშინ რხევის ამპლიტუდაა:",
    options: ["$5$ სმ", "$10$ სმ", "$15$ სმ", "$20$ სმ", "$25$ სმ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=0{,}2$ კგ, $k=720$ ნ/მ, $v_m=12$ მ/წმ<br><strong>საძიებელია:</strong> $A$<br><br>$\\omega=\\sqrt{\\frac km}=\\sqrt{3600}=60$ რად/წმ; $v_m=A\\omega$.<br><br>$A=\\frac{12}{60}=0{,}2$ მ $=20$ სმ.<br><br><strong>პასუხი:</strong> დ) $20$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // #17
  {
    question: "ჰორიზონტალურ ზამბარაზე მიმაგრებული სხეული გადაწიეს წონასწორობის მდებარეობიდან და გაათავისუფლეს. გათავისუფლებიდან რა დროის შემდეგ გაუტოლდება პირველად ერთმანეთს მერხევი სხეულის კინეტიკური და ზამბარის პოტენციური ენერგიები? რხევის პერიოდია $T$.",
    options: ["$T/3$", "$T/4$", "$T/6$", "$T/8$", "$T/12$"],
    correct: 3,
    solution: "$x=A\\cos\\omega t$; ენერგიები ტოლია, როცა პოტენციური ენერგია სრულის ნახევარია: $\\frac{kx^2}{2}=\\frac12\\cdot\\frac{kA^2}{2}$ ⇒ $x=\\frac{A}{\\sqrt2}$.<br><br>$\\cos\\omega t=\\frac{1}{\\sqrt2}$ პირველად, როცა $\\omega t=\\frac\\pi4$, ე.ი. $t=\\frac{T}{8}$.<br><br><strong>პასუხი:</strong> დ) $T/8$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // #18
  {
    question: "გამოსახეთ ე.მ. ძალის განზომილება $SI$ (კგ, მ, წმ, ა) სისტემის ძირითად ერთეულებში:",
    options: ["$\\frac{\\text{კგ} \\cdot \\text{მ}}{\\text{ა} \\cdot \\text{წმ}^2}$", "$\\frac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{ა} \\cdot \\text{წმ}^3}$", "$\\frac{\\text{ა} \\cdot \\text{წმ}}{\\text{კგ}}$", "$\\frac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{ა} \\cdot \\text{წმ}^2}$", "$\\frac{\\text{ა}^2 \\cdot \\text{წმ}^2}{\\text{კგ} \\cdot \\text{მ}^2}$"],
    correct: 1,
    solution: "ე.მ.ძ. = ჩარიცხული მუშაობა ერთეულ მუხტზე: $[\\mathcal{E}]=\\frac{ჯ}{კ}=\\frac{კგ\\cdot მ^2/წმ^2}{ა\\cdot წმ}=\\frac{კგ\\cdot მ^2}{ა\\cdot წმ^3}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{ა} \\cdot \\text{წმ}^3}$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // #19
  {
    taskCount: 3,
    task:"წერტილის მოძრაობის განტოლებას აქვს შემდეგი სახე: $x=2sin( \\frac{\\pi}{2}t + \\frac{\\pi}{4})$ სმ. უპასუხეთ $19-21$ კითხვებს:",
    question: "წერტილის რხევითი მოძრაობის პერიოდია:",
    options: ["$2$ წმ", "$4$ წმ", "$6$ წმ", "$8$ წმ", "$10$ წმ"],
    correct: 1,
    solution: "$\\omega=\\frac\\pi2$ რად/წმ ⇒ $T=\\frac{2\\pi}{\\omega}=4$ წმ.<br><br><strong>პასუხი:</strong> ბ) $4$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #20
  {
    question: "წერტილის რხევითი მოძრაობისას მაქსიმალური სიჩქარეა:",
    options: ["$5\\pi$ სმ/წმ", "$4\\pi$ სმ/წმ", "$3\\pi$ სმ/წმ", "$2\\pi$ სმ/წმ", "$\\pi$ სმ/წმ"],
    correct: 4,
    solution: "$v_m=A\\omega=2\\cdot\\frac\\pi2=\\pi$ სმ/წმ.<br><br><strong>პასუხი:</strong> ე) $\\pi$ სმ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #21
  {
    question: "წერტილის რხევითი მოძრაობისას მაქსიმალური აჩქარებაა ($\\pi^2 \\approx 10$):",
    options: ["$7$ სმ/წმ$^2$", "$6$ სმ/წმ$^2$", "$5$ სმ/წმ$^2$", "$4$ სმ/წმ$^2$", "$3$ სმ/წმ$^2$"],
    correct: 2,
    solution: "$a_m=A\\omega^2=2\\cdot\\frac{\\pi^2}{4}\\approx2\\cdot\\frac{10}{4}=5$ სმ/წმ$^2$.<br><br><strong>პასუხი:</strong> გ) $5$ სმ/წმ$^2$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #22
  {
    question: "ზამბარაზე დაკიდებულია $10$ კგ მასის ტვირთი. ცნობილია, რომ $10$ ნ ძალის გავლენით ზამბარა წაგრძელდება $1$ სმ-ით, მაშინ ტვირთის ვერტიკალური რხევის პერიოდია:",
    options: ["$0,2\\pi$ წმ", "$0,4\\pi$ წმ", "$0,8\\pi$ წმ", "$\\pi$ წმ", "$0,6\\pi$ წმ"],
    correct: 0,
    solution: "$k=\\frac{F}{x}=\\frac{10}{0{,}01}=1000$ ნ/მ.<br><br>$T=2\\pi\\sqrt{\\frac mk}=2\\pi\\sqrt{0{,}01}=0{,}2\\pi$ წმ.<br><br><strong>პასუხი:</strong> ა) $0,2\\pi$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","elastic-force"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #23
  {
    taskCount: 2,
    task:"ბგერითი ტალღა სიხშირით $0,5$ კჰც და ამპლიტუდით $0,25$ მმ ვრცელდება გარემოში. ტალღის სიგრძე $70$ სმ-ია. უპასუხეთ $23-24$ კითხვებს:",
    question: "ტალღის გავრცელების სიჩქარეა:",
    options: ["$250$ მ/წმ", "$87,5$ მ/წმ", "$175$ მ/წმ", "$350$ მ/წმ", "$125$ მ/წმ"],
    correct: 3,
    solution: "$v=\\lambda\\nu=0{,}7\\cdot500=350$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $350$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves","sound"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #24
  {
    question: "ტალღის ნაწილაკთა მაქსიმალური სიჩქარეა:",
    options: ["$\\pi$ მ/წმ", "$0,75\\pi$ მ/წმ", "$0,5\\pi$ მ/წმ", "$0,25\\pi$ მ/წმ", "$0,125\\pi$ მ/წმ"],
    correct: 3,
    solution: "ნაწილაკი ჰარმონიულად ირხევა ტალღის სიხშირით: $v_m=A\\omega=2\\pi\\nu A$.<br><br>$v_m=2\\pi\\cdot500\\cdot0{,}25\\cdot10^{-3}=0{,}25\\pi$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $0,25\\pi$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves","osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #25
  {
    question: "მათემატიკური ქანქარას სრული მექანიკური ენერგია იყო $E_1$. მას შემდეგ, რაც ქანქარას სიგრძე შეამცირეს $3$-ჯერ, ხოლო რხევის ამპლიტუდა $2$-ჯერ გაზარდეს, სრული მექანიკური ენერგია გახდა $E_2$. მაშინ $\\frac{E_2}{E_1}$ ტოლია:",
    options: ["$12$", "$18$", "$24$", "$6$", "$3$"],
    correct: 0,
    solution: "მცირე რხევისას ქანქარის აწევის სიმაღლე $h\\approx\\frac{A^2}{2l}$, ამიტომ $E=mgh=\\frac{mgA^2}{2l}$.<br><br>$\\frac{E_2}{E_1}=\\frac{2^2}{1/3}=4\\cdot3=12$.<br><br><strong>პასუხი:</strong> ა) $12$",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  }
];
