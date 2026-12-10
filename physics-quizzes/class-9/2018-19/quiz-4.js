const quizData = [
  //1
  {
    question: "როცა ეკრანსა და სინათლის წყაროს შორის არაგამჭვირვალე სხეულია და მანძილი სხეულსა და ეკრანს შორის იზრდება, მაშინ ნახევარჩრდილის ზომა",
    options: ["იზრდება", "მცირდება", "ჯერ მცირდება, შემდეგ იზრდება", "ჯერ იზრდება, შემდეგ მცირდება", "არ იცვლება"],
    correct: 0,
    solution: "ნახევარჩრდილს ქმნის წყაროს სხვადასხვა წერტილიდან სხეულის კიდეზე გამავალი სხივები, რომლებიც სხეულის შემდეგ ერთმანეთს შორდება. ეკრანის დაშორებით ნახევარჩრდილი იზრდება.<br><br><strong>პასუხი:</strong> ა) იზრდება",
    tags: [],
    area: "optics",
    topics: ["shadow"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "თუ საგანი ორ ურთიერთმართობულ ბრტყელ სარკეს შორისაა მოთავსებული, მაშინ",
    options: ["მიიღება ერთი გამოსახულება", "მიიღება ორი გამოსახულება", "მიიღება სამი გამოსახულება", "მიიღება ოთხი გამოსახულება", "მიიღება უსასრულო რაოდენობის გამოსახულება"],
    correct: 2,
    solution: "თითოეული სარკე ერთ გამოსახულებას იძლევა; ამ ორი გამოსახულების გამოსახულებები მეორე სარკეებში ერთმანეთს ემთხვევა (ორმაგი არეკვლა $180^\\circ$-ით შემობრუნებაა). სულ $\\frac{360^\\circ}{90^\\circ}-1=3$.<br><br><strong>პასუხი:</strong> გ) მიიღება სამი გამოსახულება",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //3
  {
    question: "თუ ორი პარალელური ბრტყელი სარკის შუაში მოთავსებული სინათლის წერტილოვანი წყარო მოძრაობას დაიწყებს სარკის მართობულად $3$ მ/წმ სიჩქარით, მაშინ სარკეებში წყაროს პირველი წარმოსახვითი გამოსახულებების ერთმანეთის მიმართ სიჩქარის მოდული არის",
    options: ["$0$ მ/წმ", "$1{,}5$ მ/წმ", "$3$ მ/წმ", "$6$ მ/წმ", "$12$ მ/წმ"],
    correct: 0,
    solution: "სარკეები $x=0$ და $x=D$ წრფეებზეა, წყარო $x$-ზე. გამოსახულებები: $-x$ და $2D-x$.<br><br>ორივე $-\\dot x$ სიჩქარით მოძრაობს — ერთნაირად ⇒ ერთმანეთის მიმართ უძრავია.<br><br><strong>პასუხი:</strong> ა) $0$ მ/წმ",
    tags: [],
    area: "optics",
    topics: ["plane-mirror","relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //4
  {
    question: "როდესაც სინათლის წერტილოვანი წყარო მოთავსებულია წყალში $1$ მ სიღრმეზე, მაშინ წყლის ზედაპირზე იმ წრის ფართობი, საიდანაც სინათლე ჰაერში გამოდის, არის (წყლის გარდატეხის მაჩვენებელია $4/3$)",
    options: ["$\\dfrac{9\\pi}{7}$ მ$^2$", "$\\dfrac{4\\pi}{7}$ მ$^2$", "$\\dfrac{4\\pi}{3}$ მ$^2$", "$\\dfrac{16\\pi}{9}$ მ$^2$", "$\\dfrac{3\\pi}{7}$ მ$^2$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $h=1$ მ, $n=\\frac43$<br><strong>საძიებელია:</strong> $S$<br><br>სხივები ჰაერში მხოლოდ მაშინ გამოდის, როცა დაცემის კუთხე ზღვრულზე ნაკლებია: $\\sin\\alpha_0=\\frac1n=\\frac34$ ⇒ $\\mathrm{tg}\\,\\alpha_0=\\frac3{\\sqrt7}$.<br><br>$r=h\\,\\mathrm{tg}\\,\\alpha_0=\\frac3{\\sqrt7}$ მ ⇒ $S=\\pi r^2=\\frac{9\\pi}7$ მ$^2$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{9\\pi}{7}$ მ$^2$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "როდესაც საგანი ჩაზნექილი სფერული სარკის პოლუსიდან $0{,}3$ მ მანძილზეა და მისი წარმოსახვითი გამოსახულება ორჯერ მეტია საგანზე, მაშინ სარკის სიმრუდის რადიუსია",
    options: ["$1{,}2$ მ", "$0{,}6$ მ", "$0{,}4$ მ", "$0{,}2$ მ", "$0{,}3$ მ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $d=0{,}3$ მ, $\\Gamma=2$ (წარმოსახვითი)<br><strong>საძიებელია:</strong> $R$<br><br>$f=-2d=-0{,}6$ მ; სარკის ფორმულა: $\\frac1F=\\frac1d+\\frac1f=\\frac1{0{,}3}-\\frac1{0{,}6}=\\frac1{0{,}6}$ ⇒ $F=0{,}6$ მ.<br><br>$R=2F=1{,}2$ მ.<br><br><strong>პასუხი:</strong> ა) $1{,}2$ მ",
    tags: [],
    area: "optics",
    topics: ["spherical-mirror"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //6
  {
    question: "მე-$1$ სურათზე გამოსახულია სინათლის სხივის სვლა წყლიდან ჰაერში. სურათის მონაცემების მიხედვით განსაზღვრეთ წყლის გარდატეხის აბსოლუტური მაჩვენებელი. ჰაერის გარდატეხის აბსოლუტური მაჩვენებელი $1$-ის ტოლად ჩათვალეთ.",
    image: "physics-quizzes/class-9/images/2018-19-q4-1.webp",
    options: ["$3/4$", "$4/5$", "$5/4$", "$4/3$", "$5/3$"],
    correct: 3,
    solution: "ბადიდან: წყალში სხივი $3$ უჯრით გვერდზე და $4$-ით ზევით მიდის ⇒ ნორმალთან კუთხის სინუსი $\\sin\\alpha=\\frac35$; ჰაერში $4$ უჯრა გვერდზე და $3$ ზევით ⇒ $\\sin\\beta=\\frac45$.<br><br>$n\\sin\\alpha=\\sin\\beta$ ⇒ $n=\\frac{4/5}{3/5}=\\frac43$.<br><br><strong>პასუხი:</strong> დ) $4/3$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //7
  {
    question: "აარჩიეთ, რომელია სურათზე გამოსახული ფიგურის გამოსახულების ორიენტაცია $a$ ბრტყელ სარკეში.",
    image: "physics-quizzes/class-9/images/2018-19-q4-2.webp",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "სურათი ე"],
    correct: 0,
    solution: "ბრტყელი სარკე საგანს სარკისადმი მართობული მიმართულებით „აბრუნებს“: ვერტიკალურ სარკეში ფიგურის მარცხენა და მარჯვენა მხარეები ადგილს იცვლის, ზედა და ქვედა კი რჩება. ასეთია სურათი ა.<br><br><strong>პასუხი:</strong> ა) სურათი ა",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 9,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "ლინზაში ნატურალური ზომის გამოსახულების მისაღებად საგანი უნდა მოვათავსოთ მისგან $20$ სმ-ზე. როგორია ლინზა და რისი ტოლია მისი ფოკუსური მანძილი?",
    options: ["შემკრები; $10$ სმ", "შემკრები; $20$ სმ", "შემკრები; $40$ სმ", "გამბნევი; $10$ სმ", "გამბნევი; $40$ სმ"],
    correct: 0,
    solution: "ნატურალური ზომის (ნამდვილი) გამოსახულება შემკრები ლინზა იძლევა, როცა $d=2F$ ⇒ $F=10$ სმ.<br><br><strong>პასუხი:</strong> ა) შემკრები; $10$ სმ",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //9
  {
    question: "თუ მანძილი საგანსა და ლინზას შორის არის $L$, მაშინ ლინზის ფოკუსური მანძილი, რომელიც ეკრანზე საგნის $3$-ჯერ გადიდებულ გამოსახულებას მოგვცემს, არის",
    options: ["$\\dfrac{9L}{16}$", "$\\dfrac{3L}{8}$", "$\\dfrac{L}{4}$", "$\\dfrac{3L}{4}$", "$\\dfrac{3L}{16}$"],
    correct: 3,
    solution: "საგნიდან ლინზამდე $d=L$, $\\Gamma=\\frac fd=3$ ⇒ $f=3L$.<br><br>$F=\\frac{df}{d+f}=\\frac{3L^2}{4L}=\\frac{3L}4$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{3L}{4}$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "როდესაც საგანი $F$ ფოკუსური მანძილის შემკრები ლინზის მთავარ ოპტიკურ ღერძზე ისეა მოთავსებული, რომ მისი ერთი ბოლო ლინზიდან დაშორებულია $4F/3$ მანძილით, ხოლო მეორე ბოლო – $2F$ მანძილით, მაშინ ლინზის გამადიდებლობაა",
    options: ["$0{,}75$", "$6$", "$4{,}5$", "$3$", "$1{,}5$"],
    correct: 3,
    solution: "$d_1=\\frac{4F}3$ ⇒ $f_1=\\frac{d_1F}{d_1-F}=4F$; $d_2=2F$ ⇒ $f_2=2F$.<br><br>გამოსახულების სიგრძე $4F-2F=2F$, საგნისა — $2F-\\frac{4F}3=\\frac{2F}3$ ⇒ გადიდება $3$.<br><br><strong>პასუხი:</strong> დ) $3$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //11
  {
    question: "თუ საგანი გამბნევი ლინზის მთავარი ოპტიკური ღერძის მართობია და ფოკუსს გარეთაა, მაშინ მისი გამოსახულება",
    options: ["ნამდვილი და გადიდებულია", "ნამდვილი და შემცირებულია", "წარმოსახვითი და გადიდებულია", "წარმოსახვითი და შემცირებულია", "წარმოსახვითი და იმავე ზომისაა"],
    correct: 3,
    solution: "გამბნევი ლინზა საგნის ნებისმიერი მდებარეობისას წარმოსახვით, პირდაპირ და შემცირებულ გამოსახულებას იძლევა.<br><br><strong>პასუხი:</strong> დ) წარმოსახვითი და შემცირებულია",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //12
  {
    question: "გამბნევ ლინზაში საგნის გამოსახულების ზომა ორჯერ ნაკლებია საგნის ზომაზე, როდესაც საგანი ლინზიდან დაშორებულია",
    options: ["ფოკუსური მანძილის $3/2$-ით", "ფოკუსური მანძილით", "ორმაგი ფოკუსური მანძილით", "ფოკუსური მანძილის ნახევრით", "ფოკუსური მანძილის $2/3$-ით"],
    correct: 1,
    solution: "გამბნევისთვის $\\frac1d-\\frac1{|f|}=-\\frac1F$ ⇒ $|f|=\\frac{dF}{d+F}$, $\\Gamma=\\frac{|f|}d=\\frac F{d+F}$.<br><br>$\\Gamma=\\frac12$ ⇒ $d=F$.<br><br><strong>პასუხი:</strong> ბ) ფოკუსური მანძილით",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //13
  {
    question: "ოპტიკური სისტემა შედგება ორი შემკრები ლინზისაგან, რომელთა ფოკუსური მანძილებია შესაბამისად $20$ სმ და $40$ სმ. ისინი განლაგებულია ისე, რომ აქვთ საერთო ოპტიკური ღერძი და ერთმანეთისაგან დაშორებული არიან $1{,}5$ მ-ით. თუ პირველი ლინზიდან $25$ სმ მანძილზე მის წინ მოთავსებულია სინათლის წყარო, მაშინ სისტემაში სინათლის გავლისას მიღებული გამოსახულება არის",
    options: ["მეორე ლინზიდან $2$ მ-ზე; ნამდვილი", "მეორე ლინზიდან $2$ მ-ზე; წარმოსახვითი", "მეორე ლინზიდან $1{,}5$ მ-ზე; ნამდვილი", "მეორე ლინზიდან $1{,}5$ მ-ზე; წარმოსახვითი", "მეორე ლინზიდან უსასრულოდ დიდ მანძილზე"],
    correct: 0,
    solution: "პირველი ლინზა: $d_1=25$ სმ, $F_1=20$ სმ ⇒ $f_1=\\frac{25\\cdot20}{5}=100$ სმ.<br><br>ეს გამოსახულება მეორე ლინზიდან $150-100=50$ სმ-ზეა: $f_2=\\frac{50\\cdot40}{10}=200$ სმ $=2$ მ, ნამდვილი.<br><br><strong>პასუხი:</strong> ა) მეორე ლინზიდან $2$ მ-ზე; ნამდვილი",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //14
  {
    question: "ერთნაირი მოცულობის ალუმინისა და ტყვიის სხეულებით გაწონასწორებული ბერკეტის წონასწორობა (სურ. $2$) სხეულების წყალში ჩაშვებისას",
    image: "physics-quizzes/class-9/images/2018-19-q4-3.webp",
    options: ["არ დაირღვევა", "დაირღვევა, ტყვიის სხეული ქვევით დაიწევს", "დაირღვევა, ტყვიის სხეული ზევით აიწევს", "დაირღვევა თუ არა ვერ განვსაზღვრავთ", "დაირღვევა; ტყვიის სხეული ზოგჯერ აიწევს, ზოგჯერ დაიწევს"],
    correct: 1,
    solution: "მოცულობები ტოლია ⇒ ორივეზე ერთნაირი ამომგდები ძალა $F_A$.<br><br>ნახაზზე ტყვიის (მძიმე) სხეული საყრდენთან ახლოსაა, ალუმინისა — შორს. ალუმინის მხარე $F_A$-ის გამო მეტ მომენტს კარგავს ($F_Al_{ალ}>F_Al_ტ$) ⇒ ალუმინი აიწევს, ტყვია დაიწევს.<br><br><strong>პასუხი:</strong> ბ) დაირღვევა, ტყვიის სხეული ქვევით დაიწევს",
    tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  //15
  {
    question: "ერთგვაროვანი მრგვალი ფირფიტის რადიუსი $9$ სმ-ია. თუ ფირფიტიდან ამოვჭრით ორჯერ ნაკლები რადიუსის წრეს, რომელიც ეხება პირველ წრეს (სურ. $3$), მაშინ ფირფიტის მასათა ცენტრი ფირფიტის ცენტრიდან გადაინაცვლებს",
    image: "physics-quizzes/class-9/images/2018-19-q4-4.webp",
    options: ["მარცხნივ $4{,}5$ სმ-ზე", "მარჯვნივ $4{,}5$ სმ-ზე", "მარცხნივ $1{,}5$ სმ-ზე", "მარჯვნივ $1{,}5$ სმ-ზე", "მარჯვნივ $1$ სმ-ზე"],
    correct: 3,
    solution: "ამოჭრილი წრის რადიუსი $4{,}5$ სმ, მისი ცენტრი ფირფიტის ცენტრიდან მარცხნივ $4{,}5$ სმ-ზეა; მასა მთელის $\\frac14$-ია.<br><br>დარჩენილი ($\\frac34$) ნაწილის მასათა ცენტრი $x$: $\\frac34x+\\frac14(-4{,}5)=0$ ⇒ $x=1{,}5$ სმ მარჯვნივ.<br><br><strong>პასუხი:</strong> დ) მარჯვნივ $1{,}5$ სმ-ზე",
    tags: [],
    area: "mechanics",
    topics: ["center-of-gravity"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //16
  {
    question: "$A$ წერტილში სახსრულად დამაგრებული $m$ მასის ერთგვაროვან $AB$ ღეროს ჰორიზონტალურ მდებარეობაში იჭერს $BC$ თოკი (სურ. $4$). თუ თოკი ღეროსთან ქმნის $45^\\circ$-იან კუთხეს, მაშინ სახსრის რეაქციის ძალის მოდულია",
    image: "physics-quizzes/class-9/images/2018-19-q4-5.webp",
    options: ["$mg$", "$2mg$", "$\\dfrac{mg}{\\sqrt{2}}$", "$\\dfrac{mg}{2}$", "$\\sqrt{2}mg$"],
    correct: 2,
    solution: "მომენტები $A$-ს მიმართ: $T\\sin45^\\circ\\cdot l=mg\\frac l2$ ⇒ $T\\sin45^\\circ=T\\cos45^\\circ=\\frac{mg}2$.<br><br>სახსრის რეაქცია: ჰორიზონტალური მდგენელი $\\frac{mg}2$ (თოკის ჰორიზონტალურ მდგენელს აწონასწორებს), ვერტიკალური $mg-\\frac{mg}2=\\frac{mg}2$.<br><br>$N=\\sqrt{\\left(\\frac{mg}2\\right)^2+\\left(\\frac{mg}2\\right)^2}=\\frac{mg}{\\sqrt2}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{mg}{\\sqrt{2}}$",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  //17
  {
    question: "სახსრის რეაქციის ძალა მიმართულია (იხ. მე-$16$ ამოცანა) (სურ. $4$)",
    image: "physics-quizzes/class-9/images/2018-19-q4-5.webp",
    options: ["$A$ წერტილიდან $B$-სკენ", "$A$ წერტილიდან $C$-სკენ", "$A$ წერტილიდან ღეროსადმი $60^\\circ$-იანი კუთხით", "$A$ წერტილიდან ღეროსადმი $30^\\circ$-იანი კუთხით", "$A$ წერტილიდან $D$-სკენ"],
    correct: 4,
    solution: "რეაქციის ორივე მდგენელი $\\frac{mg}2$-ია: ჰორიზონტალური — კედლიდან $B$-ს მხარეს, ვერტიკალური — ზევით ⇒ ის ღეროსთან $45^\\circ$-ს ადგენს.<br><br>სამი ძალა ($mg$, $T$, $N$) ერთ წერტილში უნდა იკვეთებოდეს: $T$ და $mg$ $D$-ში იკვეთება ⇒ რეაქცია $A$-დან $D$-სკენაა.<br><br><strong>პასუხი:</strong> ე) $A$ წერტილიდან $D$-სკენ",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  //18
  {
    question: "ჰორიზონტისადმი $\\alpha$ კუთხით დახრილ სიბრტყეზე დადებული სხეული უძრავია. დარწმუნებით შეგვიძლია ვთქვათ, რომ სხეულზე მოქმედი ხახუნის ძალაა",
    options: ["$mg$", "$\\mu mg\\cos \\alpha$", "$mg\\cos \\alpha$", "$\\mu mg\\sin \\alpha$", "$mg\\sin \\alpha$"],
    correct: 4,
    solution: "უძრავ სხეულზე უძრაობის ხახუნის ძალა სიმძიმის ძალის სიბრტყის გასწვრივ მდგენელს აწონასწორებს: $F=mg\\sin\\alpha$ ($\\mu mg\\cos\\alpha$ მხოლოდ მისი მაქსიმალური მნიშვნელობაა).<br><br><strong>პასუხი:</strong> ე) $mg\\sin \\alpha$",
    tags: [],
    area: "mechanics",
    topics: ["friction","incline-dynamics"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "ჰორიზონტისადმი $\\alpha$ კუთხით დახრილ სიბრტყეზე დადებული $m$ მასის სხეულის ზედაპირთან ხახუნის კოეფიციენტია $\\mu$ ($\\operatorname{tg}\\alpha>\\mu$). ჰორიზონტალურად მიმართული მინიმალური ძალა, რომლის მოქმედებითაც სხეული უძრავია დახრილ სიბრტყეზე, არის",
    options: ["$\\dfrac{mg(\\operatorname{tg} \\alpha-\\mu)}{\\mu\\operatorname{tg} \\alpha}$", "$\\dfrac{mg(\\operatorname{tg} \\alpha-\\mu)}{1+\\mu\\operatorname{tg} \\alpha}$", "$\\dfrac{mg(\\operatorname{tg} \\alpha+\\mu)}{1-\\mu\\operatorname{tg} \\alpha}$", "$\\dfrac{mg(\\operatorname{tg} \\alpha+\\mu)}{\\mu\\operatorname{tg} \\alpha}$", "$\\dfrac{mg(\\mu-\\operatorname{tg} \\alpha)}{1+\\mu\\operatorname{tg} \\alpha}$"],
    correct: 1,
    solution: "მინიმალური ძალისას სხეული სრიალის ზღვარზეა და ხახუნი სიბრტყის გასწვრივ ზევითაა.<br><br>სიბრტყის გასწვრივ: $F\\cos\\alpha+\\mu N=mg\\sin\\alpha$; მართობულად: $N=mg\\cos\\alpha+F\\sin\\alpha$.<br><br>$F(\\cos\\alpha+\\mu\\sin\\alpha)=mg(\\sin\\alpha-\\mu\\cos\\alpha)$ ⇒ $F=\\frac{mg(\\mathrm{tg}\\,\\alpha-\\mu)}{1+\\mu\\,\\mathrm{tg}\\,\\alpha}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{mg(\\operatorname{tg} \\alpha-\\mu)}{1+\\mu\\operatorname{tg} \\alpha}$",
    tags: [],
    area: "mechanics",
    topics: ["friction","incline-dynamics","equilibrium"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: ["free-body"],
    tagsReviewed: false
  },
  //20
  {
    question: "როდესაც გლუვ ჰორიზონტალურ ზედაპირზე მოთავსებულ $0{,}1$ კგ მასის სხეულზე ზედაპირის პარალელურად მოქმედებს $F_1=2$ ნ და $F_2=0{,}5$ ნ ძალები (სურ. $5$), მაშინ იგი მოძრაობს აჩქარებით, რომლის გეგმილი სურათზე გამოსახულ ღერძზე ტოლია",
    image: "physics-quizzes/class-9/images/2018-19-q4-6.webp",
    options: ["$15$ მ/წმ$^2$", "$-15$ მ/წმ$^2$", "$20$ მ/წმ$^2$", "$-20$ მ/წმ$^2$", "$-3$ მ/წმ$^2$"],
    correct: 1,
    solution: "$X$ ღერძი მარცხნივაა: $F_{2x}=0{,}5$ ნ, $F_{1x}=-2$ ნ.<br><br>$a_x=\\frac{0{,}5-2}{0{,}1}=-15$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ბ) $-15$ მ/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["newton-2"],
    grade: 9,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //21
  {
    question: "როდესაც თითოეული $0{,}3$ კგ მასის ძელაკი მოძრაობს $2{,}5$ მ/წმ$^2$ აჩქარებით და ხახუნი უმნიშვნელოა (სურ. $6$), მაშინ პირველ ძელაკზე მოქმედი მარცხენა ძაფის დაჭიმულობის ძალის მოდულია",
    image: "physics-quizzes/class-9/images/2018-19-q4-7.webp",
    options: ["$0{,}3$ ნ", "$0{,}75$ ნ", "$1{,}5$ ნ", "$2{,}25$ ნ", "$3$ ნ"],
    correct: 2,
    solution: "მარცხენა ძაფი პირველ ძელაკს $2$-ე და $3$-ე ძელაკებთან აკავშირებს და მათ აჩქარებს: $T=2\\cdot0{,}3\\cdot2{,}5=1{,}5$ ნ.<br><br><strong>პასუხი:</strong> გ) $1{,}5$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //22
  {
    question: "როდესაც ერთი ბოლოთი კედელზე დამაგრებული დინამომეტრის მეორე ბოლოს ეწევიან $70$ ნ ძალით, მაშინ დინამომეტრის ჩვენებაა",
    options: ["$0$ ნ", "$35$ ნ", "$70$ ნ", "$140$ ნ", "$105$ ნ"],
    correct: 2,
    solution: "კედელი დინამომეტრს საპირისპიროდ იმავე $70$ ნ-ით ექაჩება; დინამომეტრი ზამბარის დაჭიმულობას — $70$ ნ-ს აჩვენებს.<br><br><strong>პასუხი:</strong> გ) $70$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["newton-3"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //23
  {
    question: "თუ მაგარი ძაფით გადაბმულ $15$ კგ და $5$ კგ მასის სხეულებს ეწევიან $300$ ნ ძალით, რომელიც პირველ სხეულზეა მოდებული (სურ. $7$), მაშინ ძაფის დაჭიმულობის ძალის მოდულია",
    image: "physics-quizzes/class-9/images/2018-19-q4-8.webp",
    options: ["$50$ ნ", "$25$ ნ", "$150$ ნ", "$100$ ნ", "$75$ ნ"],
    correct: 4,
    solution: "ნახაზზე ძალა ზევითაა მიმართული, ქვედა სხეული ძაფზე ჰკიდია.<br><br>$a=\\frac{F-(m_1+m_2)g}{m_1+m_2}=\\frac{300-200}{20}=5$ მ/წმ$^2$.<br><br>ქვედა სხეულისთვის: $T-m_2g=m_2a$ ⇒ $T=5\\cdot(10+5)=75$ ნ.<br><br><strong>პასუხი:</strong> ე) $75$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //24
  {
    question: "სხეულმა $L$ მანძილი გაიარა მუდმივი სიჩქარით, შემდეგ დაიწყო დამუხრუჭება მუდმივი $a$ აჩქარებით და გაჩერდა. თავდაპირველი სიჩქარის რა მნიშვნელობისთვის იქნება აღწერილი მოძრაობის დრო მინიმალური?",
    options: ["$\\sqrt{\\dfrac{aL}{2}}$", "$\\sqrt{aL}$", "$\\sqrt{2aL}$", "$\\sqrt{3aL}$", "$\\sqrt{5aL}$"],
    correct: 1,
    solution: "$t=\\frac Lv+\\frac va$. ორი დადებითი შესაკრების ნამრავლი $\\frac La$ მუდმივია, ჯამი კი მინიმალურია, როცა ისინი ტოლია: $\\frac Lv=\\frac va$ ⇒ $v=\\sqrt{aL}$.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt{aL}$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //25
  {
    question: "საკიდზე $1{,}4$ მ სიგრძის ძაფით ჩამოკიდებულ სხეულს მიანიჭეს $7$ მ/წმ სიჩქარე ჰორიზონტალური მიმართულებით. საკიდის დონიდან რა სიმაღლეზე იქნება სხეული მაშინ, როდესაც ძაფის დაჭიმულობის ძალა ნულის ტოლი გახდება?",
    options: ["$1{,}4$ მ", "$1$ მ", "$0{,}4$ მ", "$0{,}5$ მ", "$0{,}7$ მ"],
    correct: 4,
    solution: "ვთქვათ ძაფი იხსნება, როცა სხეული საკიდის დონიდან $h=l\\sin\\theta$ სიმაღლეზეა. ამ დროს $T=0$ ⇒ $mg\\sin\\theta=\\frac{mv^2}l$ ⇒ $v^2=gh$.<br><br>ენერგია: $v_0^2=v^2+2g(l+h)$ ⇒ $49=10h+28+20h$ ⇒ $h=0{,}7$ მ.<br><br><strong>პასუხი:</strong> ე) $0{,}7$ მ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","energy-conservation"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  }
];
