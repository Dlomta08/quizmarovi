const quizData = [
  //1
  {
    question: "$P=30$ კვტ სიმძლავრის დანადგარს სპირალური მილის გავლით გამდინარე წყალი აგრილებს. მილის განივკვეთის ფართობია $S=1$ სმ$^2$, წყლის ტემპერატურა კი $15^\\circ$C-ით იმატებს. იპოვეთ წყლის სიჩქარე, თუ დანადგარის მიერ გამოყოფილი მთელი ენერგია წყლის გათბობას ხმარდება. წყლის კუთრი სითბოტევადობაა $4200$ ჯ/(კგ·°C).",
    options: [],
    solution: "<strong>მოცემულია:</strong> $P=30$ კვტ $=3\\cdot10^4$ ვტ, $S=1$ სმ$^2=10^{-4}$ მ$^2$, $\\Delta t=15^\\circ$C, $c=4200$ ჯ/(კგ$\\cdot^\\circ$C), $\\rho=1000$ კგ/მ$^3$<br><strong>საძიებელია:</strong> $v$<br><br>$\\tau$ დროში მილში გაედინება $m=\\rho Sv\\tau$ მასის წყალი, რომელიც იღებს $P\\tau$ სითბოს: $P\\tau=c\\rho Sv\\tau\\Delta t$.<br><br>$v=\\frac{P}{c\\rho S\\Delta t}=\\frac{3\\cdot10^4}{4200\\cdot1000\\cdot10^{-4}\\cdot15}=\\frac{3\\cdot10^4}{6300}\\approx4{,}8$ მ/წმ.<br><br><strong>პასუხი:</strong> $\\approx4{,}8$ მ/წმ.",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity","power"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "გაზქურაზე სპილენძის ჭურჭელში ადუღებენ $2{,}5$ ლ წყალს, რომლის საწყისი ტემპერატურაა $22^\\circ$C. რა მასის ბუნებრივი აირი დაიხარჯება, თუ ჭურჭლის მასაა $0{,}5$ კგ, გაზქურის მარგი ქმედების კოეფიციენტი $45\\%$-ია, აირის წვის კუთრი სითბოა $4{,}4\\cdot10^7$ ჯ/კგ, წყლის კუთრი სითბოტევადობაა $4200$ ჯ/(კგ·°C), სპილენძისა კი $380$ ჯ/(კგ·°C)?",
    options: [],
    solution: "<strong>მოცემულია:</strong> $m_წ=2{,}5$ კგ, $t_1=22^\\circ$C, $t_2=100^\\circ$C, $m_ჭ=0{,}5$ კგ, $\\eta=45\\%$, $q=4{,}4\\cdot10^7$ ჯ/კგ, $c_წ=4200$, $c_ს=380$ ჯ/(კგ$\\cdot^\\circ$C)<br><strong>საძიებელია:</strong> $m$<br><br>სასარგებლო სითბო: $Q=(c_წm_წ+c_სm_ჭ)(t_2-t_1)=(10500+190)\\cdot78\\approx8{,}34\\cdot10^5$ ჯ.<br><br>$\\eta qm=Q$ ⇒ $m=\\frac{Q}{\\eta q}=\\frac{8{,}34\\cdot10^5}{0{,}45\\cdot4{,}4\\cdot10^7}\\approx0{,}042$ კგ.<br><br><strong>პასუხი:</strong> $\\approx42$ გ.",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity","combustion","machine-efficiency"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //3
  {
    question: "იცვლება თუ არა დნობისას სხეულის მოლეკულების საშუალო კინეტიკური ენერგია? იცვლება თუ არა სხეულის შინაგანი ენერგია?",
    options: [],
    solution: "დნობა მუდმივ ტემპერატურაზე მიმდინარეობს, ამიტომ მოლეკულების საშუალო კინეტიკური ენერგია არ იცვლება.<br><br>მიღებული სითბო მოლეკულებს შორის კავშირების დარღვევას ხმარდება — იზრდება მათი ურთიერთქმედების ენერგია, ე.ი. შინაგანი ენერგია.<br><br><strong>პასუხი:</strong> საშუალო კინეტიკური ენერგია არ იცვლება; შინაგანი ენერგია იზრდება.",
    tags: [],
    area: "thermal",
    topics: ["melting"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //4
  {
    question: "რა ტემპერატურამდე იყო გახურებული ალუმინის მცირე კუბი, თუ ყინულზე დადების შემდეგ მისი ზედა წახნაგი ყინულის ზედაპირს გაუსწორდა? ყინულის საწყისი ტემპერატურაა $0^\\circ$C. ალუმინისა და ყინულის სიმკვრივეებია $\\rho_{\\text{ალ}}$ და $\\rho_{\\text{ყინ}}$, ალუმინის კუთრი სითბოტევადობაა $c$, ყინულის დნობის კუთრი სითბო კი $\\lambda$. კუბის გვერდებთან ყინულის დნობა უგულებელყავით.",
    options: [],
    solution: "<strong>მოცემულია:</strong> კუბის წიბო $a$, $\\rho_{ალ}$, $\\rho_{ყინ}$, $c$, $\\lambda$, ყინული $0^\\circ$C-ზე<br><strong>საძიებელია:</strong> $t$<br><br>კუბი ყინულში მთლიანად ჩაიძირა ⇒ გადნა კუბის მოცულობის ($a^3$) ყინული.<br><br>კუბის გაცემული სითბო ($0^\\circ$C-მდე) ამ ყინულის დნობას მოხმარდა: $c\\rho_{ალ}a^3(t-0)=\\lambda\\rho_{ყინ}a^3$.<br><br>$t=\\frac{\\lambda\\rho_{ყინ}}{c\\rho_{ალ}}$.<br><br><strong>პასუხი:</strong> $t=\\frac{\\lambda\\rho_{ყინ}}{c\\,\\rho_{ალ}}$.",
    tags: [],
    area: "thermal",
    topics: ["melting","phase-balance"],
    grade: 8,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //5
  {
    question: "გაათბობს თუ არა ოთახს რადიატორი, თუ მასში შემავალ ორთქლსა და გამოსულ წყალს ერთი და იგივე ტემპერატურა აქვს? დაასაბუთეთ პასუხი.",
    options: [],
    solution: "გაათბობს. რადიატორში ორთქლი კონდენსირდება და იმავე ტემპერატურის წყლად გადაიქცევა; კონდენსაციისას გამოიყოფა ორთქლადქცევის სითბო $Q=Lm$, რომელიც ოთახს გადაეცემა.<br><br><strong>პასუხი:</strong> გაათბობს — ორთქლის კონდენსაციისას გამოყოფილი სითბოთი.",
    tags: [],
    area: "thermal",
    topics: ["vaporization","heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //6
  {
    question: "ჩაწერეთ ფორმულა სითბოს რაოდენობისთვის, რომელიც საჭიროა $t<0^\\circ$C ტემპერატურის $m$ მასის ყინულის $100^\\circ$C ტემპერატურის წყლის ორთქლად გადასაქცევად. დაასახელეთ ფორმულაში შემავალი სიდიდეები.",
    options: [],
    solution: "ოთხი ეტაპი: ყინულის გათბობა $0^\\circ$C-მდე, დნობა, წყლის გათბობა $100^\\circ$C-მდე, აორთქლება.<br><br>$Q=c_ყm(0-t)+\\lambda m+c_წm\\cdot100^\\circ\\text{C}+Lm$.<br><br><strong>პასუხი:</strong> $Q=m\\left(c_ყ(0^\\circ\\text{C}-t)+\\lambda+c_წ\\cdot100^\\circ\\text{C}+L\\right)$; $c_ყ$, $c_წ$ — ყინულისა და წყლის კუთრი სითბოტევადობები, $\\lambda$ — დნობის კუთრი სითბო, $L$ — ორთქლადქცევის კუთრი სითბო.",
    tags: [],
    area: "thermal",
    topics: ["melting","vaporization","heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //7
  {
    question: "ავტომობილის ბენზინის ავზის მოცულობაა $V$. რა მანძილს გაივლის ავტომობილი ამ საწვავით ჰორიზონტალურ გზაზე თანაბარი მოძრაობისას, თუ წინააღმდეგობის ძალაა $F$, ძრავის მარგი ქმედების კოეფიციენტი კი $20\\%$-ია? წამყვან ბორბლებზე სიმძლავრის გადაცემის დანაკარგები უგულებელყავით. ბენზინის წვის კუთრი სითბოა $q$, სიმკვრივე კი $\\rho$.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $V$, $F$, $\\eta=20\\%$, $q$, $\\rho$<br><strong>საძიებელია:</strong> $s$<br><br>საწვავის მასა $m=\\rho V$, დაწვისას გამოყოფილი სითბო $Q=q\\rho V$.<br><br>თანაბარი მოძრაობისას წევის ძალა $F$-ის ტოლია: $\\eta Q=Fs$ ⇒ $s=\\frac{0{,}2q\\rho V}F$.<br><br><strong>პასუხი:</strong> $s=\\frac{0{,}2\\,q\\rho V}{F}$.",
    tags: [],
    area: "thermal",
    topics: ["combustion","heat-engines","work"],
    grade: 8,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "რა სიმაღლიდან ჩამოვარდა $100$ გ მასის ბურთი, თუ მიწაზე დაცემის შემდეგ ის $7$ მ სიმაღლეზე ახტა და $3$ ჯ სითბო გამოიყო?",
    options: [],
    solution: "<strong>მოცემულია:</strong> $m=0{,}1$ კგ, $h_2=7$ მ, $Q=3$ ჯ<br><strong>საძიებელია:</strong> $h_1$<br><br>$mgh_1=mgh_2+Q$ ⇒ $h_1=7+\\frac3{0{,}1\\cdot10}=10$ მ.<br><br><strong>პასუხი:</strong> $10$ მ.",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","mech-to-heat"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //9
  {
    question: "სად აქვს საყრდენი $10$ კგ მასისა და $2$ მ სიგრძის ერთგვაროვან ფიცარს, თუ ის ჰორიზონტალურადაა გაწონასწორებული, როცა მის ბოლოებზე $15$ კგ და $25$ კგ მასის ბავშვები სხედან?",
    options: [],
    solution: "<strong>მოცემულია:</strong> $M=10$ კგ, $l=2$ მ, $m_1=15$ კგ, $m_2=25$ კგ<br><strong>საძიებელია:</strong> საყრდენის მდებარეობა<br><br>ვთქვათ საყრდენი $15$ კგ-იანი ბავშვიდან $x$-ზეა. ფიცრის წონა შუაში (ბოლოდან $1$ მ-ზე) მოქმედებს.<br><br>$15x=10(1-x)+25(2-x)$ ⇒ $50x=60$ ⇒ $x=1{,}2$ მ.<br><br><strong>პასუხი:</strong> $15$ კგ-იანი ბავშვიდან $1{,}2$ მ-ზე ($25$ კგ-იანიდან $0{,}8$ მ-ზე).",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  //10
  {
    question: "ნახაზზე მოცემულია ზამბარის დრეკადობის ძალის დამოკიდებულება წაგრძელებაზე. გამოთვალეთ $12$ სმ-ით გაჭიმული ზამბარის პოტენციური ენერგია და განმარტეთ მისი გეომეტრიული მნიშვნელობა გრაფიკზე.",
    options: [],
    solution: "გრაფიკიდან: $\\Delta l=12\\cdot10^{-2}$ მ-ზე $F=600$ ნ ($k=5000$ ნ/მ).<br><br>$E=\\frac{F\\Delta l}2=\\frac{600\\cdot0{,}12}2=36$ ჯ.<br><br>ეს არის გრაფიკსა და $\\Delta l$ ღერძს შორის მოთავსებული სამკუთხედის ფართობი ($0$-დან $12$ სმ-მდე) — დრეკადობის ძალის მუშაობა.<br><br><strong>პასუხი:</strong> $36$ ჯ; გრაფიკის ქვეშ სამკუთხედის ფართობი.",
    tags: [],
    image: "physics-quizzes/class-8/images/2018-19-q3-1.jpeg",
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 8,
    difficulty: 2,
    type: ["graph"],
    method: ["graph-area"],
    tagsReviewed: false
  }
];
