const quizData = [

  //1
  {
    question: "საათის წამების ისარმა $1200$ სრული ბრუნი შეასრულა. რამდენი ბრუნი შეასრულა ამ საათის წუთების ისარმა იმავე დროში?",
    options: ["$20$", "$60$", "$120$", "$180$", "$240$"],
    correct: 0,
    solution: "წამების ისარი ერთ ბრუნს $1$ წთ-ში აკეთებს: $1200$ ბრუნი $=1200$ წთ $=20$ სთ. წუთების ისარი საათში ერთ ბრუნს აკეთებს — $20$ ბრუნი.<br><br><strong>პასუხი:</strong> ა) $20$",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //2
  {
    question: "ველოსიპედის ბორბლის რადიუსია $0{,}4$ მ. განსაზღვრეთ ველოსიპედის სიჩქარე, თუ ბორბალი ბრუნავს მუდმივი $6$ რად/წმ კუთხური სიჩქარით.",
    options: ["$4{,}8\\pi$ მ/წმ", "$2{,}4\\pi$ მ/წმ", "$4{,}8$ მ/წმ", "$2{,}4$ მ/წმ", "$1{,}2$ მ/წმ"],
    correct: 3,
    solution: "$v=\\omega R=6\\cdot0{,}4=2{,}4$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $2{,}4$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //3
  {
    question: "ლიფტი თანაბრად მოძრაობს ზევით $1{,}5$ მ/წმ სიჩქარით. მის იატაკზე $180$ სმ სიმაღლიდან ვარდება სხეული ლიფტის მიმართ უსაწყისო სიჩქარით. რა მანძილს გაივლის ლიფტი სხეულის ვარდნის დროში?",
    options: ["$1{,}2$ მ", "$0{,}9$ მ", "$0{,}8$ მ", "$0{,}6$ მ", "$0{,}4$ მ"],
    correct: 1,
    solution: "ლიფტის სისტემაში სხეული თავისუფლად ვარდება: $t=\\sqrt{\\frac{2h}{g}}=\\sqrt{\\frac{3{,}6}{10}}=0{,}6$ წმ.<br><br>ლიფტი გაივლის $1{,}5\\cdot0{,}6=0{,}9$ მ.<br><br><strong>პასუხი:</strong> ბ) $0{,}9$ მ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall","relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },

  //4
  {
    question: "სახლის აივნიდან $10$ მ/წმ სიჩქარით ვერტიკალურად ზევით ასროლილმა სხეულმა დედამიწაზე დაცემამდე გაიარა $40$ მ. რა სიმაღლეზეა ეს აივანი?",
    options: ["$20$ მ", "$45$ მ", "$40$ მ", "$35$ მ", "$30$ მ"],
    correct: 4,
    solution: "ზევით ასვლის სიმაღლე $\\frac{v_0^2}{2g}=5$ მ; სხეული $5$ მ-ს ადის, შემდეგ $5+h$-ს ეშვება.<br><br>$10+h=40$ ⇒ $h=30$ მ.<br><br><strong>პასუხი:</strong> ე) $30$ მ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //5
  {
    question: "თავდაპირველად უძრავმა სხეულმა დაიწყო თანაბარაჩქარებული მოძრაობა. მოძრაობის დაწყებიდან $6$ წმ-ში მისი საშუალო სიჩქარეა $12$ მ/წმ. იპოვეთ სხეულის აჩქარება.",
    options: ["$1{,}5$ მ/წმ$^2$", "$2$ მ/წმ$^2$", "$2{,}5$ მ/წმ$^2$", "$4$ მ/წმ$^2$", "$4{,}5$ მ/წმ$^2$"],
    correct: 3,
    solution: "$v_{საშ}=\\frac{at}{2}$ ⇒ $a=\\frac{2\\cdot12}{6}=4$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> დ) $4$ მ/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel","average-speed"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //6
  {
    question: "პარალელურ ლიანდაგებზე შემხვედრი მიმართულებით მოძრაობს ორი მატარებელი, $54$ კმ/სთ და $90$ კმ/სთ სიჩქარებით. მატარებლებმა ერთმანეთს $18$ წამში ჩაუარეს. რა სიგრძისაა მეორე მატარებელი, თუ პირველი მატარებლის სიგრძეა $590$ მ.",
    options: ["$100$ მ", "$120$ მ", "$130$ მ", "$140$ მ", "$150$ მ"],
    correct: 2,
    solution: "ფარდობითი სიჩქარე $15+25=40$ მ/წმ ⇒ $l_1+l_2=40\\cdot18=720$ მ ⇒ $l_2=130$ მ.<br><br><strong>პასუხი:</strong> გ) $130$ მ",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["frame-change"],
    tagsReviewed: false
  },

  //7
  {
    question: "სხეული დედამიწიდან ვერტიკალურად აისროლეს $40$ მ/წმ საწყისი სიჩქარით. რა დროის განმავლობაში იმყოფებოდა ის $35$ მ-ზე ზემოთ?",
    options: ["$6$ წმ", "$5$ წმ", "$4$ წმ", "$7$ წმ", "$8$ წმ"],
    correct: 0,
    solution: "$35=40t-5t^2$ ⇒ $t^2-8t+7=0$ ⇒ $t_1=1$ წმ, $t_2=7$ წმ.<br><br>$35$ მ-ზე ზემოთ: $7-1=6$ წმ.<br><br><strong>პასუხი:</strong> ა) $6$ წმ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //8
  {
    question: "თავდაპირველად უძრავმა ნივთიერმა წერტილმა $0{,}5$ რად/წმ$^2$ კუთხური აჩქარებით დაიწყო $0{,}1$ მ რადიუსის წრეწირზე ბრუნვა. განსაზღვრეთ ნივთიერი წერტილის ცენტრისკენული აჩქარება ბრუნვის დაწყებიდან $10$ წამის შემდეგ.",
    options: ["$1{,}5$ მ/წმ$^2$", "$2$ მ/წმ$^2$", "$2{,}5$ მ/წმ$^2$", "$4$ მ/წმ$^2$", "$4{,}5$ მ/წმ$^2$"],
    correct: 2,
    solution: "$\\omega=\\varepsilon t=0{,}5\\cdot10=5$ რად/წმ; $a_ც=\\omega^2R=25\\cdot0{,}1=2{,}5$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> გ) $2{,}5$ მ/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //9
  {
    image: "physics-quizzes/class-9/images/image12.webp",
    question: "მოცემულია სხეულის სიჩქარის მოდულის დროზე დამოკიდებულების გრაფიკი. გრაფიკის მიხედვით დაადგინეთ რა მანძილი გაიარა სხეულმა მოძრაობის დაწყებიდან $7$ წამის განმავლობაში.",
    options: ["$26$ მ", "$28$ მ", "$32$ მ", "$33$ მ", "$42$ მ"],
    correct: 2,
    solution: "გზა გრაფიკის ქვეშ ფართობია. $0$–$2$ წმ: $\\frac{6\\cdot2}{2}=6$ მ; $2$–$5$ წმ: $6\\cdot3=18$ მ.<br><br>$5$–$7$ წმ: სიჩქარე $2$ მ/წმ$^2$-ით მცირდება, $7$ წმ-ზე $2$ მ/წმ-ია: $\\frac{6+2}{2}\\cdot2=8$ მ.<br><br>$s=6+18+8=32$ მ.<br><br><strong>პასუხი:</strong> გ) $32$ მ",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },

  //10
  {
    question: "დედამიწიდან $20$ მ სიმაღლეზე ფანჯრიდან ბიჭმა ბურთი ჰორიზონტალურად გაისროლა. რა საწყისი სიჩქარით გაისროლა ბიჭმა ბურთი, თუ ის დედამიწაზე სახლიდან $6$ მ-ის დაშორებით დაეცა?",
    options: ["$3$ მ/წმ", "$3{,}5$ მ/წმ", "$4$ მ/წმ", "$4{,}5$ მ/წმ", "$5$ მ/წმ"],
    correct: 0,
    solution: "$t=\\sqrt{\\frac{2h}{g}}=2$ წმ; $v_0=\\frac{6}{2}=3$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $3$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["horizontal-launch"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //11
  {
    question: "$7{,}2$ მ სიმაღლის ციცაბო კლდიდან ბიჭი გადახტა ჰორიზონტალურად მიმართული $5$ მ/წმ სიჩქარით და წყალში ჩახტა. განსაზღვრეთ ბიჭის სიჩქარის მოდული წყლის ზედაპირთან შეხების მომენტში.",
    options: ["$8$ მ/წმ", "$9$ მ/წმ", "$10$ მ/წმ", "$13$ მ/წმ", "$15$ მ/წმ"],
    correct: 3,
    solution: "$v_y=\\sqrt{2gh}=\\sqrt{144}=12$ მ/წმ; $v=\\sqrt{5^2+12^2}=13$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $13$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["horizontal-launch"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //12
  {
    question: "ურიკამ მუდმივი ძალის მოქმედებით დაიწყო მოძრაობა და გარკვეულ დროში $50$ სმ გაიარა. როდესაც ურიკაზე დადეს $300$ გ მასის ტვირთი, ურიკამ უსაწყისო სიჩქარით იმავე ძალის მოქმედებით იმავე დროში $20$ სმ მანძილი გაიარა. იპოვეთ ურიკის მასა. ხახუნი უმნიშვნელოა.",
    options: ["$200$ გ", "$250$ გ", "$300$ გ", "$350$ გ", "$400$ გ"],
    correct: 0,
    solution: "ერთსა და იმავე დროში $s=\\frac{at^2}{2}\\sim a=\\frac Fm$ ⇒ $\\frac{m+0{,}3}{m}=\\frac{50}{20}$ ⇒ $m=0{,}2$ კგ.<br><br><strong>პასუხი:</strong> ა) $200$ გ",
    tags: [],
    area: "mechanics",
    topics: ["newton-2","uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  //13
  {
    question: "$1$ კგ მასის თავდაპირველად უძრავ სხეულზე მოქმედებას იწყებს $1$ ნ ძალა, ჯერ $10$ წამის განმავლობაში ერთი მიმართულებით, ხოლო შემდეგ, $6$ წამის განმავლობაში საწინააღმდეგო მიმართულებით. განსაზღვრეთ სხეულის გადაადგილება ამ დროში.",
    options: ["$100$ მ", "$92$ მ", "$84$ მ", "$76$ მ", "$68$ მ"],
    correct: 1,
    solution: "$a=1$ მ/წმ$^2$. პირველ $10$ წმ-ში: $s_1=50$ მ, $v=10$ მ/წმ.<br><br>შემდეგ აჩქარება $-1$: $s_2=10\\cdot6-\\frac{36}{2}=42$ მ (სხეული ჯერ არ შემობრუნებულა).<br><br>$s=50+42=92$ მ.<br><br><strong>პასუხი:</strong> ბ) $92$ მ",
    tags: [],
    area: "mechanics",
    topics: ["newton-2","uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //14
  {
    question: "მანქანამ მთელი გზა გაიარა $80$ კმ/სთ საშუალო სიჩქარით. გზის პირველი მეოთხედი მისი სიჩქარე იყო $120$ კმ/სთ. განსაზღვრეთ მანქანის საშუალო სიჩქარე გზის დანარჩენ ნაწილზე.",
    options: ["$76$ კმ/სთ", "$74$ კმ/სთ", "$72$ კმ/სთ", "$64$ კმ/სთ", "$56$ კმ/სთ"],
    correct: 2,
    solution: "$t=\\frac{L}{80}$, პირველ მეოთხედზე $\\frac{L}{480}$; დანარჩენზე $\\frac{L}{80}-\\frac{L}{480}=\\frac{L}{96}$.<br><br>$v=\\frac{3L/4}{L/96}=72$ კმ/სთ.<br><br><strong>პასუხი:</strong> გ) $72$ კმ/სთ",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //15
  {
    question: "წრეწირზე მუდმივი კუთხური აჩქარებით მბრუნავი ნივთიერი წერტილის კუთხური სიჩქარე $5$ წმ-ში გაიზარდა $3{,}5$ რად/წმ-დან $5{,}5$ რად/წმ-მდე. განსაზღვრეთ კუთხური აჩქარება.",
    options: ["$1$ რად/წმ$^2$", "$0{,}8$ რად/წმ$^2$", "$0{,}6$ რად/წმ$^2$", "$0{,}4$ რად/წმ$^2$", "$0{,}2$ რად/წმ$^2$"],
    correct: 3,
    solution: "$\\varepsilon=\\frac{\\Delta\\omega}{t}=\\frac{2}{5}=0{,}4$ რად/წმ$^2$.<br><br><strong>პასუხი:</strong> დ) $0{,}4$ რად/წმ$^2$",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //16
  {
    question: "$m$ და $9m$ მასის ნივთიერ წერტილებს შორის მანძილია $10$ მ. პირველი ნივთიერი წერტილიდან რა მანძილზე უნდა მოვათავსოთ მესამე ნივთიერი წერტილი, რომ მასზე მოქმედი ამ ორი სხეულის გრავიტაციული მიზიდულობის ძალების ტოლქმედი $0$ იყოს?",
    options: ["$1{,}2$ მ", "$1{,}6$ მ", "$1{,}8$ მ", "$2$ მ", "$2{,}5$ მ"],
    correct: 4,
    solution: "$\\frac{Gm}{x^2}=\\frac{9Gm}{(10-x)^2}$ ⇒ $10-x=3x$ ⇒ $x=2{,}5$ მ.<br><br><strong>პასუხი:</strong> ე) $2{,}5$ მ",
    tags: [],
    area: "mechanics",
    topics: ["universal-gravitation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //17
  {
    question: "სხეულმა დაიწყო თავისუფალი ვარდნა საწყისი სიჩქარის გარეშე. ტრაექტორიის $A$ წერტილში მისი სიჩქარე იყო $20$ მ/წმ, ტრაექტორიის $B$ წერტილში კი $50$ მ/წმ. განსაზღვრეთ $AB$ მონაკვეთის გავლის დრო. ჰაერის წინააღმდეგობას ნუ გაითვალისწინებთ.",
    options: ["$1$ წმ", "$1{,}5$ წმ", "$2$ წმ", "$3$ წმ", "$4{,}5$ წმ"],
    correct: 3,
    solution: "$t=\\frac{v_B-v_A}{g}=\\frac{30}{10}=3$ წმ.<br><br><strong>პასუხი:</strong> დ) $3$ წმ",
    tags: [],
    area: "mechanics",
    topics: ["free-fall"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //18
  {
    question: "ვერტმფრენი აფრინდა ვერტიკალურად ზევით $4$ კმ სიმაღლეზე და შემდეგ $3$ კმ აღმოსავლეთით იფრინა. განსაზღვრეთ მანძილი ვერტმფრენსა და აფრენის წერტილს შორის.",
    options: ["$5$ კმ", "$4$ კმ", "$47$ კმ", "$23$ კმ", "$3$ კმ"],
    correct: 0,
    solution: "$s=\\sqrt{4^2+3^2}=5$ კმ.<br><br><strong>პასუხი:</strong> ა) $5$ კმ",
    tags: [],
    area: "mechanics",
    topics: ["vector-ops"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //19
  {
    question: "$x$ ღერძზე მოძრავი სხეულის კოორდინატი დროზე შემდეგნაირადაა დამოკიდებული $x = 9 - 6t + t^2$. (სიდიდეები იზომება $SI$-ში) იპოვეთ იმ წერტილის კოორდინატი, რომელშიც შეიცვალა სხეულის მოძრაობის მიმართულება.",
    options: ["$-6$", "$-5$", "$0$", "$3$", "$4$"],
    correct: 2,
    solution: "$v_x=-6+2t=0$ ⇒ $t=3$ წმ; $x=9-18+9=0$.<br><br><strong>პასუხი:</strong> გ) $0$",
    tags: [],
    area: "mechanics",
    topics: ["uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //20
  {
    question: "საათის წუთების მაჩვენებელი ისარი $1{,}5$-ჯერ გრძელია საათების მაჩვენებელ ისარზე. რამდენჯერ გაიზრდება წუთების მაჩვენებელი ისრის ბოლო წერტილის წირითი სიჩქარის შეფარდება საათის მაჩვენებელი ისრის ბოლო წერტილის წირით სიჩქარესთან, თუ ისე შევცვლით ისრების ზომებს, რომ წუთების მაჩვენებელი ისარი $3$-ჯერ გრძელი აღმოჩნდება საათის მაჩვენებელ ისარზე?",
    options: ["$3$-ჯერ", "$2$-ჯერ", "$4$-ჯერ", "$7$-ჯერ", "$12$-ჯერ"],
    correct: 1,
    solution: "ისრების კუთხური სიჩქარეები არ იცვლება, ამიტომ $\\frac{v_წ}{v_ს}=\\frac{\\omega_წ}{\\omega_ს}\\cdot\\frac{l_წ}{l_ს}$ სიგრძეთა შეფარდების პროპორციულია.<br><br>შეფარდება $1{,}5$-დან $3$-მდე, ანუ $2$-ჯერ გაიზარდა.<br><br><strong>პასუხი:</strong> ბ) $2$-ჯერ",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  //21
  {
    question: "ჰორიზონტისადმი $45^\\circ$ კუთხით გაისროლეს სხეული. რა მაქსიმალურ სიმაღლეზე ავიდა სხეული, თუ ფრენის სიშორეა $48$ მ?",
    options: ["$24$ მ", "$20$ მ", "$18$ მ", "$16$ მ", "$12$ მ"],
    correct: 4,
    solution: "$L=\\frac{v_0^2\\sin2\\alpha}{g}=\\frac{v_0^2}{g}$, $H=\\frac{v_0^2\\sin^2\\alpha}{2g}=\\frac{v_0^2}{4g}$ ⇒ $H=\\frac L4=12$ მ.<br><br><strong>პასუხი:</strong> ე) $12$ მ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //22
  {
    taskCount: 4,
    task:"ჰორიზონტისადმი გარკვეული კუთხით $40$ მ/წმ სიჩქარით გაისროლეს სხეული, რომელიც გასროლის წერტილიდან იმავე დონეზე დაეცა $80\\sqrt{3}$ მ მანძილზე. (ჰაერის წინაარმდეგობა არ გაითვალისწინოთ. თავისუფალი ვარდნის აჩქარება $g=10$მ/წმ$^2$). მოცემული პირობის მიხედვით უპასუხეთ $22$-დან $25$-ის ჩათვლით დასმულ კითხვებს.",
    question: "ჰორიზონტისადმი რა კუთხითაა გასროლილი სხეული?",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "არც ერთი პასუხი არ არის სწორი"],
    correct: [0, 2],
    solution: "$L=\\frac{v_0^2\\sin2\\alpha}{g}$ ⇒ $\\sin2\\alpha=\\frac{80\\sqrt3\\cdot10}{1600}=\\frac{\\sqrt3}{2}$ ⇒ $2\\alpha=60^\\circ$ ან $120^\\circ$.<br><br>ერთსა და იმავე მანძილზე სხეული ორი კუთხით შეიძლება დაეცეს: $\\alpha=30^\\circ$ ან $60^\\circ$ — ორივე ჩაითვალა.<br><br><strong>პასუხი:</strong> ა) $30^\\circ$ ან გ) $60^\\circ$",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //23
  {
    question: "გასროლიდან რა დროში დაეცა სხეული იმავე დონეზე?",
    options: ["$2$ წმ", "$2{,}5$ წმ", "$6$ წმ", "$3{,}5$ წმ", "$4$ წმ"],
    correct: 4,
    solution: "$t=\\frac{2v_0\\sin\\alpha}{g}=\\frac{2\\cdot40\\cdot0{,}5}{10}=4$ წმ.<br><br><strong>პასუხი:</strong> ე) $4$ წმ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //24
  {
    question: "რა მაქსიმალურ სიმაღლეს მიაღწია სხეულმა?",
    options: ["$80$ მ", "$20$ მ", "$40$ მ", "$60$ მ", "$30$ მ"],
    correct: [1, 3],
    solution: "$H=\\frac{(v_0\\sin\\alpha)^2}{2g}$.<br><br>$\\alpha=30^\\circ$-ისას $H=\\frac{20^2}{20}=20$ მ; $\\alpha=60^\\circ$-ისას $H=\\frac{(20\\sqrt3)^2}{20}=60$ მ.<br><br>გასროლის კუთხე ორნაირი შეიძლება იყოს (იხ. $22$-ე კითხვა), ამიტომ ორივე ჩაითვალა.<br><br><strong>პასუხი:</strong> ბ) $20$ მ ან დ) $60$ მ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  //25
  {
    question: "რა სიმაღლეზე იქნება სხეული გასროლიდან $3$ წმ-ში?",
    options: ["$35$ მ", "$25$ მ", "$45$ მ", "$15$ მ", "$70$ მ"],
    correct: 3,
    solution: "$y=v_0\\sin\\alpha\\cdot t-\\frac{gt^2}{2}=20\\cdot3-45=15$ მ.<br><br><strong>პასუხი:</strong> დ) $15$ მ",
    tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }

];
