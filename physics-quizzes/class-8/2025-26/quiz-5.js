const quizData = [
  // 1
  {
    intro: "ამოცანების ამოხსნისას გაითვალისწინეთ: $c_{ყინ} = 2100$ ჯ/(კგ·K), $c_{წყ} = 4200$ ჯ/(კგ·K), $\\lambda_{ყ} = 340\\,000$ ჯ/კგ, $L_{წყ} = 2{,}3 \\cdot 10^6$ ჯ/კგ, წყლის დუღილის ტემპერატურა $100^\\circ$C-ია, $g = 10$ ნ/კგ.",
    question: "რამდენ ტოლ ნაწილად უნდა დავყოთ $72$ ომი წინაღობის მავთული, რომ ამ ნაწილების პარალელურად შეერთებით $2$ ომი წინაღობა მივიღოთ?",
    options: ["$6$", "$36$", "$25$", "$80$", "$49$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $R=72$ ომი, $R_{\\text{პ}}=2$ ომი<br><strong>საძიებელია:</strong> $n$<br><br>$n$ ტოლი ნაწილიდან თითოეულის წინაღობაა $\\frac{72}{n}$. $n$ ერთნაირი პარალელურად: $R_{\\text{პ}}=\\frac{72}{n^2}$.<br><br>$\\frac{72}{n^2}=2$, $n^2=36$, $n=6$.<br><br><strong>პასუხი:</strong> ა) $6$",
    tags: [],
    area: "electricity",
    topics: ["resistance","series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "ერთი და იმავე წინაღობის $7$ გამტარი შეერთებულია მიმდევრობით. როგორ შეიცვლება წინაღობა, თუ გამტარებს პარალელურად შევაერთებთ?",
    options: ["$7$-ჯერ გაიზრდება", "$36$-ჯერ შემცირდება", "$25$-ჯერ გაიზრდება", "$81$-ჯერ შემცირდება", "$49$-ჯერ შემცირდება"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $7$ ერთნაირი გამტარი $R$<br><strong>საძიებელია:</strong> $\\frac{R_{\\text{მ}}}{R_{\\text{პ}}}$<br><br>მიმდევრობით: $7R$. პარალელურად: $\\frac R7$. შეფარდება $\\frac{7R}{R/7}=49$ — წინაღობა $49$-ჯერ შემცირდება.<br><br><strong>პასუხი:</strong> ე) $49$-ჯერ შემცირდება",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 3
  {
    question: "$9$ ომი წინაღობის მავთული გადაადნეს და იმავე მასალისგან დაამზადეს $2$-ჯერ ნაკლები განივკვეთის ფართობის მქონე მავთული. რამდენი ომია მიღებული მავთულის წინაღობა?",
    options: ["$6$", "$36$", "$25$", "$80$", "$49$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $R=9$ ომი, $S'=\\frac S2$<br><strong>საძიებელია:</strong> $R'$<br><br>მასალის მოცულობა არ იცვლება: $\\ell S=\\ell'S'$, ამიტომ $\\ell'=2\\ell$.<br><br>$R'=\\rho\\frac{2\\ell}{S/2}=4R=36$ ომი.<br><br><strong>პასუხი:</strong> ბ) $36$",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 4
  {
    question: "$60$ ვ ძაბვასა და $1{,}5$ ა დენზე გათვლილ ნათურას რთავენ $180$ ვ ძაბვის წრედში. რამდენი ომი წინაღობის გამტარი უნდა მივაერთოთ ნათურასთან, რომ მან ნორმალურ რეჟიმში იმუშაოს?",
    options: ["$20$", "$36$", "$45$", "$80$", "$49$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $U_{\\text{ნ}}=60$ ვ, $I=1{,}5$ ა, $U=180$ ვ<br><strong>საძიებელია:</strong> $R_{\text{დ}}$<br><br>მიმდევრობით ჩართულ დამატებით წინაღობაზე უნდა მოვიდეს $180-60=120$ ვ, დენი კი ისევ $1{,}5$ ა-ია.<br><br>$R_{\\text{დ}}=\\frac{120}{1{,}5}=80$ ომი.<br><br><strong>პასუხი:</strong> დ) $80$",
    tags: [],
    area: "electricity",
    topics: ["ohm-section","series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "$128$ ომი წინაღობის მავთულისაგან დამზადებული რგოლი $A$ და $B$ წერტილებით მიაერთეს დენის წყაროსთან, რის შედეგადაც რგოლის წინაღობა $14$ ომი გამოვიდა. რამდენი გრადუსია $AOB$ კუთხე, თუ $O$ რგოლის ცენტრია?",
    options: ["$20$", "$36$", "$45$", "$80$", "$49$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> რგოლი $R=128$ ომი, $R_{AB}=14$ ომი<br><strong>საძიებელია:</strong> $\\angle AOB$<br><br>$A$ და $B$ რგოლს ორ რკალად ყოფს: $x$ და $128-x$ ომი, ისინი პარალელურადაა.<br><br>$\\frac{x(128-x)}{128}=14$, $x^2-128x+1792=0$, $x=16$ ომი (ან $112$ ომი — დიდი რკალი).<br><br>წინაღობა რკალის სიგრძის პროპორციულია: $\\angle AOB=\\frac{16}{128}\\cdot360^\\circ=45^\\circ$.<br><br><strong>პასუხი:</strong> გ) $45$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","resistance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "$240$ ვ ძაბვის წრედში ორი წინაღობის მიმდევრობით ჩართვისას წრედში დენი $6$ ა-ია, პარალელურად ჩართვისას კი — $32$ ა. რამდენი ომითაა მეტი ერთის წინაღობა მეორეზე?",
    options: ["$20$", "$36$", "$45$", "$80$", "$49$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $U=240$ ვ, $I_{\\text{მ}}=6$ ა, $I_{\\text{პ}}=32$ ა<br><strong>საძიებელია:</strong> $R_1-R_2$<br><br>მიმდევრობით: $R_1+R_2=\\frac{240}{6}=40$ ომი.<br>პარალელურად: $\\frac{R_1R_2}{R_1+R_2}=\\frac{240}{32}=7{,}5$ ომი, ანუ $R_1R_2=300$.<br><br>$R_1$ და $R_2$ არის $t^2-40t+300=0$ განტოლების ფესვები: $30$ და $10$ ომი. სხვაობა $20$ ომი.<br><br><strong>პასუხი:</strong> ა) $20$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","ohm-section"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "წრედში პარალელურად ჩართულია $300$ ომი წინაღობის $15$ ნათურა. რამდენი ამპერია დენის ძალა წრედის განუშტოებელ ნაწილში, თუ ძაბვა მოცემულ უბანზე $100$ ვ-ია?",
    options: ["$5$", "$10$", "$48$", "$60$", "$20$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $15$ ნათურა, $R=300$ ომი, $U=100$ ვ<br><strong>საძიებელია:</strong> $I$<br><br>თითო ნათურაში $\\frac{100}{300}=\\frac13$ ა, $15$ ნათურაში ჯამში $I=15\\cdot\\frac13=5$ ა (ან $R=\\frac{300}{15}=20$ ომი, $I=\\frac{100}{20}=5$ ა).<br><br><strong>პასუხი:</strong> ა) $5$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","ohm-section"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$99$ ომი წინაღობის წრედი მიერთებულია მუდმივი ძაბვის წყაროსთან. წრედში დენის გასაზომად ჩართულმა $1$ ომი წინაღობის ამპერმეტრმა $9{,}9$ ა დენი აჩვენა. რამდენი ამპერია წრედში დენი ამპერმეტრის ჩართვამდე?",
    options: ["$5$", "$10$", "$48$", "$60$", "$20$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $R=99$ ომი, $R_A=1$ ომი, $I_A=9{,}9$ ა<br><strong>საძიებელია:</strong> $I_0$<br><br>ამპერმეტრით წრედის წინაღობა $100$ ომია: $U=9{,}9\\cdot100=990$ ვ.<br><br>ამპერმეტრის გარეშე: $I_0=\\frac{990}{99}=10$ ა.<br><br><strong>პასუხი:</strong> ბ) $10$",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors","ohm-section"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "$36$ სმ-ით დაშორებული ორი წერტილოვანი მუხტი ერთმანეთს განიზიდავს $16$ ნიუტონი ძალით. რამდენ სანტიმეტრ მანძილზე განიზიდავს ეს მუხტები ერთმანეთს $9$ ნ ძალით?",
    options: ["$5$", "$10$", "$48$", "$80$", "$20$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $r_1=36$ სმ, $F_1=16$ ნ, $F_2=9$ ნ<br><strong>საძიებელია:</strong> $r_2$<br><br>$F\\sim\\frac1{r^2}$: $\\frac{r_2}{r_1}=\\sqrt{\\frac{F_1}{F_2}}=\\frac43$.<br><br>$r_2=36\\cdot\\frac43=48$ სმ.<br><br><strong>პასუხი:</strong> გ) $48$",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 10
  {
    question: "$3$ ნკ და $-12$ ნკ წერტილოვანი მუხტები დამაგრებულია ერთმანეთისგან $60$ სმ მანძილზე. მოდულით მცირე მუხტიდან რამდენ სანტიმეტრ მანძილზე უნდა მოვათავსოთ მესამე წერტილოვანი მუხტი, რომ ის წონასწორობაში იყოს?",
    options: ["$5$", "$1{,}5$", "$48$", "$60$", "$20$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $q_1=3$ ნკ, $q_2=-12$ ნკ, $d=60$ სმ<br><strong>საძიებელია:</strong> $x$ ($q_1$-დან)<br><br>მუხტები სხვადასხვა ნიშნისაა, ამიტომ მესამე მუხტი მათ შორის წონასწორობაში ვერ იქნება (ორივე ძალა ერთ მხარესაა მიმართული). ის უნდა იყოს გარეთ, მცირე მუხტის მხარეს.<br><br>$\\frac{kq_1}{x^2}=\\frac{k|q_2|}{(x+60)^2}$, $\\frac{x+60}{x}=\\sqrt{\\frac{12}{3}}=2$, $x=60$ სმ.<br><br><strong>პასუხი:</strong> დ) $60$",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "ერთმანეთისგან დიდი მანძილით დაშორებული ლითონის სამი ერთნაირი ბურთულა დამუხტულია შესაბამისად $q_1 = 3q$, $q_2 = -0{,}5q$, $q_3 = 7{,}75q$ მუხტებით. მეორე ბურთულა შეახეს ჯერ პირველ ბურთულას, შემდეგ მესამე ბურთულას და დააბრუნეს საწყის მდებარეობაში. რისი ტოლი იქნება მეორე ბურთულის მუხტი ამის შემდეგ?",
    options: ["$4{,}5q$", "$10q$", "$4{,}8q$", "$6q$", "$2q$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $q_1=3q$, $q_2=-0{,}5q$, $q_3=7{,}75q$<br><strong>საძიებელია:</strong> $q_2'$<br><br>ერთნაირი ბურთულების შეხებისას მუხტი თანაბრად ნაწილდება.<br><br>პირველთან შეხების შემდეგ: $\\frac{3q-0{,}5q}{2}=1{,}25q$.<br>მესამესთან შეხების შემდეგ: $\\frac{1{,}25q+7{,}75q}{2}=4{,}5q$.<br><br><strong>პასუხი:</strong> ა) $4{,}5q$",
    tags: [],
    area: "electricity",
    topics: ["charge-conservation","electrification"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-8/images/2025-26-q5-1.webp",
    question: "სურ. 1-ზე გამოსახულ სქემაზე მოდებული ძაბვა და რეზისტორების წინაღობა შესაბამისად $40$ ვ და $4$ ომია. თავდაპირველად $K$ გამორთულია. რამდენი ამპერით შეიცვლება ამპერმეტრის ჩვენება, თუ $K$-ს ჩავრთავთ?",
    options: ["$4{,}5$", "$1$", "$4{,}8$", "$6$", "$20$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $U=40$ ვ, $R=4$ ომი<br><strong>საძიებელია:</strong> $\\Delta I$<br><br>$K$ ამპერმეტრის შემდეგ კვანძს წყაროს ქვედა სადენთან აერთებს, ანუ ჩართვისას პარალელურ წყვილს ($R\\parallel R$) მოკლედ შეკრავს.<br><br>$K$ გამორთული: $R_{\\text{ს}}=R+R+\\frac R2=10$ ომი, $I=4$ ა.<br>$K$ ჩართული: $R_{\\text{ს}}=2R=8$ ომი, $I=5$ ა.<br><br>ჩვენება $1$ ა-ით გაიზრდება.<br><br><strong>პასუხი:</strong> ბ) $1$",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","ohm-section"],
    grade: 8,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 13
  {
    question: "მუდმივი ძაბვის წყაროსთან მიერთებულია მიმდევრობით შეერთებული ორი ნათურა, რომლებსაც აწერიათ ნომინალური რეჟიმის მონაცემები: $U_1 = 120$ ვ, $P_1 = 40$ ვტ და $U_2 = 220$ ვ, $P_2 = 110$ ვტ. მიიჩნიეთ, რომ ორივე ნათურა ანათებს, და გამოიანგარიშეთ მათ მიერ გამომუშავებული სიმძლავრეების შეფარდება $N_2/N_1$.",
    options: ["$4{,}5$", "$1{,}5$", "$11/9$", "$12/7$", "$21/8$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $120$ ვ, $40$ ვტ; $220$ ვ, $110$ ვტ; მიმდევრობით<br><strong>საძიებელია:</strong> $\\frac{N_2}{N_1}$<br><br>$R_1=\\frac{120^2}{40}=360$ ომი, $R_2=\\frac{220^2}{110}=440$ ომი.<br><br>მიმდევრობით დენი საერთოა, $N=I^2R$: $\\frac{N_2}{N_1}=\\frac{440}{360}=\\frac{11}{9}$.<br><br><strong>პასუხი:</strong> გ) $11/9$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 14
  {
    question: "კოშკურა ამწის ელექტროძრავის მ.ქ. კოეფიციენტია $60\\%$ და იგი მუშაობს $400$ ვ ძაბვაზე. რამდენი ამპერია დენის ძალა ძრავში, თუ ამწეს $1{,}5$ ტ ტვირთი $20$ მ სიმაღლეზე $50$ წმ-ში ააქვს?",
    options: ["$4{,}5$", "$2{,}5$", "$4{,}8$", "$6$", "$25$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\eta=60\\%$, $U=400$ ვ, $m=1{,}5$ ტ, $h=20$ მ, $t=50$ წმ<br><strong>საძიებელია:</strong> $I$<br><br>სასარგებლო სიმძლავრე: $P_{\\text{ს}}=\\frac{mgh}{t}=\\frac{1500\\cdot10\\cdot20}{50}=6000$ ვტ.<br><br>სრული: $P=\\frac{6000}{0{,}6}=10000$ ვტ. $I=\\frac{P}{U}=\\frac{10000}{400}=25$ ა.<br><br><strong>პასუხი:</strong> ე) $25$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","work"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    image: "physics-quizzes/class-8/images/2025-26-q5-2.webp",
    question: "რისი ტოლია სურ. 2-ზე მოცემული წრედის წინაღობა?",
    options: ["$4{,}5R$", "$1{,}5R$", "$3R$", "$6R$", "$2R$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> სურ. 2<br><strong>საძიებელია:</strong> $R_{\\text{ს}}$<br><br>ვამარტივებთ მარჯვნიდან. ორი $2R$ პარალელურად: $R$; მას მიმდევრობით ზედა $R$: $2R$.<br><br>ორი $4R$ იმავე ორ წერტილს შორისაა (ზედა და ქვედა სადენი): $2R$. ის პარალელურია ზემოთ მიღებული $2R$-ის: $R$.<br><br>$A$-დან ზედა $R$, ეს $R$ და ქვედა $R$ (უბრუნდება $B$-ს) მიმდევრობითაა: $3R$. ორი $6R$ პარალელურად $A$-სა და $B$-ს შორის: $3R$. $3R\\parallel3R=1{,}5R$.<br><br>ბოლოს ორი $0{,}75R$: $R_{\\text{ს}}=1{,}5R+1{,}5R=3R$.<br><br><strong>პასუხი:</strong> გ) $3R$",
    tags: [],
    area: "electricity",
    topics: ["mixed-bridge","series-parallel"],
    grade: 8,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 16
  {
    question: "ერთმანეთთან მიმდევრობით შეერთებული, ერთნაირ ძაბვაზე გაანგარიშებული $P$ და $2P$ სიმძლავრის ნათურები მუდმივი ძაბვის წრედშია ჩართული. რამდენჯერ შეიცვლება წრედში გამოყოფილი სიმძლავრე, თუ ნათურებს პარალელურად შევაერთებთ და ისე ჩავრთავთ იმავე ძაბვაზე? მიიჩნიეთ, რომ ნათურები დასაშვებ ძაბვაზეა მიერთებული.",
    options: ["შემცირდება $4{,}5$-ჯერ", "გაიზრდება $1{,}5$-ჯერ", "გაიზრდება $4{,}5$-ჯერ", "შემცირდება $6$-ჯერ", "გაიზრდება $6$-ჯერ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $P$ და $2P$ ერთ ძაბვაზე, $U=\\text{const}$<br><strong>საძიებელია:</strong> $\\frac{P_{\\text{პ}}}{P_{\\text{მ}}}$<br><br>$R=\\frac{U_0^2}{P}$: პირველის წინაღობა $R_1$, მეორის — $\\frac{R_1}{2}$.<br><br>მიმდევრობით: $1{,}5R_1$. პარალელურად: $\\frac{R_1\\cdot R_1/2}{1{,}5R_1}=\\frac{R_1}{3}$.<br><br>ერთსა და იმავე ძაბვაზე $P\\sim\\frac1R$: $\\frac{P_{\\text{პ}}}{P_{\\text{მ}}}=\\frac{1{,}5R_1}{R_1/3}=4{,}5$ — გაიზრდება $4{,}5$-ჯერ.<br><br><strong>პასუხი:</strong> გ) გაიზრდება $4{,}5$-ჯერ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 17
  {
    image: "physics-quizzes/class-8/images/2025-26-q5-3.webp",
    question: "მუდმივი ძაბვის წყაროსთან მიერთებული ერთნაირი ნათურებიდან (იხ. სურ. 3) რომელი იქნება ჩამქრალი? მიმყვანი სადენების წინაღობა მცირეა, ხოლო ძაბვა საკმარისია ნათურების გასანათებლად.",
    options: ["მხოლოდ მე-4", "მხოლოდ მე-4 და პირველი", "მხოლოდ მე-3 და მე-5", "მხოლოდ მე-4 და მე-2", "მხოლოდ პირველი"],
    correct: 3,
    solution: "მე-4 ნათურას ზემოდან სადენი აქვს მიერთებული — ის მოკლედაა შეკრული და არ ანათებს.<br><br>მე-2 ნათურის ორივე ბოლო (შუა კვანძი და მარჯვენა სადენი) ქვედა სადენითაა შეერთებული — ისიც მოკლედაა შეკრული.<br><br>წყარო მარცხენა სადენსა და შუა კვანძს შორისაა: პირველი ნათურა პირდაპირ მასზეა, ხოლო მე-3 და მე-5 მიმდევრობით მარცხენა და მარჯვენა სადენებს შორის — ისინი ანათებენ.<br><br><strong>პასუხი:</strong> დ) მხოლოდ მე-4 და მე-2",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual","diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 18
  {
    question: "ელექტროჩაიდანს აქვს ორი სპირალი. როდესაც ჩართულია მხოლოდ პირველი სპირალი, ჩაიდანში წყალი დუღდება $2$ წუთში. როცა ჩაიდანში ორივე სპირალი მიმდევრობითაა ჩართული, მასში წყალი დუღდება $5$ წუთში. რამდენ წუთში აადუღებს ჩაიდანში წყალს მხოლოდ მეორე სპირალი?",
    options: ["$4{,}5$", "$1{,}5$", "$7$", "$6$", "$3$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $t_1=2$ წთ, $t_{1+2}=5$ წთ (მიმდევრობით)<br><strong>საძიებელია:</strong> $t_2$<br><br>ერთსა და იმავე წყალს ერთი და იგივე $Q$ სჭირდება. $Q=\\frac{U^2}{R}t$, ანუ $t\\sim R$.<br><br>მიმდევრობით $R_1+R_2$: $t_1+t_2=5$ წთ, ამიტომ $t_2=5-2=3$ წთ.<br><br><strong>პასუხი:</strong> ე) $3$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 19
  {
    question: "უთო, რომლის სასარგებლო სიმძლავრე $2$ კვტ-ია, წრედში ჩართულია $5$ წუთის განმავლობაში. გამოთვალეთ, რამდენი თეთრია ელექტროენერგიის ხარჯი, თუ ცნობილია, რომ $1$ კვტ·სთ-ის ღირებულებაა $21$ თ, ხოლო უთოს მ.ქ. კოეფიციენტი $50\\%$-ია.",
    options: ["$4{,}5$", "$1{,}5$", "$7$", "$6$", "$3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $P_{\\text{ს}}=2$ კვტ, $t=5$ წთ, $\\eta=50\\%$, $21$ თ/კვტ·სთ<br><strong>საძიებელია:</strong> ღირებულება<br><br>მოხმარებული სიმძლავრე: $\\frac{2}{0{,}5}=4$ კვტ. $5$ წთ $=\\frac1{12}$ სთ.<br><br>$W=4\\cdot\\frac1{12}=\\frac13$ კვტ·სთ, ღირებულება $\\frac13\\cdot21=7$ თ.<br><br><strong>პასუხი:</strong> გ) $7$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "მიმდევრობით შეერთებულ ორ რეზისტორზე მოდებულია $12$ ვ ძაბვა. თუ ვოლტმეტრს პირველ რეზისტორზე ჩავრთავთ, იგი $6$ ვ-ს აჩვენებს, ხოლო თუ მას ჩავრთავთ მეორე რეზისტორზე, ვოლტმეტრის ჩვენება $4$ ვ იქნება. დაადგინეთ, რამდენი ომია რეზისტორების წინაღობების ჯამი, თუ ვოლტმეტრის წინაღობაა $300$ ომი.",
    options: ["$450$", "$250$", "$170$", "$160$", "$300$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $U=12$ ვ, $U_{V1}=6$ ვ, $U_{V2}=4$ ვ, $R_V=300$ ომი<br><strong>საძიებელია:</strong> $R_1+R_2$<br><br>ვოლტმეტრი პირველზე: $R_1\\parallel R_V$ და $R_2$ თანაბარ ძაბვას იღებენ ($6$ და $6$ ვ), ამიტომ $R_1\\parallel R_V=R_2$: $\\frac1{R_2}=\\frac1{R_1}+\\frac1{300}$.<br><br>ვოლტმეტრი მეორეზე: $R_1$-ზე $8$ ვ, $R_2\\parallel R_V$-ზე $4$ ვ, ამიტომ $R_1=2(R_2\\parallel R_V)$: $\\frac2{R_1}=\\frac1{R_2}+\\frac1{300}$.<br><br>პირველიდან ჩავსვათ მეორეში: $\\frac2{R_1}=\\frac1{R_1}+\\frac2{300}$, $R_1=150$ ომი, შემდეგ $\\frac1{R_2}=\\frac1{150}+\\frac1{300}=\\frac1{100}$, $R_2=100$ ომი.<br><br>$R_1+R_2=250$ ომი.<br><br><strong>პასუხი:</strong> ბ) $250$",
    tags: [],
    area: "electricity",
    topics: ["meter-resistors","series-parallel"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "რამდენი კილოჯოული ენერგია უნდა გადავცეთ $-10^\\circ$C ტემპერატურის $0{,}5$ კგ მასის ყინულს, რომ მივიყვანოთ დნობის ტემპერატურამდე?",
    options: ["$4{,}5$", "$2{,}5$", "$12{,}5$", "$16{,}5$", "$10{,}5$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m=0{,}5$ კგ, $-10\\to0^\\circ$C<br><strong>საძიებელია:</strong> $Q$<br><br>$Q=c_{\\text{ყ}}m\\Delta t=2100\\cdot0{,}5\\cdot10=10500$ ჯ $=10{,}5$ კჯ.<br><br><strong>პასუხი:</strong> ე) $10{,}5$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "$100$ გ მასისა და $0^\\circ$C ტემპერატურის წყლის ყინულად გადაქცევისას გამოყოფილი ენერგიით რამდენ მეტრ სიმაღლეზეა შესაძლებელი ავიტანოთ $17$ კგ მასის სხეული?",
    options: ["$450$", "$250$", "$270$", "$460$", "$200$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m=0{,}1$ კგ წყალი $0^\\circ$C, $M=17$ კგ<br><strong>საძიებელია:</strong> $h$<br><br>გაყინვისას გამოიყოფა $Q=\\lambda m=340000\\cdot0{,}1=34000$ ჯ.<br><br>$Mgh=Q$: $h=\\frac{34000}{17\\cdot10}=200$ მ.<br><br><strong>პასუხი:</strong> ე) $200$",
    tags: [],
    area: "thermal",
    topics: ["melting","kinetic-potential"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 23
  {
    question: "ჭურჭელში წყლისა და ყინულის $5$ კგ მასის ნარევია. ნარევის $5^\\circ$C ტემპერატურის წყლად გადასაქცევად მას გადასცეს $1635$ კჯ სითბოს რაოდენობა. რამდენი კილოგრამია ნარევში ყინულის მასა? ჭურჭლის სითბოტევადობა უგულებელყავით.",
    options: ["$4{,}5$", "$2{,}5$", "$1{,}25$", "$1{,}6$", "$0{,}25$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> ნარევი $5$ კგ ($0^\\circ$C), $Q=1635$ კჯ, ბოლოს $5^\\circ$C<br><strong>საძიებელია:</strong> $m_{\\text{ყ}}$<br><br>წყლისა და ყინულის ნარევი $0^\\circ$C-ზეა. სითბო ხმარდება ყინულის დნობას და მთელი $5$ კგ წყლის $5^\\circ$-ით გათბობას:<br><br>$\\lambda m_{\\text{ყ}}+c\\cdot5\\cdot5=1635000$, $340000\\,m_{\\text{ყ}}+105000=1635000$.<br><br>$m_{\\text{ყ}}=\\frac{1530000}{340000}=4{,}5$ კგ.<br><br><strong>პასუხი:</strong> ა) $4{,}5$",
    tags: [],
    area: "thermal",
    topics: ["melting","heat-balance","heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "რამდენი კჯ ენერგია უნდა გადავცეთ $0{,}5$ კგ მასისა და $-20^\\circ$C ტემპერატურის ყინულს, რომ $100^\\circ$C ტემპერატურის ორთქლად ვაქციოთ?",
    options: ["$5115$", "$2525$", "$1551$", "$1616$", "$1010$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=0{,}5$ კგ ყინული, $-20^\\circ$C<br><strong>საძიებელია:</strong> $Q$ ($100^circ$C ორთქლამდე)<br><br>ყინულის გათბობა: $2100\\cdot0{,}5\\cdot20=21$ კჯ.<br>დნობა: $340000\\cdot0{,}5=170$ კჯ.<br>წყლის გათბობა: $4200\\cdot0{,}5\\cdot100=210$ კჯ.<br>აორთქლება: $2{,}3\\cdot10^6\\cdot0{,}5=1150$ კჯ.<br><br>ჯამი: $Q=1551$ კჯ.<br><br><strong>პასუხი:</strong> გ) $1551$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity","melting","vaporization"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "$C$ სითბოტევადობისა და $60^\\circ$C ტემპერატურის წყლის დუღილის ტემპერატურამდე მისაყვანად საჭიროა მას გადაეცეს $Q$ სითბოს რაოდენობა. რა სითბოს რაოდენობა უნდა გადაეცეს $3C$ სითბოტევადობისა და $20^\\circ$C ტემპერატურის წყალს დუღილის ტემპერატურამდე მისაყვანად?",
    options: ["$4{,}5Q$", "$1{,}5Q$", "$7Q$", "$6Q$", "$3Q$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $C$, $60\\to100^\\circ$C — $Q$; $3C$, $20\\to100^\\circ$C<br><strong>საძიებელია:</strong> $Q'$<br><br>$Q=C\\cdot40$. $Q'=3C\\cdot80=240C=6Q$.<br><br><strong>პასუხი:</strong> დ) $6Q$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  }
];
