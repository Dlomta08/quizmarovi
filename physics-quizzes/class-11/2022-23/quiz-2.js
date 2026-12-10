const quizData = [

  // #1
  {
    intro:"ყველგან ჩათვალეთ, რომ $g=10$ მ/წმ$^2$, $π^2 =10$",
    taskCount: 2,
    task:"$0{,}2\\ \\text{ტლ}$ ინდუქციის ერთგვაროვან მაგნიტურ ველში $100\\ \\text{რად/წმ}$ კუთხური სიჩქარით ბრუნავს $100$ ხვიისაგან შემდგარი მართკუთხედის ფორმის $25\\ \\text{სმ}\\times20\\ \\text{სმ}$ ზომის ჩარჩო. უპასუხეთ კითხვებს $1$, $2$",
    question: "განსაზღვრეთ ჩარჩოს ერთ ხვიაში გამჭოლი მაგნიტური ველის ნაკადის მაქსიმალური მნიშვნელობა.",
    options: [
      "$400\\ \\text{ვბ}$",
      "$0{,}25\\ \\text{ვბ}$",
      "$5\\ \\text{ვბ}$",
      "$0{,}01\\ \\text{ვბ}$",
      "$0{,}01\\pi\\ \\text{ვბ}$"
    ],
    correct: 3,
    solution: "$\\Phi_{max}=BS=0{,}2\\cdot0{,}25\\cdot0{,}2=0{,}01$ ვბ.<br><br><strong>პასუხი:</strong> დ) $0{,}01\\ \\text{ვბ}$",
    tags: [],
    area: "magnetism",
    topics: ["motor-generator"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #2
  {
    question: "განსაზღვრეთ ჩარჩოში წარმოქმნილი ელექტრომამოძრავებელი ძალის ამპლიტუდა.",
    options: [
      "$50\\ \\text{ვ}$",
      "$100\\ \\text{ვ}$",
      "$10\\ \\text{ვ}$",
      "$0{,}01\\ \\text{ვ}$",
      "$10\\pi\\ \\text{ვ}$"
    ],
    correct: 1,
    solution: "$\\mathcal{E}_0=NBS\\omega=100\\cdot0{,}01\\cdot100=100$ ვ.<br><br><strong>პასუხი:</strong> ბ) $100\\ \\text{ვ}$",
    tags: [],
    area: "magnetism",
    topics: ["motor-generator","faraday-law"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #3
  {
    image: "physics-quizzes/class-11/images/image10.webp",
    question: "ძაბვა წრედში დროის მიხედვით პერიოდულად იცვლება $T$ პერიოდით. $\\tau=\\dfrac{T}{6}$. რისი ტოლია ძაბვის ეფექტური მნიშვნელობა, თუ $U_0=6\\sqrt{15}\\ \\text{ვ}$?",
    options: [
      "$9\\ \\text{ვ}$",
      "$10\\ \\text{ვ}$",
      "$15\\ \\text{ვ}$",
      "$18\\ \\text{ვ}$",
      "$22\\ \\text{ვ}$"
    ],
    correct: 2,
    solution: "ეფექტური ძაბვა იმ მუდმივი ძაბვის ტოლია, რომელიც პერიოდში იმავე სითბოს გამოყოფს: $U_{ef}^2T=U_0^2\\cdot2\\tau+\\frac{U_0^2}{4}\\cdot2\\tau$.<br><br>$T=6\\tau$ ⇒ $U_{ef}^2=U_0^2\\cdot\\frac{2{,}5}{6}=\\frac{5}{12}\\cdot540=225$ ⇒ $U_{ef}=15$ ვ.<br><br><strong>პასუხი:</strong> გ) $15\\ \\text{ვ}$",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },

  // #4
  {
    taskCount: 4,
    task:"იდეალურ რხევით კონტურში დენის ძალა იცვლება კანონით $I=-0{,}02\\sin(2000t)$. კოჭას ინდუქციურობაა $0{,}1\\ \\text{ჰნ}$. უპასუხეთ კითხვებს $4-7$",
    question: "განსაზღვრეთ რხევითი კონტურის სრული ენერგია.",
    options: [
      "$20\\ \\text{მკჯ}$",
      "$50\\ \\text{მკჯ}$",
      "$8\\ \\text{მკჯ}$",
      "$7{,}5\\ \\text{მკჯ}$",
      "$4\\ \\text{მკჯ}$"
    ],
    correct: 0,
    solution: "$I_0=0{,}02$ ა; $W=\\frac{LI_0^2}{2}=\\frac{0{,}1\\cdot4\\cdot10^{-4}}{2}=2\\cdot10^{-5}$ ჯ $=20$ მკჯ.<br><br><strong>პასუხი:</strong> ა) $20\\ \\text{მკჯ}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #5
  {
    question: "განსაზღვრეთ კონდენსატორის მაქსიმალური მუხტი.",
    options: [
      "$2\\ \\text{მკკ}$",
      "$4\\ \\text{მკკ}$",
      "$6\\ \\text{მკკ}$",
      "$8\\ \\text{მკკ}$",
      "$10\\ \\text{მკკ}$"
    ],
    correct: 4,
    solution: "$I_0=\\omega q_0$ ⇒ $q_0=\\frac{0{,}02}{2000}=10^{-5}$ კ $=10$ მკკ.<br><br><strong>პასუხი:</strong> ე) $10\\ \\text{მკკ}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #6
  {
    question: "განსაზღვრეთ კონდენსატორის ძაბვის ამპლიტუდა.",
    options: [
      "$10\\ \\text{ვ}$",
      "$4\\ \\text{ვ}$",
      "$0{,}5\\ \\text{ვ}$",
      "$12\\ \\text{ვ}$",
      "$0{,}08\\ \\text{ვ}$"
    ],
    correct: 1,
    solution: "$C=\\frac{1}{\\omega^2L}=2{,}5\\cdot10^{-6}$ ფ; $U_0=\\frac{q_0}{C}=\\frac{10^{-5}}{2{,}5\\cdot10^{-6}}=4$ ვ.<br><br><strong>პასუხი:</strong> ბ) $4\\ \\text{ვ}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #7
  {
    question: "განსაზღვრეთ კონდენსატორის ტევადობა.",
    options: [
      "$5\\ \\text{მკფ}$",
      "$40\\ \\text{მკფ}$",
      "$4\\ \\text{მკფ}$",
      "$2{,}5\\ \\text{მკფ}$",
      "$15\\ \\text{მკფ}$"
    ],
    correct: 3,
    solution: "$\\omega=\\frac1{\\sqrt{LC}}$ ⇒ $C=\\frac{1}{\\omega^2L}=\\frac{1}{4\\cdot10^6\\cdot0{,}1}=2{,}5\\cdot10^{-6}$ ფ.<br><br><strong>პასუხი:</strong> დ) $2{,}5\\ \\text{მკფ}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #8
  {
    taskCount: 2,
    task:"$400\\ \\text{რად/წმ}$ ციკლური სიხშირის ჰარმონიულად ცვლადი დენის წრედში მიმდევრობით ჩართულია $0{,}4\\ \\text{ჰნ}$ ინდუქციურობის კოჭა და $25\\ \\text{მკფ}$ ტევადობის კონდენსატორი. $V_1$ ვოლტმეტრის ჩვენებაა $30\\ \\text{ვ}$. უპასუხეთ კითხვებს $8$, $9$",
    image: "physics-quizzes/class-11/images/image11.webp",
    question: "განსაზღვრეთ $V_3$ ვოლტმეტრის ჩვენება.",
    options: [
      "$80\\ \\text{ვ}$",
      "$8\\ \\text{ვ}$",
      "$24\\ \\text{ვ}$",
      "$32\\ \\text{ვ}$",
      "$35\\ \\text{ვ}$"
    ],
    correct: 0,
    solution: "$X_L=\\omega L=160$ ომი, $X_C=\\frac1{\\omega C}=\\frac{1}{400\\cdot25\\cdot10^{-6}}=100$ ომი.<br><br>$V_1$ მთელ წრედზე ძაბვას ზომავს: $Z=|X_L-X_C|=60$ ომი ⇒ $I=\\frac{30}{60}=0{,}5$ ა.<br><br>$V_3$ კოჭაზეა: $U_L=IX_L=80$ ვ.<br><br><strong>პასუხი:</strong> ა) $80\\ \\text{ვ}$",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #9
  {
    image: "physics-quizzes/class-11/images/image11.webp",
    question: "განსაზღვრეთ $V_2$ ვოლტმეტრის ჩვენება.",
    options: [
      "$5\\ \\text{ვ}$",
      "$15\\ \\text{ვ}$",
      "$50\\ \\text{ვ}$",
      "$7{,}5\\ \\text{ვ}$",
      "$10\\ \\text{ვ}$"
    ],
    correct: 2,
    solution: "$I=0{,}5$ ა (წინა ამოცანიდან); $V_2$ კონდენსატორზეა: $U_C=IX_C=0{,}5\\cdot100=50$ ვ.<br><br>(კოჭისა და კონდენსატორის ძაბვები საპირისპირო ფაზაშია: $80-50=30$ ვ.)<br><br><strong>პასუხი:</strong> გ) $50\\ \\text{ვ}$",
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
    question: "რხევითი კონტური, რომლის კონდენსატორის ელექტროტევადობაა $4\\ \\text{პფ}$, გამოასხივებს $120\\ \\text{მ}$ სიგრძის რადიოტალღებს. განსაზღვრეთ ამ კონტურის კოჭას ინდუქციურობა. ჩათვალეთ, რომ რხევითი კონტური იდეალურია და ჰაერში ელექტრომაგნიტური ტალღის სიჩქარეა $3 \\cdot 10^8$ მ/წმ.",
    options: [
      "$9\\cdot10^{-3}\\ \\text{ჰნ}$",
      "$3\\cdot10^{-3}\\ \\text{ჰნ}$",
      "$10^{-3}\\ \\text{ჰნ}$",
      "$4\\cdot10^{-4}\\ \\text{ჰნ}$",
      "$2{,}5\\cdot10^{-4}\\ \\text{ჰნ}$"
    ],
    correct: 2,
    solution: "$\\lambda=cT=2\\pi c\\sqrt{LC}$ ⇒ $L=\\frac{\\lambda^2}{4\\pi^2c^2C}=\\frac{14400}{40\\cdot9\\cdot10^{16}\\cdot4\\cdot10^{-12}}=10^{-3}$ ჰნ.<br><br><strong>პასუხი:</strong> გ) $10^{-3}\\ \\text{ჰნ}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","em-waves"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #11
  {
    question: "თუ ჰაერში გავრცელებისას (ელექტრომაგნიტური ტალღის სიჩქარეა $3 \\cdot 10^8$ მ/წმ) რადიოტალღის სიგრძეა $120\\ \\text{მ}$, რისი ტოლია ამ ტალღის სიხშირეა?",
    options: [
      "$9\\cdot10^{5}\\ \\text{ჰც}$",
      "$3{,}6\\cdot10^{10}\\ \\text{ჰც}$",
      "$7{,}5\\cdot10^{5}\\ \\text{ჰც}$",
      "$4\\cdot10^{6}\\ \\text{ჰც}$",
      "$2{,}5\\cdot10^{6}\\ \\text{ჰც}$"
    ],
    correct: 4,
    solution: "$\\nu=\\frac c\\lambda=\\frac{3\\cdot10^8}{120}=2{,}5\\cdot10^6$ ჰც.<br><br><strong>პასუხი:</strong> ე) $2{,}5\\cdot10^{6}\\ \\text{ჰც}$",
    tags: [],
    area: "oscillations",
    topics: ["em-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #12
  {
    question: "იდეალური ტრანსფორმატორის პირველადი გრაგნილის ხვიების რაოდენობაა $2200$, ხოლო მეორადი გრაგნილის $110$. მეორად გრაგნილზე ძაბვაა $55\\ \\text{ვ}$. რისი ტოლია ძაბვა პირველად გრაგნილზე?",
    options: [
      "$220\\ \\text{ვ}$",
      "$2{,}75\\ \\text{ვ}$",
      "$275\\ \\text{ვ}$",
      "$1100\\ \\text{ვ}$",
      "$110\\ \\text{ვ}$"
    ],
    correct: 3,
    solution: "$\\frac{U_1}{U_2}=\\frac{N_1}{N_2}=20$ ⇒ $U_1=55\\cdot20=1100$ ვ.<br><br><strong>პასუხი:</strong> დ) $1100\\ \\text{ვ}$",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // #13
  {
    question: "ინდუქციურობის კოჭას გრაგნილი შედგება $100$ ხვიასაგან. მას განჭოლავს მაგნიტური ნაკადი, რომელიც ერთ ხვიაში იცვლება კანონით $\\Phi=0{,}02\\cos(250t)$. მაშინ გრაგნილის ე.მ.ძ. იცვლება კანონით:",
    options: [
      "$0{,}08\\sin(250t)$",
      "$0{,}02\\cos(250t)$",
      "$500\\sin(250t)$",
      "$5\\cos(250t)$",
      "$8\\cdot10^{-5}\\sin(250t)$"
    ],
    correct: 2,
    solution: "$\\mathcal{E}=-N\\Phi'=100\\cdot0{,}02\\cdot250\\sin(250t)=500\\sin(250t)$.<br><br><strong>პასუხი:</strong> გ) $500\\sin(250t)$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #14
  {
    question: "წრედის ძაბვა იცვლება კანონით $U=U_0\\sin(\\omega t)$. ამ წრედში ჩართულია ნეონის ნათურა, რომლის ანთების ძაბვაა $\\dfrac{U_0}{2}$. $T$ პერიოდის განმავლობაში რამდენ ხანს ანათებს ნათურა?",
    options: [
      "$\\dfrac{T}{6}$",
      "$\\dfrac{2T}{3}$",
      "$\\dfrac{T}{4}$",
      "$\\dfrac{T}{2}$",
      "$\\dfrac{T}{3}$"
    ],
    correct: 1,
    solution: "ნათურა ანათებს, როცა $|\\sin\\omega t|>\\frac12$: ყოველ ნახევარპერიოდში $\\omega t\\in\\left(\\frac\\pi6;\\frac{5\\pi}{6}\\right)$, ანუ ნახევარპერიოდის $\\frac23$.<br><br>სულ პერიოდში: $\\frac23T$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{2T}{3}$",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #15
  {
    question: "ჰარმონიულად ცვლადი ძაბვის წრედში, რომელიც იცვლება $U=300\\sin(\\omega t)$ კანონით, ჩართულია $300$ ომი წინაღობის ნათურა. განსაზღვრეთ ნათურის სიმძლავრე.",
    options: [
      "$150\\ \\text{ვტ}$",
      "$300\\ \\text{ვტ}$",
      "$150\\sqrt{2}\\ \\text{ვტ}$",
      "$600\\ \\text{ვტ}$",
      "$300\\sqrt{2}\\ \\text{ვტ}$"
    ],
    correct: 0,
    solution: "$P=\\frac{U_0^2}{2R}=\\frac{90000}{600}=150$ ვტ.<br><br><strong>პასუხი:</strong> ა) $150\\ \\text{ვტ}$",
    tags: [],
    area: "oscillations",
    topics: ["ac-power"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #16
  {
    question: "სადაბლებელი ტრანსფორმატორი ჩართულია $220\\ \\text{ვ}$ ძაბვის ქსელში. მეორადი გრაგნილის წინაღობაა  $2$ ომი, ხოლო დენი მაშინ არის $2\\ \\text{ა}$. განსაზღვრეთ ძაბვა მეორადი გრაგნილის მომჭერებზე, თუ ტრანსფორმაციის კოეფიციენტია $10$.",
    options: [
      "$22\\ \\text{ვ}$",
      "$21\\ \\text{ვ}$",
      "$20\\ \\text{ვ}$",
      "$18\\ \\text{ვ}$",
      "$16\\ \\text{ვ}$"
    ],
    correct: 3,
    solution: "მეორად გრაგნილში აღძრული ე.მ.ძ. $\\frac{220}{10}=22$ ვ; ნაწილი გრაგნილის წინაღობაზე იკარგება.<br><br>$U_2=22-IR=22-2\\cdot2=18$ ვ.<br><br><strong>პასუხი:</strong> დ) $18\\ \\text{ვ}$",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #17
  {
    question: "ჰორიზონტალურ ზამბარაზე მიმაგრებული სხეული გადაწიეს წონასწორობის მდებარეობიდან და გაათავისუფლეს. გათავისუფლებიდან რა დროის შემდეგ გაუტოლდება მეორედ ერთმანეთს მერხევი სხეულის კინეტიკური და ზამბარის პოტენციური ენერგიები? რხევის პერიოდია $T$.",
    options: [
      "$\\dfrac{T}{12}$",
      "$\\dfrac{T}{6}$",
      "$\\dfrac{3T}{8}$",
      "$\\dfrac{3T}{4}$",
      "$\\dfrac{T}{3}$"
    ],
    correct: 2,
    solution: "ენერგიები ტოლია, როცა $|x|=\\frac{A}{\\sqrt2}$, ანუ $|\\cos\\omega t|=\\frac{1}{\\sqrt2}$.<br><br>პირველად $\\omega t=\\frac\\pi4$, მეორედ $\\omega t=\\frac{3\\pi}4$ ⇒ $t=\\frac{3T}{8}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{3T}{8}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

  // #18
  {
    question: "გამოსახეთ მაგნიტური ნაკადის ერთეული ვებერი $SI$ სისტემის ძირითადი ერთეულებით (კგ, მ, წმ, ა).",
    options: [
      "$\\dfrac{\\text{ა}\\cdot\\text{წმ}^2}{\\text{კგ}\\cdot\\text{მ}}$",
      "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^3}$",
      "$\\dfrac{\\text{ა}\\cdot\\text{წმ}}{\\text{კგ}}$",
      "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^2}$",
      "$\\dfrac{\\text{კგ}}{\\text{ა}\\cdot\\text{მ}^2\\cdot\\text{წმ}^2}$"
    ],
    correct: 3,
    solution: "$\\Phi=BS$, $[B]=\\frac{\\text{ნ}}{\\text{ა}\\cdot\\text{მ}}$ ⇒ $[\\Phi]=\\frac{\\text{ნ}\\cdot\\text{მ}}{\\text{ა}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^2}$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },

  // #19
  {
    taskCount: 3,
    task:"$25\\ \\text{ნ/მ}$ სიხისტის ზამბარაზე მერხევი სხეულის მოძრაობის განტოლებაა $x=0{,}1\\sin(5t)$. უპასუხეთ კითხვებს $19-21$:",
    question: "განსაზღვრეთ მერხევი სხეულის მასა.",
    options: [
      "$1{,}5\\ \\text{კგ}$",
      "$1\\ \\text{კგ}$",
      "$0{,}8\\ \\text{კგ}$",
      "$0{,}5\\ \\text{კგ}$",
      "$0{,}2\\ \\text{კგ}$"
    ],
    correct: 1,
    solution: "$\\omega=5$ რად/წმ; $m=\\frac{k}{\\omega^2}=\\frac{25}{25}=1$ კგ.<br><br><strong>პასუხი:</strong> ბ) $1\\ \\text{კგ}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #20
  {
    question: "განსაზღვრეთ სისტემის ზამბარა-სხეული სრული მექანიკური ენერგია.",
    options: [
      "$0{,}8\\ \\text{ჯ}$",
      "$0{,}04\\ \\text{ჯ}$",
      "$0{,}1\\ \\text{ჯ}$",
      "$0{,}125\\ \\text{ჯ}$",
      "$0{,}25\\ \\text{ჯ}$"
    ],
    correct: 3,
    solution: "$E=\\frac{kA^2}{2}=\\frac{25\\cdot0{,}01}{2}=0{,}125$ ჯ.<br><br><strong>პასუხი:</strong> დ) $0{,}125\\ \\text{ჯ}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #21
  {
    question: "განსაზღვრეთ სხეულის მაქსიმალური სიჩქარე.",
    options: [
      "$1{,}5\\ \\text{მ/წმ}$",
      "$1{,}2\\ \\text{მ/წმ}$",
      "$0{,}5\\ \\text{მ/წმ}$",
      "$0{,}25\\ \\text{მ/წმ}$",
      "$0{,}1\\ \\text{მ/წმ}$"
    ],
    correct: 2,
    solution: "$v_{max}=\\omega A=5\\cdot0{,}1=0{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $0{,}5\\ \\text{მ/წმ}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #22
  {
    question: "$100\\ \\text{ნ/მ}$ სიხისტის ზამბარაზე დაკიდებული $100\\ \\text{გ}$ მასის სხეული ირხევა. განსაზღვრეთ სხეულზე მოქმედი დრეკადობის ძალის მოდული, როდესაც სხეული წონასწორობის მდებარეობიდან $2$ სმ-ით არის დაწეული",
    options: [
      "$1\\ \\text{ნ}$",
      "$1{,}5\\ \\text{ნ}$",
      "$2\\ \\text{ნ}$",
      "$3\\ \\text{ნ}$",
      "$4\\ \\text{ნ}$"
    ],
    correct: 3,
    solution: "წონასწორობაში ზამბარა უკვე წაგრძელებულია $x_0=\\frac{mg}{k}=1$ სმ-ით.<br><br>$F=k(x_0+0{,}02)=mg+k\\cdot0{,}02=1+2=3$ ნ.<br><br><strong>პასუხი:</strong> დ) $3\\ \\text{ნ}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","elastic-force"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #23
  {
    question: "როდესაც წყლის ზედაპირზე გავრცელებული ტალღის ორ უახლოეს ბურცობს შორის მანძილია $0{,}5$ მ და ტივტივა $10$ წმ-ში ასრულებს $30$ რხევას, მაშინ ტალღის გავრცელების სიჩქარეა",
    options: [
      "$7{,}5\\ \\text{მ/წმ}$",
      "$1{,}75\\ \\text{მ/წმ}$",
      "$3{,}6\\ \\text{მ/წმ}$",
      "$0{,}5\\ \\text{მ/წმ}$",
      "$1{,}5\\ \\text{მ/წმ}$"
    ],
    correct: 4,
    solution: "$\\nu=\\frac{30}{10}=3$ ჰც; $v=\\lambda\\nu=0{,}5\\cdot3=1{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $1{,}5\\ \\text{მ/წმ}$",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #24
  {
    question: "თუ ზამბარაზე უძრავად დაკიდებული სხეული ზამბარას $16\\ \\text{სმ}$-ით ჭიმავს, მაშინ ტვირთის ვერტიკალური რხევების პერიოდია",
    options: [
      "$\\pi\\ \\text{წმ}$",
      "$0{,}8\\ \\text{წმ}$",
      "$1\\ \\text{წმ}$",
      "$0{,}2\\pi\\ \\text{წმ}$",
      "$0{,}5\\ \\text{წმ}$"
    ],
    correct: 1,
    solution: "$T=2\\pi\\sqrt{\\frac{x_0}{g}}=2\\pi\\sqrt{0{,}016}=2\\pi\\cdot0{,}04\\sqrt{10}\\approx0{,}8$ წმ.<br><br><strong>პასუხი:</strong> ბ) $0{,}8\\ \\text{წმ}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #25
  {
    question: "მათემატიკური ქანქარა წარმოადგენს $5$ მ სიგრძის თოკზე ჩამოკიდებულ $20$ კგ მასის სხეულს. განსაზღვრეთ ქანქარას სრული მექანიკური ენერგია, თუ რხევის ამპლიტუდაა $1$ მ.",
    options: [
      "$20\\ \\text{ჯ}$",
      "$75\\ \\text{ჯ}$",
      "$40\\ \\text{ჯ}$",
      "$60\\ \\text{ჯ}$",
      "$45\\ \\text{ჯ}$"
    ],
    correct: 0,
    solution: "მცირე გადახრისას ტვირთის აწევა $h\\approx\\frac{A^2}{2l}=\\frac{1}{10}$ მ.<br><br>$E=mgh=20\\cdot10\\cdot0{,}1=20$ ჯ.<br><br><strong>პასუხი:</strong> ა) $20\\ \\text{ჯ}$",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  }

];
