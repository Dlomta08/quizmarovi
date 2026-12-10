const quizData = [
  // 1
  {
    question: "იდეალურ სითბურ ძრავაში აირმა $39$ კჯ მუშაობა შეასრულა. რამდენი კჯ სითბოს რაოდენობა მიიღო ამ დროს აირმა სახურებლიდან, თუ ამ უკანასკნელის აბსოლუტური ტემპერატურა $3{,}6$-ჯერ მეტია მაცივრისაზე?",
    options: ["$36$", "$54$", "$45$", "$60$", "$48$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $A=39$ კჯ, $\\frac{T_1}{T_2}=3{,}6$<br><strong>საძიებელია:</strong> $Q_1$<br><br>$\\eta=1-\\frac{T_2}{T_1}=1-\\frac{1}{3{,}6}=\\frac{13}{18}$.<br><br>$Q_1=\\frac A\\eta=39\\cdot\\frac{18}{13}=54$ კჯ.<br><br><strong>პასუხი:</strong> ბ) $54$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "იდეალური სითბური ძრავას მქკ $40\\%$-ია, სახურებლის ტემპერატურა კი $272^\\circ$C. რამდენი $^\\circ$C-ია მაცივრის ტემპერატურა?",
    options: ["$36$", "$60$", "$45$", "$54$", "$48$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\eta=40\\%$, $T_1=545$ K<br><strong>საძიებელია:</strong> $t_2$<br><br>$T_2=T_1(1-\\eta)=545\\cdot0{,}6=327$ K $=54^\\circ$C.<br><br><strong>პასუხი:</strong> დ) $54$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    image: "physics-quizzes/class-11/images/2025-26-q4-1.webp",
    question: "ერთატომიან იდეალურ აირზე შესრულდა სურ. 1-ზე წარმოდგენილი $1 \\to 2 \\to 3 \\to 1$ ციკლური პროცესი. რამდენი პროცენტია ასეთი ძრავას მქკ?",
    options: ["$400/39$", "$300/41$", "$400/41$", "$300/43$", "$400/43$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $1(V_0;P_0)$, $2(5V_0;9P_0)$, $3(5V_0;5P_0)$, ერთატომიანი<br><strong>საძიებელია:</strong> $\\eta$<br><br>მუშაობა — სამკუთხედის ფართობი: $A=\\frac12\\cdot4V_0\\cdot4P_0=8P_0V_0$.<br><br>სითბო მიიღება მხოლოდ $1\\to2$ უბანზე ($2\\to3$ იზოქორული გაცივებაა, $3\\to1$ კუმშვა $P\\sim V$ წრფეზე — ორივეზე სითბო გაიცემა):<br>$\\Delta U_{12}=\\frac32(45-1)P_0V_0=66P_0V_0$, $A_{12}=\\frac{P_0+9P_0}{2}\\cdot4V_0=20P_0V_0$, $Q_{12}=86P_0V_0$.<br><br>$\\eta=\\frac{8}{86}=\\frac{4}{43}=\\frac{400}{43}\\%\\approx9{,}3\\%$.<br><br><strong>პასუხი:</strong> ე) $400/43$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines","first-law"],
    grade: 11,
    difficulty: 3,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 4
  {
    question: "სხვადასხვა სიხშირის სინათლით ფოტოეფექტს ორჯერ დააკვირდნენ. მეორე შემთხვევაში შემაკავებელი (ჩამკეტი) ძაბვის $18$ ვ-დან $2$ ვ-მდე შემცირება გახდა საჭირო. რამდენჯერ ნაკლებია მეორე ცდაში ფოტოელექტრონების მაქსიმალური სიჩქარე პირველთან შედარებით?",
    options: ["$1{,}25$", "$1{,}5$", "$5/3$", "$2$", "$3$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $U_1=18$ ვ, $U_2=2$ ვ<br><strong>საძიებელია:</strong> $\\frac{v_1}{v_2}$<br><br>$\\frac{mv^2}{2}=eU$, $v\\sim\\sqrt U$: $\\frac{v_1}{v_2}=\\sqrt{\\frac{18}{2}}=3$.<br><br><strong>პასუხი:</strong> ე) $3$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 5
  {
    question: "რამდენჯერ მეტია ფოტოეფექტისას ლითონზე დაცემული სინათლის სიხშირე ამ ლითონისთვის ფოტოეფექტის წითელი საზღვრის შესაბამის სიხშირეზე, თუ ამოტყორცნილი ელექტრონების მაქსიმალური კინეტიკური ენერგია გამოსვლის მუშაობის ნახევრის ტოლია?",
    options: ["$1{,}25$", "$1{,}5$", "$5/3$", "$2$", "$3$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $E_{k\\max}=\\frac A2$<br><strong>საძიებელია:</strong> $\\frac{\\nu}{\\nu_0}$<br><br>$h\\nu=A+\\frac A2=1{,}5A=1{,}5h\\nu_0$, $\\frac{\\nu}{\\nu_0}=1{,}5$.<br><br><strong>პასუხი:</strong> ბ) $1{,}5$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "სხვადასხვა სიხშირის სინათლით ფოტოეფექტს ორჯერ დააკვირდნენ. მეორე შემთხვევაში საკვლევი ლითონის ზედაპირზე დაცემული სინათლის სიხშირე $2$-ჯერ გაიზარდა, რისთვისაც შემაკავებელი (ჩამკეტი) ძაბვის $4$-ჯერ გაზრდა გახდა საჭირო. რამდენი ელექტრონვოლტის ტოლია საკვლევი ლითონიდან ელექტრონის გამოსვლის მუშაობა, თუ პირველ შემთხვევაში შემაკავებელი (ჩამკეტი) ძაბვა $2{,}1$ ვ-ის ტოლია?",
    options: ["$4{,}2$", "$4$", "$8{,}4$", "$6{,}3$", "$10$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\nu_2=2\\nu_1$, $U_2=4U_1$, $U_1=2{,}1$ ვ<br><strong>საძიებელია:</strong> $A$<br><br>$h\\nu=A+eU_1$, $2h\\nu=A+4eU_1$. გამოვაკლოთ: $h\\nu=3eU_1$, ამიტომ $A=2eU_1=4{,}2$ ევ.<br><br><strong>პასუხი:</strong> ა) $4{,}2$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    image: "physics-quizzes/class-11/images/2025-26-q4-2.webp",
    question: "ერთატომიან იდეალურ აირზე შესრულდა სურ. 2-ზე წარმოდგენილი $1 \\to 2 \\to 3 \\to 1$ ციკლური პროცესი, რომლის მქკ $1/6$-ია. რამდენი ატმოსფეროს ტოლია აირის წნევა მე-$2$ მდგომარეობაში, თუ $2 \\to 3$ წირი ადიაბატაა?",
    options: ["$3$", "$5$", "$4$", "$10$", "$8$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\eta=\\frac16$, $P_1=1$ ატმ, $V_1=V_0$, $V_3=3V_0$, $2\\to3$ ადიაბატა<br><strong>საძიებელია:</strong> $P_2$<br><br>სითბო მიიღება $1\\to2$ იზოქორაზე: $Q_1=\\frac32(P_2-1)V_0$ (ატმ·$V_0$ ერთეულებში). გაიცემა $3\\to1$ იზობარაზე: $Q_2=\\frac52\\cdot1\\cdot2V_0=5V_0$. ადიაბატაზე სითბო არ გადაეცემა.<br><br>$\\eta=1-\\frac{Q_2}{Q_1}=\\frac16$: $\\frac{5}{1{,}5(P_2-1)}=\\frac56$, $P_2-1=4$, $P_2=5$ ატმ.<br><br><em>შენიშვნა:</em> მონაცემები ზუსტად შეთანხმებული არ არის: ერთატომიანი აირის ადიაბატით ($PV^{5/3}=\\text{const}$) $3V_0$-დან $V_0$-მდე $P_2=3^{5/3}\\approx6{,}2$ ატმ გამოდის. პასუხი მოცემულ მქკ-ზეა აგებული.<br><br><strong>პასუხი:</strong> ბ) $5$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines","adiabatic"],
    grade: 11,
    difficulty: 3,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$100$ მ$^3$ ზომის ჰერმეტულ ოთახში ჰაერის ტემპერატურა $18^\\circ$C-ია, ფარდობითი ტენიანობა კი $50\\%$. რამდენი გრამი წყალი უნდა ავაორთქლოთ ოთახში, რომ ტენიანობა $65\\%$ გახდეს? წყლის ნაჯერი ორთქლის სიმკვრივე $18^\\circ$C-ზე $15{,}4$ გ/მ$^3$-ია.",
    options: ["$231$", "$227$", "$234$", "$240$", "$236$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $V=100$ მ$^3$, $\\varphi:50\\%\\to65\\%$, $\\rho_{\\text{ნ}}=15{,}4$ გ/მ$^3$<br><strong>საძიებელია:</strong> $\\Delta m$<br><br>$\\Delta m=\\Delta\\varphi\\cdot\\rho_{\\text{ნ}}V=0{,}15\\cdot15{,}4\\cdot100=231$ გ.<br><br><strong>პასუხი:</strong> ა) $231$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "$12$ ლ მოცულობის ცილინდრული ფორმის დგუშიან ჭურჭელში $80\\%$ ფარდობითი ტენიანობის ჰაერია მოთავსებული. რამდენ ლიტრამდე უნდა შევამციროთ ჰაერის მოცულობა იზოთერმულად, რათა მასში არსებული წყლის ორთქლის რაოდენობის $37{,}5\\%$ კონდენსირდეს? ჩათვალეთ, რომ ორთქლისგან მიღებული წყლის მოცულობა გაცილებით ნაკლებია ჰაერის მოცულობაზე.",
    options: ["$6$", "$5$", "$4$", "$10$", "$8$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $V=12$ ლ, $\\varphi=80\\%$, კონდენსირდება $37{,}5\\%$<br><strong>საძიებელია:</strong> $V'$<br><br>ორთქლის მასა: $0{,}8\\rho_{\\text{ნ}}\\cdot12$. კონდენსაციის შემდეგ ორთქლი ნაჯერია და დარჩენილია $62{,}5\\%$:<br><br>$\\rho_{\\text{ნ}}V'=0{,}625\\cdot0{,}8\\cdot12\\rho_{\\text{ნ}}=6\\rho_{\\text{ნ}}$, $V'=6$ ლ.<br><br><strong>პასუხი:</strong> ა) $6$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-11/images/2025-26-q4-3.webp",
    question: "ღამით ჰაერის ტემპერატურა $22^\\circ$C-დან $8^\\circ$C-მდე დაეცა. რამდენი პროცენტი იყო ჰაერის საწყისი ფარდობითი ტენიანობა, თუ დილით ყოველი კუბური მეტრი ჰაერიდან ნამის სახით $6{,}25$ გ წყალი იყო გამოყოფილი? (იხ. სურ. 3)",
    options: ["$80$", "$50$", "$54$", "$24$", "$75$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $22\\to8^\\circ$C, ნამი $6{,}25$ გ/მ$^3$; $\\rho_{\\text{ნ}}(22)=19{,}4$, $\\rho_{\\text{ნ}}(8)=8{,}3$ გ/მ$^3$<br><strong>საძიებელია:</strong> $\\varphi_0$<br><br>დილით ორთქლი ნაჯერია: $8{,}3$ გ/მ$^3$. თავიდან იყო $8{,}3+6{,}25=14{,}55$ გ/მ$^3$.<br><br>$\\varphi_0=\\frac{14{,}55}{19{,}4}=0{,}75=75\\%$.<br><br><strong>პასუხი:</strong> ე) $75$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 1,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "$0{,}4$ მმ დიამეტრის კაპილარულ მილში $800$ კგ/მ$^3$ სიმკვრივის სრულად დამასველებელმა სითხემ ვერტიკალურად ზევით $3$ სმ-ით აიწია. რამდენი მნ/მ-ის ტოლია მისი ზედაპირული დაჭიმულობის კოეფიციენტი? $g = 10$ მ/წმ$^2$.",
    options: ["$3$", "$5$", "$54$", "$24$", "$75$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $d=0{,}4$ მმ, $\\rho=800$ კგ/მ$^3$, $h=3$ სმ<br><strong>საძიებელია:</strong> $\\sigma$<br><br>$h=\\frac{2\\sigma}{\\rho gr}$: $\\sigma=\\frac{\\rho ghr}{2}=\\frac{800\\cdot10\\cdot0{,}03\\cdot2\\cdot10^{-4}}{2}=0{,}024$ ნ/მ $=24$ მნ/მ.<br><br><strong>პასუხი:</strong> დ) $24$",
    tags: [],
    area: "thermal",
    topics: ["capillarity","surface-tension"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "რა ენერგია გამოიყოფა $r$ რადიუსიანი $27$ ერთნაირი წვეთის ერთ წვეთად შერწყმისას? ზედაპირული დაჭიმულობის კოეფიციენტი $\\sigma$ ცნობილია.",
    options: ["$81\\pi\\sigma r^2$", "$36\\pi\\sigma r^2$", "$45\\pi\\sigma r^2$", "$54\\pi\\sigma r^2$", "$72\\pi\\sigma r^2$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $27$ წვეთი რადიუსით $r$, $\\sigma$<br><strong>საძიებელია:</strong> $E$<br><br>მოცულობა ინახება: $R^3=27r^3$, $R=3r$.<br><br>ზედაპირი: $27\\cdot4\\pi r^2-4\\pi\\cdot9r^2=72\\pi r^2$-ით შემცირდა. $E=\\sigma\\Delta S=72\\pi\\sigma r^2$.<br><br><strong>პასუხი:</strong> ე) $72\\pi\\sigma r^2$",
    tags: [],
    area: "thermal",
    topics: ["surface-tension"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    image: "physics-quizzes/class-11/images/2025-26-q4-4.webp",
    question: "იუნგის ცდაში ტიხარს ანათებენ $\\lambda$ ტალღის სიგრძის მონოქრომატული სინათლით. ტიხარში ღრეჩოებს შორის მანძილი $d$-ს ტოლია, ხოლო ეკრანამდე მანძილი კი — $L$ ($L \\gg d$). იპოვეთ დაშორება ეკრანზე ცენტრალური მაქსიმუმის სხვადასხვა მხარეს მდებარე მეორე მაქსიმუმის და მეორე მინიმუმის წერტილებს შორის.",
    options: ["$3\\lambda d/(2L)$", "$5\\lambda d/(2L)$", "$\\lambda d/(2L)$", "$7\\lambda L/(2d)$", "$5\\lambda L/(2d)$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\lambda$, $d$, $L$<br><strong>საძიებელია:</strong> მანძილი<br><br>მაქსიმუმები: $x=\\frac{k\\lambda L}{d}$; მინიმუმები: $x=\\left(k+\\frac12\\right)\\frac{\\lambda L}{d}$.<br><br>მეორე მაქსიმუმი: $\\frac{2\\lambda L}{d}$; მეორე მინიმუმი მეორე მხარეს: $\\frac{1{,}5\\lambda L}{d}$.<br><br>მანძილი: $\\frac{3{,}5\\lambda L}{d}=\\frac{7\\lambda L}{2d}$.<br><br><strong>პასუხი:</strong> დ) $7\\lambda L/(2d)$",
    tags: [],
    area: "optics",
    topics: ["interference"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "ბორის მოდელის თანახმად წყალბადის ატომში ელექტრონის პირველი ენერგეტიკული დონის ენერგია (სრული ენერგია) $-13{,}6$ ევ-ია. რამდენი ევ-ია ელექტრონის კინეტიკური ენერგია პირველ ენერგეტიკულ დონეზე?",
    options: ["$13{,}6$", "$27{,}2$", "$3{,}4$", "$1{,}7$", "$0{,}85$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $E_1=-13{,}6$ ევ<br><strong>საძიებელია:</strong> $E_k$<br><br>კულონური მიზიდვისას წრიულ ორბიტაზე $E_p=-2E_k$, ამიტომ $E=E_k+E_p=-E_k$.<br><br>$E_k=13{,}6$ ევ.<br><br><strong>პასუხი:</strong> ა) $13{,}6$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "წყალბადის ატომში ელექტრონი მე-$5$ ენერგეტიკულ ორბიტაზეა. რამდენი <strong>განსხვავებული</strong> სიხშირის მქონე ფოტონის გამოსხივებაა მოსალოდნელი, თუ ელექტრონი პირველ (ძირითად) ენერგეტიკულ დონეზე ყველა შესაძლო გზით გადავა? (ენერგეტიკული დონის ყოველი ცვლილებისას მხოლოდ ერთი ფოტონი სხივდება)",
    options: ["$7$", "$8$", "$9$", "$10$", "$11$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $n=5\\to1$<br><strong>საძიებელია:</strong> სიხშირეების რაოდენობა<br><br>ნებისმიერი ორი დონე ($1$–$5$) ერთ გადასვლას იძლევა: $C_5^2=\\frac{5\\cdot4}{2}=10$.<br><br><strong>პასუხი:</strong> დ) $10$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "წყალბადის ატომის ენერგია ნებისმიერ სტაციონალურ მდგომარეობაში $E_n = -R/n^2 = -13{,}6/n^2$ ევ-ს ტოლია ($n = 1; 2; 3 \\ldots$). წყალბადის ატომი მე-$2$ ენერგეტიკულ მდგომარეობაშია. რომელ ენერგეტიკულ მდგომარეობაში გადავა ატომი, თუ იგი $2{,}55$ ევ ენერგიის კვანტს „ჩაყლაპავს“?",
    options: ["$2$", "$3$", "$4$", "$5$", "$10$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $n=2$, $\\varepsilon=2{,}55$ ევ<br><strong>საძიებელია:</strong> $n'$<br><br>$E_2=-3{,}4$ ევ. $-3{,}4+2{,}55=-0{,}85=-\\frac{13{,}6}{16}$ ევ: $n'=4$.<br><br><strong>პასუხი:</strong> გ) $4$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "რამდენი კგ·მ/წმ-ის ტოლია გამოსხივებული ფოტონის იმპულსი, როცა წყალბადის ატომი მე-$8$ ენერგეტიკული მდგომარეობიდან მე-$4$ მდგომარეობაში გადავა? $e = 1{,}6 \\cdot 10^{-19}$ კ; $c = 3 \\cdot 10^8$ მ/წმ.",
    options: ["$1{,}7 \\cdot 10^{-27}$", "$5{,}1 \\cdot 10^{-27}$", "$8{,}5 \\cdot 10^{-27}$", "$6{,}8 \\cdot 10^{-27}$", "$3{,}4 \\cdot 10^{-28}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $n=8\\to4$<br><strong>საძიებელია:</strong> $p$<br><br>$\\varepsilon=13{,}6\\left(\\frac1{16}-\\frac1{64}\\right)=13{,}6\\cdot\\frac{3}{64}=0{,}6375$ ევ $\\approx1{,}02\\cdot10^{-19}$ ჯ.<br><br>$p=\\frac{\\varepsilon}{c}=\\frac{1{,}02\\cdot10^{-19}}{3\\cdot10^8}=3{,}4\\cdot10^{-28}$ კგ·მ/წმ.<br><br><strong>პასუხი:</strong> ე) $3{,}4 \\cdot 10^{-28}$",
    tags: [],
    area: "modern",
    topics: ["bohr","light-pressure"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "რამდენი ევ-ის ტოლია ელექტრონის ბირთვთან <strong>ელექტრული ურთიერთქმედების პოტენციალური</strong> ენერგია მე-$4$ ენერგეტიკულ დონეზე მოძრაობისას, თუ წყალბადის ატომის ენერგია ნებისმიერ სტაციონალურ მდგომარეობაში $E_n = -R/n^2 = -13{,}6/n^2$ ევ-ს ტოლია ($n = 1; 2; 3 \\ldots$)?",
    options: ["$-1{,}7$", "$-0{,}85$", "$1{,}7$", "$0{,}85$", "$-3{,}4$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $n=4$<br><strong>საძიებელია:</strong> $E_p$<br><br>$E_4=-\\frac{13{,}6}{16}=-0{,}85$ ევ. $E_p=2E=-1{,}7$ ევ (რადგან $E=-E_k$ და $E_p=-2E_k$).<br><br><strong>პასუხი:</strong> ა) $-1{,}7$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "ალფა და ბეტა (ელექტრონი) დაშლის შედეგად ურანის $^{238}_{92}\\mathrm{U}$ ბირთვი გარდაიქმნა ტყვიის $^{206}_{82}\\mathrm{Pb}$ ბირთვად. განსაზღვრეთ ალფა და ბეტა (ელექტრონი) დაშლების რიცხვების ჯამი.",
    options: ["$8$", "$6$", "$10$", "$14$", "$5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $^{238}_{92}$U $\\to$ $^{206}_{82}$Pb<br><strong>საძიებელია:</strong> $N_\\alpha+N_\\beta$<br><br>მასური რიცხვი მხოლოდ $\\alpha$-დაშლით იცვლება: $N_\\alpha=\\frac{238-206}{4}=8$.<br><br>მუხტი: $92-2\\cdot8+N_\\beta=82$, $N_\\beta=6$. ჯამი $14$.<br><br><strong>პასუხი:</strong> დ) $14$",
    tags: [],
    area: "modern",
    topics: ["radioactivity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "პოლონიუმის ბირთვი ($^{210}_{84}\\mathrm{Po}$) $5$ ალფა და $2$ ბეტა (ელექტრონი) დაშლის შედეგად გარდაიქმნა ოსმიუმის ($^{?}_{?}\\mathrm{Os}$) ბირთვად. ქვემოთ ჩამოთვლილთაგან რომელშია წარმოდგენილი ოსმიუმის ბირთვი მართებულად?",
    options: ["$^{200}_{76}\\mathrm{Os}$", "$^{190}_{78}\\mathrm{Os}$", "$^{190}_{76}\\mathrm{Os}$", "$^{190}_{82}\\mathrm{Os}$", "$^{192}_{76}\\mathrm{Os}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $^{210}_{84}$Po, $5\\alpha$, $2\\beta$<br><strong>საძიებელია:</strong> Os<br><br>$A=210-5\\cdot4=190$, $Z=84-5\\cdot2+2=76$: $^{190}_{76}$Os.<br><br><strong>პასუხი:</strong> გ) $^{190}_{76}\\mathrm{Os}$",
    tags: [],
    area: "modern",
    topics: ["radioactivity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "$X$ რადიოაქტიური პრეპარატის ნახევრადდაშლის პერიოდი $9$ წუთია. მას დროის გარკვეული მუდმივი ინტერვალებით იკვლევენ. თითოეულ ინტერვალში დაშლილი ბირთვების რაოდენობა $63$-ჯერ მეტია დაუშლელთან შედარებით. რამდენი წუთის ტოლია დროის ეს ინტერვალები?",
    options: ["$8$", "$54$", "$7{,}425$", "$14{,}85$", "$6$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $T_{1/2}=9$ წთ, დაშლილი : დაუშლელი $=63$<br><strong>საძიებელია:</strong> $\\Delta t$<br><br>ყოველი ინტერვალის ბოლოს რჩება $\\frac{1}{64}=2^{-6}$ ბირთვებისა — $6$ ნახევრადდაშლის პერიოდი.<br><br>$\\Delta t=6\\cdot9=54$ წთ.<br><br><strong>პასუხი:</strong> ბ) $54$",
    tags: [],
    area: "modern",
    topics: ["half-life"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "მოცემულია რკინის $^{56}_{26}\\mathrm{Fe}$ ბირთვის ბმის ენერგია — $E$, პროტონის მასა — $m_p$ და ნეიტრონის მასა — $m_n$. ამ მონაცემებით განსაზღვრეთ $^{56}_{26}\\mathrm{Fe}$ ბირთვის მასა.",
    options: ["$26m_p + 56m_n - E/c^2$", "$26m_p + 30m_n - E/c^2$", "$30m_p + 26m_n - E/c^2$", "$30m_p + 56m_n - E/c^2$", "$26m_p + 30m_n + E/c^2$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $^{56}_{26}$Fe, $E$, $m_p$, $m_n$<br><strong>საძიებელია:</strong> $M$<br><br>ბირთვში $26$ პროტონი და $30$ ნეიტრონია. ბმის ენერგია მასის დეფექტს შეესაბამება: $M=26m_p+30m_n-\\frac{E}{c^2}$.<br><br><strong>პასუხი:</strong> ბ) $26m_p + 30m_n - E/c^2$",
    tags: [],
    area: "modern",
    topics: ["binding-energy","nucleus"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "ნახშირბადის ბირთვის $^{12}_{6}\\mathrm{C}$ ბმის ენერგია $89{,}1$ მგევ-ის ტოლია. რამდენი მგევ-ის ტოლია მისი ბმის კუთრი ენერგია?",
    options: ["$74{,}25$", "$9{,}315$", "$7{,}425$", "$14{,}85$", "$54$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $E=89{,}1$ მგევ, $A=12$<br><strong>საძიებელია:</strong> $\\varepsilon$<br><br>$\\varepsilon=\\frac EA=\\frac{89{,}1}{12}=7{,}425$ მგევ/ნუკლონი.<br><br><strong>პასუხი:</strong> გ) $7{,}425$",
    tags: [],
    area: "modern",
    topics: ["binding-energy"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "ცნობილია, რომ $1$ მაე (მასის ატომური ერთეული) $931{,}5$ მგევ ენერგიის ეკვივალენტურია. რამდენი მგევ ენერგიაა საჭირო აზოტის $^{14}_{7}\\mathrm{N}$ ბირთვიდან ნეიტრონის ამოსაგდებად? ჩათვალეთ, რომ $^{14}_{7}\\mathrm{N}$ ბირთვის მასაა $14{,}003$ მაე, $^{13}_{7}\\mathrm{N}$ ბირთვის მასა — $13{,}005$ მაე და ნეიტრონის მასა $m_n = 1{,}008$ მაე.",
    options: ["$9{,}315$", "$18{,}63$", "$0{,}9315$", "$10{,}5$", "$7{,}425$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $M(^{14}\\text{N})=14{,}003$, $M(^{13}\\text{N})=13{,}005$, $m_n=1{,}008$ მაე<br><strong>საძიებელია:</strong> $E$<br><br>$\\Delta m=13{,}005+1{,}008-14{,}003=0{,}010$ მაე.<br><br>$E=0{,}01\\cdot931{,}5=9{,}315$ მგევ.<br><br><strong>პასუხი:</strong> ა) $9{,}315$",
    tags: [],
    area: "modern",
    topics: ["binding-energy"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "დამაგრებული ოქროს ბირთვიდან ($^{197}_{79}\\mathrm{Au}$) ძალიან დიდი მანძილით დაშორებული $m$ მასის ალფა ნაწილაკი $v$ სიჩქარით იწყებს მოძრაობას ბირთვის ცენტრისკენ. რა მინიმალურ მანძილზე მიუახლოვდება ალფა ნაწილაკი ოქროს ბირთვს? ელემენტარული $e$ მუხტი და ელექტრული $k$ მუდმივა ცნობილია.",
    options: ["$79ke^2/(mv^2)$", "$158ke^2/(mv^2)$", "$118ke^2/(mv^2)$", "$197ke^2/(mv^2)$", "$316ke^2/(mv^2)$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $^{197}_{79}$Au, $\\alpha$: $m$, $v$<br><strong>საძიებელია:</strong> $r_{\\min}$<br><br>ბირთვი დამაგრებულია, ნაწილაკი პირდაპირ მისკენ მოძრაობს — უახლოეს წერტილში ჩერდება. მთელი კინეტიკური ენერგია კულონურ ენერგიად იქცევა:<br><br>$\\frac{mv^2}{2}=\\frac{k\\cdot79e\\cdot2e}{r}$, $r=\\frac{316ke^2}{mv^2}$.<br><br><strong>პასუხი:</strong> ე) $316ke^2/(mv^2)$",
    tags: [],
    area: "modern",
    topics: ["nucleus","bohr"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  }
];
