const quizData = [
  // 1
  {
    intro: "ამოცანების ამოხსნისას გაითვალისწინეთ: ჰაერის დიელექტრიკული შეღწევადობა და აბსოლუტური გარდატეხის მაჩვენებელი $1$-ის ტოლია.",
    question: "$4$ ომი წინაღობის კოჭა მიაერთეს $36$ ვ ემ ძალისა და $2$ ომი შიგა წინაღობის დენის წყაროსთან. რამდენი ჰენრია კოჭას ინდუქციურობა, თუ სტაციონალური რეჟიმის (მუდმივი დენის) დამყარების შემდეგ კოჭას მაგნიტური ველის ენერგია $14{,}4$ ჯ-ია?",
    options: ["$0{,}5$", "$0{,}6$", "$0{,}7$", "$0{,}8$", "$0{,}9$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $R=4$ ომი, $\\mathcal E=36$ ვ, $r=2$ ომი, $W=14{,}4$ ჯ<br><strong>საძიებელია:</strong> $L$<br><br>დამყარებული დენი: $I=\\frac{36}{4+2}=6$ ა (კოჭა მუდმივ დენზე მხოლოდ წინაღობაა).<br><br>$W=\\frac{LI^2}{2}$: $L=\\frac{2\\cdot14{,}4}{36}=0{,}8$ ჰნ.<br><br><strong>პასუხი:</strong> დ) $0{,}8$",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy","emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    image: "physics-quizzes/class-10/images/2025-26-q5-1.webp",
    question: "რამდენი ამპერია დენის ძალა სურ. 1-ზე გამოსახულ რეზისტორში, თუ $\\varepsilon_1 = 4$ ვ, $r_1 = r_2 = 1{,}5$ ომი, $\\varepsilon_2 = 10$ ვ, $R = 2{,}5$ ომი?",
    options: ["$5/7$", "$6/11$", "$7/10$", "$8/17$", "$12/13$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\mathcal E_1=4$ ვ, $\\mathcal E_2=10$ ვ, $r_1=r_2=1{,}5$ ომი, $R=2{,}5$ ომი<br><strong>საძიებელია:</strong> $I_R$<br><br>ნახაზზე წყაროები ერთმანეთის საწინააღმდეგოდაა ჩართული: $\\mathcal E_1$-ის დადებითი პოლუსი $A$-სკენაა, $\\mathcal E_2$-ისა — $B$-სკენ.<br><br>პარალელური წყაროების ეკვივალენტი (ტოლი შიგა წინაღობებით): $r=\\frac{1{,}5}{2}=0{,}75$ ომი, $\\mathcal E=\\frac{\\mathcal E_2-\\mathcal E_1}{2}=3$ ვ.<br><br>$I=\\frac{3}{2{,}5+0{,}75}=\\frac{3}{3{,}25}=\\frac{12}{13}$ ა.<br><br><strong>პასუხი:</strong> ე) $12/13$",
    tags: [],
    area: "electricity",
    topics: ["kirchhoff","emf-full-circuit"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 3
  {
    question: "როცა გარე წრედის წინაღობა $8$ ომია, დენის წყაროში გამავალი დენი $0{,}4$ ა-ია, ხოლო თუ გარე წრედის წინაღობაა $12$ ომი, დენის ძალა დენის წყაროში $0{,}3$ ა-ია. რამდენი ამპერია მოკლე ჩართვის დენი წრედში?",
    options: ["$1{,}5$", "$1{,}6$", "$1{,}2$", "$0{,}8$", "$0{,}9$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $R_1=8$ ომი, $I_1=0{,}4$ ა; $R_2=12$ ომი, $I_2=0{,}3$ ა<br><strong>საძიებელია:</strong> $I_{\\text{მ}}$<br><br>$\\mathcal E=0{,}4(8+r)=0{,}3(12+r)$, $3{,}2+0{,}4r=3{,}6+0{,}3r$, $r=4$ ომი, $\\mathcal E=4{,}8$ ვ.<br><br>$I_{\\text{მ}}=\\frac{\\mathcal E}{r}=1{,}2$ ა.<br><br><strong>პასუხი:</strong> გ) $1{,}2$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "გამტარის წინაღობა $t_1\\,^\\circ$C-ზე $R_1$ ომია, $t_2\\,^\\circ$C-ზე კი — $R_2$ ომი. რისი ტოლია გამტარის წინაღობის ტემპერატურული კოეფიციენტი?",
    options: ["$\\dfrac{R_2 - R_1}{R_1 t_2 - R_2 t_1}$", "$\\dfrac{R_1 - R_2}{R_1 t_2 - R_2 t_1}$", "$\\dfrac{R_2 - R_1}{(R_1 t_2 - R_2 t_1)^2}$", "$\\dfrac{(R_2 - R_1)^2}{R_1 t_2 - R_2 t_1}$", "$\\dfrac{t_2 - t_1}{R_1 t_2 - R_2 t_1}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $R_1$ ($t_1$), $R_2$ ($t_2$)<br><strong>საძიებელია:</strong> $\\alpha$<br><br>$R_1=R_0(1+\\alpha t_1)$, $R_2=R_0(1+\\alpha t_2)$. გავყოთ: $R_2(1+\\alpha t_1)=R_1(1+\\alpha t_2)$.<br><br>$R_2-R_1=\\alpha(R_1t_2-R_2t_1)$, $\\alpha=\\frac{R_2-R_1}{R_1t_2-R_2t_1}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{R_2 - R_1}{R_1 t_2 - R_2 t_1}$",
    tags: [],
    area: "electricity",
    topics: ["resistance-temp"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "ელექტროლიტურ აბაზანაში დენის გავლისას კათოდზე გამოიყო $K$ ელექტროქიმიური ეკვივალენტის მქონე ნივთიერება. განსაზღვრეთ $S$ ფართობის ფირფიტაზე დალექილი ნივთიერების სიმკვრივე, თუ $t$ დროში ფირფიტის ორივე მხარე $h$ სისქის ფენით დაიფარა. დენის ძალის სიმკვრივე პროცესისას $j$-ს ტოლად მიიჩნიეთ.",
    options: ["$\\rho = \\dfrac{hjt}{K}$", "$\\rho = \\dfrac{Kjt}{2h}$", "$\\rho = \\dfrac{Kjt}{4h}$", "$\\rho = \\dfrac{Kj}{3ht}$", "$\\rho = \\dfrac{2hjt}{K}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $K$, $S$, $t$, $h$ (ორივე მხარე), $j$<br><strong>საძიებელია:</strong> $\\rho$<br><br>დალექილი მასა: $m=\\rho\\cdot2Sh$ (ორივე მხარე). ფარადეის კანონი: $m=KIt$, დენი $I=jS$ (სიმკვრივე ფირფიტის $S$ ფართობზე).<br><br>$2\\rho Sh=KjSt$, $\\rho=\\frac{Kjt}{2h}$.<br><br><strong>პასუხი:</strong> ბ) $\\rho = \\dfrac{Kjt}{2h}$",
    tags: [],
    area: "electricity",
    topics: ["current-liquid","current-density"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "რა მაქსიმალური მუხტი შეიძლება დაგროვდეს $C$ ელ. ტევადობის ბრტყელი კონდენსატორის შემონაფენებზე, რომელთა შორის მანძილია $d$, თუ ჰაერის დარტყმითი იონიზაცია $E$ დაძაბულობისას იწყება?",
    options: ["$q = CEd^2$", "$q = \\sqrt{CEd}$", "$q = EdC^2$", "$q = CEd$", "$q = CdE^2$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $C$, $d$, $E$<br><strong>საძიებელია:</strong> $q_{\\max}$<br><br>მაქსიმალური ძაბვა: $U=Ed$. $q=CU=CEd$.<br><br><strong>პასუხი:</strong> დ) $q = CEd$",
    tags: [],
    area: "electricity",
    topics: ["current-gas","capacitance"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "$q$ მუხტის და $m$ მასის ნაწილაკი ბრუნავს წრეწირზე $B$ ინდუქციის მაგნიტურ ველში. რისი ტოლია მუხტის ბრუნვის პერიოდი?",
    options: ["$T = \\dfrac{2\\pi m}{Bq}$", "$T = \\dfrac{\\pi m}{2Bq}$", "$T = \\dfrac{3\\pi m}{4Bq}$", "$T = \\dfrac{\\pi m}{Bq}$", "$T = \\dfrac{2\\pi m}{3Bq}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $q$, $m$, $B$<br><strong>საძიებელია:</strong> $T$<br><br>$qvB=\\frac{mv^2}{R}$, $R=\\frac{mv}{qB}$. $T=\\frac{2\\pi R}{v}=\\frac{2\\pi m}{qB}$ (სიჩქარეზე არ არის დამოკიდებული).<br><br><strong>პასუხი:</strong> ა) $T = \\dfrac{2\\pi m}{Bq}$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$0{,}4$ ტლ ინდუქციის ერთგვაროვან მაგნიტურ ველში ინდუქციის წირების მართობულად მოთავსებულია $75$ სმ სიგრძის წრფივი დენიანი გამტარი. თუ გამტარში დენის ძალას $2$-ჯერ გავზრდით, მასზე მოქმედი ამპერის ძალა $0{,}6$ ნ-ით გაიზრდება. რამდენი ამპერია დენის ძალა გაზრდამდე გამტარში?",
    options: ["$5$", "$6$", "$7$", "$2$", "$3$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $B=0{,}4$ ტლ, $L=0{,}75$ მ, $I\\to2I$, $\\Delta F=0{,}6$ ნ<br><strong>საძიებელია:</strong> $I$<br><br>$F=BIL$: დენის $I$-ით გაზრდა ძალას $BIL$-ით ზრდის. $0{,}4\\cdot I\\cdot0{,}75=0{,}6$, $I=2$ ა.<br><br><strong>პასუხი:</strong> დ) $2$",
    tags: [],
    area: "magnetism",
    topics: ["ampere-force"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "$B$ ინდუქციის ერთგვაროვან მაგნიტურ ველში წირებისადმი მართობულად შეიჭრა $E$ კინეტიკური ენერგიის მქონე ნაწილაკი. იპოვეთ ნაწილაკზე მოქმედი ლორენცის ძალის მოდული, თუ მისი მასა და მუხტი, შესაბამისად, $m$-ისა და $q$-ს ტოლია.",
    options: ["$F = qB\\sqrt{\\dfrac{E}{m}}$", "$F = qB\\sqrt{\\dfrac{m}{E}}$", "$F = qB\\sqrt{\\dfrac{m}{2E}}$", "$F = 3qB\\sqrt{\\dfrac{E}{m}}$", "$F = qB\\sqrt{\\dfrac{2E}{m}}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $E$, $B$, $m$, $q$<br><strong>საძიებელია:</strong> $F$<br><br>$v=\\sqrt{\\frac{2E}{m}}$, $F=qvB=qB\\sqrt{\\frac{2E}{m}}$.<br><br><strong>პასუხი:</strong> ე) $F = qB\\sqrt{\\dfrac{2E}{m}}$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "$2$ ომი წინაღობის კოჭა მიაერთეს $12$ ვ ემ ძალისა და $2$ ომი შიგა წინაღობის დენის წყაროსთან. რამდენი ჯოულია კოჭას მაგნიტური ველის ენერგია სტაციონალური რეჟიმის დამყარების შემდეგ, თუ კოჭას ინდუქციურობა $0{,}4$ ჰნ-ია?",
    options: ["$1{,}5$", "$1{,}6$", "$1{,}2$", "$1{,}7$", "$1{,}8$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $R=2$ ომი, $\\mathcal E=12$ ვ, $r=2$ ომი, $L=0{,}4$ ჰნ<br><strong>საძიებელია:</strong> $W$<br><br>$I=\\frac{12}{4}=3$ ა, $W=\\frac{LI^2}{2}=\\frac{0{,}4\\cdot9}{2}=1{,}8$ ჯ.<br><br><strong>პასუხი:</strong> ე) $1{,}8$",
    tags: [],
    area: "magnetism",
    topics: ["coil-energy","emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "კონტურში, რომლის ფართობი $200$ სმ$^2$-ია, მაგნიტური ინდუქცია $0{,}2$ წმ-ის განმავლობაში თანაბრად მცირდება $1{,}5$ ტლ-დან $0{,}5$ ტლ-მდე. ინდუქციის წირები კონტურის ზედაპირის მართობულია. დაადგინეთ, რამდენი ვოლტია კონტურში აღძრული ინდუქციის ელექტრომამოძრავებელი ძალა.",
    options: ["$0{,}15$", "$0{,}1$", "$0{,}25$", "$0{,}8$", "$0{,}85$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $S=200$ სმ$^2$, $1{,}5\\to0{,}5$ ტლ, $\\Delta t=0{,}2$ წმ<br><strong>საძიებელია:</strong> $\\mathcal E_i$<br><br>$\\mathcal E_i=\\frac{\\Delta B\\cdot S}{\\Delta t}=\\frac{1\\cdot0{,}02}{0{,}2}=0{,}1$ ვ.<br><br><strong>პასუხი:</strong> ბ) $0{,}1$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "$50$ სმ სიგრძის ჰორიზონტალური ლითონის ღერო მოძრაობს ვერტიკალურად მიმართულ $0{,}8$ ტლ ინდუქციის ერთგვაროვან მაგნიტურ ველში. ღერო გადაადგილდება თავისი სიგრძის მართობულად $6$ მ/წმ მუდმივი სიჩქარით. იპოვეთ პოტენციალთა სხვაობა ღეროს ბოლოებს შორის.",
    options: ["$1{,}5$", "$1$", "$2{,}4$", "$1{,}2$", "$0{,}8$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $L=0{,}5$ მ, $B=0{,}8$ ტლ, $v=6$ მ/წმ<br><strong>საძიებელია:</strong> $U$<br><br>ღერო ჰორიზონტალურია და მოძრაობს ჰორიზონტალურად, ველი ვერტიკალურია — სამივე ურთიერთმართობულია.<br><br>$U=BLv=0{,}8\\cdot0{,}5\\cdot6=2{,}4$ ვ.<br><br><strong>პასუხი:</strong> გ) $2{,}4$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "რა მინიმალური სიმაღლის უნდა იყოს კედელზე მიმაგრებული ბრტყელი სარკე, რომ მასში თავის გამოსახულებას მთლიანად ხედავდეს მოპირდაპირე კედელთან მდგომი $1{,}8$ მ სიმაღლის ადამიანი?",
    options: ["$1$ მ", "$1{,}1$ მ", "$2{,}2$ მ", "$0{,}9$ მ", "$0{,}8$ მ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $H=1{,}8$ მ<br><strong>საძიებელია:</strong> $h_{\\min}$<br><br>თვალიდან ფეხამდე და თავამდე მიმავალი სხივები სარკეს ადამიანსა და გამოსახულებას შორის შუაზე კვეთს, ამიტომ სარკე ადამიანის სიმაღლის ნახევარი უნდა იყოს (მანძილზე არ არის დამოკიდებული).<br><br>$h=0{,}9$ მ.<br><br><strong>პასუხი:</strong> დ) $0{,}9$ მ",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    image: "physics-quizzes/class-10/images/2025-26-q5-2.webp",
    question: "ვერტიკალურ სიბრტყეში მოთავსებულ ორ პარალელურ, გლუვ ლითონის გრძელ რელსზე, რომელთა შორის მანძილი $0{,}6$ მ-ია, სრიალს იწყებს $100$ გ მასისა და $0{,}36$ ომი წინაღობის მქონე ჰორიზონტალური გამტარი ღერო. რელსები ზედა ბოლოებით შეერთებულია (კონტური შეკრულია), ხოლო მათი საკუთარი წინაღობა უმნიშვნელოა. სისტემა იმყოფება ჰორიზონტალურად მიმართულ ერთგვაროვან მაგნიტურ ველში, რომლის ინდუქციაა $1$ ტლ და ის ღეროს მართობულია (სურ. 2). იპოვეთ, რამდენი მ/წმ-ია ღეროს დამყარებული (მაქსიმალური) სიჩქარე. სრიალისას კონტაქტი ღეროსა და რელსებს შორის ნარჩუნდება. $g = 10$ ნ/კგ.",
    options: ["$1{,}5$", "$1$", "$2{,}5$", "$1{,}2$", "$0{,}8$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $L=0{,}6$ მ, $m=0{,}1$ კგ, $R=0{,}36$ ომი, $B=1$ ტლ<br><strong>საძიებელია:</strong> $v_{\\max}$<br><br>ინდუქციის დენი $I=\\frac{BLv}{R}$, ამპერის ძალა ზევითაა: $F=BIL=\\frac{B^2L^2v}{R}$.<br><br>დამყარებისას $F=mg$: $v=\\frac{mgR}{B^2L^2}=\\frac{0{,}1\\cdot10\\cdot0{,}36}{1\\cdot0{,}36}=1$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $1$",
    tags: [],
    area: "magnetism",
    topics: ["faraday-law","ampere-force"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 15
  {
    question: "ბრტყელი სარკის ზედაპირისადმი მართობულად მოძრავი სინათლის წერტილოვანი წყარო სარკეს $v$ სიჩქარით უახლოვდება. რა სიჩქარით უახლოვდებიან სინათლის წერტილოვანი წყარო და სარკეში მიღებული მისი გამოსახულება ერთმანეთს?",
    options: ["$1{,}5v$", "$v$", "$2v$", "$0{,}5v$", "$0{,}8v$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> წყარო სარკეს უახლოვდება $v$-თი<br><strong>საძიებელია:</strong> მიახლოების სიჩქარე<br><br>გამოსახულება სარკის მიმართ სიმეტრიულია და სარკეს იმავე $v$-თი უახლოვდება მეორე მხრიდან. ერთმანეთს უახლოვდებიან $2v$-თი.<br><br><strong>პასუხი:</strong> გ) $2v$",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  // 16
  {
    question: "ქუჩის განათების ნათურა დედამიწის ჰორიზონტალური ზედაპირიდან $4{,}5$ მ სიმაღლეზეა ჩამოკიდებული. მის ქვეშ მდგომმა $1{,}5$ მ სიმაღლის ბავშვმა დაიწყო წრფივი თანაბარი მოძრაობა $1$ მ/წმ სიჩქარით. რამდენი მ/წმ-ია ბავშვის თავის ჩრდილის მოძრაობის სიჩქარე?",
    options: ["$1{,}5$", "$1$", "$2{,}1$", "$0{,}5$", "$0{,}8$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $H=4{,}5$ მ, $h=1{,}5$ მ, $v=1$ მ/წმ<br><strong>საძიებელია:</strong> $v_{\\text{ჩ}}$<br><br>ნათურის ქვეშა წერტილიდან ბავშვი $x$-ზეა, თავის ჩრდილი $X$-ზე. მსგავსი სამკუთხედები: $\\frac{X}{H}=\\frac{X-x}{h}$, $X=\\frac{H}{H-h}x=1{,}5x$.<br><br>$v_{\\text{ჩ}}=1{,}5\\cdot1=1{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $1{,}5$",
    tags: [],
    area: "optics",
    topics: ["shadow"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "მზის სიმაღლე (კუთხე სხივსა და ჰორიზონტს შორის) $44^\\circ$-ია. ჰორიზონტისადმი რა კუთხით უნდა მოვათავსოთ ბრტყელი სარკე, რომ მისგან არეკლილი სხივით შესაძლებელი გახდეს ღრმა ჭის ფსკერის განათება?",
    options: ["$57^\\circ$", "$61^\\circ$", "$70^\\circ$", "$67^\\circ$", "$33^\\circ$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> მზის სიმაღლე $44^\\circ$, არეკლილი სხივი ვერტიკალურად ქვევით<br><strong>საძიებელია:</strong> სარკის კუთხე ჰორიზონტთან<br><br>დაცემული სხივი ჰორიზონტთან $44^\\circ$-ს ადგენს, არეკლილი ვერტიკალურია: მათ შორის კუთხე $44^\\circ+90^\\circ=134^\\circ$. ნორმალი ამ კუთხეს შუაზე ყოფს: დაცემის კუთხე $67^\\circ$.<br><br>ნორმალი ვერტიკალიდან $90^\\circ-67^\\circ=23^\\circ$-ით არის გადახრილი, ამიტომ სარკე ჰორიზონტთან $90^\\circ-23^\\circ=67^\\circ$-ს ადგენს.<br><br><strong>პასუხი:</strong> დ) $67^\\circ$",
    tags: [],
    area: "optics",
    topics: ["plane-mirror"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "წყლის სიღრმე აუზში $280$ სმ-ია. რამდენი <strong>მეტრი</strong> სიღრმის მოეჩვენება წყალი დამკვირვებელს, რომელიც მასში ვერტიკალურად ქვევით იყურება? წყლის აბსოლუტური გარდატეხის მაჩვენებელია $4/3$.",
    options: ["$1{,}5$", "$1$", "$2{,}1$", "$0{,}5$", "$0{,}8$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $H=2{,}8$ მ, $n=\\frac43$<br><strong>საძიებელია:</strong> $h$<br><br>ვერტიკალთან ახლოს ხედვისას მოჩვენებითი სიღრმე $h=\\frac Hn=\\frac{2{,}8\\cdot3}{4}=2{,}1$ მ.<br><br><strong>პასუხი:</strong> გ) $2{,}1$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "ჰაერიდან ალმასზე დაცემის კუთხე $45^\\circ$-ია. ალმასის ზედაპირიდან არეკლილ და მასში გარდატეხილ სხივებს შორის კუთხე $105^\\circ$-ია. იპოვეთ ალმასის აბსოლუტური გარდატეხის მაჩვენებელი.",
    options: ["$1{,}5$", "$\\sqrt{3}$", "$\\sqrt{2}$", "$\\sqrt{13}/2$", "$5/4$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\alpha=45^\\circ$, კუთხე არეკლილსა და გარდატეხილს შორის $105^\\circ$<br><strong>საძიებელია:</strong> $n$<br><br>არეკვლის კუთხე $45^\\circ$. $45^\\circ+105^\\circ+\\beta=180^\\circ$, $\\beta=30^\\circ$.<br><br>$n=\\frac{\\sin45^\\circ}{\\sin30^\\circ}=\\sqrt2$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{2}$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "სინათლის წერტილოვანი წყარო მოთავსებულია გამჭვირვალე სითხეში $3$ მ სიღრმეზე. რისი ტოლია სითხის აბსოლუტური გარდატეხის მაჩვენებელი, თუ სითხის ზედაპირზე იმ წრის რადიუსი, საიდანაც სხივი გამოდის ჰაერში, $2$ მ-ია?",
    options: ["$1{,}5$", "$\\sqrt{3}$", "$\\sqrt{2}$", "$\\sqrt{13}/2$", "$5/4$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $h=3$ მ, $R=2$ მ<br><strong>საძიებელია:</strong> $n$<br><br>წრის კიდეზე სხივი ზღვრული კუთხით ეცემა: $\\sin\\alpha_0=\\frac1n=\\frac{R}{\\sqrt{R^2+h^2}}=\\frac{2}{\\sqrt{13}}$.<br><br>$n=\\frac{\\sqrt{13}}{2}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{13}/2$",
    tags: [],
    area: "optics",
    topics: ["refraction"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "გამბნევი ლინზის ოპტიკური ძალა $-5$ დიოპტრია. ლინზის ოპტიკურ ღერძზე ლინზის ოპტიკური ცენტრიდან $30$ სმ მანძილზე მოთავსებულია სინათლის წერტილოვანი წყარო. ოპტიკური ცენტრიდან რამდენ სმ მანძილზე მიიღება გამოსახულება?",
    options: ["$12$", "$10$", "$11$", "$5$", "$8$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $D=-5$ დპ, $d=30$ სმ<br><strong>საძიებელია:</strong> $|f|$<br><br>$F=-20$ სმ. $\\frac1f=-\\frac1{20}-\\frac1{30}=-\\frac{5}{60}$, $f=-12$ სმ — წარმოსახვითი, $12$ სმ-ზე.<br><br><strong>პასუხი:</strong> ა) $12$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "სხივების <strong>კრებადი</strong> კონა ეცემა თხელ შემკრებ ლინზას, რომლებიც ლინზაში გარდატეხის შემდეგ იკრიბებიან ლინზის მთავარ ოპტიკურ ღერძზე ლინზიდან $12$ სმ-ით დაშორებულ წერტილში, ხოლო ლინზაზე დაცემული სხივების წარმოსახვითი გაგრძელებები კი — ლინზის იმავე მხარეს ლინზიდან $48$ სმ მანძილზე. რამდენი დიოპტრია ლინზის ოპტიკური ძალა?",
    options: ["$5$", "$6{,}25$", "$2{,}4$", "$12{,}5$", "$8{,}25$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> კრებადი კონა: გაგრძელებები $48$ სმ-ზე, იკრიბება $12$ სმ-ზე<br><strong>საძიებელია:</strong> $D$<br><br>სხივების გაგრძელებების თანაკვეთა წარმოსახვითი საგანია: $d=-48$ სმ. გამოსახულება ნამდვილია: $f=12$ სმ.<br><br>$D=\\frac1f+\\frac1d=\\frac1{0{,}12}-\\frac1{0{,}48}=\\frac{4-1}{0{,}48}=6{,}25$ დპ.<br><br><strong>პასუხი:</strong> ბ) $6{,}25$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "თხელ ლინზაში მიიღება საგნის $3$-ჯერ გადიდებული წარმოსახვითი გამოსახულება. თუ საგანსა და ლინზას შორის მანძილს გავზრდით $10$ სმ-ით, მაშინ მივიღებთ $2$-ჯერ გადიდებულ ნამდვილ გამოსახულებას. რამდენი დიოპტრია ლინზის ოპტიკური ძალა?",
    options: ["$5/2$", "$12{,}5$", "$24/5$", "$25/3$", "$8{,}25$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> წარმოსახვითი $\\Gamma_1=3$; $d+10$ სმ, ნამდვილი $\\Gamma_2=2$<br><strong>საძიებელია:</strong> $D$<br><br>წარმოსახვითი: $\\frac1F=\\frac1d-\\frac1{3d}=\\frac{2}{3d}$. ნამდვილი: $\\frac1F=\\frac{1}{d+10}+\\frac{1}{2(d+10)}=\\frac{3}{2(d+10)}$.<br><br>$4(d+10)=9d$, $d=8$ სმ, $F=12$ სმ, $D=\\frac{1}{0{,}12}=\\frac{25}{3}$ დპ.<br><br><strong>პასუხი:</strong> დ) $25/3$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "თხელი შემკრები ლინზის ოპტიკური ძალა $5$ დიოპტრიაა. ლინზის ოპტიკურ ღერძზე ლინზის ოპტიკური ცენტრიდან $60$ სმ მანძილზე მოთავსებულია ოპტიკური ღერძის მართობული $10$ სმ სიმაღლის სხეული. რამდენი სმ-ია ლინზაში მიღებული გამოსახულების სიმაღლე?",
    options: ["$12$", "$10$", "$11$", "$5$", "$8$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $D=5$ დპ, $d=60$ სმ, $h=10$ სმ<br><strong>საძიებელია:</strong> $H$<br><br>$F=20$ სმ. $\\frac1f=\\frac1{20}-\\frac1{60}=\\frac1{30}$, $f=30$ სმ.<br><br>$\\Gamma=\\frac fd=\\frac12$, $H=5$ სმ.<br><br><strong>პასუხი:</strong> დ) $5$",
    tags: [],
    area: "optics",
    topics: ["thin-lens"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "თხელ გამბნევ ლინზასა და მის პარალელურად მოთავსებულ ბრტყელ სარკეს შორის მანძილია $50$ სმ. ლინზის მთავარ ოპტიკურ ღერძზე ლინზასა და სარკეს შორის ლინზიდან $30$ სმ მანძილზე მოთავსებულია სინათლის წერტილოვანი წყარო. რამდენი <strong>მეტრია</strong> ლინზასა და სარკეში მიღებულ პირველად გამოსახულებებს შორის მანძილი, თუ ლინზის ფოკუსური მანძილი $30$ სმ-ია?",
    options: ["$0{,}15$", "$0{,}1$", "$0{,}25$", "$0{,}5$", "$0{,}55$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> ლინზა–სარკე $50$ სმ, წყარო ლინზიდან $30$ სმ, $F=-30$ სმ<br><strong>საძიებელია:</strong> მანძილი გამოსახულებებს შორის<br><br>ლინზა: $\\frac1f=-\\frac1{30}-\\frac1{30}$, $f=-15$ სმ — წარმოსახვითი, წყაროს მხარეს, ლინზიდან $15$ სმ-ზე.<br><br>სარკე: წყარო მისგან $20$ სმ-ითაა, გამოსახულება სარკის უკან $20$ სმ-ზე, ანუ ლინზიდან $70$ სმ-ზე.<br><br>მანძილი: $70-15=55$ სმ $=0{,}55$ მ.<br><br><strong>პასუხი:</strong> ე) $0{,}55$",
    tags: [],
    area: "optics",
    topics: ["thin-lens","plane-mirror"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }
];
