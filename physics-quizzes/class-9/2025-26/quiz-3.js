const quizData = [
  // 1
  {
    intro: "თუ არ არის სპეციალური მითითება, ჰაერთან ხახუნი უგულებელყავით. სურათებზე მინიშნებული $g$ ვექტორები გრავიტაციის მაჩვენებელია ($g = 10$ მ/წმ$^2$).",
    image: "physics-quizzes/class-9/images/2025-26-q3-1.webp",
    question: "მუდმივი $v$ წირითი სიჩქარით მოძრავი მცირე ზომის სხეული დროის საწყის მომენტში იმყოფებოდა $A$ წერტილში და მცირე დროის შემდეგ აღმოჩნდა $B$ წერტილში (სურ. 1). $B$ წერტილში ნაჩვენები ექვსი ვექტორიდან რომელი მათგანი შეესაბამება ყველაზე მეტად ამ დროში იმპულსის <strong>ცვლილების</strong> $\\Delta\\vec{P}$ ვექტორს?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 3,
    solution: "$\\Delta\\vec P=\\vec P_B-\\vec P_A$. $A$-ში იმპულსი ზევითაა, $B$-ში (წრეწირის ზედა წერტილში, მოძრაობა საათის ისრის მიმართულებით) — მარჯვნივ, მოდულები ტოლია.<br><br>$\\vec P_B-\\vec P_A$ = „მარჯვნივ“ + „ქვევით“: ვექტორი $45^\\circ$-ით ქვევით-მარჯვნივაა მიმართული. ეს $4$-ე ვექტორია.<br><br><strong>პასუხი:</strong> დ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["momentum","circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["conceptual","diagram"],
    method: ["superposition"],
    tagsReviewed: false
  },
  // 2
  {
    question: "$500$ გ მასის მცირე ზომის სხეული, გარკვეული სიგრძის უმასო თოკით ჩამოკიდებულია ჭერზე. თოკი დაუჭიმავ გაშლილ მდგომარეობაში ვერტიკალიდან $60^\\circ$-იანი კუთხით გადახარეს და გაუშვეს ხელი. რამდენი ნიუტონია სხეულის წონა ტრაექტორიის უკიდურესი ქვედა წერტილის გავლის მომენტში?",
    options: ["$4$", "$10$", "$22$", "$6\\sqrt{3}$", "$5\\sqrt{3}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=0{,}5$ კგ, $\\alpha=60^\\circ$<br><strong>საძიებელია:</strong> $P$ ქვედა წერტილში<br><br>ენერგიის შენახვა: $v^2=2gL(1-\\cos60^\\circ)=gL$.<br><br>ქვედა წერტილში: $T-mg=\\frac{mv^2}{L}=mg$, $T=2mg=10$ ნ. წონა თოკის დაჭიმულობის ტოლია: $P=10$ ნ.<br><br><strong>პასუხი:</strong> ბ) $10$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","energy-conservation","weight"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 3
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-2.webp",
    question: "$300$ ნ/მ სიხისტის უმასო ზამბარა ვერტიკალურ მდგომარეობაში შეკუმშეს $8$ სმ-ით და მასზე დადეს $320$ გ მასის ბურთულა (სურ. 2). ზამბარა გაათავისუფლეს. ზამბარიდან „მოწყვეტის“ დონიდან რამდენი სანტიმეტრის ტოლ მაქსიმალურ სიმაღლეზე ახტება ბურთულა?",
    options: ["$22$", "$32$", "$8$", "$12$", "$20$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $k=300$ ნ/მ, $x=8$ სმ, $m=0{,}32$ კგ<br><strong>საძიებელია:</strong> $h$ მოწყვეტის დონიდან<br><br>უმასო ზამბარას ბურთულა ცდება იმ წამს, როცა ზამბარა დეფორმაციას კარგავს — ანუ $8$ სმ-ით ზემოთ.<br><br>ზამბარის ენერგია: $\\frac{kx^2}{2}=\\frac{300\\cdot0{,}0064}{2}=0{,}96$ ჯ. ამ $8$ სმ-ზე ასვლას სჭირდება $mgx=3{,}2\\cdot0{,}08=0{,}256$ ჯ.<br><br>მოწყვეტისას $E_k=0{,}704$ ჯ, $h=\\frac{0{,}704}{3{,}2}=0{,}22$ მ $=22$ სმ.<br><br><strong>პასუხი:</strong> ა) $22$",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","energy-conservation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 4
  {
    question: "$\\alpha$ კუთხით დახრილი სიბრტყის ფუძესთან უძრავად დევს $800$ გ მასის ტვირთი. რამდენი ნიუტონი ძალით უნდა ვიმოქმედოთ ტვირთზე სიბრტყის გასწვრივ, რათა იგი ადგილიდან $5$ მ/წმ$^2$ აჩქარებით დავძრათ? ხახუნის კოეფიციენტი ტვირთსა და სიბრტყის ზედაპირს შორის $0{,}5$-ია. ცნობილია, რომ $\\sin\\alpha = 0{,}6$.",
    options: ["$12$", "$5{,}6$", "$4$", "$3$", "$8$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $m=0{,}8$ კგ, $a=5$ მ/წმ$^2$, $\\mu=0{,}5$, $\\sin\\alpha=0{,}6$<br><strong>საძიებელია:</strong> $F$<br><br>ზემოთ მოძრაობისას სიმძიმის მდგენელიც და ხახუნიც ქვევითაა: $F=m(a+g\\sin\\alpha+\\mu g\\cos\\alpha)$.<br><br>$\\cos\\alpha=0{,}8$: $F=0{,}8(5+6+4)=12$ ნ.<br><br><strong>პასუხი:</strong> ა) $12$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 5
  {
    question: "დედამიწის გარშემო ორ სხვადასხვა წრიულ ორბიტაზე ხელოვნური თანამგზავრის ბრუნვის პერიოდების ფარდობაა $T_1/T_2 = 8$. იპოვეთ შესაბამისი ორბიტების რადიუსების ფარდობა $R_1/R_2$.",
    options: ["$12$", "$2$", "$16$", "$1$", "$4$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $\\frac{T_1}{T_2}=8$<br><strong>საძიებელია:</strong> $\\frac{R_1}{R_2}$<br><br>კეპლერის მესამე კანონი: $T^2\\sim R^3$. $\\frac{R_1}{R_2}=\\left(\\frac{T_1}{T_2}\\right)^{2/3}=8^{2/3}=4$.<br><br><strong>პასუხი:</strong> ე) $4$",
    tags: [],
    area: "mechanics",
    topics: ["kepler","satellites"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 6
  {
    question: "$m$ მასის უძრავმა სხეულმა $2F$ მუდმივი ძალის მოქმედებით $3$ წამში შეიძინა $4v$ სიჩქარე. რამდენ წამში შეიძენს $4m$ მასის უძრავი სხეული $F$ ძალის მოქმედებით $2v$ სიჩქარეს?",
    options: ["$3$", "$5$", "$4$", "$8$", "$12$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m$, $2F$: $3$ წმ-ში $4v$; $4m$, $F$: $2v$<br><strong>საძიებელია:</strong> $t$<br><br>$Ft=m\\Delta v$, ანუ $t=\\frac{m\\Delta v}{F}$.<br><br>პირველი: $3=\\frac{m\\cdot4v}{2F}=\\frac{2mv}{F}$. მეორე: $t=\\frac{4m\\cdot2v}{F}=\\frac{8mv}{F}=4\\cdot3=12$ წმ.<br><br><strong>პასუხი:</strong> ე) $12$",
    tags: [],
    area: "mechanics",
    topics: ["newton-2","uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 7
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-3.webp",
    question: "ჰორიზონტალურ ზედაპირზე მოთავსებულ $10$ კგ მასის ძელზე ზედაპირისადმი $\\alpha = 60^\\circ$-იანი კუთხით მოქმედება დაიწყო $20$ ნ მუდმივმა ძალამ, რის შედეგად მან $10$ მ მანძილის გავლისას $4$ მ/წმ სიჩქარე შეიძინა (სურ. 3). რამდენი ჯოულის ტოლია წინააღმდეგობის ძალების მიერ შესრულებული მუშაობის მოდული?",
    options: ["$22$", "$10$", "$8$", "$10{,}5$", "$20$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m=10$ კგ, $F=20$ ნ, $\\alpha=60^\\circ$, $s=10$ მ, $v=4$ მ/წმ<br><strong>საძიებელია:</strong> $|A_{\\text{წ}}|$<br><br>$F$-ის მუშაობა: $Fs\\cos60^\\circ=100$ ჯ. კინეტიკური ენერგია: $\\frac{10\\cdot16}{2}=80$ ჯ.<br><br>კინეტიკური ენერგიის თეორემა: $100-|A_{\\text{წ}}|=80$, $|A_{\\text{წ}}|=20$ ჯ.<br><br><strong>პასუხი:</strong> ე) $20$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy","work"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "სხეული აისროლეს ვერტიკალურად ზევით $21$ მ/წმ სიჩქარით. ჩათვალეთ, რომ ჰაერის წინააღმდეგობის ძალა სიმძიმის ძალის $10\\%$-ია და დაადგინეთ, ასროლის წერტილიდან რამდენ მეტრ სიმაღლეზე გაუტოლდებიან პირველად კინეტიკური და პოტენციალური ენერგიები ერთმანეთს. პოტენციალური ენერგიის ნულოვანი დონე ასროლის წერტილს დაუკავშირეთ.",
    options: ["$11$", "$10$", "$10{,}5$", "$12$", "$20$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $v_0=21$ მ/წმ, $F_{\\text{წ}}=0{,}1mg$<br><strong>საძიებელია:</strong> $h$, სადაც $E_k=E_p$<br><br>$h$ სიმაღლეზე: $E_k=\\frac{mv_0^2}{2}-(mg+0{,}1mg)h$, $E_p=mgh$.<br><br>$220{,}5m-11mh=10mh$, $h=\\frac{220{,}5}{21}=10{,}5$ მ.<br><br><strong>პასუხი:</strong> გ) $10{,}5$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy","kinetic-potential"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "გლუვ ჰორიზონტალურ ზედაპირზე $v$ სიჩქარით მოძრავი $2m$ მასის მცირე ზომის პირველი დრეკადი ბურთულა ცენტრულად ეჯახება უძრავ $m$ მასის მეორე დრეკად ბურთულას. რისი ტოლია მეორე და პირველი ბურთულების სიჩქარეების ფარდობა დაჯახების შემდეგ? (დაჯახება აბსოლუტურად დრეკადია)",
    options: ["$4$", "$2$", "$12$", "$8$", "$3$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $2m$, $v$ → უძრავი $m$, დრეკადი<br><strong>საძიებელია:</strong> $\\frac{v_2}{v_1}$<br><br>დრეკადი ცენტრული დაჯახებისას: $v_1'=\\frac{m_1-m_2}{m_1+m_2}v=\\frac v3$, $v_2'=\\frac{2m_1}{m_1+m_2}v=\\frac{4v}{3}$.<br><br>$\\frac{v_2'}{v_1'}=4$.<br><br><strong>პასუხი:</strong> ა) $4$",
    tags: [],
    area: "mechanics",
    topics: ["energy-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation","energy-conservation"],
    tagsReviewed: false
  },
  // 10
  {
    question: "გლუვ ჰორიზონტალურ ზედაპირზე $2v$ სიჩქარით მოძრავი $2m$ მასის პლასტელინის ბურთულა ცენტრულად ეჯახება $v$ სიჩქარით შემხვედრად მოძრავ $m$ მასის მეორე პლასტელინის ბურთულას და ეწებება მას. ჩათვალეთ, რომ დაჯახებისას მექანიკური ენერგიის „დანაკარგი“ სრულად გადავიდა სითბურ ენერგიაში და განსაზღვრეთ, თუ რამდენი ჯოულის ტოლია იგი. ცნობილია, რომ $m = 160$ გ და $v = 5$ მ/წმ.",
    options: ["$12$", "$4$", "$8$", "$5$", "$10$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $2m$, $2v$ და $m$, $v$ (შემხვედრი), $m=0{,}16$ კგ, $v=5$ მ/წმ<br><strong>საძიებელია:</strong> $Q$<br><br>იმპულსი: $2m\\cdot2v-mv=3mu$, $u=v$.<br><br>$E_1=\\frac{2m(2v)^2}{2}+\\frac{mv^2}{2}=4{,}5mv^2$, $E_2=\\frac{3mv^2}{2}=1{,}5mv^2$.<br><br>$Q=3mv^2=3\\cdot0{,}16\\cdot25=12$ ჯ.<br><br><strong>პასუხი:</strong> ა) $12$",
    tags: [],
    area: "mechanics",
    topics: ["energy-momentum","momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 11
  {
    question: "$4$ კგ მასის ძელაკი თანაბრად, თავისთავად მოსრიალებს $1$ მ სიმაღლის დახრილი სიბრტყის მქისე (ხაოიან) ზედაპირზე. რამდენი <strong>დეციმეტრის</strong> ტოლია სიბრტყის ფერდის სიგრძე, თუ მასზე ამ ძელაკის თანაბრად ასასრიალებლად სიბრტყის გასწვრივი $50$ ნ ძალის მოდებაა საჭირო.",
    options: ["$8$", "$4$", "$12$", "$10$", "$16$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m=4$ კგ, $h=1$ მ, $F=50$ ნ<br><strong>საძიებელია:</strong> $\\ell$ (დმ)<br><br>თანაბრად ჩამოსრიალებს — ხახუნი ტოლია $mg\\sin\\alpha$-ს. ასასრიალებლად თანაბრად $F=mg\\sin\\alpha+F_{\\text{ხ}}=2mg\\sin\\alpha$.<br><br>$\\sin\\alpha=\\frac{50}{80}=0{,}625$, $\\ell=\\frac{h}{\\sin\\alpha}=1{,}6$ მ $=16$ დმ.<br><br><strong>პასუხი:</strong> ე) $16$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-4.webp",
    question: "$m_1 = 4$ კგ და $m_2 = 9$ კგ მასის ტვირთები გადაბმულია <strong>$2$ კგ მასის თოკით</strong>. ზედა ტვირთზე მოქმედებს ვერტიკალურად ზევით მიმართული $F$ მუდმივი ძალა (სურ. 4). რამდენი ნიუტონია $F$ ძალის მოდული, თუ თოკი ზუსტად შუა წერტილში დაჭიმულია $8$ ნ ძალით.",
    options: ["$8$", "$12$", "$4$", "$22$", "$10$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m_1=4$ კგ, თოკი $2$ კგ, $m_2=9$ კგ, $T_{\\text{შუა}}=8$ ნ<br><strong>საძიებელია:</strong> $F$<br><br>შუა წერტილის ქვემოთ $m_2$ და თოკის ნახევარია: $10$ კგ. $T=10(g+a)=8$, ანუ $g+a=0{,}8$ მ/წმ$^2$ (სისტემა ქვევით აჩქარდება).<br><br>მთელი სისტემა ($15$ კგ): $F=15(g+a)=12$ ნ.<br><br><strong>პასუხი:</strong> ბ) $12$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","newton-2"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 13
  {
    question: "გასროლილი ყუმბარა რაღაც მომენტში აფეთქდა ორ ურთიერთმართობულად მოძრავ $2m$ და $3m$ მასის ნამსხვრევებად, <strong>შესაბამისად</strong> $8$ მ/წმ და $4$ მ/წმ სიჩქარეებით (დედამიწის მიმართ). რამდენი მ/წმ იყო ყუმბარის სიჩქარე აფეთქების მომენტში დედამიწის მიმართ?",
    options: ["$8$", "$12$", "$4$", "$22$", "$3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $2m$, $8$ მ/წმ ⊥ $3m$, $4$ მ/წმ<br><strong>საძიებელია:</strong> $v$<br><br>იმპულსები: $16m$ და $12m$, ურთიერთმართობული. ჯამი: $\\sqrt{16^2+12^2}\\,m=20m$.<br><br>$5m\\cdot v=20m$, $v=4$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 14
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-5.webp",
    question: "$L = 60$ სმ სიგრძის უმასო და უჭიმავ თოკზე გამობმული $m$ მასის მცირე ზომის ბურთულა ბრუნავს ჰორიზონტალურ სიბრტყეში $R$ რადიუსიან წრეწირზე (სურ. 5). რამდენი მ/წმ შეიძლება იყოს ბრუნვის წირითი სიჩქარის მაქსიმალური მნიშვნელობა, თუ თოკი უძლებს არაუმეტეს $2mg$ დაჭიმულობის ძალას.",
    options: ["$8$", "$22$", "$3$", "$4$", "$12$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $L=0{,}6$ მ, $T_{\\max}=2mg$<br><strong>საძიებელია:</strong> $v_{\\max}$<br><br>ვერტიკალურად: $T\\cos\\theta=mg$ ($\\theta$ — კუთხე ვერტიკალთან). $T=2mg$: $\\cos\\theta=\\frac12$, $\\theta=60^\\circ$.<br><br>ჰორიზონტალურად: $T\\sin\\theta=\\frac{mv^2}{R}$, $R=L\\sin\\theta$. $v^2=gL\\sin\\theta\\,\\text{tg}\\,\\theta=10\\cdot0{,}6\\cdot\\frac{\\sqrt3}{2}\\cdot\\sqrt3=9$.<br><br>$v_{\\max}=3$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $3$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 15
  {
    question: "$L = 1$ მ სიგრძის ერთგვაროვანი ღერო თავისი ღერძის გასწვრივი მიმართულებით $v$ სიჩქარით მოძრაობს გლუვ ჰორიზონტალურ ზედაპირზე და გადადის მქისე ჰორიზონტალურ ზედაპირზე. ხახუნის კოეფიციენტი ღეროსა და მქისე ზედაპირს შორის $\\mu = 0{,}3$. რამდენი მ/წმ-ის ტოლი ყოფილა ღეროს $v$ სიჩქარე, თუ იგი მქისე ზედაპირზე $2L$ მანძილის გავლის შემდეგ გაჩერდა?",
    options: ["$8$", "$3$", "$22$", "$4$", "$12$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $L=1$ მ, $\\mu=0{,}3$, გაჩერდა $2L$-ის შემდეგ<br><strong>საძიებელია:</strong> $v$<br><br>ღეროს შესვლისას ხახუნი წრფივად იზრდება $0$-დან $\\mu mg$-მდე (მქისე ზედაპირზე მოხვედრილი ნაწილის პროპორციულად). პირველ $L$-ზე მუშაობა: $\\frac{\\mu mgL}{2}$, შემდეგ $L$-ზე: $\\mu mgL$.<br><br>$\\frac{mv^2}{2}=1{,}5\\mu mgL$, $v^2=3\\mu gL=9$, $v=3$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $3$",
    tags: [],
    area: "mechanics",
    topics: ["friction","work-energy"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 16
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-6.webp",
    question: "ორი ურთიერთმართობული გლუვი სიბრტყიდან ერთი მათგანი ჰორიზონთან $\\alpha$ კუთხეს ადგენს, $\\sin\\alpha = 0{,}8$ (სურ. 6). $m_1$ და $m_2$ მასის მცირე ზომის ძელაკები იდეალურ ჭოჭონაქზე გადადებული უმასო ძაფით არიან გადაბმულნი (ძაფის მონაკვეთები შესაბამისი სიბრტყეების პარალელურია). რამდენი მ/წმ$^2$-ის ტოლია ძელაკების აჩქარება, თუ $m_2 = 6m_1$.",
    options: ["$8$", "$2$", "$4$", "$10$", "$3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\sin\\alpha=0{,}8$, სიბრტყეები მართობულია, $m_2=6m_1$<br><strong>საძიებელია:</strong> $a$<br><br>$m_1$ დევს $\\alpha$ კუთხის სიბრტყეზე ($\\sin\\alpha=0{,}8$), $m_2$ — მეორეზე, რომლის დახრის კუთხეა $90^\\circ-\\alpha$ ($\\sin=0{,}6$).<br><br>მამოძრავებელი ძალები: $m_2g\\cdot0{,}6=3{,}6m_1g$ და $m_1g\\cdot0{,}8$. $m_2$ ჩადის.<br><br>$a=\\frac{3{,}6-0{,}8}{7}g=\\frac{2{,}8}{7}\\cdot10=4$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> გ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","incline-dynamics"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 17
  {
    question: "საკმარისი სიგრძის დახრილი სიბრტყის ფუძესთან ძელაკს სიბრტყის გასწვრივ $8$ მ/წმ სიჩქარე მიანიჭეს, რომელიც უკან (ბიძგის ადგილზე) $4$ მ/წმ სიჩქარით დაბრუნდა. რამდენი მეტრის ტოლია ძელაკის ასვლის მაქსიმალური სიმაღლე?",
    options: ["$8$", "$2$", "$4$", "$10$", "$3$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $v_0=8$ მ/წმ, დაბრუნდა $4$ მ/წმ-ით<br><strong>საძიებელია:</strong> $h$<br><br>ასვლისას $a_1=g(\\sin\\alpha+\\mu\\cos\\alpha)$, დაშვებისას $a_2=g(\\sin\\alpha-\\mu\\cos\\alpha)$; $a_1+a_2=2g\\sin\\alpha$.<br><br>ერთი და იგივე მანძილი $s$: $64=2a_1s$, $16=2a_2s$. შევკრიბოთ: $80=4gs\\sin\\alpha=4gh$.<br><br>$h=\\frac{80}{40}=2$ მ.<br><br><strong>პასუხი:</strong> ბ) $2$",
    tags: [],
    area: "mechanics",
    topics: ["incline-dynamics","friction"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-7.webp",
    question: "სურ. 7-ზე წარმოდგენილია $2$ მ/წმ$^2$ მუდმივი აჩქარებით მოძრავი სხეულის კინეტიკური ენერგიის დროსთან შესაბამისობის დიაგრამა. რამდენი ნიუტონის ტოლია სხეულზე მოქმედი ძალა?",
    options: ["$8$", "$22$", "$12$", "$10$", "$3$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $a=2$ მ/წმ$^2$, $E_k(3)=72$ ჯ, $E_k(0)=0$<br><strong>საძიებელია:</strong> $F$<br><br>უძრაობიდან $3$ წმ-ში $v=2\\cdot3=6$ მ/წმ. $m=\\frac{2E_k}{v^2}=\\frac{144}{36}=4$ კგ.<br><br>$F=ma=8$ ნ.<br><br><strong>პასუხი:</strong> ა) $8$",
    tags: [],
    area: "mechanics",
    topics: ["newton-2","kinetic-potential"],
    grade: 9,
    difficulty: 1,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "თავდაპირველად $2x$-ით გაჭიმული ზამბარას კიდევ $x$-ით გასაჭიმად $200$ ჯ მუშაობა შეასრულეს. რამდენი სანტიმეტრით ყოფილა <strong>თავდაპირველად</strong> გაჭიმული ზამბარა, თუ მისი სიხისტე $200$ კნ/მ-ია?",
    options: ["$10$", "$4$", "$2$", "$22$", "$20$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $2x\\to3x$, $A=200$ ჯ, $k=200$ კნ/მ<br><strong>საძიებელია:</strong> $2x$<br><br>$A=\\frac{k(3x)^2}{2}-\\frac{k(2x)^2}{2}=2{,}5kx^2$.<br><br>$x^2=\\frac{200}{2{,}5\\cdot200000}=4\\cdot10^{-4}$, $x=0{,}02$ მ. თავდაპირველი გაჭიმვა $2x=4$ სმ.<br><br><strong>პასუხი:</strong> ბ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","work"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-8.webp",
    question: "სურ. 8-ზე წარმოდგენილია უმასო, იდეალური ჭოჭონაქთა სისტემა: $F = 1011$ ნ მოდულით და მიმართულებით მუდმივი ძალით ზევით სწევენ $m = 200$ კგ მასის ტვირთს. რამდენ ჯოულ კინეტიკურ ენერგიას შეიძენს ტვირთი ძალის მოდების წერტილის $2$ მ-ით გადაადგილებისას ($2$—$3$ ჭოჭონაქებს შორის თოკი საკმარისი სიგრძის და ვერტიკალური მიმართულებისაა)",
    options: ["$8$", "$22$", "$12$", "$11$", "$2022$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $F=1011$ ნ, $m=200$ კგ, ძალის წერტილი $2$ მ<br><strong>საძიებელია:</strong> $E_k$<br><br>$1$ და $2$ უძრავი ჭოჭონაქებია, $3$ მოძრავია — ტვირთს ორი თოკი იჭერს. ტვირთზე ზევით $2F=2022$ ნ მოქმედებს, ხოლო თოკის ბოლოს $2$ მ-ით გადაადგილებისას ტვირთი $1$ მ-ით ადის.<br><br>$E_k=(2F-mg)h=(2022-2000)\\cdot1=22$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $22$",
    tags: [],
    area: "mechanics",
    topics: ["pulley","work-energy"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-9.webp",
    question: "სურ. 9-ზე ნაჩვენებ სისტემაში საყრდენი ზედაპირი ჰორიზონტალური და გლუვია. ჭოჭონაქები უმასო და იდეალურია. თოკები უმასოა და ნახაზზე მისი მონაკვეთები მხოლოდ ჰორიზონტალური ან შვეული მიმართულებისაა. რამდენი ნიუტონის ტოლია თოკის დაჭიმულობის ძალა პირველ და მეორე ძელაკს შორის მათი მოძრაობისას, თუ $m_1 = m_2 = 1$ კგ და $m_3 = 2$ კგ.",
    options: ["$8$", "$3$", "$10$", "$6$", "$4$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m_1=m_2=1$ კგ, $m_3=2$ კგ<br><strong>საძიებელია:</strong> $T_{12}$<br><br>$m_3$ მოძრავ ჭოჭონაქზე კიდია (თოკის მეორე ბოლო ჭერზეა), ამიტომ მისი აჩქარება ძელაკების აჩქარების ნახევარია: $a_3=\\frac a2$, და მას ზევით $2T$ ექაჩება.<br><br>ძელაკები: $(m_1+m_2)a=T$, $T=2a$. $m_3$: $m_3g-2T=m_3\\frac a2$, $20-4a=a$, $a=4$ მ/წმ$^2$.<br><br>პირველსა და მეორეს შორის: $T_{12}=m_1a=4$ ნ.<br><br><strong>პასუხი:</strong> ე) $4$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","newton-2"],
    grade: 9,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 22
  {
    question: "ნავზე მოქმედი წყლის წინააღმდეგობის ძალა სიჩქარის პირდაპირპროპორციულია. $10$ მ/წმ სიჩქარით თანაბრად მოძრაობისას ნავის ძრავი $500$ ნ წევის ძალას ანვითარებს. რამდენი კილოვატით უნდა გავზარდოთ ძრავას <strong>სიმძლავრე</strong>, რომ თანაბარი მოძრაობის სიჩქარე ორჯერ გაიზარდოს?",
    options: ["$10$", "$22$", "$20$", "$4$", "$15$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $F_{\\text{წ}}=kv$, $v=10$ მ/წმ, $F=500$ ნ<br><strong>საძიებელია:</strong> $\\Delta P$<br><br>თანაბარი მოძრაობისას წევა უდრის წინააღმდეგობას: $k=50$ ნ·წმ/მ. $P_1=500\\cdot10=5$ კვტ.<br><br>$20$ მ/წმ-ზე: $F=1000$ ნ, $P_2=20$ კვტ. ზრდა $15$ კვტ.<br><br><strong>პასუხი:</strong> ე) $15$",
    tags: [],
    area: "mechanics",
    topics: ["power","newton-1"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-10.webp",
    question: "$v$ ჰორიზონტალური სიჩქარით მოძრავი $m$ მასის პლასტელინის მცირე ზომის ბურთულა ცენტრულად ეჯახება $L = 11$ სმ სიგრძის უმასო ძაფზე დაკიდებულ $M = 9m$ მასის ბურთულას და ეწებება მას (სურ. 10). რამდენი მ/წმ-ის ტოლია შეჯახების $v$ სიჩქარე $A$ წერტილში, თუ ბურთულების $C$ წერტილში გავლისას ძაფის დაჭიმულობის ძალა $24mg$-ს ტოლი აღმოჩნდება.",
    options: ["$8$", "$22$", "$4$", "$10$", "$3$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m$, $M=9m$, $L=0{,}11$ მ, $T_C=24mg$<br><strong>საძიებელია:</strong> $v$<br><br>$C$ წერტილი საკიდის დონეზეა (ძაფი ჰორიზონტალურია), ამიტომ სიმძიმე ძაფის გასწვრივ არ მოქმედებს: $T=\\frac{10m\\,v_C^2}{L}=24mg$, $v_C^2=2{,}4gL$.<br><br>ენერგია $A$-დან $C$-მდე ($L$-ით ზემოთ): $u^2=v_C^2+2gL=4{,}4gL=4{,}4\\cdot10\\cdot0{,}11=4{,}84$, $u=2{,}2$ მ/წმ.<br><br>იმპულსი: $mv=10mu$, $v=22$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $22$",
    tags: [],
    area: "mechanics",
    topics: ["energy-momentum","circular-dynamics"],
    grade: 9,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["momentum-conservation","energy-conservation"],
    tagsReviewed: false
  },
  // 24
  {
    question: "ერთიდაიგივე ტოლქმედი ძალის მოქმედებით $m_1$ და $m_2$ მასის თავდაპირველად უძრავმა სხეულებმა ერთიდაიგივე მანძილზე გადაადგილებისას შეიძინეს შესაბამისად $30$ მ/წმ და $40$ მ/წმ სიჩქარეები. რა სიჩქარეს შეიძენს $(m_1 + m_2)$ მასის თავდაპირველად უძრავი სხეული იგივე ტოლქმედი ძალის მოქმედებით იგივე მანძილზე გადაადგილებისას.",
    options: ["$50$", "$10$", "$20$", "$24$", "$70$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $F$, $s$; $m_1\\to30$ მ/წმ, $m_2\\to40$ მ/წმ<br><strong>საძიებელია:</strong> $v$ ($m_1+m_2$)<br><br>$Fs=\\frac{mv^2}{2}$, ანუ $m=\\frac{2Fs}{v^2}$: $m_1+m_2=2Fs\\left(\\frac1{900}+\\frac1{1600}\\right)$.<br><br>$v^2=\\frac{1}{\\frac1{900}+\\frac1{1600}}=\\frac{900\\cdot1600}{2500}=576$, $v=24$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $24$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-9/images/2025-26-q3-11.webp",
    question: "გლუვზედაპირიანი, $R = 2{,}4$ მ რადიუსის ნახევარსფეროს წვეროდან უსაწყისო სიჩქარით სრიალს იწყებს მცირე ზომის სხეული (სურ. 11). რამდენი მ/წმ-ის ტოლი იქნება მისი სიჩქარე ზედაპირიდან „მოწყვეტის“ მომენტში.",
    options: ["$24$", "$22$", "$4$", "$10$", "$3$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $R=2{,}4$ მ<br><strong>საძიებელია:</strong> $v$ მოწყვეტისას<br><br>$\\theta$ კუთხით (ვერტიკალიდან) ჩამოსვლისას: $v^2=2gR(1-\\cos\\theta)$.<br><br>მოწყვეტისას $N=0$: $mg\\cos\\theta=\\frac{mv^2}{R}$, ანუ $v^2=gR\\cos\\theta$.<br><br>$\\cos\\theta=\\frac23$, $v^2=10\\cdot2{,}4\\cdot\\frac23=16$, $v=4$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","energy-conservation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation","free-body"],
    tagsReviewed: false
  }
];
