const quizData = [

  // 1
  {
    question: "ორ კოჰერენტულ სინათლის წყაროს შორის მანძილი $2\\,\\text{მმ}$-ია, ხოლო სინათლის წყაროებიდან იმ ეკრანამდე მანძილი სადაც ინტერფერენციული სურათი მიიღება $6\\,\\text{მ}$. ცენტრალური მაქსიმუმის წერტილის ერთ მხარეს მდებარე მესამე და მეხუთე მაქსიმუმებს შორის მანძილი არის $3\\,\\text{მმ}$. განსაზღვრეთ სინათლეების ტალღის სიგრძე.",
    options: ["$200\\,\\text{ნმ}$", "$300\\,\\text{ნმ}$", "$400\\,\\text{ნმ}$", "$500\\,\\text{ნმ}$", "$600\\,\\text{ნმ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $d=2$ მმ, $L=6$ მ, $x_5-x_3=3$ მმ<br><strong>საძიებელია:</strong> $\\lambda$<br><br>მეზობელ მაქსიმუმებს შორის მანძილი: $\\Delta x=\\frac{\\lambda L}{d}$. მესამიდან მეხუთემდე $2\\Delta x=3$ მმ, $\\Delta x=1{,}5$ მმ.<br><br>$\\lambda=\\frac{\\Delta x\\,d}{L}=\\frac{1{,}5\\cdot10^{-3}\\cdot2\\cdot10^{-3}}{6}=5\\cdot10^{-7}$ მ $=500$ ნმ.<br><br><strong>პასუხი:</strong> დ) $500$ ნმ",
    tags: [],
    area: "optics",
    topics: ["interference"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 2
  {
    question: "წყალბადის ატომში ელექტრონის მეორე ორბიტის რადიუსი არის $R$. რისი ტოლია პირველი (ძირითადი) ორბიტის რადიუსი?",
    options: ["$0{,}25R$", "$0{,}5R$", "$2R$", "$4R$", "$8R$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $r_2=R$<br><strong>საძიებელია:</strong> $r_1$<br><br>ბორის თეორიაში $r_n=n^2r_1$: $r_1=\\frac{r_2}{4}=0{,}25R$.<br><br><strong>პასუხი:</strong> ა) $0{,}25R$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // 3
  {
    question: "განსაზღვრეთ წყალბადის ატომის მიერ შთანთქმული ფოტონის მინიმალური იმპულსი, თუ ამის შედეგად ატომში ელექტრონი მეორე ორბიტიდან მეოთხეზე გადავიდა. ცნობილია, რომ წყალბადის ატომის ენერგია პირველ (ძირითად) ენერგეტიკულ მდგომარეობაში $(-13{,}6)\\,\\text{ევ}$-ია.",
    options: ["$3{,}4\\cdot10^{-27}\\,\\text{კგ}\\cdot\\text{მ/წმ}$", "$3{,}4\\cdot10^{-28}\\,\\text{კგ}\\cdot\\text{მ/წმ}$", "$6{,}8\\cdot10^{-28}\\,\\text{კგ}\\cdot\\text{მ/წმ}$", "$13{,}6\\cdot10^{-28}\\,\\text{კგ}\\cdot\\text{მ/წმ}$", "$27{,}2\\cdot10^{-28}\\,\\text{კგ}\\cdot\\text{მ/წმ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $E_1=-13{,}6$ ევ, $2\\to4$<br><strong>საძიებელია:</strong> ფოტონის იმპულსი $p$<br><br>$E_n=\\frac{E_1}{n^2}$: $\\Delta E=13{,}6\\left(\\frac14-\\frac1{16}\\right)=2{,}55$ ევ $=2{,}55\\cdot1{,}6\\cdot10^{-19}=4{,}08\\cdot10^{-19}$ ჯ.<br><br>$p=\\frac{\\Delta E}{c}=\\frac{4{,}08\\cdot10^{-19}}{3\\cdot10^8}=1{,}36\\cdot10^{-27}=13{,}6\\cdot10^{-28}$ კგ·მ/წმ.<br><br><strong>პასუხი:</strong> დ) $13{,}6\\cdot10^{-28}$ კგ·მ/წმ",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 4
  {
    question: "წყალბადის ატომის მეორე ენერგეტიკული დონის ენერგია არის $E$. განსაზღვრეთ ელექტრონის და ბირთვის ურთიერთქმედების პოტენციური ენერგია პირველ ენერგეტიკულ დონეზე ყოფნისას.",
    options: ["$-0{,}5E$", "$-E$", "$2E$", "$-4E$", "$8E$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $E_2=E$<br><strong>საძიებელია:</strong> $U_1$<br><br>$E_n=\\frac{E_1}{n^2}$, ამიტომ $E_1=4E$.<br><br>კულონის ველში წრიულ ორბიტაზე $E_k=-\\frac U2$, სრული ენერგია $E_1=\\frac{U_1}{2}$.<br><br>$U_1=2E_1=8E$ (უარყოფითია, რადგან $E<0$).<br><br><strong>პასუხი:</strong> ე) $8E$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 5
  {
    question: "წყალბადის ატომში ელექტრონი იმყოფება მეოთხე ენერგეტიკულ დონეზე. განსაზღვრეთ რამდენი განსხვავებული ტალღის სიგრძის მქონე ფოტონის გამოსხივებაა მოსალოდნელი ამ ატომისგან თუ იგი საბოლოოდ პირველ (ძირითად) ენერგეტიკულ დონეზე ყველა შესაძლო გზით გადავა? ჩათვალეთ, რომ ელექტრონის ენერგეტიკული დონის ერთი ცვლილებისას მხოლოდ ერთი ფოტონი სხივდება.",
    options: ["$7$", "$6$", "$5$", "$4$", "$3$"],
    correct: 1,
    solution: "ყოველი გადასვლა ორ დონეს შორის თავის ტალღის სიგრძეს იძლევა. ოთხი დონიდან შესაძლო წყვილები: $4\\to3$, $4\\to2$, $4\\to1$, $3\\to2$, $3\\to1$, $2\\to1$.<br><br>სულ $\\frac{4\\cdot3}{2}=6$.<br><br><strong>პასუხი:</strong> ბ) $6$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // 6
  {
    question: "წყალბადის ატომში ელექტრონის ბირთვთან ურთიერთქმედების პოტენციური ენერგია ძირითად მდგომარეობაში $E$-ს ტოლია. მინიმუმ რა ენერგიის ფოტონი უნდა შთანთქოს ატომმა, რომ ელექტრონი მოწყდეს ატომის ბირთვს?",
    options: ["$-2E$", "$-E$", "$-0{,}5E$", "$0{,}5E$", "$2E$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $U_1=E$<br><strong>საძიებელია:</strong> იონიზაციის ენერგია<br><br>ძირითად მდგომარეობაში სრული ენერგია $E_1=\\frac{U_1}{2}=\\frac E2$ (უარყოფითი).<br><br>ელექტრონის მოსაწყვეტად ენერგია ნულამდე უნდა გაიზარდოს: $W=-\\frac E2=-0{,}5E$.<br><br><strong>პასუხი:</strong> გ) $-0{,}5E$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 7
  {
    question: "ლითონზე დაცემული სინათლის სიხშირე $3$-ჯერ აღემატება ამ ლითონისთვის ფოტოეფექტის წითელი საზღვრის შესაბამის სიხშირეს. განსაზღვრეთ რამდენჯერ მეტია ამოტყორცნილი ელექტრონების კინეტიკური ენერგია ლითონიდან ელექტრონების გამოსვლის მუშაობაზე.",
    options: ["$1{,}5$-ჯერ", "$2$-ჯერ", "$2{,}5$-ჯერ", "$3$-ჯერ", "$4$-ჯერ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\nu=3\\nu_0$<br><strong>საძიებელია:</strong> $\\frac{E_k}{A}$<br><br>$h\\nu_0=A$, $h\\nu=3A=A+E_k$, $E_k=2A$ — $2$-ჯერ.<br><br><strong>პასუხი:</strong> ბ) $2$-ჯერ",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 8
  {
    question: "მოცემულია $E$ ენერგიის ელექტრომაგნიტური გამოსხივება. განსაზღვრეთ, რამდენი ფოტონის ექვივალენტურია ეს გამოსხივება, თუ ამ ფოტონების შესაბამისი ტალღის სიგრძეა $\\lambda$, სინათლის სიჩქარე ვაკუუმში $c$, პლანკის მუდმივა $h$.",
    options: ["$\\dfrac{\\lambda}{hcE}$", "$\\dfrac{\\lambda c}{Eh}$", "$\\dfrac{Ech}{\\lambda}$", "$\\dfrac{E\\lambda}{hc}$", "$\\dfrac{E\\lambda c}{h}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $E$, $\\lambda$<br><strong>საძიებელია:</strong> ფოტონების რაოდენობა $N$<br><br>ერთი ფოტონის ენერგია: $\\frac{hc}{\\lambda}$. $N=\\frac{E\\lambda}{hc}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{E\\lambda}{hc}$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 9
  {
    question: "როდესაც ლითონზე ეცემა $f_1$ სიხშირის სინათლე მაშინ ლითონიდან ამოტყორცნილი ელექტრონის კინეტიკური ენერგია არის $E_1$, ხოლო როდესაც იგივე ლითონს ეცემა $f_2$ სიხშირის სინათლე, მაშინ კი $E_2$. მოცემული სიდიდეებით გამოსახეთ ლითონიდან ელექტრონის გამოსვლის მუშაობა.",
    options: ["$\\dfrac{E_1f_2-E_2f_1}{f_1-f_2}$", "$\\dfrac{E_1f_1-E_2f_2}{f_1-f_2}$", "$\\dfrac{2E_1f_1-E_2f_2}{f_1-f_2}$", "$\\dfrac{E_1f_1-2E_2f_2}{f_1-f_2}$", "$\\dfrac{E_1f_1+E_2f_2}{f_1-f_2}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $f_1\\to E_1$, $f_2\\to E_2$<br><strong>საძიებელია:</strong> გამოსვლის მუშაობა $A$<br><br>$hf_1=A+E_1$, $hf_2=A+E_2$. გამოვაკლოთ: $h=\\frac{E_1-E_2}{f_1-f_2}$.<br><br>$A=hf_1-E_1=\\frac{f_1(E_1-E_2)-E_1(f_1-f_2)}{f_1-f_2}=\\frac{E_1f_2-E_2f_1}{f_1-f_2}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{E_1f_2-E_2f_1}{f_1-f_2}$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 10
  {
    question: "განსაზღვრეთ რომელი $Y$ ბირთვი მიიღება $^{223}_{88}X$ ბირთვის $3$ ალფა და $4$ ბეტა (ელექტრონებით) დაშლის შედეგად.",
    options: ["$^{215}_{82}Y$", "$^{211}_{78}Y$", "$^{211}_{86}Y$", "$^{215}_{86}Y$", "$^{207}_{83}Y$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $^{223}_{88}X$, $3\\alpha$, $4\\beta^-$<br><strong>საძიებელია:</strong> $Y$<br><br>ალფა-დაშლა: $A-4$, $Z-2$; ბეტა-დაშლა: $A$ არ იცვლება, $Z+1$.<br><br>$A=223-12=211$, $Z=88-6+4=86$: $^{211}_{86}Y$.<br><br><strong>პასუხი:</strong> გ) $^{211}_{86}Y$",
    tags: [],
    area: "modern",
    topics: ["radioactivity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 11
  {
    question: "რისი ტოლია $X$ ბირთვის მასური რიცხვი ურანის გახლეჩის რეაქციაში: $^{235}_{92}U + ^1_0n \\rightarrow ^{141}_{56}Ba + X + 3^1_0n$ ?",
    options: ["$92$", "$33$", "$46$", "$11$", "$95$"],
    correct: 0,
    solution: "<strong>საძიებელია:</strong> $X$-ის მასური რიცხვი<br><br>მასური რიცხვი ინახება: $235+1=141+A+3$, $A=92$.<br><br><strong>პასუხი:</strong> ა) $92$",
    tags: [],
    area: "modern",
    topics: ["nucleus"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 12
  {
    question: "რადიოაქტიური დაშლის დროს გამოსხივდა $2n$ ცალი ალფა ნაწილაკი და $3n$ ცალი ბეტა (ელექტრონი) ნაწილაკი. რამდენით შემცირდა ბირთვის მუხტის მაჩვენებელი რიცხვი.",
    options: ["$7n$-ით", "$5n$-ით", "$8n$-ით", "$4n$-ით", "$n$-ით"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $2n$ ალფა, $3n$ ბეტა<br><strong>საძიებელია:</strong> $Delta Z$<br><br>$\\Delta Z=-2\\cdot2n+3n=-n$ — $n$-ით შემცირდა.<br><br><strong>პასუხი:</strong> ე) $n$-ით",
    tags: [],
    area: "modern",
    topics: ["radioactivity"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 13
  {
    warning:"ყველა პასუხი ჩათვლილია",
    question: "რისი ტოლია ნეიტრონის ბმის ენერგია $m_1$ მასის $^a_bX$ ბირთვში, თუ მისგან ნეიტრონის ამოგდების შემდეგ მივიღეთ $m_2$ მასის $^{a-1}_bX$ ბირთვი. ნეიტრონის მასა აღვნიშნოთ $m_n$-ით. სინათლის სიჩქარე კი $c$-თი. ბირთვების და ნეიტრონის კინეტიკური ენერგიები ნულის ტოლად ჩათვალეთ.",
    options: ["$(m_n + m_2 + m_1)c^2$", "$(m_n - m_2 - m_1)c^2$", "$(m_1 + m_2 - m_n)c^2$", "$(m_n + m_2 - m_1)c^2$", "$(m_1 - m_2 - m_n)c^2$"],
    correct: 3,
    solution: "<strong>საძიებელია:</strong> ნეიტრონის ბმის ენერგია<br><br>ნეიტრონის მოსაწყვეტად საჭირო ენერგია მასების სხვაობით განისაზღვრება: $E=(m_2+m_n-m_1)c^2$.<br><br><strong>პასუხი:</strong> დ) $(m_n+m_2-m_1)c^2$",
    tags: [],
    area: "modern",
    topics: ["binding-energy"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 14
  {
    question: "რეაქციის შედეგად გამოსხივდა $10^{-9}\\,\\text{სმ}$ ტალღის სიგრძის მქონე სამი ფოტონი. გამოსახეთ გამოსხივებული ენერგია პლანკის მუდმივა $h$-ით. სინათლის სიჩქარე $C=3\\cdot10^8\\,\\text{მ/წმ}$",
    options: ["$9h\\cdot10^{19}\\,\\text{ჯ}$", "$9h\\cdot10^{15}\\,\\text{ჯ}$", "$10h\\cdot10^{18}\\,\\text{ჯ}$", "$19h\\cdot10^{17}\\,\\text{ჯ}$", "$11h\\cdot10^{19}\\,\\text{ჯ}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\lambda=10^{-9}$ სმ $=10^{-11}$ მ, $N=3$<br><strong>საძიებელია:</strong> $E$<br><br>$E=3\\frac{hc}{\\lambda}=3h\\cdot\\frac{3\\cdot10^8}{10^{-11}}=9h\\cdot10^{19}$ ჯ.<br><br><strong>პასუხი:</strong> ა) $9h\\cdot10^{19}$ ჯ",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 15
  {
    question: "ცნობილია რომ $^9_4X$ ბირთვის ბმის ენერგია არის $E$. პროტონის მასა $m_p$, ნეიტრონის მასა $m_n$. განსაზღვრეთ $^9_4X$ ბირთვის მასა.",
    options: ["$4m_p + 5m_n - \\dfrac{E}{c^2}$", "$4m_p + 9m_n - \\dfrac{E}{c^2}$", "$5m_p + 9m_n - \\dfrac{E}{c^2}$", "$5m_p + 4m_n - \\dfrac{E}{c^2}$", "$5m_p + 9m_n + \\dfrac{E}{c^2}$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $^9_4X$, ბმის ენერგია $E$<br><strong>საძიებელია:</strong> $M$<br><br>$4$ პროტონი და $9-4=5$ ნეიტრონი. ბმის ენერგია: $E=(4m_p+5m_n-M)c^2$.<br><br>$M=4m_p+5m_n-\\frac{E}{c^2}$.<br><br><strong>პასუხი:</strong> ა) $4m_p+5m_n-\\frac{E}{c^2}$",
    tags: [],
    area: "modern",
    topics: ["binding-energy"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 16
  {
    question: "ბირთვის ბმის ენერგია $E$-ს ტოლია, ბირთვის მასა არის $M$, მისი პროტონების მასათა ჯამი არის $m_1$, ამავე ბირთვის ნეიტრონების მასათა ჯამი კი $m_2$, მასის დეფექტი აღვნიშნოთ $\\Delta M$-ით. ჩამოთვლილთაგან რომელია სწორი ფორმულა (ფორმულები) <br><br> I $\\Delta M = m_1 + m_2 - M$ II $\\Delta M = \\dfrac{E}{c^2}$ III $\\Delta M = \\dfrac{E}{c^2} - M$",
    options: ["მხოლოდ $I$", "მხოლოდ $II$", "მხოლოდ $III$", "$I$ და $II$", "$I$ და $III$"],
    correct: 3,
    solution: "მასის დეფექტი: ნუკლონების მასების ჯამს გამოკლებული ბირთვის მასა — I სწორია. ბმის ენერგია $E=\\Delta Mc^2$ — II სწორია. III არასწორია.<br><br><strong>პასუხი:</strong> დ) $I$ და $II$",
    tags: [],
    area: "modern",
    topics: ["binding-energy"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // 17
  {
    question: "მოცემული გვაქვს კარნოს ციკლით მომუშავე ორი სითბური ძრავა. ცნობილია რომ ორივე ძრავას მაცივრის ტემპერატურები ერთმანეთის ტოლია, ხოლო სახურებლის ტემპერატურა მეორე ძრავას ორჯერ მეტი აქვს პირველთან შედარებით. განსაზღვრეთ პირველი ძრავას სახურებლის ტემპერატურის შეფარდება თავისივე მაცივრის ტემპერატურასთან, თუ პირველი ძრავას მქკ ისე შეეფარდება მეორე ძრავას მქკ-ს როგორც $\\dfrac{4}{5}$.",
    options: ["$\\dfrac{5}{3}$", "$\\dfrac{3}{2}$", "$\\dfrac{5}{2}$", "$3$", "$2$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $T_{\\text{ს}2}=2T_{\\text{ს}1}$, $T_{\\text{მ}}$ ერთნაირი, $\\frac{\\eta_1}{\\eta_2}=\\frac45$<br><strong>საძიებელია:</strong> $\\frac{T_{\\text{ს}1}}{T_{\\text{მ}}}$<br><br>$x=\\frac{T_{\\text{ს}1}}{T_{\\text{მ}}}$: $\\eta_1=1-\\frac1x$, $\\eta_2=1-\\frac{1}{2x}$.<br><br>$5\\left(1-\\frac1x\\right)=4\\left(1-\\frac1{2x}\\right)$, $1=\\frac3x$, $x=3$.<br><br><strong>პასუხი:</strong> დ) $3$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 18
  {
    question: "სითბური ძრავას მარგი ქმედების კოეფიციენტი არის $40\\%$. რამდენი პროცენტით უნდა გაზარდონ სითბური ძრავას ყოველ ციკლში სახურებლის მხრიდან მუშა სხეულზე გადაცემული სითბოს რაოდენობა, რომ ძრავას მარგი ქმედების კოეფიციენტი $50\\%$ გახდეს? ჩათვალეთ, რომ ძრავას ყოველ ციკლში მუშა სხეულის მიერ მაცივარზე გადაცემული სითბოს რაოდენობა უცვლელი რჩება.",
    options: ["$60\\%$-ით", "$50\\%$-ით", "$40\\%$-ით", "$30\\%$-ით", "$20\\%$-ით"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\eta_1=0{,}4$, $\\eta_2=0{,}5$, $Q_2=\\text{const}$<br><strong>საძიებელია:</strong> $Q_1$-ის ზრდა %-ში<br><br>$Q_2=(1-\\eta)Q_1$: $0{,}6Q_1=0{,}5Q_1'$, $Q_1'=1{,}2Q_1$ — $20\\%$-ით.<br><br><strong>პასუხი:</strong> ე) $20\\%$-ით",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 19
  {
    image: "physics-quizzes/class-11/images/image21.webp",
    question: "ერთატომიან იდეალურ აირზე შესრულდა სურათზე გამოსახული $1-2-3-1$ ციკლური პროცესი. იპოვეთ ამ პროცესის მქკ.",
    options: ["$\\dfrac{1}{13}$", "$\\dfrac{3}{7}$", "$\\dfrac{3}{13}$", "$\\dfrac{5}{14}$", "$\\dfrac{3}{34}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> ერთატომიანი აირი; $1(V_0,2P_0)\\to2(V_0,5P_0)\\to3(2V_0,5P_0)\\to1$<br><strong>საძიებელია:</strong> $\\eta$<br><br>მუშაობა = სამკუთხედის ფართობი: $A=\\frac12\\cdot V_0\\cdot3P_0=1{,}5P_0V_0$.<br><br>$1\\to2$ (იზოქორა): $Q=\\frac32V_0\\cdot3P_0=4{,}5P_0V_0$. $2\\to3$ (იზობარა): $Q=\\frac52\\cdot5P_0\\cdot V_0=12{,}5P_0V_0$.<br><br>$3\\to1$ უბანზე აირი შეიკუმშება და ცივდება — მთელ უბანზე სითბოს გასცემს (ხაზის ყოველ მცირე ნაწილზე $\\Delta U<0$ და $A<0$).<br><br>მიღებული სითბო: $17P_0V_0$, $\\eta=\\frac{1{,}5}{17}=\\frac{3}{34}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{3}{34}$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines","first-law"],
    grade: 11,
    difficulty: 3,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },

  // 20
  {
    question: "ჰერმეტულად დახურულ ოთახში წყლის ორთქლის სიმკვრივე $12\\,\\text{გ/მ}^3$-ია. ფარდობითი ტენიანობაა $40\\%$. დამატებით რა მასის წყალი უნდა ავაორთქლოთ ოთახში რომ ჰაერი ორთქლით გაჯერდეს? ცნობილია, რომ ოთახს კუბის ფორმა აქვს, რომლის წიბოც $5\\,\\text{მეტრია}$. ტემპერატურა მუდმივია.",
    options: ["$1{,}5\\,\\text{კგ}$", "$2\\,\\text{კგ}$", "$0{,}75\\,\\text{კგ}$", "$2{,}25\\,\\text{კგ}$", "$0{,}9\\,\\text{კგ}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\rho=12$ გ/მ³, $\\varphi=40\\%$, $V=125$ მ³<br><strong>საძიებელია:</strong> დამატებითი წყლის მასა<br><br>გაჯერებული ორთქლის სიმკვრივე: $\\rho_{\\text{გ}}=\\frac{12}{0{,}4}=30$ გ/მ³.<br><br>$\\Delta m=(30-12)\\cdot125=2250$ გ $=2{,}25$ კგ.<br><br><strong>პასუხი:</strong> დ) $2{,}25$ კგ",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 21
  {
    question: "ჰერმეტულ ცილინდრულ ჭურჭელში დგუშის ქვეშ მოთავსებული ჰაერის ფარდობითი ტენიანობა $40\\%$-ია. ორთქლის რა ნაწილი იქცევა წყლად, თუ ჰაერის მოცულობას იზოთერმულად $3$-ჯერ შევამცირებთ? ორთქლისგან მიღებული წყლის მოცულობა ბევრად ნაკლებია ჭურჭლის მოცულობაზე",
    options: ["$\\dfrac{1}{12}$", "$\\dfrac{1}{15}$", "$\\dfrac{1}{9}$", "$\\dfrac{5}{12}$", "$\\dfrac{1}{6}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\varphi=40\\%$, $V\\to\\frac V3$, $T=\\text{const}$<br><strong>საძიებელია:</strong> კონდენსირებული წილი<br><br>$3$-ჯერ შეკუმშვისას ორთქლის სიმკვრივე $3$-ჯერ გაიზრდებოდა — $120\\%$ გამოვიდოდა. მაგრამ $100\\%$-ზე მეტი არ შეიძლება: ორთქლი გაჯერდება და ზედმეტი წყლად იქცევა.<br><br>დარჩა $\\frac{100}{120}$ ნაწილი, წყლად იქცა $\\frac{20}{120}=\\frac16$.<br><br><strong>პასუხი:</strong> ე) $\\frac{1}{6}$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 22
  {
    question: "რადიაქტიული პრეპარატი, რომლის ნახევარდაშლის პერიოდი $3$ წელია განიცდის დაშლებს. (თავდაპირველად, დაკვირვების დაწყების მომენტისთვის ბირთვების რაოდენობა საკმარისად დიდია).რამდენი წელში დაიშლება საწყისი ბირთვების რაოდენობის $\\dfrac{31}{32}$ ნაწილი?",
    options: ["$15$ წ", "$12$ წ", "$9$ წ", "$6$ წ", "$21$ წ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $T=3$ წელი, დაიშალა $\\frac{31}{32}$<br><strong>საძიებელია:</strong> $t$<br><br>დარჩა $\\frac1{32}=2^{-5}$ — $5$ ნახევარდაშლის პერიოდი: $t=15$ წელი.<br><br><strong>პასუხი:</strong> ა) $15$ წ",
    tags: [],
    area: "modern",
    topics: ["half-life"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 23
  {
    question: "რადიოაქტიური ნივთიერების ბირთვების რა ნაწილი დაიშლება $t=1{,}5\\cdot T$ დროის განმავლობაში? $T$-ნივთიერების ნახევარდაშლის პერიოდია",
    options: ["$1-\\dfrac{\\sqrt{2}}{2}$", "$\\dfrac{3}{4}$", "$\\dfrac{5}{8}$", "$1-\\dfrac{\\sqrt{2}}{2}$", "$1-\\dfrac{\\sqrt{2}}{4}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $t=1{,}5T$<br><strong>საძიებელია:</strong> დაშლილი წილი<br><br>დარჩენილი: $2^{-1{,}5}=\\frac{1}{2\\sqrt2}=\\frac{\\sqrt2}{4}$.<br><br>დაიშალა: $1-\\frac{\\sqrt2}{4}$.<br><br><strong>პასუხი:</strong> ე) $1-\\frac{\\sqrt{2}}{4}$",
    tags: [],
    area: "modern",
    topics: ["half-life"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // 24
  {
    question: "მინიმუმ რა ენერგიაა საჭირო $2R$ რადიუსის მქონე ერთი წვეთის $R$ რადიუსიან წვეთებად დასაშლელად? სითხის ზედაპირული დაჭიმულობის კოეფიციენტია $\\sigma$. ჩათვალეთ, რომ წვეთები წარმოადგენენ წყლის ბირთვებს.",
    options: ["$4\\sigma\\pi R^2$", "$16\\sigma\\pi R^2$", "$8\\sigma\\pi R^2$", "$32\\sigma\\pi R^2$", "$2\\sigma\\pi R^2$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $2R\\to R$ რადიუსის წვეთები<br><strong>საძიებელია:</strong> ენერგია<br><br>მოცულობა $8$-ჯერ მეტია, ანუ მიიღება $8$ წვეთი.<br><br>ზედაპირის ზრდა: $8\\cdot4\\pi R^2-4\\pi(2R)^2=16\\pi R^2$.<br><br>$W=\\sigma\\Delta S=16\\sigma\\pi R^2$.<br><br><strong>პასუხი:</strong> ბ) $16\\sigma\\pi R^2$",
    tags: [],
    area: "thermal",
    topics: ["surface-tension"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },

  // 25
  {
    question: "$r$ შიგა რადიუსის მქონე ორივე მხრიდან ღია კაპილარული მილი აავსეს წყლით და დაიკავეს ვერტიკალურად. განსაზღვრეთ რა სიმაღლის წყალი დარჩება მილში, თუ წყალი სრულად ასველებს მას. წყლის სიმკვრივე არის $\\rho$, ზედაპირული დაჭიმულობის კოეფიციენტი $\\sigma$, თავისუფალი ვარდნის აჩქარება $g$.",
    options: ["$\\dfrac{\\sigma}{\\rho g r}$", "$\\dfrac{2\\sigma}{\\rho g r}$", "$\\dfrac{\\sigma}{2\\rho g r}$", "$\\dfrac{4\\sigma}{\\rho g r}$", "$\\dfrac{\\sigma}{4\\rho g r}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $r$, სრულად სველდება<br><strong>საძიებელია:</strong> $h$<br><br>მილში დარჩენილ წყალს ორი მენისკი აქვს — ზედა და ქვედა. თითოეული ზევით ქაჩავს ძალით $2\\pi r\\sigma$.<br><br>$2\\cdot2\\pi r\\sigma=\\rho g\\pi r^2h$, $h=\\frac{4\\sigma}{\\rho gr}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{4\\sigma}{\\rho g r}$",
    tags: [],
    area: "thermal",
    topics: ["capillarity"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  }

];