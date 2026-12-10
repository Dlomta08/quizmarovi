const quizData = [
// Task 1
{
  question: "წყალბადის ატომის ენერგია პირველ სტაციონალურ მდგომარეობაში არის $E_{0}$. რამდენით გაიზარდა ატომის ენერგია, თუ ელექტრონი გადავიდა მე-$2$ ენერგეტიკული დონიდან მე-$4$ ენერგეტიკულ დონეზე?",
  options: ["$-2E_{0}$-ით", "$-\\frac{E_{0}}{16}$-ით", "$\\frac{3E_{0}}{4}$-ით", "$-\\frac{3E_{0}}{16}$-ით", "$\\frac{3E_{0}}{16}$-ით"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $E_1=E_0$ ($E_0<0$), $2\\to4$<br><strong>საძიებელია:</strong> $\\Delta E$<br><br>$E_n=\\frac{E_0}{n^2}$: $\\Delta E=\\frac{E_0}{16}-\\frac{E_0}{4}=-\\frac{3E_0}{16}$ (დადებითია, რადგან $E_0<0$).<br><br><strong>პასუხი:</strong> დ) $-\\frac{3E_0}{16}$-ით",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

// Task 2
{
  question: "რადიომილაკის საკვებად გამოყენებული სადაბლებელი ტრანსფორმატორის პირველადი გრაგნილის $1200$ ხვია ჩართულია $120$ ვ ძაბვის ქსელში. რამდენი ხვია უნდა ჰქონდეს მეორეულ გრაგნილს, თუ რადიომილაკის ვარვარების ძაფის საკვებად საჭირო დენია $1$ ა, ხოლო ძაბვა $3{,}5$ ვ. მეორეული გრაგნილის წინაღობა $0{,}1$ ომია. ენერგიის დანაკარგები პირველად გრაგნილში არ გაითვალისწინოთ.",
  options: ["$36$", "$600$", "$5$", "$2400$", "$98$"],
  correct: 0,
    solution: "<strong>მოცემულია:</strong> $N_1=1200$, $U_1=120$ ვ, $I_2=1$ ა, $U_2=3{,}5$ ვ, $r_2=0{,}1$ ომი<br><strong>საძიებელია:</strong> $N_2$<br><br>მეორეულ გრაგნილში ე.მ.ძ. უნდა ფარავდეს საკუთარ წინაღობაზე ძაბვის ვარდნასაც: $\\varepsilon_2=U_2+I_2r_2=3{,}6$ ვ.<br><br>$N_2=N_1\\frac{\\varepsilon_2}{U_1}=1200\\cdot\\frac{3{,}6}{120}=36$.<br><br><strong>პასუხი:</strong> ა) $36$",
    tags: [],
    area: "oscillations",
    topics: ["transformer"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 3
{
  question: "ორ, კოჰერენტულ სინათლის წყაროს შორის მანძილი $1$ მმ-ია, ხოლო სინათლის წყაროებიდან იმ ეკრანამდე მანძილი სადაც ინტერფერენცია მიიღება $4$ მ-ია. ეკრანზე მიღებულ ცენტრალურ (ნულოვან) და მე-$12$ მაქსიმუმს შორის მანძილი $36$ მმ-ია. განსაზღვრეთ მოცემულ სინათლის წყაროებიდან მე-$12$ მაქსიმუმში მისულ სხივებს შორის სვლათა სხვაობა.",
  options: ["$9$ მკმ", "$1$ მკმ", "$3$ მკმ", "$4/3$ მკმ", "$108$ მკმ"],
  correct: 0,
    solution: "<strong>მოცემულია:</strong> $d=1$ მმ, $L=4$ მ, $x_{12}=36$ მმ<br><strong>საძიებელია:</strong> სვლათა სხვაობა $\\Delta$<br><br>$x$ კოორდინატის წერტილში სვლათა სხვაობა: $\\Delta=\\frac{xd}{L}$.<br><br>$\\Delta=\\frac{36\\cdot10^{-3}\\cdot10^{-3}}{4}=9\\cdot10^{-6}$ მ $=9$ მკმ (ანუ $12\\lambda$, $\\lambda=750$ ნმ).<br><br><strong>პასუხი:</strong> ა) $9$ მკმ",
    tags: [],
    area: "optics",
    topics: ["interference"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 4
{
  question: "იდეალურმა აირმა გაფართოვების პროცესში ჯამურად მიიღო $1{,}5A$ სითბოს რაოდენობა და შეასრულა $A$ მუშაობა. რამდენჯერ გაიზარდა მისი ტემპერატურა, თუ აირის საწყისი შინაგანი ენერგია იყო $U$?",
  options: ["$\\frac{3A}{5U}+1{,}5$", "$\\frac{4A}{3U}+1$", "$\\frac{A}{5U}+1$", "$\\frac{A}{2U}+1$", "$\\frac{A}{3U}+1$"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $Q=1{,}5A$, მუშაობა $A$, $U$<br><strong>საძიებელია:</strong> $\\frac{T_2}{T_1}$<br><br>$\\Delta U=Q-A=0{,}5A$. იდეალური აირის შინაგანი ენერგია $T$-ს პროპორციულია:<br>$\\frac{T_2}{T_1}=\\frac{U+0{,}5A}{U}=\\frac{A}{2U}+1$.<br><br><strong>პასუხი:</strong> დ) $\\frac{A}{2U}+1$",
    tags: [],
    area: "thermal",
    topics: ["first-law"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

// Task 5
{
  question: "ბალონში მოთავსებულია $300$ $K$ ტემპერატურის იდეალური აირი. იმის შემდეგ, რაც ტემპერატურა $30$ $K$-ით გაიზარდა, ბალონში (გაჟონვის გამო) აირის რაოდენობა $10\\%$-ით შემცირდა. განსაზღვრეთ რამდენი პროცენტით შემცირდა ბალონში აირის წნევა.",
  options: ["$1\\%$-ით", "$2\\%$-ით", "$10\\%$-ით", "$11/9\\%$-ით", "$0\\%$-ით"],
  correct: 0,
    solution: "<strong>მოცემულია:</strong> $T: 300\\to330$ K, $\\nu\\to0{,}9\\nu$, $V=\\text{const}$<br><strong>საძიებელია:</strong> წნევის ცვლილება<br><br>$P\\sim\\nu T$: $\\frac{P_2}{P_1}=0{,}9\\cdot\\frac{330}{300}=0{,}99$ — $1\\%$-ით შემცირდა.<br><br><strong>პასუხი:</strong> ა) $1\\%$-ით",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 6
{
  question: "ჰერმეტულად დახურული ოთახის ზომებია $5$ მ $\\times$ $4$ მ $\\times$ $3$ მ. ჰაერის ტემპერატურა ოთახში $20^{\\circ}C$-ია, ხოლო ფარდობითი ტენიანობა - $70\\%$. რა მასის წყალი უნდა ავაორთქლოთ ოთახში, რომ ფარდობითი ტენიანობა $100\\%$ გახდეს? წყლის ნაჯერი ორთქლის სიმკვრივე $20^{\\circ}C$ ტემპერატურაზე $18$ გ/მ$^3$-ია. ოთახში ტემპერატურა არ იცვლება.",
  options: ["$324$ გ", "$756$ გ", "$227$ გ", "$108$ გ", "$120$ გ"],
  correct: 0,
    solution: "<strong>მოცემულია:</strong> $V=60$ მ³, $\\varphi=70\\%$, $\\rho_{\\text{გ}}=18$ გ/მ³<br><strong>საძიებელია:</strong> $Delta m$<br><br>$\\Delta m=(1-0{,}7)\\cdot18\\cdot60=324$ გ.<br><br><strong>პასუხი:</strong> ა) $324$ გ",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 7
{
  question: "$C=50$ მკფ ტევადობის კონდენსატორი, $L=5$ მჰნ ინდუქციურობის კოჭა და $R_{1}=20$ ომი წინაღობის რეზისტორი მიმდევრობითაა შეერთებული და ჩართულია $\\omega=1000$ რად/წმ ციკლური სიხშირის ჰარმონიულად ცვლადი ძაბვის წყაროზე. როდესაც ამავე წრედში დამატებით მიმდევრობით ჩართეს $R_{2}=16$ ომი წინაღობის რეზისტორი, წრედში დენის ძალის ამპლიტუდა $14$ მა-ით შემცირდა. რისი ტოლი გახდა დენის ძალის ამპლიტუდა მეორე რეზისტორის ჩართვის შემდეგ?",
  options: ["$16$ მა", "$9$ მა", "$25$ მა", "$120$ მა", "$50$ მა"],
  correct: 2,
    solution: "<strong>მოცემულია:</strong> $C=50$ მკფ, $L=5$ მჰნ, $R_1=20$ ომი, $R_2=16$ ომი, $\\omega=1000$ რად/წმ, $\\Delta I=14$ მა<br><strong>საძიებელია:</strong> $I_2$<br><br>$X_L=5$ ომი, $X_C=\\frac{1}{1000\\cdot5\\cdot10^{-5}}=20$ ომი, $X_C-X_L=15$ ომი.<br><br>$Z_1=\\sqrt{20^2+15^2}=25$ ომი, $Z_2=\\sqrt{36^2+15^2}=39$ ომი.<br><br>$\\frac{U}{25}-\\frac{U}{39}=\\frac{14U}{975}=0{,}014$ ა, $U=0{,}975$ ვ.<br><br>$I_2=\\frac{0{,}975}{39}=0{,}025$ ა $=25$ მა.<br><br><strong>პასუხი:</strong> გ) $25$ მა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 8
{
  question: "იდეალური აირი, რომლის საწყისი წნევა და მოცულობა შესაბამისად არის $P=200$ კპა და $V=20$ ლ, გაფართოვდა ადიაბატურად $80$ ლ მოცულობამდე. რისი ტოლი გახდა აირის წნევა, თუ ადიაბატის მაჩვენებელია $\\frac{c_{p}}{c_{v}}=1{,}5?$",
  options: ["$40$ კპა", "$25$ კპა", "$50$ კპა", "$75$ კპა", "$200/3$ კპა"],
  correct: 1,
    solution: "<strong>მოცემულია:</strong> $P_1=200$ კპა, $V: 20\\to80$ ლ, $\\gamma=1{,}5$<br><strong>საძიებელია:</strong> $P_2$<br><br>$PV^\\gamma=\\text{const}$: $P_2=200\\cdot\\left(\\frac14\\right)^{1{,}5}=\\frac{200}{8}=25$ კპა.<br><br><strong>პასუხი:</strong> ბ) $25$ კპა",
    tags: [],
    area: "thermal",
    topics: ["adiabatic"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 9
{image: "physics-quizzes/class-11/images/image.1.webp",
  question: "სითბურ ძრავაში მუშა სხეულია იდეალური ერთატომიანი აირი. ის ასრულებს სურათზე გამოსახულ $1-2-3-1$ ციკლურ პროცესს. იპოვეთ $3$ და $1$ მდგომარეობებში აბსოლუტური ტემპერატურების შეფარდება $T_{3}/T_{1}$.",
  options: ["$6$", "$2$", "$3$", "$3/2$", "$8$"],
  correct: 1,
    solution: "<strong>მოცემულია:</strong> $1(V_0,p_0)$, $3(2V_0,p_0)$<br><strong>საძიებელია:</strong> $\\frac{T_3}{T_1}$<br><br>$T\\sim pV$: $\\frac{T_3}{T_1}=\\frac{p_0\\cdot2V_0}{p_0V_0}=2$.<br><br><strong>პასუხი:</strong> ბ) $2$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },

// Task 10
{image: "physics-quizzes/class-11/images/image.1.webp",
  question: "სითბურ ძრავაში მუშა სხეულია იდეალური ერთატომიანი აირი. ის ასრულებს სურათზე გამოსახულ $1-2-3-1$ ციკლურ პროცესს. იპოვეთ ამ ციკლით მომუშავე ძრავის მარგი ქმედების კოეფიციენტი.",
  options: ["$\\frac{3}{16}$", "$\\frac{3}{13}$", "$\\frac{5}{13}$", "$\\frac{3}{8}$", "$\\frac{3}{26}$"],
  correct: 4,
    solution: "<strong>მოცემულია:</strong> ერთატომიანი აირი; $1(V_0,p_0)\\to2(2V_0,4p_0)\\to3(2V_0,p_0)\\to1$<br><strong>საძიებელია:</strong> $\\eta$<br><br>მუშაობა = სამკუთხედის ფართობი: $A=\\frac12\\cdot V_0\\cdot3p_0=1{,}5p_0V_0$.<br><br>სითბოს აირი მხოლოდ $1\\to2$ უბანზე იღებს ($2\\to3$ იზოქორული გაცივებაა, $3\\to1$ — იზობარული შეკუმშვა):<br>$\\Delta U_{12}=\\frac32(8-1)p_0V_0=10{,}5p_0V_0$, $A_{12}=\\frac{p_0+4p_0}{2}V_0=2{,}5p_0V_0$, $Q_{12}=13p_0V_0$.<br><br>$\\eta=\\frac{1{,}5}{13}=\\frac{3}{26}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{3}{26}$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines","first-law"],
    grade: 11,
    difficulty: 3,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },

// Task 11
{
  question: "ჰარმონიულად ცვლადი ძაბვის წრედში პარალელურად არის ჩართული რეზისტორი და იდეალური კოჭა. რეზისტორში დენის მაქსიმალური მნიშვნელობაა $2$ ა, ხოლო კოჭაში $4$ ა. განსაზღვრეთ მთლიან წრედში დენის ძალის ეფექტური მნიშვნელობა:",
  options: ["$\\sqrt{7}$ ა", "$3\\sqrt{2}$ ა", "$\\sqrt{20}$ ა", "$\\sqrt{10}$ ა", "$6$ ა"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $I_{R,m}=2$ ა, $I_{L,m}=4$ ა<br><strong>საძიებელია:</strong> $I_{\\text{ეფ}}$<br><br>რეზისტორისა და კოჭის დენებს შორის ფაზათა სხვაობა $90^\\circ$-ია: $I_m=\\sqrt{4+16}=\\sqrt{20}$ ა.<br><br>$I_{\\text{ეფ}}=\\frac{\\sqrt{20}}{\\sqrt2}=\\sqrt{10}$ ა.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{10}$ ა",
    tags: [],
    area: "oscillations",
    topics: ["ac-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 12
{
  question: "$720$ ნ/მ სიხისტის ზამბარაზე გამობმული $200$ გ მასის სხეული ზამბარის გასწვრივ ასრულებს ისეთ ჰარმონიულ რხევებს, რომ სხეულის მაქსიმალური სიჩქარეა $15$ მ/წმ განსაზღვრეთ სხეულის მიერ გავლილი მანძილი რხევის პერიოდის ნახევრის განმავლობაში.",
  options: ["$60$ სმ", "$10$ სმ", "$25$ სმ", "$50$ სმ", "$20$ სმ"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $k=720$ ნ/მ, $m=0{,}2$ კგ, $v_{\\max}=15$ მ/წმ<br><strong>საძიებელია:</strong> ნახევარ პერიოდში გავლილი მანძილი<br><br>$\\omega=\\sqrt{\\frac{720}{0{,}2}}=60$ რად/წმ, $A=\\frac{v_{\\max}}{\\omega}=0{,}25$ მ.<br><br>ნახევარ პერიოდში: $2A=50$ სმ.<br><br><strong>პასუხი:</strong> დ) $50$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 13
{
  question: "ნივთიერი წერტილის კოორდინატის დროზე დამოკიდებულების განტოლებას აქვს შემდეგი სახე: $x(t)=5\\sin(\\frac{\\pi}{6}t+\\frac{\\pi}{2})$ სადაც $x$ სანტიმეტრებში იზომება, ხოლო $t$ კი წამებში. განსაზღვრეთ წერტილის რხევის პერიოდი.",
  options: ["$2{,}5$ წმ", "$4$ წმ", "$6$ წმ", "$12$ წმ", "$15$ წმ"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $x=5\\sin\\left(\\frac\\pi6t+\\frac\\pi2\\right)$<br><strong>საძიებელია:</strong> $T$<br><br>$\\omega=\\frac\\pi6$, $T=\\frac{2\\pi}{\\omega}=12$ წმ.<br><br><strong>პასუხი:</strong> დ) $12$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 14
{
  question: "$l_{1}$ სიგრძის მათემატიკური ქანქარას რხევის პერიოდია $8$ წამი, $l_{2}$ სიგრძის მათემატიკური ქანქარას რხევის პერიოდი კი $15$ წამი. განსაზღვრეთ $l_{1}+l_{2}$ სიგრძის მათემატიკური ქანქარას რხევის პერიოდი",
  options: ["$23$ წმ", "$11{,}5$ წმ", "$4$ წმ", "$17$ წმ", "$\\sqrt{79}$ წმ"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $T_1=8$ წმ, $T_2=15$ წმ<br><strong>საძიებელია:</strong> $T$ ($l_1+l_2$)<br><br>$T^2\\sim l$: $T^2=64+225=289$, $T=17$ წმ.<br><br><strong>პასუხი:</strong> დ) $17$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 15
{
  question: "ჰარმონიულად მერხევი სხეულის რხევის ამპლიტუდაა $A$, ხოლო პერიოდი $12$ წმ. განსაზღვრეთ სხეულის მიერ $19$ წმ-ში გავლილი მანძილი, თუ საწყის მომენტში სხეული წონასწორობის მდებარეობიდან მაქსიმალურადაა გადახრილი.",
  options: ["$\\frac{14-\\sqrt{3}}{2}A$", "$3\\sqrt{2}A$", "$\\frac{12+\\sqrt{3}}{2}A$", "$6{,}5A$", "$\\frac{12+\\sqrt{2}}{2}A$" ],
  correct: 0,
    solution: "<strong>მოცემულია:</strong> $A$, $T=12$ წმ, $t=19$ წმ, დასაწყისში უკიდურეს წერტილში<br><strong>საძიებელია:</strong> გავლილი მანძილი<br><br>$x=A\\cos\\frac{2\\pi t}{12}$. პირველი $12$ წმ — სრული რხევა: $4A$.<br><br>დარჩენილი $7$ წმ, ფაზა $210^\\circ$: $A$-დან $-A$-მდე ($6$ წმ) — $2A$, შემდეგ $-A$-დან $A\\cos210^\\circ=-\\frac{\\sqrt3}{2}A$-მდე — $\\left(1-\\frac{\\sqrt3}{2}\\right)A$.<br><br>$s=4A+2A+A-\\frac{\\sqrt3}{2}A=\\frac{14-\\sqrt3}{2}A$.<br><br><strong>პასუხი:</strong> ა) $\\frac{14-\\sqrt{3}}{2}A$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 16
{
  question: "რხევით კონტურში $C=2\\cdot10^{-8}$ $F$ ელექტროტევადობის კონდენსატორის შემონაფენებს შორის ძაბვა დროის მიხედვით იცვლება კანონით: $u(t)=3\\sin(10^{3}\\pi t)$ (სიდიდეები გაზომილია $SI$–ში), განსაზღვრეთ რხევითი კონტურის ინდუქციურობა (გამოიყენეთ მიახლოება: $\\pi^{2}=10$)",
  options: ["$1$ ჰნ", "$2$ ჰნ", "$3$ ჰნ", "$4$ ჰნ", "$5$ ჰნ"],
  correct: 4,
    solution: "<strong>მოცემულია:</strong> $C=2\\cdot10^{-8}$ ფ, $\\omega=10^3\\pi$ რად/წმ, $\\pi^2=10$<br><strong>საძიებელია:</strong> $L$<br><br>$\\omega^2=\\frac{1}{LC}$: $L=\\frac{1}{\\omega^2C}=\\frac{1}{10^7\\cdot2\\cdot10^{-8}}=5$ ჰნ.<br><br><strong>პასუხი:</strong> ე) $5$ ჰნ",
    tags: [],
    area: "oscillations",
    topics: ["lc-circuit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 17
{
  question: "ლითონი დაასხივეს ჯერ $\\lambda_{1}=3\\cdot10^{-7}$ მ ტალღის სიგრძის, შემდეგ კი $\\lambda_{2}=6\\cdot10^{-7}$ მ ტალღის სიგრძის სინათლით. პირველ შემთხვევაში ლითონიდან ამოტყორცნილი ელექტრონების კინეტიკური ენერგია $3$ ჯერ მეტი აღმოჩნდა, ვიდრე მეორე შემთხვევაში. განსაზღვრეთ ამ ლითონისთვის ფოტოეფექტის წითელი საზღვრის ტალღის სიგრძე.",
  options: ["$8\\cdot10^{-7}$ მ", "$9\\cdot10^{-7}$ მ", "$10\\cdot10^{-7}$ მ", "$11\\cdot10^{-7}$ მ", "$12\\cdot10^{-7}$ მ"],
  correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\lambda_1=3\\cdot10^{-7}$ მ, $\\lambda_2=6\\cdot10^{-7}$ მ, $E_1=3E_2$<br><strong>საძიებელია:</strong> $\\lambda_0$<br><br>$\\frac{hc}{\\lambda_1}-A=3\\left(\\frac{hc}{\\lambda_2}-A\\right)$. $\\lambda_2=2\\lambda_1$: $\\frac{hc}{\\lambda_1}-\\frac{3hc}{2\\lambda_1}=-2A$, $A=\\frac{hc}{4\\lambda_1}$.<br><br>წითელი საზღვარი: $\\lambda_0=\\frac{hc}{A}=4\\lambda_1=12\\cdot10^{-7}$ მ.<br><br><strong>პასუხი:</strong> ე) $12\\cdot10^{-7}$ მ",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 18
{
  question: "გარკვეული მასის სამ ატომიანი იდეალური აირის სითბოტევადობა იზობარულ პროცესში არის $C_{p}=84$ ჯ/ $K$ განსაზღვრეთ ამ აირის სითბოტევადობა იზოქორულ პროცესში. მოლეკულაში ატომები ერთ წრფეზე არ არიან განლაგებული. მოლეკულაში ატომთა რხევა არ გაითვალისწინოთ.",
  options: ["$140$ ჯ/ $K$", "$72$ ჯ/ $K$", "$60$ ჯ/ $K$", "$36$ ჯ/ $K$", "$63$ ჯ/ $K$"],
  correct: 4,
    solution: "<strong>მოცემულია:</strong> სამატომიანი არაწრფივი აირი, $C_P=84$ ჯ/K<br><strong>საძიებელია:</strong> $C_V$<br><br>$i=6$: $C_V=3\\nu R$, $C_P=4\\nu R$.<br><br>$C_V=\\frac34\\cdot84=63$ ჯ/K.<br><br><strong>პასუხი:</strong> ე) $63$ ჯ/ $K$",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 19
{
  question: "რადიოაქტიური ნივთიერების ნახევარდაშლის პერიოდი $60$ წთ-ია. რა დროის შემდეგ დაიშლება ამ ნივთიერების $3/4$ ნაწილი?",
  options: ["$45$ წთ", "$60$ წთ", "$90$ წთ", "$120$ წთ", "$30$ წთ"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $T=60$ წთ, დაიშალა $\\frac34$<br><strong>საძიებელია:</strong> $t$<br><br>დარჩა $\\frac14=2^{-2}$ — ორი ნახევარდაშლის პერიოდი: $t=120$ წთ.<br><br><strong>პასუხი:</strong> დ) $120$ წთ",
    tags: [],
    area: "modern",
    topics: ["half-life"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 20
{
  question: "განსაზღვრეთ წყალბადის ატომის მიერ გამოსხივებული ფოტონის შესაბამისი ტალღის სიგრძე, როდესაც ატომი გადადის მე-$4$ სტაციონალური მდგომარეობიდან პირველ (ძირითად) სტაციონალურ მდგომარეობაში (ჩათვალეთ, რომ $\\frac{E_{0}}{h}=32\\cdot10^{14}$ წმ$^{-1}$ , სადაც, $E_{0}$ - ატომის ენერგიის მოდულია პირველ სტაციონალურ მდგომარეობაში, $h$ - პლანკის მუდმივა. $c=3\\cdot10^{8}$ მ/წმ - სინათლის სიჩქარე).",
  options: ["$125$ ნმ", "$500$ ნმ", "$100$ ნმ", "$420$ ნმ", "$360$ ნმ"],
  correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\frac{E_0}{h}=32\\cdot10^{14}$ წმ$^{-1}$, $4\\to1$<br><strong>საძიებელია:</strong> $\\lambda$<br><br>$h\\nu=E_0\\left(1-\\frac{1}{16}\\right)$: $\\nu=\\frac{15}{16}\\cdot32\\cdot10^{14}=3\\cdot10^{15}$ ჰც.<br><br>$\\lambda=\\frac c\\nu=\\frac{3\\cdot10^8}{3\\cdot10^{15}}=10^{-7}$ მ $=100$ ნმ.<br><br><strong>პასუხი:</strong> გ) $100$ ნმ",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 21
{
  question: "რომელი $Y$ ბირთვი მიიღება $^{238}_{92}X$ ბირთვის რადიაქტიური დაშლისას, თუ ამ დროს გამოსხივდება ორი $\\alpha$-ნაწილაკი და სამი $\\beta$-ნაწილაკი?",
  options: ["$^{226}_{86}Y$", "$^{230}_{88}Y$", "$^{226}_{91}Y$", "$^{230}_{91}Y$", "$^{226}_{90}Y$"],
  correct: 3,
    solution: "<strong>მოცემულია:</strong> $^{238}_{92}X$, $2\\alpha$, $3\\beta^-$<br><strong>საძიებელია:</strong> $Y$<br><br>$A=238-8=230$, $Z=92-4+3=91$: $^{230}_{91}Y$.<br><br><strong>პასუხი:</strong> დ) $^{230}_{91}Y$",
    tags: [],
    area: "modern",
    topics: ["radioactivity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 22
{
  question: "ჰაერში ბგერითი ტალღის სიხშირე და სიგრძე შესაბამისად $\\nu$ და $\\lambda$-ს ტოლია. რისი ტოლი გახდება ამ ბგერითი ტალღის სიხშირე და სიგრძე ჰაერიდან სითხეში გადასვლის შემდეგ, თუ ამ სითხეში ბგერის სიჩქარე $2$-ჯერ მეტია, ვიდრე ჰაერში",
  options: ["$\\nu/2$ და $\\lambda/2$", "$\\nu$ და $2\\lambda$", "$\\nu/4$ და $\\lambda$", "$2\\nu$ და $\\lambda/2$", "$\\nu$ და $4\\lambda$"],
  correct: 1,
    solution: "სიხშირეს წყარო განსაზღვრავს — გარემოს შეცვლისას ის არ იცვლება. $\\lambda=\\frac v\\nu$, სიჩქარე $2$-ჯერ მეტია — ტალღის სიგრძეც $2$-ჯერ მეტია.<br><br><strong>პასუხი:</strong> ბ) $\\nu$ და $2\\lambda$",
    tags: [],
    area: "oscillations",
    topics: ["sound","mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

// Task 23
{
  question: "$M$, $2M$ და $3M$ მასების მქონე ბირთვები, ბირთვული რეაქციის შედეგად გაერთიანდა, რის შედეგადაც გამოსხივდა სამი ცალი $0{,}02Mc^{2}$ ენერგიის მქონე ნაწილაკი. სადაც $c$ სინათლის სიჩქარეა. განსაზღვრეთ ბირთვული რეაქციის შემდეგ წარმოქმნილი ატომის ბირთვის მასა. კინეტიკური ენერგიები მხედველობაში არ მიიღოთ.",
  options: ["$1{,}98M$", "$2{,}97M$", "$5{,}94M$", "$5{,}98M$", "$6{,}06M$"],
  correct: 2,
    solution: "<strong>მოცემულია:</strong> $M+2M+3M$, გამოსხივდა $3\\cdot0{,}02Mc^2$<br><strong>საძიებელია:</strong> ახალი ბირთვის მასა<br><br>გამოსხივებული ენერგია მასის შემცირებას შეესაბამება: $\\Delta m=\\frac{0{,}06Mc^2}{c^2}=0{,}06M$.<br><br>$M'=6M-0{,}06M=5{,}94M$.<br><br><strong>პასუხი:</strong> გ) $5{,}94M$",
    tags: [],
    area: "modern",
    topics: ["binding-energy","nucleus"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 24
{
  question: "ჭურჭელს ფსკერში აქვს $r=1$ მმ რადიუსის მქონე ნახვრეტი. მასში ნელ-ნელა ვიწყებთ საპნიანი წყლის ჩასხმას, რომლის ზედაპირული დაჭიმულობის კოეფიციენტი არის $40$ მნ/მ, ხოლო სიმკვრივე კი $1000$ კგ/მ$^3$. ჩათვალეთ რომ ეს სითხე არ ასველებს ჭურჭლის შემხებ ზედაპირს და გამოთვალეთ რა სიმაღლეზე იქნება ჭურჭელში სითხის დონე, როდესაც ნახვრეტიდან სითხე დაიწყებს გამოდინებას. ნახვრეტიდან წვეთის გამოსვლაში მასზე მოქმედი სიმძიმის ძალის როლი არ გაითვალისწინოთ.",
  options: ["$8$ მმ", "$12$ მმ", "$16$ მმ", "$20$ მმ", "$24$ მმ"],
  correct: 0,
    solution: "<strong>მოცემულია:</strong> $r=10^{-3}$ მ, $\\sigma=0{,}04$ ნ/მ, $\\rho=1000$ კგ/მ³<br><strong>საძიებელია:</strong> $h$<br><br>სითხე არ ასველებს, ამიტომ ნახვრეტში ამოზნექილი მენისკი იქმნება, რომელიც ლაპლასის წნევით აკავებს სითხეს: $\\Delta P\\le\\frac{2\\sigma}{r}$.<br><br>გამოდინება დაიწყება, როცა $\\rho gh=\\frac{2\\sigma}{r}$: $h=\\frac{2\\cdot0{,}04}{1000\\cdot10\\cdot10^{-3}}=8\\cdot10^{-3}$ მ $=8$ მმ.<br><br><strong>პასუხი:</strong> ა) $8$ მმ",
    tags: [],
    area: "thermal",
    topics: ["capillarity","surface-tension"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

// Task 25
{
  question: "$1{,}75P_{0}$ წნევის და $V_{0}$ მოცულობის იდეალური აირის $\\nu$ მოლი ფართოვდება $5V_{0}$ მოცულობამდე. გაფართოების პროცესში აირის წნევა იცვლება შემდეგი კანონით: $P(V)=(2-\\frac{V}{4V_{0}})P_{0}$. განსაზღვრეთ აირის მაქსიმალური ტემპერატურა მოცემულ პროცესში ($R$ უნივერსალური მუდმივაა. $P_{0}$ და $V_{0}$ მოცემული სიდიდეებია)",
  options: ["$\\frac{3P_{0}V_{0}}{2R\\nu}$", "$\\frac{4P_{0}V_{0}}{\\nu R}$", "$\\frac{3P_{0}V_{0}}{\\nu R}$", "$\\frac{7P_{0}}{R V_0}$", "$\\frac{9 R V_{0}}{\\nu P_{0}}$"],
  correct: 1,
    solution: "<strong>მოცემულია:</strong> $P=\\left(2-\\frac{V}{4V_0}\\right)P_0$, $V_0\\to5V_0$<br><strong>საძიებელია:</strong> $T_{\\max}$<br><br>$T=\\frac{PV}{\\nu R}=\\frac{P_0V_0}{\\nu R}\\left(2v-\\frac{v^2}{4}\\right)$, სადაც $v=\\frac{V}{V_0}$.<br><br>პარაბოლის წვერო: $v=4$ (ეკუთვნის $[1;5]$ შუალედს). $2\\cdot4-\\frac{16}{4}=4$.<br><br>$T_{\\max}=\\frac{4P_0V_0}{\\nu R}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{4P_0V_0}{\\nu R}$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  }
]