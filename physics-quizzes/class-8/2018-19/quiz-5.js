const quizData = [
  //1
  {
    question: "თუ უარყოფითად დამუხტულმა $A$ სხეულმა მიიზიდა $B$ სხეული (სურ. $1$), მაშინ $B$ სხეული",
    image: "physics-quizzes/class-8/images/2018-19-q5-1.webp",
    options: ["დამუხტულია დადებითად", "დამუხტულია უარყოფითად", "დამუხტულია დადებითად, ან უარყოფითად, ან ელექტრულად ნეიტრალურია", "ელექტრულად ნეიტრალურია", "დამუხტულია უარყოფითად, ან ელექტრულად ნეიტრალურია"],
    correct: 2,
    solution: "დადებითად დამუხტულ $B$-ს $A$ მიიზიდავს; ნეიტრალურ სხეულსაც — ინდუქციით (პოლარიზაციით) ახლო მხარეს დადებითი მუხტი გროვდება.<br><br>სუსტად უარყოფითად დამუხტულ $B$-შიც ძლიერად დამუხტული $A$ ახლო მანძილზე მუხტს ისე გადაანაწილებს, რომ მიზიდვა შეიძლება განზიდვას აჭარბებდეს.<br><br>მიზიდვიდან $B$-ს მუხტზე ცალსახა დასკვნა არ გამოდის.<br><br><strong>პასუხი:</strong> გ) დამუხტულია დადებითად, ან უარყოფითად, ან ელექტრულად ნეიტრალურია",
    tags: [],
    area: "electricity",
    topics: ["electrification","coulomb"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "ელექტროსკოპის სფეროსთან დამუხტული სხეულია, ელექტროსკოპის ფურცლები გაშლილია. სფეროზე ხელის შეხებით და მოცილებით ისარი",
    options: ["ჩამოეშვება, ელექტროსკოპი დაიმუხტება", "ჩამოეშვება, ელექტროსკოპი არ დაიმუხტება", "არ ჩამოეშვება, ელექტროსკოპი დაიმუხტება", "არ ჩამოეშვება, ელექტროსკოპი არ დაიმუხტება", "არაფერი არ შეიცვლება"],
    correct: 0,
    solution: "ხელის შეხებისას ელექტროსკოპი დამიწდება: დამუხტული სხეულის თანამოსახელე მუხტი ადამიანში გადადის, ფურცლები ჩამოეშვება.<br><br>ხელის მოცილების შემდეგ ელექტროსკოპზე საწინააღმდეგო ნიშნის მუხტი რჩება — ის ინდუქციით დაიმუხტა.<br><br><strong>პასუხი:</strong> ა) ჩამოეშვება, ელექტროსკოპი დაიმუხტება",
    tags: [],
    area: "electricity",
    topics: ["electrification"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //3
  {
    question: "$R$ წინაღობის მავთული გაადნეს და მთელი მიღებული მასალისგან დაამზადეს $3$-ჯერ ნაკლები დიამეტრის გამტარი. მიღებული მავთულის წინაღობაა",
    options: ["$3R$", "$81R$", "$9R$", "$R/3$", "$27R$"],
    correct: 1,
    solution: "დიამეტრი $3$-ჯერ მცირდება ⇒ $S$ $9$-ჯერ; მოცულობა მუდმივია ⇒ $l$ $9$-ჯერ იზრდება.<br><br>$R=\\rho\\frac lS$ ⇒ $81R$.<br><br><strong>პასუხი:</strong> ბ) $81R$",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //4
  {
    question: "როდესაც მუდმივი ძაბვის წრედში ჩართული ამპერმეტრი გვიჩვენებს $10$ ა დენს და მისი წინაღობა $100$-ჯერ ნაკლებია წრედის წინაღობაზე, მაშინ იგივე წრედში მის ნაცვლად ჩართული იდეალური ამპერმეტრი გვიჩვენებს",
    options: ["$9{,}9$ ა-ს", "$10$ ა-ს", "$9{,}999$ ა-ს", "$10{,}1$ ა-ს", "$10{,}01$ ა-ს"],
    correct: 3,
    solution: "$\\frac U{1{,}01R}=10$ ა ⇒ იდეალური ამპერმეტრი აჩვენებს $\\frac UR=10{,}1$ ა-ს.<br><br><strong>პასუხი:</strong> დ) $10{,}1$ ა-ს",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors","ohm-section"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "რომელი ნათურა (ნათურები) იქნება ანთებული, თუ ჩავრთავთ სამივე ჩამრთველს (სურ. $2$)? დენის წყარო ძლიერია.",
    image: "physics-quizzes/class-8/images/2018-19-q5-2.webp",
    options: ["მხოლოდ I", "მხოლოდ II", "ორივე", "არც ერთი", "მნიშვნელობა აქვს ჩამრთველების ჩართვის თანამიმდევრობას"],
    correct: 3,
    solution: "სამივე ჩამრთველის ჩართვისას $K_1$ და $K_2$ I ნათურის ბოლოებს აერთებს, $K_3$ — II ნათურისას. ორივე მოკლედაა შერთული, დენი მათში არ გადის — არცერთი არ ანთია.<br><br><strong>პასუხი:</strong> დ) არც ერთი",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //6
  {
    question: "თუ მე-$3$ სურათზე გამოსახული თითოეული რეზისტორის წინაღობაა $R$, მაშინ წრედის სრული წინაღობაა",
    image: "physics-quizzes/class-8/images/2018-19-q5-3.webp",
    options: ["$4R$", "$3R$", "$2R$", "$0{,}6R$", "$R$"],
    correct: 3,
    solution: "მარჯვენა ორი $R$ პარალელურია ($\\frac R2$), ზედა $R$-თან მიმდევრობით — $1{,}5R$; ეს $A$ და $B$-ს შორის მდებარე $R$-ის პარალელურია: $\\frac{1{,}5R^2}{2{,}5R}=0{,}6R$.<br><br><strong>პასუხი:</strong> დ) $0{,}6R$",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  //7
  {
    question: "თუ $R_1$ წინაღობის გამტარში გადის $0{,}6$ ა დენი (სურ. $4$), მაშინ $R_3$ წინაღობის გამტარში გამავალი დენია",
    image: "physics-quizzes/class-8/images/2018-19-q5-4.webp",
    options: ["$0{,}2$ ა", "$0{,}6$ ა", "$0{,}8$ ა", "$0{,}9$ ა", "$1{,}8$ ა"],
    correct: 2,
    solution: "$U_{AC}=0{,}6\\cdot12=7{,}2$ ვ ⇒ $I_2=1{,}8$ ა, საერთო დენი $2{,}4$ ა.<br><br>$I_3=2{,}4\\cdot\\frac{9}{18+9}=0{,}8$ ა.<br><br><strong>პასუხი:</strong> გ) $0{,}8$ ა",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","ohm-section"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "პარალელურად შეერთებული $3$ და $6$ ომი წინაღობის გამტარებიდან, თუ $3$ ომი წინაღობის გამტარში დროის რაღაც შუალედში $48$ ჯ სითბო გამოიყო, მაშინ მეორე გამტარში იმავე დროში გამოიყოფა",
    options: ["$48$ ჯ", "$24$ ჯ", "$72$ ჯ", "$96$ ჯ", "$12$ ჯ"],
    correct: 1,
    solution: "პარალელურად $Q=\\frac{U^2}Rt\\sim\\frac1R$ ⇒ $Q_2=48\\cdot\\frac36=24$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $24$ ჯ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //9
  {
    question: "ერთსა და იმავე სიმაღლეზე სხეულის ჰაერსა და წყალში აწევისას სიმძიმის ძალის მიერ შესრულებული მუშაობა",
    options: ["ჰაერში მეტია", "ჰაერში ნაკლებია", "ერთმანეთის ტოლია", "ზოგჯერ ჰაერშია მეტი, ზოგჯერ – წყალში", "ნულია"],
    correct: 2,
    solution: "სიმძიმის ძალის მუშაობა $-mgh$ მხოლოდ მასასა და სიმაღლეზეა დამოკიდებული, გარემოზე არა.<br><br><strong>პასუხი:</strong> გ) ერთმანეთის ტოლია",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "კიბეებზე არბენისას",
    options: ["მეტ მუშაობას ვასრულებთ, ვიდრე ნელა ასვლისას", "ნაკლებ მუშაობას ვასრულებთ, ვიდრე ნელა ასვლისას", "ისეთივე მუშაობას ვასრულებთ, როგორსაც ნელა ასვლისას", "ზოგჯერ მეტ მუშაობას ვასრულებთ, ზოგჯერ – ნაკლებს", "მუშაობას არ ვასრულებთ"],
    correct: 2,
    solution: "ასაწევად საჭიროა $mgh$ მუშაობა, სისწრაფის მიუხედავად; სირბილისას მხოლოდ სიმძლავრეა მეტი.<br><br><strong>პასუხი:</strong> გ) ისეთივე მუშაობას ვასრულებთ, როგორსაც ნელა ასვლისას",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //11
  {
    question: "თუ ამწეს $2$ ტ მასის ტვირთი თანაბრად ააქვს და ავითარებს $10$ კვტ სიმძლავრეს, მაშინ მისი სიჩქარეა",
    options: ["$1$ მ/წმ", "$2$ მ/წმ", "$10$ მ/წმ", "$0{,}5$ მ/წმ", "$0{,}25$ მ/წმ"],
    correct: 3,
    solution: "$v=\\frac P{mg}=\\frac{10^4}{2\\cdot10^4}=0{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $0{,}5$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //12
  {
    question: "ნათესებსა და მცენარეებს ყინვისგან",
    options: ["ფხვიერი, ახალი თოვლის საფარი უკეთესად იცავს", "ძველი დატკეპნილი თოვლის საფარი უკეთესად იცავს", "ძველი და ახალი თოვლის საფარი ერთნაირად იცავს", "თოვლის საფარი არ იცავს", "დაცვა არ ჭირდებათ"],
    correct: 0,
    solution: "ფხვიერ თოვლში ბევრი ჰაერია, ჰაერი კი სითბოს ცუდად ატარებს — ახალი თოვლი მიწას გაციებისგან უკეთ იცავს, ვიდრე დატკეპნილი.<br><br><strong>პასუხი:</strong> ა) ფხვიერი, ახალი თოვლის საფარი უკეთესად იცავს",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //13
  {
    question: "$3$ მ სიგრძის და $20$ კგ მასის დედამიწის ზედაპირზე დადებული ერთგვაროვანი ფიცრის ვერტიკალურ მდებარეობაში დაყენებისას ფიცრის პოტენციალური ენერგია იზრდება",
    options: ["$200$ ჯ-ით", "$800$ ჯ-ით", "$400$ ჯ-ით", "$600$ ჯ-ით", "$300$ ჯ-ით"],
    correct: 4,
    solution: "სიმძიმის ცენტრი $1{,}5$ მ-ით ადის: $\\Delta E_p=20\\cdot10\\cdot1{,}5=300$ ჯ.<br><br><strong>პასუხი:</strong> ე) $300$ ჯ-ით",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","center-of-gravity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //14
  {
    question: "თუ ნავზე მოქმედი წყლის წინააღმდეგობის ძალა ნავის სიჩქარის პირდაპირპროპორციულია, მაშინ სიჩქარის ორჯერ გასადიდებლად ნავის სასარგებლო სიმძლავრე",
    options: ["ორჯერ უნდა გაიზარდოს", "ოთხჯერ უნდა გაიზარდოს", "არ უნდა შეიცვალოს", "ოთხჯერ უნდა შემცირდეს", "ორჯერ უნდა შემცირდეს"],
    correct: 1,
    solution: "$F=kv$ ⇒ $P=Fv=kv^2$ ⇒ სიჩქარე ორჯერ — სიმძლავრე ოთხჯერ.<br><br><strong>პასუხი:</strong> ბ) ოთხჯერ უნდა გაიზარდოს",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //15
  {
    question: "ასროლის ადგილიდან რა სიმაღლეზე გაუტოლდება ერთმანეთს $10$ მ/წმ სიჩქარით შვეულად ასროლილი სხეულის კინეტიკური და პოტენციალური ენერგიები? (პოტენციალური ენერგია ნულია ასროლის წერტილის დონეზე)",
    options: ["$2$ მ სიმაღლეზე", "$2{,}5$ მ სიმაღლეზე", "$3{,}5$ მ სიმაღლეზე", "$4{,}5$ მ სიმაღლეზე", "$5$ მ სიმაღლეზე"],
    correct: 1,
    solution: "უდიდესი სიმაღლე $\\frac{v^2}{2g}=5$ მ. ენერგიები ტოლია, როცა $E_p$ სრულის ნახევარია: $h=2{,}5$ მ.<br><br><strong>პასუხი:</strong> ბ) $2{,}5$ მ სიმაღლეზე",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //16
  {
    question: "$5$ მ სიგრძის ძაფზე დაკიდებულია ბურთულა. რა ჰორიზონტალურად მიმართული სიჩქარე უნდა მივანიჭოთ ბურთულას, რომ ძაფი $90^\\circ$-იანი კუთხით გადაიხაროს?",
    options: ["$3$ მ/წმ", "$5$ მ/წმ", "$2$ მ/წმ", "$10$ მ/წმ", "$8$ მ/წმ"],
    correct: 3,
    solution: "$90^\\circ$-ით გადახრისას ბურთულა $l=5$ მ-ით ადის: $v=\\sqrt{2gl}=10$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $10$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //17
  {
    question: "როცა უმნიშვნელო მასის ბერკეტი (სურ. $5$) წონასწორობაშია, მაშინ საყრდენის რეაქციის ძალაა",
    image: "physics-quizzes/class-8/images/2018-19-q5-5.webp",
    options: ["$1$ ნ", "$0{,}25$ ნ", "$1{,}75$ ნ", "$2$ ნ", "$0{,}75$ ნ"],
    correct: 4,
    solution: "ხვრელებს შორის მანძილი $a$: $100$ გ ტვირთი ($1$ ნ) საყრდენიდან $a$-ზეა, $F$ — $4a$-ზე იმავე მხარეს.<br><br>მომენტები: $1\\cdot a=F\\cdot4a$ ⇒ $F=0{,}25$ ნ (ზევით).<br><br>ძალების ტოლობა: $N+F=1$ ⇒ $N=0{,}75$ ნ.<br><br><strong>პასუხი:</strong> ე) $0{,}75$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  //18
  {
    question: "თუ უძრავი ჭოჭონაქით $6$ კგ მასის სხეულის $4$ მ სიმაღლეზე ატანისას $300$ ჯ მუშაობა შეასრულეს, მაშინ ჭოჭონაქის მქ კოეფიციენტია",
    options: ["$8\\%$", "$48\\%$", "$24\\%$", "$72\\%$", "$80\\%$"],
    correct: 4,
    solution: "სასარგებლო მუშაობა: $mgh=6\\cdot10\\cdot4=240$ ჯ.<br><br>$\\eta=\\frac{240}{300}=0{,}8=80\\%$.<br><br><strong>პასუხი:</strong> ე) $80\\%$",
    tags: [],
    area: "mechanics",
    topics: ["pulley","machine-efficiency"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "ჭოჭონაქების სისტემის მეშვეობით $t$ დროის შუალედში $m$ მასის სხეული მუდმივი სიჩქარით აიტანეს $h$ სიმაღლეზე (სურ. $6$). თუ მოძრავი ჭოჭონაქი იდეალურია, ხოლო უძრავი ჭოჭონაქის მქ კოეფიციენტია $\\eta$, მაშინ $F$ ძალის მიერ განვითარებული სიმძლავრეა",
    image: "physics-quizzes/class-8/images/2018-19-q5-6.webp",
    options: ["$\\dfrac{mgh}{\\eta t}$", "$\\dfrac{mgh\\eta}{t}$", "$\\dfrac{mgh\\eta}{2t}$", "$\\dfrac{mgh}{2\\eta t}$", "$\\dfrac{mgh}{2t}$"],
    correct: 0,
    solution: "მოძრავი ჭოჭონაქი ძალაში ორჯერ გვაგებინებს: თოკის დაჭიმულობა $\\frac{mg}2$, თოკის ბოლო კი $2h$-ს გადის.<br><br>უძრავი ჭოჭონაქის მქკ-ის გამო $F\\cdot2h\\cdot\\eta=\\frac{mg}2\\cdot2h$ ⇒ $F\\cdot2h=\\frac{mgh}\\eta$.<br><br>$P=\\frac{F\\cdot2h}t=\\frac{mgh}{\\eta t}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{mgh}{\\eta t}$",
    tags: [],
    area: "mechanics",
    topics: ["pulley","machine-efficiency","power"],
    grade: 8,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //20
  {
    question: "კუთრი სითბოტევადობის ერთეული SI-ის ძირითადი ერთეულებით გამოისახება როგორც",
    options: ["$\\dfrac{\\text{მ}^2}{\\text{K}\\cdot\\text{წმ}^2}$", "$\\dfrac{\\text{მ}^2}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{K}\\cdot\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}}{\\text{K}\\cdot\\text{წმ}^2}$"],
    correct: 0,
    solution: "$c=\\frac Q{m\\Delta T}$ ⇒ $[c]=\\frac{\\text{ჯ}}{\\text{კგ}\\cdot\\text{K}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2/\\text{წმ}^2}{\\text{კგ}\\cdot\\text{K}}=\\frac{\\text{მ}^2}{\\text{K}\\cdot\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{\\text{მ}^2}{\\text{K}\\cdot\\text{წმ}^2}$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  //21
  {
    question: "ხის ბურთულა ამოტივტივდება წყლის ფსკერიდან. ამ დროს სისტემის „ხის ბურთულა – წყალი“ დედამიწასთან ურთიერთქმედების პოტენციური ენერგია",
    options: ["იზრდება", "მცირდება", "არ იცვლება", "ბურთულის ზომების მიხედვით შეიძლება გაიზარდოს, შეიძლება არ შეიცვალოს", "შეიძლება გაიზარდოს, შეიძლება შემცირდეს, შეიძლება არ შეიცვალოს"],
    correct: 1,
    solution: "ბურთულა ადის, მის ადგილს იმავე მოცულობის წყალი იკავებს და ეშვება. ხე წყალზე მსუბუქია ⇒ წყლის დაკარგული ენერგია მეტია ბურთულის მიღებულზე: სისტემის ენერგია მცირდება.<br><br><strong>პასუხი:</strong> ბ) მცირდება",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //22
  {
    question: "ღამის ბრიზი არის",
    options: ["ატმოსფეროს ჰაერის ფენების გადაადგილება ღამით", "თბილი ჰაერის მოძრაობა ზღვიდან ნაპირისკენ", "ცივი ჰაერის მოძრაობა ხმელეთიდან ზღვისკენ", "ცივი ჰაერის მოძრაობა ზღვიდან ნაპირისაკენ", "თბილი ჰაერის მოძრაობა ხმელეთიდან ზღვისკენ"],
    correct: 2,
    solution: "ღამით ხმელეთი ზღვაზე სწრაფად ცივდება; ზღვის თავზე თბილი ჰაერი ადის, მის ადგილს კი ხმელეთიდან ცივი ჰაერი იკავებს — ქარი ხმელეთიდან ზღვისკენ (კონვექცია).<br><br><strong>პასუხი:</strong> გ) ცივი ჰაერის მოძრაობა ხმელეთიდან ზღვისკენ",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //23
  {
    question: "გვაქვს ორი ნათურა. პირველს აწერია $220$ ვ; $100$ ვტ, მეორეს კი $220$ ვ; $150$ ვტ. ნათურები $220$ ვ ძაბვის წრედში ჩართეს მიმდევრობით. რისი ტოლი იქნება პირველი ნათურის სიმძლავრე?",
    options: ["$24$ ვტ", "$36$ ვტ", "$50$ ვტ", "$75$ ვტ", "$150$ ვტ"],
    correct: 1,
    solution: "$R_1=\\frac{220^2}{100}=484$ ომი, $R_2=\\frac{220^2}{150}\\approx322{,}7$ ომი.<br><br>$I=\\frac{220}{806{,}7}\\approx0{,}273$ ა ⇒ $P_1'=I^2R_1\\approx36$ ვტ.<br><br><strong>პასუხი:</strong> ბ) $36$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //24
  {
    question: "$20^\\circ$C ტემპერატურის წყალში ჩაუშვეს $100^\\circ$C ტემპერატურის ბურთულა, რის შედეგადაც დამყარდა $28^\\circ$C. თუ ამის შემდეგ წყალში ჩავუშვებთ $100^\\circ$C ტემპერატურის კიდევ ორ ისეთივე ბურთულას, მაშინ დამყარდება",
    options: ["$30^\\circ$C", "$40^\\circ$C", "$44^\\circ$C", "$50^\\circ$C", "$52^\\circ$C"],
    correct: 1,
    solution: "პირველი ცდიდან $C_წ=9C_ბ$.<br><br>$28^\\circ$C-ზე წყალი და ერთი ბურთულა ($10C_ბ$) + ორი ბურთულა $100^\\circ$C-ზე: $10(t-28)=2(100-t)$ ⇒ $t=40^\\circ$C.<br><br><strong>პასუხი:</strong> ბ) $40^\\circ$C",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //25
  {
    question: "არადეფორმირებული ზამბარის $2x$-ით გასაჭიმად შესრულდა $A$ მუშაობა. ამის შემდეგ ზამბარა კიდევ $x$-ით რომ გაიჭიმოს შესრულდება მუშაობა",
    options: ["$\\dfrac{A}{4}$", "$\\dfrac{A}{2}$", "$A$", "$\\dfrac{5A}{4}$", "$\\dfrac{3A}{2}$"],
    correct: 3,
    solution: "$A=\\frac{k(2x)^2}2=2kx^2$; $3x$-მდე სულ $4{,}5kx^2$ ⇒ დამატებით $2{,}5kx^2=\\frac54A$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{5A}{4}$",
    tags: [],
    area: "mechanics",
    topics: ["work","elastic-force"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  }
];
