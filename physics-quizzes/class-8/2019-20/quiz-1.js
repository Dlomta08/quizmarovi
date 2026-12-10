const quizData = [
  // 1
  {
    question: "წყალში ქვის თანაბრად აწევისას ჩვენ მიერ შესრულებული მუშაობა სიმძიმის ძალის მიერ შესრულებული მუშაობის მოდულზე",
    options: ["მეტია", "ნაკლებია", "ტოლია", "ზოგჯერ მეტია, ზოგჯერ ნაკლები", "ზოგჯერ მეტია, ზოგჯერ ნაკლები, ზოგჯერ ტოლი"],
    correct: 1,
    solution: "თანაბრად აწევისას ჩვენი ძალა და ამომგდები ძალა ერთად აწონასწორებს სიმძიმის ძალას: $F+F_A=mg$ ⇒ $F<mg$.<br><br>გადაადგილება ერთია, ამიტომ ჩვენი მუშაობა $Fh$ ნაკლებია $mgh$-ზე.<br><br><strong>პასუხი:</strong> ბ) ნაკლებია",
    tags: [],
    area: "mechanics",
    topics: ["work","hydrostatics"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "$6$ მ სიმაღლიდან ჩამოვარდნილ $1$ კგ მასის სხეულზე მოქმედი სიმძიმის ძალის მიერ შესრულებული მუშაობაა",
    options: ["$60$ ჯ", "$1{,}5$ ჯ", "$-60$ ჯ", "$-1{,}5$ ჯ", "$0$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $h=6$ მ, $m=1$ კგ<br><strong>საძიებელია:</strong> $A$<br><br>ძალა და გადაადგილება ერთნაირადაა მიმართული (ქვევით): $A=mgh=1\\cdot10\\cdot6=60$ ჯ.<br><br><strong>პასუხი:</strong> ა) $60$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "თუ ტოლი მასის $A$ და $B$ ყმაწვილებიდან $A$ ყმაწვილი პირველიდან მეხუთე სართულზე ავიდა ლიფტით, ხოლო $B$ ყმაწვილი კიბით, მაშინ $A$ ყმაწვილზე მოქმედმა სიმძიმის ძალამ შეასრულა",
    options: ["მეტი მუშაობა", "ნაკლები მუშაობა", "ისეთივე დადებითი მუშაობა, როგორც $B$ ყმაწვილზე", "ისეთივე უარყოფითი მუშაობა, როგორც $B$ ყმაწვილზე", "ნულის ტოლი მუშაობა, ისევე როგორც $B$ ყმაწვილზე"],
    correct: 3,
    solution: "სიმძიმის ძალის მუშაობა დამოკიდებულია მხოლოდ სიმაღლის ცვლილებაზე: $A=-mgh$, გზაზე არა.<br><br>ორივე ერთნაირ სიმაღლეზე ავიდა, მასებიც ტოლია — მუშაობა ერთნაირი და უარყოფითია.<br><br><strong>პასუხი:</strong> დ) ისეთივე უარყოფითი მუშაობა, როგორც $B$ ყმაწვილზე",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "როდესაც ჰორიზონტალურ ზედაპირზე სხეულს ზედაპირის პარალელურად მოქმედი $5$ ნ ძალის მოქმედებით გადააადგილებენ თანაბრად, მაშინ $200$ სმ მანძილზე სხეულზე მოქმედი ხახუნის ძალის მუშაობაა",
    options: ["ნული", "$10$ ჯ", "$-10$ ჯ", "$1000$ ჯ", "$-1000$ ჯ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $F=5$ ნ, $s=200$ სმ $=2$ მ, მოძრაობა თანაბარია<br><strong>საძიებელია:</strong> $A_{ხახ}$<br><br>თანაბარი მოძრაობისას $F_{ხახ}=F=5$ ნ და მოძრაობის საწინააღმდეგოდაა მიმართული.<br><br>$A_{ხახ}=-F_{ხახ}s=-5\\cdot2=-10$ ჯ.<br><br><strong>პასუხი:</strong> გ) $-10$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work","friction"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "ორჯერ მეტი მასის ყმაწვილმა გორაკი იმავე დროის შუალედში აირბინა, რომელშიც ნაკლები მასის ყმაწვილმა. ნაკლები მასის ყმაწვილის მიერ განვითარებული სიმძლავრეა $P$. რისი ტოლია მეტი მასის ყმაწვილის მიერ განვითარებული სიმძლავრე?",
    options: ["$2P$", "$P/2$", "$P$", "$4P$", "$P/4$"],
    correct: 0,
    solution: "$P=\\frac{mgh}{t}$; $h$ და $t$ ერთნაირია, მასა ორჯერ მეტია ⇒ სიმძლავრეც ორჯერ მეტია: $2P$.<br><br><strong>პასუხი:</strong> ა) $2P$",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 6
  {
    question: "თუ ამწეს $2$ ტ მასის ტვირთი თანაბრად ააქვს $1$ მ/წმ სიჩქარით, მაშინ იგი ავითარებს",
    options: ["$2$ კვტ სიმძლავრეს", "$80$ კვტ სიმძლავრეს", "$20$ კვტ სიმძლავრეს", "$10$ კვტ სიმძლავრეს", "$4$ კვტ სიმძლავრეს"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=2$ ტ $=2000$ კგ, $v=1$ მ/წმ<br><strong>საძიებელია:</strong> $P$<br><br>თანაბარი აწევისას $F=mg=20000$ ნ.<br><br>$P=Fv=20000\\cdot1=20000$ ვტ $=20$ კვტ.<br><br><strong>პასუხი:</strong> გ) $20$ კვტ სიმძლავრეს",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "წყლის ფსკერიდან სხეულის ამოტანისას სხეულის და წყლის პოტენციური ენერგიები შესაბამისად",
    options: ["იზრდება, იზრდება", "მცირდება, მცირდება", "არ იცვლება, არ იცვლება", "იზრდება, მცირდება", "მცირდება, იზრდება"],
    correct: 3,
    solution: "სხეული მაღლა ადის — მისი პოტენციური ენერგია იზრდება.<br><br>სხეულის ადგილს ქვემოთ წყალი იკავებს, ანუ იგივე მოცულობის წყალი ზემოდან ქვემოთ ჩადის — წყლის პოტენციური ენერგია მცირდება.<br><br><strong>პასუხი:</strong> დ) იზრდება, მცირდება",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "ენერგიის და სიმძლავრის ერთეულებია შესაბამისად",
    options: ["ჯოული; ვატი", "ნიუტონი; ვატი", "ვატი; ჯოული", "კილოგრამი; ჯოული", "კილოგრამი; ვატი"],
    correct: 0,
    solution: "ენერგია (და მუშაობა) იზომება ჯოულით, სიმძლავრე — ვატით.<br><br><strong>პასუხი:</strong> ა) ჯოული; ვატი",
    tags: [],
    area: "mechanics",
    topics: ["work","power"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "ენერგია $SI$ სისტემის ძირითადი ერთეულებით გამოისახება შემდეგნაირად",
    options: ["$\\dfrac{\\text{კგ} \\cdot \\text{მ}}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{წმ}^3}$", "$\\dfrac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{წმ}^2}$", "$\\dfrac{\\text{მ}}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ} \\cdot \\text{მ}}{\\text{წმ}}$"],
    correct: 2,
    solution: "$[E]=[mgh]=\\text{კგ}\\cdot\\frac{\\text{მ}}{\\text{წმ}^2}\\cdot\\text{მ}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{წმ}^2}$",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-8/images/2019-20-q1-1.webp",
    question: "როდესაც სხეულზე მოძრაობის მიმართულებით მოქმედი მუდმივი ძალის მიერ შესრულებული მუშაობა გავლილ მანძილზე ისეა დამოკიდებული, როგორც სურ. 1-ზეა გამოსახული, მაშინ სხეულზე მოქმედი ძალის მოდულია",
    options: ["$8$ ნ", "$2$ ნ", "$10$ ნ", "$5$ ნ", "$12$ ნ"],
    correct: 3,
    solution: "გრაფიკიდან: $s=2$ მ მანძილზე $A=10$ ჯ.<br><br>$F=\\frac{A}{s}=\\frac{10}{2}=5$ ნ.<br><br><strong>პასუხი:</strong> დ) $5$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "თუ ნულოვანი დონიდან ვერტიკალურად ზევით ასროლილი $m$ მასის სხეული $h$ სიმაღლემდე ავიდა, მაშინ მისი კინეტიკური და პოტენციური ენერგიები ასროლისას შესაბამისად არის",
    options: ["$mgh,\\ 0$", "$mgh,\\ mgh$", "$0,\\ mgh$", "$\\dfrac{mgh}{2},\\ \\dfrac{mgh}{2}$", "$-mgh,\\ 0$"],
    correct: 0,
    solution: "ასროლის წერტილში სიმაღლე ნულია ⇒ $E_p=0$.<br><br>ზედა წერტილში სიჩქარე ნულია და მთელი ენერგია პოტენციურია: $mgh$. ენერგიის შენახვის კანონით ასროლისას $E_k=mgh$.<br><br><strong>პასუხი:</strong> ა) $mgh,\\ 0$",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-8/images/2019-20-q1-2.webp",
    question: "ერთნაირი მოცულობის და განსხვავებული ნივთიერებების სხეულები გაწონასწორებულია ერთგვაროვან ბერკეტზე (სურ. 2). $B$ სხეულის სიმკვრივე",
    options: ["მეტია $A$ სხეულის სიმკვრივეზე", "ნაკლებია $A$ სხეულის სიმკვრივეზე", "ისეთივეა, როგორიცაა $A$ სხეულის სიმკვრივე", "$A$ სხეულის სიმკვრივის ნახევარია", "$A$ სხეულის სიმკვრივის მეოთხედია"],
    correct: 0,
    solution: "ნახაზზე $B$ სხეული საყრდენთან უფრო ახლოსაა, ვიდრე $A$ — მისი მხარი ნაკლებია.<br><br>წონასწორობისას $m_Al_A=m_Bl_B$; $l_B<l_A$ ⇒ $m_B>m_A$.<br><br>მოცულობები ტოლია ⇒ $B$-ს სიმკვრივე მეტია.<br><br><strong>პასუხი:</strong> ა) მეტია $A$ სხეულის სიმკვრივეზე",
    tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 13
  {
    question: "უდიდესი სიმაღლე, რომელსაც მიაღწევს $20$ მ/წმ სიჩქარით შვეულად ასროლილი სხეული, არის",
    options: ["$20$ მ", "$5$ მ", "$10$ მ", "$40$ მ", "$60$ მ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $v=20$ მ/წმ<br><strong>საძიებელია:</strong> $h$<br><br>$\\frac{mv^2}{2}=mgh$ ⇒ $h=\\frac{v^2}{2g}=\\frac{400}{20}=20$ მ.<br><br><strong>პასუხი:</strong> ა) $20$ მ",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","free-fall"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 14
  {
    question: "როცა ჰაერის წინაღობა უმნიშვნელოა, მაშინ ვარდნილი სხეულის პოტენციური და სრული მექანიკური ენერგიები შესაბამისად",
    options: ["მცირდება; მცირდება", "მცირდება; იზრდება", "მცირდება; არ იცვლება", "იზრდება; არ იცვლება", "მცირდება; შეიძლება გაიზარდოს, შეიძლება არა"],
    correct: 2,
    solution: "ვარდნისას სიმაღლე მცირდება ⇒ პოტენციური ენერგია მცირდება.<br><br>წინაღობის გარეშე სრული მექანიკური ენერგია ინახება.<br><br><strong>პასუხი:</strong> გ) მცირდება; არ იცვლება",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "ჰაერში შვეულად ასროლილი სხეულის კინეტიკური და სრული მექანიკური ენერგიები ზევით მოძრაობისას შესაბამისად",
    options: ["მცირდება; არ იცვლება", "იზრდება; იზრდება", "არ იცვლება; არ იცვლება", "მცირდება; იზრდება", "მცირდება; მცირდება"],
    correct: 4,
    solution: "ზევით მოძრაობისას სიჩქარე მცირდება ⇒ კინეტიკური ენერგია მცირდება.<br><br>ჰაერის წინაღობის ძალა უარყოფით მუშაობას ასრულებს ⇒ სრული მექანიკური ენერგიაც მცირდება.<br><br><strong>პასუხი:</strong> ე) მცირდება; მცირდება",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "დედამიწის ზედაპირზე დადებული $3$ მ სიგრძის და $20$ კგ მასის ერთგვაროვანი ფიცრის ვერტიკალურ მდებარეობაში დაყენებისას ფიცრის პოტენციური ენერგია იზრდება",
    options: ["$100$ ჯ-ით", "$200$ ჯ-ით", "$300$ ჯ-ით", "$450$ ჯ-ით", "$600$ ჯ-ით"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $l=3$ მ, $m=20$ კგ<br><strong>საძიებელია:</strong> $\\Delta E_p$<br><br>ფიცრის სიმძიმის ცენტრი მის შუაშია: ის $0$-დან $\\frac l2=1{,}5$ მ სიმაღლეზე ადის.<br><br>$\\Delta E_p=mg\\frac l2=20\\cdot10\\cdot1{,}5=300$ ჯ.<br><br><strong>პასუხი:</strong> გ) $300$ ჯ-ით",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","center-of-gravity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    image: "physics-quizzes/class-8/images/2019-20-q1-3.webp",
    question: "სურ. 3-ზე გამოსახული ზამბარის გამჭიმავი ძალის წაგრძელებაზე დამოკიდებულების გრაფიკის მეშვეობით ვადგენთ: $12$ სმ-ით წაგრძელებული ზამბარის პოტენციური ენერგიაა",
    options: ["$50$ ჯ", "$7{,}2$ ჯ", "$36$ ჯ", "$72$ ჯ", "$720$ ჯ"],
    correct: 2,
    solution: "გრაფიკიდან: $\\Delta l=12$ სმ $=0{,}12$ მ წაგრძელებისას $F=600$ ნ.<br><br>ენერგია — გრაფიკის ქვეშ სამკუთხედის ფართობი: $E=\\frac{F\\Delta l}{2}=\\frac{600\\cdot0{,}12}{2}=36$ ჯ.<br><br><strong>პასუხი:</strong> გ) $36$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 8,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 18
  {
    question: "როდესაც $3$ კგ მასის სხეული უძრავადაა დაკიდებული ზამბარაზე, ზამბარა $4$ სმ-ითაა წაგრძელებული. რისი ტოლია ამ ზამბარის პოტენციური ენერგია?",
    options: ["$120$ ჯ", "$60$ ჯ", "$1{,}2$ ჯ", "$12$ ჯ", "$0{,}6$ ჯ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m=3$ კგ, $x=4$ სმ $=0{,}04$ მ<br><strong>საძიებელია:</strong> $E$<br><br>წონასწორობისას $kx=mg$ ⇒ $k=\\frac{30}{0{,}04}=750$ ნ/მ.<br><br>$E=\\frac{kx^2}{2}=\\frac{mgx}{2}=\\frac{30\\cdot0{,}04}{2}=0{,}6$ ჯ.<br><br><strong>პასუხი:</strong> ე) $0{,}6$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "როდესაც $3$ კგ მასისა და $22$ სმ სიგრძის ერთგვაროვანი ბერკეტის მარცხენა ბოლოზე ჰკიდია $3$ კგ მასის სხეული, მაშინ ბერკეტი ჰორიზონტალურ მდებარეობაში წონასწორობაშია, როდესაც საყრდენი მარცხენა ბოლოდან დაშორებულია",
    options: ["$4{,}5$ სმ-ით", "$5$ სმ-ით", "$5{,}5$ სმ-ით", "$4$ სმ-ით", "$6$ სმ-ით"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $M=3$ კგ, $l=22$ სმ, $m=3$ კგ მარცხენა ბოლოზე<br><strong>საძიებელია:</strong> საყრდენის მანძილი $x$ მარცხენა ბოლოდან<br><br>ბერკეტის სიმძიმის ძალა მის შუაში, მარცხენა ბოლოდან $11$ სმ-ზე მოქმედებს.<br><br>მომენტების წესი საყრდენის მიმართ: $mgx=Mg(11-x)$ ⇒ $3x=3(11-x)$ ⇒ $x=5{,}5$ სმ.<br><br><strong>პასუხი:</strong> გ) $5{,}5$ სმ-ით",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 20
  {
    image: "physics-quizzes/class-8/images/2019-20-q1-4.webp",
    question: "თუ სურ. 4-ზე გამოსახული ძაფის სიგრძე $5$ მ-ია, მაშინ ბურთულას გათავისუფლების შემდეგ მისი სიჩქარე წონასწორობის მდებარეობის გავლის მომენტში არის",
    options: ["$2$ მ/წმ", "$10$ მ/წმ", "$8$ მ/წმ", "$5$ მ/წმ", "$3$ მ/წმ"],
    correct: 1,
    solution: "ნახაზზე ძაფი ჰორიზონტალურია, ამიტომ ბურთულა წონასწორობის მდებარეობამდე $h=l=5$ მ-ით ეშვება.<br><br>$mgh=\\frac{mv^2}{2}$ ⇒ $v=\\sqrt{2gh}=\\sqrt{2\\cdot10\\cdot5}=10$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $10$ მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 21
  {
    question: "თუ $x$-ით გაჭიმული ზამბარის ენერგიაა $E$, მაშინ $2x$-ით გაჭიმულის არის",
    options: ["$\\dfrac{E}{8}$", "$\\dfrac{E}{2}$", "$E$", "$2E$", "$4E$"],
    correct: 4,
    solution: "$E=\\frac{kx^2}{2}\\sim x^2$; წაგრძელება ორჯერ იზრდება ⇒ ენერგია ოთხჯერ: $4E$.<br><br><strong>პასუხი:</strong> ე) $4E$",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 22
  {
    question: "ფოლადის ბურთულა ჩაიძირა წყალში. ამ დროს სისტემის „ფოლადის ბურთულა – წყალი“ დედამიწასთან ურთიერთქმედების პოტენციური ენერგია",
    options: ["იზრდება", "მცირდება", "არ იცვლება", "ბურთულის ზომების მიხედვით შეიძლება გაიზარდოს, შეიძლება არ შეიცვალოს", "შეიძლება გაიზარდოს, შეიძლება შემცირდეს, შეიძლება არ შეიცვალოს"],
    correct: 1,
    solution: "ბურთულა ეშვება, მის ადგილს კი იმავე მოცულობის წყალი იკავებს და ადის.<br><br>ფოლადის სიმკვრივე წყლისაზე მეტია: ბურთულის დაკარგული ენერგია $\\rho_ფVgh$ მეტია წყლის მიღებულ $\\rho_წVgh$-ზე ⇒ სისტემის პოტენციური ენერგია მცირდება (სხვაობა სითბოდ გადაიქცევა).<br><br><strong>პასუხი:</strong> ბ) მცირდება",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "$8$ მეტრის სიღრმის ჭიდან $6$ კგ მასის ბაგირით $11$ კგ მასის წყლიანი ვედროს ამოტანისას შესრულებული მუშაობაა",
    options: ["$112$ ჯ", "$1120$ ჯ", "$1280$ ჯ", "$128$ ჯ", "$400$ ჯ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $h=8$ მ, $m_ბ=6$ კგ, $m_ვ=11$ კგ<br><strong>საძიებელია:</strong> $A$<br><br>ვედრო $8$ მ-ით ადის: $A_1=m_ვgh=11\\cdot10\\cdot8=880$ ჯ.<br><br>ერთგვაროვანი ბაგირის სიმძიმის ცენტრი $\\frac h2=4$ მ-ით ადის: $A_2=m_ბg\\frac h2=6\\cdot10\\cdot4=240$ ჯ.<br><br>$A=880+240=1120$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $1120$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "თუ ნავზე მოქმედი წყლის წინაღობის ძალა ნავის სიჩქარის კვადრატის პროპორციულია, მაშინ სიჩქარის ორჯერ გასადიდებლად ნავის სასარგებლო სიმძლავრე",
    options: ["ოთხჯერ უნდა გაიზარდოს", "ოთხჯერ უნდა შემცირდეს", "არ უნდა შეიცვალოს", "ორჯერ უნდა გაიზარდოს", "რვაჯერ უნდა გაიზარდოს"],
    correct: 4,
    solution: "თანაბარი მოძრაობისას წევის ძალა წინაღობის ტოლია: $F=kv^2$.<br><br>$P=Fv=kv^3$; სიჩქარე ორჯერ იზრდება ⇒ სიმძლავრე $2^3=8$-ჯერ.<br><br><strong>პასუხი:</strong> ე) რვაჯერ უნდა გაიზარდოს",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 25
  {
    question: "$10$ კგ მასის ერთგვაროვანი ბერკეტის საყრდენი მისი სიგრძის $1/3$-ზეა. ბერკეტის მოკლე ბოლოზე კიდია $2$ კგ მასის სხეული. თუ სისტემა გაწონასწორებულია ბერკეტის გრძელ ბოლოზე ვერტიკალურად ზევით მიმართული ძალით, მაშინ საყრდენის რეაქციის ძალაა",
    options: ["$80$ ნ", "$8$ ნ", "$10{,}5$ ნ", "$12$ ნ", "$105$ ნ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $M=10$ კგ, საყრდენი სიგრძის $\\frac13$-ზე, $m=2$ კგ მოკლე ბოლოზე<br><strong>საძიებელია:</strong> $N$<br><br>საყრდენიდან: მოკლე ბოლო $\\frac l3$-ზეა, ბერკეტის შუა — $\\frac l2-\\frac l3=\\frac l6$-ზე გრძელ მხარეს, გრძელი ბოლო — $\\frac{2l}3$-ზე.<br><br>მომენტების წესი: $20\\cdot\\frac l3+F\\cdot\\frac{2l}{3}=100\\cdot\\frac l6$ ⇒ $F=15$ ნ.<br><br>ძალების ტოლობა: $N+F=Mg+mg$ ⇒ $N=100+20-15=105$ ნ.<br><br><strong>პასუხი:</strong> ე) $105$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: ["torque-balance"],
    tagsReviewed: false
  }
];
