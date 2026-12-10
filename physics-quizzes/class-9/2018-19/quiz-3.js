const quizData = [
  //1
  {
    question: "ა) დედამიწის $M$ მასის, მისი $R$ რადიუსისა და $G$ გრავიტაციული მუდმივას გამოყენებით განსაზღვრეთ ენერგია, რომელიც უნდა მივანიჭოთ სხეულს, რომ ის გახდეს დედამიწის ზედაპირიდან $h$ სიმაღლეზე მოძრავი ხელოვნური თანამგზავრი. ატმოსფეროს წინააღმდეგობა არ გაითვალისწინოთ.<br>ბ) განსაზღვრეთ დედამიწის სიჩქარე მზის მიმართ, თუ მზის მასა $2\\cdot10^{30}$ კგ-ია და მზემდე საშუალო მანძილი $1{,}5\\cdot10^{11}$ მ-ია. $G=6{,}67\\cdot10^{-11}$ მ$^3$/(კგ·წმ$^2$).",
    options: [],
    solution: "<strong>მოცემულია:</strong> ა) $M$, $R$, $G$, $h$; ბ) $M_მ=2\\cdot10^{30}$ კგ, $r=1{,}5\\cdot10^{11}$ მ<br><strong>საძიებელია:</strong> ა) $E$; ბ) $v$<br><br>ა) $h$ სიმაღლის წრიულ ორბიტაზე $\\frac{mv^2}{R+h}=\\frac{GMm}{(R+h)^2}$ ⇒ $E_k=\\frac{GMm}{2(R+h)}$, სრული ენერგია $E_2=-\\frac{GMm}{2(R+h)}$.<br><br>ზედაპირზე უძრავი სხეულის ენერგია (დედამიწის ბრუნვას არ ვითვალისწინებთ): $E_1=-\\frac{GMm}R$.<br><br>$E=E_2-E_1=GMm\\left(\\frac1R-\\frac1{2(R+h)}\\right)=\\frac{GMm(R+2h)}{2R(R+h)}$.<br><br>ბ) დედამიწა მზის გარშემო თითქმის წრიულ ორბიტაზე მოძრაობს: $v=\\sqrt{\\frac{GM_მ}r}=\\sqrt{\\frac{6{,}67\\cdot10^{-11}\\cdot2\\cdot10^{30}}{1{,}5\\cdot10^{11}}}\\approx3{,}0\\cdot10^4$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $E=\\frac{GMm(R+2h)}{2R(R+h)}$ ($m$ — სხეულის მასა); ბ) $\\approx52$ კმ/წმ (მოცემული მონაცემებით).",
    tags: [],
    area: "mechanics",
    topics: ["satellites","gravitational-energy"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  //2
  {
    question: "განსაზღვრეთ, რა სიჩქარეს იძენს რაკეტა დედამიწის მიმართ, თუ მისგან ერთბაშად გამოტყორცნილი აირის მასა უძრავი რაკეტის სრული მასის (საწვავთან ერთად) $0{,}2$ ნაწილს შეადგენს, დედამიწის მიმართ აირის სიჩქარის მოდული კი $1$ კმ/წმ-ია.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $m_ა=0{,}2M$, $u=1$ კმ/წმ<br><strong>საძიებელია:</strong> $v$<br><br>თავიდან სისტემის იმპულსი ნულია: $0{,}2M\\cdot u=0{,}8M\\cdot v$.<br><br>$v=\\frac{0{,}2}{0{,}8}\\cdot1=0{,}25$ კმ/წმ $=250$ მ/წმ.<br><br><strong>პასუხი:</strong> $250$ მ/წმ.",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  //3
  {
    question: "$1$ კგ მასის ბირთვი $500$ ნ/მ სიხისტის ზამბარაზე დამაგრებული დაფიდან $1{,}5$ მ სიმაღლეზეა (იხ. სურ.). განსაზღვრეთ ზამბარის მაქსიმალური შეკუმშვის სიდიდე დაფაზე ბირთვის დაცემისას. ზამბარისა და დაფის მასები უმნიშვნელოა. $g=10$ მ/წმ$^2$. ზამბარა საკმარისად გრძელია.",
    image: "physics-quizzes/class-9/images/2018-19-q3-1.webp",
    options: [],
    solution: "<strong>მოცემულია:</strong> $m=1$ კგ, $k=500$ ნ/მ, $h=1{,}5$ მ<br><strong>საძიებელია:</strong> $x$<br><br>უმდაბლეს წერტილში ბირთვი ჩერდება; ის $h+x$-ით დაეშვა: $mg(h+x)=\\frac{kx^2}2$.<br><br>$10(1{,}5+x)=250x^2$ ⇒ $50x^2-2x-3=0$ ⇒ $x=\\frac{2+\\sqrt{4+600}}{100}\\approx0{,}27$ მ.<br><br><strong>პასუხი:</strong> $\\approx0{,}27$ მ.",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","kinetic-potential"],
    grade: 9,
    difficulty: 2,
    type: ["diagram"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  //4
  {
    question: "მსუბუქ ძაფზე დაკიდებულ $1$ კგ მასის ხის ძელს მოხვდა და შიგ ჩარჩა ჰორიზონტალურად მოძრავი $10$ გ მასის ტყვია. განსაზღვრეთ ტყვიის სიჩქარე მოხვედრის მომენტში, თუ ძელის მასათა ცენტრმა $10$ სმ-ით აიწია.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $M=1$ კგ, $m=10$ გ $=0{,}01$ კგ, $h=0{,}1$ მ<br><strong>საძიებელია:</strong> $v$<br><br>დაჯახების შემდეგ ($M+m$) ძელი $h$-ით ადის: $u=\\sqrt{2gh}=\\sqrt2\\approx1{,}41$ მ/წმ.<br><br>იმპულსის შენახვა დაჯახებისას: $mv=(M+m)u$ ⇒ $v=\\frac{1{,}01}{0{,}01}\\cdot1{,}41\\approx143$ მ/წმ.<br><br><strong>პასუხი:</strong> $\\approx143$ მ/წმ.",
    tags: [],
    area: "mechanics",
    topics: ["energy-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  //5
  {
    question: "იპოვეთ მინიმალური მუშაობა, რომელიც უნდა შევასრულოთ კუბის ფორმის სხეულის გადასაბრუნებლად ფუძის მეზობელ წახნაგზე. კუბის წიბოა $0{,}2$ მ, სიმკვრივე – $5\\cdot10^3$ კგ/მ$^3$.",
    options: [],
    solution: "<strong>მოცემულია:</strong> $a=0{,}2$ მ, $\\rho=5\\cdot10^3$ კგ/მ$^3$<br><strong>საძიებელია:</strong> $A_{min}$<br><br>$m=\\rho a^3=5000\\cdot0{,}008=40$ კგ.<br><br>წიბოზე გადაბრუნებისას სიმძიმის ცენტრი $\\frac a2$-დან $\\frac{a\\sqrt2}2$-მდე (დიაგონალზე) უნდა ავიდეს, შემდეგ კი თვითონ გადავარდება.<br><br>$A=mg\\frac a2(\\sqrt2-1)=400\\cdot0{,}1\\cdot0{,}414\\approx16{,}6$ ჯ.<br><br><strong>პასუხი:</strong> $\\approx16{,}6$ ჯ.",
    tags: [],
    area: "mechanics",
    topics: ["work","center-of-gravity"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  //6
  {
    question: "$4000$ კგ მასის თავდაპირველად უძრავ ტივზე ტივის მიმართ $6$ მ/წმ სიჩქარით ამოძრავდა $80$ კგ მასის ადამიანი. რა სიჩქარით ამოძრავდა ტივი?",
    options: [],
    solution: "<strong>მოცემულია:</strong> $M=4000$ კგ, $m=80$ კგ, $u=6$ მ/წმ (ტივის მიმართ)<br><strong>საძიებელია:</strong> $V$<br><br>ადამიანის სიჩქარე ნაპირის მიმართ $u+V$ (ღერძი ადამიანის მოძრაობის მიმართულებით).<br><br>$m(u+V)+MV=0$ ⇒ $V=-\\frac{mu}{M+m}=-\\frac{480}{4080}\\approx-0{,}12$ მ/წმ.<br><br><strong>პასუხი:</strong> $\\approx0{,}12$ მ/წმ, ადამიანის საწინააღმდეგოდ.",
    tags: [],
    area: "mechanics",
    topics: ["momentum","relative-motion"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  //7
  {
    question: "რა მინიმალური სიჩქარე უნდა მივანიჭოთ სხეულს დედამიწის მიმართ, რომ ის გავიდეს მზის სისტემიდან? პასუხი დაასაბუთეთ. რას უწოდებენ ამ სიჩქარეს?",
    options: [],
    solution: "დედამიწის ორბიტიდან მზის მიზიდულობის დასაძლევად მზის მიმართ საჭიროა $\\sqrt2v_დ\\approx42$ კმ/წმ, სადაც $v_დ\\approx30$ კმ/წმ დედამიწის ორბიტული სიჩქარეა.<br><br>დედამიწის მოძრაობის მიმართულებით გაშვებისას საკმარისია დედამიწის მიმართ $v'\\approx42-30\\approx12$ კმ/წმ სიჩქარე დედამიწის მიზიდულობის გარეთ.<br><br>დედამიწის მიზიდულობის დაძლევაც ($v_{II}\\approx11{,}2$ კმ/წმ) რომ გავითვალისწინოთ: $\\frac{v^2}2=\\frac{v'^2}2+\\frac{v_{II}^2}2$ ⇒ $v\\approx\\sqrt{12^2+11{,}2^2}\\approx16{,}7$ კმ/წმ.<br><br><strong>პასუხი:</strong> $\\approx16{,}7$ კმ/წმ — მესამე კოსმოსური სიჩქარე.",
    tags: [],
    area: "mechanics",
    topics: ["satellites","gravitational-energy"],
    grade: 9,
    difficulty: 3,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  //8
  {
    question: "ორი ნივთიერი წერტილის კოორდინატის დროზე დამოკიდებულების ფორმულებს აქვთ შემდეგი სახე: $x_1=2t+3t^2$, $x_2=100-3t$. დაწერეთ:<br>ა) მეორის მიმართ პირველი წერტილის კოორდინატის დროზე დამოკიდებულების ფორმულა.<br>ბ) მეორის მიმართ პირველი წერტილის სიჩქარის დროზე დამოკიდებულების ფორმულა.<br>ღერძის მიმართულება იგივეა.",
    options: [],
    solution: "ა) $x_{12}=x_1-x_2=2t+3t^2-100+3t=3t^2+5t-100$.<br><br>ბ) $v_{12}=v_1-v_2=(2+6t)-(-3)=6t+5$.<br><br><strong>პასუხი:</strong> ა) $x=3t^2+5t-100$ (მ); ბ) $v=6t+5$ (მ/წმ).",
    tags: [],
    area: "mechanics",
    topics: ["relative-motion","uniform-accel"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: ["frame-change"],
    tagsReviewed: false
  },
  //9
  {
    question: "დისკზე მოთავსებული სხეული მასთან ერთად ბრუნავს. დისკის ბრუნვის სიხშირის ორჯერ გაზრდისას მასზე მოქმედი უძრაობის ხახუნის ძალის მოდული $6$ ნ-ით გაიზარდა. განსაზღვრეთ ხახუნის ძალის მოდული პირვანდელი სიხშირისას.",
    options: [],
    solution: "უძრაობის ხახუნის ძალა ანიჭებს სხეულს ცენტრისკენულ აჩქარებას: $F=m\\omega^2r=4\\pi^2\\nu^2mr\\sim\\nu^2$.<br><br>სიხშირის გაორმაგებით $F'=4F$: $4F-F=6$ ნ ⇒ $F=2$ ნ.<br><br><strong>პასუხი:</strong> $2$ ნ.",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  //10
  {
    question: "უძრავად დამაგრებული $M$ მასის ნივთიერი წერტილის გრავიტაციულ ველში დიდი მანძილით დაშორებული წერტილიდან (ამ მანძილზე გრავიტაციული ურთიერთქმედება შეგვიძლია უგულებელვყოთ) $v$ სიჩქარით მოძრაობს $m$ მასის ნივთიერი წერტილი, რომლის სამიზნე პარამეტრია $\\rho$ (იხ. სურ.). იპოვეთ უმცირესი მანძილი ნივთიერ წერტილებს შორის.",
    image: "physics-quizzes/class-9/images/2018-19-q3-2.webp",
    options: [],
    solution: "ცენტრალური ძალის გამო ინახება იმპულსის მომენტი: $mv\\rho=mur$ ($u$ — სიჩქარე უახლოეს წერტილში, სადაც ის რადიუსის მართობულია).<br><br>ენერგიის შენახვა: $\\frac{mv^2}2=\\frac{mu^2}2-\\frac{GMm}r$.<br><br>$u=\\frac{v\\rho}r$ ⇒ $v^2r^2+2GMr-v^2\\rho^2=0$ ⇒ $r=\\frac{\\sqrt{G^2M^2+v^4\\rho^2}-GM}{v^2}$.<br><br><strong>პასუხი:</strong> $r_{min}=\\frac{\\sqrt{G^2M^2+v^4\\rho^2}-GM}{v^2}$.",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy","angular-momentum"],
    grade: 9,
    difficulty: 3,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  }
];
