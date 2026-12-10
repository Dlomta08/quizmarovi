const quizData = [
  //1
  {
    question: "თითოეული მუხტის $4$-ჯერ შემცირებით მათი ურთიერთქმედების ძალის მოდული არ შეიცვლება, თუ მუხტებს შორის მანძილს",
    options: ["$16$-ჯერ შევამცირებთ", "$16$-ჯერ გავადიდებთ", "$2$-ჯერ შევამცირებთ", "$4$-ჯერ შევამცირებთ", "$4$-ჯერ გავადიდებთ"],
    correct: 3,
    solution: "$F=k\\frac{q_1q_2}{r^2}$. თითოეული მუხტის $4$-ჯერ შემცირებით მრიცხველი $16$-ჯერ მცირდება.<br><br>ძალა რომ არ შეიცვალოს, $r^2$-იც $16$-ჯერ უნდა შემცირდეს ⇒ $r$ — $4$-ჯერ.<br><br><strong>პასუხი:</strong> დ) $4$-ჯერ შევამცირებთ",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //2
  {
    question: "რადიუსთან შედარებით დიდი მანძილით დაშორებული $q$ და $-5q$ მუხტების მქონე ლითონის ერთნაირი ბურთულების შეხებისას და შემდეგ იმავე მანძილით დაშორებისას მათი ურთიერთქმედების ძალის მოდული",
    options: ["$1{,}25$-ჯერ გაიზარდა", "$1{,}25$-ჯერ შემცირდა", "$1{,}8$-ჯერ გაიზარდა", "$1{,}8$-ჯერ შემცირდა", "არ შეიცვალა"],
    correct: 1,
    solution: "შეხებისას ჯამური მუხტი $q-5q=-4q$ თანაბრად ნაწილდება: თითოეულზე $-2q$.<br><br>ადრე $F_1\\sim q\\cdot5q=5q^2$, შემდეგ $F_2\\sim2q\\cdot2q=4q^2$ ⇒ $\\frac{F_1}{F_2}=1{,}25$ — ძალა $1{,}25$-ჯერ შემცირდა.<br><br><strong>პასუხი:</strong> ბ) $1{,}25$-ჯერ შემცირდა",
    tags: [],
    area: "electricity",
    topics: ["coulomb","charge-conservation"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //3
  {
    question: "ჰაერიდან ნავთში ($\\varepsilon=2$) ორი წერტილოვანი მუხტის გადატანისას მათი ურთიერთქმედების ძალის მოდული რომ არ შეიცვალოს საჭიროა მუხტებს შორის მანძილი",
    options: ["$2$-ჯერ გავადიდოთ", "$2$-ჯერ შევამციროთ", "$\\sqrt{2}$-ჯერ გავადიდოთ", "$\\sqrt{2}$-ჯერ შევამციროთ", "არ შეიცვალოს"],
    correct: 3,
    solution: "გარემოში $F=\\frac{kq_1q_2}{\\varepsilon r^2}$. $\\varepsilon=2$-ისას ძალა რომ არ შეიცვალოს, $r^2$ $2$-ჯერ უნდა შემცირდეს ⇒ $r$ — $\\sqrt2$-ჯერ.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{2}$-ჯერ შევამციროთ",
    tags: [],
    area: "electricity",
    topics: ["coulomb","dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //4
  {
    question: "თუ წერტილოვან მუხტზე $150$ ვ/მ დაძაბულობის ელექტრული ველი მოქმედებს $4{,}5\\cdot10^{-4}$ ნ ძალით, მაშინ ამ მუხტის მოდულია",
    options: ["$2\\cdot10^{-6}$ კ", "$3\\cdot10^{-6}$ კ", "$1{,}5\\cdot10^{-5}$ კ", "$3\\cdot10^{-2}$ კ", "$3$ კ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $E=150$ ვ/მ, $F=4{,}5\\cdot10^{-4}$ ნ<br><strong>საძიებელია:</strong> $q$<br><br>$q=\\frac FE=\\frac{4{,}5\\cdot10^{-4}}{150}=3\\cdot10^{-6}$ კ.<br><br><strong>პასუხი:</strong> ბ) $3\\cdot10^{-6}$ კ",
    tags: [],
    area: "electricity",
    topics: ["field-strength"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "დამაგრებულ $q$ და $(-4q)$ წერტილოვან მუხტებს შორის მანძილია $d$ (სურ. $1$). $q$ მუხტიდან რა მანძილზე იქნება ველის დაძაბულობა $0$-ის ტოლი?",
    image: "physics-quizzes/class-10/images/2018-19-q1-1.webp",
    options: ["$d$", "$d/3$", "$d/2$", "$2d/3$", "$d/4$"],
    correct: 0,
    solution: "მუხტებს შორის ორივე ველი ერთი მიმართულებისაა ($q$-დან $-4q$-სკენ) — იქ ნული ვერ იქნება. ნული უნდა ვეძებოთ გარეთ, მცირე მუხტის ($q$-ს) მხარეს.<br><br>$q$-დან $x$ მანძილზე: $\\frac{kq}{x^2}=\\frac{4kq}{(x+d)^2}$ ⇒ $x+d=2x$ ⇒ $x=d$.<br><br><strong>პასუხი:</strong> ა) $d$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //6
  {
    question: "როდესაც ველი შექმნილია მოდულით ტოლი და საპირისპირო ნიშნის მუხტებით, მაშინ მუხტების შემაერთებელი მონაკვეთის შუა წერტილზე აღმართული მართობის $C$ წერტილში (სურ. $2$) რეზულტატური ველის დაძაბულობას აქვს",
    image: "physics-quizzes/class-10/images/2018-19-q1-2.webp",
    options: ["$\\vec E_1$-ის მიმართულება", "$\\vec E_2$-ის მიმართულება", "$\\vec E_3$-ის მიმართულება", "$\\vec E_4$-ის მიმართულება", "$\\vec E_7$-ის მიმართულება"],
    correct: 4,
    solution: "დადებითი $q_1$-ის ველი $C$-ში მისგან შორდება (ზევით-მარჯვნივ), უარყოფითი $q_2$-ისა მისკენაა მიმართული (ქვევით-მარჯვნივ).<br><br>ისინი მოდულით ტოლია, ვერტიკალური მდგენელები ბათილდება, ჰორიზონტალური იკრიბება ⇒ ჯამი მარჯვნივაა, $\\vec E_7$-ის გასწვრივ.<br><br><strong>პასუხი:</strong> ე) $\\vec E_7$-ის მიმართულება",
    tags: [],
    area: "electricity",
    topics: ["field-strength","superposition"],
    grade: 10,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //7
  {
    question: "თუ ველის $A$ წერტილში $q$ მუხტის ველთან ურთიერთქმედების პოტენციური ენერგია $2$-ჯერ მეტია $B$ წერტილში ენერგიასთან შედარებით, მაშინ $A$ წერტილის პოტენციალი",
    options: ["$2$-ჯერ მეტია $B$ წერტილის პოტენციალზე", "$2$-ჯერ ნაკლებია $B$ წერტილის პოტენციალზე", "ისეთივეა როგორიც $B$ წერტილის პოტენციალი", "$4$-ჯერ მეტია $B$ წერტილის პოტენციალზე"],
    correct: 0,
    solution: "$W=q\\varphi$ ⇒ ერთი და იმავე მუხტისთვის $\\varphi$ $W$-ის პროპორციულია: $\\varphi_A=2\\varphi_B$.<br><br><strong>პასუხი:</strong> ა) $2$-ჯერ მეტია $B$ წერტილის პოტენციალზე",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "ელექტრული ველის ერთი წერტილიდან მეორეში $2$-ჯერ მეტი მუხტის გადატანისას ამ წერტილებს შორის ძაბვა",
    options: ["ორჯერ იზრდება", "ორჯერ მცირდება", "ოთხჯერ იზრდება", "ოთხჯერ მცირდება", "არ იცვლება"],
    correct: 4,
    solution: "ძაბვა $U=\\varphi_1-\\varphi_2$ ველის მახასიათებელია და გადატანილ მუხტზე არაა დამოკიდებული (მუშაობა $A=qU$ კი ორჯერ იზრდება).<br><br><strong>პასუხი:</strong> ე) არ იცვლება",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //9
  {
    question: "დამაგრებულ $q$ და $(-4q)$ წერტილოვან მუხტებს შორის მანძილია $d$ (სურ. $3$). მუხტების შემაერთებელ მონაკვეთზე $q$ მუხტიდან რა მანძილზე იქნება ველის პოტენციალი $0$-ის ტოლი?",
    image: "physics-quizzes/class-10/images/2018-19-q1-1.webp",
    options: ["$d/2$", "$d/4$", "$d/5$", "$4d/5$", "$3d/4$"],
    correct: 2,
    solution: "მონაკვეთზე, $q$-დან $x$ მანძილზე: $\\frac{kq}x-\\frac{4kq}{d-x}=0$ ⇒ $d-x=4x$ ⇒ $x=\\frac d5$.<br><br><strong>პასუხი:</strong> გ) $d/5$",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "თუ $20$ სმ რადიუსის გამტარი სფეროს ზედაპირის პოტენციალი $4$ ვ-ია, მაშინ სფეროს ცენტრიდან $10$ სმ-ით დაშორებული წერტილის პოტენციალია",
    options: ["$0$ ვ", "$1$ ვ", "$2$ ვ", "$4$ ვ", "$8$ ვ"],
    correct: 3,
    solution: "გამტარის შიგნით ველი არ არის, ამიტომ პოტენციალი მთელ მოცულობაში ზედაპირისას უდრის: $4$ ვ.<br><br><strong>პასუხი:</strong> დ) $4$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //11
  {
    question: "თუ ელექტრული ველი შექმნილია $A$ და $C$ წერტილებში მოთავსებული ტოლი ერთნიშნა წერტილოვანი მუხტებით და $A$ წერტილში მოთავსებული მუხტის მიერ შექმნილი ველის პოტენციალი $B$ წერტილში (სურ. $4$) არის $\\varphi$, მაშინ რეზულტატური ველის პოტენციალი $B$ წერტილში ტოლია",
    image: "physics-quizzes/class-10/images/2018-19-q1-3.webp",
    options: ["$\\dfrac{4}{3}\\varphi$", "$\\dfrac{9}{5}\\varphi$", "$\\dfrac{4}{5}\\varphi$", "$\\dfrac{9}{4}\\varphi$", "$\\dfrac{5}{3}\\varphi$"],
    correct: 1,
    solution: "$AB=4$ მ, $AC=3$ მ ⇒ $BC=5$ მ.<br><br>$\\varphi_A=\\frac{kq}4=\\varphi$, $\\varphi_C=\\frac{kq}5=\\frac45\\varphi$ ⇒ $\\varphi_B=\\varphi+\\frac45\\varphi=\\frac95\\varphi$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{9}{5}\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //12
  {
    question: "თუ წერტილოვანი მუხტის ელექტრულ ველში $A$ წერტილიდან $B$ წერტილში გადაადგილებისას ველის პოტენციალი იზრდება $40\\%$-ით, მაშინ დაძაბულობის მოდული იზრდება",
    options: ["$20\\%$-ით", "$40\\%$-ით", "$64\\%$-ით", "$80\\%$-ით", "$96\\%$-ით"],
    correct: 4,
    solution: "$\\varphi=\\frac{kq}r$ ⇒ $\\varphi$ $1{,}4$-ჯერ იზრდება, როცა $r$ $1{,}4$-ჯერ მცირდება.<br><br>$E=\\frac{kq}{r^2}$ ⇒ $E$ იზრდება $1{,}4^2=1{,}96$-ჯერ, ე.ი. $96\\%$-ით.<br><br><strong>პასუხი:</strong> ე) $96\\%$-ით",
    tags: [],
    area: "electricity",
    topics: ["potential","field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //13
  {
    question: "თუ $R$ რადიუსიანი სფეროს მუხტია $q$ და მისი ცენტრიდან $2R$ მანძილზე მოვათავსებთ $-2q$ წერტილოვან მუხტს, მაშინ სფეროს ცენტრის პოტენციალი",
    options: ["არ შეიცვლება", "ორჯერ შემცირდება", "ნული გახდება", "სამჯერ გაიზრდება", "შეიცვლის ნიშანს"],
    correct: 2,
    solution: "სფეროს ცენტრში მისივე მუხტის პოტენციალი $\\frac{kq}R$ (მთელი მუხტი $R$ მანძილზეა), წერტილოვანი მუხტისა $\\frac{k(-2q)}{2R}=-\\frac{kq}R$.<br><br>ჯამი $0$.<br><br><strong>პასუხი:</strong> გ) ნული გახდება",
    tags: [],
    area: "electricity",
    topics: ["potential","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //14
  {
    question: "ერთმანეთისგან $d$ მანძილზე დამაგრებულ ორ წერტილოვან $q$ მუხტს შორის ურთიერთქმედების ძალაა $F$. განსაზღვრეთ, რა მუშაობა უნდა შევასრულოთ, რომ ამ მუხტებიდან დიდი მანძილით დაშორებული წერტილიდან უძრავი $q$ წერტილოვანი მუხტი გადავიტანოთ მუხტების შემაერთებელი მონაკვეთის შუა წერტილში.",
    options: ["$4Fd$", "$2{,}5Fd$", "$2Fd$", "$Fd$", "$Fd/2$"],
    correct: 0,
    solution: "შუა წერტილის პოტენციალი: $\\varphi=2\\cdot\\frac{kq}{d/2}=\\frac{4kq}d$.<br><br>მუშაობა: $A=q\\varphi=\\frac{4kq^2}d=4\\cdot\\frac{kq^2}{d^2}\\cdot d=4Fd$.<br><br><strong>პასუხი:</strong> ა) $4Fd$",
    tags: [],
    area: "electricity",
    topics: ["field-work","potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //15
  {
    question: "რომელი გრაფიკი გამოსახავს $q$ მუხტით დამუხტული $R$ რადიუსის გამტარი სფეროს დაძაბულობის დამოკიდებულებას მისი ცენტრიდან $r$ მანძილზე?",
    image: "physics-quizzes/class-10/images/2018-19-q1-4.webp",
    options: ["სურათი ა", "სურათი ბ", "სურათი გ", "სურათი დ", "სურათი ე"],
    correct: 1,
    solution: "გამტარის შიგნით ($r<R$) $E=0$; გარეთ ველი წერტილოვანი მუხტისას ჰგავს: $E=\\frac{kq}{r^2}$ — $r=R$-ზე ნახტომით $\\frac{kq}{R^2}$-მდე ადის და შემდეგ მცირდება (სურათი ბ).<br><br><strong>პასუხი:</strong> ბ) სურათი ბ",
    tags: [],
    area: "electricity",
    topics: ["field-strength","gauss"],
    grade: 10,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  //16
  {
    question: "ერთმანეთისგან გარკვეულ მანძილზე დამაგრებული ერთნაირად დამუხტული ლითონის ორი ერთნაირი ბურთულა ურთიერთქმედებს $F_0$ ძალით. განსაზღვრეთ რა ძალა იმოქმედებს მესამე თავდაპირველად დაუმუხტავ ისეთივე ბურთულაზე, თუ მას შევახებთ ჯერ ერთ ბურთულას, შემდეგ მეორეს და ამის შემდეგ მოვათავსებთ პირველ ორ ბურთულას შორის შუაში. ბურთულების ზომები ბევრად ნაკლებია მათ შორის მანძილზე.",
    options: ["$\\dfrac{3}{2}F_0$", "$2F_0$", "$\\dfrac{4}{3}F_0$", "$\\dfrac{3}{4}F_0$", "$3F_0$"],
    correct: 3,
    solution: "საწყისი მუხტები $q$, $q$, $F_0=\\frac{kq^2}{r^2}$.<br><br>მესამე პირველს ეხება: ორივეზე $\\frac q2$. შემდეგ მეორეს: $\\frac{q+q/2}2=\\frac{3q}4$ ორივეზე.<br><br>შუაში ($\\frac r2$ მანძილზე) მესამეზე: პირველისგან $\\frac{k\\cdot\\frac q2\\cdot\\frac{3q}4}{(r/2)^2}=\\frac32F_0$, მეორისგან $\\frac{k\\left(\\frac{3q}4\\right)^2}{(r/2)^2}=\\frac94F_0$ — საპირისპიროდ.<br><br>$F=\\frac94F_0-\\frac32F_0=\\frac34F_0$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{3}{4}F_0$",
    tags: [],
    area: "electricity",
    topics: ["coulomb","charge-conservation","superposition"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //17
  {
    question: "$r$ რადიუსის ლითონის სფერო დამუხტულია $q$ მუხტით, ხოლო მისგან დიდი მანძილით დაშორებული $4r$ რადიუსის ლითონის სფერო $14q$ მუხტით. სფეროები შეაერთეს წვრილი მავთულით. რა მუხტმა გაიარა მავთულში? მავთულზე დარჩენილი მუხტი უგულებელყავით.",
    options: ["$2q$", "$3q$", "$4q$", "$5q$", "$6{,}5q$"],
    correct: 0,
    solution: "შეერთების შემდეგ პოტენციალები ტოლდება: $\\frac{kq_1}r=\\frac{kq_2}{4r}$ ⇒ $q_2=4q_1$.<br><br>$q_1+q_2=15q$ ⇒ $q_1=3q$, $q_2=12q$.<br><br>პატარა სფეროზე მუხტი $q$-დან $3q$-მდე გაიზარდა ⇒ მავთულში $2q$ გაიარა.<br><br><strong>პასუხი:</strong> ა) $2q$",
    tags: [],
    area: "electricity",
    topics: ["charge-conservation","potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //18
  {
    question: "იზოლირებულ სადგამზე დამაგრებული ელექტრულად ნეიტრალური ლითონის ორი სფერო ერთმანეთს ეხება. $A$ სფეროს რადიუსი ორჯერ მეტია $B$-ს რადიუსზე. სფეროებს მიუახლოეს დამუხტული ღერო (სურ. $6$) და შემდეგ სფეროები ერთმანეთს დააშორეს, რის შედეგადაც $A$ სფეროს მუხტის მოდული აღმოჩნდა",
    image: "physics-quizzes/class-10/images/2018-19-q1-5.webp",
    options: ["ორჯერ მეტი $B$-ს მუხტზე", "ორჯერ ნაკლები $B$-ს მუხტზე", "ისეთივე, როგორიც $B$ სხეულისა", "ნული, ისევე როგორც $B$ სხეულისა", "ოთხჯერ ნაკლები $B$-ს მუხტზე"],
    correct: 2,
    solution: "ღერო ელექტროსტატიკური ინდუქციით მუხტებს გადაანაწილებს: ერთ სფეროზე გროვდება ერთი ნიშნის მუხტი, მეორეზე — მეორის. სისტემა ნეიტრალური იყო ⇒ დაშორების შემდეგ მუხტები მოდულით ტოლია (რადიუსების მიუხედავად).<br><br><strong>პასუხი:</strong> გ) ისეთივე, როგორიც $B$ სხეულისა",
    tags: [],
    area: "electricity",
    topics: ["electrification","charge-conservation"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "იპოვეთ $E$ და $2E$ დაძაბულობების ელექტრული ველების გამყოფ სიბრტყეზე ზედაპირული მუხტის სიმკვრივე (სურ. $7$).",
    image: "physics-quizzes/class-10/images/2018-19-q1-6.webp",
    options: ["$3\\varepsilon_0E$", "$-\\varepsilon_0E$", "$2\\varepsilon_0E$", "$\\varepsilon_0E$", "$-3\\varepsilon_0E$"],
    correct: 3,
    solution: "ორივე მხარეს ველი მარჯვნივაა: მარცხნივ $E$ (სიბრტყისკენ), მარჯვნივ $2E$ (სიბრტყიდან).<br><br>სიბრტყიდან გამავალი ნაკადი დადებითია: $\\sigma=\\varepsilon_0(E_{მარჯვ}-E_{მარცხ})=\\varepsilon_0(2E-E)=\\varepsilon_0E$.<br><br><strong>პასუხი:</strong> დ) $\\varepsilon_0E$",
    tags: [],
    area: "electricity",
    topics: ["gauss"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //20
  {
    question: "ერთგვაროვანი ელექტრული ველის დაძაბულობა $40$ ვ/მ. ძალწირის გასწვრივ $2$ სმ მანძილით დაშორებულ წერტილებს შორის ძაბვაა",
    options: ["$0{,}05$ ვ", "$20$ ვ", "$0{,}8$ ვ", "$2000$ ვ", "$80$ ვ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $E=40$ ვ/მ, $d=0{,}02$ მ<br><strong>საძიებელია:</strong> $U$<br><br>$U=Ed=40\\cdot0{,}02=0{,}8$ ვ.<br><br><strong>პასუხი:</strong> გ) $0{,}8$ ვ",
    tags: [],
    area: "electricity",
    topics: ["potential","field-strength"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //21
  {
    question: "თუ $S$ ფართობის ორი პარალელური ფირფიტიდან ერთის მუხტია $+2q$, მეორესი უარყოფითი $-q$ და მათ შორის მანძილი გაცილებით ნაკლებია ფირფიტის ზომებზე, მაშინ ფირფიტებს შორის ელექტრული ველის დაძაბულობის მოდულია",
    options: ["$\\dfrac{q}{2S\\varepsilon_0}$", "$\\dfrac{q}{S\\varepsilon_0}$", "$\\dfrac{3q}{S\\varepsilon_0}$", "$\\dfrac{3q}{2S\\varepsilon_0}$", "$\\dfrac{q}{3S\\varepsilon_0}$"],
    correct: 3,
    solution: "თითოეული ფირფიტის ველი $\\frac{|\\sigma|}{2\\varepsilon_0}$. ფირფიტებს შორის $+2q$-ის ველი მისგან შორდება, $-q$-ისა მისკენ მიდის — ორივე ერთი მიმართულებისაა.<br><br>$E=\\frac{2q}{2S\\varepsilon_0}+\\frac q{2S\\varepsilon_0}=\\frac{3q}{2S\\varepsilon_0}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{3q}{2S\\varepsilon_0}$",
    tags: [],
    area: "electricity",
    topics: ["gauss","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["superposition"],
    tagsReviewed: false
  },
  //22
  {
    question: "თუ უსასრულო დაუმუხტავი გამტარი სიბრტყიდან $q$ წერტილოვანი მუხტი დაშორებულია $l$ მანძილით, მაშინ ამ მუხტის $l$-ზე ბევრად დიდ მანძილზე გადასატანად შესრულებული მუშაობაა",
    options: ["$k\\dfrac{q^2}{l}$", "$k\\dfrac{q^2}{2l}$", "$k\\dfrac{q^2}{4l}$", "$k\\dfrac{q^2}{8l}$", "$k\\dfrac{2q^2}{l}$"],
    correct: 2,
    solution: "გამტარი სიბრტყე ისე მოქმედებს, თითქოს მისგან სიმეტრიულ წერტილში $-q$ მუხტი იყოს („სარკული გამოსახულება“): $x$ მანძილზე მიზიდულობის ძალა $F=\\frac{kq^2}{(2x)^2}$.<br><br>ეს ძალა $x$-თან ერთად მცირდება; მუშაობა მის საწინააღმდეგოდ: $A=\\int_l^\\infty\\frac{kq^2}{4x^2}dx=\\frac{kq^2}{4l}$.<br><br><strong>პასუხი:</strong> გ) $k\\dfrac{q^2}{4l}$",
    tags: [],
    area: "electricity",
    topics: ["field-work","coulomb"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //23
  {
    question: "თითოეული $m$ მასისა და $q$ მუხტის ორი ნაწილაკი ვაკუუმში ერთმანეთისაგან $d$ მანძილით არიან დაშორებული. საწყის მომენტში ნაწილაკები ერთმანეთის მიმართ უძრავია. ელექტრული ურთიერთგანზიდვის გამო ისინი იწყებენ მოძრაობას, მათ შორის მანძილი იზრდება და ერთმანეთის მიმართ მათი მაქსიმალური სიჩქარე ხდება",
    options: ["$\\dfrac{q}{d}\\sqrt{\\dfrac{k}{m}}$", "$\\dfrac{q}{d}\\sqrt{\\dfrac{2k}{m}}$", "$q\\sqrt{\\dfrac{2k}{md}}$", "$q\\sqrt{\\dfrac{k}{md}}$", "$2q\\sqrt{\\dfrac{k}{md}}$"],
    correct: 4,
    solution: "იმპულსის მუდმივობით ნაწილაკები ტოლი $v$ სიჩქარით საპირისპიროდ მოძრაობს. უდიდესი სიჩქარე დიდ მანძილზეა, როცა მთელი პოტენციალური ენერგია კინეტიკურად იქცა:<br><br>$\\frac{kq^2}d=2\\cdot\\frac{mv^2}2$ ⇒ $v=q\\sqrt{\\frac k{md}}$.<br><br>ფარდობითი სიჩქარე $2v=2q\\sqrt{\\frac k{md}}$.<br><br><strong>პასუხი:</strong> ე) $2q\\sqrt{\\dfrac{k}{md}}$",
    tags: [],
    area: "electricity",
    topics: ["charge-energy","momentum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //24
  {
    question: "$\\rho$ წირითი სიმკვრივით თანაბრად დამუხტული უსასრულოდ გრძელი ძაფის ველის დაძაბულობის მოდული ძაფიდან $r$ მანძილზე განისაზღვრება ფორმულით",
    options: ["$E=\\dfrac{|\\rho|}{4\\pi\\varepsilon_0r}$", "$E=\\dfrac{|\\rho|}{2\\pi\\varepsilon_0r}$", "$E=\\dfrac{|\\rho|}{2\\pi\\varepsilon_0r^2}$", "$E=\\dfrac{|\\rho|}{4\\pi\\varepsilon_0r^2}$", "$E=\\dfrac{|\\rho|}{\\pi\\varepsilon_0r}$"],
    correct: 1,
    solution: "ძაფის ირგვლივ $r$ რადიუსისა და $l$ სიგრძის ცილინდრი: $E\\cdot2\\pi rl=\\frac{\\rho l}{\\varepsilon_0}$ ⇒ $E=\\frac{|\\rho|}{2\\pi\\varepsilon_0r}$.<br><br><strong>პასუხი:</strong> ბ) $E=\\dfrac{|\\rho|}{2\\pi\\varepsilon_0r}$",
    tags: [],
    area: "electricity",
    topics: ["gauss","field-strength"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //25
  {
    question: "თუ სფერული ფორმის ვერცხლისწყლის დამუხტული მცირე წვეთის პოტენციალია $\\varphi$, მაშინ $64$ ასეთი წვეთის გაერთიანებით მიღებული წვეთის პოტენციალი იქნება",
    options: ["$\\varphi$", "$2\\varphi$", "$4\\varphi$", "$16\\varphi$", "$8\\varphi$"],
    correct: 3,
    solution: "მოცულობა $64$-ჯერ იზრდება ⇒ რადიუსი $\\sqrt[3]{64}=4$-ჯერ; მუხტი $64$-ჯერ.<br><br>$\\varphi=\\frac{kQ}R$ ⇒ $\\frac{64}4=16$-ჯერ იზრდება: $16\\varphi$.<br><br><strong>პასუხი:</strong> დ) $16\\varphi$",
    tags: [],
    area: "electricity",
    topics: ["potential","charge-conservation"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  }
];
