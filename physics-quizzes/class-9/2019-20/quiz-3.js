const quizData = [
  // 1
  {
    question: "თუ უმნიშვნელო ხახუნისას დახრილ სიბრტყეზე უძრაობის მდგომარეობიდან დაცურებულმა სხეულმა $1$ წმ-ში $2{,}5$ მ გაიარა, მაშინ დახრის კუთხის სინუსია:",
    options: ["$0{,}1$", "$0{,}2$", "$0{,}3$", "$0{,}4$", "$0{,}5$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $v_0=0$, $t=1$ წმ, $s=2{,}5$ მ<br><strong>საძიებელია:</strong> $\\sin\\alpha$<br><br>$s=\\frac{at^2}2$ ⇒ $a=5$ მ/წმ$^2$.<br><br>გლუვ სიბრტყეზე $a=g\\sin\\alpha$ ⇒ $\\sin\\alpha=0{,}5$.<br><br><strong>პასუხი:</strong> ე) $0{,}5$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "თუ უმნიშვნელო ხახუნისას დახრილი სიბრტყის პარალელურად მიმართული ძალით $200$ კგ მასის სხეული თანაბრად აიტანეს $2$ მ სიმაღლეზე, მაშინ სიმძიმის ძალის:",
    options: ["მუშაობაა $4$ კჯ", "მუშაობაა $-4$ კჯ", "მუშაობაა $2$ კჯ", "მუშაობაა $-2$ კჯ", "მუშაობას ვერ განვსაზღვრავთ, რადგან არ ვიცით დახრილი სიბრტყის სიგრძე"],
    correct: 1,
    solution: "სიმძიმის ძალის მუშაობა მხოლოდ სიმაღლის ცვლილებაზეა დამოკიდებული: $A=-mgh=-200\\cdot10\\cdot2=-4000$ ჯ $=-4$ კჯ.<br><br><strong>პასუხი:</strong> ბ) მუშაობაა $-4$ კჯ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "როდესაც მაგიდაზე მოთავსებული თითოეული $0{,}3$ კგ მასის ძელაკი მოძრაობს $2{,}5$ მ/წმ$^2$ აჩქარებით და ხახუნი უმნიშვნელოა (სურ. 1), მაშინ პირველ ძელაკზე მოქმედი მარცხენა ძაფის დაჭიმულობის ძალის მოდულია:",
    image: "physics-quizzes/class-9/images/2019-20-q3-1.webp",
    options: ["$0{,}3$ ნ", "$0{,}75$ ნ", "$1{,}5$ ნ", "$2{,}25$ ნ", "$3$ ნ"],
    correct: 2,
    solution: "მარცხენა ძაფი პირველ ძელაკს $2$-ე და $3$-ე ძელაკებთან აკავშირებს და მხოლოდ მათ აჩქარებს.<br><br>$T=2ma=2\\cdot0{,}3\\cdot2{,}5=1{,}5$ ნ.<br><br><strong>პასუხი:</strong> გ) $1{,}5$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "როდესაც ზამბარაზე დამაგრებული $100$ გ და $200$ გ მასის ბურთულები (სურ. 2) ერთმანეთს დააშორეს და ხელი გაუშვეს, მაშინ ხელის გაშვებიდან $t$ დროის გასვლის მომენტში ერთნაირია:",
    image: "physics-quizzes/class-9/images/2019-20-q3-2.webp",
    options: ["ბურთულების აჩქარებების მოდულები", "ბურთულების სიჩქარეების მოდულები", "ბურთულებზე მოქმედი დრეკადობის ძალების მოდულები", "ბურთულების მიერ გავლილი მანძილები", "ბურთულების აჩქარებების გეგმილები"],
    correct: 2,
    solution: "მსუბუქი ზამბარა ორივე ბურთულას ტოლი ძალით ექაჩება (ნიუტონის მესამე კანონი). მასები განსხვავდება, ამიტომ აჩქარებები, სიჩქარეები და მანძილები განსხვავებულია.<br><br><strong>პასუხი:</strong> გ) ბურთულებზე მოქმედი დრეკადობის ძალების მოდულები",
    tags: [],
    area: "mechanics",
    topics: ["newton-3","elastic-force"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "როდესაც $900$ კგ მასის ავტომობილი უხვევს ჰორიზონტალური გზატკეცილის $500$ მ რადიუსის წრეწირის რკალზე მოდულით $20$ მ/წმ სიჩქარით, მაშინ მას ცენტრისკენულ აჩქარებას ანიჭებს:",
    options: ["$9$ კნ სიმძიმის ძალა", "$9$ კნ საყრდენის რეაქციის ძალა", "$720$ ნ უძრაობის ხახუნის ძალა", "სიმძიმისა და რეაქციის ძალების ტოლქმედი", "სრიალის ხახუნის ძალა"],
    correct: 2,
    solution: "ჰორიზონტალურ გზაზე ცენტრისკენულ აჩქარებას უძრაობის ხახუნის ძალა ანიჭებს (საბურავი გზაზე არ სრიალებს).<br><br>$F=\\frac{mv^2}R=\\frac{900\\cdot400}{500}=720$ ნ.<br><br><strong>პასუხი:</strong> გ) $720$ ნ უძრაობის ხახუნის ძალა",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","friction"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "მაქსიმალური სიჩქარე, რომლითაც შეუძლია იმოძრაოს მოტოციკლმა ჰორიზონტალური ზედაპირის $100$ მ რადიუსის წრეწირზე, რომელთანაც ხახუნის კოეფიციენტი $0{,}4$-ია, არის:",
    options: ["$10$ მ/წმ", "$20$ მ/წმ", "$30$ მ/წმ", "$40$ მ/წმ", "$50$ მ/წმ"],
    correct: 1,
    solution: "$\\frac{mv^2}R\\le\\mu mg$ ⇒ $v_{max}=\\sqrt{\\mu gR}=\\sqrt{0{,}4\\cdot10\\cdot100}=20$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $20$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","friction"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "მოძებნეთ მართებული მტკიცება:",
    options: ["უძრავი ჭოჭონაქით ვიგებთ მანძილს", "უძრავი ჭოჭონაქით ვიგებთ ძალასა და მანძილს", "უძრავი ჭოჭონაქით ძალას $2$-ჯერ ვიგებთ", "უძრავი ჭოჭონაქით ვცვლით ძალის მიმართულებას", "უძრავი ჭოჭონაქით ვიგებთ მუშაობას"],
    correct: 3,
    solution: "უძრავი ჭოჭონაქი არც ძალაში იძლევა მოგებას, არც მანძილში — ის მხოლოდ ძალის მიმართულებას ცვლის.<br><br><strong>პასუხი:</strong> დ) უძრავი ჭოჭონაქით ვცვლით ძალის მიმართულებას",
    tags: [],
    area: "mechanics",
    topics: ["pulley"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "როდესაც ერთგვაროვანი ბერკეტი გაწონასწორებულია მისივე ნივთიერების განსხვავებული მოცულობის ორი სხეულით (სურ. 3), მაშინ ბერკეტისა და სხეულების მთლიანად წყლით დაფარვისას ბერკეტის წონასწორობა",
    image: "physics-quizzes/class-9/images/2019-20-q3-3.webp",
    options: ["არ დაირღვევა", "დაირღვევა, $A$ სხეული ქვევით დაიწევს", "დაირღვევა, $A$ სხეული ზევით აიწევს", "დაირღვევა თუ არა, ვერ განვსაზღვრავთ", "დაირღვევა, სხეული ზოგჯერ ზევით აიწევს, ზოგჯერ ქვევით დაიწევს"],
    correct: 0,
    solution: "ბერკეტიც და სხეულებიც ერთი ნივთიერებისაა, ამიტომ წყალში თითოეულის წონა ერთი და იმავე ფარდობით მცირდება: $P'=P\\left(1-\\frac{\\rho_წ}{\\rho}\\right)$.<br><br>ყოველი ძალის მომენტი იმავე რიცხვზე მრავლდება — მომენტების ტოლობა ძალაში რჩება.<br><br><strong>პასუხი:</strong> ა) არ დაირღვევა",
    tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 9
  {
    question: "$4$ მ სიგრძის საქანელას თოკებს $50$ კგ მასის ყმაწვილი უკიდურესი ქვედა წერტილის $6$ მ/წმ სიჩქარით გავლისას ჯამში ჭიმავს ძალით, რომლის მოდულია",
    options: ["$95$ ნ", "$450$ ნ", "$950$ ნ", "$1200$ ნ", "$1900$ ნ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $l=4$ მ, $m=50$ კგ, $v=6$ მ/წმ<br><strong>საძიებელია:</strong> $T$<br><br>ქვედა წერტილში: $T-mg=\\frac{mv^2}l$.<br><br>$T=50\\left(10+\\frac{36}4\\right)=950$ ნ.<br><br><strong>პასუხი:</strong> გ) $950$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "როდესაც ერთი ბოლოთი კედელზე დამაგრებული დინამომეტრის მეორე ბოლოს ეწევიან $70$ ნ ძალით, მაშინ დინამომეტრის ჩვენებაა",
    options: ["$0$ ნ", "$35$ ნ", "$70$ ნ", "$140$ ნ", "$280$ ნ"],
    correct: 2,
    solution: "კედელი დინამომეტრს საპირისპიროდ იმავე $70$ ნ ძალით ექაჩება; დინამომეტრი აჩვენებს ზამბარის დაჭიმულობას — $70$ ნ.<br><br><strong>პასუხი:</strong> გ) $70$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["newton-3","elastic-force"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "ყმაწვილის მასა ციგიანად $40$ კგ-ია. გორაკიდან დაცურებისას მან შეიძინა $6$ მ/წმ სიჩქარე და ჰორიზონტალურ ზედაპირზე $8$ წმ ისრიალა. რისი ტოლია ჰორიზონტალურ გზაზე დამამუხრუჭებელი ძალა?",
    options: ["$0{,}3$ ნ", "$1{,}2$ ნ", "$30$ ნ", "$53{,}3$ ნ", "$15$ ნ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=40$ კგ, $v_0=6$ მ/წმ, $t=8$ წმ<br><strong>საძიებელია:</strong> $F$<br><br>$a=\\frac{v_0}t=\\frac68=0{,}75$ მ/წმ$^2$.<br><br>$F=ma=40\\cdot0{,}75=30$ ნ.<br><br><strong>პასუხი:</strong> გ) $30$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["newton-2","uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "როდესაც წყალში ჩავარდნილი ქვა თანაბრად მოძრაობს ვერტიკალურად ქვევით, მაშინ:",
    options: ["წყლის პოტენციალური ენერგია მცირდება", "წყლის პოტენციალური ენერგია იზრდება", "წყლის კინეტიკური ენერგია მცირდება", "წყლის კინეტიკური ენერგია იზრდება", "წყლის სრული მექანიკური ენერგია არ იცვლება"],
    correct: 1,
    solution: "ქვა ეშვება, მის ადგილს კი ზემოდან იმავე მოცულობის წყალი იკავებს — წყალი საშუალოდ მაღლა ადის და მისი პოტენციური ენერგია იზრდება.<br><br><strong>პასუხი:</strong> ბ) წყლის პოტენციალური ენერგია იზრდება",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","hydrostatics"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "კოსმოსური ხომალდიდან მოცილებისას მისი ერთ-ერთი საფეხური თუ იძენს $\\vec{P}$ იმპულსს, მაშინ ხომალდის მიერ შეძენილი იმპულსია:",
    options: ["$\\vec{P}$", "$-\\vec{P}$", "$2\\vec{P}$", "$-2\\vec{P}$", "$0$"],
    correct: 1,
    solution: "გამოყოფა შიგა ძალებით ხდება: სისტემის იმპულსის ცვლილება ნულია ⇒ ხომალდის იმპულსის ცვლილებაა $-\\vec P$.<br><br><strong>პასუხი:</strong> ბ) $-\\vec{P}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 14
  {
    question: "$2$ კგ მასის ნივთიერი წერტილი სიბრტყეზე მოძრაობს $x = 2t - 3$, $y = 4t + 1$ კანონით (SI სისტემის ერთეულებით). ამ დამოკიდებულებიდან ვადგენთ: ნივთიერი წერტილის კინეტიკური ენერგიაა",
    options: ["$20$ ჯ", "$4$ ჯ", "$16$ ჯ", "$13$ ჯ", "$10$ ჯ"],
    correct: 0,
    solution: "$v_x=2$ მ/წმ, $v_y=4$ მ/წმ ⇒ $v^2=4+16=20$.<br><br>$E_k=\\frac{mv^2}2=\\frac{2\\cdot20}2=20$ ჯ.<br><br><strong>პასუხი:</strong> ა) $20$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","vector-ops"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "როდესაც ერთი და იმავე ძალის მოქმედებით ერთი ზამბარა $2$ სმ-ით დაგრძელდა, ხოლო მეორე $4$ სმ-ით, მაშინ მეორე ზამბარის პოტენციალური ენერგია:",
    options: [
      "პირველის პოტენციალური ენერგიის ტოლია",
      "$4$-ჯერ მეტია პირველი ზამბარის პოტენციალურ ენერგიაზე",
      "$4$-ჯერ ნაკლებია პირველი ზამბარის პოტენციალურ ენერგიაზე",
      "$2$-ჯერ მეტია პირველი ზამბარის პოტენციალურ ენერგიაზე",
      "$2$-ჯერ ნაკლებია პირველი ზამბარის პოტენციალურ ენერგიაზე"
    ],
    correct: 3,
    solution: "ძალა ერთია: $E=\\frac{kx^2}2=\\frac{Fx}2\\sim x$.<br><br>$x_2=2x_1$ ⇒ მეორის ენერგია $2$-ჯერ მეტია.<br><br><strong>პასუხი:</strong> დ) $2$-ჯერ მეტია პირველი ზამბარის პოტენციალურ ენერგიაზე",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 16
  {
    question: "როდესაც $3$ მ/წმ სიჩქარით მოძრავი $2$ კგ მასის ურიკა ეჯახება $4$ კგ მასის უძრავ ურიკას, მაშინ ისინი ერთად აგრძელებენ მოძრაობას:",
    options: ["$3$ მ/წმ სიჩქარით", "$1{,}5$ მ/წმ სიჩქარით", "$1$ მ/წმ სიჩქარით", "$0{,}5$ მ/წმ სიჩქარით", "$2$ მ/წმ სიჩქარით"],
    correct: 2,
    solution: "$m_1v=(m_1+m_2)u$ ⇒ $u=\\frac{2\\cdot3}{6}=1$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $1$ მ/წმ სიჩქარით",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 17
  {
    question: "$2m$ მასის სხეულის პირველი კოსმოსური სიჩქარის მოდული $m$ მასის სხეულის პირველი კოსმოსური სიჩქარის:",
    options: ["მოდულზე ორჯერ მეტია", "მოდულზე ორჯერ ნაკლებია", "მოდულზე ოთხჯერ მეტია", "მოდულზე ოთხჯერ ნაკლებია", "მოდულის ტოლია"],
    correct: 4,
    solution: "$v_I=\\sqrt{\\frac{GM}R}$ — დამოკიდებულია მხოლოდ პლანეტის მასასა და რადიუსზე, თანამგზავრის მასაზე არა.<br><br><strong>პასუხი:</strong> ე) მოდულის ტოლია",
    tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "$R$ რადიუსიან ორბიტაზე მოძრავი დედამიწის ხელოვნური თანამგზავრის სიჩქარის შეფარდება $2R$ რადიუსიან ორბიტაზე მოძრავი თანამგზავრის სიჩქარესთან არის:",
    options: ["$4$", "$2$", "$\\sqrt{2}$", "$\\dfrac{1}{\\sqrt{2}}$", "$\\dfrac{1}{2}$"],
    correct: 2,
    solution: "$v=\\sqrt{\\frac{GM}r}$ ⇒ $\\frac{v_1}{v_2}=\\sqrt{\\frac{2R}R}=\\sqrt2$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{2}$",
    tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 19
  {
    question: "როცა ეკრანსა და სინათლის წყაროს შორის არაგამჭვირვალე სხეულია და მანძილი სხეულსა და ეკრანს შორის იზრდება, მაშინ ნახევარჩრდილის ზომა",
    options: ["იზრდება", "მცირდება", "ჯერ მცირდება, შემდეგ იზრდება", "ჯერ იზრდება, შემდეგ მცირდება", "არ იცვლება"],
    correct: 0,
    solution: "ნახევარჩრდილი შექმნილია წყაროს სხვადასხვა წერტილიდან სხეულის კიდეზე გამავალი სხივებით, რომლებიც სხეულის შემდეგ განშლადია.<br><br>ეკრანის დაშორებით ეს სხივები უფრო მეტად შორდება ერთმანეთს — ნახევარჩრდილი იზრდება.<br><br><strong>პასუხი:</strong> ა) იზრდება",
    tags: [],
    area: "optics",
    topics: ["shadow"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "თუ საგანი ბრტყელ სარკეს უახლოვდება $1$ მ/წმ სიჩქარით, მაშინ გამოსახულება საგანს უახლოვდება",
    options: ["$0{,}5$ მ/წმ სიჩქარით", "$1$ მ/წმ სიჩქარით", "$1{,}5$ მ/წმ სიჩქარით", "$2$ მ/წმ სიჩქარით", "$2{,}5$ მ/წმ სიჩქარით"],
    correct: 3,
    solution: "გამოსახულება სარკის მიმართ სიმეტრიულია და სარკეს იმავე $1$ მ/წმ სიჩქარით უახლოვდება.<br><br>საგნისა და გამოსახულების დაახლოების სიჩქარე: $1+1=2$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $2$ მ/წმ სიჩქარით",
    tags: [],
    area: "optics",
    topics: ["plane-mirror","relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "წყალსაცავის სიღრმე შვეულად ქვევით ყურებისას",
    options: ["ისეთივე გვეჩვენება, როგორიც სინამდვილეშია", "ნამდვილ სიღრმეზე მეტი გვეჩვენება", "ნამდვილ სიღრმეზე ნაკლები გვეჩვენება", "ნამდვილზე ზოგჯერ მეტი სიღრმის გვეჩვენება, ზოგჯერ ნაკლები", "ზოგჯერ შემცირებული, ზოგჯერ იმავე ზომის"],
    correct: 2,
    solution: "წყლიდან ჰაერში გამოსვლისას სხივები ნორმალს შორდება; მათი გაგრძელებები ფსკერის წერტილზე მაღლა იკვეთება — ფსკერი ამაღლებული გვეჩვენება (დაახლოებით $n$-ჯერ ნაკლებ სიღრმეზე).<br><br><strong>პასუხი:</strong> გ) ნამდვილ სიღრმეზე ნაკლები გვეჩვენება",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "როცა საგანი შემკრები ლინზიდან ორმაგ ფოკუსურ მანძილზე მეტადაა დაშორებული, მაშინ გამოსახულება",
    options: ["გადიდებულია", "შემცირებულია", "იმავე ზომისაა", "ზოგჯერ გადიდებულია, ზოგჯერ იმავე ზომის", "ზოგჯერ შემცირებულია, ზოგჯერ იმავე ზომის"],
    correct: 1,
    solution: "$d>2F$ ⇒ $F<f<2F$ ⇒ $f<d$, გადიდება $\\Gamma=\\frac fd<1$ — გამოსახულება შემცირებულია.<br><br><strong>პასუხი:</strong> ბ) შემცირებულია",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "წრიულ ორბიტაზე თანამგზავრის კინეტიკური ენერგია არის $K$. რას უდრის მისი პოტენციალური ენერგია? ნულად ითვლება უსასრულოდ დაშორებული სხეულების ურთიერთქმედების ენერგია.",
    options: ["$-\\dfrac{K}{2}$", "$-K$", "$-2K$", "$\\dfrac{K}{2}$", "$2K$"],
    correct: 2,
    solution: "წრიულ ორბიტაზე $\\frac{mv^2}r=\\frac{GMm}{r^2}$ ⇒ $K=\\frac{mv^2}2=\\frac{GMm}{2r}$.<br><br>$U=-\\frac{GMm}r=-2K$.<br><br><strong>პასუხი:</strong> გ) $-2K$",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy","satellites"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "თუ დედამიწისათვის პირველი კოსმოსური სიჩქარეა $v_{\\text{I}}$, მაშინ მისთვის მეორე კოსმოსური სიჩქარეა",
    options: ["$\\dfrac{v_{\\text{I}}}{2}$", "$\\dfrac{v_{\\text{I}}}{\\sqrt{2}}$", "$\\sqrt{2}v_{\\text{I}}$", "$\\sqrt{3}v_{\\text{I}}$", "$2v_{\\text{I}}$"],
    correct: 2,
    solution: "მეორე კოსმოსურ სიჩქარეზე სრული ენერგია ნულია: $\\frac{mv_{II}^2}2=\\frac{GMm}R$ ⇒ $v_{II}=\\sqrt{\\frac{2GM}R}$.<br><br>$v_I=\\sqrt{\\frac{GM}R}$ ⇒ $v_{II}=\\sqrt2\\,v_I$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{2}v_{\\text{I}}$",
    tags: [],
    area: "mechanics",
    topics: ["satellites","gravitational-energy"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "ჰორიზონტალურ ზედაპირზე $m$ მასის რგოლს მიანიჭეს $v$ სიჩქარე (იხ. სურ. 4). ხახუნის კოეფიციენტი რგოლსა და ზედაპირს შორის არის $\\mu$. იპოვეთ, რა დროის შემდეგ დაიწყებს რგოლი სრიალის გარეშე გორვას.",
    image: "physics-quizzes/class-9/images/2019-20-q3-4.webp",
    options: ["$\\dfrac{v}{2\\mu g}$", "$\\dfrac{v}{\\mu g}$", "$\\dfrac{2v}{\\mu g}$", "$\\dfrac{3v}{\\mu g}$", "$\\dfrac{4v}{\\mu g}$"],
    correct: 0,
    solution: "სრიალის ხახუნის ძალა $\\mu mg$ ცენტრის მოძრაობას ანელებს: $v_c=v-\\mu gt$.<br><br>იგივე ძალა რგოლს ატრიალებს: $\\mu mgR=I\\varepsilon=mR^2\\varepsilon$ ⇒ $\\omega R=\\mu gt$.<br><br>უსრიალო გორვა იწყება, როცა $v_c=\\omega R$: $v-\\mu gt=\\mu gt$ ⇒ $t=\\frac{v}{2\\mu g}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{v}{2\\mu g}$",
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
