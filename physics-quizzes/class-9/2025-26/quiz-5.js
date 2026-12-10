const quizData = [
  // 1
  {
    intro: "თუ სპეციალური მითითება არ არის, ჰაერთან ხახუნი უგულებელყავით. $g = 10$ მ/წმ$^2$.",
    question: "უძრავი ლიფტის ჭერზე მიმაგრებულ $25$ ნ/მ სიხისტის უმასო ზამბარაზე ჩამოკიდებულია $500$ გ მასის ტვირთი. ზამბარის სიგრძე ამ დროს $25$ სმ-ია. ვერტიკალურად ზევით რამდენი მ/წმ$^2$ მუდმივი აჩქარებით აამოძრავეს ლიფტი, თუ რხევების შეწყვეტის შემდეგ ზამბარის სიგრძე $29$ სმ გახდა?",
    options: ["$1$", "$5$", "$2$", "$4$", "$3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $k=25$ ნ/მ, $m=0{,}5$ კგ, $\\ell_1=25$ სმ, $\\ell_2=29$ სმ<br><strong>საძიებელია:</strong> $a$<br><br>ზამბარა დამატებით $4$ სმ-ით გაიჭიმა, დრეკადობის ძალა გაიზარდა $\\Delta F=25\\cdot0{,}04=1$ ნ. ეს დამატებითი ძალა ტვირთს აჩქარებას ანიჭებს:<br><br>$a=\\frac{\\Delta F}{m}=\\frac{1}{0{,}5}=2$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> გ) $2$",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","newton-2"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-1.webp",
    question: "ჰორიზონტალურ ზედაპირზე, სწორხაზოვან ლიანდაგზე მუდმივი აჩქარებით მოძრაობს ელმავლით და ექვსი ვაგონით შედგენილი მატარებელი (სურ. 1). თითოეული ვაგონის მასა ერთნაირია და $2$-ჯერ ნაკლებია ელმავლის მასაზე. რამდენი კნ ძალით აწვება ელმავლიდან მეოთხე ვაგონი მეხუთეს, თუ ელმავალზე მოქმედი წევის ძალა $F = 12$ კნ? (წინააღმდეგობის ძალები უგულებელყავით)",
    options: ["$1$", "$5$", "$2$", "$4$", "$3$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> ელმავალი $2m$, $6$ ვაგონი $m$, $F=12$ კნ<br><strong>საძიებელია:</strong> $F_{45}$<br><br>ელმავალი უკანაა და ვაგონებს წინ უბიძგებს. მთელი მატარებელი: $a=\\frac{F}{8m}$.<br><br>მე-$4$ ვაგონი აწვება მე-$5$-ს, რომელიც მე-$6$-თან ერთად ($2m$) ამ აჩქარებით მოძრაობს: $F_{45}=2m\\cdot\\frac{F}{8m}=\\frac{F}{4}=3$ კნ.<br><br><strong>პასუხი:</strong> ე) $3$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","newton-2"],
    grade: 9,
    difficulty: 1,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 3
  {
    question: "$v$ სიჩქარით მოძრავი პლასტილინის ბურთულა დაეჯახა და შეეწება ისეთივე მასის პლასტილინის უძრავ ბურთულას. გარე ძალები არ გაითვალისწინოთ და იპოვეთ ბურთულების ერთობლივი მოძრაობის სიჩქარე შეწებების შემდეგ.",
    options: ["$v$", "$2v$", "$v/2$", "$v/3$", "$3v$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m$, $v$ + უძრავი $m$, შეწებება<br><strong>საძიებელია:</strong> $u$<br><br>$mv=2mu$, $u=\\frac v2$.<br><br><strong>პასუხი:</strong> გ) $v/2$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 4
  {
    question: "$80$ სმ სიმაღლის და $30^\\circ$-ით დახრილი გლუვი სიბრტყის წვეროდან სრიალს იწყებს მცირე ზომის სხეული. რამდენ წამს მოანდომებს იგი ფუძემდე მისვლას?",
    options: ["$0{,}2$", "$0{,}4$", "$0{,}8$", "$\\sqrt{3}/5$", "$\\sqrt{2}/5$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $h=0{,}8$ მ, $\\alpha=30^\\circ$, გლუვი<br><strong>საძიებელია:</strong> $t$<br><br>ფერდის სიგრძე $\\ell=\\frac{h}{\\sin30^\\circ}=1{,}6$ მ, აჩქარება $a=g\\sin30^\\circ=5$ მ/წმ$^2$.<br><br>$t=\\sqrt{\\frac{2\\ell}{a}}=\\sqrt{0{,}64}=0{,}8$ წმ.<br><br><strong>პასუხი:</strong> გ) $0{,}8$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-2.webp",
    question: "$L = 40$ სმ სიგრძის უჭიმვად ძაფზე დაკიდებულია $m$ მასის ბურთულა (სურ. 2). მაქსიმუმ, რამდენი სმ სიმაღლეზე შეიძლება ბურთულას გადახრა, რომ გათავისუფლების შემდეგ წონასწორობის მდებარეობის გავლისას ძაფი არ გაწყდეს? ძაფი უძლებს მაქსიმუმ $1{,}2mg$ დაჭიმულობის ძალას.",
    options: ["$1$", "$6$", "$2$", "$4$", "$3$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $L=40$ სმ, $T_{\\max}=1{,}2mg$<br><strong>საძიებელია:</strong> $h_{\\max}$<br><br>ქვედა წერტილში: $T=mg+\\frac{mv^2}{L}\\le1{,}2mg$, ანუ $v^2\\le0{,}2gL$.<br><br>$v^2=2gh$: $h\\le0{,}1L=4$ სმ.<br><br><strong>პასუხი:</strong> დ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","energy-conservation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 6
  {
    question: "$X$ ღერძის გასწვრივ მოძრავი $2m$ და $m$ მასის ნივთიერი წერტილების მოძრაობის განტოლებებია შესაბამისად: $x = 5 + 9t$ და $x = -3t$ ($x$ და $t$ წარმოდგენილია SI-ში). რამდენი მ/წმ-ის ტოლია წერტილთა სისტემის მასათა ცენტრის სიჩქარის გეგმილი $X$ ღერძზე?",
    options: ["$7$", "$5$", "$2$", "$4$", "$6$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $2m$: $x=5+9t$; $m$: $x=-3t$<br><strong>საძიებელია:</strong> $v_{cx}$<br><br>სიჩქარეები: $9$ და $-3$ მ/წმ. $v_c=\\frac{2m\\cdot9+m\\cdot(-3)}{3m}=\\frac{15}{3}=5$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $5$",
    tags: [],
    area: "mechanics",
    topics: ["center-of-mass"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-3.webp",
    question: "რამდენი ნ·მ-ის ტოლია სურ. 3-ზე ნაჩვენებ ძალთა ჯამური მაბრუნებელი მომენტი $O$ ბრუნვის ღერძის მიმართ, თუ $F_1 = 200$ ნ; $F_2 = 400$ ნ; $F_3 = 300$ ნ და $F_4 = 100$ ნ.",
    options: ["$0$", "$2$", "$4$", "$6$", "$8$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $F_1=200$, $F_2=400$, $F_3=300$, $F_4=100$ ნ, უჯრა $1$ სმ<br><strong>საძიებელია:</strong> $M$<br><br>მხარი — მანძილი $O$-დან ძალის მოქმედების წრფემდე (ბადით):<br>$F_1$ (ქვევით, $O$-დან $3$ სმ მარცხნივ): $200\\cdot3=600$ ნ·სმ, საათის ისრის საწინააღმდეგოდ.<br>$F_2$ (ზევით, $1$ სმ მარცხნივ): $400\\cdot1=400$ ნ·სმ, საათის ისრის მიმართულებით.<br>$F_3$ (მარჯვნივ, $2$ სმ ზემოთ): $300\\cdot2=600$ ნ·სმ, საათის ისრის მიმართულებით.<br>$F_4$-ის წრფე $O$-ზე გადის: $0$.<br><br>ჯამი: $600-400-600=-400$ ნ·სმ, მოდულით $4$ ნ·მ (საათის ისრის მიმართულებით).<br><br><strong>პასუხი:</strong> გ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["torque"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "ჰორიზონტალურ სწორ ლიანდაგზე $0{,}4$ მ/წმ სიჩქარით მოძრავი $m = 100$ ტ მასის ვაგონი ეჯახება იგივე მასის უძრავ ვაგონს და ებმის მას. რამდენი კილოჯოული ენერგია გამოიყოფა ამ დროს სითბური ენერგიის სახით?",
    options: ["$1$", "$5$", "$2$", "$4$", "$3$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=100$ ტ, $v=0{,}4$ მ/წმ + უძრავი $m$<br><strong>საძიებელია:</strong> $Q$<br><br>$u=\\frac v2=0{,}2$ მ/წმ.<br><br>$Q=\\frac{mv^2}{2}-\\frac{2mu^2}{2}=\\frac{mv^2}{4}=\\frac{10^5\\cdot0{,}16}{4}=4000$ ჯ $=4$ კჯ.<br><br><strong>პასუხი:</strong> დ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["energy-momentum","momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 9
  {
    question: "დედამიწის ზედაპირიდან $h = 20$ მ სიმაღლეზე მდებარე წერტილიდან $20$ მ/წმ სიჩქარით გაისროლეს $1$ კგ მასის სხეული, რომელიც ზედაპირს $22$ მ/წმ სიჩქარით დაეცა. რამდენი ჯოულის ტოლია ამ დროს ჰაერის წინააღმდეგობის ძალის მიერ შესრულებული მუშაობის მოდული?",
    options: ["$158$", "$242$", "$316$", "$400$", "$200$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $h=20$ მ, $v_0=20$ მ/წმ, $v=22$ მ/წმ, $m=1$ კგ<br><strong>საძიებელია:</strong> $|A_{\\text{წ}}|$<br><br>საწყისი ენერგია: $mgh+\\frac{mv_0^2}{2}=200+200=400$ ჯ. საბოლოო: $\\frac{22^2}{2}=242$ ჯ.<br><br>$|A_{\\text{წ}}|=400-242=158$ ჯ.<br><br><strong>პასუხი:</strong> ა) $158$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-4.webp",
    question: "$R = 12$ სმ რადიუსის წრიული ერთგვაროვანი ფირფიტიდან ამოჭრილია $6$ სმ რადიუსის წრე. რამდენი სანტიმეტრით არის დაშორებული ფირფიტის მასათა $M$ ცენტრი გეომეტრიულ $O$ ცენტრს (სურ. 4)?",
    options: ["$1{,}0$", "$1{,}5$", "$2{,}0$", "$2{,}5$", "$3{,}0$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $R=12$ სმ, ამოჭრილი $r=6$ სმ (ცენტრი $O$-დან $6$ სმ-ზე)<br><strong>საძიებელია:</strong> $OM$<br><br>ამოჭრილი წრე $O$-ზე გადის, მისი ცენტრი $O$-დან $6$ სმ-ითაა. მასები ფართობების პროპორციულია: მთელი $144$, ამოჭრილი $36$, დარჩენილი $108$ (პირობით ერთეულებში).<br><br>მთელი ფირფიტის მასათა ცენტრი $O$-შია: $108\\cdot x_M+36\\cdot6=0$, $x_M=-2$ სმ.<br><br>$M$ დაშორებულია $O$-ს $2$ სმ-ით (ამოჭრის საპირისპირო მხარეს).<br><br><strong>პასუხი:</strong> გ) $2{,}0$",
    tags: [],
    area: "mechanics",
    topics: ["center-of-mass"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 11
  {
    question: "სხეული $2$ წამის განმავლობაში $3$ მ-ით წრფივად გადაადგილდა. ამ დროს მასზე მოქმედი ერთ-ერთი მუდმივი $F = 8$ ნ ძალა გადაადგილებასთან $60^\\circ$-იან კუთხეს ქმნიდა. რამდენი ვატი სიმძლავრე განავითარა $F$ ძალამ ამ დროს?",
    options: ["$3$", "$5$", "$2$", "$4$", "$6$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $s=3$ მ, $t=2$ წმ, $F=8$ ნ, $60^\\circ$<br><strong>საძიებელია:</strong> $P$<br><br>$A=Fs\\cos60^\\circ=8\\cdot3\\cdot0{,}5=12$ ჯ, $P=\\frac{12}{2}=6$ ვტ.<br><br><strong>პასუხი:</strong> ე) $6$",
    tags: [],
    area: "mechanics",
    topics: ["power","work"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "თუ რომელიმე პლანეტისთვის პირველი კოსმოსური სიჩქარეა $v$, მაშინ რისი ტოლია მეორე კოსმოსური სიჩქარე მისთვის?",
    options: ["$\\sqrt{2}\\,v$", "$2\\sqrt{2}\\,v$", "$2v$", "$3v/2$", "$\\sqrt{3}\\,v$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $v_1=v$<br><strong>საძიებელია:</strong> $v_2$<br><br>$v_1=\\sqrt{\\frac{GM}{R}}$ (წრიული ორბიტა ზედაპირთან), $v_2=\\sqrt{\\frac{2GM}{R}}$ (სრული ენერგია ნულია).<br><br>$v_2=\\sqrt2\\,v$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{2}\\,v$",
    tags: [],
    area: "mechanics",
    topics: ["satellites","gravitational-energy"],
    grade: 9,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "დედამიწის პოლუსიდან ვერტიკალურად ზევით ასროლილმა სხეულმა დედამიწის ხუთი რადიუსის ტოლ სიმაღლეს მიაღწია: $H = 5R$. რა სიჩქარით აუსროლიათ სხეული? დედამიწის $R$ რადიუსი და ვარდნის $g$ აჩქარება პოლუსზე ცნობილია.",
    options: ["$\\sqrt{\\dfrac{5R}{3g}}$", "$\\sqrt{\\dfrac{3gR}{5}}$", "$\\sqrt{\\dfrac{4gR}{5}}$", "$\\sqrt{\\dfrac{5gR}{3}}$", "$\\sqrt{\\dfrac{5g}{3R}}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $H=5R$, $g$, $R$<br><strong>საძიებელია:</strong> $v_0$<br><br>დიდ სიმაღლეზე $mgh$ აღარ გამოდგება — ვიყენებთ $E_p=-\\frac{GMm}{r}$, $GM=gR^2$.<br><br>$\\frac{v_0^2}{2}-\\frac{GM}{R}=-\\frac{GM}{6R}$, $v_0^2=2gR\\left(1-\\frac16\\right)=\\frac{5gR}{3}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{\\dfrac{5gR}{3}}$",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 14
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-5.webp",
    question: "$AB = 12$ დმ სიგრძის და $m$ მასის ერთგვაროვან ღეროზე წამოცმულია $m_1 = 5m$ და $m_2 = 3m$ მცირე ზომის ბურთულები ისე, რომ $BC = 2$ დმ (სურ. 5). $A$ ბოლოდან რამდენი დეციმეტრითაა დაშორებული ღერო + ბურთულების სისტემის მასათა ცენტრი?",
    options: ["$5$", "$4$", "$3$", "$2$", "$1$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $AB=12$ დმ, $m$; $A$-ში $5m$, $C$-ში $3m$, $BC=2$ დმ<br><strong>საძიებელია:</strong> $x_c$ ($A$-დან)<br><br>ღეროს მასათა ცენტრი შუაშია ($6$ დმ), $C$ არის $10$ დმ-ზე.<br><br>$x_c=\\frac{5m\\cdot0+m\\cdot6+3m\\cdot10}{9m}=\\frac{36}{9}=4$ დმ.<br><br><strong>პასუხი:</strong> ბ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["center-of-mass"],
    grade: 9,
    difficulty: 1,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "მიიჩნიეთ, რომ დედამიწისთვის პირველი კოსმოსური სიჩქარე $8$ კმ/წმ-ის ტოლია. რამდენი კმ/წმ-ის ტოლი იქნება პირველი კოსმოსური სიჩქარე $4$-ჯერ მეტი სიმკვრივისა და $2$-ჯერ ნაკლები რადიუსის მქონე პლანეტისთვის?",
    options: ["$4$", "$8\\sqrt{2}$", "$8$", "$16$", "$16\\sqrt{2}$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $v_{1\\text{დ}}=8$ კმ/წმ, $\\rho'=4\\rho$, $R'=\\frac R2$<br><strong>საძიებელია:</strong> $v_1'$<br><br>$v_1=\\sqrt{\\frac{GM}{R}}=\\sqrt{\\frac{G\\rho\\frac43\\pi R^3}{R}}\\sim R\\sqrt\\rho$.<br><br>$\\frac{v_1'}{v_1}=\\frac12\\cdot\\sqrt4=1$, $v_1'=8$ კმ/წმ.<br><br><strong>პასუხი:</strong> გ) $8$",
    tags: [],
    area: "mechanics",
    topics: ["satellites","universal-gravitation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 16
  {
    question: "$100$ კგ მასის ხელოვნური თანამგზავრი ბრუნავს დედამიწის გარშემო $5R_{\\text{დ}}$ რადიუსიან წრიულ ორბიტაზე. გაითვალისწინეთ დედამიწა – თანამგზავრის ურთიერთქმედების პოტენციალური ენერგია და განსაზღვრეთ, თუ რამდენი მეგაჯოულის ტოლია მისი სრული მექანიკური ენერგია? ჩათვალეთ, რომ $R_{\\text{დ}} = 6400$ კმ.",
    options: ["$-64$", "$-640$", "$-320$", "$-960$", "$-96$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=100$ კგ, $r=5R$, $R=6400$ კმ<br><strong>საძიებელია:</strong> $E$<br><br>წრიულ ორბიტაზე $\\frac{mv^2}{2}=\\frac{GMm}{2r}$, ამიტომ $E=\\frac{mv^2}{2}-\\frac{GMm}{r}=-\\frac{GMm}{2r}$.<br><br>$GM=gR^2$: $E=-\\frac{gRm}{10}=-\\frac{10\\cdot6{,}4\\cdot10^6\\cdot100}{10}=-6{,}4\\cdot10^8$ ჯ $=-640$ მჯ.<br><br><strong>პასუხი:</strong> ბ) $-640$",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy","satellites"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-6.webp",
    question: "$18$ სმ სიგრძის უმასო ღერო $A$ ბოლოთი სახსრულადაა მიმაგრებული ვერტიკალურ კედელზე და ჰორიზონტალურ მდგომარეობაშია $B$ ბოლოზე გამობმული $30$ სმ სიგრძის მსუბუქი $BC$ თოკის მეშვეობით. $B$ ბოლოზე ძაფით ჩამოკიდებულია $m = 400$ გ მასის ბურთულა (სურ. 6). რამდენი ნიუტონის ტოლია ღეროში აღძრული დრეკადობის ძალა?",
    options: ["$1{,}0$", "$1{,}5$", "$2{,}0$", "$2{,}5$", "$3{,}0$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $AB=18$ სმ, $BC=30$ სმ, $m=0{,}4$ კგ<br><strong>საძიებელია:</strong> $N$ (ღეროში)<br><br>$AC=\\sqrt{30^2-18^2}=24$ სმ. $B$ წერტილის წონასწორობა: თოკის დაჭიმულობის ვერტიკალური მდგენელი ტვირთის წონას აწონასწორებს, ჰორიზონტალური კი — ღეროს ძალას.<br><br>$T\\cdot\\frac{24}{30}=mg=4$ ნ, $T=5$ ნ. $N=T\\cdot\\frac{18}{30}=3$ ნ (ღერო შეკუმშულია).<br><br><strong>პასუხი:</strong> ე) $3{,}0$",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium","vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 18
  {
    question: "პლანეტის გარშემო ელიფსურ ორბიტაზე გამორთული ძრავით მოძრაობს ორი თანამგზავრი. მეორე თანამგზავრის ბრუნვის პერიოდი $64$-ჯერ მეტია პირველი თანამგზავრის ბრუნვის პერიოდზე. იპოვეთ მეორე თანამგზავრის დიდი ნახევარღერძის შეფარდება პირველი თანამგზავრის დიდ ნახევარღერძთან.",
    options: ["$4$", "$8$", "$16$", "$32$", "$128$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\frac{T_2}{T_1}=64$<br><strong>საძიებელია:</strong> $\\frac{a_2}{a_1}$<br><br>$T^2\\sim a^3$: $\\frac{a_2}{a_1}=64^{2/3}=16$.<br><br><strong>პასუხი:</strong> გ) $16$",
    tags: [],
    area: "mechanics",
    topics: ["kepler"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 19
  {
    question: "$xOy$ საკოორდინატო სიბრტყეზე თანაბრად მოძრაობს $2$ კგ მასის ნივთიერი წერტილი. ამ წერტილის სიჩქარის გეგმილებია: $v_x = 6$ მ/წმ და $v_y = 8$ მ/წმ. რამდენი კგ·მ/წმ-ის ტოლია წერტილის იმპულსი?",
    options: ["$11$", "$9$", "$7$", "$20$", "$30$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=2$ კგ, $v_x=6$, $v_y=8$ მ/წმ<br><strong>საძიებელია:</strong> $p$<br><br>$v=\\sqrt{36+64}=10$ მ/წმ, $p=mv=20$ კგ·მ/წმ.<br><br><strong>პასუხი:</strong> დ) $20$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "პლანეტა მოძრაობს $M$ მასის ვარსკვლავის გარშემო ელიფსურ ორბიტაზე, მინიმალური დაშორება პლანეტისა და ვარსკვლავის ცენტრებს შორის არის $R$, ხოლო მაქსიმალური დაშორება კი $5R$. იპოვეთ პლანეტის ბრუნვის პერიოდი.",
    options: ["$12\\pi R\\sqrt{\\dfrac{6R}{GM}}$", "$2\\pi R\\sqrt{\\dfrac{R}{GM}}$", "$2\\pi R\\sqrt{\\dfrac{3R}{GM}}$", "$10\\pi R\\sqrt{\\dfrac{5R}{GM}}$", "$6\\pi R\\sqrt{\\dfrac{3R}{GM}}$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $r_{\\min}=R$, $r_{\\max}=5R$, $M$<br><strong>საძიებელია:</strong> $T$<br><br>დიდი ნახევარღერძი: $a=\\frac{R+5R}{2}=3R$. კეპლერის მესამე კანონით ელიფსის პერიოდი ისეთივეა, როგორც $a$ რადიუსის წრიული ორბიტის:<br><br>$T=2\\pi\\sqrt{\\frac{a^3}{GM}}=2\\pi\\cdot3R\\sqrt{\\frac{3R}{GM}}=6\\pi R\\sqrt{\\frac{3R}{GM}}$.<br><br><strong>პასუხი:</strong> ე) $6\\pi R\\sqrt{\\dfrac{3R}{GM}}$",
    tags: [],
    area: "mechanics",
    topics: ["kepler"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "$R$ რადიუსიანი პლანეტის გარშემო ელიფსურ ორბიტაზე ბრუნავს თანამგზავრი, რომლის მინიმალური დაშორება პლანეტის ზედაპირიდან არის $h$, მაქსიმალური დაშორება კი — $H$. მინიმალური დაშორებისას თანამგზავრის სიჩქარეა $v$. რისი ტოლია მისი სიჩქარე მაქსიმალური დაშორებისას?",
    options: ["$\\dfrac{2R+h}{2R+H}\\cdot v$", "$\\dfrac{R+h}{R-H}\\cdot v$", "$\\dfrac{R+h}{R+H}\\cdot v$", "$\\dfrac{R+H}{R+h}\\cdot v$", "$\\dfrac{R-h}{R-H}\\cdot v$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $r_{\\min}=R+h$, $r_{\\max}=R+H$, $v_{\\min r}=v$<br><strong>საძიებელია:</strong> $v'$<br><br>ორბიტის უახლოეს და უშორეს წერტილებში სიჩქარე რადიუსის მართობულია. კეპლერის მეორე კანონით (იმპულსის მომენტის შენახვა): $v(R+h)=v'(R+H)$.<br><br>$v'=\\frac{R+h}{R+H}v$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{R+h}{R+H}\\cdot v$",
    tags: [],
    area: "mechanics",
    topics: ["kepler","angular-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    image: "physics-quizzes/class-9/images/2025-26-q5-7.webp",
    question: "$R$ რადიუსიანი პლანეტის გარშემო ელიფსურ ორბიტაზე ბრუნავს თანამგზავრი ზედაპირიდან $h = R$ მინიმალური და $H = 5R$ მაქსიმალური დაშორებით (სურ. 7). დაადგინეთ თანამგზავრის კინეტიკური ენერგიების ფარდობა $A$ და $B$ წერტილებში: $E_{\\text{კინ}}(A)/E_{\\text{კინ}}(B)$.",
    options: ["$9$", "$6$", "$5$", "$3$", "$1$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $h=R$, $H=5R$<br><strong>საძიებელია:</strong> $\\frac{E_k(A)}{E_k(B)}$<br><br>$A$ — უახლოესი წერტილი: $r_A=2R$; $B$ — უშორესი: $r_B=6R$.<br><br>$v_Ar_A=v_Br_B$: $\\frac{v_A}{v_B}=3$, $\\frac{E_k(A)}{E_k(B)}=9$.<br><br><strong>პასუხი:</strong> ა) $9$",
    tags: [],
    area: "mechanics",
    topics: ["kepler","angular-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 23
  {
    question: "ჰორიზონტალურ ზედაპირზე მოთავსებულ დიდი ზომის ცილინდრულ ჭურჭელში ასხია $H$ სიმაღლის წყალი, რომელსაც ფსკერიდან $h = 1$ დმ სიმაღლეზე აქვს მცირე ზომის ნახვრეტი. ნახვრეტიდან წყლის ჭავლი ჰორიზონტალურად გამოედინება და ზედაპირს ჭურჭლის ძირიდან $S = 4$ დმ მანძილზე ეხება. რამდენი დეციმეტრის ტოლია $H$?",
    options: ["$5$", "$4$", "$3$", "$2$", "$6$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $h=1$ დმ, $S=4$ დმ<br><strong>საძიებელია:</strong> $H$<br><br>ტორიჩელის ფორმულა: $v=\\sqrt{2g(H-h)}$. ვარდნის დრო: $t=\\sqrt{\\frac{2h}{g}}$.<br><br>$S=vt=2\\sqrt{(H-h)h}$: $16=4(H-1)\\cdot1$, $H=5$ დმ.<br><br><strong>პასუხი:</strong> ა) $5$",
    tags: [],
    area: "mechanics",
    topics: ["torricelli","horizontal-launch"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "ჰორიზონტისადმი $30^\\circ$-იანი კუთხით დახრილ გლუვ სიბრტყეზე დადეს ძელაკი. რამდენი მ/წმ$^2$ აჩქარებით ჩამოსრიალდება იგი სიბრტყეზე?",
    options: ["$4$", "$5$", "$6$", "$8$", "$10$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $\\alpha=30^\\circ$, გლუვი<br><strong>საძიებელია:</strong> $a$<br><br>$a=g\\sin30^\\circ=5$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ბ) $5$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "ჰორიზონტალურ ზედაპირზე დევს $M = 2$ კგ მასის ერთგვაროვანი ფიცარი. ხახუნის კოეფიციენტი ფიცარსა და ზედაპირს შორის $\\mu = 0{,}4$-ია. ფიცარზე მოქმედებენ ჰორიზონტალური მიმართულების $F = 18$ ნ მუდმივი ძალით. რამდენი ნიუტონის ტოლია ამ დროს ზედაპირსა და ფიცარს შორის აღძრული ხახუნის ძალა?",
    options: ["$0$", "$10$", "$8$", "$13$", "$18$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $M=2$ კგ, $\\mu=0{,}4$, $F=18$ ნ<br><strong>საძიებელია:</strong> $F_{\\text{ხ}}$<br><br>უძრაობის ხახუნის მაქსიმუმი: $\\mu Mg=8$ ნ $<18$ ნ — ფიცარი სრიალებს.<br><br>სრიალის ხახუნი: $F_{\\text{ხ}}=\\mu Mg=8$ ნ.<br><br><strong>პასუხი:</strong> გ) $8$",
    tags: [],
    area: "mechanics",
    topics: ["friction"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }
];
