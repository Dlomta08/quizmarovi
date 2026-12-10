const quizData = [
  // 1
  {
    question: "დენის წყაროსთან ჯერ $3$ ომი, შემდეგ $12$ ომი წინაღობის ნათურა ჩართეს. ნათურების მიერ მოხმარებული სიმძლავრე ერთმანეთის ტოლია. განსაზღვრეთ: <br><br> ა) დენის წყაროს შიგა წინაღობა; <br><br> ბ) წრედის მარგი ქმედების კოეფიციენტი თითოეულ შემთხვევაში.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $R_1=3$ ომი, $R_2=12$ ომი, $P_1=P_2$<br><strong>საძიებელია:</strong> ა) $r$; ბ) $\\eta_1$, $\\eta_2$<br><br>$P=I^2R=\\frac{\\varepsilon^2R}{(R+r)^2}$; ტოლობიდან $R_1(R_2+r)^2=R_2(R_1+r)^2$.<br><br>გაშლით: $r^2(R_1-R_2)=R_1R_2(R_1-R_2)$ ⇒ $r=\\sqrt{R_1R_2}=\\sqrt{36}=6$ ომი.<br><br>$\\eta=\\frac{U}{\\varepsilon}=\\frac R{R+r}$: $\\eta_1=\\frac39=\\frac13\\approx33\\%$, $\\eta_2=\\frac{12}{18}=\\frac23\\approx67\\%$.<br><br><strong>პასუხი:</strong> ა) $6$ ომი; ბ) $\\approx33\\%$ და $\\approx67\\%$.",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit","current-work-power"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "$15$ ვ ემ ძალის დენის წყარო წრედში $1$ ა დენს ქმნის. დენის გაზრდის მიზნით წრედში დამატებით ჩართეს $10$ ვ ემ ძალის დენის წყარო, მაგრამ წყაროების არც მიმდევრობით და არც პარალელურად ჩართვამ წრედში გამავალი დენი არ შეცვალა. განსაზღვრეთ: <br><br> ა) თითოეული დენის წყაროს შიგა წინაღობა; <br><br> ბ) წრედის გარე წინაღობა.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $\\varepsilon_1=15$ ვ, $I=1$ ა, $\\varepsilon_2=10$ ვ<br><strong>საძიებელია:</strong> ა) $r_1$, $r_2$; ბ) $R$<br><br>ერთი წყაროთი: $\\varepsilon_1=I(R+r_1)$ ⇒ $R+r_1=15$ ომი; გარე წინაღობაზე ძაბვა $U=IR$.<br><br>პარალელურად ჩართვისას $R$-ში ისევ $1$ ა გადის, ე.ი. ძაბვა იგივე $U$-ა. პირველ წყაროზე $U=\\varepsilon_1-I_1r_1$ ⇒ $I_1=1$ ა, ამიტომ მეორეში დენი არ გადის: $U=\\varepsilon_2=10$ ვ.<br><br>$R=\\frac UI=10$ ომი, $r_1=15-10=5$ ომი.<br><br>მიმდევრობით: $\\frac{\\varepsilon_1+\\varepsilon_2}{R+r_1+r_2}=1$ ⇒ $25=15+r_2$ ⇒ $r_2=10$ ომი.<br><br><strong>პასუხი:</strong> ა) $r_1=5$ ომი, $r_2=10$ ომი; ბ) $R=10$ ომი.",
    tags: [],
    area: "electricity",
    topics: ["emf-full-circuit","kirchhoff"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "განსაზღვრეთ თითოეულ დენის წყაროში გამავალი დენი (სურ. 1), თუ $\\varepsilon_1 = 5$ ვ, $\\varepsilon_2 = 15$ ვ, $\\varepsilon_3 = 20$ ვ, $R_1 = 3$ ომი, $R_2 = 6$ ომი, $R_3 = 8$ ომი, $r_1 = 1$ ომი, $r_2 = 2$ ომი, $r_3 = 1$ ომი.",
    image: "physics-quizzes/class-10/images/2019-20-q3-1.webp",
    options: [],
    solution: "<strong>მოცემულია:</strong> $\\varepsilon_1=5$ ვ, $\\varepsilon_2=15$ ვ, $\\varepsilon_3=20$ ვ, $R_1=3$, $R_2=6$, $R_3=8$, $r_1=1$, $r_2=2$, $r_3=1$ ომი<br><strong>საძიებელია:</strong> $I_1$, $I_2$, $I_3$<br><br>ქვედა კვანძის პოტენციალი ავიღოთ ნულად, ზედასი $\\varphi$. ყოველ შტოში დადებითი პოლუსი ზევითაა; შტოში ზევით გამავალი დენი: $I_i=\\frac{\\varepsilon_i-\\varphi}{R_i+r_i}$.<br><br>კვანძის წესი $I_1+I_2+I_3=0$: $\\frac{5-\\varphi}4+\\frac{15-\\varphi}8+\\frac{20-\\varphi}9=0$ ⇒ $90+135+160=35\\varphi$ ⇒ $\\varphi=11$ ვ.<br><br>$I_1=\\frac{5-11}4=-1{,}5$ ა (პირველ წყაროში დენი $+$-დან $-$-სკენ, ე.ი. ზევიდან ქვევით გადის), $I_2=\\frac{15-11}8=0{,}5$ ა, $I_3=\\frac{20-11}9=1$ ა.<br><br><strong>პასუხი:</strong> $I_1=1{,}5$ ა (წყაროს ემძ-ის საწინააღმდეგოდ), $I_2=0{,}5$ ა, $I_3=1$ ა.",
    tags: [],
    area: "electricity",
    topics: ["kirchhoff","emf-full-circuit"],
    grade: 10,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "შაბიამნის წყალხსნარიდან სპილენძის გამოყოფა მიმდინარეობს $10$ ვ ძაბვაზე. განსაზღვრეთ $1$ გ სპილენძის გამოყოფაზე დახარჯული ენერგია. სპილენძის ელექტროქიმიური ეკვივალენტია $0{,}33 \\cdot 10^{-6}$ კგ/კ.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $U=10$ ვ, $m=1$ გ $=10^{-3}$ კგ, $k=0{,}33\\cdot10^{-6}$ კგ/კ<br><strong>საძიებელია:</strong> $W$<br><br>ფარადეის კანონი: $m=kq$ ⇒ $q=\\frac mk=\\frac{10^{-3}}{0{,}33\\cdot10^{-6}}\\approx3{,}0\\cdot10^3$ კ.<br><br>$W=qU\\approx3{,}0\\cdot10^4$ ჯ.<br><br><strong>პასუხი:</strong> $\\approx3\\cdot10^4$ ჯ ($30$ კჯ).",
    tags: [],
    area: "electricity",
    topics: ["current-liquid"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "მე-2 სურათზე $p$ და $n$ ტიპის ორი ნახევარგამტარის კონტაქტია გამოსახული. სასაზღვრო უბნის წინაღობა გაცილებით მეტია დანარჩენი კრისტალის წინაღობაზე. როგორ უნდა ჩავრთოთ ამ ნახევარგამტართან დენის წყარო, რომ სასაზღვრო ფენის სისქე შემცირდეს და წრედში დენმა გაიაროს? პასუხი დაასაბუთეთ.",
    image: "physics-quizzes/class-10/images/2019-20-q3-2.webp",
    options: [],
    solution: "სასაზღვრო ფენაში $p$-მხარეს უარყოფითი, $n$-მხარეს დადებითი იონები რჩება; მათი ველი $n$-დან $p$-სკენაა მიმართული და ძირითად მატარებლებს საზღვრის გადაკვეთაში უშლის.<br><br>წყაროს დადებითი პოლუსი $p$-ს, უარყოფითი $n$-ს უნდა მივუერთოთ (პირდაპირი ჩართვა): გარე ველი ფენის ველს ასუსტებს, ხვრელები და ელექტრონები საზღვრისკენ მოძრაობს, ფენა თხელდება და წრედში დენი გადის.<br><br><strong>პასუხი:</strong> $+$ — $p$ ნახევარგამტარს, $-$ — $n$ ნახევარგამტარს (პირდაპირი მიმართულებით).",
    tags: [],
    area: "electricity",
    topics: ["semiconductors"],
    grade: 10,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "აიროვანი განმუხტვის მილში ვერცხლისწყლის ორთქლია. ელექტროდებს შორის მანძილი $10$ სმ-ია. თავისთავადი განმუხტვა იწყება $600$ ვ ძაბვის დროს. ვერცხლისწყლის ატომების იონიზაციის ენერგია $1{,}7 \\cdot 10^{-18}$ ჯ-ია. ჩათვალეთ, რომ ელექტრული ველი ერთგვაროვანია, და განსაზღვრეთ ელექტრონის თავისუფალი განარბენის სიგრძე. ელექტრონის მუხტის მოდულია $1{,}6 \\cdot 10^{-19}$ კ.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $d=10$ სმ $=0{,}1$ მ, $U=600$ ვ, $W_i=1{,}7\\cdot10^{-18}$ ჯ, $e=1{,}6\\cdot10^{-19}$ კ<br><strong>საძიებელია:</strong> $\\lambda$<br><br>ველი: $E=\\frac Ud=6000$ ვ/მ.<br><br>თავისუფალ განარბენზე ელექტრონი იონიზაციისთვის საკმარის ენერგიას იძენს: $eE\\lambda=W_i$.<br><br>$\\lambda=\\frac{W_i}{eE}=\\frac{1{,}7\\cdot10^{-18}}{1{,}6\\cdot10^{-19}\\cdot6000}\\approx1{,}8\\cdot10^{-3}$ მ.<br><br><strong>პასუხი:</strong> $\\approx1{,}8$ მმ.",
    tags: [],
    area: "electricity",
    topics: ["current-gas"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "ლითონის ორი ერთნაირი ბურთულა ჩამოკიდებულია ერთ წერტილში დამაგრებულ $1$ მ სიგრძის ძაფებზე. თითოეული ბურთულას მასაა $0{,}4$ გ. დამუხტვის შემდეგ ბურთულები ერთმანეთს დაშორდა $9$ სმ-ით. განსაზღვრეთ თითოეული ბურთულის მუხტი და ძაფის დაჭიმულობის ძალა. კულონის მუდმივაა $9 \\cdot 10^9$ ნ·მ$^2$/კ$^2$.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $l=1$ მ, $m=0{,}4$ გ $=4\\cdot10^{-4}$ კგ, $r=9$ სმ $=0{,}09$ მ<br><strong>საძიებელია:</strong> $q$, $T$<br><br>თითოეული ძაფი ვერტიკალიდან $\\alpha$-თი გადაიხარა: $\\sin\\alpha=\\frac{r/2}l=0{,}045$, $\\mathrm{tg}\\,\\alpha\\approx0{,}045$.<br><br>წონასწორობა: $F=mg\\,\\mathrm{tg}\\,\\alpha=4\\cdot10^{-3}\\cdot0{,}045=1{,}8\\cdot10^{-4}$ ნ.<br><br>$F=k\\frac{q^2}{r^2}$ ⇒ $q=r\\sqrt{\\frac Fk}=0{,}09\\sqrt{\\frac{1{,}8\\cdot10^{-4}}{9\\cdot10^9}}\\approx1{,}3\\cdot10^{-8}$ კ.<br><br>$T=\\frac{mg}{\\cos\\alpha}\\approx mg=4\\cdot10^{-3}$ ნ.<br><br><strong>პასუხი:</strong> $q\\approx1{,}3\\cdot10^{-8}$ კ, $T\\approx4\\cdot10^{-3}$ ნ.",
    tags: [],
    area: "electricity",
    topics: ["coulomb","equilibrium"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 8
  {
    question: "მავთულის $R$ რადიუსის რგოლზე თანაბრადაა განაწილებული $q$ მუხტი. განსაზღვრეთ ველის დაძაბულობა და პოტენციალი რგოლის ცენტრში. კულონის მუდმივაა $k$.",
    options: [],
    solution: "რგოლის დიამეტრულად მოპირდაპირე ელემენტების ველები ცენტრში ერთმანეთს აბათილებს ⇒ $E=0$.<br><br>პოტენციალი სკალარია: ყველა ელემენტი ცენტრიდან $R$-ზეა ⇒ $\\varphi=k\\frac qR$.<br><br><strong>პასუხი:</strong> $E=0$, $\\varphi=k\\frac qR$.",
    tags: [],
    area: "electricity",
    topics: ["field-strength","potential"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 9
  {
    question: "ორი კონდენსატორი შეერთებულია მიმდევრობით. პირველი კონდენსატორის დასაშვები ძაბვაა $u_1$, მეორისა კი — $u_2$. მათი ტევადობებია შესაბამისად $C_1$ და $C_2$. რა მაქსიმალურ ძაბვაზე შეიძლება ჩაირთოს კონდენსატორთა ეს ბატარეა?",
    options: [],
    solution: "მიმდევრობით შეერთებულ კონდენსატორებზე მუხტი ერთნაირია: $q\\le C_1u_1$ და $q\\le C_2u_2$ ⇒ $q_{max}=\\min(C_1u_1;\\,C_2u_2)$.<br><br>ბატარეის ძაბვა: $U=\\frac q{C_1}+\\frac q{C_2}=q\\frac{C_1+C_2}{C_1C_2}$.<br><br><strong>პასუხი:</strong> $U_{max}=\\frac{C_1+C_2}{C_1C_2}\\min(C_1u_1;\\,C_2u_2)$ (მაგ., თუ $C_1u_1\\le C_2u_2$, მაშინ $U_{max}=u_1\\frac{C_1+C_2}{C_2}$).",
    tags: [],
    area: "electricity",
    topics: ["capacitor-circuits"],
    grade: 10,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ დენიანი წვრილი რგოლის მაგნიტური ველის ინდუქცია რგოლის ცენტრში, აგრეთვე რგოლის სიმეტრიის ღერძზე მისი ცენტრიდან $H$ მანძილზე. რგოლის რადიუსია $R$, რგოლში დენის ძალაა $I$, მაგნიტური მუდმივაა $\\mu_0$.",
    options: [],
    solution: "ბიო–სავარის კანონით რგოლის ელემენტის ველი $dB=\\frac{\\mu_0I\\,dl}{4\\pi r^2}$ ($dl$ და $r$ მართობულია).<br><br>ცენტრში $r=R$, ყველა ელემენტის ველი ღერძის გასწვრივაა: $B_0=\\frac{\\mu_0I}{4\\pi R^2}\\cdot2\\pi R=\\frac{\\mu_0I}{2R}$.<br><br>ღერძზე $r=\\sqrt{R^2+H^2}$; სიმეტრიის გამო რჩება მხოლოდ ღერძის გასწვრივი მდგენელი ($\\cdot\\frac Rr$): $B=\\frac{\\mu_0I\\cdot2\\pi R}{4\\pi r^2}\\cdot\\frac Rr=\\frac{\\mu_0IR^2}{2(R^2+H^2)^{3/2}}$.<br><br><strong>პასუხი:</strong> $B_0=\\frac{\\mu_0I}{2R}$; $B=\\frac{\\mu_0IR^2}{2(R^2+H^2)^{3/2}}$.",
    tags: [],
    area: "magnetism",
    topics: ["field-circular"],
    grade: 10,
    difficulty: 3,
    type: ["formula"],
    method: ["superposition"],
    tagsReviewed: false
  }
];
