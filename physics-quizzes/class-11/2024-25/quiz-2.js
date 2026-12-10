const quizData = [

  // #1
  { intro:"თუ ამოცანაში მითითებული არ არის, რხევითი კონტურის მიერ გამოსხივებაზე დახარჯული ენერგია და რხევით კონტურში ენერგიის სითბოში გადასვლა არ გაითვალისწინოთ. ამოცანებში გამოიყენეთ მიახლოება $\\pi^2=10$",
    question: "რხევით $LC$ კონტურში მიმდინარეობს თავისუფალი რხევები. გამოთვალეთ გამოსხივებული ტალღის სიგრძე, თუ ცნობილია, რომ კონდენსატორის მაქსიმალური მუხტია $10^{-6}\\ \\text{კ}$, ხოლო კოჭაში დენის ამპლიტუდური მნიშვნელობა კი $2\\sqrt{10}\\ \\text{ა}$.",
    options: [
      "$200\\ \\text{მ}$",
      "$100\\sqrt{2}\\ \\text{მ}$",
      "$300\\ \\text{მ}$",
      "$200\\sqrt{2}\\ \\text{მ}$",
      "$600\\ \\text{მ}$"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $q_m=10^{-6}$ კ, $I_m=2\\sqrt{10}$ ა, $\\pi^2=10$<br><strong>საძიებელია:</strong> $\\lambda$<br><br>$I_m=\\omega q_m$, $\\omega=\\frac{2\\sqrt{10}}{10^{-6}}$ რად/წმ.<br><br>$T=\\frac{2\\pi}{\\omega}=\\frac{2\\pi\\cdot10^{-6}}{2\\sqrt{10}}=10^{-6}$ წმ ($\\pi=\\sqrt{10}$).<br><br>$\\lambda=cT=3\\cdot10^8\\cdot10^{-6}=300$ მ.<br><br><strong>პასუხი:</strong> გ) $300$ მ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","em-waves"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #2
  {
    question: "ჰაერიდან მინაში გადადის $720$ ნმ ტალღის სიგრძის მქონე სინათლე. რისი ტოლი იქნება ამ სინათლის ტალღის სიგრძე მინაში (ჰაერის აბსოლუტური გარდატეხის მაჩვენებელია $1$, მინის აბსოლუტური გარდატეხის მაჩვენებელი კი $1{,}5$)?",
    options: [
      "$1080\\ \\text{ნმ}$",
      "$480\\ \\text{ნმ}$",
      "$720\\ \\text{ნმ}$",
      "$1800\\ \\text{ნმ}$",
      "$600\\ \\text{ნმ}$"
    ],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\lambda_0=720$ ნმ, $n=1{,}5$<br><strong>საძიებელია:</strong> $\\lambda$ მინაში<br><br>სიხშირე არ იცვლება, სიჩქარე $n$-ჯერ მცირდება: $\\lambda=\\frac{\\lambda_0}{n}=\\frac{720}{1{,}5}=480$ ნმ.<br><br><strong>პასუხი:</strong> ბ) $480$ ნმ",
    tags: [],
    area: "oscillations",
    topics: ["em-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #3
  {
    question: "რხევით კონტურში დენის ძალა იცვლება კანონით $I = 0{,}8 \\cdot \\cos(200t)$. განსაზღვრეთ კონდენსატორის მაქსიმალური მუხტი.",
    options: [
      "$1{,}6\\cdot10^{-3}\\ \\text{კ}$",
      "$4\\cdot10^{-3}\\ \\text{კ}$",
      "$5\\cdot10^{-3}\\ \\text{კ}$",
      "$8\\cdot10^{-3}\\ \\text{კ}$",
      "$2\\cdot10^{-3}\\ \\text{კ}$"
    ],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $I=0{,}8\\cos200t$<br><strong>საძიებელია:</strong> $q_m$<br><br>$I=q'$, ამიტომ $I_m=\\omega q_m$: $q_m=\\frac{0{,}8}{200}=4\\cdot10^{-3}$ კ.<br><br><strong>პასუხი:</strong> ბ) $4\\cdot10^{-3}$ კ",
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
    question: "სადაბლებელი ტრანსფორმატორის პირველადი გრაგნილი ჩართეს $360$ ვ ეფექტური ძაბვის ქსელში. ტრანსფორმატორის დატვირთვისას მეორეულ გრაგნილში დენის ეფექტური მნიშვნელობა $2\\ \\text{ა}$-ის ტოლი აღმოჩნდა. განსაზღვრეთ ეფექტური ძაბვა მეორეული გრაგნილის მომჭერებზე, თუ მისი წინაღობა $4$ ომია და ტრანსფორმაციის კოეფიციენტი $12$-ის ტოლია.",
    options: [
      "$22\\ \\text{ვ}$",
      "$30\\ \\text{ვ}$",
      "$32\\ \\text{ვ}$",
      "$38\\ \\text{ვ}$",
      "$53\\ \\text{ვ}$"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $U_1=360$ ვ, $k=12$, $I_2=2$ ა, $r_2=4$ ომი<br><strong>საძიებელია:</strong> $U_2$<br><br>მეორეულ გრაგნილში ინდუქციის ე.მ.ძ.: $\\varepsilon_2=\\frac{U_1}{k}=30$ ვ.<br><br>გრაგნილის საკუთარ წინაღობაზე ძაბვა ვარდება: $U_2=\\varepsilon_2-I_2r_2=30-8=22$ ვ.<br><br><strong>პასუხი:</strong> ა) $22$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #5
  {
    image: "physics-quizzes/class-11/images/image1.webp",
    question: "რხევითი კონტური შედგება $C=10$მკფ ტევადობის კონდენსატორისგან, $L=1$მჰნ ინდუქციურობისა და $R=10$ ომი წინაღობის კოჭასგან, $K$ ჩამრთველით მიერთებულია $\\varepsilon=10\\ \\text{ვ}$ ემ ძალის მუდმივი დენის იდეალურ წყაროსთან ($r=0$). $K$-ს ჩართვიდან გარკვეული დროის შემდეგ მყარდება სტაციონარული რეჟიმი: დენის ძალები წრედის ელემენტებში მუდმივი ხდება. ამის შემდეგ $K$-ს გამორთავენ. სითბოს რა რაოდენობა გამოიყოფა კოჭაში ჩამრთველის გამორთვის შემდეგ, როცა რხევები სრულიად შეწყდება?",
    options: [
      "$0{,}25\\ \\text{მჯ}$",
      "$0{,}5\\ \\text{მჯ}$",
      "$1\\ \\text{მჯ}$",
      "$2\\ \\text{მჯ}$",
      "$4\\ \\text{მჯ}$"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $C=10^{-5}$ ფ, $L=10^{-3}$ ჰნ, $R=10$ ომი, $\\varepsilon=10$ ვ<br><strong>საძიებელია:</strong> გამოყოფილი სითბო $Q$<br><br>სტაციონარულ რეჟიმში კონდენსატორში დენი არ გადის, კოჭაში: $I=\\frac{\\varepsilon}{R}=1$ ა. კონდენსატორი და კოჭა პარალელურია, ამიტომ $U_C=\\varepsilon=10$ ვ.<br><br>$K$-ის გამორთვის შემდეგ კონტურის მთელი ენერგია კოჭის წინაღობაში სითბოდ იქცევა:<br>$Q=\\frac{LI^2}{2}+\\frac{CU^2}{2}=0{,}5\\cdot10^{-3}+0{,}5\\cdot10^{-3}=1$ მჯ.<br><br><strong>პასუხი:</strong> გ) $1$ მჯ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","coil-energy"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

  // #6
  {
    question: "იდეალური რხევითი კონტური შედგება ბრტყელი კონდენსატორისა და კოჭასაგან. როგორ შეიცვლება რხევითი კონტურის სიხშირე, თუ კონდენსატორის ფირფიტებს შორის მანძილს $4$ ჯერ გავზრდით?",
    options: [
      "$2$ ჯერ გაიზრდება",
      "$2$ ჯერ შემცირდება",
      "$4$ ჯერ გაიზრდება",
      "$4$ ჯერ შემცირდება",
      "$\\sqrt{2}$ ჯერ შემცირდება"
    ],
    correct: 0,
    solution: "$C=\\frac{\\varepsilon_0S}{d}$ — მანძილის $4$-ჯერ გაზრდისას ტევადობა $4$-ჯერ მცირდება.<br><br>$\\nu=\\frac{1}{2\\pi\\sqrt{LC}}\\sim\\frac{1}{\\sqrt C}$ — სიხშირე $2$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ა) $2$ ჯერ გაიზრდება",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","capacitance"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // #7
  {
    question: "დამუხტულ $80\\ \\text{მკფ}$ ტევადობის კონდენსატორს პარალელურად მიუერთეს $20\\ \\text{ჰნ}$ ინდუქციურობის კოჭა. მიერთების შემდეგ პირველად რა დროში გაუნახევრდება კონდენსატორს ენერგია?",
    options: [
      "$16\\pi\\cdot10^{-2}\\ \\text{წმ}$",
      "$4\\pi\\cdot10^{-2}\\ \\text{წმ}$",
      "$2\\pi\\cdot10^{-2}\\ \\text{წმ}$",
      "$\\pi\\cdot10^{-2}\\ \\text{წმ}$",
      "$0{,}5\\pi\\cdot10^{-2}\\ \\text{წმ}$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $C=80\\cdot10^{-6}$ ფ, $L=20$ ჰნ<br><strong>საძიებელია:</strong> დრო, როცა $W_C=\\frac{W_0}{2}$<br><br>$q=q_m\\cos\\omega t$, $W_C\\sim\\cos^2\\omega t=\\frac12$: $\\omega t=\\frac\\pi4$, $t=\\frac T8$.<br><br>$T=2\\pi\\sqrt{LC}=2\\pi\\sqrt{1{,}6\\cdot10^{-3}}=2\\pi\\cdot0{,}04=0{,}08\\pi$ წმ.<br><br>$t=0{,}01\\pi=\\pi\\cdot10^{-2}$ წმ.<br><br><strong>პასუხი:</strong> დ) $\\pi\\cdot10^{-2}$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #8
  {
    image: "physics-quizzes/class-11/images/image2.webp",
    question: "$R$ წინაღობის რეზისტორში დენის ძალა იცვლება სურათზე გამოსახული კანონის მიხედვით. დროის $(0-2t);$ $(3t-5t)$; $(6t-8t)$ და ა.შ. ინტერვალებში გრაფიკს სინუსოიდას ამოზნექილი ნახევრის ('ბურცობის') სახე აქვს, ხოლო დროის $(2t-3t);$ $(5t-6t)$ და ა.შ. ინტერვალებში დენის ძალა მუდმივია. დენის ძალის ამგვარი ცვლილების პერიოდია $T=3t$. განსაზღვრეთ დენის ძალის ეფექტური მნიშვნელობა $T$ პერიოდის განმავლობაში.",
    options: [
      "$I_0\\sqrt{2}/\\sqrt{3}$",
      "$I_0\\sqrt{4}/\\sqrt{3}$",
      "$3I_0/\\sqrt{3}$",
      "$\\sqrt{3}I_0/2$",
      "$I_0/\\sqrt{3}$"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $0$–$2t$: სინუსოიდის ნახევარი ($I_0$), $2t$–$3t$: $-I_0$, $T=3t$<br><strong>საძიებელია:</strong> $I_{\\text{ეფ}}$<br><br>ეფექტური დენი: $I_{\\text{ეფ}}^2=\\frac{1}{T}\\sum I^2\\Delta t$ (იგივე სითბო გამოიყოფა).<br><br>სინუსოიდის ნახევარზე $I^2$-ის საშუალო $\\frac{I_0^2}{2}$, ხანგრძლივობა $2t$; მუდმივ ნაწილზე $I_0^2$, ხანგრძლივობა $t$.<br><br>$I_{\\text{ეფ}}^2=\\frac{\\frac{I_0^2}{2}\\cdot2t+I_0^2t}{3t}=\\frac23I_0^2$, $I_{\\text{ეფ}}=\\frac{I_0\\sqrt2}{\\sqrt3}$.<br><br><strong>პასუხი:</strong> ა) $I_0\\sqrt{2}/\\sqrt{3}$",
    tags: [],
    area: "oscillations",
    topics: ["ac-power"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },

  // #9
  {
    image: "physics-quizzes/class-11/images/image1.webp",
    question: "რხევითი კონტური $K$ ჩამრთველით მიერთებულია $r=5$ ომი შიგა წინაღობის დენის წყაროსთან. $K$ ჩამრთველის საკმაო დროით ჩართვის შემდეგ (როცა კოჭაში დენი სტაბილურად მუდმივი გახდა) იგი ამორთეს, რის შედეგადაც კონტურში აღიძრა $1000/\\pi\\ \\text{ჰც}$ სიხშირის ელექტრომაგნიტური რხევა. რხევის პროცესში კონდენსატორზე ძაბვის ამპლიტუდური მნიშვნელობა დენის წყაროს ემ ძალაზე $4$ –ჯერ მეტი აღმოჩნდა. იპოვეთ კონდენსატორის ტევადობა. კონტურის წინაღობა უგულებელყავით.",
    options: [
      "$50\\ \\text{მკფ}$",
      "$10\\ \\text{მკფ}$",
      "$20\\ \\text{მკფ}$",
      "$15\\ \\text{მკფ}$",
      "$25\\ \\text{მკფ}$"
    ],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $r=5$ ომი, $\\nu=\\frac{1000}{\\pi}$ ჰც, $U_m=4\\varepsilon$<br><strong>საძიებელია:</strong> $C$<br><br>სტაციონარულ რეჟიმში იდეალური კოჭა კონდენსატორს შუნტავს: $I=\\frac{\\varepsilon}{r}$, $U_C=0$.<br><br>გამორთვის შემდეგ: $\\frac{LI^2}{2}=\\frac{CU_m^2}{2}$, $\\sqrt{\\frac LC}=\\frac{U_m}{I}=4r=20$ ომი.<br><br>$\\omega=2\\pi\\nu=2000=\\frac{1}{\\sqrt{LC}}$.<br><br>გავყოთ: $C=\\frac{1}{\\omega\\sqrt{L/C}}=\\frac{1}{2000\\cdot20}=2{,}5\\cdot10^{-5}$ ფ $=25$ მკფ.<br><br><strong>პასუხი:</strong> ე) $25$ მკფ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

  // #10
  {
    question: "ლიფტის ჭერზე ძაფით დაკიდებულია მცირე ზომის ბურთულა, რომელიც ასრულებს ჰარმონიულ რხევებს. როდესაც ლიფტი ამოძრავდა ზევით მიმართული $6\\ \\text{მ/წმ}^2$ აჩქარებით, ამ რხევების პერიოდი გახდა $T$. განსაზღვრეთ რხევების პერიოდი, როდესაც ზევით მოძრავმა ლიფტმა დაიწყო დამუხრუჭება $6\\ \\text{მ/წმ}^2$ აჩქარებით. (ჩათვალეთ, რომ $g\\approx10\\ \\text{მ/წმ}^2$).",
    options: [
      "$2T$",
      "$1{,}5T$",
      "$T$",
      "$\\sqrt{2}T$",
      "$\\sqrt{3}T$"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $a=6$ მ/წმ² ზევით → $T$; შემდეგ $a=6$ მ/წმ² ქვევით<br><strong>საძიებელია:</strong> $T'$<br><br>ლიფტში ეფექტური აჩქარება: ზევით აჩქარებისას $g+a=16$ მ/წმ², დამუხრუჭებისას (აჩქარება ქვევით) $g-a=4$ მ/წმ².<br><br>$T\\sim\\frac{1}{\\sqrt{g_{\\text{ეფ}}}}$: $T'=T\\sqrt{\\frac{16}{4}}=2T$.<br><br><strong>პასუხი:</strong> ა) $2T$",
    tags: [],
    area: "oscillations",
    topics: ["pendulum","inertial-forces"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: ["frame-change"],
    tagsReviewed: false
  },

  // #11
  {
    taskCount: 2,
    task: "გლუვ ჰორიზონტალურ ზედაპირზე, x ღერძის გასწვრივ ჰარმონიულად ირხევა სისტემა, რომელიც შედგება ერთი ბოლოთი დამაგრებული ზამბარისა და მასზე მიმაგრებული მცირე ზომის სხეულისაგან. $SI$ სისტემაში სხეულის კოორდინატი იცვლება კანონით $x=0{,}8\\cdot\\cos(20t)$. ამ პირობის მიხედვით უპასუხეთ $N11$ და $N12$ კითხვებს:",
    question: "რისი ტოლია სხეულის სიჩქარის გეგმილის მაქსიმალური მნიშვნელობა?",
    options: [
      "$3{,}2\\ \\text{მ/წმ}$",
      "$8\\ \\text{მ/წმ}$",
      "$16\\ \\text{მ/წმ}$",
      "$1{,}2\\ \\text{მ/წმ}$",
      "$4\\ \\text{მ/წმ}$"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $x=0{,}8\\cos20t$<br><strong>საძიებელია:</strong> $v_{\\max}$<br><br>$v_{\\max}=A\\omega=0{,}8\\cdot20=16$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $16$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #12
  {
    question: "რა მანძილს გაივლის სხეული დროის ათვლის დაწყებიდან $t=\\pi\\ \\text{წმ}$-ში?",
    options: [
      "$16\\ \\text{მ}$",
      "$4\\ \\text{მ}$",
      "$8\\ \\text{მ}$",
      "$32\\ \\text{მ}$",
      "$24\\ \\text{მ}$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $x=0{,}8\\cos20t$, $t=\\pi$ წმ<br><strong>საძიებელია:</strong> გავლილი მანძილი<br><br>$T=\\frac{2\\pi}{20}=\\frac{\\pi}{10}$ წმ; $\\pi$ წმ-ში $10$ სრული რხევაა.<br><br>ყოველ რხევაში $4A=3{,}2$ მ, სულ $32$ მ.<br><br><strong>პასუხი:</strong> დ) $32$ მ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #13
  {
    question: "$L_1$ სიგრძის მათემატიკური ქანქარის რხევის პერიოდია $1\\ \\text{წმ}$, ხოლო $L_2$ სიგრძის ქანქარის — $2{,}4\\ \\text{წმ}$. განსაზღვრეთ $L_1+L_2$ სიგრძის მათემატიკური ქანქარის რხევის პერიოდი.",
    options: [
      "$1{,}4\\ \\text{წმ}$",
      "$3{,}4\\ \\text{წმ}$",
      "$1{,}7\\ \\text{წმ}$",
      "$2{,}6\\ \\text{წმ}$",
      "$24/17\\ \\text{წმ}$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $T_1=1$ წმ, $T_2=2{,}4$ წმ<br><strong>საძიებელია:</strong> $T$ ($L_1+L_2$)<br><br>$T^2\\sim L$, ამიტომ $T^2=T_1^2+T_2^2=1+5{,}76=6{,}76$.<br><br>$T=2{,}6$ წმ.<br><br><strong>პასუხი:</strong> დ) $2{,}6$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }, 
    // #14
  { taskCount: 2, task:"$U = 200\\cdot\\cos(1000t)$ კანონით ცვლადი ძაბვის (ძაბვა იზომება ვოლტებში, ხოლო დრო კი წამებში) წრედში მიმდევრობით ჩართულია $C=20$ მკფ ტევადობის კონდენსატორი, $R = 40$ ომი წინაღობის რეზისტორი და $L = 0{,}08$ ჰნ ინდუქციურობის კოჭა. ამ პირობის მიხედვით უპასუხეთ $N14$ და $N15$ კითხვებს",
    question: "განსაზღვრეთ წრედის სრული ეფექტური წინაღობა.",
    options: [
      "$30\\ \\text{ომი}$",
      "$80\\ \\text{ომი}$",
      "$50\\ \\text{ომი}$",
      "$40\\ \\text{ომი}$",
      "$170\\ \\text{ომი}$"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\omega=1000$ რად/წმ, $C=2\\cdot10^{-5}$ ფ, $R=40$ ომი, $L=0{,}08$ ჰნ<br><strong>საძიებელია:</strong> $Z$<br><br>$X_L=\\omega L=80$ ომი, $X_C=\\frac{1}{\\omega C}=50$ ომი.<br><br>$Z=\\sqrt{R^2+(X_L-X_C)^2}=\\sqrt{1600+900}=50$ ომი.<br><br><strong>პასუხი:</strong> გ) $50$ ომი",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #15
  {
    question: "რისი ტოლია წრედის სრული დენის ძალისა და სრული ძაბვის რხევებს შორის ფაზათა სხვაობის შესაბამისი კუთხის სინუსი?",
    options: [
      "$4/3$",
      "$4/5$",
      "$3/4$",
      "$5/8$",
      "$3/5$"
    ],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $R=40$ ომი, $X_L-X_C=30$ ომი, $Z=50$ ომი<br><strong>საძიებელია:</strong> $\\sin\\varphi$<br><br>ვექტორულ დიაგრამაზე $\\sin\\varphi=\\frac{X_L-X_C}{Z}=\\frac{30}{50}=\\frac35$.<br><br><strong>პასუხი:</strong> ე) $3/5$",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #16
  {
    image: "physics-quizzes/class-11/images/image3.webp",
    question: "გამოსახულ წრედში ცვლადი დენის ციკლური სიხშირეა $ω$. კოჭაში გამავალი ეფექტური დენი არის $12$ა, ხოლო კონდენსატორში $5$ა. გამოთვალეთ $R = 10$ ომი წინაღობის ბოლოებზე ეფექტური ძაბვა.",
    options: [
      "$70\\ \\text{ვ}$",
      "$170\\ \\text{ვ}$",
      "$130\\ \\text{ვ}$",
      "$220\\ \\text{ვ}$",
      "$20\\ \\text{ვ}$"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $I_L=12$ ა, $I_C=5$ ა, $R=10$ ომი<br><strong>საძიებელია:</strong> $U_R$<br><br>კოჭა და კონდენსატორი პარალელურადაა, ერთ ძაბვაზე. კოჭის დენი ძაბვას $90^\\circ$-ით ჩამორჩება, კონდენსატორისა — $90^\\circ$-ით უსწრებს: ისინი საპირისპირო ფაზაშია.<br><br>$R$-ში გამავალი დენი: $12-5=7$ ა.<br><br>$U_R=7\\cdot10=70$ ვ.<br><br><strong>პასუხი:</strong> ა) $70$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #17
  {
    question: "ნივთიერი წერტილი მონაწილეობას იღებს ერთი წრფის გასწვრივ მიმართული ტოლი სიხშირის ორ რხევაში, რომელთა შორის ფაზათა სხვაობა $π/3$-ის ტოლია. განსაზღვრეთ ამ წერტილის რხევის (ანუ ამ ორი რხევის შეკრების შედეგად მიღებული რხევის) ამპლიტუდა, თუ შესაკრები რხევების ამპლიტუდებია $2$სმ და $3$სმ.",
    options: [
      "$5\\ \\text{სმ}$",
      "$1\\ \\text{სმ}$",
      "$\\sqrt{13}\\ \\text{სმ}$",
      "$\\sqrt{19}\\ \\text{სმ}$",
      "$\\sqrt{7}\\ \\text{სმ}$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $A_1=2$ სმ, $A_2=3$ სმ, $\\Delta\\varphi=\\frac\\pi3$<br><strong>საძიებელია:</strong> $A$<br><br>$A^2=A_1^2+A_2^2+2A_1A_2\\cos\\Delta\\varphi=4+9+2\\cdot6\\cdot\\frac12=19$.<br><br>$A=\\sqrt{19}$ სმ.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{19}$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["wave-addition"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["superposition"],
    tagsReviewed: false
  },

  // #18
  {
    image: "physics-quizzes/class-11/images/image4.webp",
    question: "სურათზე გამოსახულია $ω$ ციკლური სიხშირის ცვლადი დენის წრედში მიმდევრობით ჩართული რეზისტორი და კოჭა. პირველი ვოლტმეტრის ჩვენებაა $60$ვ, მეორე ვოლტმეტრის $80$ვ. იპოვეთ მესამე ვოლტმეტრის ჩვენება.",
    options: [
      "$100\\ \\text{ვ}$",
      "$20\\ \\text{ვ}$",
      "$140\\ \\text{ვ}$",
      "$70\\ \\text{ვ}$",
      "$40\\ \\text{ვ}$"
    ],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $U_R=60$ ვ, $U_L=80$ ვ<br><strong>საძიებელია:</strong> $U$ ($V_3$)<br><br>რეზისტორზე ძაბვა დენთან ერთ ფაზაშია, იდეალურ კოჭაზე — $90^\\circ$-ით უსწრებს. ჯამური ძაბვა ვექტორული ჯამია:<br>$U=\\sqrt{60^2+80^2}=100$ ვ.<br><br><strong>პასუხი:</strong> ა) $100$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #19
  {
    question: "ჰარმონიულად მერხევი ცვლადი ძაბვის ქსელში ჩართულია პარალელურად შეერთებული $R$ წინაღობის რეზისტორი და $L=0{,}03\\ \\text{ჰნ}$ ინდუქციურობის კოჭა. კოჭაში გამავალი დენის და წრედის სრული დენის რხევებს შორის ფაზათა სხვაობა $\\pi/3$-ის ტოლია. განსაზღვრეთ რეზისტორის წინაღობა, თუ სრული ძაბვის რხევის ციკლური სიხშირე არის $\\omega=1000\\ \\text{რად/წმ}$.",
    options: [
      "$15\\ \\text{ომი}$",
      "$60\\ \\text{ომი}$",
      "$30\\sqrt{3}\\ \\text{ომი}$",
      "$10\\sqrt{3}\\ \\text{ომი}$",
      "$30\\ \\text{ომი}$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $L=0{,}03$ ჰნ, $\\omega=1000$ რად/წმ, $\\Delta\\varphi(I_L,I)=\\frac\\pi3$<br><strong>საძიებელია:</strong> $R$<br><br>პარალელურ შეერთებაში საერთოა ძაბვა. $I_R$ ძაბვასთან ერთ ფაზაშია, $I_L$ მას $90^\\circ$-ით ჩამორჩება.<br><br>სრული დენი $I_L$-თან $60^\\circ$-ს ადგენს, ანუ $I_R$-თან $30^\\circ$-ს: $\\frac{I_L}{I_R}=\\operatorname{tg}30^\\circ=\\frac{1}{\\sqrt3}$.<br><br>$\\frac{I_L}{I_R}=\\frac{R}{X_L}$, $X_L=30$ ომი: $R=\\frac{30}{\\sqrt3}=10\\sqrt3$ ომი.<br><br><strong>პასუხი:</strong> დ) $10\\sqrt{3}$ ომი",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #20
  {
    question: "$40\\ \\text{სმ}^2$ ფართობის მქონე და $100$ ხვიისგან შედგენილი მართკუთხედის ფორმის გამტარი ჩარჩო ბრუნავს ერთგვაროვან $B$ ინდუქციის მაგნიტურ ველში ჩარჩოს სიბრტყეში გავლებული ღერძის გარშემო (ღერძი ინდუქციის წირების მართობულია). ჩარჩოში აღძრული ინდუქციის ე.მ.ძ იცვლება კანონით $\\varepsilon = 60\\sin(250t)$. იპოვეთ $B$ ინდუქციის მნიშვნელობა.",
    options: [
      "$0{,}4\\ \\text{ტლ}$",
      "$0{,}6\\ \\text{ტლ}$",
      "$1\\ \\text{ტლ}$",
      "$0{,}25\\ \\text{ტლ}$",
      "$0{,}03\\ \\text{ტლ}$"
    ],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $S=4\\cdot10^{-3}$ მ², $N=100$, $\\varepsilon=60\\sin250t$<br><strong>საძიებელია:</strong> $B$<br><br>მბრუნავ ჩარჩოში $\\varepsilon_m=NBS\\omega$.<br><br>$B=\\frac{60}{100\\cdot4\\cdot10^{-3}\\cdot250}=0{,}6$ ტლ.<br><br><strong>პასუხი:</strong> ბ) $0{,}6$ ტლ",
    tags: [],
    area: "magnetism",
    topics: ["motor-generator","faraday-law"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #21
  {
    question: "იდეალური ტრანსფორმაატორით ხდება $10$კვტ სიმძლავრის გადაცემა, ტრანსფორმატორის პირველად გრაგნილს მიეწოდება $500$ვ ეფექტური მნიშვნელობის ცვლადი ძაბვა, პირველად გრაგნილს აქვს $30$ ხვია, მეორეულს კი - $3000$. იპოვეთ რა ეფექტური დენი გამოდის მეორეული გრაგნილიდან.",
    options: [
      "$1{,}5\\ \\text{ა}$",
      "$2\\ \\text{ა}$",
      "$0{,}5\\ \\text{ა}$",
      "$0{,}05\\ \\text{ა}$",
      "$0{,}2\\ \\text{ა}$"
    ],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $P=10^4$ ვტ, $U_1=500$ ვ, $N_1=30$, $N_2=3000$<br><strong>საძიებელია:</strong> $I_2$<br><br>$U_2=U_1\\frac{N_2}{N_1}=50000$ ვ. იდეალურ ტრანსფორმატორში სიმძლავრე იგივეა:<br>$I_2=\\frac{P}{U_2}=\\frac{10^4}{5\\cdot10^4}=0{,}2$ ა.<br><br><strong>პასუხი:</strong> ე) $0{,}2$ ა",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #22
  {
    question: "$200\\ \\text{კვტ}$ სიმძლავრის გადაცემისას ენერგიის დანაკარგი არ უნდა აღემატებოდეს $1\\%$-ს. რა მაქსიმალური წინაღობა უნდა ჰქონდეს ამ დროს გადამცემ სადენს, თუ მასში გადის $0{,}5\\ \\text{ა}$ დენი?",
    options: [
      "$1\\ \\text{კ}\\text{ომი}$",
      "$2\\ \\text{კ}\\text{ომი}$",
      "$4\\ \\text{კ}\\text{ომი}$",
      "$8\\ \\text{კ}\\text{ომი}$",
      "$16\\ \\text{კ}\\text{ომი}$"
    ],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $P=200$ კვტ, დანაკარგი $\\le1\\%$, $I=0{,}5$ ა<br><strong>საძიებელია:</strong> $R_{\\max}$<br><br>დასაშვები დანაკარგი: $0{,}01\\cdot2\\cdot10^5=2000$ ვტ.<br><br>$I^2R\\le2000$, $R\\le\\frac{2000}{0{,}25}=8000$ ომი $=8$ კომი.<br><br><strong>პასუხი:</strong> დ) $8$ კომი",
    tags: [],
    area: "oscillations",
    topics: ["ac-power","transformer"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #23
  {
    question: "კონდენსატორი, კოჭა და რეზისტორი მიმდევრობითაა ერთმანეთთან შეერთებული და ჩართულია $w=2000$ რად/წმ ციკლური სიხშირის ჰარმონიულად ცვლადი ძაბვის ქსელში. $C = 25$მკფ , $L = 0{,}01$ ჰნ, $R_1=200$ ომი. როდესაც ამავე წრედში მიმდევრობით ჩართეს დამატებით $R_2=500$ომი წინაღობის რეზისტორი, წრედში დენის ძალის ამპლიტუდა $35$მა-ით შემცირდა. რისი ტოლი გახდა დენის ძალის ამპლიტუდა მეორე რეზისტორის ჩართვის შემდეგ.",
    options: [
      "$49\\ \\text{მა}$",
      "$25\\ \\text{მა}$",
      "$14\\ \\text{მა}$",
      "$35\\ \\text{მა}$",
      "$21\\ \\text{მა}$"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\omega=2000$ რად/წმ, $C=25$ მკფ, $L=0{,}01$ ჰნ, $R_1=200$ ომი, $R_2=500$ ომი, $\\Delta I=35$ მა<br><strong>საძიებელია:</strong> $I_2$<br><br>$X_L=20$ ომი, $X_C=\\frac{1}{2000\\cdot25\\cdot10^{-6}}=20$ ომი — რეზონანსია, $Z=R$.<br><br>$\\frac{U}{200}-\\frac{U}{700}=\\frac{U}{280}=0{,}035$ ა, $U=9{,}8$ ვ.<br><br>$I_2=\\frac{9{,}8}{700}=0{,}014$ ა $=14$ მა.<br><br><strong>პასუხი:</strong> გ) $14$ მა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit","resonance"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #24
  {
    question: "მიწისძვრის ეპიცენტრიდან გრუნტში ვრცელდება როგორც განივი ასევე გრძივი ტალღა. განივი ტალღის გავრცელების სიჩქარეა $4$ კმ/წმ, ხოლო გრძივის $6$კმ/წმ. მიწისძვრის ეპიცენტრიდან სეისმურ სადგურში განივი ტალღა მივიდა $30$წმ-ის დაგვიანებით გრძივთან შედარებით. განსაზღვრეთ მანძილი ეპიცენტრსა და სადგურს შორის.",
    options: [
      "$180\\ \\text{კმ}$",
      "$240\\ \\text{კმ}$",
      "$300\\ \\text{კმ}$",
      "$60\\ \\text{კმ}$",
      "$360\\ \\text{კმ}$"
    ],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $v_1=4$ კმ/წმ, $v_2=6$ კმ/წმ, $\\Delta t=30$ წმ<br><strong>საძიებელია:</strong> $L$<br><br>$\\frac L4-\\frac L6=\\frac{L}{12}=30$, $L=360$ კმ.<br><br><strong>პასუხი:</strong> ე) $360$ კმ",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #25
  {
    question: "ტბის ზედაპირზე გავრცელდა ტალღა, რის გამოც ვერტიკალური რხევა დაიწყო ორმა ტივტივამ (რხევის დაწყებამდე ტივტივებზე გავლებული წრფე იმ მიმართულებისაა, რა მიმართულებითაც შემდეგ ტალღა ვრცელდება). ტივტივებს შორის მანძილი ტალღის გავრცელების მიმართულებით $3$ მ-ია და თითოეული ტივტივა $1$ წუთში $120$ რხევას ასრულებს. მეთევზეებმა შეამჩნიეს, რომ როდესაც პირველი ტივტივა ტალღის ბურცობმა მაქსიმალურ სიმაღლეზე ასწია, მეორე ტივტივა მაქსიმალურად იყო ჩაწეული ტალღის „ღრმულში“ და ამ მომენტში ტივტივებს შორის ტალღის $2$ ბურცობი იყო (პირველი ტივტივას ბურცობის ჩაუთვლელად). რა სიჩქარით ვრცელდება ტალღა?",
    options: [
      "$6\\ \\text{მ/წმ}$",
      "$3\\ \\text{მ/წმ}$",
      "$12/5\\ \\text{მ/წმ}$",
      "$6/5\\ \\text{მ/წმ}$",
      "$3/2\\ \\text{მ/წმ}$"
    ],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $d=3$ მ, $120$ რხევა წუთში, ბურცობი–ღრმული, შორის $2$ ბურცობი<br><strong>საძიებელია:</strong> $v$<br><br>$\\nu=\\frac{120}{60}=2$ ჰც.<br><br>პირველი ტივტივა ბურცობზეა, შემდეგ ორი სრული ბურცობი, მეორე ღრმულში: $d=2\\lambda+\\frac\\lambda2=2{,}5\\lambda$, $\\lambda=1{,}2$ მ.<br><br>$v=\\lambda\\nu=2{,}4=\\frac{12}{5}$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $12/5$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }

];
