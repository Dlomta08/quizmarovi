const quizData = [
  // 1
  {
    question: "როდესაც საათის ქანქარა ასრულებს მიულევად ჰარმონიულ რხევებს, მაშინ მუდმივია",
    options: ["ამპლიტუდა და პერიოდი", "სიჩქარე და ამპლიტუდა", "აჩქარება და პერიოდი", "წონასწორობის მდებარეობიდან გადახრა და სიჩქარე", "აჩქარება და სიხშირე"],
    correct: 0,
    solution: "მიულევადი ჰარმონიული რხევისას ამპლიტუდა და პერიოდი (სიხშირე) მუდმივია, გადახრა, სიჩქარე და აჩქარება კი დროში იცვლება.<br><br><strong>პასუხი:</strong> ა) ამპლიტუდა და პერიოდი",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "ზამბარისა და მათემატიკური ქანქარას რხევების გამომწვევი მიზეზია შესაბამისად",
    options: ["ზამბარის დრეკადობის ძალა, ძაფის დაჭიმულობის ძალა", "სიმძიმის ძალა, ძაფის დაჭიმულობის ძალა", "ზამბარის დრეკადობის ძალა, სიმძიმის ძალა", "სიმძიმის ძალა, სიმძიმის ძალა", "ხახუნის ძალა, ხახუნის ძალა"],
    correct: 2,
    solution: "ზამბარიან ქანქარას წონასწორობისკენ დრეკადობის ძალა აბრუნებს, მათემატიკურს — სიმძიმის ძალის მდგენელი (ძაფის დაჭიმულობა მოძრაობის მართობულია).<br><br><strong>პასუხი:</strong> გ) ზამბარის დრეკადობის ძალა, სიმძიმის ძალა",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "რხევის პერიოდის განმავლობაში სხეულის პოტენციური ენერგია კინეტიკურ ენერგიად გარდაიქმნება",
    options: ["ერთხელ", "ორჯერ", "სამჯერ", "ოთხჯერ", "ხუთჯერ"],
    correct: 1,
    solution: "პერიოდში სხეული ორჯერ გადის წონასწორობის მდებარეობას: ყოველ ჯერზე უკიდურესი წერტილიდან წონასწორობისკენ მოძრაობისას პოტენციური ენერგია კინეტიკურად გარდაიქმნება — ორჯერ.<br><br><strong>პასუხი:</strong> ბ) ორჯერ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "განივი ტალღა ვრცელდება",
    options: ["მხოლოდ აირებში", "მხოლოდ სითხეებში", "მხოლოდ მყარ სხეულებში", "აირებსა და სითხეებში", "ყოველგვარ გარემოში"],
    correct: 2,
    solution: "განივი ტალღისთვის საჭიროა ძვრის დეფორმაციისადმი დრეკადობა, რაც მხოლოდ მყარ სხეულებს აქვს (სითხის ზედაპირის ტალღები ცალკე შემთხვევაა).<br><br><strong>პასუხი:</strong> გ) მხოლოდ მყარ სხეულებში",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "როდესაც ჰარმონიულად მერხევი სხეულის კოორდინატი იცვლება $10$-დან $30$ სმ-დე, მაშინ მისი რხევის ამპლიტუდაა",
    options: ["$30$ სმ", "$20$ სმ", "$15$ სმ", "$10$ სმ", "$5$ სმ"],
    correct: 3,
    solution: "სხეული მერყეობს $10$ და $30$ სმ-ს შორის: $2A=20$ სმ ⇒ $A=10$ სმ.<br><br><strong>პასუხი:</strong> დ) $10$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "როდესაც წყლის ზედაპირზე გავრცელებული ტალღის ორ უახლოეს ბურცობს შორის მანძილი $1{,}2$ მ-ია და ტივტივა $10$ წმ-ში ასრულებს $20$ რხევას, მაშინ ტალღა ვრცელდება",
    options: ["$3{,}6$ მ/წმ სიჩქარით", "$4{,}8$ მ/წმ სიჩქარით", "$2{,}4$ მ/წმ სიჩქარით", "$1{,}6$ მ/წმ სიჩქარით", "$7{,}2$ მ/წმ სიჩქარით"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $\\lambda=1{,}2$ მ, $N=20$, $t=10$ წმ<br><strong>საძიებელია:</strong> $v$<br><br>$\\nu=\\frac Nt=2$ ჰც ⇒ $v=\\lambda\\nu=1{,}2\\cdot2=2{,}4$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $2{,}4$ მ/წმ სიჩქარით",
    tags: [],
    area: "oscillations",
    topics: ["mech-waves"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    image: "physics-quizzes/class-11/images/2019-20-q1-1.webp",
    question: "ჰორიზონტალურ ზედაპირზე ზამბარაზე დამაგრებული სხეული ირხევა. სხეულზე მოქმედი $\\vec{F_1}$ — სიმძიმის, $\\vec{F_2}$ — ხახუნის, $\\vec{F_3}$ — საყრდენის რეაქციის, $\\vec{F_4}$ — ზამბარის დრეკადობის ძალებიდან (სურ. 1) ზოგჯერ დადებით, ზოგჯერ უარყოფით მუშაობას ასრულებს",
    options: ["$\\vec{F_1}$", "$\\vec{F_2}$", "$\\vec{F_3}$", "$\\vec{F_4}$", "არც ერთი"],
    correct: 3,
    solution: "სიმძიმისა და რეაქციის ძალები გადაადგილების მართობულია — მუშაობა ნულია. ხახუნი ყოველთვის მოძრაობის საწინააღმდეგოა — მუშაობა უარყოფითია.<br><br>დრეკადობის ძალა წონასწორობისკენ მოძრაობისას დადებით, მისგან მოშორებისას უარყოფით მუშაობას ასრულებს.<br><br><strong>პასუხი:</strong> დ) $\\vec{F_4}$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics","work"],
    grade: 11,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "ბგერის სიმაღლე დამოკიდებულია",
    options: ["ბგერის სიჩქარეზე", "რხევის ამპლიტუდაზე", "რხევის სიხშირეზე", "რხევის სიხშირეზე და გარემოს ტემპერატურაზე", "გარემოს ტემპერატურაზე"],
    correct: 2,
    solution: "ბგერის სიმაღლე (ტონი) რხევის სიხშირით განისაზღვრება; ხმამაღლობა — ამპლიტუდით.<br><br><strong>პასუხი:</strong> გ) რხევის სიხშირეზე",
    tags: [],
    area: "oscillations",
    topics: ["sound"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "თუ ზამბარაზე უძრავად დაკიდებული სხეული ზამბარას $10$ სმ-ით ჭიმავს, მაშინ სისტემის ვერტიკალური რხევების პერიოდია",
    options: ["$\\pi$ წმ", "$2\\pi$ წმ", "$0{,}2$ წმ", "$0{,}2\\pi$ წმ", "$0{,}1$ წმ"],
    correct: 3,
    solution: "წონასწორობისას $k\\Delta l=mg$ ⇒ $\\frac mk=\\frac{\\Delta l}g$.<br><br>$T=2\\pi\\sqrt{\\frac{\\Delta l}g}=2\\pi\\sqrt{\\frac{0{,}1}{10}}=0{,}2\\pi$ წმ.<br><br><strong>პასუხი:</strong> დ) $0{,}2\\pi$ წმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "მათემატიკური ქანქარას ჰარმონიული რხევის ამპლიტუდა $2$ სმ-ია. რხევის პერიოდია $T$. თითოეული რხევისას დროის რა ინტერვალში იმყოფება ქანქარა წონასწორობის მდებარეობიდან $1$ სმ-ის საზღვრებში?",
    options: ["$\\dfrac{T}{6}$", "$\\dfrac{T}{3}$", "$\\dfrac{T}{4}$", "$\\dfrac{2T}{3}$", "$\\dfrac{T}{2}$"],
    correct: 1,
    solution: "$x=A\\sin\\omega t$, $A=2$ სმ; $|x|<1$ სმ, როცა $|\\sin\\omega t|<\\frac12$.<br><br>ერთ პერიოდში ეს ოთხ შუალედშია, თითოეული $\\frac{\\pi/6}{\\omega}=\\frac T{12}$: სულ $\\frac{4T}{12}=\\frac T3$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{T}{3}$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "ჰორიზონტალურ ზამბარაზე მიმაგრებული სხეული გადახარეს წონასწორობის მდებარეობიდან და გაათავისუფლეს. გათავისუფლებიდან რა დროის შემდეგ გაუტოლდება მეორედ ერთმანეთს მერხევი სხეულის კინეტიკური და ზამბარის პოტენციური ენერგიები? რხევის პერიოდია $T$.",
    options: ["$\\dfrac{T}{3}$", "$\\dfrac{5T}{16}$", "$\\dfrac{5T}{12}$", "$\\dfrac{3T}{8}$", "$\\dfrac{T}{2}$"],
    correct: 3,
    solution: "$x=A\\cos\\omega t$; $E_k=E_p$, როცა $x^2=\\frac{A^2}2$ ⇒ $\\cos^2\\omega t=\\frac12$.<br><br>პირველად $\\omega t=\\frac\\pi4$, მეორედ $\\omega t=\\frac{3\\pi}4$ ⇒ $t=\\frac{3\\pi}{4}\\cdot\\frac T{2\\pi}=\\frac{3T}8$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{3T}{8}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "წონასწორობის მდებარეობის გავლის მომენტიდან ჰარმონიულად მერხევი ნივთიერი წერტილის მიერ ამპლიტუდის და მისი პირველი ნახევრის გავლის დროის შუალედების შეფარდებაა",
    options: ["$0{,}5$", "$\\approx 0{,}7$", "$\\approx 0{,}3$", "$1{,}5$", "$3$"],
    correct: 4,
    solution: "$x=A\\sin\\omega t$: $\\frac A2$-მდე $\\omega t_1=\\frac\\pi6$ ⇒ $t_1=\\frac T{12}$; $A$-მდე $t_2=\\frac T4$.<br><br>$\\frac{t_2}{t_1}=3$.<br><br><strong>პასუხი:</strong> ე) $3$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 13
  {
    question: "როდესაც სინუსის კანონით მერხევი სხეულის ციკლური სიხშირე $5$ წმ$^{-1}$, ხოლო ამპლიტუდა $2$ სმ, მაშინ მისი მაქსიმალური სიჩქარეა",
    options: ["$1$ მ/წმ", "$0{,}8$ მ/წმ", "$0{,}5$ მ/წმ", "$0{,}2$ მ/წმ", "$0{,}1$ მ/წმ"],
    correct: 4,
    solution: "$v_{max}=A\\omega=0{,}02\\cdot5=0{,}1$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $0{,}1$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "დედამიწის მასა $81$-ჯერ მეტია მთვარის მასაზე, ხოლო რადიუსი $3{,}7$-ჯერ. დედამიწიდან მთვარეზე გადატანილი მათემატიკური ქანქარას რხევის პერიოდი:",
    options: ["გაიზრდება დაახლოებით $2{,}4$-ჯერ", "გაიზრდება დაახლოებით $1{,}2$-ჯერ", "შემცირდება დაახლოებით $2{,}4$-ჯერ", "შემცირდება დაახლოებით $1{,}2$-ჯერ", "არ შეიცვლება"],
    correct: 0,
    solution: "$g=\\frac{GM}{R^2}$ ⇒ $\\frac{g_მ}{g_დ}=\\frac{3{,}7^2}{81}\\approx0{,}17$.<br><br>$T\\sim\\frac1{\\sqrt g}$ ⇒ $\\frac{T_მ}{T_დ}=\\sqrt{\\frac{81}{3{,}7^2}}=\\frac{9}{3{,}7}\\approx2{,}4$ — იზრდება.<br><br><strong>პასუხი:</strong> ა) გაიზრდება დაახლოებით $2{,}4$-ჯერ",
    tags: [],
    area: "oscillations",
    topics: ["pendulum","universal-gravitation"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 15
  {
    question: "საათი, რომლის ქანქარას რხევის პერიოდი $1$ წმ-ია, დედამიწის ზედაპირზე ზუსტად მუშაობს. $200$ მ-ზე ატანილი კი დღე-ღამეში (დედამიწის რადიუსი $6400$ კმ-ია):",
    options: ["წინ მიდის დაახლოებით $2{,}7$ წმ-ით", "ჩამორჩება დაახლოებით $2{,}7$ წმ-ით", "წინ მიდის დაახლოებით $3{,}4$ წმ-ით", "ჩამორჩება დაახლოებით $3{,}4$ წმ-ით", "ჩამორჩება დაახლოებით $5{,}4$ წმ-ით"],
    correct: 1,
    solution: "$g_h=\\frac{GM}{(R+h)^2}$ ⇒ $T_h=T\\frac{R+h}R=T\\left(1+\\frac hR\\right)$.<br><br>საათი ნელა მიდის; დღე-ღამეში ჩამორჩენა: $86400\\cdot\\frac hR=86400\\cdot\\frac{200}{6{,}4\\cdot10^6}\\approx2{,}7$ წმ.<br><br><strong>პასუხი:</strong> ბ) ჩამორჩება დაახლოებით $2{,}7$ წმ-ით",
    tags: [],
    area: "oscillations",
    topics: ["pendulum","universal-gravitation"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "$1$ ჰც სიხშირის მათემატიკური ქანქარას სიგრძეა",
    options: ["$1$ მ", "$50$ სმ", "$75$ სმ", "$12{,}5$ სმ", "$25$ სმ"],
    correct: 4,
    solution: "$T=2\\pi\\sqrt{\\frac lg}=1$ წმ ⇒ $l=\\frac{g}{4\\pi^2}=\\frac{10}{39{,}5}\\approx0{,}25$ მ $=25$ სმ.<br><br><strong>პასუხი:</strong> ე) $25$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "$K_1$ და $K_2$ სიხისტის ორი ზამბარა ერთხელ შეაერთეს პარალელურად, ხოლო მეორედ მიმდევრობით. მათზე დაკიდეს ერთი და იგივე სხეული. პირველ შემთხვევაში რხევის პერიოდის შეფარდება მეორე შემთხვევაში რხევის პერიოდთან არის",
    options: ["$\\dfrac{\\sqrt{K_1 K_2}}{(K_1 + K_2)^2}$", "$\\dfrac{\\sqrt{K_1 K_2}}{K_1 + K_2}$", "$\\dfrac{K_1 K_2}{K_1 + K_2}$", "$\\dfrac{K_1 + K_2}{K_1 K_2}$", "$\\dfrac{K_1 + K_2}{\\sqrt{K_1 K_2}}$"],
    correct: 1,
    solution: "პარალელურად $k_1=K_1+K_2$, მიმდევრობით $k_2=\\frac{K_1K_2}{K_1+K_2}$.<br><br>$T\\sim\\frac1{\\sqrt k}$ ⇒ $\\frac{T_1}{T_2}=\\sqrt{\\frac{k_2}{k_1}}=\\frac{\\sqrt{K_1K_2}}{K_1+K_2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{\\sqrt{K_1 K_2}}{K_1 + K_2}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum","elastic-force"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 18
  {
    image: "physics-quizzes/class-11/images/2019-20-q1-2.webp",
    question: "თუ სურ. 2-ზე გამოსახული ზამბარების სიხისტეებია $K_1$ და $K_2$, წონასწორობის მდებარეობაში ზამბარები დეფორმირებული არ არის და ხახუნი უმნიშვნელოა, მაშინ $m$ მასის სხეულის რხევის პერიოდია:",
    options: ["$2\\pi\\sqrt{\\dfrac{m(K_1 + K_2)}{K_1 K_2}}$", "$2\\pi\\sqrt{\\dfrac{m}{K_1 - K_2}}$", "$\\dfrac{2\\pi\\sqrt{K_1 K_2}}{(K_1 + K_2)^2}$", "$2\\pi\\sqrt{\\dfrac{m K_1 K_2}{K_1 + K_2}}$", "$2\\pi\\sqrt{\\dfrac{m}{K_1 + K_2}}$"],
    correct: 4,
    solution: "სხეულის $x$-ით გადახრისას ერთი ზამბარა იჭიმება, მეორე იკუმშება; ორივე ძალა წონასწორობისკენაა: $F=-(K_1+K_2)x$.<br><br>$T=2\\pi\\sqrt{\\frac m{K_1+K_2}}$.<br><br><strong>პასუხი:</strong> ე) $2\\pi\\sqrt{\\dfrac{m}{K_1 + K_2}}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "როდესაც $100$ გ მასის სხეული ირხევა $250$ ნ/მ სიხისტის ზამბარაზე და რხევის ამპლიტუდა $15$ სმ-ია, მაშინ სხეულის მაქსიმალური სიჩქარეა",
    options: ["$0{,}3$ სმ/წმ", "$0{,}3$ მ/წმ", "$5$ სმ/წმ", "$7{,}5$ მ/წმ", "$5$ მ/წმ"],
    correct: 3,
    solution: "$v_{max}=A\\sqrt{\\frac km}=0{,}15\\sqrt{\\frac{250}{0{,}1}}=0{,}15\\cdot50=7{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> დ) $7{,}5$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    image: "physics-quizzes/class-11/images/2019-20-q1-3.webp",
    question: "გლუვ ჰორიზონტალურ ზედაპირზე მდებარე, კედელზე ზამბარით მიმაგრებული ძელაკის მცირე რხევების პერიოდია $T$ (სურ. 3). რისი ტოლი იქნება იმავე ზამბარითა და ორი ისეთივე ძელაკით შედგენილი სისტემის რხევების პერიოდი?",
    options: ["$T/2$", "$T/\\sqrt{2}$", "$T$", "$T\\sqrt{2}$", "$2T$"],
    correct: 1,
    solution: "ორ ძელაკიან სისტემაში ზამბარის შუა წერტილი უძრავია (სიმეტრია).<br><br>თითოეული ძელაკი ირხევა ზამბარის ნახევარზე, რომლის სიხისტე $2k$-ა: $T'=2\\pi\\sqrt{\\frac m{2k}}=\\frac T{\\sqrt2}$.<br><br><strong>პასუხი:</strong> ბ) $T/\\sqrt{2}$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "თუ მატარებლის ვაგონში $44$ სმ სიგრძის ძაფზე დაკიდებული ბურთულა ირხევა $12{,}5$ მ სიგრძის რელსებს შორის შუალედების გადავლისას ბიძგების გამო, მაშინ ბურთულას რხევის ამპლიტუდა მაქსიმალური იქნება, როდესაც მატარებლის სიჩქარეა",
    options: ["$\\approx 2{,}8$ მ/წმ", "$\\approx 20$ მ/წმ", "$\\approx 9{,}5$ მ/წმ", "$4{,}7$ მ/წმ", "რაც შეიძლება დიდი"],
    correct: 2,
    solution: "ბიძგების პერიოდი უნდა ემთხვეოდეს ქანქარას საკუთარ პერიოდს: $T=2\\pi\\sqrt{\\frac{0{,}44}{10}}\\approx1{,}32$ წმ.<br><br>$v=\\frac LT=\\frac{12{,}5}{1{,}32}\\approx9{,}5$ მ/წმ.<br><br><strong>პასუხი:</strong> გ) $\\approx 9{,}5$ მ/წმ",
    tags: [],
    area: "oscillations",
    topics: ["resonance","pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    image: "physics-quizzes/class-11/images/2019-20-q1-4.webp",
    question: "სურ. 4-ზე გამოსახულია მერხევი სხეულის კინეტიკური ენერგიის დროზე დამოკიდებულების გრაფიკი. რისი ტოლია რხევის სიხშირე?",
    options: ["$1/4$ ჰც", "$1/2$ ჰც", "$1$ ჰც", "$2$ ჰც", "$4$ ჰც"],
    correct: 1,
    solution: "კინეტიკური ენერგია ნახევარ პერიოდში ერთხელ აღწევს მაქსიმუმს: გრაფიკზე მისი პერიოდი $1$ წმ-ია ⇒ რხევის პერიოდი $T=2$ წმ.<br><br>$\\nu=\\frac1T=\\frac12$ ჰც.<br><br><strong>პასუხი:</strong> ბ) $1/2$ ჰც",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    image: "physics-quizzes/class-11/images/2019-20-q1-5.webp",
    question: "ზამბარაზე მიმაგრებული სხეული ირხევა $x$ ღერძის გასწვრივ. სურ. 5-ზე გამოსახულია მისი სიჩქარის გეგმილის დროზე დამოკიდებულების გრაფიკი. რისი ტოლია რხევის ამპლიტუდა?",
    options: ["$50/\\pi$ სმ", "$25$ სმ", "$50$ სმ", "$25\\pi$ სმ", "$100$ სმ"],
    correct: 0,
    solution: "გრაფიკიდან: $v_{max}=0{,}5$ მ/წმ, პერიოდი $T=2$ წმ ⇒ $\\omega=\\pi$ წმ$^{-1}$.<br><br>$A=\\frac{v_{max}}\\omega=\\frac{0{,}5}\\pi$ მ $=\\frac{50}\\pi$ სმ.<br><br><strong>პასუხი:</strong> ა) $50/\\pi$ სმ",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "დავუშვათ, რომ დედამიწის ერთი პოლუსი მეორესთან შეერთებულია წრფივი გვირაბით. რა დროში მივიდოდა ქვა მეორე პოლუსთან, თუ პირველ პოლუსთან მას ხელს გავუშვებდით? დედამიწა ჩათვალეთ ერთგვაროვან ბირთვად. გაითვალისწინეთ მხოლოდ ქვაზე მოქმედი გრავიტაციული ძალა. დედამიწის რადიუსია $R$, ხოლო თავისუფალი ვარდნის აჩქარებაა $g$.",
    options: ["$\\pi\\sqrt{R/3g}$", "$\\pi\\sqrt{R/2g}$", "$\\pi\\sqrt{R/g}$", "$\\pi\\sqrt{2R/g}$", "$2\\pi\\sqrt{R/g}$"],
    correct: 2,
    solution: "ერთგვაროვანი დედამიწის შიგნით $r$ მანძილზე მიზიდვის ძალა $F=mg\\frac rR$ — ცენტრისკენ მიმართული და $r$-ის პროპორციული.<br><br>ქვა ჰარმონიულად ირხევა $\\omega=\\sqrt{\\frac gR}$-ით; მეორე პოლუსამდე — ნახევარი პერიოდი: $t=\\frac\\pi\\omega=\\pi\\sqrt{\\frac Rg}$.<br><br><strong>პასუხი:</strong> გ) $\\pi\\sqrt{R/g}$",
    tags: [],
    area: "oscillations",
    topics: ["osc-frequency","universal-gravitation"],
    grade: 11,
    difficulty: 3,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-11/images/2019-20-q1-6.webp",
    question: "$m$ მასის ერთგვაროვანი ფიცარი დევს ურთიერთსაწინააღმდეგო მიმართულებით დიდი სისწრაფით მბრუნავ ორ ლილვზე (სურ. 6). ლილვების ცენტრებს შორის მანძილია $\\ell$, ხოლო ლილვებსა და ფიცარს შორის სრიალის ხახუნის კოეფიციენტია $\\mu$. განსაზღვრეთ ფიცრის გრძივი რხევების ციკლური სიხშირე.",
    options: ["$\\mu\\sqrt{g/2\\ell}$", "$\\sqrt{\\mu g/2\\ell}$", "$\\mu\\sqrt{g/\\ell}$", "$\\sqrt{\\mu g/\\ell}$", "$\\sqrt{2\\mu g/\\ell}$"],
    correct: 4,
    solution: "ლილვების ზედა წერტილები ერთმანეთისკენ მოძრაობს — ხახუნის ძალები ფიცარს შუისკენ ექაჩება.<br><br>ფიცრის ცენტრი შუიდან $x$-ით რომ გადაიწიოს, რეაქციები: $N_{1,2}=mg\\left(\\frac12\\pm\\frac x\\ell\\right)$.<br><br>ხახუნის ძალების ჯამი: $F=-\\mu(N_1-N_2)=-\\frac{2\\mu mg}{\\ell}x$ ⇒ $\\omega=\\sqrt{\\frac{2\\mu g}\\ell}$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{2\\mu g/\\ell}$",
    tags: [],
    area: "oscillations",
    topics: ["osc-frequency","friction"],
    grade: 11,
    difficulty: 3,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  }
];
