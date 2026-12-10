const quizData = [
// 1
{intro:"კულონის მუდმივა - $k = 9 \\cdot 10^{9}$ ნ$\\cdot$მ$^2 \\cdot$კ$^{-2}$, მაგნიტური მუდმივა - $\\mu_{0} = 4\\pi \\cdot 10^{-7}$ ჰნ$\\cdot$მ$^{-1}$ <br><br> ელექტრული მუდმივა - $\\epsilon_{0} = 8{,}85 \\cdot 10^{-12}$ ფ$\\cdot$მ$^{-1}$. <br><br> ელექტრონის მასა - $9 \\cdot 10^{-31}$ კგ, ელექტრონის მუხტი - $1{,}6 \\cdot 10^{-19}$ კ. <br><br> მკკ$=10^{-6}$კ, ნკ$=10^{-9}$კ, მკფ$=10^{-6}$ფ, კვ$=1000$ვ, მკა$=10^{-6}$ა",
question: "დისტილირებულ წყალში მოთავსებული $9$ნკ მუხტის მქონე წერტილოვანი მუხტიდან რა მანძილზე არის ელექტრული ველის დაძაბულობა $0{,}25$ვ/მ (დისტილირებული წყლის დიელექტრიკული შეღწევადობა $\\epsilon=81$).",
 options: ["$2მ$", "$0{,}5მ$", "$0{,}25მ$", "$4მ$", "$9მ$"],
   correct: 0,
    solution: "<strong>მოცემულია:</strong> $q=9\\cdot10^{-9}$ კ, $E=0{,}25$ ვ/მ, $\\varepsilon=81$<br><strong>საძიებელია:</strong> $r$<br><br>$E=\\frac{kq}{\\varepsilon r^2}$ ⇒ $r^2=\\frac{kq}{\\varepsilon E}=\\frac{9\\cdot10^9\\cdot9\\cdot10^{-9}}{81\\cdot0{,}25}=4$ ⇒ $r=2$ მ.<br><br><strong>პასუხი:</strong> ა) $2მ$",
tags: [],
    area: "electricity",
    topics: ["field-strength","dielectrics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 2
{
question: "ვაკუუმში, $50$მკკ მუხტის მქონე ორი ერთნაირ წერტილოვან მუხტს შორის მანძილი $1$მ-ია. რა მუშაობა უნდა შევასრულოთ იმისათვის, რომ მათ შორის მანძილი გახდეს $0{,}5$მ.",
  options: ["$10{,}5ჯ$", "$67{,}5ჯ$", "$25ჯ$", "$22{,}5ჯ$", "$20ჯ$"],
   correct: 3,
    solution: "გარე ძალის მუშაობა ურთიერთქმედების ენერგიის ზრდის ტოლია: $A=kq^2\\left(\\frac1{r_2}-\\frac1{r_1}\\right)$.<br><br>$A=9\\cdot10^9\\cdot(5\\cdot10^{-5})^2\\cdot(2-1)=9\\cdot10^9\\cdot2{,}5\\cdot10^{-9}=22{,}5$ ჯ.<br><br><strong>პასუხი:</strong> დ) $22{,}5ჯ$",
tags: [],
    area: "electricity",
    topics: ["charge-energy","field-work"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 3
{
question: "რა მუხტი უნდა მივანიჭოთ ორ $2$მკფ და $1$მკფ ტევადობის პარალელურად შეერთებულ კონდენსატორთა სისტემას რათა ის დავმუხტოთ $12$კვ პოტენციალთა სხვაობამდე?",
 options: ["$0{,}012კ$", "$0{,}036კ$", "$0{,}008კ$", "$0{,}04კ$", "$0{,}042კ$"],
   correct: 1,
    solution: "$C=2+1=3$ მკფ; $q=CU=3\\cdot10^{-6}\\cdot1{,}2\\cdot10^4=0{,}036$ კ.<br><br><strong>პასუხი:</strong> ბ) $0{,}036კ$",
tags: [],
    area: "electricity",
    topics: ["capacitance","capacitor-circuits"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 4
{
question: "ორ ნათურას აქვს ერთი და იგივე სიმძლავრე. ერთი ნათურა გათვლილია $100$ვ ძაბვაზე, ხოლო მეორე ნათურა $200$ვ ძაბვაზე. იპოვეთ ნათურების წინაღობათა შეფარდება $\\frac{R_{2}}{R_{1}}$",
 options: ["$4$", "$2$", "$1$", "$0{,}5$", "$0{,}25$"],
   correct: 0,
    solution: "$R=\\frac{U^2}{P}$; სიმძლავრე ერთნაირია ⇒ $\\frac{R_2}{R_1}=\\left(\\frac{200}{100}\\right)^2=4$.<br><br><strong>პასუხი:</strong> ა) $4$",
tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
// 5
{
question: "$Q$ მუხტით თანაბრად დამუხტული $R$ რადიუსის ბირთვის ელექტრული ველის დაძაბულობა ბირთვის ცენტრიდან $ r < R $ დაშორებით გამოითვლება ფორმულით:",
   options: [
      "$\\frac{|Q|r^2}{4\\pi\\varepsilon_0R^3}$",
      "$\\frac{|Q|r}{4\\pi\\varepsilon_0R}$",
      "$\\frac{|Q|R}{4\\pi\\varepsilon_0r^3}$",
      "$\\frac{|Q|}{4\\pi\\varepsilon_0R^2}$",
      "$\\frac{|Q|r}{4\\pi\\varepsilon_0R^3}$"
    ],
    correct: 4,
    solution: "$r$ რადიუსის სფერო მოიცავს მუხტს $Q\\frac{r^3}{R^3}$.<br><br>გაუსის თეორემით: $E\\cdot4\\pi r^2=\\frac{Qr^3}{\\varepsilon_0R^3}$ ⇒ $E=\\frac{|Q|r}{4\\pi\\varepsilon_0R^3}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{|Q|r}{4\\pi\\varepsilon_0R^3}$",
tags: [],
    area: "electricity",
    topics: ["gauss"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
// 6
{
question: "ლითონის გამტარის $0^{\\circ}C$-დან $250^{\\circ}C$-მდე გაცხელებისას წინაღობა გაიზარდა ორჯერ. განსაზღვრეთ წინაღობის ტემპერატურული კოეფიციენტი.",
  options: ["$0{,}01^\\circ C^{-1}$", "$0{,}025^\\circ C^{-1}$", "$0{,}004^\\circ C^{-1}$", "$0{,}002^\\circ C^{-1}$", "$0{,}008^\\circ C^{-1}$"],
  correct: 2,
    solution: "$R=R_0(1+\\alpha t)$: $2=1+250\\alpha$ ⇒ $\\alpha=0{,}004\\ ^\\circ C^{-1}$.<br><br><strong>პასუხი:</strong> გ) $0{,}004^\\circ C^{-1}$",
tags: [],
    area: "electricity",
    topics: ["resistance-temp"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 7
{
question: "$4$ვ ძაბვასა და $1$ა დენის ძალაზე გათვლილი ნათურა საჭიროა ჩავრთოთ $12$ვ ე.მ.ძალისა და $0{,}6$ომი შიდა წინაღობის დენის წყაროში. რა დამატებითი წინაღობა უნდა ჩავრთოთ წრედში მიმდევრობით იმისათვის, რომ ნათურამ ნორმალურ რეჟიმში იმუშაოს?",
 options: ["$12ომი$", "$6{,}2ომი$", "$7{,}4ომი$", "$8{,}5ომი$", "$10ომი$"],
   correct: 2,
    solution: "ნათურის წინაღობა $\\frac41=4$ ომი; საჭიროა $I=1$ ა.<br><br>$\\mathcal{E}=I(R_ნ+R_დ+r)$ ⇒ $12=4+R_დ+0{,}6$ ⇒ $R_დ=7{,}4$ ომი.<br><br><strong>პასუხი:</strong> გ) $7{,}4ომი$",
tags: [],
    area: "electricity",
    topics: ["emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 8
{
question: "$1{,}2$მმ$^2$ განივკვეთის გამტარში $0{,}4$წმ-ში $6\\cdot10^{18}$ ცალმა ელექტრონმა გაიარა. იპოვეთ დენის სიმკვრივე.",
  options: ["$4 \\cdot 10^6 ა/მ^2$", "$2 \\cdot 10^6 ა/მ^2$", "$4{,}8 \\cdot 10^6 ა/მ^2$", "$10^6 ა/მ^2$", "$8 \\cdot 10^6 ა/მ^2$"],
  correct: 1,
    solution: "$I=\\frac{Ne}{t}=\\frac{6\\cdot10^{18}\\cdot1{,}6\\cdot10^{-19}}{0{,}4}=2{,}4$ ა.<br><br>$j=\\frac IS=\\frac{2{,}4}{1{,}2\\cdot10^{-6}}=2\\cdot10^6$ ა/მ$^2$.<br><br><strong>პასუხი:</strong> ბ) $2 \\cdot 10^6 ა/მ^2$",
tags: [],
    area: "electricity",
    topics: ["current-density"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 9
{
question: "განსაზღვრეთ $3$ტ სპილენძის ელექტროლიზის გზით მიღებისათვის შესრულებული მუშაობა, თუ ძაბვა ელექტროდებზე $0{,}4$ვ-ს შეადგენს (სპილენძის ელექტროქიმიური ეკვივალენტი ჩათვალეთ $k=3\\cdot10^{-7}\\frac{კგ}{კ}$)",
  options: ["$3{,}6 \\cdot 10^{-4} ჯ$", "$4 \\cdot 10^{-11} ჯ$", "$3{,}6 \\cdot 10^8 ჯ$", "$4 \\cdot 10^9 ჯ$", "$1{,}2 \\cdot 10^3 ჯ$"],
   correct: 3,
    solution: "ფარადეის კანონით $m=kq$ ⇒ $q=\\frac{3\\cdot10^3}{3\\cdot10^{-7}}=10^{10}$ კ.<br><br>$A=qU=10^{10}\\cdot0{,}4=4\\cdot10^9$ ჯ.<br><br><strong>პასუხი:</strong> დ) $4 \\cdot 10^9 ჯ$",
tags: [],
    area: "electricity",
    topics: ["current-liquid","current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 10
{
question: "იონიზატორის ბრტყელ ფირფიტებს შორის მანძილი $5$სმ-ია, მასში გადის ნაჯერი დენი სიმკვრივით $16$მკა/მ$^2$. განსაზღვრეთ იონთა წყვილების რაოდენობა, რომელიც წარმოიქმნება $1$წმ-ში ფირფიტებს შორის მოცულობის ყოველ $1$სმ$^3$-ში.",
 options: [
      "$6 \\cdot 10^8$ სმ$^{-3}$წმ$^{-1}$",
      "$16 \\cdot 10^6$ სმ$^{-3}$წმ$^{-1}$",
      "$3 \\cdot 10^8$ სმ$^{-3}$წმ$^{-1}$",
      "$5 \\cdot 10^9$ სმ$^{-3}$წმ$^{-1}$",
      "$2 \\cdot 10^9$ სმ$^{-3}$წმ$^{-1}$"
    ],
    correct: 4,
    solution: "ნაჯერი დენისას $1$ მ$^2$ ფართობის და $d$ სიგრძის სვეტში წამში წარმოქმნილი ყველა იონი ფირფიტებს აღწევს: $j=nde$.<br><br>$n=\\frac{j}{ed}=\\frac{16\\cdot10^{-6}}{1{,}6\\cdot10^{-19}\\cdot0{,}05}=2\\cdot10^{15}$ მ$^{-3}$წმ$^{-1}$ $=2\\cdot10^9$ სმ$^{-3}$წმ$^{-1}$.<br><br><strong>პასუხი:</strong> ე) $2 \\cdot 10^9$ სმ$^{-3}$წმ$^{-1}$",
tags: [],
    area: "electricity",
    topics: ["current-gas","current-density"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 11
{image: "physics-quizzes/class-10/images/image--1.webp",
question: "ნახაზზე მოცემულია წრედის უბანი. $U_{ab}=107$ვ, $U_{cb}=60$ვ, $R_{1}=7$ომი, $R_{2}=8$ომი, $\\epsilon_{1}=100$ვ, $\\epsilon_{2}=70$ვ იპოვეთ ამპერმეტრის ჩვენება.",
options: ["$0{,}12ა$", "$0{,}2ა$", "$0{,}25ა$", "$0{,}3ა$", "$0{,}34ა$"],
   correct: 2,
    solution: "$ab$ უბანზე $\\varepsilon_1$ დენის საწინააღმდეგოდაა ჩართული: $U_{ab}=I_1R_1+\\varepsilon_1$ ⇒ $I_1=\\frac{107-100}{7}=1$ ა.<br><br>$bc$ უბანზე $\\varepsilon_2$ დენს $c$-სკენ ამოძრავებს: $\\varphi_b-\\varphi_c=I_2R_2-\\varepsilon_2$ ⇒ $-60=8I_2-70$ ⇒ $I_2=1{,}25$ ა.<br><br>$b$ კვანძში: $I_1+I=I_2$ ⇒ $I=0{,}25$ ა.<br><br><strong>პასუხი:</strong> გ) $0{,}25ა$",
tags: [],
    area: "electricity",
    topics: ["kirchhoff","ohm-section"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
// 12
{
question: "ოთხვალენტიან სილიციუმს დაუმატეს პირველ შემთხვევაში სამვალენტიანი ინდიუმი, ხოლო მეორე შემთხვევაში ხუთვალენტიანი ფოსფორი. რა ტიპის გამტარობა იქნება ძირითადად თითოეულ შემთხვევაში?",
 options: ["პირველ შემთხვევაში $p$-ტიპის, მეორე შემთხვევაში $n$-ტიპის.", "პირველ შემთხვევაში $n$-ტიპის, მეორე შემთხვევაში $p$-ტიპის.", "ორივე შემთხვევაში $p$-ტიპის.", "ორივე შემთხვევაში $n$-ტიპის.", "არცერთ შემთხვევაში მინარევ დამატებული სილიციუმი გამტარი არ იქნება."],
 correct: 0,
    solution: "სამვალენტიან ინდიუმს ერთი ელექტრონი აკლია კავშირებისთვის — ჩნდება ხვრელები ($p$-ტიპი).<br><br>ხუთვალენტიან ფოსფორს ერთი ელექტრონი ზედმეტი აქვს — თავისუფალი ელექტრონები ($n$-ტიპი).<br><br><strong>პასუხი:</strong> ა) პირველ შემთხვევაში $p$-ტიპის, მეორე შემთხვევაში $n$-ტიპის.",
tags: [],
    area: "electricity",
    topics: ["semiconductors"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// 13
{image: "physics-quizzes/class-10/images/image--2.webp",
question: "ორ უსასრულოდ გრძელ და წრფივ, ურთიერთმართობულად ორიენტირებულ, ერთმანეთისაგან $20$სმ-ით დაშორებულ გამტარში შესაბამისად $I_{1}=30$ა და $I_{2}=40$ა დენი გადის. იპოვეთ მაგნიტური ველის ინდუქცია $C$ წერტილში, რომელიც ორივე გამტარიდან $20$ სმ-ით არის დაშორებული. (სავარაუდო პასუხები მოცემულია $SI$-ში).",
 options: [
      "$\\frac{125\\mu_0}{\\pi}$",
      "$\\frac{175\\mu_0}{\\pi}$",
      "$\\frac{100\\mu_0}{\\pi}$",
      "$\\frac{75\\mu_0}{\\pi}$",
      "$\\frac{250\\mu_0}{\\pi}$"
    ],correct: 0,
    solution: "$B_1=\\frac{\\mu_0I_1}{2\\pi r}=\\frac{\\mu_0\\cdot30}{2\\pi\\cdot0{,}2}=\\frac{75\\mu_0}{\\pi}$ (ნახაზის სიბრტყეში), $B_2=\\frac{\\mu_0\\cdot40}{2\\pi\\cdot0{,}2}=\\frac{100\\mu_0}{\\pi}$ (ნახაზის სიბრტყის მართობულად).<br><br>ველები ურთიერთმართობულია: $B=\\sqrt{B_1^2+B_2^2}=\\frac{125\\mu_0}{\\pi}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{125\\mu_0}{\\pi}$",
tags: [],
    area: "magnetism",
    topics: ["field-straight","superposition"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
// 14
{
question: "იპოვეთ მაგნიტური ველის ინდუქცია თხელი რგოლის ცენტრში, თუ რგოლში $10$ა დენი გადის და მისი რადიუსი $5$სმ-ია (სავარაუდო პასუხები მოცემულია $SI$-ში).",
   options: ["$50\\mu_0$", "$75\\mu_0$", "$100\\mu_0$", "$125\\mu_0$", "$150\\mu_0$"],
  correct: 2,
    solution: "$B=\\frac{\\mu_0I}{2R}=\\frac{\\mu_0\\cdot10}{0{,}1}=100\\mu_0$.<br><br><strong>პასუხი:</strong> გ) $100\\mu_0$",
tags: [],
    area: "magnetism",
    topics: ["field-circular"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 15
{
question: "$10$სმ სიგრძის წრფივი გამტარი, რომელშიც გადის $20$ა დენი, მოთავსებულია $0{,}01$ტლ მაგნიტური ინდუქციის მქონე ველში. განსაზღვრეთ კუთხე დენის მიმართულებასა და მაგნიტური ინდუქციის ვექტორს შორის, თუ მასზე $10^{-2}$ ნ ძალა მოქმედებს.",
 options: ["$45^\\circ$", "$90^\\circ$", "$0^\\circ$", "$60^\\circ$", "$30^\\circ$"],
   correct: 4,
    solution: "$F=BIl\\sin\\alpha$ ⇒ $\\sin\\alpha=\\frac{10^{-2}}{0{,}01\\cdot20\\cdot0{,}1}=0{,}5$ ⇒ $\\alpha=30^\\circ$.<br><br><strong>პასუხი:</strong> ე) $30^\\circ$",
tags: [],
    area: "magnetism",
    topics: ["ampere-force"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 16
{
question: "ელექტრონი იწყებს მოძრაობას ელექტრულ ველში და $2$კვ პოტენციალთა სხვაობის გავლის შემდეგ შედის $1{,}5\\cdot10^{-3}$ტლ ინდუქციის ერთგვაროვან მაგნიტურ ველში. იპოვეთ ელექტრონის მოძრაობის ტრაექტორიის სიმრუდის რადიუსი. ელექტრონის სიჩქარის ვექტორი მაგნიტური ველის ინდუქციის ვექტორის მართობულია.",
  options: ["$0{,}05მ$", "$0{,}1მ$", "$0{,}5მ$", "$1მ$", "$0{,}75მ$"],
   correct: 1,
    solution: "$\\frac{mv^2}{2}=eU$ ⇒ $v=\\sqrt{\\frac{2eU}{m}}=\\sqrt{\\frac{2\\cdot1{,}6\\cdot10^{-19}\\cdot2000}{9\\cdot10^{-31}}}\\approx2{,}67\\cdot10^7$ მ/წმ.<br><br>$r=\\frac{mv}{eB}=\\frac{9\\cdot10^{-31}\\cdot2{,}67\\cdot10^7}{1{,}6\\cdot10^{-19}\\cdot1{,}5\\cdot10^{-3}}\\approx0{,}1$ მ.<br><br><strong>პასუხი:</strong> ბ) $0{,}1მ$",
tags: [],
    area: "magnetism",
    topics: ["lorentz","field-work"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 17
{
question: "$4\\cdot10^{6}$მ/წმ სიჩქარით მოძრავი ელექტრონი იწყებს მოძრაობას $3\\cdot10^{-2}$ტლ ერთგვაროვან მაგნიტურ ველში. ელექტრონის სიჩქარის ვექტორი ინდუქციის ვექტორთან ადგენს $60^{\\circ}$-იან კუთხეს. ელექტრონის ტრაექტორია იქნება ხრახნწირი. გამოთვალეთ ამ ხრახნწირის ბიჯი (სავარაუდო პასუხები მოცემულია $SI$-ში).",
 options: ["$7{,}5 \\cdot 10^{-4}\\pi$", "$4{,}5 \\cdot 10^{-4}\\pi$", "$6 \\cdot 10^{-4}\\pi$", "$7{,}5 \\cdot 10^{-4}\\pi$", "$9 \\cdot 10^{-4}\\pi$"],
    correct: [0, 3],
    solution: "ბიჯი — მანძილი, რომელსაც ელექტრონი ველის გასწვრივ ერთ ბრუნში გადის: $h=v\\cos\\alpha\\cdot T$, $T=\\frac{2\\pi m}{eB}$.<br><br>$h=\\frac{2\\pi mv\\cos60^\\circ}{eB}=\\frac{2\\pi\\cdot9\\cdot10^{-31}\\cdot2\\cdot10^6}{1{,}6\\cdot10^{-19}\\cdot3\\cdot10^{-2}}=7{,}5\\cdot10^{-4}\\pi$ მ.<br><br>ეს მნიშვნელობა ორ ვარიანტშია (ა და დ ერთნაირია), ამიტომ ორივე ითვლება სწორად.<br><br><strong>პასუხი:</strong> ა) ან დ) $7{,}5 \\cdot 10^{-4}\\pi$",
tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 18
{image: "physics-quizzes/class-10/images/image--3.webp",
question: "$a$ და $b$ წრფეებით შემოსაზღვრულ არეში მოქმედებს $0{,}1$ტლ ინდუქციის ერთგვაროვანი მაგნიტური ველი. $10$ომი წინაღობის კვადრატულ ჩარჩოს, რომლის გვერდი $10$სმ-ია, გადაადგილებენ მუდმივი $2$მ/წმ სიჩქარით ნახაზის სიბრტყეში. რისი ტოლია ჩარჩოს ინდუქციური დენი, როდესაც მას ისეთ მდებარეობა აქვს, როგორც ნახაზზეა ნაჩვენები?",
  options: ["$10^{-3}ა$", "$4 \\cdot 10^{-3}ა$", "$3 \\cdot 10^{-3}ა$", "$2 \\cdot 10^{-3}ა$", "$10^{-2}ა$"],
  correct: 3,
    solution: "ნახაზზე ველში მხოლოდ ჩარჩოს მარჯვენა გვერდია, ამიტომ ე.მ.ძ. მხოლოდ მასში აღიძვრება: $\\mathcal{E}=Bav=0{,}1\\cdot0{,}1\\cdot2=0{,}02$ ვ.<br><br>$I=\\frac{\\mathcal{E}}{R}=\\frac{0{,}02}{10}=2\\cdot10^{-3}$ ა.<br><br><strong>პასუხი:</strong> დ) $2 \\cdot 10^{-3}ა$",
tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
// 19
{
question: "კონტურის განივკვეთს მსჭვალავს $2\\cdot10^{-3}$ვბ მაგნიტური ნაკადი, რომელიც შექმნილია კონტურში გამავალი $5$ა დენით. $5\\cdot10^{-2}$წმ-ის განმავლობაში დენი შემცირდა $3$ა-მდე. იპოვეთ თვითინდუქციის ე.მ.ძალა.",
  options: ["$5 \\cdot 10^{-3}ვ$", "$8 \\cdot 10^{-3}ვ$", "$16 \\cdot 10^{-3}ვ$", "$25 \\cdot 10^{-3}ვ$", "$2 \\cdot 10^{-3}ვ$"],
  correct: 2,
    solution: "$L=\\frac\\Phi I=\\frac{2\\cdot10^{-3}}{5}=4\\cdot10^{-4}$ ჰნ.<br><br>$\\mathcal{E}=L\\frac{\\Delta I}{\\Delta t}=4\\cdot10^{-4}\\cdot\\frac{2}{5\\cdot10^{-2}}=16\\cdot10^{-3}$ ვ.<br><br><strong>პასუხი:</strong> გ) $16 \\cdot 10^{-3}ვ$",
tags: [],
    area: "magnetism",
    topics: ["self-induction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 20
{
question: "კოჭაში გადის მუდმივი ელექტრული დენი, რომელიც ქმნის $0{,}5$ჯ ენერგიის მაგნიტურ ველს, ხოლო კოჭაში მაგნიტური ველის ინდუქციის ნაკადი $0{,}1$ვბ-ია. იპოვეთ დენის ძალა.",
 options: ["$10ა$", "$15ა$", "$5ა$", "$2ა$", "$1ა$"],
   correct: 0,
    solution: "$W=\\frac{LI^2}{2}=\\frac{\\Phi I}{2}$ ⇒ $I=\\frac{2W}{\\Phi}=\\frac{1}{0{,}1}=10$ ა.<br><br><strong>პასუხი:</strong> ა) $10ა$",
tags: [],
    area: "magnetism",
    topics: ["coil-energy"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 21
{
question: "ორ პარალელურ ბრტყელ სარკეს შორის მოთავსებული მნათი წერტილი იწყებს მოძრაობას ერთ-ერთი სარკისაკენ მისი მართობული მიმართულებით $4$მ/წმ სიჩქარით. რისი ტოლი იქნება სარკეებში ამ წერტილის პირველი წარმოსახვითი გამოსახულების სიჩქარე ერთმანეთის მიმართ?",
 options: ["$0$", "$2მ/წმ$", "$4მ/წმ$", "$8მ/წმ$", "$16მ/წმ$"],
   correct: 0,
    solution: "სარკეები $x=0$ და $x=D$; წერტილი $x$-ში, $\\dot x=-4$ მ/წმ.<br><br>პირველი გამოსახულებები: $-x$ და $2D-x$; ორივეს სიჩქარე $+4$ მ/წმ-ია.<br><br>ისინი ერთნაირად მოძრაობს — ფარდობითი სიჩქარე $0$.<br><br><strong>პასუხი:</strong> ა) $0$",
tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 10,
    difficulty: 2,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
// 22
{image: "physics-quizzes/class-10/images/image--4.webp",
question: "მინის პრიზმის კვეთს აქვს ტოლფერდა სამკუთხედის ფორმა. ტოლი წახნაგებიდან ერთერთი მოვერცხლილია (სარკული ზედაპირია). სინათლის სხივი მართობულად ეცემა არამოვერცხლილ ფერდს და ორი არეკვლის შემდეგ მართობულად გამოდის ფუძიდან. რისი ტოლი შეიძლება იყოს პრიზმის გარდამტეხი კუთხე? ნახაზზე არ შეესაბამება რეალურ ზომებს.",
  options: ["$30^\\circ$", "$45^\\circ$", "$75^\\circ$", "$36^\\circ$", "$22^\\circ$"],
  correct: 3,
    solution: "გარდამტეხი კუთხე $\\alpha$, ფუძესთან კუთხეები $\\beta=\\frac{180^\\circ-\\alpha}{2}$.<br><br>სხივი პირველ წახნაგში მართობულად შედის, მოვერცხლილ წახნაგზე $\\alpha$ კუთხით ეცემა, ხოლო არეკვლის შემდეგ პირველ წახნაგზე — $2\\alpha$ კუთხით.<br><br>ფუძიდან მართობულად რომ გამოვიდეს, პირველ წახნაგზე დაცემის კუთხე $\\beta$-ს უნდა უდრიდეს: $2\\alpha=\\frac{180^\\circ-\\alpha}{2}$ ⇒ $\\alpha=36^\\circ$.<br><br><strong>პასუხი:</strong> დ) $36^\\circ$",
tags: [],
    area: "optics",
    topics: ["refraction","plate-prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
// 23
{
question: "ჩაზნექილი სარკის სიმრუდის რადიუსი $80$სმ-ია. მთავარ ოპტიკურ ღერძზე სარკის პოლუსიდან რა მანძილზე უნდა მოვათავსოთ საგანი, რომ მისი ნამდვილი გამოსახულება $2$-ჯერ მეტი იყოს საგანზე?",
  options: ["$40სმ$", "$60სმ$", "$80სმ$", "$100სმ$", "$120სმ$"],
   correct: 1,
    solution: "$F=40$ სმ; ნამდვილი გამოსახულება $2$-ჯერ დიდია: $f=2d$.<br><br>$\\frac1d+\\frac1{2d}=\\frac1{40}$ ⇒ $d=60$ სმ.<br><br><strong>პასუხი:</strong> ბ) $60სმ$",
tags: [],
    area: "optics",
    topics: ["spherical-mirror"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 24
{
question: "ორ წერტილოვან წყაროს შორის მანძილი $24$სმ-ია. მათ შორის, ერთერთი სინათლის წყაროდან რა მანძილზე შეიძლება მოვათავსოთ $9$სმ ფოკუსური მანძილის მქონე შემკრები ლინზა იმისათვის, რომ წყაროთა გამოსახულება ერთიდაიგივე წერტილში აღმოჩნდეს. ლინზას ვათავსებთ წყაროების შემაერთებელი წრფის მართობულად.",
 options: ["$2სმ$", "$3სმ$", "$6სმ$", "$8სმ$", "$12სმ$"],
    correct: 2,
    solution: "გამოსახულებები ერთ წერტილში მოხვდება, თუ ერთ წყაროს წარმოსახვითი, მეორეს ნამდვილი გამოსახულება აქვს ერთსა და იმავე მხარეს.<br><br>$d_1<F$: $f_1=\\frac{d_1F}{F-d_1}$; $d_2>F$: $f_2=\\frac{d_2F}{d_2-F}$; $f_1=f_2$.<br><br>$d_1(d_2-9)=d_2(9-d_1)$ ⇒ $2d_1d_2=9(d_1+d_2)=216$ ⇒ $d_1d_2=108$, $d_1+d_2=24$ ⇒ $d_1=6$ სმ, $d_2=18$ სმ.<br><br><strong>პასუხი:</strong> გ) $6სმ$",
tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// 25
{
question: "სხივთა კრებადი კონა ეცემა გამბნევ ლინზას ისე, რომ ყველა სხივის გაგრძელება იკვეთება წერტილში, რომელიც მდებარეობს მთავარ ოპტიკურ ღერძზე ლინზიდან $10$სმ-ით დაშორებით. იპოვეთ ლინზის ფოკუსური მანძილი, თუ ლინზაში გარდატეხის შემდეგ სხივები მთავარ ოპტიკურ ღერძზე ლინზიდან $60$სმ-ის დაშორებით იკრიბება.",
  options: ["$24სმ$", "$20სმ$", "$18სმ$", "$15სმ$", "$12სმ$"],
   correct: 4,
    solution: "კრებადი კონა ლინზისთვის წარმოსახვითი წყაროა: $d=-10$ სმ, $f=60$ სმ.<br><br>$\\frac1F=\\frac1d+\\frac1f=-\\frac1{10}+\\frac1{60}=-\\frac1{12}$ ⇒ $|F|=12$ სმ (გამბნევი ლინზა).<br><br><strong>პასუხი:</strong> ე) $12სმ$",
tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }
];