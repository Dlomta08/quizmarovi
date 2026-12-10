const quizData = [
  // #1
  {
    question: "მოცემული $4q$ და $-q$ მუხტების შემაერთებელ წფეზე, ამ მუხტებს შორის რომელიღაც $A$ წერტილში ელექტრული ველის პოტენციალი ნულის ტოლია. რისი ტოლია $4q$ მუხტიდან $A$ წერტილამდე მანძილის შეფარდება, $q$ მუხტიდან $A$ წერტილამდე მანძილთან?",
    options: ["$\\frac{1}{4}$", "$4$", "$\\frac{4}{5}$", "$\\frac{1}{5}$", "$1$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $q_1=4q$, $q_2=-q$, $\\varphi_A=0$<br><strong>საძიებელია:</strong> $\\frac{r_1}{r_2}$<br><br>წერტილოვანი მუხტის ველის პოტენციალია $\\varphi=\\frac{kq}{r}$, ხოლო ორი მუხტის ველის პოტენციალი მათი პოტენციალების ჯამია:<br>$\\varphi_A=\\frac{k\\cdot4q}{r_1}-\\frac{kq}{r_2}=0$.<br><br>აქედან $\\frac{4}{r_1}=\\frac{1}{r_2}$, ანუ $\\frac{r_1}{r_2}=4$.<br><br><strong>პასუხი:</strong> ბ) $4$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // #2
  {
    taskCount: 2,
    task:"ორი მცირე ზომის ერთნაირი გამტარი ბურთულა დამუხტულია დადებითად $q$ და $9q$ მუხტებით. ორივე დამაგრებულია და ერთმანეთისგან დაშორებულია $r$ მანძილით. უპასუხეთ $2-3$ კითხვებს",
    question: "იპოვეთ მუხტებს შორის ელექტრული განზიდვის ძალის მოდული.",
    options: ["$\\frac{kq^2}{r^2}$", "$\\frac{3kq^2}{r^2}$", "$\\frac{9kq^2}{r^2}$", "$\\frac{10kq^2}{r^2}$", "$\\frac{81kq^2}{r^2}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $q_1=q$, $q_2=9q$, $r$<br><strong>საძიებელია:</strong> $F$<br><br>კულონის კანონით:<br>$F=\\frac{k\\,q_1q_2}{r^2}=\\frac{k\\cdot q\\cdot9q}{r^2}=\\frac{9kq^2}{r^2}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{9kq^2}{r^2}$",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #3
  {
    question: "$q$ მუხტიდან რა მანძილზეა ისეთი წერტილი, სადაც ელექტრული ველის დაძაბულობა $0$-ის ტოლია.",
    options: ["$\\frac{r}{9}$", "$\\frac{r}{4}$", "$\\frac{r}{3}$", "$\\frac{8r}{9}$", "$\\frac{2r}{3}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $q_1=q$, $q_2=9q$, $r$, $E=0$<br><strong>საძიებელია:</strong> მანძილი $x$ მუხტ $q$-დან<br><br>ორივე მუხტი დადებითია, ამიტომ მათ შორის მონაკვეთზე ველები საპირისპიროდაა მიმართული და ერთ წერტილში ერთმანეთს აბათილებს:<br>$\\frac{kq}{x^2}=\\frac{k\\cdot9q}{(r-x)^2}$.<br><br>ფესვის ამოღებით $r-x=3x$, ანუ $x=\\frac{r}{4}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{r}{4}$",
    tags: [],
    area: "electricity",
    topics: ["field-strength","superposition"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // #4
  {
    question: "გამტარი სფეროს რადიუსია $R$, ხოლო მისი მუხტია $Q$. რა მუშაობას შეასრულებს ელექტრული ველი, თუ სფეროს ცენტრიდან $\\frac{R}{2}$ მანძილიდან, მის ზედაპირამდე გადაადგილდება თავისუფალი ელექტრონი. (ელექტრონის მუხტი $q$)",
    options: ["$\\frac{KQq}{3R}$", "$\\frac{3KQq}{4R}$", "$0$", "$\\frac{KQq}{2R}$", "$\\frac{2KQq}{R}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> გამტარი სფერო, $R$, $Q$; ელექტრონი გადაადგილდება $\\frac{R}{2}$-დან ზედაპირამდე<br><strong>საძიებელია:</strong> ველის მუშაობა $A$<br><br>გამტარის შიგნით ელექტროსტატიკური ველი ნულის ტოლია, ამიტომ გამტარის ყველა წერტილს (ზედაპირის ჩათვლით) ერთი და იგივე პოტენციალი აქვს.<br><br>ველის მუშაობა: $A=q(\\varphi_1-\\varphi_2)=0$.<br><br><strong>პასუხი:</strong> გ) $0$",
    tags: [],
    area: "electricity",
    topics: ["gauss","field-work"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #5
  {
    question: "იზოლირებულ სადგამებზე დამაგრებული დამუხტული გამტარი ბირთვებიდან პირველი ბირთვი გამტარი ძაფით შეაერთეს მეორესთან, ხოლო მეორე - მესამესთან (შეერთება ერთდროულად ხდება). ამის შემდეგ პირველი ბირთვის მუხტი აღმოჩნდა $4$მკკ, ხოლო მეორე ბირთვის პოტენციალი $2$ვ. განსაზღვრეთ მესამე ბირთვის ელექტროტევადობა, თუ მოცემული ბირთვების მოცულობების დამოკიდებულება შემდეგია: $V_1=V_2=8V_3.$ (ბირთვის მოცულობა $V = \\frac{4}{3}πR^3 $ სადაც $R$ ბირთვის რადიუსია. ძაფზე მუხტი არ რჩება). ბირთვებს შორის მანძილები ბევრად მეტია მათ რადიუსებზე.",
    options: ["$1$ მკფ", "$\\frac{1}{8}$ მკფ", "$2$ მკფ", "$4$ მკფ", "$64$ მკფ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $q_1=4$ მკკ, $\\varphi=2$ ვ, $V_1=V_2=8V_3$<br><strong>საძიებელია:</strong> $C_3$<br><br>შეერთებულ ბირთვებს შორის მუხტი მანამ გადადის, სანამ მათი პოტენციალები არ გაუტოლდება. ამიტომ სამივე ბირთვის პოტენციალია $\\varphi=2$ ვ.<br><br>პირველი ბირთვის ტევადობა: $C_1=\\frac{q_1}{\\varphi}=\\frac{4}{2}=2$ მკფ.<br><br>ბირთვის ტევადობა მის რადიუსს პროპორციულია: $C=4\\pi\\varepsilon_0R$. $V_1=8V_3$ ნიშნავს $R_1^3=8R_3^3$, ანუ $R_1=2R_3$.<br><br>მაშასადამე $C_3=\\frac{C_1}{2}=1$ მკფ.<br><br><strong>პასუხი:</strong> ა) $1$ მკფ",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #6
  {
    question: "ჰაერიანი ბრტყელი კონდენსატორის ფირფიტებს შორის მანძილი $1$ მმ-ია, ფირფიტებზე მუხტების ზედაპირული სიმკვრივეები შესაბამისად არის $-40$ მკკ/მ² და $40$ მკკ/მ². განსაზღვრეთ კონდენსატორის ელექტროტევადობა, თუ ერთი ფირფიტის მუხტის მოდულია $8$ ნკ. $(\\varepsilon_0$ -ელექტრული მუდმივაა. ჰაერის დიელექტრიკული შეღწევადობა $1$-ის ტოლად ჩათვალეთ)",
    options: ["$0{,}4\\varepsilon_0$ ფ", "$0{,}1\\varepsilon_0$ ფ", "$0{,}8\\varepsilon_0$ ფ", "$0{,}3\\varepsilon_0$ ფ", "$0{,}2\\varepsilon_0$ ფ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $d=1$ მმ $=10^{-3}$ მ, $\\sigma=40$ მკკ/მ², $q=8$ ნკ<br><strong>საძიებელია:</strong> $C$<br><br>ფირფიტის ფართობი: $S=\\frac{q}{\\sigma}=\\frac{8\\cdot10^{-9}}{40\\cdot10^{-6}}=2\\cdot10^{-4}$ მ².<br><br>ბრტყელი კონდენსატორის ტევადობა: $C=\\frac{\\varepsilon_0S}{d}=\\frac{2\\cdot10^{-4}\\,\\varepsilon_0}{10^{-3}}=0{,}2\\varepsilon_0$ ფ.<br><br><strong>პასუხი:</strong> ე) $0{,}2\\varepsilon_0$ ფ",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #7
  {
    question: "განსაზღვეთ $5$ მკფ ელექტროტევადობის ბრტყელი კონდენსატორის ფირფიტებს შორის მანძილი, თუ მისი ფირფიტების ფართობი $25$ სმ²-ია, ხოლო ფირფიტებს შორის სივრცე ავსებულია ნივთიერებით, რომლის დიელექტრიკული შეღწევადობა $4$-ის ტოლია ($\\varepsilon_0$ - ელექტრული მუდმივაა).",
    options: ["$4\\varepsilon_0$ მ", "$2000\\varepsilon_0$ მ", "$\\varepsilon_0$ მ", "$5000\\varepsilon_0$ მ", "$80\\varepsilon_0$ მ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $C=5$ მკფ $=5\\cdot10^{-6}$ ფ, $S=25$ სმ² $=25\\cdot10^{-4}$ მ², $\\varepsilon=4$<br><strong>საძიებელია:</strong> $d$<br><br>$C=\\frac{\\varepsilon\\varepsilon_0S}{d}$, აქედან<br>$d=\\frac{\\varepsilon\\varepsilon_0S}{C}=\\frac{4\\cdot25\\cdot10^{-4}}{5\\cdot10^{-6}}\\,\\varepsilon_0=2000\\varepsilon_0$ მ.<br><br><strong>პასუხი:</strong> ბ) $2000\\varepsilon_0$ მ",
    tags: [],
    area: "electricity",
    topics: ["capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #8
  {
    question: "ბრტყელი კონდენსატორის ენერგიის სიმკვრივეა $W$. რისი ტოლი გახდება მისი ენერგიის სიმკვრივე, თუ ფირფიტებს შორის მანძილს გავზრდით $N$-ჯერ ისე, რომ კონდენსატორს მუდმივი ძაბვის ქსელიდან არ ამოვრთავთ?",
    options: ["$\\sqrt[N]{W}$", "$\\frac{W}{N}$", "$\\frac{W}{N^2}$", "$NW$", "$W^N$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $U=\\text{const}$, $d'=Nd$, ენერგიის სიმკვრივე $W$<br><strong>საძიებელია:</strong> $W'$<br><br>კონდენსატორი წყაროსთანაა მიერთებული, ამიტომ ძაბვა $U$ არ იცვლება. ველის დაძაბულობა $E=\\frac{U}{d}$ მცირდება $N$-ჯერ.<br><br>ენერგიის სიმკვრივე $w=\\frac{\\varepsilon_0E^2}{2}$ დაძაბულობის კვადრატის პროპორციულია, ამიტომ მცირდება $N^2$-ჯერ: $W'=\\frac{W}{N^2}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{W}{N^2}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #9
  {
    question: "$C$ ელექტროტევადობის კონდენსატორის ფირფიტის მუხტია $q$. რა მუშაობას შეასრულებს კონდენსატორის ფირფიტებს შორის არსებული ელექტრული ველი, თუ ფირფიტებს შორის მანძილს შევამცირებთ $3$-ჯერ. კონდენსატორი გამორთულია დენის წყაროდან.",
    options: ["$\\frac{q^2}{2C}$", "$\\frac{q^2}{3C}$", "$\\frac{2q^2}{3C}$", "$\\frac{q^2}{C}$", "$\\frac{3q^2}{4C}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $C$, $q=\\text{const}$, $d'=\\frac{d}{3}$<br><strong>საძიებელია:</strong> ველის მუშაობა $A$<br><br>კონდენსატორი წყაროდან გამორთულია, ამიტომ მუხტი $q$ არ იცვლება. მანძილის 3-ჯერ შემცირებით ტევადობა 3-ჯერ იზრდება: $C'=3C$.<br><br>ველის მუშაობა კონდენსატორის ენერგიის შემცირების ტოლია:<br>$A=\\frac{q^2}{2C}-\\frac{q^2}{2\\cdot3C}=\\frac{q^2}{3C}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{q^2}{3C}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #10
  {
    question: "კონდენსატორის ენერგია არის $E$, მის ფირფიტებს შორის სივრცე სავსეა ნივთიერებით, რომლის დიელექტრიკული შეღწევადობაა $10$. რისი ტოლი გახდება ამ კონდენსატორის ენერგია, თუ მის ფირფიტებს შორის მანძილს შევამცირებთ $4$-ჯერ და ფირფიტებს შორის სივრცეს შევავსებთ ისეთი ნივთიერებით, რომლის დიელექტრიკული შეღწევადობაა $20$. კონდენსატორი ჩართულია მუდმივი ძაბვის წრედში.",
    options: ["$\\frac{E}{2}$", "$8E$", "$3E$", "$\\frac{E}{4}$", "$4E$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $U=\\text{const}$, $\\varepsilon_1=10$, $\\varepsilon_2=20$, $d'=\\frac{d}{4}$, ენერგია $E$<br><strong>საძიებელია:</strong> ახალი ენერგია<br><br>ძაბვა მუდმივია, ამიტომ $W=\\frac{CU^2}{2}$ ტევადობის პროპორციულია.<br><br>$C=\\frac{\\varepsilon\\varepsilon_0S}{d}$: $\\varepsilon$ 2-ჯერ იზრდება, $d$ 4-ჯერ მცირდება, ამიტომ ტევადობა იზრდება $2\\cdot4=8$-ჯერ.<br><br>ენერგიაც 8-ჯერ იზრდება: $8E$.<br><br><strong>პასუხი:</strong> ბ) $8E$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy","dielectrics"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #11
  {
    image: "physics-quizzes/class-10/images/image1.webp",
    question: "ორი ბრტყელი პარალელური ფირფიტით შედგენილი კონდენსატორის ტევადობაა $120$ ნფ. კონდენსატორის ფირფიტებს შორის სივრცის $\\frac{2}{3}$ ნაწილი შეავსეს $\\varepsilon=2$ დიელექტრიკული შეღწევადობის მქონე დიელექტრიკით. რისი ტოლია მიღებული კონდენსატორის ელექტროტევადობა?",
    options: ["$80$ ნფ", "$120$ ნფ", "$160$ ნფ", "$180$ ნფ", "$200$ ნფ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $C_0=120$ ნფ, $\\varepsilon=2$, დიელექტრიკი ავსებს $\\frac{2}{3}$ ნაწილს<br><strong>საძიებელია:</strong> $C$<br><br>ნახაზზე დიელექტრიკი ფარავს ფირფიტების ფართობის $\\frac{2}{3}$-ს, ფირფიტებს შორის მთელ მანძილზე. ასეთი კონდენსატორი ორი პარალელურად შეერთებული კონდენსატორია: ერთი $\\frac{S}{3}$ ფართობით და ჰაერით, მეორე $\\frac{2S}{3}$ ფართობით და დიელექტრიკით.<br><br>$C=\\frac{C_0}{3}+\\varepsilon\\cdot\\frac{2C_0}{3}=\\frac{C_0}{3}+\\frac{4C_0}{3}=\\frac{5C_0}{3}=\\frac{5\\cdot120}{3}=200$ ნფ.<br><br><strong>პასუხი:</strong> ე) $200$ ნფ",
    tags: [],
    area: "electricity",
    topics: ["dielectrics","capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #12
  {
    image: "physics-quizzes/class-10/images/image2.webp",
    question: "სურათზე გამოსახული კონდენსატორებისგან შედგენილი წრედი $A$ და $B$ მომჭერებით ჩართულია მუდმივი ძაბვის ქსელში. $C$ ელექტროტევადობის კონდენსატორის მუხტია $q$, განსაზღვრეთ $4C$ ელექტროტევადობის კონდენსატორის ბოლოებზე ძაბვა.",
    options: ["$\\frac{7q}{5C}$", "$\\frac{4q}{3C}$", "$\\frac{q}{C}$", "$\\frac{2q}{3C}$", "$\\frac{2q}{C}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $C$ კონდენსატორის მუხტი $q$<br><strong>საძიებელია:</strong> $U_{4C}$<br><br>$C$ კონდენსატორის ძაბვაა $\\frac{q}{C}$.<br><br>მარჯვნივ სამი $3C$ კონდენსატორი მიმდევრობითაა შეერთებული, მათი ტევადობაა $\\frac{3C}{3}=C$. ეს შტო $C$ კონდენსატორის პარალელურია, ამიტომ მასზეც იგივე ძაბვაა $\\frac{q}{C}$ და მუხტიც $q$.<br><br>ორივე შტოს ჯამური მუხტი $2q$ გადის $2C$ კონდენსატორზე (ის მათთან მიმდევრობითაა), ამიტომ მისი ძაბვაა $\\frac{2q}{2C}=\\frac{q}{C}$.<br><br>$A$ და $B$ მომჭერებს შორის: $U=\\frac{q}{C}+\\frac{q}{C}=\\frac{2q}{C}$. $4C$ კონდენსატორი პირდაპირაა მიერთებული $A$ და $B$ მომჭერებზე, ამიტომ მისი ძაბვაც $\\frac{2q}{C}$-ია.<br><br><strong>პასუხი:</strong> ე) $\\frac{2q}{C}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["formula","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #13
  {
    image: "physics-quizzes/class-10/images/image3.webp",
    question: "სურათზე გამოსახული კონდენსატორებისგან შედგენილი წრედი $A$ და $B$ მომჭერებით ჩართულია მუდმივი ძაბვის ქსელში. $2C$ ელექტროტევადობის კონდენსატორის მუხტია $q$. რამდენით განსხვავდება $3C$ ელექტროტევადობის კონდენსატორის ბოლოებზე ძაბვა $C$ ელექტროტევადობის კონდენსატორის ბოლოებზე ძაბვისგან?",
    options: ["$\\frac{q}{3C}$", "$\\frac{2q}{3C}$", "$\\frac{q}{2C}$", "$\\frac{2q}{C}$", "$\\frac{3q}{C}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $2C$ კონდენსატორის მუხტი $q$<br><strong>საძიებელია:</strong> $U_{3C}-U_C$<br><br>ნახაზზე $C$ კონდენსატორის ორივე ფირფიტა ერთმანეთთან სადენითაა შეერთებული (მოკლედაა ჩართული), ამიტომ მისი ძაბვა $0$-ია.<br><br>$2C$ და $3C$ პარალელურადაა შეერთებული, ამიტომ მათი ძაბვები ტოლია: $U_{3C}=U_{2C}=\\frac{q}{2C}$.<br><br>სხვაობა: $\\frac{q}{2C}-0=\\frac{q}{2C}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{q}{2C}$",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["formula","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #14
  {
    image: "physics-quizzes/class-10/images/image4.webp",
    question: "სურათზე მოყვანილია $E$ ელექტრული ველის დაძაბულობის $R$ მანძილზე დამოკიდებულების ოთხი გრაფიკი. რომელი გრაფიკი შეიძლება შეესაბამებოდეს უსასრულო, თანაბრად დამუხტული სიბრტყის ელექტრული ველის დაძაბულობის ფირფიტიდან დაშორებაზე დამოკიდებულებას? (მანძილი ათვლილია სიბრტყის ზედაპირიდან)",
    options: ["$1$", "$2$", "$3$", "$4$", "$2$ და $4$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $E(R)$-ის ოთხი გრაფიკი<br><strong>საძიებელია:</strong> უსასრულო დამუხტული სიბრტყის გრაფიკი<br><br>უსასრულო, თანაბრად დამუხტული სიბრტყის ველი ერთგვაროვანია: $E=\\frac{\\sigma}{2\\varepsilon_0}$ არ არის დამოკიდებული სიბრტყიდან მანძილზე.<br><br>ასეთ დამოკიდებულებას ჰორიზონტალური წრფე შეესაბამება, ანუ გრაფიკი 1.<br><br><strong>პასუხი:</strong> ა) $1$",
    tags: [],
    area: "electricity",
    topics: ["gauss"],
    grade: 10,
    difficulty: 1,
    type: ["graph","conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #15
  {
    image: "physics-quizzes/class-10/images/image5.webp",
    question: "სურათზე ორი უსასრულო $3\\sigma$ და $4\\sigma$ მუხტის ზედაპირული სიმკვრივის მქონე, თანაბრად დამუხტული სიბრტყე ერთმანეთს კვეთს მართობულად. განსაზღვრეთ რა ელექტრული ძალით იმოქმედებს ამ ორი სიბრტყის მიერ შექმნილი ელექტრული ველი $A$ წერტილში მოთავსებულ $q$ მუხტზე. ($\\varepsilon_0$ - ელექტრული მუდმივაა)",
    options: ["$\\frac{5q}{4\\varepsilon_0}$", "$\\frac{5\\sigma q}{2\\varepsilon_0}$", "$\\frac{7\\sigma q}{2\\varepsilon_0}$", "$\\frac{\\sigma q}{2\\varepsilon_0}$", "$\\frac{2\\sigma q}{\\varepsilon_0}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\sigma_1=3\\sigma$, $\\sigma_2=4\\sigma$, სიბრტყეები მართობულია, $q$<br><strong>საძიებელია:</strong> $F$<br><br>თითოეული სიბრტყის ველი მის მართობულადაა მიმართული და სიდიდით $E=\\frac{\\sigma}{2\\varepsilon_0}$-ია:<br>$E_1=\\frac{3\\sigma}{2\\varepsilon_0}$, $E_2=\\frac{4\\sigma}{2\\varepsilon_0}$.<br><br>სიბრტყეები ურთიერთმართობულია, ამიტომ ველებიც მართობულია:<br>$E=\\sqrt{E_1^2+E_2^2}=\\frac{5\\sigma}{2\\varepsilon_0}$.<br><br>$F=qE=\\frac{5\\sigma q}{2\\varepsilon_0}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{5\\sigma q}{2\\varepsilon_0}$",
    tags: [],
    area: "electricity",
    topics: ["gauss","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["formula","diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // #16
  {
    image: "physics-quizzes/class-10/images/image6.webp",
    question: "სურათზე მოცემულია გამტარში გამავალი დენის ძალის ძაბვაზე დამოკიდებულების დიაგრამა. ამ დიაგრამის მიხედვით, რა დროში გაივლის გამტარში $40$კ-ის ტოლი მუხტი იმ შემთხვევაში, თუ ძაბვა გამტარის მომჭერებზე $10$ვ-ის ტოლი იქნება?",
    options: ["$4$ წმ", "$8$ წმ", "$10$ წმ", "$12$ წმ", "$16$ წმ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $I(U)$ გრაფიკი, $q=40$ კ, $U=10$ ვ<br><strong>საძიებელია:</strong> $t$<br><br>გრაფიკიდან $U=12$ ვ-ზე $I=3$ ა, ამიტომ $R=\\frac{U}{I}=\\frac{12}{3}=4$ ომი.<br><br>$10$ ვ ძაბვაზე: $I=\\frac{10}{4}=2{,}5$ ა.<br><br>$t=\\frac{q}{I}=\\frac{40}{2{,}5}=16$ წმ.<br><br><strong>პასუხი:</strong> ე) $16$ წმ",
    tags: [],
    area: "electricity",
    topics: ["ohm-section","current-voltage"],
    grade: 10,
    difficulty: 1,
    type: ["compute","graph"],
    method: [],
    tagsReviewed: false
  },
  // #17
  {
    question: "იზოლირებულ სადგამებზე ერთმანეთისაგან შორს დამაგრებული, ორი ერთნაირი გამტარი სფერო, რომელთა მუხტები $4$მკკ და $-2$მკკ, შეაერთეს წვრილი გამტარი ძაფით. მუხტების გადანაწილება მოხდა $0{,}1$წმ დროის შუალედში. ჩათვალეთ, რომ საბოლოოდ ძაფში საერთოდ არ დარჩა მუხტი და განსაზღვრეთ ამ დროს მასში გავლილი დენის ძალის საშუალო მნიშვნელობა.",
    options: ["$20$ მკა", "$10$ მკა", "$50$ მკა", "$30$ მკა", "$40$ მკა"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $q_1=4$ მკკ, $q_2=-2$ მკკ, $t=0{,}1$ წმ<br><strong>საძიებელია:</strong> $I$<br><br>სფეროები ერთნაირია, ამიტომ შეერთების შემდეგ მუხტი თანაბრად ნაწილდება: თითოეულზე $\\frac{4+(-2)}{2}=1$ მკკ.<br><br>პირველი სფეროდან ძაფში გავიდა $4-1=3$ მკკ.<br><br>$I=\\frac{\\Delta q}{t}=\\frac{3\\cdot10^{-6}}{0{,}1}=3\\cdot10^{-5}$ ა $=30$ მკა.<br><br><strong>პასუხი:</strong> დ) $30$ მკა",
    tags: [],
    area: "electricity",
    topics: ["current-voltage","charge-conservation"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #18
  {
    image: "physics-quizzes/class-10/images/image7.webp",
    question: "სურათზე გამოსახული წრედი $A$ და $B$ მომჭერებით ჩართულია მუდმივი $20$ვ ძაბვის ქსელში. შესაბამისი რეზისტორების წინაღობებია: $R_1=1$ ომი, $R_2=2$ ომი, $R_3=4$ ომი, $R_4=6$ ომი და $R_5=3$ ომი. განსაზღვრეთ ძაბვა $R_5$ წინაღობის რეზისტორის ბოლოებზე.",
    options: ["$5$ ვ", "$15$ ვ", "$10$ ვ", "$20$ ვ", "$3$ ვ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $U=20$ ვ, $R_1=1$, $R_2=2$, $R_3=4$, $R_4=6$, $R_5=3$ ომი<br><strong>საძიებელია:</strong> $U_5$<br><br>აღვნიშნოთ $R_2$ და $R_3$ რეზისტორების შეერთების წერტილი $M$-ით, ხოლო $R_3$ და $R_5$ რეზისტორებისა $N$-ით. მაშინ $R_1$ შეერთებულია $A$ და $N$ წერტილებს შორის, $R_2$: $A$ და $M$, $R_3$: $M$ და $N$, $R_4$: $M$ და $B$, $R_5$: $N$ და $B$. ეს ბოგირა სქემაა, რომლის შუა შტოშია $R_3$.<br><br>$\\frac{R_1}{R_5}=\\frac{1}{3}$ და $\\frac{R_2}{R_4}=\\frac{2}{6}=\\frac{1}{3}$, ანუ ბოგირი გაწონასწორებულია: $M$ და $N$ წერტილების პოტენციალები ტოლია და $R_3$-ში დენი არ გადის.<br><br>$R_1$ და $R_5$ მიმდევრობით არის ჩართული $20$ ვ ძაბვაზე: $I=\\frac{20}{1+3}=5$ ა, $U_5=IR_5=5\\cdot3=15$ ვ.<br><br><strong>პასუხი:</strong> ბ) $15$ ვ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #19
  {
    image: "physics-quizzes/class-10/images/image8.webp",
    question: "$C$ ელექტროტევადობის კონდენსატორი დამუხტეს ისე, როგორც სურათზეა ნაჩვენები. განსაზღვრეთ ძაბვა კონდენსატორის შემონაფენებს შორის ($q$ მუხტია).",
    options: ["$\\frac{4q}{C}$", "$\\frac{2q}{C}$", "$\\frac{q}{3C}$", "$\\frac{3q}{C}$", "$\\frac{5q}{7C}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $C$, ფირფიტების მუხტები $12q$ და $4q$<br><strong>საძიებელია:</strong> $U$<br><br>ფირფიტებს შორის ველს ორივე ფირფიტის ველი ქმნის. თითოეული ფირფიტის ველია $\\frac{Q}{2\\varepsilon_0S}$, ხოლო ფირფიტებს შორის ისინი საპირისპიროდაა მიმართული:<br>$E=\\frac{12q}{2\\varepsilon_0S}-\\frac{4q}{2\\varepsilon_0S}=\\frac{4q}{\\varepsilon_0S}$.<br><br>$U=Ed=\\frac{4qd}{\\varepsilon_0S}=\\frac{4q}{C}$, რადგან $C=\\frac{\\varepsilon_0S}{d}$.<br><br>ანუ ძაბვა ისეთივეა, როგორიც $\\frac{12q-4q}{2}=4q$ მუხტით დამუხტული კონდენსატორისა.<br><br><strong>პასუხი:</strong> ა) $\\frac{4q}{C}$",
    tags: [],
    area: "electricity",
    topics: ["gauss","capacitance"],
    grade: 10,
    difficulty: 3,
    type: ["formula","diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // #20
  {
    question: "დენის სიმკვრივე $j$ მართობულია ორი ნივთიერების გამყოფი სიბრტყის, ამ სიბრტყის მუხტის ზედაპირული სიმკვრივეა $\\sigma$, იპოვეთ მეორე ნივთიერების კუთრი წინაღობა, თუ პირველი ნივთიერების კუთრი წინაღობა მეტია მეორე ნივთიერების კუთრი წინაღობაზე და არის $\\rho_1$. ($\\varepsilon_0$ - ელექტრონული მუდმივაა)",
    options: ["$\\frac{\\rho_1\\varepsilon_0 - j\\sigma}{j\\varepsilon_0}$", "$\\frac{j \\rho_1 \\varepsilon_0}{j \\varepsilon_0}$", "$\\frac{j \\rho_1 \\varepsilon_0 - \\sigma}{j}$", "$\\frac{j \\rho_1 \\varepsilon_0 - \\sigma}{\\varepsilon_0}$", "$\\frac{j \\rho_1 \\varepsilon_0 - \\sigma}{j \\varepsilon_0}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $j$, $\\sigma$, $\\rho_1>\\rho_2$<br><strong>საძიებელია:</strong> $\\rho_2$<br><br>ომის კანონი ლოკალური ფორმით: $E=\\rho j$. დენის სიმკვრივე ორივე ნივთიერებაში ერთნაირია, ამიტომ $E_1=\\rho_1j$, $E_2=\\rho_2j$, და რადგან $\\rho_1>\\rho_2$, $E_1>E_2$.<br><br>გაუსის თეორემით, გამყოფ ზედაპირზე დაძაბულობის ნახტომი მისი მუხტით განისაზღვრება: $E_1-E_2=\\frac{\\sigma}{\\varepsilon_0}$ (მოდულით).<br><br>$j(\\rho_1-\\rho_2)=\\frac{\\sigma}{\\varepsilon_0}$, აქედან $\\rho_2=\\rho_1-\\frac{\\sigma}{j\\varepsilon_0}=\\frac{j\\rho_1\\varepsilon_0-\\sigma}{j\\varepsilon_0}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{j\\rho_1\\varepsilon_0-\\sigma}{j\\varepsilon_0}$",
    tags: [],
    area: "electricity",
    topics: ["current-density","gauss"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #21
  {
    question: "გამტარ ცინლინდრში, რომელშიც მისი სიგრძის გასწვრივ გადის მუდმივი დენი, განივკვეთის ფართობი აქვს $S$. განსაზღვრეთ გამტარში ელექტრული ველის დაძაბულობა, თუ მასში $q$ მუხტი გადის $t$ დროში. გამტარის კუთრი წინაღობაა $\\rho$.",
    options: ["$\\frac{1}{Sq\\rho t}$", "$\\frac{Sq}{\\rho t}$", "$\\frac{\\rho q}{St}$", "$\\frac{qt}{S\\rho}$", "$\\frac{Sqt}{\\rho}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $S$, $q$, $t$, $\\rho$<br><strong>საძიებელია:</strong> $E$<br><br>დენის ძალა $I=\\frac{q}{t}$, დენის სიმკვრივე $j=\\frac{I}{S}=\\frac{q}{St}$.<br><br>ომის კანონი ლოკალური ფორმით: $E=\\rho j=\\frac{\\rho q}{St}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{\\rho q}{St}$",
    tags: [],
    area: "electricity",
    topics: ["current-density"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #22
  {
    image: "physics-quizzes/class-10/images/image9.webp",
    question: "სურათზე გამოსახული წრედი ჩართულია $12$ვ ძაბვის ქსელში, განსაზღვრეთ წრედში გამოყოფილი სრული სიმძლავრე, თუ ყველა რეზისტორი ერთნაირია და თითოეულის წინაღობა $10$ ომია (სადენების წინაღობა არ გაითვალისწინოთ).",
    options: ["$1$ ვტ", "$3$ ვტ", "$12$ ვტ", "$6$ ვტ", "$9$ ვტ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $U=12$ ვ, ყველა $R=10$ ომი<br><strong>საძიებელია:</strong> $P$<br><br>$R_5$-ის მარჯვენა ბოლო ქვედა სადენთანაა შეერთებული, ამიტომ $R_5$ და $R_4$ პარალელურია: $R_{45}=\\frac{10}{2}=5$ ომი.<br><br>$R_3$ მათთან მიმდევრობითაა: $5+10=15$ ომი. ეს შტო $R_2$-ის პარალელურია: $\\frac{15\\cdot10}{15+10}=6$ ომი.<br><br>$R_1$-თან ერთად: $R=6+10=16$ ომი.<br><br>$P=\\frac{U^2}{R}=\\frac{144}{16}=9$ ვტ.<br><br><strong>პასუხი:</strong> ე) $9$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #23
  {
    image: "physics-quizzes/class-10/images/image10.webp",
    question: "$P$ სიმძლავრესა და $U$ ძაბვაზე გაანგარიშებული $5$ ერთნაირი ნათურა $A$ და $B$ მომჭერებით ჩართულია $U$ ძაბვის ქსელში ისე როგორც სურათზეა გამოსახული. განსაზღვრეთ წრედში გამოყოფილი სრული სიმძლავრე (სადენების წინაღობა არ გაითვალისწინოთ).",
    options: ["$P$", "$\\frac{P}{2}$", "$5P$", "$\\frac{P}{4}$", "$12P$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> 5 ერთნაირი ნათურა ($P$, $U$), ქსელის ძაბვა $U$<br><strong>საძიებელია:</strong> სრული სიმძლავრე<br><br>თითოეული ნათურის წინაღობაა $R=\\frac{U^2}{P}$.<br><br>პირველი ნათურის შემდეგ წრედი ორ შტოდ იყოფა: 2 და 3 ნათურები მიმდევრობით ($2R$) და 4 და 5 ნათურები მიმდევრობით ($2R$). ეს შტოები პარალელურია: $\\frac{2R}{2}=R$.<br><br>პირველ ნათურასთან ერთად წრედის წინაღობა: $R+R=2R$.<br><br>სრული სიმძლავრე: $\\frac{U^2}{2R}=\\frac{P}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{P}{2}$",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["formula","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // #24
  {
    image: "physics-quizzes/class-10/images/image10.webp",
    question: "$P$ სიმძლავრესა და $U$ ძაბვაზე გაანგარიშებული $5$ ერთნაირი ნათურა $A$ და $B$ მომჭერებით ჩართულია $U$ ძაბვის ქსელში ისე როგორც სურათზეა გამოსახული. განსაზღვრეთ მე-$3$ ნათურაზე გამოყოფილი სითბო $T$ დროის განმავლობაში (სადენების წინაღობა არ გაითვალისწინოთ).",
    options: ["$\\frac{PT}{16}$", "$PT$", "$\\frac{PT}{5}$", "$3PT$", "$\\frac{PT}{4}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> 5 ერთნაირი ნათურა ($P$, $U$), ქსელის ძაბვა $U$, დრო $T$<br><strong>საძიებელია:</strong> მე-3 ნათურის სითბო $Q$<br><br>წინა ამოცანის მსგავსად, წრედის წინაღობაა $2R$, სადაც $R=\\frac{U^2}{P}$. მთლიანი დენი: $I=\\frac{U}{2R}$.<br><br>ორი შტოს წინაღობა ტოლია, ამიტომ დენი თანაბრად იყოფა: მე-3 ნათურაში გადის $\\frac{I}{2}=\\frac{U}{4R}$.<br><br>ჯოულ-ლენცის კანონით: $Q=\\left(\\frac{U}{4R}\\right)^2RT=\\frac{U^2}{16R}\\,T=\\frac{PT}{16}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{PT}{16}$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 10,
    difficulty: 2,
    type: ["formula","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
    // #25
  {
    image: "physics-quizzes/class-10/images/image6.webp",
    question: "სურათზე მოცემულია გამტარში გამავალი დენის ძალის ძაბვაზე დამოკიდებულების გრაფიკი. რისი ტოლია გამტარზე გამოყოილი სიმძლავრე მის ბოლოებზე მოდებული $8$ვ ძაბვის შემთხვევაში.",
    options: ["$8$ ვტ", "$18$ ვტ", "$36$ ვტ", "$9$ ვტ", "$16$ ვტ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $I(U)$ გრაფიკი, $U=8$ ვ<br><strong>საძიებელია:</strong> $P$<br><br>გრაფიკიდან $U=12$ ვ-ზე $I=3$ ა, ამიტომ $R=\\frac{12}{3}=4$ ომი.<br><br>$P=\\frac{U^2}{R}=\\frac{8^2}{4}=16$ ვტ.<br><br><strong>პასუხი:</strong> ე) $16$ ვტ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["compute","graph"],
    method: [],
    tagsReviewed: false
  }
];
