const quizData = [
  //1
  {
    question: "ლორენცის ძალის შესახებ მართებული მტკიცებაა:<br><br>$1$) ლორენცის ძალა $\\vec{B}$ ინდუქციის მაგნიტურ ველში $\\vec{v}$ სიჩქარით მოძრავ მუხტზე მოქმედი ძალაა.<br>$2$) ლორენცის ძალა ტოლია მუხტი გამრავლებული $\\vec{v}$ და $\\vec{B}$ ვექტორების ვექტორულ ნამრავლზე.<br>$3$) ლორენცის ძალა ტოლია მუხტი გამრავლებული $\\vec{v}$ და $\\vec{B}$ ვექტორების სკალარულ ნამრავლზე.<br>$4$) ლორენცის ძალა პარალელურია $\\vec{v}$ ვექტორის და მართობია $\\vec{B}$ ვექტორის.<br>$5$) ლორენცის ძალა მართობია როგორც $\\vec{v}$, ისე $\\vec{B}$ ვექტორის.<br>$6$) ლორენცის ძალა პარალელურია $\\vec{v}$ და $\\vec{B}$ ვექტორების.",
    options: ["$1$, $2$, $5$", "$1$, $2$, $6$", "$1$, $3$, $5$", "$1$, $3$, $6$", "$2$, $5$, $6$"],
    correct: 0,
    solution: "ლორენცის ძალა მაგნიტურ ველში მოძრავ მუხტზე მოქმედებს (1): $\\vec F=q\\,[\\vec v\\times\\vec B]$ — ვექტორული ნამრავლი (2), ამიტომ მართობულია როგორც $\\vec v$-ს, ისე $\\vec B$-ს (5).<br><br><strong>პასუხი:</strong> ა) $1$, $2$, $5$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "თუ ერთგვაროვან მაგნიტურ ველში მაგნიტური ველის ინდუქციის წირების მართობულად შეჭრილი ორი ნაწილაკიდან პირველის მუხტი ორჯერ, ხოლო სიჩქარე სამჯერ მეტია მეორისაზე, მაშინ პირველზე მოქმედი ლორენცის ძალის შეფარდება მეორეზე მოქმედ ლორენცის ძალასთან, არის",
    options: ["$1/4$", "$1/2$", "$6$", "$12$", "$36$"],
    correct: 2,
    solution: "მართობული შეჭრისას $F=qvB$ ⇒ $\\frac{F_1}{F_2}=\\frac{q_1v_1}{q_2v_2}=2\\cdot3=6$.<br><br><strong>პასუხი:</strong> გ) $6$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //3
  {
    question: "როდესაც ორ წრფივ პარალელურ დენიან გამტარში გადის მოდულით ტოლი და ერთი და იმავე მიმართულების დენი, მაშინ ამ დენების მიერ შექმნილი მაგნიტური ველის ინდუქცია გამტარებიდან ერთი და იმავე მანძილით დაშორებულ $O$ წერტილში მე-$1$ სურათზე გამოსახულია",
    image: "physics-quizzes/class-10/images/2018-19-q4-1.webp",
    options: ["$\\vec{A}$ ვექტორით", "$\\vec{B}$ ვექტორით", "$\\vec{C}$ ვექტორით", "$\\vec{D}$ ვექტორით", "$\\vec{E}$ ვექტორით"],
    correct: 0,
    solution: "ორივე გამტარში დენი ნახაზის სიბრტყისკენაა (ჩვენგან). თითოეული დენის ველი $O$-ში გამტარიდან $O$-მდე მონაკვეთის მართობულია და ბურღის წესით საათის ისრის მიმართულებით „ტრიალებს“.<br><br>მარცხენა გამტარის ველი $O$-ში ქვევით-მარჯვნივაა, მარჯვენასი — ზევით-მარჯვნივ. მოდულები ტოლია ⇒ ვერტიკალური მდგენელები ბათილდება, ჯამი მარჯვნივაა: $\\vec A$.<br><br><strong>პასუხი:</strong> ა) $\\vec{A}$ ვექტორით",
    tags: [],
    area: "magnetism",
    topics: ["field-straight"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  //4
  {
    question: "გამტარის $20$ სმ სიგრძის წრფივი ნაწილი მოთავსებულია $0{,}2$ ტლ ინდუქციის მაგნიტურ ველში და ძალწირებთან ქმნის $30^\\circ$-იან კუთხეს. გამტარში დენის ძალა $5$ ა-ია. გამტარის ამ მონაკვეთზე მოქმედი ამპერის ძალის მოდულია",
    options: ["$10$ ნ", "$1$ ნ", "$0{,}2$ ნ", "$0{,}1$ ნ", "$0$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $l=0{,}2$ მ, $B=0{,}2$ ტლ, $\\alpha=30^\\circ$, $I=5$ ა<br><strong>საძიებელია:</strong> $F_A$<br><br>$F_A=IBl\\sin\\alpha=5\\cdot0{,}2\\cdot0{,}2\\cdot0{,}5=0{,}1$ ნ.<br><br><strong>პასუხი:</strong> დ) $0{,}1$ ნ",
    tags: [],
    area: "magnetism",
    topics: ["ampere-force"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "რომელია მართებული დიამაგნიტებისა და პარამაგნიტების შესახებ?",
    options: ["დიამაგნიტში და პარამაგნიტში მაგნიტური ველი ძლიერდება", "დიამაგნიტში და პარამაგნიტში მაგნიტური ველი სუსტდება", "დიამაგნიტში მაგნიტური ველი ძლიერდება, პარამაგნიტში სუსტდება", "დიამაგნიტში მაგნიტური ველი სუსტდება, პარამაგნიტში ძლიერდება", "დიამაგნიტის მაგნიტური შეღწევადობა ერთზე მეტია"],
    correct: 3,
    solution: "დიამაგნიტის ($\\mu<1$) ატომები გარე ველის საწინააღმდეგოდ მაგნიტდება და ველს ოდნავ ასუსტებს; პარამაგნიტის ($\\mu>1$) ატომური მაგნიტები ველის გასწვრივ ლაგდება და ველს აძლიერებს.<br><br><strong>პასუხი:</strong> დ) დიამაგნიტში მაგნიტური ველი სუსტდება, პარამაგნიტში ძლიერდება",
    tags: [],
    area: "magnetism",
    topics: ["field-straight"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //6
  {
    question: "$10$ სმ$^2$ განივკვეთის ფართობის სოლენოიდის ღერძი $0{,}2$ ტლ ერთგვაროვანი მაგნიტური ველის წირების პარალელურია. თუ მაგნიტური ველი $2$ წმ-ში თანაბრად მცირდება ნულამდე და სოლენოიდში აღძრული ინდუქციის ემ ძალა $0{,}1$ ვ-ია, მაშინ კოჭას ხვიათა რაოდენობაა",
    options: ["$200$", "$500$", "$1000$", "$1500$", "$750$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $S=10^{-3}$ მ$^2$, $\\Delta B=0{,}2$ ტლ, $\\Delta t=2$ წმ, $\\varepsilon=0{,}1$ ვ<br><strong>საძიებელია:</strong> $N$<br><br>$\\varepsilon=N\\frac{S\\Delta B}{\\Delta t}=N\\cdot\\frac{10^{-3}\\cdot0{,}2}2=N\\cdot10^{-4}$ ⇒ $N=\\frac{0{,}1}{10^{-4}}=1000$.<br><br><strong>პასუხი:</strong> გ) $1000$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //7
  {
    question: "ალუმინის რგოლს მისი სიბრტყის მართობულად უახლოებენ მუდმივ მაგნიტს ჩრდილოეთის პოლუსით. მიიზიდებიან თუ განიზიდებიან რგოლი და მაგნიტი? აღიძვრება თუ არა დენი რგოლში? როგორი მიმართულებით? დაკვირვება ხდება მაგნიტის მხრიდან.",
    options: ["მიიზიდებიან; აღიძვრება საათის ისრის ბრუნვის მიმართულებით", "მიიზიდებიან; აღიძვრება საათის ისრის ბრუნვის საპირისპიროდ", "განიზიდებიან; აღიძვრება საათის ისრის ბრუნვის მიმართულებით", "განიზიდებიან; აღიძვრება საათის ისრის ბრუნვის საპირისპიროდ", "არ ურთიერთქმედებენ; არ აღიძვრება"],
    correct: 3,
    solution: "ლენცის წესი: ინდუქციური დენი ეწინააღმდეგება მის გამომწვევ მიზეზს — მაგნიტის მიახლოებას. რგოლი მაგნიტისკენ ჩრდილოეთის პოლუსით „მოტრიალდება“ ⇒ განიზიდებიან.<br><br>რგოლის მაგნიტისკენ მიმართული მხარე ჩრდილოეთის პოლუსია, ე.ი. ველი რგოლიდან მაგნიტისკენაა; ამ მხრიდან დაკვირვებისას ასეთ ველს საათის ისრის საწინააღმდეგო დენი ქმნის.<br><br><strong>პასუხი:</strong> დ) განიზიდებიან; აღიძვრება საათის ისრის ბრუნვის საპირისპიროდ",
    tags: [],
    area: "magnetism",
    topics: ["lenz"],
    grade: 10,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "როდესაც $40$ სმ აქტიური სიგრძის გამტარში, რომელიც მაგნიტური წირებისადმი $30^\\circ$-იანი კუთხით $5$ მ/წმ სიჩქარით მოძრაობს, აღიძვრება $2$ ვ ინდუქციის ემ ძალა, მაშინ მაგნიტური ველის ინდუქციის მოდულია",
    options: ["$0{,}02$ ტლ", "$1$ ტლ", "$2$ ტლ", "$8$ ტლ", "$0{,}5$ ტლ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $l=0{,}4$ მ, $\\alpha=30^\\circ$, $v=5$ მ/წმ, $\\varepsilon=2$ ვ<br><strong>საძიებელია:</strong> $B$<br><br>$\\varepsilon=Blv\\sin\\alpha$ ⇒ $B=\\frac{2}{0{,}4\\cdot5\\cdot0{,}5}=2$ ტლ.<br><br><strong>პასუხი:</strong> გ) $2$ ტლ",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //9
  {
    question: "თუ $50$ სმ$^2$ ფართობის კონტური მოთავსებულია $0{,}6$ ტლ ინდუქციის ერთგვაროვან მაგნიტურ ველში და კუთხე $\\vec{B}$-სა და ზედაპირის ნორმალს შორის $60^\\circ$-ია, მაშინ კონტურის გამჭოლი მაგნიტური ნაკადია",
    options: ["$30$ ვბ", "$15$ ვბ", "$0{,}1$ ვბ", "$0{,}3$ ვბ", "$1{,}5\\cdot10^{-3}$ ვბ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $S=5\\cdot10^{-3}$ მ$^2$, $B=0{,}6$ ტლ, $\\alpha=60^\\circ$<br><strong>საძიებელია:</strong> $\\Phi$<br><br>$\\Phi=BS\\cos\\alpha=0{,}6\\cdot5\\cdot10^{-3}\\cdot0{,}5=1{,}5\\cdot10^{-3}$ ვბ.<br><br><strong>პასუხი:</strong> ე) $1{,}5\\cdot10^{-3}$ ვბ",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //10
  {
    question: "ინდუქციურობის ერთეული გამოსახული SI-ს ძირითადი ერთეულებით არის",
    options: ["$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^3}$", "$\\dfrac{\\text{ა}^2\\cdot\\text{წმ}^4}{\\text{კგ}\\cdot\\text{მ}^2}$", "$\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^3}$"],
    correct: 1,
    solution: "$\\varepsilon=L\\frac{\\Delta I}{\\Delta t}$ ⇒ $[L]=\\frac{\\text{ვ}\\cdot\\text{წმ}}{\\text{ა}}$. ვოლტი $=\\frac{\\text{ჯ}}{\\text{კ}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{წმ}^2\\cdot\\text{ა}\\cdot\\text{წმ}}$.<br><br>$[L]=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}\\cdot\\text{წმ}^3}\\cdot\\frac{\\text{წმ}}{\\text{ა}}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{ა}^2\\cdot\\text{წმ}^2}$",
    tags: [],
    area: "magnetism",
    topics: ["self-induction"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  //11
  {
    question: "თუ პირველი კოჭას ინდუქციურობა $2$-ჯერ მეტია მეორისაზე, ხოლო მასში გამავალი დენი $2$-ჯერ ნაკლები, მაშინ მისი მაგნიტური ველის ენერგიის შეფარდება მეორის ენერგიასთან არის",
    options: ["$2$", "$4$", "$1/2$", "$1/4$", "$1$"],
    correct: 2,
    solution: "$W=\\frac{LI^2}2$ ⇒ $\\frac{W_1}{W_2}=2\\cdot\\left(\\frac12\\right)^2=\\frac12$.<br><br><strong>პასუხი:</strong> გ) $1/2$",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //12
  {
    question: "ერთგვაროვან მაგნიტურ ველში ძალწირების მართობულად მოძრაობს ტოლი კინეტიკური ენერგიის მქონე პროტონი და $\\alpha$-ნაწილაკი. $\\alpha$-ნაწილაკს პროტონთან შედარებით ოთხჯერ მეტი მასა და ორჯერ მეტი მუხტი აქვს. პროტონი მოძრაობს $R$ რადიუსის წრეწირზე, ხოლო მისი ბრუნვის პერიოდია $T$. განსაზღვრეთ $\\alpha$-ნაწილაკის ტრაექტორიის რადიუსი და ბრუნვის პერიოდი.",
    options: ["$R$; $2T$", "$R$; $T/2$", "$2R$; $2T$", "$R/2$; $T$", "$2R$; $4T$"],
    correct: 0,
    solution: "$R=\\frac{mv}{qB}=\\frac{\\sqrt{2mE_k}}{qB}$: $\\alpha$-ნაწილაკისთვის $\\sqrt{4}=2$-ჯერ მეტი მრიცხველი და $2$-ჯერ მეტი მუხტი ⇒ რადიუსი იგივე $R$.<br><br>$T=\\frac{2\\pi m}{qB}$ ⇒ $\\frac42=2$-ჯერ მეტი: $2T$.<br><br><strong>პასუხი:</strong> ა) $R$; $2T$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //13
  {
    question: "$0{,}1$ ტლ ინდუქციის მაგნიტურ ველში მოთავსებულია მავთულის ბრტყელი ხვია. ინდუქციის წირები ხვიის სიბრტყის მართობულია. ხვიის ფართობია $10^3$ სმ$^2$, ხოლო წინაღობა – $2$ ომი. განსაზღვრეთ, რა კუთხით უნდა მოვაბრუნოთ ხვია დიამეტრის გარშემო, რომ მის განივკვეთში $7{,}5\\cdot10^{-3}$ კ მუხტმა გაიაროს.",
    options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$", "$150^\\circ$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $B=0{,}1$ ტლ, $S=0{,}1$ მ$^2$, $R=2$ ომი, $q=7{,}5\\cdot10^{-3}$ კ<br><strong>საძიებელია:</strong> $\\theta$<br><br>გამავალი მუხტი ნაკადის ცვლილებაზეა დამოკიდებული: $q=\\frac{\\Delta\\Phi}R$ ⇒ $\\Delta\\Phi=1{,}5\\cdot10^{-2}$ ვბ.<br><br>$\\theta$-ით მობრუნებისას $\\Delta\\Phi=BS(1-\\cos\\theta)=0{,}01(1-\\cos\\theta)$ ⇒ $1-\\cos\\theta=1{,}5$ ⇒ $\\cos\\theta=-0{,}5$ ⇒ $\\theta=120^\\circ$.<br><br><strong>პასუხი:</strong> დ) $120^\\circ$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //14
  {
    question: "კოჭაში გადის $17$ ა დენი. მისი წინაღობაა $5$ ომი, ინდუქციურობა კი $0{,}05$ ჰნ. რისი ტოლია ძაბვა კოჭას მომჭერებზე ამ მომენტში, თუ დენი თანაბრად იზრდება $10^3$ ა/წმ სიჩქარით?",
    options: ["$35$ ვ", "$50$ ვ", "$85$ ვ", "$105$ ვ", "$135$ ვ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $I=17$ ა, $R=5$ ომი, $L=0{,}05$ ჰნ, $\\frac{\\Delta I}{\\Delta t}=10^3$ ა/წმ<br><strong>საძიებელია:</strong> $U$<br><br>მომჭერებზე ძაბვა აქტიურ წინაღობაზე ვარდნასაც ფარავს და თვითინდუქციის ემძ-საც: $U=IR+L\\frac{\\Delta I}{\\Delta t}=85+50=135$ ვ.<br><br><strong>პასუხი:</strong> ე) $135$ ვ",
    tags: [],
    area: "magnetism",
    topics: ["self-induction","ohm-section"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //15
  {
    question: "ჰორიზონტალური განიერი მილიდან ვიწროში $\\rho$ სიმკვრივის სითხის გადასვლისას წნევათა სხვაობაა $\\Delta P$. თუ განიერ მილში სითხის სიჩქარეა $v$, მაშინ ვიწროში წყლის სიჩქარე იქნება",
    options: ["$v^2+\\dfrac{2\\Delta P}{\\rho}$", "$v+\\sqrt{\\dfrac{2\\Delta P}{\\rho}}$", "$\\sqrt{\\dfrac{2\\Delta P}{\\rho}-v^2}$", "$\\sqrt{v^2-\\dfrac{2\\Delta P}{\\rho}}$", "$\\sqrt{v^2+\\dfrac{2\\Delta P}{\\rho}}$"],
    correct: 4,
    solution: "ბერნულის განტოლება: $p_1+\\frac{\\rho v^2}2=p_2+\\frac{\\rho u^2}2$, სადაც $p_1-p_2=\\Delta P$.<br><br>$u^2=v^2+\\frac{2\\Delta P}\\rho$ ⇒ $u=\\sqrt{v^2+\\frac{2\\Delta P}\\rho}$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{v^2+\\dfrac{2\\Delta P}{\\rho}}$",
    tags: [],
    area: "mechanics",
    topics: ["bernoulli"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //16
  {
    question: "დიდი ზომის ავზში ყოველ წამში ისხმება $2$ დმ$^3$ მოცულობის წყალი. ავზს ფსკერში აქვს $2$ სმ$^2$ ფართობის ნახვრეტი. იპოვეთ წყლის დამყარებული დონის სიმაღლე.",
    options: ["$5$ მ", "$4$ მ", "$3$ მ", "$2$ მ", "$1$ მ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $Q=2\\cdot10^{-3}$ მ$^3$/წმ, $S=2\\cdot10^{-4}$ მ$^2$<br><strong>საძიებელია:</strong> $h$<br><br>დამყარებულ რეჟიმში ნახვრეტიდან იმდენი გამოდის, რამდენიც ისხმება: $Q=Sv$ ⇒ $v=10$ მ/წმ.<br><br>ტორიჩელის ფორმულა $v=\\sqrt{2gh}$ ⇒ $h=\\frac{v^2}{2g}=\\frac{100}{20}=5$ მ.<br><br><strong>პასუხი:</strong> ა) $5$ მ",
    tags: [],
    area: "mechanics",
    topics: ["bernoulli"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //17
  {
    question: "ვერტიკალურ კედელს ხვდება $4$ სმ$^2$ განივკვეთის ფართობის და $10$ მ/წმ სიჩქარის ჰორიზონტალური წყლის ჭავლი. რა ძალით მოქმედებს ჭავლი კედელზე, თუ მასზე მოხვედრილი წყალი ვერტიკალურად ჩამოედინება?",
    options: ["$10$ ნ", "$20$ ნ", "$30$ ნ", "$40$ ნ", "$50$ ნ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $S=4\\cdot10^{-4}$ მ$^2$, $v=10$ მ/წმ<br><strong>საძიებელია:</strong> $F$<br><br>$\\Delta t$ დროში კედელს ხვდება $\\Delta m=\\rho Sv\\Delta t$ წყალი და კარგავს მთელ ჰორიზონტალურ იმპულსს.<br><br>$F=\\frac{\\Delta m\\cdot v}{\\Delta t}=\\rho Sv^2=1000\\cdot4\\cdot10^{-4}\\cdot100=40$ ნ.<br><br><strong>პასუხი:</strong> დ) $40$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["momentum","bernoulli"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //18
  {
    question: "ჰორიზონტალურ ზედაპირზე მოთავსებულ მაგიდაზე დგას ჭურჭელი, რომელშიც ასხია $h$ სიმაღლის წყალი (ნახ. $2$). ფსკერიდან რა $x$ სიმაღლეზე უნდა გავუკეთოთ მცირე ნახვრეტი ჭურჭლის კედელს, რომ წყლის ჭავლი ჭურჭლიდან მაქსიმალური დაშორებით ესხმოდეს ზედაპირს?",
    image: "physics-quizzes/class-10/images/2018-19-q4-2.webp",
    options: ["$h/4$", "$h/3$", "$h/2$", "$2h/3$", "$3h/4$"],
    correct: 1,
    solution: "ნახვრეტიდან გამოსვლის სიჩქარე $v=\\sqrt{2g(h-x)}$; ჭავლი ჰორიზონტალურად ისროლება $x+\\frac h3$ სიმაღლიდან (მაგიდის სიმაღლე $\\frac h3$-ია).<br><br>ფრენის დრო $t=\\sqrt{\\frac{2(x+h/3)}g}$ ⇒ $L=vt=2\\sqrt{(h-x)\\left(x+\\frac h3\\right)}$.<br><br>ორი თანამამრავლის ჯამი მუდმივია ($\\frac{4h}3$), ამიტომ ნამრავლი მაქსიმალურია, როცა ისინი ტოლია: $h-x=x+\\frac h3$ ⇒ $x=\\frac h3$.<br><br><strong>პასუხი:</strong> ბ) $h/3$",
    tags: [],
    area: "mechanics",
    topics: ["bernoulli","horizontal-launch"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //19
  {
    question: "ორი წერტილოვანი მუხტის ვაკუუმიდან ნავთში ($\\varepsilon=2$) გადატანისას მათი ურთიერთქმედების ძალის მოდული რომ არ შეიცვალოს, საჭიროა მუხტებს შორის მანძილი",
    options: ["$2$-ჯერ გავადიდოთ", "$2$-ჯერ შევამციროთ", "$\\sqrt{2}$-ჯერ შევამციროთ", "$\\sqrt{2}$-ჯერ გავადიდოთ", "არ შეიცვალოს"],
    correct: 2,
    solution: "გარემოში $F=\\frac{kq_1q_2}{\\varepsilon r^2}$. $\\varepsilon=2$-ისას ძალა რომ არ შეიცვალოს, $r^2$ $2$-ჯერ უნდა შემცირდეს ⇒ $r$ — $\\sqrt2$-ჯერ.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{2}$-ჯერ შევამციროთ",
    tags: [],
    area: "electricity",
    topics: ["coulomb","dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //20
  {
    question: "თუ ლითონის ბურთულებს, რომელთა რადიუსებია $R$ და $2R$, მუხტის ზედაპირული სიმკვრივე ერთნაირი აქვთ, მაშინ პატარა და დიდი ბურთულების პოტენციალების შეფარდება არის",
    options: ["$4$", "$1/2$", "$1$", "$2$", "$1/4$"],
    correct: 1,
    solution: "$q=\\sigma\\cdot4\\pi R^2$ ⇒ $\\varphi=\\frac{kq}R=4\\pi k\\sigma R$ — ტოლი $\\sigma$-სას პოტენციალი რადიუსის პროპორციულია.<br><br>$\\frac{\\varphi_1}{\\varphi_2}=\\frac R{2R}=\\frac12$.<br><br><strong>პასუხი:</strong> ბ) $1/2$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //21
  {
    question: "წრედში ჩართული დამუხტული კონდენსატორის შემონაფენებზე ძაბვის ორჯერ გადიდებით მისი ენერგია",
    options: ["ორჯერ იზრდება", "ოთხჯერ იზრდება", "ორჯერ მცირდება", "ოთხჯერ მცირდება", "არ იცვლება"],
    correct: 1,
    solution: "$W=\\frac{CU^2}2$, $C$ არ იცვლება ⇒ ძაბვის გაორმაგებით ენერგია $4$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ბ) ოთხჯერ იზრდება",
    tags: [],
    area: "electricity",
    topics: ["capacitor-energy"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //22
  {
    question: "მიმდევრობით შეერთებული $A$ და $B$ ნათურებიდან $A$ ნათურამ $B$-ზე ორჯერ მეტი სიმძლავრე მოიხმარა. ამ ნათურების პარალელური შეერთებისას $A$ ნათურა",
    options: ["იმავე სიმძლავრეს მოიხმარს, რასაც $B$ ნათურა", "ისევ $B$-ზე ორჯერ მეტ სიმძლავრეს მოიხმარს", "$B$-ზე $4$-ჯერ მეტ სიმძლავრეს მოიხმარს", "$B$-ზე $4$-ჯერ ნაკლებ სიმძლავრეს მოიხმარს", "$B$-ზე ორჯერ ნაკლებ სიმძლავრეს მოიხმარს"],
    correct: 4,
    solution: "მიმდევრობით დენი საერთოა: $P=I^2R$ ⇒ $R_A=2R_B$.<br><br>პარალელურად ძაბვაა საერთო: $P=\\frac{U^2}R$ ⇒ $P_A=\\frac{P_B}2$.<br><br><strong>პასუხი:</strong> ე) $B$-ზე ორჯერ ნაკლებ სიმძლავრეს მოიხმარს",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //23
  {
    question: "მე-$3$ სურათზე გამოსახულ ამპერმეტრში გამავალი დენია",
    image: "physics-quizzes/class-10/images/2018-19-q4-3.webp",
    options: ["$0{,}5$ ა; მიმართული $A$-დან $B$-სკენ", "$0$", "$1$ ა; მიმართული $B$-დან $A$-სკენ", "$1$ ა; მიმართული $A$-დან $B$-სკენ", "$0{,}5$ ა; მიმართული $B$-დან $A$-სკენ"],
    correct: 4,
    solution: "იდეალური ამპერმეტრი $A$-სა და $B$-ს აერთებს: ზედა $4$ და $4$ ომი პარალელურია ($2$ ომი), ქვედა $3$ და $6$ ომიც ($2$ ომი) ⇒ $\\varphi_A=\\varphi_B=6$ ვ (ქვედა კვანძის მიმართ).<br><br>ზედა რეზისტორებიდან თითოეულში $\\frac64=1{,}5$ ა მოდის. $3$ ომიანიდან გადის $\\frac63=2$ ა, $6$ ომიანიდან — $1$ ა.<br><br>$A$ კვანძს $0{,}5$ ა აკლია, $B$-ს $0{,}5$ ა რჩება ⇒ ამპერმეტრში $0{,}5$ ა, $B$-დან $A$-სკენ.<br><br><strong>პასუხი:</strong> ე) $0{,}5$ ა; მიმართული $B$-დან $A$-სკენ",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","kirchhoff"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  //24
  {
    question: "როდესაც ელექტროლიტის ხსნარში გამავალი დენი $2$-ჯერ შეამცირეს, ელექტროლიზის ხანგრძლივობა კი $4$-ჯერ გაადიდეს, მაშინ კათოდზე გამოყოფილი ნივთიერების მასა",
    options: ["იზრდება $2$-ჯერ", "იზრდება $8$-ჯერ", "მცირდება $8$-ჯერ", "მცირდება $2$-ჯერ", "არ იცვლება"],
    correct: 0,
    solution: "ფარადეის კანონი: $m=kIt$ ⇒ $\\frac12\\cdot4=2$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ა) იზრდება $2$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["current-liquid"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //25
  {
    question: "თუ ორი დენის წყარო, რომელთა ემ ძალა და შიგა წინაღობაა $\\varepsilon_1=5$ ვ, $r_1=1$ ომი, $\\varepsilon_2=3$ ვ, $r_2=2$ ომი, შეერთებულია პარალელურად (პლუსები ერთმანეთთან და მინუსები ერთმანეთთან), მაშინ მათ მომჭერებზე ძაბვაა",
    options: ["$5$ ვ", "$\\approx 4{,}3$ ვ", "$3$ ვ", "$\\approx 1{,}7$ ვ", "$1$ ვ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\varepsilon_1=5$ ვ, $r_1=1$ ომი, $\\varepsilon_2=3$ ვ, $r_2=2$ ომი<br><strong>საძიებელია:</strong> $U$<br><br>გარე დატვირთვის გარეშე ორივე წყაროში ერთი დენი წრიულად გადის: $I=\\frac{\\varepsilon_1-\\varepsilon_2}{r_1+r_2}=\\frac23$ ა.<br><br>$U=\\varepsilon_1-Ir_1=5-\\frac23\\approx4{,}3$ ვ (შემოწმება: $\\varepsilon_2+Ir_2=3+\\frac43\\approx4{,}3$ ვ).<br><br><strong>პასუხი:</strong> ბ) $\\approx 4{,}3$ ვ",
    tags: [],
    area: "electricity",
    topics: ["kirchhoff","emf-full-circuit"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }
];
