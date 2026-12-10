const quizData = [
  // 1
  {intro:"გაითვალისწინეთ: თავისუფალი ვარდნის აჩქარება $g=10$ მ/წმ$^2$ <br><br> უსასრულოდ დაშორებული სხეულების გრავიტაციული ურთიერთქმედების პოტენციური ენერგია ნულის ტოლად ჩათვალეთ.",
    question: "როგორ შეიცვლება პლანეტისა და მისი ხელოვნური თანამგზავრის გრავიტაციული ურთიერთქმედების ძალა, თუ მათ ცენტრებს შორის მანძილი $4$-ჯერ შემცირდება.",
     options: ["$4$-ჯერ გაიზრდება", "$4$-ჯერ შემცირდება", "$16$-ჯერ გაიზრდება", "$16$-ჯერ შემცირდება", "არ შეიცვლება"],
 correct: 2,
    solution: "$F=G\\frac{Mm}{r^2}$ — მანძილის $4$-ჯერ შემცირება ძალას $4^2=16$-ჯერ ზრდის.<br><br><strong>პასუხი:</strong> გ) $16$-ჯერ გაიზრდება",
    tags: [],
    area: "mechanics",
    topics: ["universal-gravitation"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 2
  {
    question: "როგორ შეიცვლება პლანეტისა და მისი ხელოვნური თანამგზავრის გრავიტაციული ურთიერთქმედების პოტენციური ენერგიის მოდული, თუ მათ ცენტრებს შორის მანძილი $3$-ჯერ შემცირდება.",
      options: ["$3$-ჯერ გაიზრდება", "$3$-ჯერ შემცირდება", "$9$-ჯერ გაიზრდება", "$9$-ჯერ შემცირდება", "არ შეიცვლება"],

  correct: 0,
    solution: "$|E_პ|=\\frac{GMm}{r}$ — მანძილის $3$-ჯერ შემცირება მოდულს $3$-ჯერ ზრდის.<br><br><strong>პასუხი:</strong> ა) $3$-ჯერ გაიზრდება",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 3
  {
    question: "რისი ტოლი იქნება $M$ მასის პლანეტის გარშემო $R$ რადიუსის წრიულ ორბიტაზე მოძრავი $m$ მასის ხელოვნური თანამგზავრის სრული მექანიკური ენერგია.",
     options: ["$\\dfrac{GMm}{R}$", "$\\dfrac{GMm}{2R}$", "$-\\dfrac{GMm}{R}$", "$-\\dfrac{GMm}{2R}$", "$\\dfrac{GMm}{4R}$"],

     correct: 3,
    solution: "$\\frac{mv^2}{R}=\\frac{GMm}{R^2}$ ⇒ $E_კ=\\frac{GMm}{2R}$; $E_პ=-\\frac{GMm}{R}$.<br><br>$E=E_კ+E_პ=-\\frac{GMm}{2R}$.<br><br><strong>პასუხი:</strong> დ) $-\\dfrac{GMm}{2R}$",
    tags: [],
    area: "mechanics",
    topics: ["satellites","gravitational-energy"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {taskCount: 3, task:"ერთი ვარსკვლავის გარშემო მოძრაობს ორი პლანეტა. პირველი - $R$ და მეორე - $4R$ რადიუსის წრიულ ორბიტაზე. ამ პირობით უპასუხეთ $4$ - $6$ კითხვებს: ",
    question: "რამდენჯერ აღემატება მეორე პლანეტის ბრუნვის პერიოდი პირველისას?",
    options: ["$4$", "$8$", "$16$", "$2\\sqrt{2}$", "$4\\sqrt{2}$"],

    correct: 1,
    solution: "$\\frac{T^2}{R^3}=$ const ⇒ $\\frac{T_2}{T_1}=\\left(\\frac{4R}{R}\\right)^{3/2}=4^{3/2}=8$.<br><br><strong>პასუხი:</strong> ბ) $8$",
    tags: [],
    area: "mechanics",
    topics: ["kepler"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 5
  {
    question: "იპოვეთ პირველი პლანეტის კუთხეური სიჩქარის შეფარდება მეორის კუთხურ სიჩქარესთან $\\frac{\\omega_{1}}{\\omega_{2}}.$",
     options: ["$4$", "$8$", "$16$", "$\\dfrac{1}{4}$", "$\\dfrac{1}{16}$"],

   correct: 1,
    solution: "$\\omega=\\frac{2\\pi}{T}$ ⇒ $\\frac{\\omega_1}{\\omega_2}=\\frac{T_2}{T_1}=8$.<br><br><strong>პასუხი:</strong> ბ) $8$",
    tags: [],
    area: "mechanics",
    topics: ["kepler","circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ პირველი პლანეტის წირითი სიჩქარის შეფარდება მეორის წირით სიჩქარესთან $\\frac{V_{1}}{V_{2}}.$",
    options: ["$2$", "$4$", "$8$", "$\\dfrac{1}{4}$", "$\\dfrac{1}{16}$"],

   correct: 0,
    solution: "$v=\\omega R$ ⇒ $\\frac{v_1}{v_2}=\\frac{\\omega_1}{\\omega_2}\\cdot\\frac{R}{4R}=8\\cdot\\frac14=2$ (ასევე $v=\\sqrt{\\frac{GM}{R}}$ ⇒ $\\sqrt4=2$).<br><br><strong>პასუხი:</strong> ა) $2$",
    tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 7
  {
    question: "უმასო ბერკეტი მის ბოლოებზე დაკიდებული $3$ და $5$ კგ მასის სხეულებით ჰორიზონტალურ მდებარეობაშია. განსაზღვრეთ ბერკეტის სიგრძე, თუ პატარა მხარი $0{,}6$ მ-ია.",
   options: ["$1$ მ", "$2$ მ", "$1{,}6$ მ", "$1{,}2$ მ", "$0{,}8$ მ"],

     correct: 2,
    solution: "პატარა მხარზე მძიმე სხეული ($5$ კგ) კიდია: $5\\cdot0{,}6=3\\cdot l_2$ ⇒ $l_2=1$ მ.<br><br>ბერკეტის სიგრძე $0{,}6+1=1{,}6$ მ.<br><br><strong>პასუხი:</strong> გ) $1{,}6$ მ",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 8
  {
    question: "$80$ სმ სიგრძის ერთგვაროვან ღეროს მარჯვნიდან მოაჭრეს მისი მეოთხედი ნაწილი. რამდენით სმ-ით გადაინაცვლებს ღეროს მასათა ცენტრი.",
    options: ["$10$ სმ", "$20$ სმ", "$40$სმ", "$80$სმ", "$0$"],

    correct: 0,
    solution: "ერთგვაროვანი ღეროს მასათა ცენტრი შუაშია: მარცხენა ბოლოდან $40$ სმ-ზე. დარჩა $60$ სმ — ცენტრი $30$ სმ-ზე.<br><br>გადაინაცვლა $10$ სმ-ით.<br><br><strong>პასუხი:</strong> ა) $10$ სმ",
    tags: [],
    area: "mechanics",
    topics: ["center-of-gravity"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {image: "physics-quizzes/class-9/images/image--13.webp",
    question: "$8$ კგ მასის ერთგვაროვანი ღერო ეყრდნობა ორ საყრდენს, ისე როგორც სურათზეა ნაჩვენები. საყრდენებს შორის მანძილი $0{,}8$ $L$-ის ტოლია, სადაც $L$ ღეროს სიგრძეა. განსაზღვრეთ $I$ საყრდენზე მოქმედი დაწოლის ძალა.( $I$ საყრდენი მარცხენა ბოლოშია, იხილეთ სურათზე)",
    options: ["$10$ ნ", "$20$ ნ", "$30$ ნ", "$50$ ნ", "$60$ ნ"],

    correct: 2,
    solution: "მომენტები $II$ საყრდენის მიმართ: სიმძიმის ძალა ღეროს შუაშია, $II$-დან $0{,}8L-0{,}5L=0{,}3L$-ზე; $I$ საყრდენი $0{,}8L$-ზეა.<br><br>$N_1\\cdot0{,}8L=mg\\cdot0{,}3L$ ⇒ $N_1=\\frac{80\\cdot0{,}3}{0{,}8}=30$ ნ. ღერო საყრდენს იმავე ძალით აწვება.<br><br><strong>პასუხი:</strong> გ) $30$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium","torque"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 10
  {image: "physics-quizzes/class-9/images/image--14.webp",
    question: "განსაზღვრეთ $4$ კგ მასის ერთგვაროვანი ფიცრის ბოლოზე მის მართობულად მოქმედი ძალა, თუ იგი გაწონასწორებულია და ჰორიზონტალურ ზედაპირთან $30^{\\circ}$-იან კუთხეს ქმნის.",
       options: ["$15\\sqrt{2}$ ნ", "$20$ ნ", "$40$ ნ", "$10\\sqrt{2}$ ნ", "$10\\sqrt{3}$ ნ"],

    correct: 4,
    solution: "მომენტები ფიცრის ქვედა ბოლოს მიმართ: $F\\cdot l=mg\\cdot\\frac l2\\cos30^\\circ$.<br><br>$F=\\frac{40}{2}\\cdot\\frac{\\sqrt3}{2}=10\\sqrt3$ ნ.<br><br><strong>პასუხი:</strong> ე) $10\\sqrt{3}$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium","torque"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 11
  {taskCount: 2, task:"$1000$ კგ მასის ავტომობილი მოძრაობს $50$ მ სიმრუდის რადიუსის მქონე ჰორიზონტალურ მოსახვევში მოდულით ერთნაირი $10$ მ/წმ სიჩქარით. ავტომობილის საბურავებსა და ზედაპირს შორის ხახუნის კოეფიციენტი $0{,}6$-ის ტოლია. ამ პირობით უპასუხეთ $11$-$12$ კითხვებს: ",
    question: "განსაზღვრეთ ავტომობილზე მოქმედი ძალების ტოლქმედი.",
      options: ["$0$", "$6\\cdot10^3$ნ", "$10^4$ნ", "$2\\cdot10^3$ნ", "$2\\cdot10^4$ნ"],
  correct: 3,
    solution: "თანაბარი წრიული მოძრაობისას ტოლქმედი ცენტრისკენული ძალაა: $F=\\frac{mv^2}{R}=\\frac{1000\\cdot100}{50}=2\\cdot10^3$ ნ.<br><br><strong>პასუხი:</strong> დ) $2\\cdot10^3$ნ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","newton-2"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "განსაზღვრეთ რა მაქსიმალური სიჩქარით შეუძლია ავტომობილს მოსახვევში მოძრაობა.",
      options: ["$10$ მ/წმ", "$20$ მ/წმ", "$30$ მ/წმ", "$10\\sqrt{2}$ მ/წმ", "$10\\sqrt{3}$ მ/წმ"],

    correct: 4,
    solution: "ცენტრისკენულ ძალას უძრაობის ხახუნი ქმნის, ის $\\mu mg$-ს ვერ აღემატება: $\\frac{mv^2}{R}\\le\\mu mg$.<br><br>$v_{max}=\\sqrt{\\mu gR}=\\sqrt{0{,}6\\cdot10\\cdot50}=\\sqrt{300}=10\\sqrt3$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $10\\sqrt{3}$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 13
  {
    question: "სინათლის წერტილოვან წყაროსა და ეკრანს შორის ეკრანის პარალელურად მოთავსებულია $40$ სმ სიგრძის გაუმჭირვალე ღერო. სინათლის წყაროსა და ღეროს შორის მანძილი $1$ მ-ია, ხოლო ღეროსა და ეკრანს შორის კი $2$ მ. განსაზღვრეთ ეკრანზე მიღებული ჩრდილის სიგრძე.",
     options: ["$40$ სმ", "$80$ სმ", "$120$ სმ", "$160$ სმ", "$200$ სმ"],

    correct: 2,
    solution: "ჩრდილის კიდეები წყაროდან ღეროს ბოლოებზე გამავალი სხივებით განისაზღვრება — მსგავსი სამკუთხედები.<br><br>$\\frac{L}{0{,}4}=\\frac{1+2}{1}$ ⇒ $L=1{,}2$ მ $=120$ სმ.<br><br><strong>პასუხი:</strong> გ) $120$ სმ",
    tags: [],
    area: "optics",
    topics: ["shadow"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 14
  {
    question: "ბრტყელ სარკეზე დაცემულ სხივსა და სარკის ზედაპირს შორის კუთხე $80^{\\circ}$-ის ტოლია. განსაზღვრეთ დაცემულ და არეკვლილ სხივებს შორის კუთხე.",
    options: ["$10^{\\circ}$", "$20^{\\circ}$", "$40^{\\circ}$", "$100^{\\circ}$", "$5^{\\circ}$"],
    correct: 1,
    solution: "სხივსა და სარკეს შორის $80^\\circ$ ⇒ დაცემის კუთხე $10^\\circ$, არეკვლისაც $10^\\circ$.<br><br>სხივებს შორის კუთხე $10^\\circ+10^\\circ=20^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $20^{\\circ}$",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {image: "physics-quizzes/class-9/images/image--15.webp",
    question: "ბრტყელ სარკეში სახაზავის გამოსახულების რა ნაწილს ხედავს დამკვირვებელი, თუ მისი თვალი $A$ წერტილშია?",
     options: ["საერთოდ ვერ ხედავს", "$\\dfrac{1}{4}$ - ს", "$\\dfrac{1}{2}$ - ს", "$\\dfrac{3}{4}$ - ს", "მთლიანად ხედავს."],

    correct: 1,
    solution: "ბადის უჯრებით (სათავე $A$-შია, $y$ ზევით): სახაზავი $x=0$-ზე, $5\\le y\\le9$; სარკე $x=4$-ზე, $4\\le y\\le7$, ამრეკლი მხარე მარცხნივაა.<br><br>სახაზავის გამოსახულება $x=8$-ზეა, $5\\le y\\le9$. თვალიდან $(8;y)$ წერტილისკენ წრფე სარკის სიბრტყეს $\\frac y2$ სიმაღლეზე კვეთს; საჭიროა $4\\le\\frac y2\\le7$ ⇒ $y\\ge8$.<br><br>ჩანს $8\\le y\\le9$ — $4$-დან $1$ ერთეული, ანუ $\\frac14$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{1}{4}$ - ს",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 9,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "უძრავი ბრტყელი სარკის სიბრტყისადმი მართობულად მოძრაობს სინათლის წერტილოვანი წყარო, რომლის სიჩქარეა $10$ სმ/წმ. რისი ტოლია სარკეში წყაროს წარმოსახვითი გამოსახულებისა და წყაროს ფარდობითი სიჩქარის მოდული.",
     options: ["$10$ სმ/წმ", "$15$ სმ/წმ", "$20$ სმ/წმ", "$20\\sqrt{3}$ სმ/წმ", "$0$"],

    correct: 2,
    solution: "გამოსახულება სარკის მიმართ სიმეტრიულია: წყარო სარკეს $10$ სმ/წმ-ით უახლოვდება, გამოსახულებაც იმავე სიჩქარით, საპირისპიროდ.<br><br>ფარდობითი სიჩქარე $10+10=20$ სმ/წმ.<br><br><strong>პასუხი:</strong> გ) $20$ სმ/წმ",
    tags: [],
    area: "optics",
    topics: ["plane-mirror","relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 17
  {
    question: "$I$ გარემოში $V$ სიჩქარით მოძრავი სხივი $30^{\\circ}$-იანი კუთხით ეცემა მეორე გარემოსთან არსებულ გამყოფ საზღვარს. განსაზღვრეთ $II$ გარემოში სხივის სიჩქარე, თუ გარდატეხის კუთხე $45^{\\circ}$-ის ტოლია.",
    options: ["$V$", "$2V$", "$\\sqrt{2}V$", "$\\dfrac{V}{2}$", "$\\dfrac{V}{\\sqrt{2}}$"],
 correct: 2,
    solution: "$\\frac{\\sin\\alpha}{\\sin\\beta}=\\frac{v_1}{v_2}$ ⇒ $v_2=V\\frac{\\sin45^\\circ}{\\sin30^\\circ}=V\\frac{\\sqrt2/2}{1/2}=\\sqrt2V$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{2}V$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {image: "physics-quizzes/class-9/images/image--16.webp",
    question: "სინათლის სხივი გადადის $I$ გარემოდან $II$-ში. იპოვეთ მეორე გარემოს გარდატეხის მაჩვენებლის შეფარდება პირველი გარემოს გარდატეხის მაჩვენებელთან $n_{2}/n_{1}.$",
   options: ["$\\sqrt{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$2$", "$\\dfrac{\\sqrt{3}}{2}$", "$\\sqrt{6}$"],
   correct: 1,
    solution: "ნახაზზე კუთხეები ნორმალიდანაა (წყვეტილი ხაზი): $I$-ში $30^\\circ$, $II$-ში $45^\\circ$.<br><br>$n_1\\sin30^\\circ=n_2\\sin45^\\circ$ ⇒ $\\frac{n_2}{n_1}=\\frac{1/2}{\\sqrt2/2}=\\frac{\\sqrt2}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{\\sqrt{2}}{2}$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 2,
    type: ["diagram","compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "პირველი გარემოს გარდატეხის მაჩვენებელია $2{,}2$, მეორესი კი $1{,}1$. პირველ გარემოში მოძრავი სხივი ეცემა მეორე გარმოსთან არსებულ გამყოფ საზღვარს. რას უდროს სრული შინაგანი არეკვლის ზღვრული კუთხე.",
    options: ["$15^{\\circ}$", "$30^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$75^{\\circ}$"],
    correct: 1,
    solution: "$\\sin\\alpha_0=\\frac{n_2}{n_1}=\\frac{1{,}1}{2{,}2}=\\frac12$ ⇒ $\\alpha_0=30^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $30^{\\circ}$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "$20$ სმ ფოკუსური მანძილის მქონე შემკრები თხელი ლინზის მთავარ ოპტიკურ ღერძზე მისგან $30$ სმ-ით დაშორებულ წერტილზე მოათავსეს წერტილოვანი სხეული. განსაზღვრეთ ლინზიდან რა მანძილზე მიიღება სხეულის გამოსახულება.",
      options: ["$10$ სმ", "$30$ სმ", "$45$ სმ", "$60$ სმ", "$120$ სმ"],

correct: 3,
    solution: "$\\frac1f=\\frac1F-\\frac1d=\\frac1{20}-\\frac1{30}=\\frac1{60}$ ⇒ $f=60$ სმ.<br><br><strong>პასუხი:</strong> დ) $60$ სმ",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "განაზღვრეთ რა მანძილზე უნდა მოვათავსოთ საგანი $-2$ დპტრ ოპტიკური ძალის მქონე გამბენვი თხელი ლინზის წინ, რომ მისი წარმოსახვითი გამოსახულება ლინზიდან $25$ სმ-ით დაშორებულ წერტილში მივიღოთ.",
    options: ["$100$ სმ", "$50$ სმ", "$25$ სმ", "$15$ სმ", "$10$ სმ"],

    correct: 1,
    solution: "$F=\\frac1D=-0{,}5$ მ $=-50$ სმ; წარმოსახვითი გამოსახულება: $f=-25$ სმ.<br><br>$\\frac1d=\\frac1F-\\frac1f=-\\frac1{50}+\\frac1{25}=\\frac1{50}$ ⇒ $d=50$ სმ.<br><br><strong>პასუხი:</strong> ბ) $50$ სმ",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "შემკრები თხელი ლინზით, რომლის ფოკუსური მანძილი $40$ სმ-ია, ეკრანზე მიიღეს საგნის $2$-ჯერ გადიდებული გამოსახულება. რისი ტოლია მანძილი საგანსა და ლინზას შორის?",
    options: ["$40$ სმ", "$50$ სმ", "$60$ სმ", "$120$ სმ", "$20$ სმ"],

   correct: 2,
    solution: "ეკრანზე გამოსახულება ნამდვილია, $f=2d$: $\\frac1d+\\frac1{2d}=\\frac{3}{2d}=\\frac1{40}$ ⇒ $d=60$ სმ.<br><br><strong>პასუხი:</strong> გ) $60$ სმ",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "როდის მიიღება გამბნევ თხელ ლინზაში ლინზის პარალელური საგნის წარმოსახვითი შემცირებული გამოსახულება? (საგნიდან ლინზამდე მანძილია $d$, ლინზის ფოკუსური მანძილია $F$)",
     options: ["$d<F$", "$2F>d>F$", "$d>2F$", "არასდროს", "ყოველთვის"],

   correct: 4,
    solution: "გამბნევი ლინზა ნამდვილ საგანს ყოველთვის წარმოსახვით, პირდაპირ და შემცირებულ გამოსახულებას აძლევს — საგნის მდებარეობის მიუხედავად.<br><br><strong>პასუხი:</strong> ე) ყოველთვის",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {image: "physics-quizzes/class-9/images/image--17.webp",
    question: "შეაფასეთ რომელ წერტილში მიიღება $A$ წერტილის გამოსახულება შემკრებ თხელ ლინზაში.",
       options: ["$1$", "$2$", "$3$", "$4$", "$5$"],

    correct: 4,
    solution: "$A$ ლინზიდან $F$-სა და $2F$-ს შორისაა (ღერძის ზევით): გამოსახულება ნამდვილია, შებრუნებული (ღერძის ქვევით), გადიდებული და მეორე მხარეს $2F$-ზე შორს.<br><br>ეს წერტილი $5$-ია.<br><br><strong>პასუხი:</strong> ე) $5$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {image: "physics-quizzes/class-9/images/image--18.webp",
    question: "ორ უძრავ ჭოჭონაქზე გადადებულ თოკზე დაკიდებული ტვირთები წონასწორობაშია. სურათის მიხედვით განსაზღვრეთ უცნობი $m$ მასა.",
   options: ["$1$ კგ", "$3$ კგ", "$4$ კგ", "$5$ კგ", "$7$ კგ"],

   correct: 3,
    solution: "თოკის კვანძზე სამი ძალა მოქმედებს: მარცხენა თოკი (ჰორიზონტალურად) $4\\cdot10=40$ ნ, ქვევით $3\\cdot10=30$ ნ და მარჯვენა თოკის დაჭიმულობა $mg$.<br><br>პირველი ორი ურთიერთმართობულია, მესამე მათ ტოლქმედს აწონასწორებს: $mg=\\sqrt{40^2+30^2}=50$ ნ ⇒ $m=5$ კგ.<br><br><strong>პასუხი:</strong> დ) $5$ კგ",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium","vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["diagram","compute"],
    method: ["free-body"],
    tagsReviewed: false
  }
];