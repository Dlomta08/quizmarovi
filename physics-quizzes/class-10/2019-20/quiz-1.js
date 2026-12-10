const quizData = [
  // 1
  {
    question: "წერტილოვან მუხტებს შორის მანძილის $2$-ჯერ გადიდებით მათი ურთიერთქმედების ძალის მოდული",
    options: ["ორჯერ იზრდება", "ოთხჯერ იზრდება", "ორჯერ მცირდება", "ოთხჯერ მცირდება", "არ იცვლება"],
    correct: 3,
    solution: "$F=k\\frac{|q_1q_2|}{r^2}\\sim\\frac1{r^2}$ ⇒ მანძილი $2$-ჯერ იზრდება, ძალა $4$-ჯერ მცირდება.<br><br><strong>პასუხი:</strong> დ) ოთხჯერ მცირდება",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 2
  {
    question: "რაღაც მანძილით დაშორებული $q$ და $5q$ მუხტების მქონე ლითონის ორი ერთნაირი პატარა ბურთულის შეხებისას და შემდეგ იმავე მანძილით დაშორებისას მათი ურთიერთქმედების ძალის მოდული",
    options: ["$1{,}25$-ჯერ გაიზარდა", "$1{,}25$-ჯერ შემცირდა", "$1{,}8$-ჯერ გაიზარდა", "$1{,}8$-ჯერ შემცირდა", "არ შეიცვალა"],
    correct: 2,
    solution: "შეხებისას მუხტი თანაბრად ნაწილდება: თითოეულზე $\\frac{q+5q}{2}=3q$.<br><br>$\\frac{F_2}{F_1}=\\frac{3q\\cdot3q}{q\\cdot5q}=\\frac95=1{,}8$ — გაიზარდა.<br><br><strong>პასუხი:</strong> გ) $1{,}8$-ჯერ გაიზარდა",
    tags: [],
    area: "electricity",
    topics: ["coulomb","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 3
  {
    question: "ვაკუუმიდან ნავთში ($\\varepsilon = 2$) ორი წერტილოვანი მუხტის გადატანისას, როცა მათ შორის მანძილი არ იცვლება, მათი ურთიერთქმედების ძალის მოდული",
    options: ["$2$-ჯერ იზრდება", "$2$-ჯერ მცირდება", "$\\sqrt{2}$-ჯერ იზრდება", "$\\sqrt{2}$-ჯერ მცირდება", "არ იცვლება"],
    correct: 1,
    solution: "გარემოში $F=k\\frac{|q_1q_2|}{\\varepsilon r^2}$ ⇒ $\\varepsilon=2$-ზე ძალა $2$-ჯერ მცირდება.<br><br><strong>პასუხი:</strong> ბ) $2$-ჯერ მცირდება",
    tags: [],
    area: "electricity",
    topics: ["coulomb","dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "$150$ ვ/მ დაძაბულობის ერთგვაროვანი ელექტრული ველი მასში მოთავსებულ $2 \\cdot 10^{-7}$ კ მუხტზე მოქმედებს",
    options: ["$2 \\cdot 10^{-5}$ ნ ძალით", "$3 \\cdot 10^{-5}$ ნ ძალით", "$7 \\cdot 10^{-5}$ ნ ძალით", "$2 \\cdot 10^{-7}$ ნ ძალით", "$3 \\cdot 10^{-7}$ ნ ძალით"],
    correct: 1,
    solution: "$F=qE=2\\cdot10^{-7}\\cdot150=3\\cdot10^{-5}$ ნ.<br><br><strong>პასუხი:</strong> ბ) $3 \\cdot 10^{-5}$ ნ ძალით",
    tags: [],
    area: "electricity",
    topics: ["field-strength"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "რაღაც მანძილით დაშორებული $q$ და $(-5q)$ მუხტების მქონე ლითონის ორი ერთნაირი პატარა ბურთულის შეხებისას და შემდეგ იმავე მანძილით დაშორებისას მათი ურთიერთქმედების ძალის მოდული",
    options: ["$1{,}25$-ჯერ გაიზარდა", "$1{,}25$-ჯერ შემცირდა", "$1{,}8$-ჯერ გაიზარდა", "$1{,}8$-ჯერ შემცირდა", "არ შეიცვალა"],
    correct: 1,
    solution: "შეხების შემდეგ თითოეულზე $\\frac{q-5q}2=-2q$.<br><br>$\\frac{F_2}{F_1}=\\frac{2q\\cdot2q}{q\\cdot5q}=\\frac45$ ⇒ ძალა $1{,}25$-ჯერ შემცირდა.<br><br><strong>პასუხი:</strong> ბ) $1{,}25$-ჯერ შემცირდა",
    tags: [],
    area: "electricity",
    topics: ["coulomb","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 6
  {
    image: "physics-quizzes/class-10/images/2019-20-q1-1.webp",
    question: "როდესაც ველი შექმნილია საპირისპირო ნიშნის $q_1$ და $q_2$ წერტილოვანი მუხტებით, მაშინ მუხტებზე გამავალი წრფის $A$ წერტილში (სურ. 1) რეზულტატური ველის",
    options: ["დაძაბულობა მიმართულია მარჯვნივ", "დაძაბულობა მიმართულია მარცხნივ", "დაძაბულობა ნულია", "დაძაბულობის მიმართულებაზე ცალსახა პასუხის გაცემა შეუძლებელია", "დაძაბულობა მიმართულია შვეულად ზევით"],
    correct: 3,
    solution: "$A$ წერტილში $q_2$-ის (უარყოფითი) ველი მისკენაა — მარცხნივ, $q_1$-ის (დადებითი) ველი მისგან — მარჯვნივ.<br><br>$q_2$ ახლოსაა, $q_1$ შორს, მაგრამ მუხტების სიდიდეები უცნობია — რომელი მეტია, ვერ ვიტყვით.<br><br><strong>პასუხი:</strong> დ) დაძაბულობის მიმართულებაზე ცალსახა პასუხის გაცემა შეუძლებელია",
    tags: [],
    area: "electricity",
    topics: ["superposition","field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 7
  {
    question: "ელექტრული ველის მოცემულ წერტილში $q$ მუხტის ველთან ურთიერთქმედების პოტენციური ენერგია $2q$ მუხტის",
    options: ["პოტენციურ ენერგიაზე $2$-ჯერ მეტია", "პოტენციურ ენერგიაზე $2$-ჯერ ნაკლებია", "პოტენციური ენერგიის ტოლია", "პოტენციურ ენერგიაზე ოთხჯერ მეტია", "პოტენციურ ენერგიაზე $4$-ჯერ ნაკლებია"],
    correct: 1,
    solution: "$W=q\\varphi$ — მოცემულ წერტილში მუხტის პროპორციულია ⇒ $q$-სთვის ორჯერ ნაკლებია, ვიდრე $2q$-სთვის.<br><br><strong>პასუხი:</strong> ბ) პოტენციურ ენერგიაზე $2$-ჯერ ნაკლებია",
    tags: [],
    area: "electricity",
    topics: ["charge-energy"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 8
  {
    question: "მუშაობა, რომელსაც ასრულებს ელექტრული ველი ერთი წერტილიდან მეორეში $0{,}9$ კ მუხტის გადასატანად, როდესაც ამ წერტილებს შორის ძაბვა $3$ ვ-ია, არის",
    options: ["$3{,}33$ ჯ", "$2{,}7$ ჯ", "$0{,}3$ ჯ", "$0{,}1$ ჯ", "$8{,}1$ ჯ"],
    correct: 1,
    solution: "$A=qU=0{,}9\\cdot3=2{,}7$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $2{,}7$ ჯ",
    tags: [],
    area: "electricity",
    topics: ["field-work"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "წერტილოვანი მუხტის ველში $A$ წერტილის პოტენციალი მუხტიდან ორჯერ მეტად დაშორებული $B$ წერტილის პოტენციალზე",
    options: ["ოთხჯერ მეტია", "ოთხჯერ ნაკლებია", "ორჯერ ნაკლებია", "ორჯერ მეტია", "პასუხი დამოკიდებულია მუხტის ნიშანზე"],
    correct: 3,
    solution: "$\\varphi=k\\frac qr\\sim\\frac1r$ ⇒ $B$ ორჯერ შორსაა, ამიტომ $\\varphi_A=2\\varphi_B$.<br><br><strong>პასუხი:</strong> დ) ორჯერ მეტია",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 10
  {
    question: "წერტილოვანი მუხტის ველში $a$ წერტილიდან $b$ წერტილში გადაადგილებისას ველის დაძაბულობის მოდული შემცირდა $36\\%$-ით. რამდენი პროცენტით შემცირდა ველის პოტენციალი?",
    options: ["$6\\%$-ით", "$18\\%$-ით", "$20\\%$-ით", "$36\\%$-ით", "$72\\%$-ით"],
    correct: 2,
    solution: "$E\\sim\\frac1{r^2}$: $E_b=0{,}64E_a$ ⇒ $r_b=\\frac{r_a}{0{,}8}$.<br><br>$\\varphi\\sim\\frac1r$ ⇒ $\\varphi_b=0{,}8\\varphi_a$ — შემცირდა $20\\%$-ით.<br><br><strong>პასუხი:</strong> გ) $20\\%$-ით",
    tags: [],
    area: "electricity",
    topics: ["potential","field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "თუ ველი შექმნილია $A$ და $B$ წერტილებში მოთავსებული წერტილოვანი $q$ მუხტებით, მაშინ თითოეული მუხტიდან $R$ მანძილით დაშორებული წერტილის პოტენციალი ტოლია",
    options: ["$2k\\dfrac{q}{R}$", "$k\\dfrac{q}{R}$", "$k\\dfrac{q}{2R}$", "$0$", "$4k\\dfrac{q}{R}$"],
    correct: 0,
    solution: "პოტენციალები ალგებრულად იკრიბება: $\\varphi=k\\frac qR+k\\frac qR=2k\\frac qR$.<br><br><strong>პასუხი:</strong> ა) $2k\\dfrac{q}{R}$",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 12
  {
    question: "$R$ და $2R$ რადიუსის ლითონის ბურთულებს ტოლი მუხტის ზედაპირული სიმკვრივე აქვთ. პატარა ბურთულის პოტენციალია $\\varphi$. რისი ტოლია დიდი ბურთულის პოტენციალი?",
    options: ["$2\\varphi$", "$4\\varphi$", "$\\varphi$", "$\\varphi/2$", "$\\varphi/4$"],
    correct: 0,
    solution: "$\\varphi=k\\frac QR=k\\frac{\\sigma\\cdot4\\pi R^2}{R}=\\frac{\\sigma R}{\\varepsilon_0}\\sim R$ ⇒ დიდი ბურთულის პოტენციალი $2\\varphi$-ია.<br><br><strong>პასუხი:</strong> ა) $2\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 13
  {
    question: "ერთნიშნა ტოლი მუხტებით დამუხტული ორი ბურთულა ურთიერთქმედებს $F$ ძალით. ბურთულებს შორის მანძილი ბევრად მეტია მათ ზომებზე. თუ ერთი ბურთულიდან მეორეზე გადავიტანთ მისი მუხტის ნახევარს, მაშინ მათი ურთიერთქმედების ძალა გახდება",
    options: ["$\\dfrac{F}{4}$", "$\\dfrac{F}{3}$", "$\\dfrac{F}{2}$", "$\\dfrac{2F}{3}$", "$\\dfrac{3F}{4}$"],
    correct: 4,
    solution: "თავიდან $F\\sim q\\cdot q=q^2$.<br><br>გადატანის შემდეგ მუხტებია $\\frac q2$ და $\\frac{3q}2$: $F'\\sim\\frac34q^2$ ⇒ $F'=\\frac34F$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{3F}{4}$",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 14
  {
    question: "რისი ტოლია ველის იმ წერტილის პოტენციალი, რომელშიც უსასრულობიდან $4 \\cdot 10^{-7}$ კ მუხტის გადატანისას ველის მიერ შესრულებული მუშაობა $1{,}6 \\cdot 10^{-3}$ ჯ-ია? უსასრულობაში ველის პოტენციალი ნულის ტოლად ითვლება.",
    options: ["$4$ ვ", "$-4$ ვ", "$6{,}4 \\cdot 10^{-10}$ ვ", "$-4$ კვ", "$-6{,}4 \\cdot 10^{-10}$ ვ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $q=4\\cdot10^{-7}$ კ, $A=1{,}6\\cdot10^{-3}$ ჯ, $\\varphi_\\infty=0$<br><strong>საძიებელია:</strong> $\\varphi$<br><br>ველის მუშაობა: $A=q(\\varphi_\\infty-\\varphi)=-q\\varphi$.<br><br>$\\varphi=-\\frac Aq=-\\frac{1{,}6\\cdot10^{-3}}{4\\cdot10^{-7}}=-4000$ ვ $=-4$ კვ.<br><br><strong>პასუხი:</strong> დ) $-4$ კვ",
    tags: [],
    area: "electricity",
    topics: ["potential","field-work"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "ლითონის დამუხტული ბურთულა დიდი მანძილითაა დაშორებული სხვა სხეულებიდან. თუ ბურთულის მიერ შექმნილი ელექტრული ველის დაძაბულობის მოდული მისი ცენტრიდან $2R$ მანძილზე არის $E$, მაშინ ველის დაძაბულობის მოდული ბურთულის ცენტრიდან $\\dfrac{R}{2}$ მანძილზე არის ($R$ ბურთულის რადიუსია)",
    options: ["$0$", "$\\dfrac{E}{16}$", "$\\dfrac{E}{4}$", "$4E$", "$16E$"],
    correct: 0,
    solution: "გამტარის შიგნით (სტატიკურ მდგომარეობაში) ელექტრული ველი ნულია; $\\frac R2<R$ ⇒ $E=0$.<br><br><strong>პასუხი:</strong> ა) $0$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","gauss"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "ლითონის დამუხტული ბურთულა დიდი მანძილითაა დაშორებული სხვა სხეულებიდან. თუ ბურთულას მიერ შექმნილი ველის პოტენციალი მისი ცენტრიდან $2R$ მანძილზე არის $\\varphi$, მაშინ ველის პოტენციალი ბურთულას ცენტრიდან $\\dfrac{R}{2}$ მანძილზე არის ($R$ ბურთულის რადიუსია; პოტენციალის ნულოვანი დონე ბურთულისგან უსასრულოდ შორსაა)",
    options: ["$\\dfrac{\\varphi}{4}$", "$\\dfrac{\\varphi}{2}$", "$2\\varphi$", "$4\\varphi$", "$16\\varphi$"],
    correct: 2,
    solution: "გარეთ $\\varphi=k\\frac Qr$: $\\varphi=k\\frac Q{2R}$.<br><br>გამტარის შიგნით პოტენციალი ყველგან ზედაპირისას უდრის: $k\\frac QR=2\\varphi$.<br><br><strong>პასუხი:</strong> გ) $2\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "თუ $d$ მანძილით დაშორებული ორი წერტილოვანი ერთნაირი ნიშნის უძრავი მუხტები ურთიერთქმედებენ $F$ ძალით, მაშინ მინიმალური მუშაობა, რომელიც უნდა შევასრულოთ ამ მუხტების ელექტრული ურთიერთქმედების დასაძლევად მათ შორის მანძილის $\\dfrac{d}{5}$-მდე შესამცირებლად, არის",
    options: ["$\\dfrac{Fd}{5}$", "$\\dfrac{Fd}{4}$", "$\\dfrac{4Fd}{5}$", "$\\dfrac{5Fd}{4}$", "$4Fd$"],
    correct: 4,
    solution: "$F=k\\frac{q^2}{d^2}$ ⇒ $kq^2=Fd^2$.<br><br>$A=kq^2\\left(\\frac5d-\\frac1d\\right)=\\frac{4kq^2}d=4Fd$.<br><br><strong>პასუხი:</strong> ე) $4Fd$",
    tags: [],
    area: "electricity",
    topics: ["field-work","charge-energy"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "მცირე ზომის ორი ბურთულა ერთი ნიშნის მუხტითაა დამუხტული და დამაგრებულია ერთმანეთისგან $d$ მანძილზე. ერთ-ერთი ბურთულა გაათავისუფლეს. მან მოძრაობა დაიწყო. როდესაც ბურთულებს შორის მანძილი გახდა $2d$, მისი სიჩქარე იყო $V$. რისი ტოლი გახდა მისი სიჩქარე ბურთულებს შორის მანძილის $4d$-მდე გადიდების მომენტში? გაითვალისწინეთ მხოლოდ ელექტრული ურთიერთქმედება.",
    options: ["$2V$", "$1{,}5V$", "$\\sqrt{2}V$", "$\\sqrt{\\dfrac{3}{2}}V$", "$\\sqrt{3}V$"],
    correct: 3,
    solution: "ურთიერთქმედების ენერგია კინეტიკურად გადადის: $\\frac{mv^2}2=kq^2\\left(\\frac1d-\\frac1r\\right)$.<br><br>$r=2d$: $\\frac{mV^2}2=\\frac{kq^2}{2d}$; $r=4d$: $\\frac{mv^2}2=\\frac{3kq^2}{4d}$.<br><br>$\\frac{v^2}{V^2}=\\frac32$ ⇒ $v=\\sqrt{\\frac32}V$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{\\dfrac{3}{2}}V$",
    tags: [],
    area: "electricity",
    topics: ["charge-energy","energy-conservation"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 19
  {
    question: "თუ სფერული ფორმის ვერცხლისწყლის დამუხტული მცირე წვეთის პოტენციალია $\\varphi$, მაშინ $64$ ასეთი წვეთის გაერთიანებით მიღებული წვეთის პოტენციალი იქნება (სფეროთი შემოსაზღვრული მოცულობაა $V = \\frac{4}{3}\\pi R^3$, სადაც $R$ სფეროს რადიუსია)",
    options: ["$\\varphi$", "$2\\varphi$", "$4\\varphi$", "$16\\varphi$", "$8\\varphi$"],
    correct: 3,
    solution: "მოცულობა $64$-ჯერ იზრდება ⇒ რადიუსი $4$-ჯერ; მუხტი $64$-ჯერ.<br><br>$\\varphi=k\\frac QR$ ⇒ $\\frac{64}{4}=16$-ჯერ იზრდება: $16\\varphi$.<br><br><strong>პასუხი:</strong> დ) $16\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "თუ წერტილოვანი მუხტის ველის ერთ-ერთი ძალწირის $A$ და $B$ წერტილის პოტენციალი შესაბამისად $40$ და $10$ ვოლტია, მაშინ $AB$ მონაკვეთის შუა წერტილის პოტენციალია",
    options: ["$25$ ვ", "$30$ ვ", "$16$ ვ", "$12$ ვ", "$24$ ვ"],
    correct: 2,
    solution: "$r=\\frac{kq}\\varphi$ ⇒ $r_A=\\frac{kq}{40}$, $r_B=\\frac{kq}{10}$ (ძალწირი რადიალურია, $A$ და $B$ მის ერთ მხარესაა).<br><br>შუა წერტილი: $r=\\frac{r_A+r_B}2=\\frac{kq}2\\left(\\frac1{40}+\\frac1{10}\\right)=\\frac{kq}{16}$ ⇒ $\\varphi=16$ ვ.<br><br><strong>პასუხი:</strong> გ) $16$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "$R$ რადიუსიანი ლითონის დაუმუხტავი ბურთულას ცენტრიდან $L$ მანძილზე ($L > R$) მოათავსეს $q$ წერტილოვანი მუხტი. თუ პოტენციალის ნულოვანი დონე უსასრულობაშია, მაშინ ბურთულას პოტენციალი იქნება",
    options: ["$0$", "$\\dfrac{kq(L + R)}{LR}$", "$\\dfrac{kq}{\\sqrt{LR}}$", "$\\dfrac{kq}{L}$", "$\\dfrac{kq}{L - R}$"],
    correct: 3,
    solution: "ბურთულის პოტენციალი ერთნაირია ყველგან, ცენტრშიც.<br><br>ცენტრში: $q$-ის პოტენციალი $k\\frac qL$ + ინდუცირებული მუხტებისა. ინდუცირებული მუხტების ჯამი ნულია და ყველა ცენტრიდან $R$-ზეა ⇒ მათი პოტენციალი ნულია.<br><br>$\\varphi=k\\frac qL$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{kq}{L}$",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 22
  {
    image: "physics-quizzes/class-10/images/2019-20-q1-2.webp",
    question: "გვაქვს ერთ წრფეზე მოთავსებული სამი წერტილოვანი მუხტი (იხ. სურ. 2). I და II მუხტებს შორის მოქმედებს $F$-ის ტოლი ელექტრული მიზიდვის ძალა. რისი ტოლია III მუხტი, თუ მასზე მოქმედი ჯამური ელექტრული ძალაა $1{,}5F$ და მიმართულია ისე, როგორც გამოსახულია სურათზე?",
    options: ["$-2q$", "$-1{,}5q$", "$q$", "$1{,}5q$", "$2q$"],
    correct: 4,
    solution: "$F=k\\frac{q^2}{d^2}$. ვთქვათ III მუხტი $Q$-ა: I-დან $2d$-ზეა, II-დან $d$-ზე.<br><br>$Q>0$-ზე I განიზიდავს (მარჯვნივ, $\\frac{kqQ}{4d^2}$), II მიიზიდავს (მარცხნივ, $\\frac{kqQ}{d^2}$).<br><br>ჯამი მარცხნივ: $\\frac34\\cdot\\frac{kqQ}{d^2}=\\frac34\\cdot\\frac Qq F=1{,}5F$ ⇒ $Q=2q$.<br><br><strong>პასუხი:</strong> ე) $2q$",
    tags: [],
    area: "electricity",
    topics: ["coulomb","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 23
  {
    image: "physics-quizzes/class-10/images/2019-20-q1-3.webp",
    question: "იპოვეთ $\\vec{E}$ და $2\\vec{E}$ დაძაბულობის ელექტრული ველების გამყოფ სიბრტყეზე მუხტის ზედაპირული სიმკვრივე (იხ. სურ. 3).",
    options: ["$3\\varepsilon_0 E$", "$-\\varepsilon_0 E$", "$\\varepsilon_0 E$", "$-2\\varepsilon_0 E$", "$3\\varepsilon_0 E/2$"],
    correct: 0,
    solution: "დამუხტული სიბრტყე ველის ნორმალურ მდგენელს ახტომით ცვლის: $E_{2x}-E_{1x}=\\frac\\sigma{\\varepsilon_0}$ ($x$ ღერძი მარჯვნივ).<br><br>მარცხნივ $E_{1x}=-E$, მარჯვნივ $E_{2x}=2E$ ⇒ $\\sigma=\\varepsilon_0(2E+E)=3\\varepsilon_0E$.<br><br><strong>პასუხი:</strong> ა) $3\\varepsilon_0 E$",
    tags: [],
    area: "electricity",
    topics: ["gauss"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "რომელი ფორმულით განისაზღვრება $\\lambda$ წირითი სიმკვრივით თანაბრად დამუხტული უსასრულოდ გრძელი ძაფიდან $r$ მანძილზე ველის დაძაბულობის მოდული?",
    options: ["$E = \\dfrac{|\\lambda|}{4\\pi\\varepsilon_0 r}$", "$E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 r}$", "$E = \\dfrac{|\\lambda|}{4\\varepsilon_0 r}$", "$E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 r^2}$", "$E = \\dfrac{|\\lambda|}{4\\varepsilon_0 r^2}$"],
    correct: 1,
    solution: "ძაფის თანაღერძული ცილინდრისთვის გაუსის თეორემა: $E\\cdot2\\pi rl=\\frac{\\lambda l}{\\varepsilon_0}$ ⇒ $E=\\frac{|\\lambda|}{2\\pi\\varepsilon_0r}$.<br><br><strong>პასუხი:</strong> ბ) $E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 r}$",
    tags: [],
    area: "electricity",
    topics: ["gauss"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-10/images/2019-20-q1-4.webp",
    question: "ორ უსასრულო სიბრტყეს შორის ერთ-ერთი კუთხეა $\\alpha$ (იხ. სურ. 4). სიბრტყეები დამუხტულია თანაბრად მოდულით ტოლი სხვადასხვა ნიშნის ზედაპირული სიმკვრივეებით. $1$ არეში ველის დაძაბულობის მოდულია $E$. რისი ტოლია ველის დაძაბულობის მოდული $2$ არეში?",
    options: ["$E\\operatorname{tg}\\alpha$", "$E/\\operatorname{tg}\\alpha$", "$E\\operatorname{tg}\\dfrac{\\alpha}{2}$", "$E/\\operatorname{tg}\\dfrac{\\alpha}{2}$", "$E\\sin^2\\alpha$"],
    correct: 2,
    solution: "თითოეული სიბრტყის ველი $E_0=\\frac\\sigma{2\\varepsilon_0}$-ია და მისი მართობულია; ნორმალებს შორის კუთხე $\\alpha$-ა.<br><br>$1$ არეში (კუთხე $\\alpha$) ორივე ველი თითქმის ერთნაირადაა მიმართული (დადებითისგან, უარყოფითისკენ): $E=2E_0\\cos\\frac\\alpha2$.<br><br>$2$ არეში ერთ-ერთი ველი მიმართულებას იცვლის: $E_2=2E_0\\sin\\frac\\alpha2$.<br><br>$E_2=E\\,\\mathrm{tg}\\frac\\alpha2$.<br><br><strong>პასუხი:</strong> გ) $E\\operatorname{tg}\\dfrac{\\alpha}{2}$",
    tags: [],
    area: "electricity",
    topics: ["gauss","superposition"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: ["superposition"],
    tagsReviewed: false
  }
];
