const quizData = [
  // 1
  {intro:"თავისუფალი ვარდნის აჩქარება ყველგან მიიღეთ $g ≈ 10$ მ/წმ$^2$",
    image: "physics-quizzes/class-9/images/image--9.webp",
    question: "$m_{1}=0{,}5$ კგ მასის და $R$ რადიუსის ჭოჭონაქის მასა თანაბრადაა განაწილებული მის ფერსოზე (ასეთი ჭოჭონაქის ინერციის მომენტი მისი ღერძის მიმართ არის $m_{1}R^{2}$). ჭოჭონაქზე გადადებული უმასო თოკის ბოლოებზე დაკიდებულია $m_{2}=0{,}9$ კგ და $m_{3}=0{,}6$ კგ მასის სხეულები. თოკსა და ჭოჭონაქს შორის ხახუნი იმდენად დიდია, რომ თოკი არ სრიალებს ჭოჭონაქზე. იპოვეთ, რა აჩქარებით მოძრაობენ სხეულები. ხახუნი ჭოჭონაქის ღერძში უმნიშვნელოა.",
    options: ["$1\\ \\text{მ/წმ}^2$", "$1{,}5\\ \\text{მ/წმ}^2$", "$2\\ \\text{მ/წმ}^2$", "$2{,}5\\ \\text{მ/წმ}^2$", "$3\\ \\text{მ/წმ}^2$"],
 correct: 1,
    solution: "$m_2g-T_2=m_2a$, $T_3-m_3g=m_3a$; ჭოჭონაქისთვის $(T_2-T_3)R=m_1R^2\\cdot\\frac aR$ ⇒ $T_2-T_3=m_1a$.<br><br>შეკრებით: $(m_2-m_3)g=(m_1+m_2+m_3)a$ ⇒ $a=\\frac{0{,}3\\cdot10}{2}=1{,}5$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ბ) $1{,}5\\ \\text{მ/წმ}^2$",
    tags: [],
    area: "mechanics",
    topics: ["rotation-dynamics","connected-bodies","moment-of-inertia"],
    grade: 9,
    difficulty: 3,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 2
  {image: "physics-quizzes/class-9/images/image--10.webp",
    question: "თანამგზავრი დედამიწის გარშემო ბრუნავს წრიულ ორბიტაზე, რომლის რადიუსია $5R$, სადაც $R$ დედამიწის რადიუსია. ამ დროს თანამგზავრის ბრუნვის პერიოდია $T$. სამუხრუჭე მოწყობილობის მცირე დროით ჩართვის შემდეგ თანამგზავრის სიჩქარე შემცირდა, რის გამო მან დაიწყო მოძრაობა დედამიწის შემხებ ელიფსურ ორბიტაზე. სიჩქარის შემცირებიდან რა დროის შემდეგ დაეშვება თანამგზავრი დედამიწაზე? (ანუ რა დროში მივა $A$ წერტილიდან $B$ წერტილში)",
     options: ["$\\sqrt{\\frac{27}{500}}T$", "$\\sqrt{\\frac{18}{500}}T$", "$\\sqrt{\\frac{9}{500}}T$", "$\\sqrt{\\frac{8}{500}}T$", "$\\sqrt{\\frac{4}{500}}T$"],
 correct: 0,
    solution: "ელიფსის აპოგეა $5R$-ზეა, პერიგეა — $R$-ზე: დიდი ნახევარღერძი $a=\\frac{5R+R}{2}=3R$.<br><br>კეპლერის მესამე კანონით $T_ე=T\\left(\\frac{3R}{5R}\\right)^{3/2}=T\\sqrt{\\frac{27}{125}}$.<br><br>$A$-დან $B$-მდე ნახევარი ბრუნია: $t=\\frac{T_ე}{2}=T\\sqrt{\\frac{27}{500}}$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{\\frac{27}{500}}T$",
    tags: [],
    area: "mechanics",
    topics: ["kepler","satellites"],
    grade: 9,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "$16$ კგ მასის სილიანი ურიკა ხახუნის გარეშე მოძრაობს ჰორიზონტალურ ზედაპირზე $1$ მ/წმ სიჩქარით. ურიკას ხვდება და მასში რჩება შემხვედრი მიმართულებით $8$ მ/წმ სიჩქარით მოძრავი $4$ კგ მასის ქვა. რა სიჩქარით იმოძრავებს ურიკა ამის შემდეგ?",
    options: ["$3{,}2\\ \\text{მ/წმ}$", "$1{,}6\\ \\text{მ/წმ}$", "$0{,}8\\ \\text{მ/წმ}$", "$0{,}4\\ \\text{მ/წმ}$", "$0{,}2\\ \\text{მ/წმ}$"],

    correct: 2,
    solution: "$16\\cdot1-4\\cdot8=20v$ ⇒ $v=-0{,}8$ მ/წმ — ურიკა $0{,}8$ მ/წმ სიჩქარით ქვის მიმართულებით იმოძრავებს.<br><br><strong>პასუხი:</strong> გ) $0{,}8\\ \\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 4
  {
    question: "ტბის ზედაპირზე რაღაც სიჩქარით მოძრაობს $50$ კგ მასის ნავი და მასში ზის $60$ კგ მასის ყმაწვილი. ყმაწვილი გადახტა წყალში ნავის მოძრაობის მიმართულებით, წყლის მიმართ $4$ მ/წმ სიჩქარით, რის გამო ნავი ამოძრავდა თავდაპირველი მოძრაობის საპირისპიროდ მიმართული მოდულით იმავე სიჩქარით, რომლითაც თავიდან მოძრაობდა. განსაზღვრეთ ეს სიჩქარე.",
        options: ["$0{,}6\\ \\text{მ/წმ}$", "$0{,}8\\ \\text{მ/წმ}$", "$1\\ \\text{მ/წმ}$", "$1{,}2\\ \\text{მ/წმ}$", "$1{,}5\\ \\text{მ/წმ}$"],

  correct: 4,
    solution: "$(50+60)v=60\\cdot4-50v$ ⇒ $160v=240$ ⇒ $v=1{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $1{,}5\\ \\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 5
  {
    question: "თუ $1$ კგ მასის სხეულის კოორდინატი იცვლება $x=24-5t+t^{2}$ კანონით, მაშინ მოძრაობის დაწყებიდან $5$ წამის შემდეგ მისი იმპულსია",
      options: ["$5\\text{კგ}\\cdot\\text{მ/წმ}$", "$2\\text{კგ}\\cdot\\text{მ/წმ}$", "$7\\text{კგ}\\cdot\\text{მ/წმ}$", "$13\\text{კგ}\\cdot\\text{მ/წმ}$", "$10\\text{კგ}\\cdot\\text{მ/წმ}$"],
 correct: 0,
    solution: "$v_x=-5+2t$ ⇒ $t=5$ წმ-ზე $v=5$ მ/წმ ⇒ $p=5$ კგ$\\cdot$მ/წმ.<br><br><strong>პასუხი:</strong> ა) $5\\text{კგ}\\cdot\\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum","uniform-accel"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "სხეული აისროლეს ვერტიკალურად ზევით $12$ მ/წმ სიჩქარით. ასროლის წერტილიდან რა სიმაღლეზე იქნება მისი კინეტიკური ენერგია პოტენციურზე $3$ ჯერ მეტი?",
        options: ["$5{,}4\\ \\text{მ}$", "$2{,}4\\ \\text{მ}$", "$2{,}2\\ \\text{მ}$", "$1{,}8\\ \\text{მ}$", "$1{,}4\\ \\text{მ}$"],

 correct: 3,
    solution: "$E_k=3E_p$ ⇒ $E_p=\\frac14\\cdot\\frac{mv_0^2}{2}$ ⇒ $h=\\frac{v_0^2}{8g}=\\frac{144}{80}=1{,}8$ მ.<br><br><strong>პასუხი:</strong> დ) $1{,}8\\ \\text{მ}$",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 7
  {
    question: "$150$ გ მასის ბურთი მართობულად დაეცა კედელს $4$ მ/წმ სიჩქარით და იმავე სიჩქარით აირეკლა. განსაზღვრეთ ბურთის იმპულსის ცვლილების მოდული.",
    options: ["$0{,}15\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$0{,}6\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$0{,}8\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$1{,}2\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$1{,}5\\ \\text{კგ}\\cdot\\text{მ/წმ}$"],

    correct: 3,
    solution: "$\\Delta p=2mv=2\\cdot0{,}15\\cdot4=1{,}2$ კგ$\\cdot$მ/წმ.<br><br><strong>პასუხი:</strong> დ) $1{,}2\\ \\text{კგ}\\cdot\\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$40$ მ/წმ სიჩქარით მოძრავი $5$ ტ მასის თვითმფრინავი გამორთული ძრავით $100$ მ სიმაღლიდან დაეშვა ასაფრენ ბილიკზე. ბილიკზე დაშვების მომენტში მისი სიჩქარე იყო $20$ მ/წმ. განსაზღვრეთ ჰაერის წინააღმდეგობის ძალის მუშაობა თვითმფრინავის ჰაერში მოძრაობისას.",
      options: ["$-10^7\\text{ჯ}$", "$-8 \\cdot 10^6\\text{ჯ}$", "$-9 \\cdot 10^6\\text{ჯ}$", "$-7 \\cdot 10^6\\text{ჯ}$", "$-6 \\cdot 10^6\\text{ჯ}$"],

   correct: 1,
    solution: "$A_{წ}=\\frac{mv_2^2}{2}-\\frac{mv_1^2}{2}-mgh=\\frac{5000(400-1600)}{2}-5000\\cdot10\\cdot100=-3\\cdot10^6-5\\cdot10^6=-8\\cdot10^6$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $-8 \\cdot 10^6\\text{ჯ}$",
    tags: [],
    area: "mechanics",
    topics: ["work-energy"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "$1$ კგ და $2$ კგ მასის არადრეკადი ბურთულები მოძრაობენ შემხვედრი მიმართულებით სიჩქარეებით $1$ მ/წმ და $2$ მ/წმ შესაბამისად. რა სიჩქარით იმოძრავებენ ბურთულები შეწებების შემდეგ?",
    options: ["$0{,}6\\ \\text{მ/წმ}$", "$0{,}8\\ \\text{მ/წმ}$", "$1\\ \\text{მ/წმ}$", "$1{,}2\\ \\text{მ/წმ}$", "$1{,}5\\ \\text{მ/წმ}$"],
  correct: 2,
    solution: "$2\\cdot2-1\\cdot1=3v$ ⇒ $v=1$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $1\\ \\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 10
  {
    question: "თუ პლანეტის გარშემო წრიულ ორბიტაზე მოძრავი თანამგზავრის კინეტიკური ენერგია არის $K$, მაშინ მისი პლანეტასთან ურთიერთქმედების პოტენციური ენერგია იქნება:",
     options: ["$K$", "$-K$", "$-\\frac{1}{2}K$", "$-2K$", "$2K$"],

    correct: 3,
    solution: "$\\frac{mv^2}{r}=\\frac{GMm}{r^2}$ ⇒ $K=\\frac{GMm}{2r}$; $U=-\\frac{GMm}{r}=-2K$.<br><br><strong>პასუხი:</strong> დ) $-2K$",
    tags: [],
    area: "mechanics",
    topics: ["gravitational-energy","satellites"],
    grade: 9,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "სამი ძალის მოქმედებით სხეული იმყოფება წონასწორობაში. ამ ძალებიდან ორი, $5$ ნ და $3$ ნ ძალები, ერთმანეთისადმი $60^{\\circ}$ კუთხით არიან მიმართული. იპოვეთ მესამე ძალის მოდული",
    options: ["$4\\ \\text{ნ}$", "$5{,}2\\ \\text{ნ}$", "$5{,}8\\ \\text{ნ}$", "$6{,}4\\ \\text{ნ}$", "$7\\ \\text{ნ}$"],
 correct: 4,
    solution: "მესამე ძალა პირველი ორის ტოლქმედის ტოლია: $F=\\sqrt{25+9+2\\cdot5\\cdot3\\cdot\\frac12}=\\sqrt{49}=7$ ნ.<br><br><strong>პასუხი:</strong> ე) $7\\ \\text{ნ}$",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium","vector-ops"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "სხეული მოძრაობს წრეწირზე თანაბარი კუთხური აჩქარებით. განსაზღვრეთ ეს კუთხური აჩქარება, თუ სხეულის კუთხური სიჩქარე $2$ წამში გაიზარდა $9$ რად/წმ-დან $15$ რად/წმ-მდე",
      options: ["$3\\ \\text{რად/წმ}^2$", "$5\\ \\text{რად/წმ}^2$", "$4\\ \\text{რად/წმ}^2$", "$7\\ \\text{რად/წმ}^2$", "$8\\ \\text{რად/წმ}^2$"],

    correct: 0,
    solution: "$\\varepsilon=\\frac{15-9}{2}=3$ რად/წმ$^2$.<br><br><strong>პასუხი:</strong> ა) $3\\ \\text{რად/წმ}^2$",
    tags: [],
    area: "mechanics",
    topics: ["circular-nonuniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "დახრილ სიბრტყეზე, რომლის დახრის კუთხეა $30^{\\circ}$, უძრავად დევს $20$ კგ მასის სხეული. რისი ტოლია ამ სხეულზე მოქმედი უძრაობის ხახუნის ძალა?",
    options: ["$10\\ \\text{ნ}$", "$75\\ \\text{ნ}$", "$5\\ \\text{ნ}$", "$100\\ \\text{ნ}$", "$150\\ \\text{ნ}$"],
  correct: 3,
    solution: "$F_ხ=mg\\sin30^\\circ=200\\cdot0{,}5=100$ ნ.<br><br><strong>პასუხი:</strong> დ) $100\\ \\text{ნ}$",
    tags: [],
    area: "mechanics",
    topics: ["friction","incline-dynamics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 14
  {
    question: "განსაზღვრეთ, რამდენჯერ აღემატება $5$ მ/წმ$^{2}$ ქვევით მიმართული აჩქარებით მოძრავი ლიფტის იატაკზე დადებულ სხეულზე მოქმედი სიმძიმის ძალა ამ სხეულის წონას.",
     options: ["$4$-ჯერ", "$\\frac{7}{3}$-ჯერ", "$\\frac{5}{4}$-ჯერ", "$3$-ჯერ", "$2$-ჯერ"],
 correct: 4,
    solution: "$P=m(g-a)=5m$, $F_{სიმ}=10m$ ⇒ $2$-ჯერ.<br><br><strong>პასუხი:</strong> ე) $2$-ჯერ",
    tags: [],
    area: "mechanics",
    topics: ["weight"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "მორბენალი მოდულით $10$ მ/წმ სიჩქარით, წრეს უვლის $25$ მ რადიუსის სარბენ ბილიკს. განსაზღვრეთ მორბენალის ცენტრისკენული აჩქარება.",
    options: ["$1{,}5\\ \\text{მ/წმ}^2$", "$2\\ \\text{მ/წმ}^2$", "$2{,}5\\ \\text{მ/წმ}^2$", "$4\\ \\text{მ/წმ}^2$", "$4{,}5\\ \\text{მ/წმ}^2$"],

   correct: 3,
    solution: "$a=\\frac{v^2}{R}=\\frac{100}{25}=4$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> დ) $4\\ \\text{მ/წმ}^2$",
    tags: [],
    area: "mechanics",
    topics: ["circular-uniform"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "უმასო ბერკეტი გაწონასწორებულია მის ბოლოებზე დაკიდებული $3$ კგ და $0{,}2$ კგ მასის სხეულებით. განსაზღვრეთ ბერკეტის სიგრძე, თუ პატარა მხარი $6$ სმ-ია",
     options: ["$100\\ \\text{სმ}$", "$96\\ \\text{სმ}$", "$60\\ \\text{სმ}$", "$54\\ \\text{სმ}$", "$45\\ \\text{სმ}$"],
 correct: 1,
    solution: "$3\\cdot6=0{,}2\\cdot l_2$ ⇒ $l_2=90$ სმ; $l=96$ სმ.<br><br><strong>პასუხი:</strong> ბ) $96\\ \\text{სმ}$",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "ამოზნექილ ხიდზე მოძრაობს $5$ ტ მასის ავტომობილი. განსაზღვრეთ ავტომობილის სიჩქარე, თუ მისი წონა ხიდის შუა წერტილის გავლისას არის $10$ კნ. ხიდი წარმოადგენს $50$ მ რადიუსის წრეწირის რკალს, რომლის ბოლოები ერთ ჰორიზონტალურ დონეზე მდებარეობს",
      options: ["$90\\ \\text{კმ/სთ}$", "$72\\ \\text{კმ/სთ}$", "$54\\ \\text{კმ/სთ}$", "$36\\ \\text{კმ/სთ}$", "$18\\ \\text{კმ/სთ}$"],
 correct: 1,
    solution: "$mg-P=\\frac{mv^2}{R}$ ⇒ $40000=\\frac{5000v^2}{50}$ ⇒ $v=20$ მ/წმ $=72$ კმ/სთ.<br><br><strong>პასუხი:</strong> ბ) $72\\ \\text{კმ/სთ}$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","weight"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 18
  {
    question: "გზის $1/3$ მანქანამ გაიარა $30$ კმ/სთ სიჩქარით, დარჩენილი გზა კი $40$ კმ/სთ სიჩქარით. იპოვეთ მანქანის საშუალო სიჩქარე.",
       options: ["$90\\ \\text{კმ/სთ}$", "$72\\ \\text{კმ/სთ}$", "$54\\ \\text{კმ/სთ}$", "$36\\ \\text{კმ/სთ}$", "$18\\ \\text{კმ/სთ}$"],

  correct: 3,
    solution: "$v_{საშ}=\\frac{L}{\\frac{L}{3\\cdot30}+\\frac{2L}{3\\cdot40}}=\\frac{1}{\\frac1{90}+\\frac1{60}}=36$ კმ/სთ.<br><br><strong>პასუხი:</strong> დ) $36\\ \\text{კმ/სთ}$",
    tags: [],
    area: "mechanics",
    topics: ["average-speed"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "მსუბუქ ძაფზე დაკიდებული ბურთულა გადახარეს $60^{\\circ}$ კუთხით და გაუშვეს ხელი. ბურთულას წონასწორობის მდებარეობაში გავლისას ძაფის დაჭიმულობის ძალა $20$ ნ იყო. განსაზღვრეთ ბურთულას მასა. (წინააღმდეგობის ძალები უგულებელყავით)",
       options: ["$1\\text{კგ}$", "$2\\text{კგ}$", "$3\\text{კგ}$", "$0{,}5\\text{კგ}$", "$1{,}5\\text{კგ}$"],
 correct: 0,
    solution: "$v^2=2gl(1-\\cos60^\\circ)=gl$ ⇒ $T=mg+\\frac{mv^2}{l}=2mg$.<br><br>$m=\\frac{20}{20}=1$ კგ.<br><br><strong>პასუხი:</strong> ა) $1\\text{კგ}$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","energy-conservation"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 20
  {taskCount: 2, task:"მსუბუქ $1$ მ სიგრძის ძაფზე დაკიდებულ $990$ გ მასის ხის ძელს მოხვდა და შიგ ჩარჩა ჰორიზონტალურად მოძრავი $10$ გ მასის ტყვია, რის შემდეგ ძელის მასათა ცენტრი აიწია $20$ სმ მაქსიმალურ სიმაღლეზე. უპასუხეთ კითხვებს $20, 21$.",
    question: "განსაზღვრეთ ტყვიის იმპულსი დაჯახებამდე",
      options: ["$1\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$1{,}5\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$2\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$2{,}5\\ \\text{კგ}\\cdot\\text{მ/წმ}$", "$3\\ \\text{კგ}\\cdot\\text{მ/წმ}$"],

    correct: 2,
    solution: "შეჯახების შემდეგ $u=\\sqrt{2gh}=\\sqrt{4}=2$ მ/წმ.<br><br>$p=(M+m)u=1\\cdot2=2$ კგ$\\cdot$მ/წმ.<br><br><strong>პასუხი:</strong> გ) $2\\ \\text{კგ}\\cdot\\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum","energy-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 21
  {
    question: "განსაზღვრეთ ტყვიის კინეტიკური ენერგია დაჯახებამდე",
   options: ["$120\\ \\text{ჯ}$", "$140\\ \\text{ჯ}$", "$160\\ \\text{ჯ}$", "$180\\ \\text{ჯ}$", "$200\\ \\text{ჯ}$"],
 correct: 4,
    solution: "$E=\\frac{p^2}{2m}=\\frac{4}{0{,}02}=200$ ჯ.<br><br><strong>პასუხი:</strong> ე) $200\\ \\text{ჯ}$",
    tags: [],
    area: "mechanics",
    topics: ["momentum","energy-momentum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "განსაზღვრეთ, რა მაქსიმალური სიჩქარით იმოძრავებს ავტომობილი $150$ მ რადიუსის რკალისებრ გზაზე, თუ ხახუნის კოეფიციენტი გზასა და ბორბლებს შორის არის $0{,}6$",
   options: ["$30\\ \\text{მ/წმ}$", "$25\\ \\text{მ/წმ}$", "$20\\ \\text{მ/წმ}$", "$15\\ \\text{მ/წმ}$", "$10\\ \\text{მ/წმ}$"],
  correct: 0,
    solution: "$\\mu mg=\\frac{mv^2}{R}$ ⇒ $v=\\sqrt{0{,}6\\cdot10\\cdot150}=30$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $30\\ \\text{მ/წმ}$",
    tags: [],
    area: "mechanics",
    topics: ["circular-dynamics","friction"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {image: "physics-quizzes/class-9/images/image--11.webp",
    question: "ჭოჭონაქზე გადადებულ თოკზე მიმაგრებულია $m_{1}=2$ კგ და $m_{2}=5$ კგ მასის სხეულები. განსაზღვრეთ რეაქციის ძალა, რომლითაც ზედაპირი მოქმედებს $5$ კგ მასის სხეულზე. თოკის მასა და ჭოჭონაქში ხახუნი უმნიშვნელოა.",
    options: ["$40\\ \\text{ნ}$", "$30\\ \\text{ნ}$", "$25\\ \\text{ნ}$", "$20\\ \\text{ნ}$", "$15\\ \\text{ნ}$"],
 correct: 1,
    solution: "სისტემა უძრავია: თოკის დაჭიმულობა $m_1g=20$ ნ.<br><br>$N=m_2g-T=50-20=30$ ნ.<br><br><strong>პასუხი:</strong> ბ) $30\\ \\text{ნ}$",
    tags: [],
    area: "mechanics",
    topics: ["equilibrium","pulley"],
    grade: 9,
    difficulty: 1,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 24
  {image: "physics-quizzes/class-9/images/image--12.webp",
    taskCount: 2,
    task:"ორ გადაბმულ ძელაკს ამოძრავებენ პირველ ძელაკზე მოდებული $7{,}5$ ნ ძალის მოქმედებით. პირველი და მეორე ძელაკების მასებია შესაბამისად $1$ კგ და $0{,}5$ კგ. ხახუნის კოეფიციენტი ძელაკებსა და ზედაპირს შორის არის $0{,}2$. უპასუხეთ კითხვებს $24, 25$.",
    question: " განსაზღვრეთ ძელაკების აჩქარება",
      options: ["$1\\ \\text{მ/წმ}^2$", "$1{,}5\\ \\text{მ/წმ}^2$", "$2\\ \\text{მ/წმ}^2$", "$2{,}5\\ \\text{მ/წმ}^2$", "$3\\ \\text{მ/წმ}^2$"],
 correct: 4,
    solution: "$a=\\frac{F-\\mu(m_1+m_2)g}{m_1+m_2}=\\frac{7{,}5-3}{1{,}5}=3$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ე) $3\\ \\text{მ/წმ}^2$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  },
  // 25
  {image: "physics-quizzes/class-9/images/image--12.webp",
    question: "განსაზღვრეთ ძელაკების შემაერთებელი ძაფის დაჭიმულობის ძალა",
     options: ["$3{,}5\\ \\text{ნ}$", "$3\\ \\text{ნ}$", "$2{,}5\\ \\text{ნ}$", "$2\\ \\text{ნ}$", "$1{,}5\\ \\text{ნ}$"],

   correct: 2,
    solution: "მეორე ძელაკისთვის: $T-\\mu m_2g=m_2a$ ⇒ $T=0{,}5(3+2)=2{,}5$ ნ.<br><br><strong>პასუხი:</strong> გ) $2{,}5\\ \\text{ნ}$",
    tags: [],
    area: "mechanics",
    topics: ["connected-bodies","friction"],
    grade: 9,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["free-body"],
    tagsReviewed: false
  }
];