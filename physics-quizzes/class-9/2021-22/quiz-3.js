const quizData = [

// Task 1
{
  question: "სხეული აისროლეს ვერტიკალურად ზევით. მან მიაღწია მაქსიმალურ სიმაღლეს და ასროლის წერტილში დაბრუნდა. თუ ჰაერის წინაღობას ვითვალისწინებთ, ზევით მოძრაობის დრო $t_{1}$-ია მეტი, თუ ვარდნის დრო $t_{2}$?",
 options: ["$t_1=t_2$", "$t_1>t_2$", "$t_1<t_2$", "$t_1\\geq t_2$", "არცერთი პასუხი არ არის სწორი"],

 correct: 2,
    solution: "ზევით მოძრაობისას წინააღმდეგობა და სიმძიმე ერთი მიმართულებისაა: $a_1>g$; ვარდნისას საპირისპიროა: $a_2<g$.<br><br>ერთსა და იმავე სიმაღლეზე $h=\\frac{at^2}{2}$ ⇒ მეტი აჩქარებისას დრო ნაკლებია: $t_1<t_2$.<br><br><strong>პასუხი:</strong> გ) $t_1<t_2$",
  tags: [],
    area: "mechanics",
    topics: ["free-fall","newton-2"],
    grade: 9,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 2
{
  question: "$12$ სმ სიგრძის $120$ ნ/მ სიხისტის ზამბარა ისე გადაჭრეს, რომ მიიღეს $8$ სმ და $4$ სმ სიგრძის ორი ზამბარა. მიღებული ზამბარების სიხისტეები იქნება",
  options: ["$180$ ნ/მ და $360$ ნ/მ", "$80$ ნ/მ და $40$ ნ/მ", "$70$ ნ/მ და $50$ ნ/მ", "$30$ ნ/მ და $90$ ნ/მ", "$100$ ნ/მ და $20$ ნ/მ"],
  correct: 0,
    solution: "ზამბარის სიხისტე სიგრძის უკუპროპორციულია: $kl=const$.<br><br>$k_1=\\frac{120\\cdot12}{8}=180$ ნ/მ, $k_2=\\frac{120\\cdot12}{4}=360$ ნ/მ.<br><br><strong>პასუხი:</strong> ა) $180$ ნ/მ და $360$ ნ/მ",
  tags: [],
    area: "mechanics",
    topics: ["elastic-force"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 3
{
  question: "თვითმფრინავის საჰაერო ხრახნის ბრუნვის სიხშირეა $1500$ ბრ/წთ. რამდენ ბრუნს აკეთებს ხრახნი $90$ კმ მანძილზე, თუ ფრენის სიჩქარეა $300$ კმ/სთ",
  options: ["$9000$", "$12000$", "$18000$", "$27000$", "$30000$"],
   correct: 3,
    solution: "ფრენის დრო $\\frac{90}{300}=0{,}3$ სთ $=18$ წთ; ბრუნები: $1500\\cdot18=27000$.<br><br><strong>პასუხი:</strong> დ) $27000$",
  tags: [],
    area: "mechanics",
    topics: ["circular-uniform","uniform-motion"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 4
{
  question: "იპოვეთ მატარებლის ცენტრისკენული აჩქარება, თუ იგი $500$ მ რადიუსის რკალზე $15$ მ/წმ სიჩქარით მოძრაობს",
  options: ["$1{,}5$ მ/წმ$^2$", "$7{,}5$ მ/წმ$^2$", "$2{,}5$ მ/წმ$^2$", "$0{,}85$ მ/წმ$^2$", "$0{,}45$ მ/წმ$^2$"],
  correct: 4,
    solution: "$a=\\frac{v^2}{R}=\\frac{225}{500}=0{,}45$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ე) $0{,}45$ მ/წმ$^2$",
  tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 5
{
  question: "თანამგზავრი ბრუნავს დედამიწის გარშემო $4R$ რადიუსის წრიულ ორბიტაზე. $g$ არის თავისუფალი ვარდნის აჩქარება დედამიწის ზედაპირზე, $R$ დედამიწის რადიუსი. მაშინ მისი ბრუნვის პერიოდი იქნება:",
 options: ["$16\\pi\\sqrt{\\frac{R}{g}}$", "$2\\pi\\sqrt{\\frac{R}{g}}$", "$\\pi\\sqrt{\\frac{R}{g}}$", "$\\sqrt{\\frac{R}{g}}$", "$4\\sqrt{\\frac{R}{g}}$"],

correct: 0,
    solution: "$\\frac{GM}{r^2}=\\frac{4\\pi^2r}{T^2}$, $GM=gR^2$, $r=4R$.<br><br>$T=2\\pi\\sqrt{\\frac{r^3}{gR^2}}=2\\pi\\sqrt{\\frac{64R}{g}}=16\\pi\\sqrt{\\frac Rg}$.<br><br><strong>პასუხი:</strong> ა) $16\\pi\\sqrt{\\frac{R}{g}}$",
  tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
// Task 6
{
  question: "თანამგზავრი ბრუნავს დედამიწის გარშემო $4R$ რადიუსის წრიულ ორბიტაზე. $g$ არის თავისუფალი ვარდნის აჩქარება დედამიწის ზედაპირზე, $R$ დედამიწის რადიუსი. მაშინ მისი სიჩქარე იქნება:",
  options: ["$2\\pi\\sqrt{Rg}$", "$\\frac{1}{4}\\sqrt{\\frac{R}{g}}$", "$2\\sqrt{Rg}$", "$\\frac{1}{2}\\sqrt{Rg}$", "$\\sqrt{Rg}$"],

 correct: 3,
    solution: "$v=\\sqrt{\\frac{GM}{r}}=\\sqrt{\\frac{gR^2}{4R}}=\\frac12\\sqrt{gR}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{1}{2}\\sqrt{Rg}$",
  tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
// Task 7
{
  question: "$3{,}5$ ნ ძალის მოქმედებით დინამომეტრის ზამბარის სიგრძე $5{,}3$ სმ-ია, $2$ ნ ძალის მოქმედებით $4{,}1$ სმ. მაშინ არადეფორმირებული ზამბარის სიგრძე იქნება:",
  options: ["$1{,}5$ სმ", "$2$ სმ", "$2{,}5$ სმ", "$3{,}5$ სმ", "$3$ სმ"],
  correct: 2,
    solution: "$k=\\frac{3{,}5-2}{5{,}3-4{,}1}=1{,}25$ ნ/სმ; $l_0=4{,}1-\\frac{2}{1{,}25}=2{,}5$ სმ.<br><br><strong>პასუხი:</strong> გ) $2{,}5$ სმ",
  tags: [],
    area: "mechanics",
    topics: ["elastic-force"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 8
{
  question: "სხეული ქვევით $8$ მ/წმ$^2$ აჩქარებით მოძრავ საყრდენს აწვება $200$ ნ ძალით. რა ძალით დააწვება სხეული საყრდენს თუ საყრდენი იმოძრავებს ზევით მოდულით იმავე აჩქარებით. (თავისუფალი ვარდნის აჩქარება $g=10$ მ/წმ$^2$)",
  options: ["$200$ ნ", "$900$ ნ", "$1800$ ნ", "$1000$ ნ", "$1200$ ნ"],
  correct: 2,
    solution: "ქვევით აჩქარებისას $P=m(g-a)$ ⇒ $m=\\frac{200}{2}=100$ კგ.<br><br>ზევით აჩქარებისას $P=m(g+a)=100\\cdot18=1800$ ნ.<br><br><strong>პასუხი:</strong> გ) $1800$ ნ",
  tags: [],
    area: "mechanics",
    topics: ["weight","newton-2"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 9
{
  question: "დახრილ სიბრტყეზე, რომლის დახრის კუთხეა $30^{\\circ}$ უძრავად დევს $7$ კგ მასის სხეული. რისი ტოლი შეიძლება იყოს სხეულზე მოქმედი ხახუნის ძალა? ($g=10$ მ/წმ$^2$)",
  options: ["$15$ ნ", "$25$ ნ", "$55$ ნ", "$40$ ნ", "$35$ ნ"],
  correct: 4,
    solution: "სხეული უძრავია — უძრაობის ხახუნი სიმძიმის ძალის სიბრტყის გასწვრივ მდგენელს აწონასწორებს: $F=mg\\sin30^\\circ=35$ ნ.<br><br><strong>პასუხი:</strong> ე) $35$ ნ",
  tags: [],
    area: "mechanics",
    topics: ["friction","incline-dynamics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
// Task 10
{
  question: "სხეულმა წრეწირზე თანაბრად მოძრაობისას $2$ წთ-ში გააკეთა $1200$ ბრუნი. განსაზღვრეთ სხეულის ცენტრისკენული აჩქაების მოდულის ფარდობა მისი სიჩქარის მოდულთან.",
  options: ["$20\\pi$ წმ$^{-1}$", "$10\\pi$ წმ$^{-1}$", "$30\\pi$ წმ$^{-1}$", "$5\\pi$ წმ$^{-1}$", "$2\\pi$ წმ$^{-1}$"],
correct: 0,
    solution: "$\\frac av=\\omega=2\\pi\\nu=2\\pi\\cdot\\frac{1200}{120}=20\\pi$ წმ$^{-1}$.<br><br><strong>პასუხი:</strong> ა) $20\\pi$ წმ$^{-1}$",
  tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 11
{
  question: "ავტომობილი ჰორიზონტალურ სიბრტყეში მოძრაობს $100$ მ რადიუსის წრეწირზე თანაბრად, მაქსიმალურად დასაშვები სიჩქარით. ზედაპირსა და ბორბლებს შორის ხახუნის კოეფიციენტია $\\mu=0{,}1$. განსაზღვრეთ ავტომობილის ბრუნვის პერიოდი. ($g=10$ მ/წმ$^2$)",
 options: ["$15\\pi$ წმ", "$25\\pi$ წმ", "$\\pi$ წმ", "$20\\pi$ წმ", "$30\\pi$ წმ"],

correct: 3,
    solution: "ხახუნი ცენტრისკენულ ძალას ქმნის: $\\mu mg=\\frac{mv^2}{R}$ ⇒ $v=\\sqrt{\\mu gR}=10$ მ/წმ.<br><br>$T=\\frac{2\\pi R}{v}=20\\pi$ წმ.<br><br><strong>პასუხი:</strong> დ) $20\\pi$ წმ",
  tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 12
{
  question: "რისი ტოლი იქნება დედამიწის თანამგზავრის სიჩქარე, როდესაც ის ბრუნავს $3R$ რადიუსის წრიულ ორბიტაზე. ($R$-დედამიწის რადიუსია. $g$ - თავისუფალი ვარდნის აჩქარებაა დედამიწის ზედაპირზე).",
 options: ["$\\sqrt{gR}$", "$\\sqrt{\\frac{gR}{3}}$", "$\\sqrt{\\frac{gR}{5}}$", "$\\sqrt{\\frac{gR}{7}}$", "$\\sqrt{\\frac{gR}{2}}$"],

 correct: 1,
    solution: "$v=\\sqrt{\\frac{GM}{3R}}=\\sqrt{\\frac{gR}{3}}$.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt{\\frac{gR}{3}}$",
  tags: [],
    area: "mechanics",
    topics: ["satellites"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
// Task 13
{
  question: "განსაზღვრეთ ჰორიზონტისადმი $60^{\\circ}$ კუთხით $10$ მ/წმ სიჩქარით გასროლილი სხეულის სიჩქარის ჰორიზონტალური გეგმილი მაქსიმალური სიმაღლის მეოთხედზე.",
  options: ["$1$ მ/წმ", "$2{,}5$ მ/წმ", "$5$ მ/წმ", "$10$ მ/წმ", "$7$ მ/წმ"],
  correct: 2,
    solution: "ჰორიზონტალური მდგენელი ფრენისას არ იცვლება: $v_x=10\\cos60^\\circ=5$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $5$ მ/წმ",
  tags: [],
    area: "mechanics",
    topics: ["angled-launch"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 14
{
  question: "ა) დაწერეთ ჰუკის კანონი და დაახასიათეთ ფორმულაში შემავალი სიდიდეები <br><br> ბ) რა არის მექანიკური ძაბვა? <br><br> გ) რა არის ფარდობითი წაგრძელება? <br><br> დ) რა არის იუნგის მოდული?",
  options: [],
  correct: null,
    solution: "ა) $F_{დრ}=-kx$: დრეკადობის ძალა დეფორმაციის პროპორციულია და მის საწინააღმდეგოდაა მიმართული; $k$ — სიხისტე (ნ/მ), $x$ — წაგრძელება.<br><br>ბ) მექანიკური ძაბვა — დრეკადობის ძალის შეფარდება განივკვეთის ფართობთან: $\\sigma=\\frac FS$ (პა).<br><br>გ) ფარდობითი წაგრძელება — წაგრძელების შეფარდება საწყის სიგრძესთან: $\\varepsilon=\\frac{\\Delta l}{l_0}$.<br><br>დ) იუნგის მოდული — მასალის მახასიათებელი ჰუკის კანონში $\\sigma=E\\varepsilon$: $E=\\frac{\\sigma}{\\varepsilon}$ (პა).<br><br><strong>პასუხი:</strong> ა) $F=-kx$; ბ) $\\sigma=\\frac FS$; გ) $\\varepsilon=\\frac{\\Delta l}{l_0}$; დ) $E=\\frac\\sigma\\varepsilon$.",
  tags: [],
    area: "mechanics",
    topics: ["elastic-force","young-modulus"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 15
{
  question: "$50$ სმ სიმაღლის და $5$ მ სიგრძის დახრილ სიბრტყეზე $120$ კგ მასის სხეული თანაბრად აასრიალეს სიბრტყის პარალელური $250$ ნ ძალით. უპასუხეთ კითხვებს: <br><br> ა) რა სიბრტყის პარალელური ძალაა საჭირო იმისთვის, რომ ეს სხეული თანაბრად ჩაასრიალონ ამ სიბრტყეზე? <br><br> ბ) განსაზღვრეთ სხეულზე მოქმედი ხახუნის ძალის მოდული <br><br> გ) რა დროში ჩამოსრიალდებოდა სხეული, ზედაპირი რომ გლუვი ყოფილიყო? <br><br> დ) რა აჩქარებით ჩამოსრიალდებოდა სხეული, ზედაპირი რომ გლუვი ყოფილიყო?",
  options: [],
  correct: null,
    solution: "$\\sin\\alpha=\\frac{0{,}5}{5}=0{,}1$; $mg\\sin\\alpha=120$ ნ.<br><br>ბ) თანაბარი აწევისას $F=mg\\sin\\alpha+F_ხ$ ⇒ $F_ხ=250-120=130$ ნ.<br><br>ა) თანაბარი ჩაშვებისას ხახუნი ზევითაა: $F+120=130$ ⇒ $F=10$ ნ (სიბრტყის გასწვრივ ქვევით).<br><br>დ) გლუვ სიბრტყეზე $a=g\\sin\\alpha=1$ მ/წმ$^2$.<br><br>გ) $t=\\sqrt{\\frac{2l}{a}}=\\sqrt{10}\\approx3{,}2$ წმ.<br><br><strong>პასუხი:</strong> ა) $10$ ნ; ბ) $130$ ნ; გ) $\\approx3{,}2$ წმ; დ) $1$ მ/წმ$^2$.",
  tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
// Task 16
{image: "physics-quizzes/class-9/images/image-22.webp",
  question: "ნახაზზე ნაჩვენებია სამი ერთმანეთთან უმასო ძაფებით გადაბმული სხეული. ჭოჭონაქები იდეალურია, $m=1$ კგ, ხახუნის კოეფიციენტი $\\mu=0{,}2.$ განსაზღვრეთ: <br><br> ა) $T_{1}$ მარცხენა ძაფის დაჭიმულობის ძალა <br><br> ბ) $T_{2}$ მარჯვენა ძაფის დაჭიმულობის ძალა <br><br> გ) სისტემის აჩქარება <br><br> დ) რისი ტოლი იქნებოდა აჩქარება ზედაპირი რომ გლუვი ყოფილიყო?",
  options: [],
  correct: null,
    solution: "სისტემა მძიმე (III) სხეულისკენ მოძრაობს: $(2m-m)g-\\mu mg=4ma$ ⇒ $a=\\frac{10-2}{4}=2$ მ/წმ$^2$.<br><br>ა) I სხეული ზევით მოძრაობს: $T_1=m(g+a)=12$ ნ.<br><br>ბ) III სხეული ქვევით: $T_2=2m(g-a)=16$ ნ.<br><br>გ) $a=2$ მ/წმ$^2$.<br><br>დ) ხახუნის გარეშე: $a=\\frac{mg}{4m}=2{,}5$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ა) $12$ ნ; ბ) $16$ ნ; გ) $2$ მ/წმ$^2$; დ) $2{,}5$ მ/წმ$^2$.",
  tags: [],
    area: "mechanics",
    topics: ["connected-bodies","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  }
]