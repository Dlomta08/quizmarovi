const quizData = [
  // 1
  {
    question: "დნობისას სხეულის შინაგანი ენერგია:",
    options: ["იზრდება", "მცირდება", "არ იცვლება", "ნული ხდება", "ზოგჯერ იზრდება, ზოგჯერ არ იცვლება"],
    correct: 0,
    solution: "დნობისას სხეული სითბოს იღებს, ტემპერატურა კი არ იცვლება: მიღებული ენერგია მოლეკულებს შორის კავშირების დარღვევას ხმარდება — შინაგანი ენერგია იზრდება.<br><br><strong>პასუხი:</strong> ა) იზრდება",
    tags: [],
    area: "thermal",
    topics: ["melting"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "თუ $m$ მასისა და $c$ კუთრი სითბოტევადობის სხეული $Q$ სითბოს გადაცემით $12^\\circ$C-ით გათბა, მაშინ $3m$ მასისა და $0{,}5c$ სითბოტევადობის სხეულის $8^\\circ$C-ით გასათბობად საჭირო სითბოს რაოდენობაა:",
    options: ["$Q$", "$\\dfrac{2}{3}Q$", "$\\dfrac{Q}{2}$", "$\\dfrac{Q}{3}$", "$\\dfrac{Q}{4}$"],
    correct: 0,
    solution: "$Q=cm\\cdot12$.<br><br>$Q'=0{,}5c\\cdot3m\\cdot8=12cm=Q$.<br><br><strong>პასუხი:</strong> ა) $Q$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 3
  {
    question: "$5$ ლ $100^\\circ$C ტემპერატურისა და $3$ ლ $20^\\circ$C ტემპერატურის წყლის შერევის შემდეგ დამყარებული ტემპერატურაა:",
    options: ["$50^\\circ$C", "$70^\\circ$C", "$55^\\circ$C", "$60^\\circ$C", "$65^\\circ$C"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m_1=5$ კგ, $t_1=100^\\circ$C, $m_2=3$ კგ, $t_2=20^\\circ$C<br><strong>საძიებელია:</strong> $t$<br><br>$5(100-t)=3(t-20)$ ⇒ $8t=560$ ⇒ $t=70^\\circ$C.<br><br><strong>პასუხი:</strong> ბ) $70^\\circ$C",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "თუ სითბური ძრავას მარგი ქმედების კოეფიციენტი $40\\%$-ია, მაშინ ძრავის მიერ მიღებული სითბოს რაოდენობის შეფარდება მის მიერ შესრულებულ მუშაობასთან ტოლია:",
    options: ["$2{,}5$", "$\\approx 1{,}67$", "$1$", "$0{,}6$", "$0{,}4$"],
    correct: 0,
    solution: "$\\eta=\\frac AQ=0{,}4$ ⇒ $\\frac QA=\\frac1{0{,}4}=2{,}5$.<br><br><strong>პასუხი:</strong> ა) $2{,}5$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "როდესაც შიგაწვის ძრავა $27{,}6$ მჯ მარგ მუშაობას ასრულებს და მოიხმარს $3$ კგ ბენზინს, მაშინ მისი მარგი ქმედების კოეფიციენტია (ბენზინის თბოუნარიანობაა $46 \\cdot 10^6$ ჯ/კგ):",
    options: ["$35\\%$", "$25\\%$", "$20\\%$", "$40\\%$", "$50\\%$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $A=27{,}6$ მჯ, $m=3$ კგ, $q=46\\cdot10^6$ ჯ/კგ<br><strong>საძიებელია:</strong> $\\eta$<br><br>$Q=qm=138$ მჯ.<br><br>$\\eta=\\frac AQ=\\frac{27{,}6}{138}=0{,}2=20\\%$.<br><br><strong>პასუხი:</strong> გ) $20\\%$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines","combustion"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "$20^\\circ$C ტემპერატურის $200$ კგ ალუმინის გასადნობად საჭირო სითბოს რაოდენობაა დაახლოებით (ალუმინის კუთრი სითბოტევადობაა $880$ ჯ/(კგ·$^\\circ$C), დნობის ტემპერატურა — $658^\\circ$C, დნობის კუთრი სითბო — $39 \\cdot 10^4$ ჯ/კგ):",
    options: ["$5{,}3 \\cdot 10^7$ კჯ", "$3{,}9 \\cdot 10^5$ კჯ", "$1{,}9 \\cdot 10^5$ კჯ", "$1{,}4 \\cdot 10^5$ კჯ", "$2{,}5 \\cdot 10^6$ კჯ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=200$ კგ, $t_1=20^\\circ$C, $c=880$ ჯ/(კგ$\\cdot^\\circ$C), $t_დ=658^\\circ$C, $\\lambda=39\\cdot10^4$ ჯ/კგ<br><strong>საძიებელია:</strong> $Q$<br><br>გათბობა დნობის ტემპერატურამდე: $Q_1=cm(t_დ-t_1)=880\\cdot200\\cdot638\\approx1{,}12\\cdot10^8$ ჯ.<br><br>დნობა: $Q_2=\\lambda m=39\\cdot10^4\\cdot200=7{,}8\\cdot10^7$ ჯ.<br><br>$Q=Q_1+Q_2\\approx1{,}9\\cdot10^8$ ჯ $=1{,}9\\cdot10^5$ კჯ.<br><br><strong>პასუხი:</strong> გ) $1{,}9 \\cdot 10^5$ კჯ",
    tags: [],
    area: "thermal",
    topics: ["melting","heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "თუ $100^\\circ$C ტემპერატურაზე წყლის ასაორთქლებლად დაიხარჯა $2{,}3 \\cdot 10^7$ ჯ სითბოს რაოდენობა, მაშინ აორთქლებული წყლის მასაა (წყლის ორთქლადქცევის კუთრი სითბო $100^\\circ$C-ზე $2{,}3 \\cdot 10^6$ ჯ/კგ-ია):",
    options: ["$23$ კგ", "$2{,}3$ კგ", "$5$ კგ", "$10$ კგ", "$100$ კგ"],
    correct: 3,
    solution: "$Q=Lm$ ⇒ $m=\\frac QL=\\frac{2{,}3\\cdot10^7}{2{,}3\\cdot10^6}=10$ კგ.<br><br><strong>პასუხი:</strong> დ) $10$ კგ",
    tags: [],
    area: "thermal",
    topics: ["vaporization"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$20^\\circ$C ტემპერატურის $1$ კგ წყლის ასაორთქლებლად საჭირო სითბოს რაოდენობაა დაახლოებით (წყლის კუთრი სითბოტევადობაა $4200$ ჯ/(კგ·$^\\circ$C), ორთქლადქცევის კუთრი სითბო $100^\\circ$C-ზე — $2{,}3 \\cdot 10^6$ ჯ/კგ):",
    options: ["$2{,}3 \\cdot 10^6$ ჯ", "$2{,}4 \\cdot 10^6$ ჯ", "$2{,}5 \\cdot 10^6$ ჯ", "$2{,}6 \\cdot 10^6$ ჯ", "$2{,}7 \\cdot 10^6$ ჯ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m=1$ კგ, $t_1=20^\\circ$C, $c=4200$ ჯ/(კგ$\\cdot^\\circ$C), $L=2{,}3\\cdot10^6$ ჯ/კგ<br><strong>საძიებელია:</strong> $Q$<br><br>გათბობა $100^\\circ$C-მდე: $Q_1=4200\\cdot1\\cdot80=3{,}36\\cdot10^5$ ჯ.<br><br>აორთქლება: $Q_2=2{,}3\\cdot10^6$ ჯ.<br><br>$Q=Q_1+Q_2\\approx2{,}6\\cdot10^6$ ჯ.<br><br><strong>პასუხი:</strong> დ) $2{,}6 \\cdot 10^6$ ჯ",
    tags: [],
    area: "thermal",
    topics: ["vaporization","heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "დამუხტული სხეულების ურთიერთქმედების ძალა მათი მუხტების მოდულის შემცირებით:",
    options: ["იზრდება", "მცირდება", "არ იცვლება", "ზოგჯერ იზრდება, ზოგჯერ მცირდება", "ზოგჯერ მცირდება, ზოგჯერ არ იცვლება"],
    correct: 1,
    solution: "კულონის კანონით $F=k\\frac{|q_1||q_2|}{r^2}$ — მუხტების მოდულების შემცირებით ძალა მცირდება.<br><br><strong>პასუხი:</strong> ბ) მცირდება",
    tags: [],
    area: "electricity",
    topics: ["coulomb"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "პირველ სურათზე გამოსახულ სქემაზე გალვანური ელემენტი და ნათურა შესაბამისად აღნიშნულია ციფრებით:",
    image: "physics-quizzes/class-8/images/2019-20-q3-1.webp",
    options: ["$4$, $5$", "$1$, $3$", "$1$, $4$", "$1$, $5$", "$2$, $5$"],
    correct: 3,
    solution: "$1$ — გალვანური ელემენტი (გრძელი ხაზი დადებითი პოლუსია), $2$ — ელემენტების ბატარეა, $3$ — გამტარების შეერთება, $4$ — გენერატორი, $5$ — ნათურა.<br><br><strong>პასუხი:</strong> დ) $1$, $5$",
    tags: [],
    area: "electricity",
    topics: ["current-voltage"],
    grade: 8,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "როდესაც გამტარის განივკვეთში $2$ წმ-ში გადის $6 \\cdot 10^{21}$ ელექტრონი, მაშინ მასში გამავალი დენია (ელექტრონის მუხტის მოდულია $1{,}6 \\cdot 10^{-19}$ კ):",
    options: ["$133$ ა", "$480$ ა", "$48$ ა", "$600$ ა", "$60$ ა"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $t=2$ წმ, $N=6\\cdot10^{21}$, $e=1{,}6\\cdot10^{-19}$ კ<br><strong>საძიებელია:</strong> $I$<br><br>$q=Ne=6\\cdot10^{21}\\cdot1{,}6\\cdot10^{-19}=960$ კ.<br><br>$I=\\frac qt=\\frac{960}{2}=480$ ა.<br><br><strong>პასუხი:</strong> ბ) $480$ ა",
    tags: [],
    area: "electricity",
    topics: ["current-voltage"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "მიმდევრობით შეერთებული გამტარების რაოდენობის გაზრდით წრედის წინაღობა:",
    options: ["არ იცვლება", "იზრდება", "მცირდება", "ჯერ იზრდება, შემდეგ მცირდება", "ჯერ მცირდება, შემდეგ არ იცვლება"],
    correct: 1,
    solution: "მიმდევრობით შეერთებისას $R=R_1+R_2+\\dots$ — ყოველი ახალი გამტარი წინაღობას ზრდის.<br><br><strong>პასუხი:</strong> ბ) იზრდება",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "პარალელურად შეერთებული გამტარების რაოდენობის გაზრდით წრედის წინაღობა:",
    options: ["არ იცვლება", "იზრდება", "მცირდება", "ჯერ იზრდება, შემდეგ მცირდება", "ჯერ მცირდება, შემდეგ არ იცვლება"],
    correct: 2,
    solution: "პარალელურად შეერთებისას $\\frac1R=\\frac1{R_1}+\\frac1{R_2}+\\dots$ — ყოველი ახალი შტო დენს ახალ გზას აძლევს და წინაღობა მცირდება.<br><br><strong>პასუხი:</strong> გ) მცირდება",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "გამტარის სიგრძის გადიდებით მისი წინაღობა:",
    options: ["არ იცვლება", "იზრდება", "მცირდება", "ჯერ იზრდება, შემდეგ მცირდება", "ჯერ მცირდება, შემდეგ არ იცვლება"],
    correct: 1,
    solution: "$R=\\rho\\frac lS$ — წინაღობა სიგრძის პროპორციულია.<br><br><strong>პასუხი:</strong> ბ) იზრდება",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "წრედის ბოლოებზე ძაბვის გადიდებით თითოეულ გამტარში გამავალი დენი და მათ ბოლოებზე ძაბვა:",
    options: ["არცერთი არ იცვლება", "ორივე იზრდება", "ორივე მცირდება", "ძაბვა იზრდება, დენი შეიძლება გაიზარდოს, შეიძლება შემცირდეს", "ზოგ გამტარზე იზრდება, ზოგზე მცირდება"],
    correct: 1,
    solution: "წრედის წინაღობები არ იცვლება, ამიტომ ძაბვის გაზრდისას ყოველ გამტარზე ძაბვაც და დენიც იმავე რაოდენობით იზრდება.<br><br><strong>პასუხი:</strong> ბ) ორივე იზრდება",
    tags: [],
    area: "electricity",
    topics: ["ohm-section","series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "თუ მე-2 სურათზე გამოსახული ნათურები ერთნაირია და ძაბვა $A$ და $B$ წერტილებს შორის მუდმივია, მაშინ ჩამრთველის ჩართვისას მოხმარებული სიმძლავრე:",
    image: "physics-quizzes/class-8/images/2019-20-q3-2.webp",
    options: ["შემცირდება ორჯერ", "შემცირდება ოთხჯერ", "არ შეიცვლება", "გაიზრდება ორჯერ", "გაიზრდება ოთხჯერ"],
    correct: 3,
    solution: "გამორთული ჩამრთველისას ნათურები მიმდევრობითაა: $P_1=\\frac{U^2}{2R}$.<br><br>ჩართული ჩამრთველი ზედა ნათურას მოკლედ შეკრავს — წრედში ერთი ნათურა რჩება: $P_2=\\frac{U^2}{R}$.<br><br>სიმძლავრე ორჯერ გაიზრდება.<br><br><strong>პასუხი:</strong> დ) გაიზრდება ორჯერ",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","series-parallel"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: ["equivalent-circuit"],
    tagsReviewed: false
  },
  // 17
  {
    question: "მე-3 სურათზე გამოსახულ წრედში დენის გავლისას ყველაზე მეტ სიმძლავრეს მოიხმარს:",
    image: "physics-quizzes/class-8/images/2019-20-q3-3.webp",
    options: ["$R_1$", "$R_2$", "$R_3$", "$R_2$ და $R_3$", "$R_1$ და $R_2$"],
    correct: 1,
    solution: "$R_1$-ში გადის მთელი დენი $I$; $R_2=3R$ და $R_3=6R$ პარალელურია, დენი წინაღობის უკუპროპორციულად ნაწილდება: $I_2=\\frac23I$, $I_3=\\frac13I$.<br><br>$P_1=I^2R$, $P_2=\\frac49I^2\\cdot3R=\\frac43I^2R$, $P_3=\\frac19I^2\\cdot6R=\\frac23I^2R$.<br><br>ყველაზე მეტია $P_2$.<br><br><strong>პასუხი:</strong> ბ) $R_2$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 8,
    difficulty: 2,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "თუ მე-3 სურათზე გამოსახული წრედის $R_1$ წინაღობაზე გამოიყოფა $Q$ სითბოს რაოდენობა, მაშინ იმავე დროის შუალედში $R_2$ და $R_3$ წინაღობებზე გამოყოფილი სითბოს რაოდენობებია შესაბამისად",
    image: "physics-quizzes/class-8/images/2019-20-q3-3.webp",
    options: ["$\\dfrac{4}{3}Q$ და $\\dfrac{2}{3}Q$", "$\\dfrac{2}{3}Q$ და $\\dfrac{4}{3}Q$", "$3Q$ და $6Q$", "$6Q$ და $3Q$", "$\\dfrac{3}{4}Q$ და $\\dfrac{3}{2}Q$"],
    correct: 0,
    solution: "წინა ამოცანის მიხედვით $P_1:P_2:P_3=1:\\frac43:\\frac23$.<br><br>ერთსა და იმავე დროში სითბოც ამავე ფარდობითაა: $Q_2=\\frac43Q$, $Q_3=\\frac23Q$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{4}{3}Q$ და $\\dfrac{2}{3}Q$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 19
  {
    question: "თუ მე-3 სურათზე გამოსახული წრედის თითოეული წინაღობა გადაიწვება მათში $1$ წმ-ში $Q$ სითბოს რაოდენობაზე მეტი სითბოს გამოყოფისას, მაშინ წრედის ბოლოებზე ძაბვის თანდათან გადიდებისას პირველად გადაიწვება:",
    image: "physics-quizzes/class-8/images/2019-20-q3-3.webp",
    options: ["$R_1$", "$R_2$", "$R_3$", "$R_2$ და $R_3$", "$R_1$ და $R_2$"],
    correct: 1,
    solution: "ძაბვის გაზრდისას სიმძლავრეები ერთნაირი ფარდობით ($1:\\frac43:\\frac23$) იზრდება, ამიტომ ზღვრულ სიმძლავრეს პირველად აღწევს ყველაზე მეტი სიმძლავრის მომხმარებელი — $R_2$.<br><br><strong>პასუხი:</strong> ბ) $R_2$",
    tags: [],
    area: "electricity",
    topics: ["current-work-power","mixed-bridge"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "გაჭიმვით ორჯერ დაგრძელებული გამტარის ელექტრული წინაღობა:",
    options: ["არ შეიცვლება", "$2$-ჯერ შემცირდება", "$2$-ჯერ გაიზრდება", "$4$-ჯერ შემცირდება", "$4$-ჯერ გაიზრდება"],
    correct: 4,
    solution: "გაჭიმვისას მოცულობა არ იცვლება: $l$ ორჯერ იზრდება ⇒ $S$ ორჯერ მცირდება.<br><br>$R=\\rho\\frac lS$ ⇒ წინაღობა $2\\cdot2=4$-ჯერ იზრდება.<br><br><strong>პასუხი:</strong> ე) $4$-ჯერ გაიზრდება",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 21
  {
    question: "მიმდევრობით შეერთებული გამტარებიდან იმ გამტარში, რომლის წინაღობა ორჯერ მეტია,",
    options: ["ორჯერ მეტი დენი გადის", "ორჯერ ნაკლები დენი გადის", "დენი არ გადის", "ისეთივე დენი გადის, როგორიც დანარჩენებში", "ოთხჯერ ნაკლები დენი გადის"],
    correct: 3,
    solution: "მიმდევრობით შეერთებულ ყველა გამტარში ერთი და იგივე დენი გადის, წინაღობის მიუხედავად.<br><br><strong>პასუხი:</strong> დ) ისეთივე დენი გადის, როგორიც დანარჩენებში",
    tags: [],
    area: "electricity",
    topics: ["series-parallel"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "ატომის მიერ ელექტრონის დაკარგვისას მიღებულ ნაწილაკს ეწოდება:",
    options: ["ნეიტრალური ატომი", "უარყოფითი იონი", "დადებითი იონი", "უარყოფითად დამუხტული ატომი", "მოლეკულა"],
    correct: 2,
    solution: "ელექტრონის დაკარგვისას ატომში პროტონები ელექტრონებზე მეტი ხდება — მიიღება დადებითი იონი.<br><br><strong>პასუხი:</strong> გ) დადებითი იონი",
    tags: [],
    area: "electricity",
    topics: ["electrification"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "მიმდევრობით შეერთებული გამტარების რაოდენობის გაზრდით წრედში გამავალი დენი",
    options: ["არ იცვლება", "იზრდება", "მცირდება", "ჯერ მცირდება, შემდეგ იზრდება", "ჯერ იზრდება, შემდეგ არ იცვლება"],
    correct: 2,
    solution: "გამტარების მიმატებით წინაღობა იზრდება; ძაბვა იგივეა ⇒ $I=\\frac UR$ მცირდება.<br><br><strong>პასუხი:</strong> გ) მცირდება",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","ohm-section"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "პარალელურად შეერთებული გამტარების რაოდენობის გაზრდით წრედში გამავალი დენი",
    options: ["არ იცვლება", "იზრდება", "მცირდება", "ჯერ იზრდება, შემდეგ მცირდება", "ჯერ მცირდება, შემდეგ არ იცვლება"],
    correct: 1,
    solution: "პარალელური შტოების მიმატებით წინაღობა მცირდება ⇒ საერთო დენი იზრდება.<br><br><strong>პასუხი:</strong> ბ) იზრდება",
    tags: [],
    area: "electricity",
    topics: ["series-parallel","ohm-section"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "გამტარის სიგრძის გადიდებით მისი კუთრი წინაღობა",
    options: ["არ იცვლება", "იზრდება", "მცირდება", "ჯერ იზრდება, შემდეგ მცირდება", "ჯერ მცირდება, შემდეგ არ იცვლება"],
    correct: 0,
    solution: "კუთრი წინაღობა ნივთიერების თვისებაა და გამტარის ზომებზე არ არის დამოკიდებული.<br><br><strong>პასუხი:</strong> ა) არ იცვლება",
    tags: [],
    area: "electricity",
    topics: ["resistance"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  }
];
