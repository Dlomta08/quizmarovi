const quizData = [

  // 1
  {
    question: "$0{,}1\\ \\text{ტლ}$ ინდუქციის ერთგვაროვან მაგნიტურ ველში მოთავსებული კვადრატის ფორმის დენიანი ჩარჩოს გვერდის სიგრძე $3\\ \\text{სმ}$-ია. გამოთვალეთ მაგნიტური ველის მხრიდან ჩარჩოზე მოქმედი მაბრუნებელი მომენტი, თუ მასში $1\\ \\text{წთ}$-ში გადის $60\\ \\text{კ}$ მუხტი და ინდუქციის წირები ჩარჩოს ორი გვერდის პარალელურია, ხოლო მეორე ორი გვერდის მართობულია.",
    options: ["$45\\cdot10^{-4}\\ \\text{ნ}\\cdot\\text{მ}$", "$10^{-6}\\ \\text{ნ}\\cdot\\text{მ}$", "$9\\cdot10^{-5}\\ \\text{ნ}\\cdot\\text{მ}$", "$15\\cdot10^{-5}\\ \\text{ნ}\\cdot\\text{მ}$", "$3\\cdot10^{-5}\\ \\text{ნ}\\cdot\\text{მ}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $B=0{,}1$ ტლ, $a=0{,}03$ მ, $q=60$ კ, $t=60$ წმ, $\\vec B$ სიბრტყის პარალელურია<br><strong>საძიებელია:</strong> $M$<br><br>დენი: $I=\\frac qt=1$ ა.<br><br>ველი ჩარჩოს სიბრტყის პარალელურია, ამიტომ მომენტი მაქსიმალურია: $M=IBS=1\\cdot0{,}1\\cdot9\\cdot10^{-4}=9\\cdot10^{-5}$ ნ·მ.<br><br><strong>პასუხი:</strong> გ) $9\\cdot10^{-5}$ ნ·მ",
    tags: [],
    area: "magnetism",
    topics: ["loop-torque"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 2
  {
    question: "კოჭას ენერგია $0{,}5\\ \\text{ჯ}$-ია. ამავე კოჭას ველის ინდუქციის ნაკადი (თავის თავში) $0{,}1\\ \\text{ვბ}$-ია. იპოვეთ დენის ძალა კოჭაში.",
    options: ["$10\\ \\text{ა}$", "$15\\ \\text{ა}$", "$5\\ \\text{ა}$", "$2\\ \\text{ა}$", "$1\\ \\text{ა}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $W=0{,}5$ ჯ, $\\Phi=0{,}1$ ვბ<br><strong>საძიებელია:</strong> $I$<br><br>$\\Phi=LI$, $W=\\frac{LI^2}{2}=\\frac{\\Phi I}{2}$.<br><br>$I=\\frac{2W}{\\Phi}=\\frac{1}{0{,}1}=10$ ა.<br><br><strong>პასუხი:</strong> ა) $10$ ა",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 3
  {
    question: "ზოლოვანი მაგნიტის გასწვრივ მისკენ ამოძრავებენ გამტარ რგოლს ისე, რომ რგოლის ცენტრზე გამავალი მისი სიბრტყის მართობული ღერძი მაგნიტის ზოლის გასწვრივაა. ჩამოთვლილთაგან რომელი აღწერს მაგნიტის შესაძლო ქცევას სწორად? განიხილეთ მხოლოდ მაგნიტური ურთიერთქმედება",
    options: ["მაგნიტი განიზიდება რგოლისგან.", "მაგნიტი მიიზიდება რგოლისკენ.", "მაგნიტზე რგოლი არ იმოქმედებს.", "მაგნიტზე იმოქმედებს მაბრუნებელი მომენტი.", "მაგნიტი ორიენტირდება რგოლის სიბრტყის პარალელურად."],
    correct: 0,
    solution: "რგოლის მაგნიტთან მიახლოებისას მასში ნაკადი იზრდება. ლენცის წესით ინდუქციური დენი ისეთია, რომ ამ ცვლილებას ეწინააღმდეგება — რგოლი მაგნიტივით იქცევა, რომელიც მოახლოებულ მაგნიტს განიზიდავს.<br><br>ნიუტონის მესამე კანონით მაგნიტიც განიზიდება რგოლისგან.<br><br><strong>პასუხი:</strong> ა) მაგნიტი განიზიდება რგოლისგან.",
    tags: [],
    area: "magnetism",
    topics: ["lenz"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // 4
  {
    question: "განსაზღვრეთ $100$ ხვიისგან შემდგარი კოჭას წინაღობა თუ ამ კოჭაში $2\\ \\text{წმ}$-ში გარეშე მაგნიტური ნაკადი თანაბრად შეიცვალა $1{,}2\\times10^{-2}\\ \\text{ვბ}$-ით და ამ ცვლილების გამო გამტარში გავიდა $20\\ \\text{ა}$ დენი.",
    options: ["$1{,}2\\ \\text{ომი}$", "$2{,}3\\ \\text{ომი}$", "$0{,}5\\ \\text{ომი}$", "$0{,}04\\ \\text{ომი}$", "$0{,}03\\ \\text{ომი}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $N=100$, $\\Delta\\Phi=1{,}2\\cdot10^{-2}$ ვბ, $\\Delta t=2$ წმ, $I=20$ ა<br><strong>საძიებელია:</strong> $R$<br><br>$\\varepsilon=N\\frac{\\Delta\\Phi}{\\Delta t}=100\\cdot\\frac{1{,}2\\cdot10^{-2}}{2}=0{,}6$ ვ.<br><br>$R=\\frac{\\varepsilon}{I}=\\frac{0{,}6}{20}=0{,}03$ ომი.<br><br><strong>პასუხი:</strong> ე) $0{,}03$ ომი",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 5
  {
    question: "კვადრატული ფორმის გამტარი ჩარჩო, რომლის ერთი გვერდის სიგრძე $2\\ \\text{სმ}$-ია და ამ გვერდის წინაღობა $0{,}5\\ \\text{ომი}$, მოთავსებულია მაგნიტურ ველში, რომლის ინდუქციაც დროის მიხედვით იცვლება შემდეგი კანონით: $B=4+2t$, სადაც ინდუქცია და დრო $SI$-შია მოცემული. რისი ტოლია ჩარჩოში $3\\ \\text{წმ}$-ში გამოყოფილი სითბო, თუ მაგნიტური ველის ინდუქცის წირები კვადრატის სიბრტყის მართობულია.",
    options: ["$15\\times10^{-8}\\ \\text{ჯ}$", "$8\\times10^{-9}\\ \\text{ჯ}$", "$48\\times10^{-8}\\ \\text{ჯ}$", "$96\\times10^{-8}\\ \\text{ჯ}$", "$4\\times10^{-6}\\ \\text{ჯ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $a=0{,}02$ მ, გვერდის წინაღობა $0{,}5$ ომი, $B=4+2t$, $t=3$ წმ<br><strong>საძიებელია:</strong> $Q$<br><br>$\\varepsilon=S\\frac{\\Delta B}{\\Delta t}=4\\cdot10^{-4}\\cdot2=8\\cdot10^{-4}$ ვ (მუდმივია).<br><br>ჩარჩოს წინაღობა: $R=4\\cdot0{,}5=2$ ომი.<br><br>$Q=\\frac{\\varepsilon^2}{R}t=\\frac{64\\cdot10^{-8}}{2}\\cdot3=96\\cdot10^{-8}$ ჯ.<br><br><strong>პასუხი:</strong> დ) $96\\cdot10^{-8}$ ჯ",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law","current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 6
  {
    question: "კოჭაში დენის ძალა $0{,}04\\ \\text{წმ}$-ის განმავლობაში თანაბრად შეიცვალა $10\\ \\text{ა}$-ით, მოცემულ პროცესში კოჭაში აღიძვრა $100\\ \\text{ვ}$ თვითინდუქციის ე.მ.ძ.. განსაზღვრეთ კოჭას ინდუქციურობა.",
    options: ["$0{,}4\\ \\text{ჰნ}$", "$0{,}2\\ \\text{ჰნ}$", "$2\\ \\text{ჰნ}$", "$1\\ \\text{ჰნ}$", "$0{,}25\\ \\text{ჰნ}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\Delta I=10$ ა, $\\Delta t=0{,}04$ წმ, $\\varepsilon=100$ ვ<br><strong>საძიებელია:</strong> $L$<br><br>$\\varepsilon=L\\frac{\\Delta I}{\\Delta t}$, $L=\\frac{100\\cdot0{,}04}{10}=0{,}4$ ჰნ.<br><br><strong>პასუხი:</strong> ა) $0{,}4$ ჰნ",
    tags: [],
    area: "magnetism",
    topics: ["self-induction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 7
  {
    question: "კოჭას წინაღობაა $5\\ \\text{ომი}$. განსაზღვრეთ მისი ინდუქციურობა, თუ კოჭაში დენი თანაბრად იზრდება $10^3\\ \\text{ა}/\\text{წმ}$ სიჩქარით და როდესაც მის ბოლოებზე ძაბვა $120\\ \\text{ვ}$-ია ამ მომენტში კოჭაში გადის $16\\ \\text{ა}$ დენი.",
    options: ["$0{,}02\\ \\text{ჰნ}$", "$0{,}05\\ \\text{ჰნ}$", "$0{,}04\\ \\text{ჰნ}$", "$0{,}09\\ \\text{ჰნ}$", "$0{,}12\\ \\text{ჰნ}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $R=5$ ომი, $\\frac{\\Delta I}{\\Delta t}=10^3$ ა/წმ, $U=120$ ვ, $I=16$ ა<br><strong>საძიებელია:</strong> $L$<br><br>კოჭის ბოლოებზე ძაბვა წინაღობაზე ძაბვის ვარდნას და თვითინდუქციის ე.მ.ძ.-ის დაძლევას ხმარდება: $U=IR+L\\frac{\\Delta I}{\\Delta t}$.<br><br>$120=80+1000L$, $L=0{,}04$ ჰნ.<br><br><strong>პასუხი:</strong> გ) $0{,}04$ ჰნ",
    tags: [],
    area: "magnetism",
    topics: ["self-induction","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 8
  {
    question: "კოჭა, რომლის წინაღობაც შეგვიძლია უგულეველვყოთ ქმნის მაგნიტურ ველს, რომლის ინდუციაც კოჭას შიგნით $0{,}4\\ \\text{ტესლაა}$. კოჭას ხვიის ფართობი $50\\ \\text{სმ}^2$-ია. განსაზღვრეთ კოჭას მაგნიტური ველის ენერგია თუ კოჭაში $10\\ \\text{ა}$ დენი გადის.",
    options: ["$0{,}4\\times10^{-3}\\ \\text{ჯ}$", "$2\\times10^{-3}\\ \\text{ჯ}$", "$0{,}2\\times10^{-3}\\ \\text{ჯ}$", "$10^{-2}\\ \\text{ჯ}$", "$8\\times10^{-2}\\ \\text{ჯ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $B=0{,}4$ ტლ, $S=50$ სმ² $=5\\cdot10^{-3}$ მ², $I=10$ ა<br><strong>საძიებელია:</strong> $W$<br><br>მაგნიტური ნაკადი: $\\Phi=BS=0{,}4\\cdot5\\cdot10^{-3}=2\\cdot10^{-3}$ ვბ.<br><br>$W=\\frac{LI^2}{2}=\\frac{\\Phi I}{2}=\\frac{2\\cdot10^{-3}\\cdot10}{2}=10^{-2}$ ჯ.<br><br>(ოფიციალური პასუხი ნაკადს ერთი ხვიისთვის ითვლის.)<br><br><strong>პასუხი:</strong> დ) $10^{-2}$ ჯ",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 9
  {
    image: "physics-quizzes/class-10/images/image31.webp",
    question: "პარალელურად შეერთებული რეზისტორი და იდეალური $0{,}8\\ \\text{ჰნ}$ ინდუქციურობის კოჭა მიერთებულია $\\varepsilon=20\\ \\text{ვ}$ ე.მ.ძალის და $r$ შიგა წინაღობის მუდმივი დენის წყაროსთან. $K_1$ და $K_2$ ჩამრთველი ჩართეს ერთდროულად. როდესაც წრედში მუდმივი დენი დამყარდა გამორთეს $K_1$ ჩამრთველი. განსაზღვრეთ $r$ შიგა წინაღობა, თუ $K_1$-ის გამორთვის შემდეგ წრედში დენის შეწყვეტამდე $R$ წინაღობაზე გამოიყო $10\\ \\text{ჯ}$ სითბო.",
    options: ["$1\\ \\text{ომი}$", "$2\\ \\text{ომი}$", "$4\\ \\text{ომი}$", "$8\\ \\text{ომი}$", "$16\\ \\text{ომი}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $L=0{,}8$ ჰნ, $\\varepsilon=20$ ვ, $Q_R=10$ ჯ<br><strong>საძიებელია:</strong> $r$<br><br>დამყარებული მუდმივი დენისას იდეალურ კოჭაზე ძაბვა ნულია — ის $R$-ს შუნტავს, ამიტომ მთელი დენი კოჭაში გადის: $I=\\frac{\\varepsilon}{r}$.<br><br>$K_1$-ის გამორთვის შემდეგ კოჭის ენერგია მთლიანად $R$-ზე გამოიყოფა: $\\frac{LI^2}{2}=10$, $I^2=\\frac{20}{0{,}8}=25$, $I=5$ ა.<br><br>$r=\\frac{\\varepsilon}{I}=\\frac{20}{5}=4$ ომი.<br><br><strong>პასუხი:</strong> გ) $4$ ომი",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy","emf-full-circuit"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

  // 10
  {
    question: "გამოსახეთ ინდუქციურობის ერთეული ,,ჰენრი’’ $SI$-ის ძირითადი ერთეულებით.",
    options: ["$\\text{კგ}\\cdot\\text{მ}/(\\text{ა}^2\\cdot\\text{წმ})$", "$\\text{კგ}\\cdot\\text{მ}^3/(\\text{ა}\\cdot\\text{წმ}^2)$", "$\\text{კგ}\\cdot\\text{მ}^2/(\\text{ა}^3\\cdot\\text{წმ}^3)$", "$\\text{კგ}\\cdot\\text{მ}/(\\text{ა}^2\\cdot\\text{წმ}^3)$", "$\\text{კგ}\\cdot\\text{მ}^2/(\\text{ა}^2\\cdot\\text{წმ}^2)$"],
    correct: 4,
    solution: "<strong>საძიებელია:</strong> ჰენრი SI-ის ძირითადი ერთეულებით<br><br>$\\varepsilon=L\\frac{\\Delta I}{\\Delta t}$: $\\text{ჰნ}=\\frac{\\text{ვ}\\cdot\\text{წმ}}{\\text{ა}}$.<br><br>$\\text{ვ}=\\frac{\\text{ვტ}}{\\text{ა}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{წმ}^3\\cdot\\text{ა}}$.<br><br>$\\text{ჰნ}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> ე) $კგ\\cdot მ^2/(ა^2\\cdot წმ^2)$",
    tags: [],
    area: "magnetism",
    topics: ["self-induction"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },

  // 11
  {
    question: "წრის ფორმის მაგიდის დიამეტი $1{,}1\\ \\text{მ}$-ია, მისი ზედაპირის პარალელურად $h$ სიმაღლეზე ჩამოკიდებულია წრიული დისკოს ფორმის სანათი, ისე, რომ მათი ცენტრების შემაერთებელი ვერტიკალური მონაკვეთი მათი სიბრტყეების მართობულია. ჰორიზონტალურ იატაკზე მიღებული მაგიდის სრული ჩრდილის დიამეტრი $2\\ \\text{მ}$-ია. განსაზღვრეთ სანათის დიამეტრი, თუ იატაკიდან მაგიდის ზედაპირამდე სიმაღლეც $h$-ის ტოლია.",
    options: ["$7\\ \\text{სმ}$", "$20\\ \\text{სმ}$", "$25\\ \\text{სმ}$", "$15\\ \\text{სმ}$", "$5\\ \\text{სმ}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $D=1{,}1$ მ, სრული ჩრდილი $2$ მ, სანათი $2h$ სიმაღლეზე, მაგიდა $h$-ზე<br><strong>საძიებელია:</strong> სანათის დიამეტრი $d$<br><br>სრული ჩრდილის კიდე: სანათის ერთი კიდიდან მაგიდის იმავე მხარის კიდეზე გამავალი სხივი. რადიუსები: სანათი $\\rho$, მაგიდა $0{,}55$ მ.<br><br>სხივი $h$ სიმაღლეზე ჰორიზონტალურად $0{,}55-\\rho$-ით გადაინაცვლებს, კიდევ $h$-ზე — იმდენივე.<br><br>ჩრდილის რადიუსი: $0{,}55+(0{,}55-\\rho)=1$, $\\rho=0{,}1$ მ.<br><br>$d=0{,}2$ მ $=20$ სმ.<br><br><strong>პასუხი:</strong> ბ) $20$ სმ",
    tags: [],
    area: "optics",
    topics: ["shadow"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // 12
  {
    question: "ჰორიზონტალურ გზაზე, ბოძის წვერში $4\\ \\text{მ}$ სიმაღლეზე დამაგრებულია სინათლის წერტილოვანი წყარო. $1{,}6\\ \\text{მ}$ სიმაღლის ადამიანის თავის ჩრდილი $5\\ \\text{მ}/\\text{წმ}$ სიჩქარით შორდება ბოძს. იპოვეთ ადამიანის სიჩქარე.",
    options: ["$1\\ \\text{მ}/\\text{წმ}$", "$2{,}4\\ \\text{მ}/\\text{წმ}$", "$2\\ \\text{მ}/\\text{წმ}$", "$3\\ \\text{მ}/\\text{წმ}$", "$9\\ \\text{მ}/\\text{წმ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $H=4$ მ, $h=1{,}6$ მ, $u=5$ მ/წმ<br><strong>საძიებელია:</strong> $v$<br><br>თუ ადამიანი ბოძიდან $x$ მანძილზეა, თავის ჩრდილი $X$-ზეა: მსგავსი სამკუთხედებიდან $\\frac{X-x}{X}=\\frac{h}{H}$, $X=\\frac{H}{H-h}x=\\frac{4}{2{,}4}x$.<br><br>სიჩქარეებიც ასე უკავშირდება: $u=\\frac{5}{3}v$, $v=3$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $3$ მ/წმ",
    tags: [],
    area: "optics",
    topics: ["shadow"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // 13
  {
    image: "physics-quizzes/class-10/images/image32.webp",
    question: "სხივი გადადის ერთი ოპტიკური გარემოდან მეორე ოპტიკურ გარემოში. განსაზღვრეთ ოპტიკურად მეტად მკვრივი გარემოს გარდატეხის მაჩვენებელი, ოპტიკურად ნაკლებად მკვრივი გარემოს მიმართ.",
    options: ["$7/5$", "$4/3$", "$8/3$", "$3/2$", "$5/4$"],
    correct: 1,
    solution: "<strong>საძიებელია:</strong> ფარდობითი გარდატეხის მაჩვენებელი<br><br>ბადეზე: ქვედა გარემოში სხივი $8$ უჯრას გადის ჰორიზონტალურად და $6$-ს ვერტიკალურად — $\\sin\\alpha=\\frac{8}{10}=0{,}8$ (კუთხე ნორმალთან). ზედა გარემოში $3$ და $4$ უჯრა — $\\sin\\beta=\\frac35=0{,}6$.<br><br>ზედა გარემოში კუთხე ნაკლებია — ის ოპტიკურად უფრო მკვრივია: $n=\\frac{\\sin\\alpha}{\\sin\\beta}=\\frac{0{,}8}{0{,}6}=\\frac43$.<br><br><strong>პასუხი:</strong> ბ) $4/3$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 10,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },

  // 14
  {
    question: "მზის სხივები ჰორიზონტალურ ზედაპირთან ადგენენ $60^\\circ$-იან კუთხეს. ჩამოთვლილთაგან, ჰორიზონტისადმი რა კუთხით შეიძლება დავხაროთ ბრტყელი სარკე, რომ არეკვლილი სხივები ვერტიკალურად გავრცელდეს?",
    options: ["$65^\\circ$", "$60^\\circ$", "$45^\\circ$", "$30^\\circ$", "$15^\\circ$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> სხივები ჰორიზონტთან $60^\\circ$-ზე<br><strong>საძიებელია:</strong> სარკის დახრის კუთხე<br><br>სარკის ნორმალი დაცემული სხივის საპირისპირო მიმართულებისა და არეკვლილი სხივის კუთხის ბისექტრისაა.<br><br>მზისკენ მიმართული წრფე ჰორიზონტთან $60^\\circ$-ს ადგენს, ვერტიკალურად ზევით — $90^\\circ$-ს. ნორმალი: $75^\\circ$ ჰორიზონტთან.<br><br>სარკე ნორმალის მართობულია: $90^\\circ-75^\\circ=15^\\circ$.<br><br><strong>პასუხი:</strong> ე) $15^\\circ$",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 15
  {
    question: "წერტილი უახლოვდება სარკეს მართობის გასწვრივ. სარკე ამავე მართობის გასწვრივ დედამიწის მიმართ მოძრაობს $V$ სიჩქარით. განსაზღვრეთ წერტილის სიჩქარე დედამიწის მიმართ, თუ სარკეში მისი გამოსახულება დედამიწის მიმართ უძრავია.",
    options: ["$0$", "$V/2$", "$V$", "$2V$", "$3V/2$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> სარკის სიჩქარე $V$, გამოსახულება უძრავია<br><strong>საძიებელია:</strong> წერტილის სიჩქარე $v$<br><br>სარკის კოორდინატი $x_m$, წერტილის $x$. გამოსახულება სიმეტრიულია: $x'=2x_m-x$.<br><br>სიჩქარეები: $v'=2V-v$. $v'=0$, ამიტომ $v=2V$.<br><br><strong>პასუხი:</strong> დ) $2V$",
    tags: [],
    area: "optics",
    topics: ["plane-mirror","relative-motion"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["frame-change"],
    tagsReviewed: false
  },

  // 16
  {
    question: "ვაკუუმიდან, $n$ გარდატეხის აბსოლუტური მაჩვენებლის მქონე გარემოში ისე გადადის სხივი, რომ დაცემის კუთხე $60^\\circ$-ია, ხოლო გარდატეხის კუთხე $30^\\circ$. შემდეგ სხივი $n$ გარდატეხის მაჩვენებლის მქონე გარემოდან გადადის $2n$ გარდატეხის მქონე გამჭვირვალე გარემოში. განსაზღვრეთ $2n$ გარდატეხის მაჩვენებლის მქონე გარემოში სინათლის გავრცელების სიჩქარე, თუ ვაკუუმში სინათლე ვრცელდება $c$ სიჩქარით.",
    options: ["$c/2$", "$c/\\sqrt{2}$", "$c/(2\\sqrt{3})$", "$c/(3\\sqrt{3})$", "$c/(4\\sqrt{2})$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\alpha=60^\\circ$, $\\beta=30^\\circ$<br><strong>საძიებელია:</strong> $v$ $2n$ გარემოში<br><br>$n=\\frac{\\sin60^\\circ}{\\sin30^\\circ}=\\sqrt3$. მეორე გარემოს მაჩვენებელია $2\\sqrt3$.<br><br>$v=\\frac{c}{2\\sqrt3}$.<br><br><strong>პასუხი:</strong> გ) $c/(2\\sqrt{3})$",
    tags: [],
    area: "optics",
    topics: ["refraction","speed-of-light"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 17
  {
    question: "ჭურჭელში ჩასხმული სითხის გარდატეხის მაჩვენებელია $\\sqrt{3}/\\sqrt{2}$. ჭურჭლის ფსკერზე ვერტიკალურად ჩარჭობილია ღერო, რომლის წვეროც სითხის დონესთან შედარებით $1\\ \\text{მ}$-ით მაღლაა. ჰაერიდან სითხის ზედაპირს ეცემა მზის სხივები, რომლებიც $30^\\circ$-იან კუთხეს ადგენენ სითხის ჰორიზონტალურ ზედაპირთან, ღეროს ჩრდილის სიგრძე ჭურჭლის ფსკერზე $(3+\\sqrt{3})\\ \\text{მ}$-ია. ჰაერის გარდატეხის მაჩვენებელი $1$-ია. განსაზღვრეთ სითხის სიღრმე.",
    options: ["$1\\ \\text{მ}$", "$2\\ \\text{მ}$", "$3\\ \\text{მ}$", "$4\\ \\text{მ}$", "$5\\ \\text{მ}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $n=\\sqrt{\\frac32}$, ღეროს ნაწილი სითხის ზემოთ $1$ მ, სხივები ზედაპირთან $30^\\circ$-ზე, ჩრდილი $(3+\\sqrt3)$ მ<br><strong>საძიებელია:</strong> სიღრმე $H$<br><br>დაცემის კუთხე: $60^\\circ$. $\\sin\\beta=\\frac{\\sin60^\\circ}{n}=\\frac{\\sqrt3}{2}\\cdot\\sqrt{\\frac23}=\\frac{\\sqrt2}{2}$, $\\beta=45^\\circ$.<br><br>ღეროს წვეროდან გამავალი სხივი სითხის ზედაპირს ღეროდან $1\\cdot\\operatorname{tg}60^\\circ=\\sqrt3$ მ-ზე ხვდება, სითხეში კიდევ $H\\operatorname{tg}45^\\circ=H$-ით გადაინაცვლებს.<br><br>$\\sqrt3+H=3+\\sqrt3$, $H=3$ მ.<br><br><strong>პასუხი:</strong> გ) $3$ მ",
    tags: [],
    area: "optics",
    topics: ["refraction","shadow"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 18
  {
    question: "განსაზღვრეთ იმ სითხის გარდატეხის აბსოლუტური მაჩვენებელი რომლის სრული შინაგანი არეკვლის ზღვრული კუთხე $60^\\circ$-ია. სითხე ესაზღვრება ჰაერს, რომლის გარდატეხის აბსოლუტური მაჩვენებელი $1$-ის ტოლია.",
    options: ["$2/\\sqrt{3}$", "$2/\\sqrt{2}$", "$1/\\sqrt{2}$", "$\\sqrt{3}/2$", "$1/4$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> ზღვრული კუთხე $60^\\circ$<br><strong>საძიებელია:</strong> $n$<br><br>$\\sin\\alpha_0=\\frac1n$, $n=\\frac{1}{\\sin60^\\circ}=\\frac{2}{\\sqrt3}$.<br><br><strong>პასუხი:</strong> ა) $2/\\sqrt{3}$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 19
  {
    question: "სხივი ჰაერიდან $60^\\circ$-იანი კუთხით ეცემა $4\\ \\text{სმ}$ სისქის ბრტყელ პარალელურწახნაგებიან გამჭვირვალე ფირფიტას. ამ წახნაგების გადაკვეთის შემდეგ სხივი ისევ გადის ჰაერში ფირფიტის მეორე მხარეს. რა მანძილი გაიარა სხივმა ფირფიტაში? $n_{\\text{ჰაერის}}=1$, $n_{\\text{ფირფიტის}}=5\\sqrt{3}/6$.",
    options: ["$2\\ \\text{სმ}$", "$3\\ \\text{სმ}$", "$4\\ \\text{სმ}$", "$5\\ \\text{სმ}$", "$6\\ \\text{სმ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\alpha=60^\\circ$, $d=4$ სმ, $n=\\frac{5\\sqrt3}{6}$<br><strong>საძიებელია:</strong> სხივის გზა ფირფიტაში<br><br>$\\sin\\beta=\\frac{\\sin60^\\circ}{n}=\\frac{\\sqrt3}{2}\\cdot\\frac{6}{5\\sqrt3}=\\frac35$, $\\cos\\beta=\\frac45$.<br><br>$\\ell=\\frac{d}{\\cos\\beta}=\\frac{4}{0{,}8}=5$ სმ.<br><br><strong>პასუხი:</strong> დ) $5$ სმ",
    tags: [],
    area: "optics",
    topics: ["plate-prism","refraction"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 20
  {
    image: "physics-quizzes/class-10/images/image33.webp",
    question: "განსაზღვეთ ჰაერში მოთავსებული პრიზმის სრული შინაგანი არეკვლის ზღვრული კუთხის სინუსი სურათზე მოცემული სხივის სვლის დახმარებით, თუ ჰაერის გარდატეხის აბსოლუტური მაჩვენებელი $1$-ია. $BC=2\\sqrt{10}\\ \\text{სმ}$, $AC=3\\ \\text{სმ}$. (სურათზე ნაჩვენებია დაცემული და გარდატეხილი სხივები).",
    options: ["$4/5$", "$1/2$", "$3/4$", "$6/7$", "$9/11$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $BC=2\\sqrt{10}$ სმ, $AC=3$ სმ, გარდატეხის კუთხე $30^\\circ$<br><strong>საძიებელია:</strong> $\\sin\\alpha_0$<br><br>სხივი $BC$ წახნაგს მართობულად ეცემა და არ გარდატყდება; ის $AC$-ს პარალელურად მიდის და $AB$-ს ხვდება.<br><br>$AB=\\sqrt{40+9}=7$ სმ. დაცემის კუთხე $AB$-ზე $\\angle B$-ს ტოლია: $\\sin i=\\frac{AC}{AB}=\\frac37$.<br><br>ჰაერში გარდატეხის კუთხე $30^\\circ$: $n\\sin i=\\sin30^\\circ$, $n=\\frac{1/2}{3/7}=\\frac76$.<br><br>$\\sin\\alpha_0=\\frac1n=\\frac67$.<br><br><strong>პასუხი:</strong> დ) $6/7$",
    tags: [],
    area: "optics",
    topics: ["plate-prism","refraction"],
    grade: 10,
    difficulty: 3,
    type: ["diagram","compute"],
    method: [],
    tagsReviewed: false
  },

  // 21
  {
    question: "$F$ ფოკუსური მანძილის მქონე შემკრები ლინზიდან $\\frac{3F}{2}$ მანძილით დაშორებული მნათი წერტილი მუდმივი $V$ სიჩქარით მოძრაობს მთავარი ოპტიკური ღერძის მართობულად, ღერძის გადამკვეთ წრფეზე. განსაზღვრეთ მნათი წერტილის გამოსახულების სიჩქარე.",
    options: ["$V/2$", "$V$", "$2V$", "$3V/2$", "$3V$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $d=\\frac{3F}{2}$, სიჩქარე $V$ ღერძის მართობულად<br><strong>საძიებელია:</strong> გამოსახულების სიჩქარე<br><br>$\\frac1d+\\frac1f=\\frac1F$: $f=\\frac{dF}{d-F}=3F$. გადიდება: $\\Gamma=\\frac fd=2$.<br><br>ღერძის მართობულად გადაადგილებისას გამოსახულება $\\Gamma$-ჯერ მეტ მანძილს გადის: $v=2V$.<br><br><strong>პასუხი:</strong> გ) $2V$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // 22
  {image: "physics-quizzes/class-10/images/image34.webp",
    question: "ღერო მოთავსებულია $F$ ფოკუსური მანძილის მქონე შემკრები ლინზის წინ ისე, როგორც სურათზეა გამოსახული. მეორე შემთხვევაში იგივე ღერო დადეს გამბნევი ლინზიდან $2F$-ის ტოლ მანძილზე, ლინზის პარალელურად. გამოსახეთ გამბნევი ლინზის ფოკუსური მანძილი $F$-ით, თუ ლინზების გამადიდებლობები ორივე შემთხვევაში ერთნაირია.",
    options: ["$F/2$", "$3F/4$", "$F$", "$3F/2$", "$2F$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> ღერო $(3F;\\,F)$-დან $(2F;\\,0)$-მდე შემკრები ლინზის წინ; შემდეგ გამბნევიდან $2F$-ზე<br><strong>საძიებელია:</strong> გამბნევი ლინზის ფოკუსური მანძილი<br><br>შემკრები ლინზა: $2F$-ზე მყოფი წერტილის გამოსახულება $2F$-ზეა ღერძზე. $3F$-ზე მყოფი ბოლო: $f=\\frac{3F\\cdot F}{2F}=\\frac32F$, სიმაღლე $\\frac{F}{2}$ (გადიდება $\\frac12$).<br><br>ღეროს სიგრძე $F\\sqrt2$, გამოსახულებისა: $\\sqrt{\\left(\\frac F2\\right)^2+\\left(\\frac F2\\right)^2}=\\frac{F}{\\sqrt2}$ — გადიდება $\\frac12$.<br><br>გამბნევი ლინზა: $\\Gamma=\\frac{F_\\text{გ}}{d+F_\\text{გ}}=\\frac12$, $d=2F$: $2F_\\text{გ}=2F+F_\\text{გ}$, $F_\\text{გ}=2F$.<br><br><strong>პასუხი:</strong> ე) $2F$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 3,
    type: ["diagram","formula"],
    method: [],
    tagsReviewed: false
  },

  // 23
  {
    question: "რა მანძილზე უნდა მოვათავსოთ საგანი $F$ ფოკუსური მანძილის მქონე შემკრები ლინზიდან, მის პარალელურად, რომ მივიღოთ $n$-ჯერ გადიდებული წარმოსახვითი გამოსახულება?",
    options: ["$F(n-1)/n$", "$F(n+1)/n$", "$F(n+1)$", "$F(n-1)$", "$F/n$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\Gamma=n$, წარმოსახვითი<br><strong>საძიებელია:</strong> $d$<br><br>წარმოსახვითი გამოსახულებისთვის $f=-nd$: $\\frac1d-\\frac{1}{nd}=\\frac1F$.<br><br>$\\frac{n-1}{nd}=\\frac1F$, $d=\\frac{F(n-1)}{n}$.<br><br><strong>პასუხი:</strong> ა) $F(n-1)/n$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 24
  {
    question: "ჩაზნექილი სარკის მთავარ ოპტიკურ ღერძზე, პოლუსიდან $20\\ \\text{სმ}$ მანძილზე მოთავსებულია საგანი, რომლის ნამდვილი გამოსახულებაც პოლუსიდან მიიღება $20\\ \\text{სმ}$-ზე. განსაზღვრეთ მოცემული სარკის ფოკუსური მანძილი.",
    options: ["$5\\ \\text{სმ}$", "$25\\ \\text{სმ}$", "$20\\ \\text{სმ}$", "$10\\ \\text{სმ}$", "$30\\ \\text{სმ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $d=f=20$ სმ<br><strong>საძიებელია:</strong> $F$<br><br>$\\frac1F=\\frac1d+\\frac1f=\\frac{2}{20}$, $F=10$ სმ (საგანი სიმრუდის ცენტრშია).<br><br><strong>პასუხი:</strong> დ) $10$ სმ",
    tags: [],
    area: "optics",
    topics: ["spherical-mirror"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 25
  {
    question: "ამოზნექილი სფერული სარკის მთავარ ოპტიკურ ღერძზე პოლუსიდან $30\\ \\text{სმ}$-ზე მოთავსებულია საგანი. საგნის წარმოსახვითი გამოსახულება მიიღება პოლუსიდან $12\\ \\text{სმ}$-ზე. განსაზღვრეთ სარკის სიმრუდის რადიუსი.",
    options: ["$5\\ \\text{სმ}$", "$10\\ \\text{სმ}$", "$15\\ \\text{სმ}$", "$30\\ \\text{სმ}$", "$40\\ \\text{სმ}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $d=30$ სმ, წარმოსახვითი $f=12$ სმ, ამოზნექილი სარკე<br><strong>საძიებელია:</strong> $R$<br><br>ამოზნექილი სარკის ფოკუსი წარმოსახვითია: $\\frac1d-\\frac1f=-\\frac1F$.<br><br>$\\frac1F=\\frac1{12}-\\frac1{30}=\\frac{1}{20}$, $F=20$ სმ.<br><br>$R=2F=40$ სმ.<br><br><strong>პასუხი:</strong> ე) $40$ სმ",
    tags: [],
    area: "optics",
    topics: ["spherical-mirror"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }

];