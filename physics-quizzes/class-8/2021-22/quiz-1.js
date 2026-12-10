const quizData = [
  // Question 1
  {
    question: "შვეულად ასროლილმა $0{,}5\\text{კგ}$ მასის სხეულმა $3\\text{მ}$ სიმაღლეს მიაღწია და შემდეგ ასროლის წერტილში დაბრუნდა. განსაზღვრეთ მასზე მოქმედი სიმძიმის ძალის მუშაობაა",
     options: [
      "$30\\text{ჯ}$",
      "$-30\\text{ჯ}$",
      "$3\\text{ჯ}$",
      "$0\\text{ჯ}$",
      "$-3\\text{ჯ}$"
    ],correct: 3,
    solution: "ზევით მოძრაობისას სიმძიმის ძალის მუშაობა $-mgh$-ია, ქვევით — $+mgh$. სულ: $0$.<br><br>სიმძიმის ძალის მუშაობა მხოლოდ საწყის და საბოლოო სიმაღლეებზეა დამოკიდებული.<br><br><strong>პასუხი:</strong> დ) $0\\text{ჯ}$",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // Question 2
  {
    question: "ჰორიზონტალურ ზედაპირზე დადებულ სხეულზე ზედაპირის პარალელურად მოქმედი $7\\text{ნ}$ ძალის მუშაობა ძალის მიმართულებით $6\\text{მ}$ მანძილზე გადაადგილებისას არის",
     options: [
      "$18\\text{ჯ}$",
      "$24\\text{ჯ}$",
      "$42\\text{ჯ}$",
      "$6\\text{ჯ}$",
      "$1{,}17\\text{ჯ}$"
    ],correct: 2,
    solution: "$A=Fs=7\\cdot6=42$ ჯ.<br><br><strong>პასუხი:</strong> გ) $42\\text{ჯ}$",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 3
  {
    question: "თუ ამწეს $2\\text{ტ}$ მასის ტვირთი თანაბრად ააქვს და ავითარებს $10\\text{კვტ}$ სიმძლავრეს, ტვირთის სიჩქარეა",
     options: [
      "$0{,}5\\text{მ/წმ}$",
      "$2\\text{მ/წმ}$",
      "$10\\text{მ/წმ}$",
      "$100\\text{მ/წმ}$",
      "$1\\text{მ/წმ}$"
    ], correct: 0,
    solution: "თანაბარი აწევისას $F=mg$ ⇒ $P=mgv$ ⇒ $v=\\frac{P}{mg}=\\frac{10^4}{2\\cdot10^4}=0{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $0{,}5\\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 4
  {
    question: "როცა ჰაერის წინააღმდეგობა უმნიშვნელოა, მაშინ $h$ სიმაღლედან უსაწყისო სიჩქარით ვარდნილი სხეულის კინეტიკური და პოტენციური ენერგიები ერთმანეთს გაუტოლდება:",
    options: [
      "$h$ სიმაღლეზე",
      "$\\dfrac{h}{2}$ სიმაღლეზე",
      "$h = 0$ სიმაღლეზე",
      "$\\dfrac{3}{4}h$ სიმაღლეზე",
      "$\\dfrac{2}{3}h$ სიმაღლეზე"
    ], correct: 1,
    solution: "$E_k+E_p=mgh$; როცა $E_k=E_p$, თითოეული $\\frac{mgh}{2}$-ია ⇒ სიმაღლე $\\frac h2$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{h}{2}$ სიმაღლეზე",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","kinetic-potential"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // Question 5
  {
    question: "$40\\text{მ}$ სიმაღლის წყალსაცავიდან ვარდნისას $36000\\text{ტ}$ წყალზე მოქმედი სიმძიმის ძალის მიერ შესრულებული მუშაობაა",
     options: [
      "$3{,}6 \\cdot 10^{6}\\text{ჯ}$",
      "$14{,}4 \\cdot 10^{6}\\text{ჯ}$",
      "$14{,}4 \\cdot 10^{6}\\text{კჯ}$",
      "$3{,}6 \\cdot 10^{7}\\text{კჯ}$",
      "$36 \\cdot 10^{7}\\text{ჯ}$"
    ], correct: 2,
    solution: "$A=mgh=3{,}6\\cdot10^7\\cdot10\\cdot40=1{,}44\\cdot10^{10}$ ჯ $=14{,}4\\cdot10^6$ კჯ.<br><br><strong>პასუხი:</strong> გ) $14{,}4 \\cdot 10^{6}\\text{კჯ}$",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 6
  {
    question: "როდესაც ტოლი ძალების მოქმედებით ერთი ზამბარა $4\\text{სმ}$-ით არის დაგრძელებული, ხოლო მეორე $6\\text{სმ}$-ით (ზამბარების სიხისტეები განსხვავებულია), მაშინ მეორე ზამბარის პოტენციური ენერგია",
      options: [
      "პირველი ზამბარის პოტენციური ენერგიის ტოლია",
      "$2\\text{ჯ}$-ით ნაკლებია პირველი ზამბარის პოტენციურ ენერგიაზე",
      "$2$-ჯერ მეტია პირველი ზამბარის პოტენციურ ენერგიაზე",
      "$1{,}5$-ჯერ მეტია პირველი ზამბარის პოტენციურ ენერგიაზე",
      "$1{,}5$-ჯერ ნაკლებია პირველი ზამბარის პოტენციურ ენერგიაზე"
    ],
   correct: 3,
    solution: "$F=kx$ ⇒ $E_p=\\frac{kx^2}{2}=\\frac{Fx}{2}$. ძალები ტოლია ⇒ $E_p\\sim x$.<br><br>$\\frac{E_2}{E_1}=\\frac64=1{,}5$.<br><br><strong>პასუხი:</strong> დ) $1{,}5$-ჯერ მეტია პირველი ზამბარის პოტენციურ ენერგიაზე",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","kinetic-potential"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // Question 7
  {image: "physics-quizzes/class-8/images/image-16.webp",
    question: "როცა უმასო ბერკეტი წონასწორობაშია, მაშინ $F$ ძალის მოდულია",
     options: [
      "$1\\text{ნ}$",
      "$0{,}25\\text{ნ}$",
      "$4\\text{ნ}$",
      "$2\\text{ნ}$",
      "$0{,}2\\text{ნ}$"
    ],
    correct: 1,
    solution: "ღერძიდან ტვირთამდე $1$ დანაყოფია, $F$-მდე — $4$ დანაყოფი; ტვირთის წონა $1$ ნ.<br><br>$1\\cdot1=F\\cdot4$ ⇒ $F=0{,}25$ ნ.<br><br><strong>პასუხი:</strong> ბ) $0{,}25\\text{ნ}$",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 8,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // Question 8
  {image: "physics-quizzes/class-8/images/image-17.webp",
    question: "დინამომეტრზე დაკიდებული უმასო ბერკეტი წონასწორობაშია. როდესაც დინამომეტრის ჩვენება $10\\text{ნ}$-ია და მარჯვენა სხეულის მასაა $0{,}8\\text{კგ}$, მაშინ მარცხენა სხეულის მასაა",
     options: [
      "$0{,}8\\text{კგ}$",
      "$1\\text{კგ}$",
      "$0{,}1\\text{კგ}$",
      "$0{,}6\\text{კგ}$",
      "$0{,}2\\text{კგ}$"
    ],
   correct: 4,
    solution: "დინამომეტრი ორივე სხეულის ჯამურ წონას აჩვენებს: $(m_1+m_2)g=10$ ნ ⇒ $m_1+m_2=1$ კგ.<br><br>$m_1=1-0{,}8=0{,}2$ კგ.<br><br><strong>პასუხი:</strong> ე) $0{,}2\\text{კგ}$",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 9
  {
    question: "ერთგვაროვანი ღეროს მასათა ცენტრმა $5\\text{სმ}$-ით რომ გადაინაცვლოს საჭიროა მას მოვაჭრათ",
     options: [
      "$2{,}5\\text{სმ}$",
      "$5\\text{სმ}$",
      "$7{,}5\\text{სმ}$",
      "$10\\text{სმ}$",
      "$12{,}5\\text{სმ}$"
    ],
  correct: 3,
    solution: "მასათა ცენტრი ღეროს შუაშია; $x$ სიგრძის მოჭრისას ახალი შუა $\\frac x2$-ით გადაინაცვლებს.<br><br>$\\frac x2=5$ სმ ⇒ $x=10$ სმ.<br><br><strong>პასუხი:</strong> დ) $10\\text{სმ}$",
    tags: [],
    area: "mechanics",
    topics: ["center-of-gravity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 10
  {
    question: "თუ სხვადასხვა სიგრძის მხრებიან სასწორზე აწონვისას სხეული ერთ თეფშზე გაწონასწორდა $2{,}5\\text{კგ}$ საწონით, მეორეზე კი $0{,}9\\text{კგ}$-ით, მაშინ სხეულის მასაა:",
     options: [
      "$1{,}5\\text{კგ}$",
      "$3{,}4\\text{კგ}$",
      "$1{,}7\\text{კგ}$",
      "$2{,}25\\text{კგ}$",
      "$1{,}6\\text{კგ}$"
    ],
   correct: 0,
    solution: "$ml_1=m_1l_2$ და $m_2l_1=ml_2$. გადამრავლებით: $m^2=m_1m_2$.<br><br>$m=\\sqrt{2{,}5\\cdot0{,}9}=1{,}5$ კგ.<br><br><strong>პასუხი:</strong> ა) $1{,}5\\text{კგ}$",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 11
  {
    question: "რა მუშაობას ასრულებს ველოსიპედისტი ველოსიპედის სიჩქარის $8\\text{მ/წმ}$-დან $12\\text{მ/წმ}$-მდე გაზრდისას? ველოსიპედის და ველოსიპედისტის მასების ჯამია $50\\text{კგ}$, წინააღმდეგობის ძალების მუშაობა უმნიშვნელოა.",
     options: [
      "$1250\\text{ჯ}$",
      "$1600\\text{ჯ}$",
      "$2000\\text{ჯ}$",
      "$2464\\text{ჯ}$",
      "$4000\\text{ჯ}$"
    ],
    correct: 2,
    solution: "$A=\\frac{m(v_2^2-v_1^2)}{2}=\\frac{50(144-64)}{2}=2000$ ჯ.<br><br><strong>პასუხი:</strong> გ) $2000\\text{ჯ}$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 12
  {
    question: "გასაჭრელი ქაღალდის მაკრატელის ბრუნვის ღერძთან მიახლოებით:",
    options: [
      "გაჭრა გაადვილება",
      "გაჭრა გაძნელდება",
      "არაფერი არ შეიცვლება",
      "ზოგჯერ გაადვილდება, ზოგჯერ გაძნელდება",
      "გაჭრა შეუძლებელი გახდება"
    ],
    correct: 0,
    solution: "ქაღალდის წინააღმდეგობის ძალის მხარი მცირდება, ხელის ძალის მხარი კი იგივე რჩება — საჭიროა ნაკლები ძალა.<br><br><strong>პასუხი:</strong> ა) გაჭრა გაადვილება",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // Question 13
  {
    question: "თუ ჰაერის წინაღობას გავითვალისწინებთ, მაშინ ჰაერში $v_{0}$ სიჩქარით შვეულად ასროლილი სხეული ასროლის წერტილში ბრუნდება მოდულით:",
      options: [
      "იგივე სიჩქარით",
      "მეტი სიჩქარით",
      "ნაკლები სიჩქარით",
      "ზოგჯერ მეტი სიჩქარით, ზოგჯერ ისეთივეთი",
      "ზოგჯერ მეტი, ზოგჯერ ნაკლები სიჩქარით"
    ],
   correct: 2,
    solution: "წინააღმდეგობის ძალა მოძრაობის მთელ გზაზე მუშაობას ასრულებს და მექანიკურ ენერგიას ამცირებს — სიჩქარე ნაკლები იქნება.<br><br><strong>პასუხი:</strong> გ) ნაკლები სიჩქარით",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // Question 14
  {
    question: "ზამბარაზე $3\\text{კგ}$ მასის სხეულის დაკიდების შემდეგ ზამბარა $4\\text{სმ}$-ით დაგრძელდა. განსაზღვრეთ: <br><br> ა) ზამბარის დაგრძელებისას სიმძიმის ძალის მიერ შესრულებული მუშაობა <br><br> ბ) ზამბარის დაგრძელებისას დრეკადობის ძალის მიერ შესრულებული მუშაობა <br><br> გ) დაგრძელებული ზამბარის პოტენციური ენერგია <br><br> დ) სისტემის სხეული-ზამბარა სრული მექანიური ენერგიის ცვლილება",
    options: [],
    correct: null,
    solution: "$k=\\frac{mg}{x}=\\frac{30}{0{,}04}=750$ ნ/მ.<br><br>ა) $A_{სიმ}=mgx=30\\cdot0{,}04=1{,}2$ ჯ.<br><br>ბ) $A_{დრ}=-\\frac{kx^2}{2}=-\\frac{750\\cdot0{,}0016}{2}=-0{,}6$ ჯ.<br><br>გ) $E_p=\\frac{kx^2}{2}=0{,}6$ ჯ.<br><br>დ) სიმძიმის პოტენციური ენერგია $1{,}2$ ჯ-ით შემცირდა, დრეკადობისა — $0{,}6$ ჯ-ით გაიზარდა: $\\Delta E=-0{,}6$ ჯ (ეს ენერგია ხელმა „წაიღო“, რომელიც სხეულს ნელა უშვებდა).<br><br><strong>პასუხი:</strong> ა) $1{,}2$ ჯ; ბ) $-0{,}6$ ჯ; გ) $0{,}6$ ჯ; დ) $-0{,}6$ ჯ.",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","work","kinetic-potential"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 15
  {
    question: "ტბის ფსკერზე $4\\text{მ}$ სიღრმეზე მდებარე $0{,}1\\text{მ}^3$ მოცულობისა და $2{,}3\\text{გ/სმ}^3$ სიმკვრივის ქვა ზედაპირზე ამოვიღეთ. განსაზღვრეთ: <br><br> ა) სისტემის წყალი-ქვა პოტენციური ენერგიის ცვლილება <br><br> ბ) ქვის აწევისას ჩვენს მიერ შესრულებული მუშაობა <br><br> გ) ქვის აწევისას ამომგდები ძალის მიერ შესრულებული მუშაობა <br><br> დ) ქვის აწევისას სიმძიმის ძალის მიერ შესრულებული მუშაობა",
    options: [],
    correct: null,
    solution: "$m=\\rho V=2300\\cdot0{,}1=230$ კგ; $F_A=\\rho_წgV=1000$ ნ.<br><br>ა) ქვა $4$ მ-ით აიწია ($+mgh=9200$ ჯ), მის ადგილს კი იგივე მოცულობის წყალი $4$ მ-ით ჩაეშვა ($-\\rho_წVgh=-4000$ ჯ): $\\Delta E_p=5200$ ჯ.<br><br>ბ) ნელი აწევისას: $A=(mg-F_A)h=(2300-1000)\\cdot4=5200$ ჯ.<br><br>გ) $A_A=F_Ah=1000\\cdot4=4000$ ჯ.<br><br>დ) $A_{სიმ}=-mgh=-9200$ ჯ.<br><br><strong>პასუხი:</strong> ა) $5200$ ჯ-ით გაიზარდა; ბ) $5200$ ჯ; გ) $4000$ ჯ; დ) $-9200$ ჯ.",
    tags: [],
    area: "mechanics",
    topics: ["hydrostatics","work","kinetic-potential"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // Question 16
  {image: "physics-quizzes/class-8/images/image-15.webp",
    question: "უმასო ბერკეტი გაწონასწორებულია ტოლი სიმკვრივის და $m_{1}$ და $m_{2}$ მასების $m_{1} < m_{2}$ ორი სხეულით (სხეულების სიმკვრივე წყლის სიმკვრივეს აღემატება). განსაზღვრეთ: <br><br> ა) ერთნაირი ამომგდები ძალა იმოქმედებს თუ არა სხეულებზე მათი წყლით დაფარვისას? ახსენით, რატომ? <br><br> ბ) დაირღვევა თუ არა ბერკეტის წონასწორობა სხეულების წყლით დაფარვისას? პასუხი დაასაბუთეთ.",
    options: [],
    correct: null,
    solution: "ა) არა. სიმკვრივე ერთნაირია, ამიტომ $V=\\frac m\\rho$ — მეტი მასის სხეულს მეტი მოცულობა აქვს და მასზე მეტი ამომგდები ძალა მოქმედებს.<br><br>ბ) არა. თითოეულზე ამომგდები ძალა $F_A=\\rho_წgV=\\frac{\\rho_წ}{\\rho}mg$ — წონის ერთი და იგივე ნაწილია. ორივე ძალა ერთნაირად, $\\left(1-\\frac{\\rho_წ}{\\rho}\\right)$-ჯერ მცირდება, ამიტომ ძალის მომენტების ტოლობა შენარჩუნდება.<br><br><strong>პასუხი:</strong> ა) არა — მეტ სხეულს მეტი მოცულობა აქვს; ბ) არ დაირღვევა — ორივე წონა ერთნაირი წილით მცირდება.",
    tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual","diagram"],
    method: [],
    tagsReviewed: false
  }

];