const quizData = [
  // 1
  {
    intro: "ავოგადროს რიცხვი $N_A = 6 \\cdot 10^{23}$ მოლი $^{−1}$ <br><br> ბოლცმანის მუდმივა $k = 1{,}38 \\cdot 10^{−23}$ ჯ$/K$",
    question: "იდეალურ რხევით კონტურში კონდენსატორის მუხტი იცვლება კანონით: $q=3\\cdot10^{-5} \\sin 2000t$. განსაზღვრეთ დენის ძალის ამპლიტუდა",
    options: ["$0{,}15$ ა", "$120$ ა", "$0{,}0036$ ა", "$60$ ა", "$0{,}06$ ა"],
    correct: 4,
    solution: "$I=q'=3\\cdot10^{-5}\\cdot2000\\cos2000t$ ⇒ $I_0=0{,}06$ ა.<br><br><strong>პასუხი:</strong> ე) $0{,}06$ ა",
    tags: ["physics", "oscillations"],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "ზამბარაზე მერხევი სხეულის სიჩქარის გეგმილი იცვლება კანონით $v_{x}=0{,}1 \\sin 5t$. განსაზღვრეთ რხევების ამპლიტუდა",
    options: ["$2{,}5$ მ", "$0{,}05$ მ", "$0{,}5$ მ", "$0{,}02$ მ", "$0{,}1$ მ"],
    correct: 3,
    solution: "$v_0=\\omega A$ ⇒ $A=\\frac{0{,}1}{5}=0{,}02$ მ.<br><br><strong>პასუხი:</strong> დ) $0{,}02$ მ",
    tags: ["physics", "mechanics"],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {image: "physics-quizzes/class-11/images/image..5.webp",
    question: "ზონრის გასწვრივ მარჯვნივ ვრცელდება განივი ტალღა. საით არის მიმართული ზონრის $A$, $B$, $C$ და $D$ წერტილების სიჩქარეები?",
    options: [
      "ოთხივე წერტილის მარჯვნივ",
      "$B$ წერტილის ზევით, $D$ წერტილის ქვევით. $A$ და $C$ წერტილები უძრავები არიან",
      "$D$ წერტილის ზევით, $B$ წერტილის ქვევით. $A$ და $C$ წერტილები უძრავები არიან",
      "$A$ წერტილის ზევით, $C$ წერტილის ქვევით. $B$ და $D$ წერტილები უძრავები არიან",
      "$C$ წერტილის ზევით, $A$ წერტილის ქვევით. $B$ და $D$ წერტილები უძრავები არიან"
    ],
    correct: 1,
    solution: "ტალღა მარჯვნივ მიდის, ამიტომ ყოველი წერტილი მალე იმ მდებარეობას მიიღებს, რომელიც ახლა მის მარცხნივ მდებარე წერტილს აქვს.<br><br>$B$-ს მარცხნივ თხემია ($A$) — $B$ ზევით მოძრაობს; $D$-ს მარცხნივ ღრმულია ($C$) — $D$ ქვევით მოძრაობს.<br><br>$A$ და $C$ უკიდურეს მდებარეობაშია — მათი სიჩქარე ამ მომენტში ნულია.<br><br><strong>პასუხი:</strong> ბ) $B$ წერტილის ზევით, $D$ წერტილის ქვევით. $A$ და $C$ წერტილები უძრავები არიან",
    tags: ["physics", "waves"],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 2,
    type: ["conceptual","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {image: "physics-quizzes/class-11/images/image..6.webp",
    question: "წრედის უბანზე მოდებულია ჰარმონიულად ცვლადი ძაბვა $U=5 \\sin 100t$. განსაზღვრეთ ამპერმეტრის ჩვენება, თუ $R=1$ ომი, $L=0{,}01$ ჰნ",
    options: ["$2{,}5$ ა", "$5$ ა", "$0{,}4$ ა", "$0{,}2$ ა", "$1$ ა"],
    correct: 1,
    solution: "$R$ და $L$ პარალელურადაა: $I_{R0}=\\frac{U_0}{R}=5$ ა, $I_{L0}=\\frac{U_0}{\\omega L}=\\frac{5}{100\\cdot0{,}01}=5$ ა.<br><br>კოჭის დენი ფაზით $90^\\circ$-ით ჩამორჩება, ამიტომ ჯამური ამპლიტუდა $I_0=\\sqrt{5^2+5^2}=5\\sqrt2$ ა.<br><br>ამპერმეტრი ეფექტურ მნიშვნელობას აჩვენებს: $I=\\frac{I_0}{\\sqrt2}=5$ ა.<br><br><strong>პასუხი:</strong> ბ) $5$ ა",
    tags: ["physics", "AC circuit"],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "ორი კოჰერენტული სინათლის წყარო, რომელთა შორის მანძილია $2$ მმ, ასხივებს $5\\cdot10^{-7}$ მ ტალღის სიგრძის სინათლეს. ამ წყაროებიდან ეკრანამდე მანძილია $4$ მ. განსაზღვრეთ ეკრანზე მიღებულ ინტერფერენციულ სურათზე ორ უახლოეს მაქსიმუმს შორის მანძილი. ეკრანი წყაროების შემაერთებელი მონაკვეთის პარალელურია.",
    options: ["$2{,}5$მმ", "$0{,}2$ მ", "$1$ მმ", "$0{,}5$ მმ", "$0{,}25$ მ"],
    correct: 2,
    solution: "$\\Delta x=\\frac{\\lambda L}{d}=\\frac{5\\cdot10^{-7}\\cdot4}{2\\cdot10^{-3}}=10^{-3}$ მ $=1$ მმ.<br><br><strong>პასუხი:</strong> გ) $1$ მმ",
    tags: ["physics", "optics"],
    area: "optics",
    topics: ["interference"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "როდესაც მოცემული მასის იდეალური აირის აბსოლუტური ტემპერატურა $1{,}5$-ჯერ გაიზარდა, წნევა კი $3$-ჯერ გაიზარდა, მაშინ აირის მოცულობა შემცირდა:",
    options: ["$50\\%$-ით", "$35\\%$-ით","$65\\%$-ით", "$25\\%$-ით", "$75\\%$-ით"  ],
    correct: 0,
    solution: "$\\frac{pV}{T}=const$ ⇒ $\\frac{V_2}{V_1}=\\frac{T_2}{T_1}\\cdot\\frac{p_1}{p_2}=\\frac{1{,}5}{3}=0{,}5$ — მოცულობა $50\\%$-ით შემცირდა.<br><br><strong>პასუხი:</strong> ა) $50\\%$-ით",
    tags: ["physics", "thermodynamics"],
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
    question: "$\\lambda=5\\cdot10^{-7}$ მ ტალღის სიგრძის ორი კოჰერენტული ბრტყელი სინათლის ტალღა თითქმის მართობულად, ერთმანეთისადმი $\\varphi=10^{-3}$ რად კუთხით, ეცემა ბრტყელ ეკრანს. განსაზღვრეთ ეკრანზე მიღებული ინტერფერენციული ზოლების სიგანე",
    options: ["$2{,}5$ მმ", "$0{,}2$ მმ", "$1$ მმ", "$0{,}5$ მმ", "$0{,}25$ მმ"],
    correct: 3,
    solution: "ზოლის სიგანე: $\\Delta x=\\frac{\\lambda}{2\\sin\\frac\\varphi2}\\approx\\frac\\lambda\\varphi=\\frac{5\\cdot10^{-7}}{10^{-3}}=5\\cdot10^{-4}$ მ $=0{,}5$ მმ.<br><br><strong>პასუხი:</strong> დ) $0{,}5$ მმ",
    tags: ["physics", "optics"],
    area: "optics",
    topics: ["interference"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "განსაზღვრეთ $200$ $K$ ტემპერატურის და $2760$ პა წნევის $1$ სმ$^{3}$ აირში მოლეკულების რაოდენობა.",
    options: ["$10^{23}$", "$10^{18}$", "$5\\cdot10^{22}$", "$4\\cdot10^{20}$", "$2\\cdot10^{20}$"],
    correct: 1,
    solution: "$p=nkT$ ⇒ $N=\\frac{pV}{kT}=\\frac{2760\\cdot10^{-6}}{1{,}38\\cdot10^{-23}\\cdot200}=10^{18}$.<br><br><strong>პასუხი:</strong> ბ) $10^{18}$",
    tags: ["physics", "molecular physics"],
    area: "thermal",
    topics: ["mkt-equation"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "როდესაც გარკვეული მასის იდეალური აირი იზოთერმულად $2$ მ$^{3}$-ით შეკუმშეს, მისი წნევა $3$-ჯერ გაიზარდა. განსაზღვრეთ აირის საწყისი მოცულობა.",
    options: ["$5$ მ$^{3}$", "$4$ მ$^{3}$", "$4{,}5$ მ$^{3}$", "$3$ მ$^{3}$", "$3{,}5$ მ$^{3}$"],
    correct: 3,
    solution: "$pV=3p(V-2)$ ⇒ $V=3$ მ$^3$.<br><br><strong>პასუხი:</strong> დ) $3$ მ$^{3}$",
    tags: ["physics", "thermodynamics"],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "განსაზღვრეთ წყლის მოლეკულის მასა, თუ წყლის მოლური მასაა $18$ გ/მოლი",
    options: ["$1{,}5 \\cdot 10^{-23}$ კგ", "$3 \\cdot 10^{-22}$ კგ", "$10^{-24}$ კგ", "$2 \\cdot 10^{-25}$ კგ", "$3 \\cdot 10^{-26}$ კგ"],
    correct: 4,
    solution: "$m_0=\\frac{M}{N_A}=\\frac{0{,}018}{6\\cdot10^{23}}=3\\cdot10^{-26}$ კგ.<br><br><strong>პასუხი:</strong> ე) $3 \\cdot 10^{-26}$ კგ",
    tags: ["physics", "molecular physics"],
    area: "thermal",
    topics: ["mkt-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "$2$ ლ მოცულობის ჭურჭელში $3\\cdot10^{24}$ ერთატომიანი აირის მოლეკულა იმყოფება. განსაზღვრეთ ამ მოლეკულების საშუალო კინეტიკური ენერგია, თუ წნევა ჭურჭელში არის $3\\cdot10^{5}$ პა",
    options: ["$9\\cdot10^{-24}$ ჯ", "$1{,}5\\cdot10^{-19}$ ჯ", "$3\\cdot10^{-22}$ ჯ", "$1{,}8\\cdot10^{-22}$ ჯ", "$3\\cdot10^{-20}$ ჯ"],
    correct: 2,
    solution: "$n=\\frac NV=\\frac{3\\cdot10^{24}}{2\\cdot10^{-3}}=1{,}5\\cdot10^{27}$ მ$^{-3}$.<br><br>$p=\\frac23n\\bar E$ ⇒ $\\bar E=\\frac{3p}{2n}=\\frac{9\\cdot10^5}{3\\cdot10^{27}}=3\\cdot10^{-22}$ ჯ.<br><br><strong>პასუხი:</strong> გ) $3\\cdot10^{-22}$ ჯ",
    tags: ["physics", "thermodynamics"],
    area: "thermal",
    topics: ["mkt-equation"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "პირველი ჭურჭლის მოცულობაა $4V$, ხოლო მასში აირის წნევა $3P$. მეორე ჭურჭლის მოცულობაა $V$ და მასში აირის წნევა $8P$. რა იქნება წნევა ჭურჭლებში, თუ მათ მცირე მოცულობის მილით შევაერთებთ. ორივე ჭურჭელში ერთნაირი ტემპერატურაა და პროცესი იზოთერმულია.",
    options: ["$3{,}5P$", "$4P$", "$4{,}5P$", "$5P$", "$5{,}5P$"], 
    correct: 1, 
    solution: "იზოთერმულად $pV$ ნამრავლები იკრიბება: $p\\cdot5V=3P\\cdot4V+8P\\cdot V=20PV$ ⇒ $p=4P$.<br><br><strong>პასუხი:</strong> ბ) $4P$",
    tags: ["physics", "thermodynamics"],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "მათემატიკური ქანქარა წარმოადგენს თოკზე ჩამოკიდებულ $30$ კგ მასის $1$ მ ამპლიტუდით მერხევ სხეულს. განსაზღვრეთ თოკის სიგრძე, თუ ქანქარას სრული მექანიკური ენერგიაა $60$ ჯ. $g \\approx 10$ მ/წმ$^{2}$.",
    options: ["$2{,}5$ მ", "$2$ მ", "$4$ მ", "$5$ მ", "$6$ მ"],
    correct: 0,
    solution: "მცირე რხევისას აწევის სიმაღლე $h\\approx\\frac{A^2}{2l}$: $E=\\frac{mgA^2}{2l}$.<br><br>$l=\\frac{mgA^2}{2E}=\\frac{30\\cdot10\\cdot1}{120}=2{,}5$ მ.<br><br><strong>პასუხი:</strong> ა) $2{,}5$ მ",
    tags: ["physics", "mechanics"],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 14
  {image: "physics-quizzes/class-11/images/image..7.webp",
    question: "$U$ მაგვარ მილში, რომლის ერთი ბოლო დახშულია, ასხია ვერცხლისწყალი. ჰაერის სვეტის სიმაღლეა $l_{1}=160$ მმ, ვერცხლისწყლის დონეთა სხვაობა $h_{1}=10$ მმ, ამ ამოცანაში წნევის ერთეულად სასურველია გამოიყენოთ მმ ვწყ.სვ. ატმოსფერული წნევაა $740$ მმ ვწყ.სვ. მარჯვენა მუხლში დაამატეს იმდენი ვერცხლისწყალი, რომ ვერცხლისწყლის დონე მარცხენა მუხლში $10$ მმ-ით აიწია. ჩათვალეთ, რომ პროცესი იზოთერმულია, და უპასუხეთ კითხვებს: <br><br> 1. რისი ტოლი იყო ჰაერის წნევა მარცხენა მუხლში თავიდან? <br><br> 2. რისი ტოლი გახდა ჰაერის წნევა მარცხენა მუხლში ვერცხლისწყლის დამატების შემდეგ? <br><br> 3. რამდენით აიწია ვერცხლისწყლის დონე მარჯვენა მუხლში?",
    options: [],
    solution: "1. მარჯვენა (ღია) მუხლში დონე $10$ მმ-ით მაღლაა: $p_1=740+10=750$ მმ ვწყ.სვ.<br><br>2. ჰაერის სვეტი $150$ მმ გახდა: $p_1l_1=p_2l_2$ ⇒ $p_2=\\frac{750\\cdot160}{150}=800$ მმ ვწყ.სვ.<br><br>3. ახლა დონეთა სხვაობა $800-740=60$ მმ-ია. მარცხენა დონე $10$ მმ-ით აიწია, მარჯვენა კი მასზე $60$ მმ-ით მაღლაა, თავიდან კი $10$ მმ-ით იყო მაღლა: $\\Delta h=10+60-10=60$ მმ.<br><br><strong>პასუხი:</strong> 1. $750$ მმ ვწყ.სვ.; 2. $800$ მმ ვწყ.სვ.; 3. $60$ მმ-ით.",
    tags: ["physics", "thermodynamics"],
    area: "thermal",
    topics: ["gas-laws","hydrostatics"],
    grade: 11,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "ცნობილია, რომ მოცემული მასის იდეალური აირის აბსოლუტური ტემპერატურა მისი მოცულობის კვადრატის პროპორციულია $T=\\alpha V^{2}$ ( $\\alpha= const)$. საწყის მდგომარეობაში ამ აირის წნევა არის $1000$ პა, მოცულობა $0{,}001$ მ$^{3}$. საბოლოო მდგომარეობაში მოცულობაა $0{,}003$ მ$^{3}$ <br><br> 1. რამდენჯერ გაიზარდა ამ პროცესში აბსოლუტური ტემპერატურა <br><br> 2. დაადგინეთ როგორია წნევის მოცულობაზე დამოკიდებულება <br><br> 3. დახაზეთ $PV$ დიაგრამა <br><br> 4. განსაზღვრეთ აირის მუშაობა ამ პროცესში",
    options: [],
    solution: "1. $\\frac{T_2}{T_1}=\\left(\\frac{V_2}{V_1}\\right)^2=9$.<br><br>2. $pV=\\nu RT=\\nu R\\alpha V^2$ ⇒ $p=\\nu R\\alpha V\\sim V$; საწყისი მონაცემებით $p=10^6V$ (პა).<br><br>3. $PV$ დიაგრამაზე — კოორდინატთა სათავეზე გამავალი წრფის მონაკვეთი $(0{,}001;1000)$-დან $(0{,}003;3000)$-მდე.<br><br>4. მუშაობა ტრაპეციის ფართობია: $A=\\frac{1000+3000}{2}\\cdot0{,}002=4$ ჯ.<br><br><strong>პასუხი:</strong> 1. $9$-ჯერ; 2. $p=10^6V$ (წნევა მოცულობის პროპორციულია); 3. სათავეზე გამავალი წრფის მონაკვეთი; 4. $4$ ჯ.",
    tags: ["physics", "thermodynamics"],
    area: "thermal",
    topics: ["gas-laws","thermo-work"],
    grade: 11,
    difficulty: 3,
    type: ["compute","graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 16
  {image: "physics-quizzes/class-11/images/image..8.webp",
    question: "სურათზე გამოსახული ერთატომიანი იდეალური აირის $1-2-3$ პროცესის $PV$ დიაგრამა. ცნობილია, რომ პირველ მდგომარეობაში აირის აბსოლუტური ტემპერატურაა $100$ $K$, და $2-3$ უბანზე აირს გადასცეს $500$ ჯ სითბო. უპასუხეთ კითხვებს: <br><br> 1. რა ტემპერატურა აქვს აირს მესამე მდგომარეობაში? <br><br> 2. რა მუშაობა შეასრულა აირმა $1-2-3$ პროცესში? <br><br> 3. როგორ შეიცვალა აირის შინაგანი ენერგია $2-3$ პროცესში? <br><br> 4. რა სითბო გადაეცა აირს $1-2$ პროცესში?",
    options: [],
    solution: "$\\frac{pV}{T}=const$: $T_2=100\\cdot\\frac{2\\cdot2}{1}=400$ K, $T_3=100\\cdot\\frac{2\\cdot3}{1}=600$ K.<br><br>$2-3$ იზობარაა: $Q_{23}=\\frac52p\\Delta V=\\frac52\\cdot2P_0V_0=5P_0V_0=500$ ჯ ⇒ $P_0V_0=100$ ჯ.<br><br>მუშაობა — ფართობი: $A_{12}=\\frac{P_0+2P_0}{2}V_0=150$ ჯ, $A_{23}=2P_0V_0=200$ ჯ ⇒ $A=350$ ჯ.<br><br>$\\Delta U_{23}=\\frac32\\cdot2P_0V_0=300$ ჯ.<br><br>$Q_{12}=\\Delta U_{12}+A_{12}=\\frac32(4P_0V_0-P_0V_0)+150=450+150=600$ ჯ.<br><br><strong>პასუხი:</strong> 1. $600$ K; 2. $350$ ჯ; 3. გაიზარდა $300$ ჯ-ით; 4. $600$ ჯ.",
    tags: ["physics", "thermodynamics"],
    area: "thermal",
    topics: ["first-law","thermo-work","gas-heat-capacity"],
    grade: 11,
    difficulty: 3,
    type: ["compute","graph"],
    method: ["graph-area"],
    tagsReviewed: false
  }
];