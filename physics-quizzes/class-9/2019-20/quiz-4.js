const quizData = [
  //1
  {
    question: "როდესაც $\\vec v_1$ მდინარის დინების სიჩქარეა, ხოლო $\\vec v_2$ — ნავის სიჩქარე წყლის მიმართ, მაშინ $A$ წერტილიდან გამოსულმა ნავმა (სურ. $1$) მდინარე უმცირეს დროში რომ გადალახოს, საჭიროა კურსი აიღოს:",
    image: "physics-quizzes/class-9/images/2019-20-q4-1.webp",
    options: ["$D$ წერტილისკენ", "$B$ წერტილისკენ", "$C$ წერტილისკენ", "ან $B$, ან $C$ წერტილისკენ", "ნებისმიერი მიმართულებით"],
    correct: 1,
    solution: "გადაკვეთის დრო დამოკიდებულია მხოლოდ ნაპირის მართობულ სიჩქარეზე: $t=\\frac{d}{v_{2\\perp}}$. დინება ამ მდგენელს არ ცვლის.<br><br>დრო უმცირესია, როცა ნავის სიჩქარე წყლის მიმართ მთლიანად ნაპირის მართობულია — კურსი $B$-სკენ (დინება ნავს $C$-სკენ წაიღებს).<br><br><strong>პასუხი:</strong> ბ) $B$ წერტილისკენ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "თანაბრად მოძრავ მატარებელში $A$ წერტილიდან შვეულად ასროლილი ბურთი (სურ. $2$):",
    image: "physics-quizzes/class-9/images/2019-20-q4-2.webp",
    options: ["დაეცემა $A$ წერტილში", "დაეცემა $B$ წერტილისკენ", "დაეცემა $C$ წერტილისკენ", "რომელ მხარეს დაეცემა, ცალსახა პასუხის გაცემა შეუძლებელია", "დაეცემა ან $B$, ან $C$ წერტილისკენ"],
    correct: 0,
    solution: "თანაბრად მოძრავი მატარებელი ინერციული ათვლის სისტემაა: მასში ბურთი ისე მოძრაობს, როგორც უძრავ ოთახში — ბრუნდება $A$ წერტილში.<br><br><strong>პასუხი:</strong> ა) დაეცემა $A$ წერტილში",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","newton-1"],
    grade: 9,
    difficulty: 1,
    type: ["diagram"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //3
  {
    question: "სხეულის სიჩქარის მოდულის დროზე დამოკიდებულების გრაფიკის (სურ. $3$) მეშვეობით შეიძლება ვთქვათ, რომ სხეულის საშუალო სიჩქარეა:",
    image: "physics-quizzes/class-9/images/2019-20-q4-3.webp",
    options: ["$0$", "$3$ მ/წმ", "$\\approx 4{,}3$ მ/წმ", "$6$ მ/წმ", "$\\approx 5$ მ/წმ"],
    correct: 2,
    solution: "გავლილი მანძილი — გრაფიკის ქვეშ ფართობი: $\\frac{3\\cdot6}2+3\\cdot6+\\frac{1\\cdot6}2=9+18+3=30$ მ.<br><br>$v_{საშ}=\\frac{30}{7}\\approx4{,}3$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $\\approx 4{,}3$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  //4
  {
    question: "ნივთიერი წერტილის კოორდინატის დროზე დამოკიდებულება განისაზღვრება ფორმულით $x=4-3t+t^2$ (SI სისტემაში). ამ ნივთიერი წერტილის სიჩქარის $v_x$ გეგმილი $x$ ღერძზე:",
    options: ["მუდმივია და $-3$ მ/წმ-ია", "იცვლება კანონით $v_x=-3t$", "იცვლება კანონით $v_x=-3t+t^2$", "$v_x=4-3t$", "იცვლება კანონით $v_x=-3+2t$"],
    correct: 4,
    solution: "$x=x_0+v_{0x}t+\\frac{a_xt^2}2$-თან შედარებით: $v_{0x}=-3$ მ/წმ, $a_x=2$ მ/წმ$^2$.<br><br>$v_x=v_{0x}+a_xt=-3+2t$.<br><br><strong>პასუხი:</strong> ე) იცვლება კანონით $v_x=-3+2t$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "თუ თანაბარაჩქარებულად დაძრული სხეულის სიჩქარე მეათე წამის ბოლოს $20$ მ/წმ-ია, მაშინ მეოთხე წამის ბოლოს მისი სიჩქარე იყო:",
    options: ["$2$ მ/წმ", "$4$ მ/წმ", "$6$ მ/წმ", "$8$ მ/წმ", "$5$ მ/წმ"],
    correct: 3,
    solution: "უსაწყისო სიჩქარით $v=at$ ⇒ $a=\\frac{20}{10}=2$ მ/წმ$^2$.<br><br>$v_4=2\\cdot4=8$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $8$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //6
  {
    question: "თანაბრად მბრუნავი ბორბლის ბრუნვის პერიოდის $3$-ჯერ გადიდებით ბორბლის თითოეული წერტილის ცენტრისკენული აჩქარება:",
    options: ["$3$-ჯერ იზრდება", "$3$-ჯერ მცირდება", "$9$-ჯერ მცირდება", "არ იცვლება", "$9$-ჯერ იზრდება"],
    correct: 2,
    solution: "$a=\\frac{4\\pi^2R}{T^2}\\sim\\frac1{T^2}$ ⇒ პერიოდი $3$-ჯერ იზრდება, აჩქარება $9$-ჯერ მცირდება.<br><br><strong>პასუხი:</strong> გ) $9$-ჯერ მცირდება",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //7
  {
    question: "თუ $h$ სიმაღლიდან შვეულად ზევით ასროლილმა სხეულმა გაიარა $3h$ მანძილი და დედამიწაზე დაეცა, მაშინ მისი საწყისი სიჩქარის მოდულია (ჰაერის წინააღმდეგობა უგულებელყავით):",
    options: ["$4\\sqrt{gh}$", "$2\\sqrt{gh}$", "$2\\sqrt{2gh}$", "$\\sqrt{2gh}$", "$8\\sqrt{gh}$"],
    correct: 3,
    solution: "სხეული $x$-ით ავიდა და $x+h$-ით ჩამოვიდა: $2x+h=3h$ ⇒ $x=h$.<br><br>$v_0^2=2gx$ ⇒ $v_0=\\sqrt{2gh}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{2gh}$",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "როდესაც ონკანიდან წვეთავს, მაშინ წვეთების დაცემამდე მეორე წვეთი პირველი წვეთის მიმართ მოძრაობს (ჰაერის წინააღმდეგობა უგულებელყავით):",
    options: ["თანაბრად ქვევით", "თანაბრად ზევით", "თანაბარაჩქარებულად ქვევით", "თანაბარაჩქარებულად ზევით", "არ მოძრაობს, უძრავია"],
    correct: 1,
    solution: "ორივე წვეთს ერთნაირი აჩქარება $g$ აქვს, ამიტომ ერთმანეთის მიმართ ისინი თანაბრად მოძრაობენ.<br><br>პირველი წვეთი ადრე მოწყდა და სულ უფრო სწრაფად ეშვება: $v_1-v_2=g\\Delta t=\\text{const}$ — მეორე პირველის მიმართ თანაბრად ზევით მოძრაობს.<br><br><strong>პასუხი:</strong> ბ) თანაბრად ზევით",
    tags: [],
    area: "mechanics",
    topics: ["free-fall","relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //9
  {
    question: "თუ შვეულად ზევით ასროლილი სხეული ასროლის წერტილში $4$ წმ-ში დაბრუნდა, მაშინ უდიდესი სიმაღლე, რომელსაც მან მიაღწია, არის (ჰაერის წინააღმდეგობა უგულებელყავით):",
    options: ["$\\approx 9$ მ", "$\\approx 11$ მ", "$\\approx 13{,}3$ მ", "$20$ მ", "$15$ მ"],
    correct: 3,
    solution: "ასვლის დრო $2$ წმ ⇒ $h=\\frac{gt^2}2=\\frac{10\\cdot4}2=20$ მ.<br><br><strong>პასუხი:</strong> დ) $20$ მ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "თუ უმნიშვნელო ხახუნისას დახრილ სიბრტყეზე უძრაობის მდგომარეობიდან დაცურებულმა სხეულმა $1$ წმ-ში $3$ მ გაიარა, მაშინ დახრის კუთხის სინუსია:",
    options: ["$0{,}3$", "$0{,}4$", "$0{,}5$", "$0{,}6$", "$0{,}7$"],
    correct: 3,
    solution: "$s=\\frac{at^2}2$ ⇒ $a=6$ მ/წმ$^2$; $a=g\\sin\\alpha$ ⇒ $\\sin\\alpha=0{,}6$.<br><br><strong>პასუხი:</strong> დ) $0{,}6$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //11
  {
    question: "მე-$4$ სურათზე გამოსახულ ერთნაირ ძელაკებს ჰორიზონტალურ ზედაპირზე თანაბრად ამოძრავებენ. როდესაც თითოეულ ძელაკზე მოქმედი ხახუნის ძალა $0{,}4$ ნ-ია, მაშინ პირველი და მეორე ძელაკების შემაერთებელი ძაფის დაჭიმულობის ძალის მოდული:",
    image: "physics-quizzes/class-9/images/2019-20-q4-4.webp",
    options: ["ნულია", "$0{,}4$ ნ-ია", "$0{,}8$ ნ-ია", "შეუძლებელია განვსაზღვროთ, რადგან ძელაკის მასა ცნობილი არ არის", "$1{,}2$ ნ-ია"],
    correct: 2,
    solution: "თანაბარი მოძრაობისას ყოველ ძელაკზე ძალების ჯამი ნულია.<br><br>$1$-ლი და $2$-ე ძელაკების შემაერთებელი ძაფი მიათრევს $2$-ე და $3$-ე ძელაკებს: $T=2\\cdot0{,}4=0{,}8$ ნ.<br><br><strong>პასუხი:</strong> გ) $0{,}8$ ნ-ია",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","friction"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //12
  {
    question: "როდესაც $20$ მ სიმრუდის რადიუსის მოსახვევში მოდულით მუდმივი $10$ მ/წმ სიჩქარით უხვევს $1$ ტ მასის ავტომობილი, მაშინ მასზე მოქმედი ძალების ტოლქმედი:",
    options: ["$5\\cdot10^3$ ნ-ია და მიმართულია ცენტრიდან", "$5\\cdot10^3$ ნ-ია და მიმართულია ცენტრისკენ", "$5\\cdot10^2$ ნ-ია და მიმართულია ცენტრისკენ", "ნულის ტოლია", "$5\\cdot10^3$ ნ-ია და მიმართულია ტრაექტორიის მხების გასწვრივ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $R=20$ მ, $v=10$ მ/წმ, $m=1$ ტ $=1000$ კგ<br><strong>საძიებელია:</strong> $F$<br><br>$F=\\frac{mv^2}R=\\frac{1000\\cdot100}{20}=5\\cdot10^3$ ნ, ცენტრისკენ მიმართული.<br><br><strong>პასუხი:</strong> ბ) $5\\cdot10^3$ ნ-ია და მიმართულია ცენტრისკენ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //13
  {
    question: "როდესაც ბერკეტზე გაწონასწორებულია ერთი და იმავე მოცულობის, მაგრამ განსხვავებული სიმკვრივის ორი სხეული, მაშინ სხეულების წყლით დაფარვისას ბერკეტის წონასწორობა:",
    options: ["დაირღვევა, მეტი სიმკვრივის სხეული ზევით აიწევს", "დაირღვევა, მეტი სიმკვრივის სხეული ქვევით დაიწევს", "არ დაირღვევა", "დაირღვევა, მეტი სიმკვრივის სხეული ზოგჯერ ზევით აიწევს, ზოგჯერ ქვევით დაიწევს", "დაირღვევა თუ არა, ვერ განვსაზღვრავთ"],
    correct: 1,
    solution: "მოცულობები ტოლია ⇒ ორივეზე ერთნაირი ამომგდები ძალა $F_A$ მოქმედებს.<br><br>მეტი სიმკვრივის (მძიმე) სხეული მოკლე მხარზე ჰკიდია, მსუბუქი — გრძელზე: $F_Al_{მოკლ}<F_Al_{გრძ}$.<br><br>მსუბუქი სხეულის მხარე უფრო მეტ მომენტს კარგავს ⇒ მეტი სიმკვრივის სხეული ქვევით დაიწევს.<br><br><strong>პასუხი:</strong> ბ) დაირღვევა, მეტი სიმკვრივის სხეული ქვევით დაიწევს",
    tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  //14
  {
    question: "თუ მანძილი საგანსა და ეკრანს შორის არის $L$, მაშინ იმ ლინზის ფოკუსური მანძილი, რომელიც ეკრანზე საგნის $3$-ჯერ გადიდებულ გამოსახულებას მოგვცემს, არის:",
    options: ["$\\dfrac{3L}{16}$", "$\\dfrac{3L}{8}$", "$\\dfrac{L}{4}$", "$\\dfrac{3L}{4}$", "$\\dfrac{9L}{16}$"],
    correct: 0,
    solution: "$\\Gamma=\\frac fd=3$, $d+f=L$ ⇒ $d=\\frac L4$, $f=\\frac{3L}4$.<br><br>$F=\\frac{df}{d+f}=\\frac{\\frac L4\\cdot\\frac{3L}4}{L}=\\frac{3L}{16}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{3L}{16}$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //15
  {
    question: "თუ წყლის გარდატეხის მაჩვენებელია $n$, მაშინ $h$ სიღრმის წყალსაცავი შვეულად ქვევით ყურებისას გვეჩვენება:",
    options: ["$h$ სიღრმის", "$hn$ სიღრმის", "$\\dfrac{h}{n}$ სიღრმის", "ზოგჯერ $h$ სიღრმის, ზოგჯერ $hn$ სიღრმის", "ზოგჯერ $h$ სიღრმის, ზოგჯერ $\\dfrac{h}{n}$ სიღრმის"],
    correct: 2,
    solution: "თითქმის ვერტიკალური სხივებისთვის $\\sin\\alpha\\approx\\mathrm{tg}\\,\\alpha$: ფსკერის წერტილიდან გამოსული სხივის გარდატეხის წესიდან $h\\,\\mathrm{tg}\\,\\beta=h'\\,\\mathrm{tg}\\,\\alpha$, $\\frac{\\sin\\alpha}{\\sin\\beta}=n$ ⇒ $h'=\\frac hn$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{h}{n}$ სიღრმის",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //16
  {
    question: "საგანი გავაჩერეთ, ხოლო ბრტყელი სარკე საგნისკენ ავამოძრავეთ $V$ სიჩქარით. რა სიჩქარით და საითკენ ამოძრავდა გამოსახულება?",
    options: ["$V$ სიჩქარით იმავე მიმართულებით", "$2V$ სიჩქარით იმავე მიმართულებით", "$V$ სიჩქარით საწინააღმდეგო მიმართულებით", "$2V$ სიჩქარით საწინააღმდეგო მიმართულებით", "$V/2$ სიჩქარით საწინააღმდეგო მიმართულებით"],
    correct: 1,
    solution: "საგნიდან სარკემდე მანძილი $d$ მცირდება $V$ სიჩქარით; გამოსახულება საგნიდან $2d$-ზეა ⇒ ეს მანძილი $2V$ სიჩქარით მცირდება.<br><br>საგანი უძრავია, ამიტომ გამოსახულება $2V$ სიჩქარით მოძრაობს — იმავე მიმართულებით, რომლითაც სარკე.<br><br><strong>პასუხი:</strong> ბ) $2V$ სიჩქარით იმავე მიმართულებით",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //17
  {
    question: "ჰორიზონტისადმი $60^\\circ$-იანი კუთხით $10$ მ/წმ სიჩქარით გასროლილი $1$ კგ მასის სხეულის კინეტიკური ენერგია ტრაექტორიის ზედა წერტილში არის:",
    options: ["$0{,}13$ ჯ", "$0{,}5$ ჯ", "$\\approx 3{,}13$ ჯ", "$12{,}5$ ჯ", "$50$ ჯ"],
    correct: 3,
    solution: "ზედა წერტილში რჩება მხოლოდ ჰორიზონტალური სიჩქარე: $v=10\\cos60^\\circ=5$ მ/წმ.<br><br>$E_k=\\frac{1\\cdot25}2=12{,}5$ ჯ.<br><br><strong>პასუხი:</strong> დ) $12{,}5$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch","kinetic-potential"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //18
  {
    question: "$60\\%$ მქ კოეფიციენტის $1{,}5$ კვტ სიმძლავრის ამწეს $5$ მმ/წმ სიჩქარით ააქვს ტვირთი, რომლის მასაა:",
    options: ["$7{,}5\\cdot10^3$ კგ", "$1{,}5\\cdot10^4$ კგ", "$1{,}8\\cdot10^4$ კგ", "$3\\cdot10^4$ კგ", "$0{,}9\\cdot10^4$ კგ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\eta=60\\%$, $P=1{,}5$ კვტ, $v=5$ მმ/წმ $=0{,}005$ მ/წმ<br><strong>საძიებელია:</strong> $m$<br><br>სასარგებლო სიმძლავრე: $\\eta P=0{,}6\\cdot1500=900$ ვტ $=mgv$.<br><br>$m=\\frac{900}{10\\cdot0{,}005}=1{,}8\\cdot10^4$ კგ.<br><br><strong>პასუხი:</strong> გ) $1{,}8\\cdot10^4$ კგ",
    tags: [],
    area: "mechanics",
    topics: ["power","machine-efficiency"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "ჰორიზონტისადმი $60^\\circ$-იანი კუთხით $10$ მ/წმ სიჩქარით გასროლილი $1$ კგ მასის სხეულის იმპულსი ტრაექტორიის ზედა წერტილში არის:",
    options: ["$0{,}5$ კგ·მ/წმ", "$1$ კგ·მ/წმ", "$2{,}5$ კგ·მ/წმ", "$5$ კგ·მ/წმ", "$10$ კგ·მ/წმ"],
    correct: 3,
    solution: "ზედა წერტილში $v=10\\cos60^\\circ=5$ მ/წმ ⇒ $p=mv=5$ კგ$\\cdot$მ/წმ.<br><br><strong>პასუხი:</strong> დ) $5$ კგ·მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch","momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //20
  {
    question: "$4$ მ სიგრძის საქანელას თოკებს $50$ კგ მასის ყმაწვილი ქვედა წერტილის $6$ მ/წმ სიჩქარით გავლისას ჯამში ჭიმავს ძალით, რომლის მოდულია:",
    options: ["$95$ ნ", "$450$ ნ", "$950$ ნ", "$12000$ ნ", "$500$ ნ"],
    correct: 2,
    solution: "ქვედა წერტილში $T-mg=\\frac{mv^2}l$ ⇒ $T=50\\left(10+\\frac{36}4\\right)=950$ ნ.<br><br><strong>პასუხი:</strong> გ) $950$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //21
  {
    question: "$2R$ რადიუსიან ორბიტაზე მოძრავი დედამიწის ხელოვნური თანამგზავრის ბრუნვის პერიოდი $R$ რადიუსიან ორბიტაზე მოძრავის პერიოდზე მეტია:",
    options: ["$\\sqrt{2}$-ჯერ", "$4$-ჯერ", "$2$-ჯერ", "$2\\sqrt{2}$-ჯერ", "$8$-ჯერ"],
    correct: 3,
    solution: "კეპლერის მესამე კანონით $T^2\\sim r^3$ ⇒ $\\frac{T_2}{T_1}=\\left(\\frac{2R}{R}\\right)^{3/2}=2\\sqrt2$.<br><br><strong>პასუხი:</strong> დ) $2\\sqrt{2}$-ჯერ",
    tags: [],
    area: "mechanics",
    topics: ["satellites","kepler"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //22
  {
    question: "$16$ ჯ კინეტიკური ენერგიისა და $8$ კგ·მ/წმ იმპულსის სხეულის მასაა:",
    options: ["$1$ კგ", "$2$ კგ", "$0{,}4$ კგ", "$0{,}2$ კგ", "$20$ კგ"],
    correct: 1,
    solution: "$E=\\frac{p^2}{2m}$ ⇒ $m=\\frac{p^2}{2E}=\\frac{64}{32}=2$ კგ.<br><br><strong>პასუხი:</strong> ბ) $2$ კგ",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //23
  {
    question: "$h$ სიმაღლიდან თავისუფლად ვარდნილი $m$ მასის სხეულის კინეტიკური ენერგია $0{,}2h$ სიმაღლეზე არის:",
    options: ["$0{,}4mgh$", "$0{,}5mgh$", "$0{,}6mgh$", "$0{,}7mgh$", "$0{,}8mgh$"],
    correct: 4,
    solution: "სხეული $h-0{,}2h=0{,}8h$-ით დაეშვა ⇒ $E_k=mg\\cdot0{,}8h=0{,}8mgh$.<br><br><strong>პასუხი:</strong> ე) $0{,}8mgh$",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //24
  {
    question: "საწყის მომენტში სამი ხოჭო იმყოფება $a$ გვერდიანი ტოლგვერდა სამკუთხედის სხვადასხვა წვეროში. ამის შემდეგ ისინი მუდმივად $v$ სიჩქარით მიცოცავენ: პირველი მეორისკენ, მეორე მესამისკენ და მესამე პირველისკენ. რა დროის შემდეგ მიცოცდებიან ხოჭოები ერთმანეთთან? ხოჭოების ზომები ბევრად ნაკლებია $a$ მანძილთან შედარებით.",
    options: ["$\\dfrac{a}{6v}$", "$\\dfrac{a}{3v}$", "$\\dfrac{2a}{3v}$", "$\\dfrac{a}{v}$", "$\\dfrac{2a}{v}$"],
    correct: 2,
    solution: "სიმეტრიის გამო ხოჭოები ყოველთვის ტოლგვერდა სამკუთხედის წვეროებში რჩება.<br><br>პირველი მეორისკენ $v$ სიჩქარით მიდის, მეორის სიჩქარის გეგმილი მათ შემაერთებელ წრფეზე პირველისკენ $v\\cos60^\\circ=\\frac v2$-ია.<br><br>დაახლოების სიჩქარე $v+\\frac v2=\\frac{3v}2$ ⇒ $t=\\frac{a}{3v/2}=\\frac{2a}{3v}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{2a}{3v}$",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //25
  {
    question: "მქისე ჰორიზონტალურ ზედაპირზე მოთავსებულ ერთგვაროვან თხელკედლიან ღრუ ცილინდრს მიანიჭეს ღერძის მართობული და ჰორიზონტალურად მიმართული $v$ სიჩქარე ისე, რომ ბრუნვის საწყისი კუთხური სიჩქარე ნულის ტოლია (სურ. $5$). განსაზღვრეთ ცილინდრის მასათა ცენტრის სიჩქარე ზედაპირზე სრიალის შეწყვეტის მომენტში.",
    image: "physics-quizzes/class-9/images/2019-20-q4-5.webp",
    options: ["$\\dfrac{v}{4}$", "$\\dfrac{v}{2}$", "$\\dfrac{2v}{3}$", "$\\dfrac{v}{3}$", "$\\dfrac{3v}{4}$"],
    correct: 1,
    solution: "ხახუნის ძალა $F=\\mu mg$ ცენტრს ანელებს: $v_c=v-\\mu gt$; ღრუ ცილინდრს ($I=mR^2$) კი ატრიალებს: $\\omega R=\\mu gt$.<br><br>სრიალი წყდება, როცა $v_c=\\omega R$ ⇒ $\\mu gt=\\frac v2$ ⇒ $v_c=\\frac v2$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{v}{2}$",
    tags: [],
    area: "mechanics",
    topics: ["rotation-dynamics","moment-of-inertia","friction"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  }
];
