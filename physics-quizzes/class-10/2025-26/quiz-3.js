const quizData = [
  // 1
  {
    question: "$12$ ვ ემძ-ისა და $1$ ომი შიგა წინაღობის დენის წყაროსთან მიერთებულია $3$ ომი წინაღობის რეზისტორი. დაადგინეთ, რამდენი ვოლტი ძაბვაა დენის წყაროს მომჭერებზე.",
    options: ["$12$", "$9$", "$3$", "$6$", "$4$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\mathcal{E}=12$ ვ, $r=1$ ომი, $R=3$ ომი<br><strong>საძიებელია:</strong> $U$<br><br>$I=\\frac{\\mathcal E}{R+r}=3$ ა, $U=IR=9$ ვ.<br><br><strong>პასუხი:</strong> ბ) $9$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "მცირე წინაღობის დენის წყაროსთან მიერთებული იდეალური ვოლტმეტრი $12$ ვ ძაბვას უჩვენებს. იპოვეთ, რამდენი ვოლტია დენის წყაროს ემძ.",
    options: ["$12$", "$9$", "$1{,}5$", "$6$", "$4$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> იდეალური ვოლტმეტრი წყაროზე: $12$ ვ<br><strong>საძიებელია:</strong> $\\mathcal E$<br><br>იდეალური ვოლტმეტრის წინაღობა უსასრულოა, დენი არ გადის და შიგა წინაღობაზე ძაბვა არ ეცემა: $U=\\mathcal E=12$ ვ.<br><br><strong>პასუხი:</strong> ა) $12$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "წრედში ჩართულ დენის წყაროში დენის ძალა $1$ ა-ია, ხოლო მოკლე ჩართვის დენი — $5$ ა. განსაზღვრეთ გარე წრედის წინაღობის შეფარდება დენის წყაროს შიგა წინაღობასთან: $R/r$.",
    options: ["$12$", "$9$", "$3$", "$16$", "$4$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $I=1$ ა, $I_{\\text{მ}}=5$ ა<br><strong>საძიებელია:</strong> $\\frac Rr$<br><br>$I_{\\text{მ}}=\\frac{\\mathcal E}{r}=5$, $I=\\frac{\\mathcal E}{R+r}=1$. გავყოთ: $\\frac{R+r}{r}=5$, $\\frac Rr=4$.<br><br><strong>პასუხი:</strong> ე) $4$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 4
  {
    question: "წრედიდან ამორთულ დენის წყაროსთან მიერთებულმა ერთმა ვოლტმეტრმა $8$ ვ უჩვენა, იმავე დენის წყაროსთან მიერთებულმა მეორე ვოლტმეტრმა — $12$ ვ. როდესაც ვოლტმეტრები შეაერთეს მიმდევრობით და ისე მიაერთეს დენის წყაროსთან, პირველმა ვოლტმეტრმა $3{,}2$ ვ, ხოლო მეორე ვოლტმეტრმა $9{,}6$ ვ უჩვენა. გამოთვალეთ, რამდენი ვოლტია დენის წყაროს ემძ.",
    options: ["$32$", "$9$", "$3$", "$16$", "$10{,}5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> ცალ-ცალკე $8$ ვ და $12$ ვ; მიმდევრობით $3{,}2$ ვ და $9{,}6$ ვ<br><strong>საძიებელია:</strong> $\\mathcal E$<br><br>მიმდევრობით დენი საერთოა, ამიტომ $\\frac{R_2}{R_1}=\\frac{9{,}6}{3{,}2}=3$. $R_1=x$, $R_2=3x$.<br><br>ცალ-ცალკე: $\\mathcal Ex=8(x+r)$ და $3\\mathcal Ex=12(3x+r)$, ანუ $\\mathcal Ex=12x+4r$.<br>$8x+8r=12x+4r$, $r=x$. მაშინ $\\mathcal Ex=16x$, $\\mathcal E=16$ ვ.<br><br>შემოწმება: მიმდევრობით $\\frac{16\\cdot4x}{5x}=12{,}8=3{,}2+9{,}6$ ✓.<br><br><strong>პასუხი:</strong> დ) $16$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit","meter-resistors"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "დენის წყაროსთან რიგრიგობით მიაერთეს ჯერ $8$ ომი, შემდეგ $32$ ომი წინაღობის რეზისტორები. იპოვეთ, რამდენი ომია დენის წყაროს წინაღობა, თუ თითოეულ შემთხვევაში რეზისტორზე გამოყოფილი სიმძლავრე ერთნაირია.",
    options: ["$60$", "$9$", "$3$", "$16$", "$8$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $R_1=8$ ომი, $R_2=32$ ომი, $P_1=P_2$<br><strong>საძიებელია:</strong> $r$<br><br>$\\frac{\\mathcal E^2R_1}{(R_1+r)^2}=\\frac{\\mathcal E^2R_2}{(R_2+r)^2}$. ამოხსნა ცნობილ პირობას იძლევა: $r^2=R_1R_2$.<br><br>$r=\\sqrt{8\\cdot32}=16$ ომი.<br><br><strong>პასუხი:</strong> დ) $16$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit","current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "$10^\\circ$C-ზე გამტარის წინაღობა $1$ ომია, $100^\\circ$C-ზე კი — $2$ ომი. დაადგინეთ გამტარის წინაღობის ტემპერატურული კოეფიციენტი.",
    options: ["$12{,}5 \\cdot 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$", "$10{,}5 \\cdot 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$", "$11{,}4 \\cdot 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$", "$16{,}2 \\cdot 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$", "$10{,}8 \\cdot 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $R(10^\\circ)=1$ ომი, $R(100^\\circ)=2$ ომი<br><strong>საძიებელია:</strong> $\\alpha$<br><br>$R=R_0(1+\\alpha t)$: $\\frac{1+100\\alpha}{1+10\\alpha}=2$, $1+100\\alpha=2+20\\alpha$, $\\alpha=\\frac1{80}=12{,}5\\cdot10^{-3}$ $^\\circ$C$^{-1}$.<br><br><strong>პასუხი:</strong> ა) $12{,}5 \\cdot 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$",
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
    question: "მიმდევრობით შეერთებული ორი აბაზანიდან თითოეულში ერთნაირი რაოდენობის შაბიამნის ხსნარია, პირველ აბაზანაში ხსნარი ნაჯერია, მეორეში შაბიამნის კონცენტრაცია შედარებით ნაკლებია. შეადარეთ ფიქსირებული $t$ დროის განმავლობაში აბაზანების კათოდებზე დალექილი სპილენძის მასები ერთმანეთს.",
    options: ["პირველზე $2$-ჯერ მეტი", "მეორეზე $4$-ჯერ მეტი", "ორივეზე ტოლი მასის", "პირველზე მეტი, მაგრამ ზუსტად თქმა ძნელია, რამდენჯერ", "მეორეზე მეტი, მაგრამ ზუსტად თქმა ძნელია, რამდენჯერ"],
    correct: 2,
    solution: "ფარადეის კანონი: $m=kIt$ — მასა მხოლოდ გავლილ მუხტზე და ნივთიერებაზეა დამოკიდებული, არა კონცენტრაციაზე.<br><br>მიმდევრობით შეერთებულ აბაზანებში ერთი და იგივე დენი გადის: ორივე კათოდზე ტოლი მასის სპილენძი დაილექება.<br><br><strong>პასუხი:</strong> გ) ორივეზე ტოლი მასის",
    tags: [],
    area: "electricity",
    topics: ["current-liquid"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "რამდენჯერ გაიზრდება ელექტროლიზის დროს კათოდზე გამოყოფილი ნივთიერების მასა, თუ დენის ძალას გავზრდით $6$-ჯერ, დროს კი $2$-ჯერ შევამცირებთ?",
    options: ["$12$", "$9$", "$3$", "$6$", "$10{,}5$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $I'=6I$, $t'=\\frac t2$<br><strong>საძიებელია:</strong> $\\frac{m'}{m}$<br><br>$m=kIt$: $\\frac{m'}{m}=6\\cdot\\frac12=3$.<br><br><strong>პასუხი:</strong> გ) $3$",
    tags: [],
    area: "electricity",
    topics: ["current-liquid"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 9
  {
    question: "ვაკუუმურ დიოდში ანოდთან ელექტრონის სიჩქარე $8 \\cdot 10^6$ მ/წმ-ია. კათოდსა და ანოდს შორის მანძილია $1$ სმ. დაადგინეთ დიოდში ელ. ველის დაძაბულობა. მიიჩნიეთ, რომ ველი ერთგვაროვანია და კათოდთან ელექტრონის სიჩქარე ნულია.",
    options: ["$12{,}5 \\cdot 10^{-3}$ ვ/მ", "$18{,}2 \\cdot 10^{3}$ ვ/მ", "$11{,}4 \\cdot 10^{-3}$ ვ/მ", "$16{,}2 \\cdot 10^{3}$ ვ/მ", "$10{,}5 \\cdot 10^{3}$ ვ/მ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $v=8\\cdot10^6$ მ/წმ, $d=1$ სმ<br><strong>საძიებელია:</strong> $E$<br><br>ველის მუშაობა კინეტიკურ ენერგიად იქცევა: $eEd=\\frac{mv^2}{2}$.<br><br>$E=\\frac{mv^2}{2ed}=\\frac{9{,}1\\cdot10^{-31}\\cdot64\\cdot10^{12}}{2\\cdot1{,}6\\cdot10^{-19}\\cdot0{,}01}\\approx1{,}82\\cdot10^4$ ვ/მ.<br><br><strong>პასუხი:</strong> ბ) $18{,}2 \\cdot 10^{3}$ ვ/მ",
    tags: [],
    area: "electricity",
    topics: ["current-vacuum","field-work"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 10
  {
    question: "ორი ელექტროლიზური აბაზანა შეერთებულია <strong>მიმდევრობით</strong>. პირველ აბაზანაში ასხია ვერცხლის ნიტრატის (AgNO$_3$) ხსნარი, ხოლო მეორეში — სპილენძის სულფატის (CuSO$_4$). ელექტროლიზის პროცესის დასრულების შემდეგ აღმოჩნდა, რომ პირველი აბაზანის კათოდზე გამოიყო $1{,}08$ გ ვერცხლი (Ag). რამდენი გრამი სპილენძი (Cu) გამოიყოფა მეორე აბაზანის კათოდზე იმავე დროში? გაითვალისწინეთ, რომ $M(\\mathrm{Ag}) = 108$ გ/მოლი; $M(\\mathrm{Cu}) = 64$ გ/მოლი; $n(\\mathrm{Ag}) = 1$; $n(\\mathrm{Cu}) = 2$.",
    options: ["$1{,}2$", "$0{,}9$", "$2{,}3$", "$0{,}6$", "$0{,}32$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m_{\\text{Ag}}=1{,}08$ გ; $M_{\\text{Ag}}=108$, $n=1$; $M_{\\text{Cu}}=64$, $n=2$<br><strong>საძიებელია:</strong> $m_{\\text{Cu}}$<br><br>მიმდევრობით გავლილი მუხტი ერთნაირია. $m=\\frac{M}{nF}q$, ანუ $m\\sim\\frac Mn$.<br><br>$m_{\\text{Cu}}=1{,}08\\cdot\\frac{64/2}{108/1}=0{,}32$ გ.<br><br><strong>პასუხი:</strong> ე) $0{,}32$",
    tags: [],
    area: "electricity",
    topics: ["current-liquid"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 11
  {
    question: "რამდენ ვოლტ ძაბვაზე მოხდება ჰაერიანი კონდენსატორის გარღვევა, თუ კონდენსატორის შემონაფენებს შორის მანძილი $0{,}5$ სმ-ია და ჰაერის დარტყმითი იონიზაცია $3 \\cdot 10^6$ ვ/მ დაძაბულობისას იწყება?",
    options: ["$12 \\cdot 10^3$", "$9 \\cdot 10^3$", "$1{,}5 \\cdot 10^4$", "$6 \\cdot 10^3$", "$10{,}5 \\cdot 10^3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $d=0{,}5$ სმ, $E=3\\cdot10^6$ ვ/მ<br><strong>საძიებელია:</strong> $U$<br><br>$U=Ed=3\\cdot10^6\\cdot5\\cdot10^{-3}=1{,}5\\cdot10^4$ ვ.<br><br><strong>პასუხი:</strong> გ) $1{,}5 \\cdot 10^4$",
    tags: [],
    area: "electricity",
    topics: ["current-gas"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "წერტილოვანი მუხტის ველის ძალწირზე ერთ წერტილში ველის პოტენციალი $40$ ვ-ია. იპოვეთ იმავე ძალწირზე მეორე წერტილში პოტენციალი, თუ ამ წერტილებს შორის ზუსტად შუაში აღებულ წერტილში ველის პოტენციალი $48$ ვ-ია.",
    options: ["$60$", "$9$", "$15$", "$6$", "$105$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\varphi_1=40$ ვ, შუაში $48$ ვ<br><strong>საძიებელია:</strong> $\\varphi_2$<br><br>$r=\\frac{kq}{\\varphi}$: $r_1=\\frac{kq}{40}$, შუა წერტილი $r_m=\\frac{kq}{48}=\\frac{r_1+r_2}{2}$.<br><br>$r_2=\\frac{2kq}{48}-\\frac{kq}{40}=kq\\cdot\\frac{5-3}{120}=\\frac{kq}{60}$, $\\varphi_2=60$ ვ.<br><br><strong>პასუხი:</strong> ა) $60$",
    tags: [],
    area: "electricity",
    topics: ["potential"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "სივრცეში ორი ურთიერთმართობული თანაბრად დამუხტული უსასრულო სიბრტყიდან ერთის მუხტის ზედაპირული სიმკვრივეა $\\sigma_1 = 0{,}6$ კ/მ$^2$, მეორესი კი — $\\sigma_2 = 0{,}8$ კ/მ$^2$. იპოვეთ ელ. ველის დაძაბულობა ამ სივრცეში. პასუხი ჩაწერეთ $\\varepsilon_0$ ელ. მუდმივას გამოყენებით.",
    options: ["$3/(2\\varepsilon_0)$", "$1/(2\\varepsilon_0)$", "$2/\\varepsilon_0$", "$1/\\varepsilon_0$", "$2\\varepsilon_0$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\sigma_1=0{,}6$, $\\sigma_2=0{,}8$ კ/მ$^2$, მართობული სიბრტყეები<br><strong>საძიებელია:</strong> $E$<br><br>თითოეული სიბრტყის ველი: $E_i=\\frac{\\sigma_i}{2\\varepsilon_0}$, ანუ $\\frac{0{,}3}{\\varepsilon_0}$ და $\\frac{0{,}4}{\\varepsilon_0}$, ერთმანეთის მართობულად.<br><br>$E=\\frac{\\sqrt{0{,}09+0{,}16}}{\\varepsilon_0}=\\frac{0{,}5}{\\varepsilon_0}=\\frac1{2\\varepsilon_0}$.<br><br><strong>პასუხი:</strong> ბ) $1/(2\\varepsilon_0)$",
    tags: [],
    area: "electricity",
    topics: ["gauss","superposition"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 14
  {
    question: "$L = 50$ სმ სიგრძისა და $m = 200$ გ მასის გამტარი ღერო დევს ჰორიზონტისადმი $30^\\circ$-ით დახრილ გლუვ სიბრტყეზე (ღეროს დახრილ სიბრტყეზე ჰორიზონტალური მდებარეობა უკავია). სისტემა მოთავსებულია ერთგვაროვან მაგნიტურ ველში, რომლის ინდუქციის ვექტორი $B = 0{,}5$ ტლ მართობულია დახრილი სიბრტყის. რამდენი ამპერი დენი უნდა გავატაროთ გამტარში, რომ ის წონასწორობაში იყოს?",
    options: ["$2{,}5$", "$5$", "$1{,}6$", "$16$", "$4$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $L=0{,}5$ მ, $m=0{,}2$ კგ, $\\alpha=30^\\circ$, $B=0{,}5$ ტლ ⊥ სიბრტყის<br><strong>საძიებელია:</strong> $I$<br><br>$\\vec B$ სიბრტყის მართობულია, ღერო ჰორიზონტალურია — ამპერის ძალა სიბრტყეში, ფერდის გასწვრივაა. წონასწორობა: $BIL=mg\\sin\\alpha$.<br><br>$I=\\frac{0{,}2\\cdot10\\cdot0{,}5}{0{,}5\\cdot0{,}5}=4$ ა.<br><br><strong>პასუხი:</strong> ე) $4$",
    tags: [],
    area: "magnetism",
    topics: ["ampere-force"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 15
  {
    question: "მიმდევრობით შეერთებული ორი ერთნაირი ჰაერიანი კონდენსატორი ჩართულია მუდმივი ძაბვის წრედში. რამდენჯერ შეიცვლება ძაბვა პირველ კონდენსატორზე, თუ მეორეს შემონაფენებს შორის სივრცეს შევავსებთ $\\varepsilon = 3$ დიელექტრიკული შეღწევადობის მქონე ნივთიერებით?",
    options: ["გაიზრდება $1{,}5$-ჯერ", "შემცირდება $1{,}5$-ჯერ", "გაიზრდება $3$-ჯერ", "გაიზრდება $2{,}5$-ჯერ", "გაიზრდება $2$-ჯერ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> ორი $C$ მიმდევრობით, მეორეში $\\varepsilon=3$<br><strong>საძიებელია:</strong> $\\frac{U_1'}{U_1}$<br><br>თავიდან $U_1=\\frac U2$. შემდეგ $C_2=3C$; მიმდევრობით მუხტი საერთოა, ძაბვა ტევადობის უკუპროპორციულია: $U_1'=3U_2'$, $U_1'=\\frac{3U}{4}$.<br><br>$\\frac{U_1'}{U_1}=\\frac{3/4}{1/2}=1{,}5$ — გაიზრდება.<br><br><strong>პასუხი:</strong> ა) გაიზრდება $1{,}5$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits","dielectrics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    image: "physics-quizzes/class-10/images/2025-26-q3-1.webp",
    question: "სურ. 1-ზე გამოსახულ სქემაზე $\\varepsilon_1 = 12$ ვ, $r_1 = 0{,}5$ ომი, $r_2 = 1{,}5$ ომი, $\\varepsilon_2 = 9$ ვ, $R = 2$ ომი. გამოთვალეთ, რამდენი ვოლტია ძაბვა $A$ და $B$ წერტილებს შორის, როცა $K$ <strong>გამორთულია</strong>.",
    options: ["$12$", "$9$", "$11{,}25$", "$12{,}5$", "$10{,}5$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\mathcal E_1=12$ ვ, $r_1=0{,}5$, $\\mathcal E_2=9$ ვ, $r_2=1{,}5$ ომი, $K$ გამორთული<br><strong>საძიებელია:</strong> $U_{AB}$<br><br>წყაროები ერთნაირი პოლუსებით $A$-სა და $B$-ს შორისაა. $K$ გამორთულია — დენი მხოლოდ წყაროების წრეში ცირკულირებს:<br><br>$I=\\frac{\\mathcal E_1-\\mathcal E_2}{r_1+r_2}=\\frac32=1{,}5$ ა.<br><br>$U_{AB}=\\mathcal E_1-Ir_1=12-0{,}75=11{,}25$ ვ (იგივე: $\\mathcal E_2+Ir_2$).<br><br><strong>პასუხი:</strong> გ) $11{,}25$",
    tags: [],
    area: "electricity",
    topics: ["kirchhoff","emf-full-circuit"],
    grade: 10,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    image: "physics-quizzes/class-10/images/2025-26-q3-1.webp",
    question: "სურ. 1-ზე გამოსახულ სქემაზე $\\varepsilon_1 = 8$ ვ; $r_1 = 0{,}5$ ომი; $r_2 = 1{,}5$ ომი; $\\varepsilon_2 = 4{,}5$ ვ; $R = 2$ ომი. რამდენი ვატი სიმძლავრე გამოიყოფა რეზისტორზე, როცა $K$ <strong>ჩართულია</strong>?",
    options: ["$60$", "$9$", "$15$", "$6$", "$18$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\mathcal E_1=8$ ვ, $r_1=0{,}5$, $\\mathcal E_2=4{,}5$ ვ, $r_2=1{,}5$, $R=2$ ომი<br><strong>საძიებელია:</strong> $P_R$<br><br>პარალელური წყაროები ეკვივალენტურ წყაროდ: $r=\\frac{0{,}5\\cdot1{,}5}{2}=0{,}375$ ომი, $\\mathcal E=\\frac{\\mathcal E_1/r_1+\\mathcal E_2/r_2}{1/r_1+1/r_2}=\\frac{16+3}{8/3}=7{,}125$ ვ.<br><br>$I=\\frac{7{,}125}{2+0{,}375}=3$ ა, $P=I^2R=18$ ვტ.<br><br>(შემოწმება: $U=6$ ვ; $I_1=\\frac{8-6}{0{,}5}=4$ ა, $I_2=\\frac{4{,}5-6}{1{,}5}=-1$ ა, ჯამი $3$ ა.)<br><br><strong>პასუხი:</strong> ე) $18$",
    tags: [],
    area: "electricity",
    topics: ["kirchhoff","current-work-power"],
    grade: 10,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 18
  {
    question: "წრფივი დენიანი გამტარი მოთავსებულია ერთგვაროვან მაგნიტურ ველში მისი წირების პარალელურად. შეიცვლება თუ არა გამტარზე მაგნიტური ველის ქმედება, როცა მასში $2$-ჯერ მეტ დენს გავატარებთ?",
    options: ["გაიზრდება $2{,}5$-ჯერ", "შემცირდება $2{,}5$-ჯერ", "გაიზრდება $2$-ჯერ", "გაიზრდება $1{,}5$-ჯერ", "არ შეიცვლება"],
    correct: 4,
    solution: "ამპერის ძალა $F=BIL\\sin\\alpha$. გამტარი ველის წირების პარალელურია, $\\alpha=0$ — ძალა ნულია დენის ნებისმიერი მნიშვნელობისას. ქმედება არ შეიცვლება.<br><br><strong>პასუხი:</strong> ე) არ შეიცვლება",
    tags: [],
    area: "magnetism",
    topics: ["ampere-force"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "ტოლი მუხტის მქონე და ერთნაირი პოტენციალთა სხვაობით აჩქარებული ორი ნაწილაკი შეიჭრა ერთგვაროვან მაგნიტურ ველში ინდუქციის წირების მართობულად. დაადგინეთ მათი ტრაექტორიის სიმრუდის რადიუსების შეფარდება $R_2/R_1$, თუ მეორე ნაწილაკის მასა $9$-ჯერ მეტია პირველისაზე: $m_2 = 9m_1$.",
    options: ["$1/2$", "$9$", "$1/3$", "$6$", "$3$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $q_1=q_2$, $U$ ერთნაირი, $m_2=9m_1$<br><strong>საძიებელია:</strong> $\\frac{R_2}{R_1}$<br><br>$qU=\\frac{mv^2}{2}$, $mv=\\sqrt{2mqU}$. $R=\\frac{mv}{qB}=\\frac{\\sqrt{2mqU}}{qB}\\sim\\sqrt m$.<br><br>$\\frac{R_2}{R_1}=\\sqrt9=3$.<br><br><strong>პასუხი:</strong> ე) $3$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 20
  {
    question: "დენის წყაროს შიგა წინაღობაა $r$. მას მიუერთეს რეოსტატი, რომლის წინაღობასაც ცვლიან $r/2$-დან $3r/2$-მდე. რეოსტატის რომელი წინაღობის დროს გამოიყოფა გარე წრედში მაქსიმალური სიმძლავრე? გაითვალისწინეთ მხოლოდ რეოსტატისა და დენის წყაროს წინაღობა.",
    options: ["$r/2$", "$3r/2$", "$r$", "$0{,}8r$", "$1{,}2r$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $R\\in\\left[\\frac r2;\\frac{3r}{2}\\right]$<br><strong>საძიებელია:</strong> $R$, როცა $P_{\\max}$<br><br>$P=\\frac{\\mathcal E^2R}{(R+r)^2}$ მაქსიმალურია $R=r$-ზე, რაც მოცემულ შუალედშია.<br><br><strong>პასუხი:</strong> გ) $r$",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit","current-work-power"],
    grade: 10,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "სივრცეში, სადაც $E$ დაძაბულობისა და $B$ ინდუქციის ერთგვაროვანი ელექტრული და მაგნიტური ველებია, წრფივად და თანაბრად მოძრაობს დამუხტული ნაწილაკი. იპოვეთ ნაწილაკის სიჩქარის მოდული.",
    options: ["$E \\cdot B$", "$B/E$", "$E^2 B$", "$\\sqrt{EB}$", "$E/B$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $E$, $B$, თანაბარი მოძრაობა<br><strong>საძიებელია:</strong> $v$<br><br>თანაბარი წრფივი მოძრაობისას ელ. ძალა და ლორენცის ძალა ერთმანეთს აწონასწორებენ: $qE=qvB$.<br><br>$v=\\frac EB$.<br><br><strong>პასუხი:</strong> ე) $E/B$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz","field-strength"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "$R$ რადიუსიან რგოლში დენის ძალაა $I$, ხოლო მაგნიტური ველის ინდუქცია რგოლის ცენტრში — $B$. მოცემული სიდიდეებით გამოსახეთ $\\mu_0$ მაგნიტური მუდმივა.",
    options: ["$2BR/I$", "$BRI$", "$2BRI$", "$\\sqrt{IB}/(2R)$", "$E/B$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $R$, $I$, $B$ ცენტრში<br><strong>საძიებელია:</strong> $\\mu_0$<br><br>რგოლის ცენტრში $B=\\frac{\\mu_0I}{2R}$, $\\mu_0=\\frac{2BR}{I}$.<br><br><strong>პასუხი:</strong> ა) $2BR/I$",
    tags: [],
    area: "magnetism",
    topics: ["field-circular"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "უსასრულო წრფივი დენიანი გამტარის მიერ შექმნილი მაგნიტური ველის ინდუქციის მოდული გამტარიდან $r$ მანძილზე $B$-ს ტოლია. დაადგინეთ დენის ძალა გამტარში.",
    options: ["$2B\\pi r/\\mu_0$", "$B\\pi r/\\mu_0$", "$2Br/(\\pi\\mu_0)$", "$2\\pi r/(B\\mu_0)$", "$2B\\mu_0/(\\mu r)$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $B$ მანძილზე $r$<br><strong>საძიებელია:</strong> $I$<br><br>$B=\\frac{\\mu_0I}{2\\pi r}$, $I=\\frac{2\\pi rB}{\\mu_0}$.<br><br><strong>პასუხი:</strong> ა) $2B\\pi r/\\mu_0$",
    tags: [],
    area: "magnetism",
    topics: ["field-straight"],
    grade: 10,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "უსასრულოდ გრძელ წრფივ პარალელურ დენიან გამტარებს შორის სიგრძის ყოველ მეტრზე ურთიერთქმედების ძალის $24$ ნ-ით გასაზრდელად თითოეულ გამტარში დენი ორჯერ გაზარდეს. რამდენი ნიუტონი ძალით ურთიერთქმედებენ გამტარები დენის ძალების გაზრდის შემდეგ?",
    options: ["$60$", "$9$", "$15$", "$32$", "$10$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $I\\to2I$ ორივეში, $\\Delta F=24$ ნ/მ<br><strong>საძიებელია:</strong> $F'$<br><br>$F\\sim I_1I_2$: ორივე დენის გაორმაგებით ძალა $4$-ჯერ იზრდება. $4F-F=24$, $F=8$ ნ, $F'=32$ ნ.<br><br><strong>პასუხი:</strong> დ) $32$",
    tags: [],
    area: "magnetism",
    topics: ["ampere-force","field-straight"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 25
  {
    question: "სივრცეში, სადაც ერთდროულადაა ერთმანეთის პარალელური $E$ დაძაბულობისა და $B$ ინდუქციის ერთგვაროვანი ელექტრული და მაგნიტური ველები, $A$ წერტილში წირებისადმი $\\alpha$ კუთხით შეიჭრა $V$ სიჩქარით მოძრავი დამუხტული ნაწილაკი. რისი ტოლი უნდა იყოს $\\cos\\alpha$, რომ ზუსტად $4$ ბრუნის შემდეგ ნაწილაკმა ისევ გაიაროს $A$ წერტილში?",
    options: ["$E\\pi/(4BV)$", "$4E\\pi/(BV)$", "$E\\pi/(BV)$", "$4B\\pi/(EV)$", "$2EV/(B\\mu)$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\vec E\\parallel\\vec B$, $V$, კუთხე $\\alpha$, $4$ ბრუნი<br><strong>საძიებელია:</strong> $\\cos\\alpha$<br><br>ველების მართობულ სიბრტყეში ნაწილაკი წრეწირზე მოძრაობს პერიოდით $T=\\frac{2\\pi m}{qB}$; ველების გასწვრივ — თანაბარაჩქარებულად, აჩქარებით $\\frac{qE}{m}$.<br><br>$A$-ში დასაბრუნებლად $4T$ დროში წირების გასწვრივ გადაადგილება ნული უნდა იყოს: $V\\cos\\alpha\\cdot4T=\\frac{qE}{m}\\cdot\\frac{(4T)^2}{2}$ (ნაწილაკი ელ. ძალის საწინააღმდეგოდ უნდა შეიჭრას).<br><br>$V\\cos\\alpha=\\frac{qE}{m}\\cdot2T=\\frac{qE}{m}\\cdot\\frac{4\\pi m}{qB}=\\frac{4\\pi E}{B}$, $|\\cos\\alpha|=\\frac{4\\pi E}{BV}$.<br><br><strong>პასუხი:</strong> ბ) $4E\\pi/(BV)$",
    tags: [],
    area: "magnetism",
    topics: ["lorentz","field-strength"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  }
];
