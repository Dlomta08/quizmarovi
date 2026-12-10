const quizData = [

// Task 1
{intro:"ჩათვალეთ, რომ $g ≈ 10$ მ/წმ$^2$, $\\pi^2 ≈ 10$",
  question: "თუ ზამბარაზე უძრავად დაკიდებული ტვირთი ზამბარას $9$ სმ-ით ჭიმავს, მაშინ ტვირთის ვერტიკალური რხევების პერიოდია ($g \\approx 10$ მ/წმ$^{2}$, $\\pi^{2} \\approx 10$)",
  options: ["$0{,}3$ წმ", "$0{,}6$ წმ", "$1$ წმ", "$1{,}5$ წმ", "$2{,}25$ წმ"],
  correct: 1,
    solution: "წონასწორობაში $kx_0=mg$ ⇒ $\\frac mk=\\frac{x_0}{g}$.<br><br>$T=2\\pi\\sqrt{\\frac{x_0}{g}}=2\\pi\\sqrt{\\frac{0{,}09}{10}}=2\\pi\\cdot0{,}03\\sqrt{10}\\approx0{,}6$ წმ.<br><br><strong>პასუხი:</strong> ბ) $0{,}6$ წმ",
  tags: ["physics", "oscillations"],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 2
{
  question: "ჰორიზონტალურ ზამბარაზე მიმაგრებული სხეული გადაწიეს წონასწორობის მდებარეობიდან და გაათავისუფლეს. გათავისუფლებიდან რა დროის შემდეგ გაუტოლდება პირველად ერთმანეთს მერხევი სხეულის კინეტიკური და ზამბარის პოტენციური ენერგიები? რხევის პერიოდია $T$",
  options: ["$3T/4$", "$T/2$", "$2T/3$","$T/8$", "$T/4$"],
  correct: 3,
    solution: "ენერგიები ტოლია, როცა $\\frac{kx^2}{2}=\\frac12\\cdot\\frac{kA^2}{2}$ ⇒ $x=\\frac{A}{\\sqrt2}$.<br><br>$x=A\\cos\\omega t$ ⇒ $\\cos\\omega t=\\frac{1}{\\sqrt2}$ ⇒ $\\omega t=\\frac\\pi4$ ⇒ $t=\\frac T8$.<br><br><strong>პასუხი:</strong> დ) $T/8$",
  tags: ["physics", "energy"],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },

// Task 3
{
  question: "როდესაც ჰარმონიულად მერხევი სხეულის რხევის ციკლური სიხშირეა $10$ რად წმ$^{-1}$, ხოლო ამპლიტუდა $5$ სმ, მაშინ მისი მაქსიმალური სიჩქარეა",
  options: ["$2{,}5$ მ/წმ", "$0{,}2$ მ/წმ", "$0{,}25$ მ/წმ", "$0{,}4$ მ/წმ", "$0{,}5$ მ/წმ"],
  correct: 4,
    solution: "$v_{max}=\\omega A=10\\cdot0{,}05=0{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $0{,}5$ მ/წმ",
  tags: ["physics", "kinematics"],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 4
{
  question: "ჰარმონიულად მერხევი სისტემა გადის წონასწორობის მდებარეობას. ამ მომენტიდან რისი ტოლი იქნება მის მიერ ამპლიტუდის პირველი ნახევრის გავლის დროის შეფარდება მთლიანი ამპლიტუდის გავლის დროსთან?",
  options: ["$1/12$", "$1/8$", "$1/6$", "$1/4$", "$1/3$"],
  correct: 4,
    solution: "$x=A\\sin\\omega t$: $x=\\frac A2$, როცა $\\omega t=\\frac\\pi6$, ანუ $t_1=\\frac{T}{12}$; $x=A$, როცა $t_2=\\frac T4$.<br><br>$\\frac{t_1}{t_2}=\\frac13$.<br><br><strong>პასუხი:</strong> ე) $1/3$",
  tags: ["physics", "oscillations"],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 5
{
  question: "ჰარმონიულად მერხევი სხეულის რხევის ამპლიტუდაა $A$, ხოლო პერიოდი $T$. განსაზღვრეთ მისი გავლილი მანძილი $19T/12$ დროში, თუ საწყის მომენტში სხეული მაქსიმალურადაა გადახრილი.",
  options: ["$A(2+\\sqrt{3})/2$", "$5\\sqrt{2}A$",  "$A(14-\\sqrt{3})/2$", "$4A(3-\\sqrt{2})$", "$A(14-\\sqrt{2})/2$"],
  correct: 2,
    solution: "$\\frac{19T}{12}=T+\\frac T2+\\frac{T}{12}$. პირველ $\\frac{3T}{2}$-ში სხეული გადის $6A$-ს და საპირისპირო უკიდურეს წერტილში აღმოჩნდება.<br><br>შემდეგ $\\frac{T}{12}$-ში ($\\omega t=\\frac\\pi6$) უკიდურესი წერტილიდან გადის $A-A\\cos\\frac\\pi6=A\\left(1-\\frac{\\sqrt3}{2}\\right)$.<br><br>$s=6A+A-\\frac{\\sqrt3}{2}A=\\frac{A(14-\\sqrt3)}{2}$.<br><br><strong>პასუხი:</strong> გ) $A(14-\\sqrt{3})/2$",
  tags: ["physics", "distance"],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 6
{
  question: "ტივტივამ $10$ წამის განმავლობაში ტალღაზე $10$ რხევა შეასრულა, ხოლო მანძილი ტალღის მეზობელ თხემებს შორის $1{,}2$ მ-ია. იპოვეთ ტალღის გავრცელების სიჩქარე.",
  options: ["$0{,}6$ მ/წმ", "$1{,}2$ მ/წმ", "$2$ მ/წმ", "$2{,}4$ მ/წმ", "$3{,}6$ მ/წმ"],
  correct: 1,
    solution: "$\\nu=\\frac{10}{10}=1$ ჰც, $\\lambda=1{,}2$ მ ⇒ $v=\\lambda\\nu=1{,}2$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $1{,}2$ მ/წმ",
  tags: ["physics", "waves"],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 7
{
  question: "$l_{1}$ სიგრძის მათემატიკური ქანქარას რხევის პერიოდია $5$ წამი, $l_{2}$ სიგრძის მათემატიკური ქანქარას რხევის პერიოდი $12$ წამი. მაშინ $l_{1}+l_{2}$ სიგრძის მათემატიკური ქანქარას რხევის პერიოდია",
  options: ["$17$ წმ", "$13$ წმ", "$8{,}5$ წმ", "$7$ წმ", "$\\sqrt{60}$ წმ"],
  correct: 1,
    solution: "$T^2\\sim l$ ⇒ $T^2=T_1^2+T_2^2=25+144=169$ ⇒ $T=13$ წმ.<br><br><strong>პასუხი:</strong> ბ) $13$ წმ",
  tags: ["physics", "pendulum"],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 8
{image: "physics-quizzes/class-11/images/image..13.webp",
  question: "$L$ სიგრძის არაგამტარი ძაფით დამაგრებული $m$ მასის და $q>0$ მუხტის მქონე მცირე ზომის ბურთულა მოათავსეს $\\vec{E}$ დაძაბულობის ერთგვაროვან ელექტრულ ველში. სიმძიმის ძალა უგულებელყავით და განსაზღვრეთ ბურთულას მცირე რხევების პერიოდი",
  options: ["$2\\pi\\sqrt{\\frac{mL}{Eq}}$", "$2\\pi\\sqrt{\\frac{L}{Eq}}$", "$2\\pi m\\sqrt{\\frac{L}{Eq}}$", "$2\\pi\\sqrt{\\frac{EqL}{m}}$", "$2\\pi\\frac{mL}{Eq}$"],
  correct: 0,
    solution: "სიმძიმის როლს აქ ელექტრული ძალა $qE$ ასრულებს: „ეფექტური აჩქარება“ $a=\\frac{qE}{m}$.<br><br>$T=2\\pi\\sqrt{\\frac La}=2\\pi\\sqrt{\\frac{mL}{Eq}}$.<br><br><strong>პასუხი:</strong> ა) $2\\pi\\sqrt{\\frac{mL}{Eq}}$",
  tags: ["physics", "electric-field"],
    area: "oscillations",
    topics: ["pendulum","field-strength"],
    grade: 11,
    difficulty: 2,
    type: ["formula","diagram"],
    method: [],
    tagsReviewed: false
  },

// Task 9
{
  question: "ერთსა და იმავე დროში ერთი მათემატიკური ქანქარა ასრულებს $40$ რხევას, მეორე $20$ რხევას. განსაზღვრეთ პირველი ქანქარას სიგრძე, თუ მეორე ქანქარა პირველზე $30$ სმ-ით გრძელია.",
  options: ["$5$ სმ", "$10$ სმ", "$20$ სმ", "$30$ სმ", "$50$ სმ"],
  correct: 1,
    solution: "$T_2=2T_1$ ⇒ $l_2=4l_1$; $l_2-l_1=3l_1=30$ სმ ⇒ $l_1=10$ სმ.<br><br><strong>პასუხი:</strong> ბ) $10$ სმ",
  tags: ["physics", "pendulum"],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

// Task 10
{
  question: "ზამბარიანი ქანქარას რხევის ამპლიტუდაა $10$ სმ, მასზე მიმაგრებული $0{,}5$ კგ მასის სხეულის სიჩქარის მაქსიმალური მნიშვნელობა კი $2$ მ/წმ. განსაზღვრეთ ზამბარის სიხისტე",
  options: ["$50$ ნ/მ", "$100$ ნ/მ", "$200$ ნ/მ", "$150$ ნ/მ", "$250$ ნ/მ"],
  correct: 2,
    solution: "$\\omega=\\frac{v_{max}}{A}=\\frac{2}{0{,}1}=20$ რად/წმ; $k=m\\omega^2=0{,}5\\cdot400=200$ ნ/მ.<br><br><strong>პასუხი:</strong> გ) $200$ ნ/მ",
  tags: ["physics", "spring"],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 11
{
  question: "გემიდან ზღვის ფსკერისკენ გაშვებული ბგერა ფსკერიდან არეკვლის შემდეგ კვლავ გემზე მიიღეს. რა სიღრმეზეა ფსკერი, თუ ბგერის სიჩქარე წყალში $1500$ მ/წმ-ია. ბგერის გაშვებას და მიღებას შორის $0{,}4$ წმ დრო გავიდა.",
  options: ["$240$ მ", "$270$ მ", "$300$ მ", "$600$ მ", "$750$ მ"],
  correct: 2,
    solution: "ბგერა ორმაგ მანძილს გადის: $h=\\frac{vt}{2}=\\frac{1500\\cdot0{,}4}{2}=300$ მ.<br><br><strong>პასუხი:</strong> გ) $300$ მ",
  tags: ["physics", "sound"],
    area: "oscillations",
    topics: ["sound"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 12
{
  question: "გამოთვალეთ მანძილი ტალღის იმ ორ უახლოვეს წერტილს შორის, რომლებშიც ფაზათა სხვაობაა $\\pi/4$. ტალღის სიგრძეა $10$ სმ.",
  options: ["$1{,}25$ სმ", "$2{,}5$ სმ", "$5$ სმ", "$7{,}5$ სმ", "$10$ სმ"],
  correct: 0,
    solution: "$\\Delta\\varphi=\\frac{2\\pi\\Delta x}{\\lambda}$ ⇒ $\\Delta x=\\frac{\\lambda}{8}=1{,}25$ სმ.<br><br><strong>პასუხი:</strong> ა) $1{,}25$ სმ",
  tags: ["physics", "waves"],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 13
{image: "physics-quizzes/class-11/images/image..14.webp",
  question: "გლუვ ჰორიზონტალურ ზედაპირზე მდებარე $m$ მასის ძელაკი $K_{1}$ და $K_{2}$ სიხისტის ზამბარებით მიმაგრებულია კედლებთან. წონასწორობის მდებარეობაში ზამბარები დეფორმირებული არ არის. მაშინ ძელაკის რხევის პერიოდია:",
  options: ["$2\\pi\\sqrt{\\frac{m(K_{1}+K_{2})}{K_{1}K_{2}}}$", "$2\\pi\\sqrt{\\frac{m}{K_{1}-K_{2}}}$", "$\\frac{2\\pi\\sqrt{K_{1}K_{2}}}{(K_{1}+k_{2})^{2}}$", "$2\\pi\\sqrt{\\frac{mK_{1}K_{2}}{K_{1}+K_{2}}}$", "$2\\pi\\sqrt{\\frac{m}{K_{1}+K_{2}}}$"],
  correct: 4,
    solution: "$x$-ით გადაწევისას ერთი ზამბარა იჭიმება, მეორე იკუმშება — ორივე ძალა წონასწორობისკენაა: $F=-(K_1+K_2)x$.<br><br>$T=2\\pi\\sqrt{\\frac{m}{K_1+K_2}}$.<br><br><strong>პასუხი:</strong> ე) $2\\pi\\sqrt{\\frac{m}{K_{1}+K_{2}}}$",
  tags: ["physics", "springs"],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["formula","diagram"],
    method: [],
    tagsReviewed: false
  },
// Task 14
{image: "physics-quizzes/class-11/images/image..15.webp",
  question: "სურათზე მოცემულია მაგიდის გლუვ ჰორიზონტალურ ზედაპირზე ჰარმონიულად მერხევი, $640$ გ მასის სხეულის კოორდინატის დროზე დამოკიდებულების გრაფიკი. სხეული მიბმულია ერთი ბოლოთი დამაგრებულ ჰორიზონტალურ ზამბარაზე <br><br> ა) განსაზღვრეთ ზამბარის სიხისტე <br><br> ბ) განსაზღვრეთ სხეულის მაქსიმალური სიჩქარე <br><br> გ) განსაზღვრეთ სისტემის სრული ენერგია <br><br> დ) განსაზღვრეთ სხეულის მიერ $4$ წამში გავლილი მანძილი",
  options: [],
  correct: [],
    solution: "გრაფიკიდან: $A=4$ სმ, $T=0{,}8$ წმ.<br><br>ა) $k=m\\frac{4\\pi^2}{T^2}=0{,}64\\cdot\\frac{40}{0{,}64}=40$ ნ/მ.<br><br>ბ) $v_{max}=\\frac{2\\pi}{T}A=\\frac{2\\pi}{0{,}8}\\cdot0{,}04=0{,}1\\pi\\approx0{,}31$ მ/წმ.<br><br>გ) $E=\\frac{kA^2}{2}=\\frac{40\\cdot0{,}0016}{2}=0{,}032$ ჯ.<br><br>დ) $4$ წმ $=5T$; ერთ პერიოდში $4A$: $s=20A=80$ სმ.<br><br><strong>პასუხი:</strong> ა) $40$ ნ/მ; ბ) $\\approx0{,}31$ მ/წმ; გ) $0{,}032$ ჯ; დ) $0{,}8$ მ.",
  tags: ["physics", "graph-analysis", "mechanics"],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },

// Task 15
{
  question: "$90$ სმ სიგრძის ძაფზე დაკიდებული მცირე ზომის ბურთულა ასრულებს ჰარმონიულ რხევებს, რომლის ამპლიტუდაა $5$ სმ. დროის ათვლა დაიწყეთ იმ მომენტიდან, როცა გადახრის კუთხე მაქსიმალურია <br><br> ა) რას უდრის ქანქარას რხევის პერიოდი? <br><br> ბ) რას უდრის ქანქარას რხევის ციკლური სიხშირე? <br><br> გ) დაწერეთ ბურთულას კოორდინატის დროზე დამოკიდებულების ფორმულა <br><br> დ) დაწერეთ ბურთულას სიჩქარის გეგმილის დროზე დამოკიდებულების ფორმულა",
  options: [],
  correct: [],
    solution: "ა) $T=2\\pi\\sqrt{\\frac lg}=2\\pi\\sqrt{0{,}09}=0{,}6\\pi\\approx1{,}9$ წმ.<br><br>ბ) $\\omega=\\sqrt{\\frac gl}=\\sqrt{\\frac{10}{0{,}9}}=\\frac{10}{3}$ რად/წმ.<br><br>გ) დასაწყისში გადახრა მაქსიმალურია: $x=0{,}05\\cos\\frac{10t}{3}$ (მ).<br><br>დ) $v_x=-\\omega A\\sin\\omega t=-\\frac16\\sin\\frac{10t}{3}$ (მ/წმ).<br><br><strong>პასუხი:</strong> ა) $\\approx1{,}9$ წმ; ბ) $\\frac{10}{3}$ რად/წმ; გ) $x=0{,}05\\cos\\frac{10t}{3}$; დ) $v_x=-\\frac16\\sin\\frac{10t}{3}$.",
  tags: ["physics", "pendulum", "equations-of-motion"],
    area: "oscillations",
    topics: ["pendulum","osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 16
{image: "physics-quizzes/class-11/images/image..16.webp",
  question: "$m$ მასის ერთგვაროვანი ფიცარი დევს ურთიერთსაწინააღმდეგო მიმართულებით დიდი სისწრაფით მბრუნავ ორ ლილვზე. ლილვების ცენტრებს შორის მანძილია $L$, ხოლო ლილვებსა და ფიცარს შორის სრიალის ხახუნის კოეფიციენტია $\\mu$. განსაზღვრეთ ფიცრის გრძივი რხევების პერიოდი. ჩათვალეთ, რომ $g \\approx 10$ მ/წმ$^{2}$, $\\pi^{2} \\approx 10$.",
  options: [],
  correct: [],
    solution: "ლილვების ზედა წერტილები ერთმანეთისკენ მოძრაობს, ამიტომ ხახუნის ძალები ფიცარს ცენტრისკენ მიმართავს.<br><br>ფიცრის ცენტრი $x$-ით გადავწიოთ: მომენტების წესით $N_{1,2}=mg\\frac{\\frac L2\\mp x}{L}$.<br><br>შედეგი ძალა: $F=\\mu(N_1-N_2)=-\\frac{2\\mu mg}{L}x$ — ჰარმონიული რხევა, $\\omega^2=\\frac{2\\mu g}{L}$.<br><br>$T=2\\pi\\sqrt{\\frac{L}{2\\mu g}}=\\sqrt{\\frac{4\\pi^2L}{20\\mu}}=\\sqrt{\\frac{2L}{\\mu}}$ წმ ($L$ მეტრებში).<br><br><strong>პასუხი:</strong> $T=2\\pi\\sqrt{\\frac{L}{2\\mu g}}\\approx\\sqrt{\\frac{2L}{\\mu}}$ წმ.",
  tags: ["physics", "friction", "oscillations"],
    area: "oscillations",
    topics: ["spring-pendulum","friction","equilibrium"],
    grade: 11,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  }
]