const quizData = [
  // 1
  {
    question: "როდესაც რხევით კონტურში კონდენსატორის მაქსიმალური მუხტია $q_0$, ხოლო მაქსიმალური დენის ძალა $I_0$, მაშინ კონტურში ელექტრომაგნიტური რხევების პერიოდია",
    options: ["$\\dfrac{\\pi q_0}{2I_0}$", "$\\dfrac{2\\pi q_0}{I_0}$", "$\\dfrac{2\\pi I_0}{q_0}$", "$\\dfrac{2\\pi I_0^2}{q_0^2}$", "$\\dfrac{2\\pi q_0^2}{I_0^2}$"],
    correct: 1,
    solution: "$q=q_0\\cos\\omega t$ ⇒ $I_0=q_0\\omega$ ⇒ $\\omega=\\frac{I_0}{q_0}$.<br><br>$T=\\frac{2\\pi}\\omega=\\frac{2\\pi q_0}{I_0}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{2\\pi q_0}{I_0}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "რხევით კონტურში მაქსიმალური დენის ძალაა $I_0$, ხოლო მაქსიმალური ძაბვა — $u_0$. დენის ძალა იმ მომენტში, როდესაც ძაბვა კონდენსატორზე $0{,}8u_0$-ია, არის:",
    options: ["$0{,}2I_0$", "$0{,}25I_0$", "$0{,}4I_0$", "$0{,}6I_0$", "$0{,}8I_0$"],
    correct: 3,
    solution: "ენერგიის შენახვა: $\\frac{Cu^2}2+\\frac{Li^2}2=\\frac{Cu_0^2}2=\\frac{LI_0^2}2$ ⇒ $\\left(\\frac u{u_0}\\right)^2+\\left(\\frac i{I_0}\\right)^2=1$.<br><br>$\\left(\\frac i{I_0}\\right)^2=1-0{,}64=0{,}36$ ⇒ $i=0{,}6I_0$.<br><br><strong>პასუხი:</strong> დ) $0{,}6I_0$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 3
  {
    question: "რხევითი კონტურის კოჭაში მაქსიმალური დენის ძალაა $I$. მაშინ როდესაც კონდენსატორის ენერგია კოჭას ენერგიას გაუტოლდება, დენის ძალა კოჭაში იქნება",
    options: ["$\\dfrac{I}{8}$", "$\\dfrac{I}{4}$", "$\\dfrac{I}{2\\sqrt{2}}$", "$\\dfrac{I}{2}$", "$\\dfrac{I}{\\sqrt{2}}$"],
    correct: 4,
    solution: "ენერგიები ტოლია ⇒ კოჭას ენერგია სრულის ნახევარია: $\\frac{Li^2}2=\\frac12\\cdot\\frac{LI^2}2$ ⇒ $i=\\frac I{\\sqrt2}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{I}{\\sqrt{2}}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 4
  {
    question: "დენის ძალა დროის მიხედვით ისე იცვლება, როგორც პირველ სურათზეა გამოსახული. რისი ტოლია დენის ძალის ეფექტური მნიშვნელობა?",
    image: "physics-quizzes/class-11/images/2019-20-q2-1.webp",
    options: ["$\\dfrac{I_0}{8}$", "$\\dfrac{I_0}{4}$", "$\\dfrac{I_0}{\\sqrt{8}}$", "$\\dfrac{I_0}{2}$", "$\\dfrac{I_0}{\\sqrt{2}}$"],
    correct: 3,
    solution: "ეფექტური მნიშვნელობა: $I_{ეფ}^2=\\frac1T\\int I^2dt$.<br><br>პერიოდის მეოთხედში $I=I_0$, დანარჩენ დროს ნული: $I_{ეფ}^2=\\frac{I_0^2}{4}$ ⇒ $I_{ეფ}=\\frac{I_0}2$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{I_0}{2}$",
    tags: [],
    area: "oscillations",
    topics: ["ac-power"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "მათემატიკური ქანქარას სიგრძის $5$ სმ-ით შემცირებისას რხევის სიხშირე $1{,}5$-ჯერ იზრდება. რისი ტოლი იყო დამოკლებამდე მათემატიკური ქანქარას სიგრძე?",
    options: ["$6$ სმ", "$7{,}5$ სმ", "$8$ სმ", "$9$ სმ", "$12$ სმ"],
    correct: 3,
    solution: "$\\nu\\sim\\frac1{\\sqrt l}$ ⇒ $\\sqrt{\\frac l{l-5}}=1{,}5$ ⇒ $l=2{,}25(l-5)$ ⇒ $l=9$ სმ.<br><br><strong>პასუხი:</strong> დ) $9$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 6
  {
    question: "ჰორიზონტალურად დაჭიმულ მავთულზე უხახუნოდ სრიალებს $3m$ მასის გახვრეტილი ძელაკი, რომელზეც ძაფით ჩამოკიდებულია $m$ მასის ბურთულა. ძელაკი დააფიქსირეს. თუ ბურთულას გადავხრით $d$ მანძილზე (სურ. 2) და შემდეგ ორივე სხეულს ერთდროულად გავათავისუფლებთ, მაშინ ძელაკის რხევის ამპლიტუდა იქნება",
    image: "physics-quizzes/class-11/images/2019-20-q2-2.webp",
    options: ["$\\dfrac{d}{9}$", "$\\dfrac{d}{6}$", "$\\dfrac{d}{4}$", "$\\dfrac{d}{3}$", "$\\dfrac{d}{2}$"],
    correct: 2,
    solution: "ჰორიზონტალურად გარე ძალები არ მოქმედებს და სისტემა თავიდან უძრავია ⇒ მასათა ცენტრი ჰორიზონტალურად არ გადაადგილდება: $3m\\,\\Delta x_ძ+m\\,\\Delta x_ბ=0$.<br><br>ბურთულის გადახრა ძელაკის მიმართ $d$-დან $-d$-მდე იცვლება; ძელაკის მდებარეობა: $x_ძ=-\\frac{m}{4m}\\cdot(\\text{გადახრა})$ ⇒ ამპლიტუდა $\\frac d4$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{d}{4}$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics","center-of-mass"],
    grade: 11,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "თუ გლუვ ჰორიზონტალურ ზედაპირზე მდებარე კედელზე ზამბარით მიმაგრებული ძელაკის მცირე რხევების პერიოდია $T$, მაშინ ამავე ზამბარითა და ორი ისეთივე ძელაკით შედგენილი სისტემის რხევების პერიოდია (სურ. 3)",
    image: "physics-quizzes/class-11/images/2019-20-q2-3.webp",
    options: ["$\\dfrac{T}{2}$", "$\\dfrac{T}{\\sqrt{2}}$", "$T$", "$\\sqrt{2}T$", "$2T$"],
    correct: 1,
    solution: "ორ ძელაკიან სისტემაში ზამბარის შუა წერტილი უძრავია. თითოეული ძელაკი ზამბარის ნახევარზე ირხევა, რომლის სიხისტეა $2k$.<br><br>$T'=2\\pi\\sqrt{\\frac m{2k}}=\\frac T{\\sqrt2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{T}{\\sqrt{2}}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "ზამბარაზე მიმაგრებული სხეულის რხევისას, იმ მომენტში, როცა სისტემის პოტენციალური ენერგია $8$-ჯერ მეტია კინეტიკურზე, სხეულის სიჩქარეა $V$. სხეულის სიჩქარე წონასწორობის მდებარეობის გავლის მომენტში არის (წონასწორობის მდებარეობაში პოტენციური ენერგია ნულია)",
    options: ["$\\sqrt{3}V$", "$2V$", "$2\\sqrt{3}V$", "$3V$", "$4V$"],
    correct: 3,
    solution: "$E_p=8E_k$ ⇒ სრული ენერგია $9E_k=9\\cdot\\frac{mV^2}2$.<br><br>წონასწორობის მდებარეობაში მთელი ენერგია კინეტიკურია: $\\frac{mv^2}2=9\\frac{mV^2}2$ ⇒ $v=3V$.<br><br><strong>პასუხი:</strong> დ) $3V$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 9
  {
    question: "როდესაც $8$ წმ-ის განმავლობაში ტალღა ვრცელდება ორი ტალღის სიგრძის ტოლ მანძილზე, მაშინ ტალღაში რხევის სიხშირეა",
    options: ["$\\dfrac{1}{8}$ ჰც", "$\\dfrac{1}{4}$ ჰც", "$\\dfrac{1}{2}$ ჰც", "$4$ ჰც", "$8$ ჰც"],
    correct: 1,
    solution: "ტალღა ერთ პერიოდში ერთ ტალღის სიგრძეს გადის ⇒ $2T=8$ წმ, $T=4$ წმ.<br><br>$\\nu=\\frac14$ ჰც.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{1}{4}$ ჰც",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "როდესაც რხევითი კონტურის პარალელურად შეერთებულ ორ ერთნაირ კონდენსატორს მიმდევრობით შევაერთებთ, მაშინ რხევითი კონტურის საკუთარი რხევის სიხშირე",
    options: ["ორჯერ გაიზრდება", "ორჯერ შემცირდება", "ოთხჯერ გაიზრდება", "ოთხჯერ შემცირდება", "არ შეიცვლება"],
    correct: 0,
    solution: "პარალელურად $2C$, მიმდევრობით $\\frac C2$ — ტევადობა $4$-ჯერ მცირდება.<br><br>$\\nu=\\frac1{2\\pi\\sqrt{LC}}\\sim\\frac1{\\sqrt C}$ ⇒ სიხშირე ორჯერ იზრდება.<br><br><strong>პასუხი:</strong> ა) ორჯერ გაიზრდება",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","capacitor-circuits"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 11
  {
    question: "ერთგვაროვან მაგნიტურ ველში თანაბრად მბრუნავ მართკუთხა გამტარ ჩარჩოში დენის ძალა მაქსიმალურია იმ მომენტში, როდესაც ჩარჩოს სიბრტყის მართობი ინდუქციის წირებთან ქმნის",
    options: ["$0^\\circ$-იან კუთხეს", "$30^\\circ$-იან კუთხეს", "$45^\\circ$-იან კუთხეს", "$60^\\circ$-იან კუთხეს", "$90^\\circ$-იან კუთხეს"],
    correct: 4,
    solution: "$\\Phi=BS\\cos\\alpha$, $\\mathcal E=BS\\omega\\sin\\alpha$ ($\\alpha$ — ნორმალსა და ინდუქციას შორის).<br><br>ემძ და დენი მაქსიმალურია, როცა $\\sin\\alpha=1$, ე.ი. ნორმალი ინდუქციის წირების მართობულია ($90^\\circ$).<br><br><strong>პასუხი:</strong> ე) $90^\\circ$-იან კუთხეს",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law","motor-generator"],
    grade: 11,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "თუ ტრანსფორმატორს ჩავრთავთ მუდმივი დენის წყაროსთან, მაშინ:",
    options: [
      "იგი იმუშავებს ნორმალურად",
      "არცერთ გრაგნილში დენი არ გაივლის",
      "მეორად გრაგნილში გამავალი დენი ტრანსფორმატორს გაახურებს და შეიძლება მწყობრიდან გამოვიდეს",
      "პირველად გრაგნილში გამავალი დენით ტრანსფორმატორი გახურდება და შეიძლება მწყობრიდან გამოვიდეს",
      "ორივე გრაგნილში გამავალი დენით ტრანსფორმატორი გამოვა მწყობრიდან"
    ],
    correct: 3,
    solution: "მუდმივი დენი მაგნიტურ ნაკადს არ ცვლის — მეორად გრაგნილში ემძ არ აღიძვრება.<br><br>პირველადი გრაგნილის წინაღობას მხოლოდ მისი მცირე აქტიური წინაღობა ქმნის (ინდუქციური წინაღობა არ არის): დენი ძალიან დიდია და გრაგნილს ახურებს.<br><br><strong>პასუხი:</strong> დ) პირველად გრაგნილში გამავალი დენით ტრანსფორმატორი გახურდება და შეიძლება მწყობრიდან გამოვიდეს",
    tags: [],
    area: "oscillations",
    topics: ["transformer","self-induction"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "გარკვეული ლითონიდან ფოტოეფექტის დროს ამოტყორცნილი ელექტრონის კინეტიკური ენერგია $2$-ჯერ მეტია გამოსვლის მუშაობაზე. რამდენჯერ მეტია ლითონზე დაცემული სინათლის სიხშირე წითელი საზღვრის შესაბამის სიხშირეზე?",
    options: ["$1{,}5$-ჯერ", "$2$-ჯერ", "$2{,}5$-ჯერ", "$3$-ჯერ", "$4$-ჯერ"],
    correct: 3,
    solution: "$hf=A+E_k=A+2A=3A$, ხოლო $A=hf_0$ ⇒ $f=3f_0$.<br><br><strong>პასუხი:</strong> დ) $3$-ჯერ",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "ლითონი დაასხივეს ჯერ $3 \\cdot 10^{-7}$ მ, შემდეგ კი $6 \\cdot 10^{-7}$ მ ტალღის სიგრძის სინათლით. აღმოჩნდა, რომ ამ ორ შემთხვევაში ამოტყორცნილი ელექტრონების სიჩქარეები $2$-ჯერ განსხვავდებოდნენ ერთმანეთისგან. განსაზღვრეთ ამ ლითონიდან ელექტრონის გამოსვლის მუშაობა. ვაკუუმში სინათლის სიჩქარეა $3 \\cdot 10^8$ მ/წმ, პლანკის მუდმივაა $6{,}63 \\cdot 10^{-34}$ ჯ·წმ.",
    options: ["$1{,}1 \\cdot 10^{-19}$ ჯ", "$4{,}2 \\cdot 10^{-19}$ ჯ", "$7{,}4 \\cdot 10^{-19}$ ჯ", "$2{,}21 \\cdot 10^{-19}$ ჯ", "$3{,}3 \\cdot 10^{-19}$ ჯ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\lambda_1=3\\cdot10^{-7}$ მ, $\\lambda_2=6\\cdot10^{-7}$ მ, $v_1=2v_2$<br><strong>საძიებელია:</strong> $A$<br><br>ფოტონების ენერგიები: $\\frac{hc}{\\lambda_1}=6{,}63\\cdot10^{-19}$ ჯ, $\\frac{hc}{\\lambda_2}=3{,}315\\cdot10^{-19}$ ჯ.<br><br>$v_1=2v_2$ ⇒ $E_{k1}=4E_{k2}$: $6{,}63\\cdot10^{-19}-A=4(3{,}315\\cdot10^{-19}-A)$ ⇒ $3A=6{,}63\\cdot10^{-19}$ ⇒ $A=2{,}21\\cdot10^{-19}$ ჯ.<br><br><strong>პასუხი:</strong> დ) $2{,}21 \\cdot 10^{-19}$ ჯ",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "რა პოტენციალამდე დაიმუხტება ლითონი $f$ სიხშირის სინათლით, თუ გამოსვლის მუშაობაა $A$, პლანკის მუდმივაა $h$, ელემენტარული მუხტის მოდულია $e$? $hf > A$. პოტენციალი ნულად ითვლება უსასრულობაში.",
    options: ["$\\dfrac{hf - A}{e}$", "$\\dfrac{A + hf}{e}$", "$\\dfrac{A - hf}{e}$", "$e(hf - A)$", "$0$, რადგანაც ფოტოეფექტი არ მოხდება"],
    correct: 0,
    solution: "ელექტრონები ტოვებს ლითონს, სანამ მისი დადებითი პოტენციალი მათ არ შეაჩერებს: $e\\varphi=E_{k\\,max}=hf-A$.<br><br>$\\varphi=\\frac{hf-A}e$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{hf - A}{e}$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "როდესაც ელექტრომაგნიტური ტალღა ვაკუუმიდან გადადის რაიმე გარემოში, მაშინ ტალღის",
    options: [
      "სიჩქარე და სიგრძე მცირდება",
      "სიჩქარე და სიგრძე იზრდება",
      "სიჩქარე მცირდება, სიგრძე იზრდება",
      "სიჩქარე იზრდება, სიგრძე მცირდება",
      "სიჩქარე მცირდება, სიგრძე არ იცვლება"
    ],
    correct: 0,
    solution: "გარემოში სიჩქარე $v=\\frac cn$ მცირდება, სიხშირე უცვლელია ⇒ ტალღის სიგრძე $\\lambda=\\frac v\\nu$ მცირდება.<br><br><strong>პასუხი:</strong> ა) სიჩქარე და სიგრძე მცირდება",
    tags: [],
    area: "oscillations",
    topics: ["em-waves","refraction"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "ელექტრული მუხტი ელექტრომაგნიტურ ტალღას ასხივებს",
    options: ["ყოველთვის", "ნებისმიერი მოძრაობისას", "მხოლოდ თანაბარი მოძრაობისას", "მხოლოდ ჰარმონიული რხევითი მოძრაობისას", "ნებისმიერი აჩქარებული მოძრაობისას"],
    correct: 4,
    solution: "მუხტი ასხივებს მხოლოდ აჩქარებით მოძრაობისას (მუდმივი სიჩქარით მოძრავი მუხტი არ ასხივებს).<br><br><strong>პასუხი:</strong> ე) ნებისმიერი აჩქარებული მოძრაობისას",
    tags: [],
    area: "oscillations",
    topics: ["em-waves"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "თუ ზამბარაზე დაკიდებულმა სხეულმა იგი $10$ სმ-ით გაჭიმა, მაშინ ამ სისტემის ვერტიკალური რხევების პერიოდია:",
    options: ["$0{,}1$ წმ", "$0{,}2$ წმ", "$0{,}2\\pi$ წმ", "$\\pi$ წმ", "$2\\pi$ წმ"],
    correct: 2,
    solution: "$k\\Delta l=mg$ ⇒ $T=2\\pi\\sqrt{\\frac{\\Delta l}g}=2\\pi\\sqrt{\\frac{0{,}1}{10}}=0{,}2\\pi$ წმ.<br><br><strong>პასუხი:</strong> გ) $0{,}2\\pi$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "ჰორიზონტალური ზამბარიანი ქანქარას რხევის პერიოდია $T$. ზამბარა გამოიყვანეს წონასწორობის მდებარეობიდან და გაუშვეს ხელი. ამ მომენტიდან რა უმცირესი დროის შემდეგ გახდება კინეტიკური ენერგია პოტენციალურზე $3$-ჯერ მეტი?",
    options: ["$\\dfrac{T}{12}$", "$\\dfrac{T}{8}$", "$\\dfrac{T}{4}$", "$\\dfrac{T}{6}$", "$\\dfrac{T}{3}$"],
    correct: 3,
    solution: "$x=A\\cos\\omega t$; $E_k=3E_p$ ⇒ $E_p=\\frac14E$ ⇒ $x=\\frac A2$.<br><br>$\\cos\\omega t=\\frac12$ ⇒ $\\omega t=\\frac\\pi3$ ⇒ $t=\\frac T6$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{T}{6}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "თუ გამომუშავებულ ელექტრულ ენერგიას $11$ კვ ძაბვის ნაცვლად გადავცემთ $110$ კვ ძაბვით, მაშინ გადამცემ ხაზში სითბური დანაკარგები მცირდება",
    options: ["$10$-ჯერ", "$25$-ჯერ", "$50$-ჯერ", "$100$-ჯერ", "$1000$-ჯერ"],
    correct: 3,
    solution: "სიმძლავრე იგივეა: $I=\\frac PU$ ⇒ ძაბვის $10$-ჯერ გაზრდით დენი $10$-ჯერ მცირდება.<br><br>დანაკარგები $I^2R$ — $100$-ჯერ მცირდება.<br><br><strong>პასუხი:</strong> დ) $100$-ჯერ",
    tags: [],
    area: "oscillations",
    topics: ["transformer","current-work-power"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 21
  {
    question: "განრთული ჩამრთველის შემთხვევაში კონდენსატორის მუხტია $q$ (სურ. 4). განსაზღვრეთ მაქსიმალური დენის ძალა $L_1$ ინდუქციურობის კოჭაში ჩამრთველის ჩართვის შემდეგ.",
    image: "physics-quizzes/class-11/images/2019-20-q2-4.webp",
    options: [
      "$I_{1\\max} = q\\sqrt{\\dfrac{L_1}{CL_2(L_1 + L_2)}}$",
      "$I_{1\\max} = q\\sqrt{\\dfrac{L_2}{CL_1(L_1 + L_2)}}$",
      "$I_{1\\max} = q\\sqrt{\\dfrac{L_2}{CL_1^2}}$",
      "$I_{1\\max} = q\\sqrt{\\dfrac{L_1}{CL_2^2}}$",
      "$I_{1\\max} = q\\sqrt{\\dfrac{L_1 + L_2}{CL_1^2}}$"
    ],
    correct: 1,
    solution: "პარალელური კოჭების ინდუქციურობა $L=\\frac{L_1L_2}{L_1+L_2}$; მაქსიმალური საერთო დენი: $\\frac{q^2}{2C}=\\frac{LI^2}2$ ⇒ $I=\\frac q{\\sqrt{LC}}$.<br><br>კოჭებზე ძაბვა ერთია ⇒ $L_1I_1=L_2I_2$, დენი ინდუქციურობის უკუპროპორციულად ნაწილდება: $I_1=I\\frac{L_2}{L_1+L_2}$.<br><br>$I_1=q\\sqrt{\\frac{L_1+L_2}{CL_1L_2}}\\cdot\\frac{L_2}{L_1+L_2}=q\\sqrt{\\frac{L_2}{CL_1(L_1+L_2)}}$.<br><br><strong>პასუხი:</strong> ბ) $I_{1\\max} = q\\sqrt{\\dfrac{L_2}{CL_1(L_1 + L_2)}}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","self-induction"],
    grade: 11,
    difficulty: 3,
    type: ["diagram"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 22
  {
    question: "განრთული ჩამრთველის დროს $C_1 = C$ ტევადობის კონდენსატორი დამუხტულია $U$ ძაბვამდე, ხოლო $C_2 = 3C$ ტევადობის კონდენსატორი დაუმუხტავია (სურ. 5). განსაზღვრეთ მაქსიმალური დენის ძალა $L$ ინდუქციურობის კოჭაში ჩამრთველის ჩართვის შემდეგ.",
    image: "physics-quizzes/class-11/images/2019-20-q2-5.webp",
    options: ["$U\\sqrt{\\dfrac{C}{4L}}$", "$U\\sqrt{\\dfrac{C}{3L}}$", "$U\\sqrt{\\dfrac{2C}{3L}}$", "$U\\sqrt{\\dfrac{C}{2L}}$", "$U\\sqrt{\\dfrac{3C}{4L}}$"],
    correct: 4,
    solution: "დენი მაქსიმალურია, როცა კოჭაზე ძაბვა ნულია, ე.ი. კონდენსატორების ძაბვები ტოლდება. თუ გადავიდა $Q$ მუხტი: $\\frac{CU-Q}C=\\frac Q{3C}$ ⇒ $Q=\\frac{3CU}4$.<br><br>ამ დროს კონდენსატორების ენერგია: $\\frac{(CU/4)^2}{2C}+\\frac{(3CU/4)^2}{6C}=\\frac{CU^2}{32}+\\frac{3CU^2}{32}=\\frac{CU^2}8$.<br><br>$\\frac{LI^2}2=\\frac{CU^2}2-\\frac{CU^2}8=\\frac{3CU^2}8$ ⇒ $I=U\\sqrt{\\frac{3C}{4L}}$.<br><br><strong>პასუხი:</strong> ე) $U\\sqrt{\\dfrac{3C}{4L}}$",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit","capacitor-circuits"],
    grade: 11,
    difficulty: 3,
    type: ["diagram"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 23
  {
    question: "წრედის ABC უბანზე გადის ჰარმონიულად ცვლადი დენი (სურ. 6). AB უბანზე ძაბვის მოქმედი მნიშვნელობა $60$ ვ-ია, ხოლო AC უბანზე $100$ ვ. რისი ტოლია ძაბვის მოქმედი მნიშვნელობა BC უბანზე?",
    image: "physics-quizzes/class-11/images/2019-20-q2-6.webp",
    options: ["$\\dfrac{80}{\\sqrt{2}}$ ვ", "$\\dfrac{40}{\\sqrt{2}}$ ვ", "$40$ ვ", "$80$ ვ", "$80\\sqrt{2}$ ვ"],
    correct: 3,
    solution: "რეზისტორზე ძაბვა დენთან ფაზაშია, კოჭაზე დენს $90^\\circ$-ით უსწრებს ⇒ ძაბვები ვექტორულად იკრიბება: $U_{AC}^2=U_{AB}^2+U_{BC}^2$.<br><br>$U_{BC}=\\sqrt{100^2-60^2}=80$ ვ.<br><br><strong>პასუხი:</strong> დ) $80$ ვ",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "AB უბანზე მოდებულია ჰარმონიულად ცვლადი ძაბვა (სურ. 7). დენის ძალის მოქმედი მნიშვნელობა კოჭაში $4$ ა-ია, ხოლო კონდენსატორში $3$ ა. რისი ტოლია უბანზე სრული დენის ძალის მოქმედი მნიშვნელობა?",
    image: "physics-quizzes/class-11/images/2019-20-q2-7.webp",
    options: ["$1$ ა", "$\\sqrt{2}$ ა", "$5$ ა", "$5\\sqrt{2}$ ა", "$7$ ა"],
    correct: 0,
    solution: "პარალელურ შტოებზე ძაბვა ერთია; კოჭის დენი ძაბვას $90^\\circ$-ით ჩამორჩება, კონდენსატორისა — $90^\\circ$-ით უსწრებს. ისინი საწინააღმდეგო ფაზაშია.<br><br>$I=4-3=1$ ა.<br><br><strong>პასუხი:</strong> ა) $1$ ა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "გემის მცირე ვერტიკალური რხევის პერიოდია $T$. გემის დატვირთვის შემდეგ რხევის პერიოდი გახდა $T\\sqrt{3/2}$. განსაზღვრეთ ტვირთის მასა. ჩათვალეთ, რომ წყლის ზედაპირთან გემის კვეთის ფართობი დატვირთვამდეც და დატვირთვის შემდეგაც არის $S$, წყლის სიმკვრივეა $\\rho$, ხოლო თავისუფალი ვარდნის აჩქარებაა $g$.",
    options: ["$\\dfrac{\\rho g S T^2}{4\\pi^2}$", "$\\dfrac{\\rho g S T^2}{4}$", "$\\dfrac{\\rho g S T^2}{8\\pi^2}$", "$\\dfrac{3\\rho g S T^2}{4\\pi^2}$", "$\\dfrac{3\\rho g S T^2}{8\\pi^2}$"],
    correct: 2,
    solution: "გემის $x$-ით ჩაძირვისას ამომგდები ძალა $\\rho gSx$-ით იზრდება ⇒ „სიხისტე“ $k=\\rho gS$, $T=2\\pi\\sqrt{\\frac M{\\rho gS}}$.<br><br>$\\frac{T'^2}{T^2}=\\frac{M+m}{M}=\\frac32$ ⇒ $m=\\frac M2$.<br><br>$M=\\frac{\\rho gST^2}{4\\pi^2}$ ⇒ $m=\\frac{\\rho gST^2}{8\\pi^2}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{\\rho g S T^2}{8\\pi^2}$",
    tags: [],
    area: "oscillations",
    topics: ["osc-frequency","hydrostatics"],
    grade: 11,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  }
];
