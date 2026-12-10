const quizData = [
  // 1
  {
    question: "ჰორიზონტალურ ზედაპირზე დადებულ სხეულზე ზედაპირის პარალელურად ერთი მიმართულებით მოქმედი $3$ ნ და $4$ ნ ძალების ტოლქმედის მუშაობა ტოლქმედის მიმართულებით $6$ მ მანძილზე გადაადგილებისას არის",
    options: ["$6$ ჯ", "$18$ ჯ", "$30$ ჯ", "$42$ ჯ", "$24$ ჯ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $F_1=3$ ნ, $F_2=4$ ნ (ერთი მიმართულებით), $s=6$ მ<br><strong>საძიებელია:</strong> $A$<br><br>ტოლქმედი: $F=3+4=7$ ნ.<br><br>$A=Fs=7\\cdot6=42$ ჯ.<br><br><strong>პასუხი:</strong> დ) $42$ ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "თუ გლუვ დახრილ სიბრტყეზე უსაწყისო სიჩქარით ჩამოსრიალებული სხეულის სიჩქარე დახრილი სიბრტყის ფუძესთან არის $V$, მაშინ მისი სიჩქარე ნახევარი გზის გავლის მომენტში იყო",
    options: ["$0{,}25V$", "$0{,}4V$", "$(\\sqrt{2} - 1)V$", "$0{,}5V$", "$\\dfrac{V}{\\sqrt{2}}$"],
    correct: 4,
    solution: "გლუვ სიბრტყეზე $\\frac{mv^2}{2}=mgh$, ხოლო დაშვების სიმაღლე გავლილი გზის პროპორციულია ⇒ $v^2\\sim s$.<br><br>ნახევარი გზის გავლისას $v^2=\\frac{V^2}{2}$ ⇒ $v=\\frac{V}{\\sqrt2}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{V}{\\sqrt{2}}$",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation","inclined-plane"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // 3
  {
    question: "$30^\\circ$-იანი კუთხით დახრილი გორაკიდან ჩამოსრიალებისას ციგამ $10$ მ გაიარა. თუ ამ დროს სიმძიმის ძალა $3$ კჯ მუშაობას ასრულებს, მაშინ ციგის მასაა",
    options: ["$60$ კგ", "$300$ კგ", "$30$ კგ", "$3$ კგ", "$6$ კგ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\alpha=30^\\circ$, $s=10$ მ, $A=3$ კჯ $=3000$ ჯ<br><strong>საძიებელია:</strong> $m$<br><br>ციგა $h=s\\sin30^\\circ=5$ მ-ით ეშვება: $A=mgh$.<br><br>$m=\\frac{A}{gh}=\\frac{3000}{10\\cdot5}=60$ კგ.<br><br><strong>პასუხი:</strong> ა) $60$ კგ",
    tags: [],
    area: "mechanics",
    topics: ["work","inclined-plane"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "გამოსახეთ ენერგიის ერთეული $SI$-ის ძირითადი ერთეულებით.",
    options: ["$\\dfrac{\\text{კგ}}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ} \\cdot \\text{მ}}{\\text{წმ}^2}$", "$\\dfrac{\\text{მ}}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{წმ}^2}$", "$\\dfrac{\\text{კგ} \\cdot \\text{მ}}{\\text{წმ}}$"],
    correct: 3,
    solution: "$[E]=[Fs]=\\text{ნ}\\cdot\\text{მ}=\\frac{\\text{კგ}\\cdot\\text{მ}}{\\text{წმ}^2}\\cdot\\text{მ}=\\frac{\\text{კგ}\\cdot\\text{მ}^2}{\\text{წმ}^2}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{\\text{კგ} \\cdot \\text{მ}^2}{\\text{წმ}^2}$",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // 5
  {
    question: "თუ $5$ მ სიღრმის ჭიდან $4$ კგ მასის თოკით $10$ კგ მასის წყლიანი ვედრო $20$ წმ-ში ამოიტანეს, მაშინ განვითარებული სიმძლავრეა",
    options: ["$60$ ვტ", "$45$ ვტ", "$17{,}5$ ვტ", "$10$ ვტ", "$30$ ვტ"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $h=5$ მ, $m_თ=4$ კგ, $m_ვ=10$ კგ, $t=20$ წმ<br><strong>საძიებელია:</strong> $P$<br><br>ვედრო $5$ მ-ით ადის: $A_1=100\\cdot5=500$ ჯ.<br><br>თოკის სიმძიმის ცენტრი $2{,}5$ მ-ით ადის: $A_2=40\\cdot2{,}5=100$ ჯ.<br><br>$P=\\frac{A_1+A_2}{t}=\\frac{600}{20}=30$ ვტ.<br><br><strong>პასუხი:</strong> ე) $30$ ვტ",
    tags: [],
    area: "mechanics",
    topics: ["power","work"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "თუ $m$ მასის სხეულის $h$ სიმაღლეზე ასაწევად სრულდება $A$ მუშაობა, მაშინ $t$ წამში $3m$ მასის სხეულის $4h$ სიმაღლეზე აწევისას განვითარებული სიმძლავრეა",
    options: ["$\\dfrac{7A}{t}$", "$\\dfrac{12A}{t}$", "$\\dfrac{16A}{9}$", "$\\dfrac{9A}{16}$", "$\\dfrac{3A}{4}$"],
    correct: 1,
    solution: "$A=mgh$; მასა $3$-ჯერ, სიმაღლე $4$-ჯერ იზრდება ⇒ მუშაობაა $12A$.<br><br>$P=\\frac{12A}{t}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{12A}{t}$",
    tags: [],
    area: "mechanics",
    topics: ["power","work"],
    grade: 8,
    difficulty: 1,
    type: ["formula"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 7
  {
    question: "როდესაც $1$ მ სიგრძის უმნიშვნელო მასის ბერკეტი გაწონასწორებულია მის ბოლოებზე დაკიდებული ორი სხეულით, რომელთაგან ერთ-ერთის მასა $3$ კგ-ია, ხოლო მხარი $60$ სმ, მაშინ ბერკეტი საყრდენს აწვება",
    options: ["$60$ ნ ძალით", "$75$ ნ ძალით", "$40$ ნ ძალით", "$50$ ნ ძალით", "$30$ ნ ძალით"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $l=1$ მ, $m_1=3$ კგ, $l_1=60$ სმ<br><strong>საძიებელია:</strong> საყრდენზე დაწოლის ძალა<br><br>მეორე მხარი: $l_2=100-60=40$ სმ.<br><br>$m_1l_1=m_2l_2$ ⇒ $m_2=\\frac{3\\cdot60}{40}=4{,}5$ კგ.<br><br>ბერკეტი უწონოა ⇒ საყრდენზე მოდის ორივე ტვირთის წონა: $(3+4{,}5)\\cdot10=75$ ნ.<br><br><strong>პასუხი:</strong> ბ) $75$ ნ ძალით",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 8
  {
    question: "ზამბარის პოტენციური ენერგია მასზე დაკიდებული სხეულის მასის ოთხჯერ გადიდებისას",
    options: ["იზრდება $16$-ჯერ", "იზრდება $4$-ჯერ", "იზრდება $2$-ჯერ", "არ იცვლება", "მცირდება $16$-ჯერ"],
    correct: 0,
    solution: "წონასწორობისას $kx=mg$ ⇒ $x=\\frac{mg}{k}$.<br><br>$E=\\frac{kx^2}{2}=\\frac{(mg)^2}{2k}\\sim m^2$ ⇒ მასა $4$-ჯერ იზრდება, ენერგია $16$-ჯერ.<br><br><strong>პასუხი:</strong> ა) იზრდება $16$-ჯერ",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 9
  {
    question: "$10$ კგ მასის სხეული თანაბრად ასწიეს გარკვეულ სიმაღლეზე უძრავი ჭოჭონაქის საშუალებით, რომლის მარგი ქმედების კოეფიციენტი $80\\%$-ია. განსაზღვრეთ, რა ძალა ჰქონდათ მოდებული თოკის მეორე ბოლოზე.",
    options: ["$8$ ნ", "$80$ ნ", "$125$ ნ", "$800$ ნ", "$100$ ნ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=10$ კგ, $\\eta=80\\%$, უძრავი ჭოჭონაქი<br><strong>საძიებელია:</strong> $F$<br><br>უძრავი ჭოჭონაქი ძალაში მოგებას არ იძლევა: $\\eta=\\frac{mgh}{Fh}=\\frac{mg}{F}$.<br><br>$F=\\frac{mg}{\\eta}=\\frac{100}{0{,}8}=125$ ნ.<br><br><strong>პასუხი:</strong> გ) $125$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["pulley","machine-efficiency"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-8/images/2019-20-q2-1.webp",
    question: "სურ. 1-ზე გამოსახული $4m$ მასის ერთგვაროვანი ბერკეტი წონასწორობაშია. ბერკეტზე ჩამოკიდებული სხეულის მასაა $m$. ჭოჭონაქზე გადაკიდებული სხეულის მასა უცნობია. ბერკეტი საყრდენს აწვება ძალით, რომლის მოდულია",
    options: ["$mg$", "$1{,}5mg$", "$2mg$", "$2{,}5mg$", "$3mg$"],
    correct: 2,
    solution: "ნახაზზე ბერკეტი $10$ ტოლ ნაწილადაა დაყოფილი (ნაწილის სიგრძე $a$). საყრდენი მარცხენა ბოლოდან $4a$-ზეა, ბერკეტის შუა — საყრდენიდან $a$-ზე მარჯვნივ, თოკი — $3a$-ზე, $m$ ტვირთი — $5a$-ზე.<br><br>მომენტების წესი საყრდენის მიმართ: $T\\cdot3a=4mg\\cdot a+mg\\cdot5a$ ⇒ $T=3mg$.<br><br>ძალების ტოლობა: $N+T=4mg+mg$ ⇒ $N=2mg$; ბერკეტი საყრდენს იმავე სიდიდის ძალით აწვება.<br><br><strong>პასუხი:</strong> გ) $2mg$",
    tags: [],
    area: "mechanics",
    topics: ["lever","pulley","equilibrium"],
    grade: 8,
    difficulty: 3,
    type: ["diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 11
  {
    image: "physics-quizzes/class-8/images/2019-20-q2-2.webp",
    question: "სურათზე გამოსახული ორმაგი ცილინდრიდან პატარა ცილინდრის რადიუსის გადიდება წყლის ამოღებას (სურ. 2)",
    options: ["გააადვილებს", "გააძნელებს", "არც გააადვილებს და არც გააძნელებს", "ჯერ გააძნელებს და შემდეგ გააადვილებს", "ჯერ გააადვილებს, შემდეგ გააძნელებს"],
    correct: 1,
    solution: "ვედრო პატარა ცილინდრზეა, ხელი კი დიდზე: $FR=mgr$ ⇒ $F=mg\\frac rR$.<br><br>$r$-ის გადიდებით საჭირო ძალა იზრდება — ამოღება გაძნელდება.<br><br><strong>პასუხი:</strong> ბ) გააძნელებს",
    tags: [],
    area: "mechanics",
    topics: ["torque"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-8/images/2019-20-q2-3.webp",
    question: "თუ ჯალამბარის სახელურის რადიუსი $50$ სმ-ია, ლილვის <strong>დიამეტრი</strong> $10$ სმ (სურ. 3), მაშინ ძალის მოდული, რომლითაც შეიძლება $40$ კგ მასის სხეულის თანაბრად აწევა, არის",
    options: ["$4$ ნ", "$6$ ნ", "$8$ ნ", "$40$ ნ", "$60$ ნ"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $R=50$ სმ, ლილვის დიამეტრი $10$ სმ ⇒ $r=5$ სმ, $m=40$ კგ<br><strong>საძიებელია:</strong> $F$<br><br>$FR=mgr$ ⇒ $F=\\frac{400\\cdot5}{50}=40$ ნ.<br><br><strong>პასუხი:</strong> დ) $40$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["torque","lever"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["torque-balance"],
    tagsReviewed: false
  },
  // 13
  {
    question: "$10^\\circ$C ტემპერატურის ლითონის და ხის სხეულებზე ხელით შეხებისას",
    options: ["ლითონის უფრო ცივი გვეჩვენება", "ხის უფრო ცივი გვეჩვენება", "ორივე ერთი ტემპერატურის გვეჩვენება", "ლითონის უფრო თბილი გვეჩვენება", "ხელით თბილის და ცივის გარჩევა შეუძლებელია"],
    correct: 0,
    solution: "ლითონი სითბოს კარგად ატარებს და ხელიდან სითბოს სწრაფად წაიღებს, ხე — ცუდად. ამიტომ, ტემპერატურა ერთნაირი ჰქონდეთ, ლითონი უფრო ცივი გვეჩვენება.<br><br><strong>პასუხი:</strong> ა) ლითონის უფრო ცივი გვეჩვენება",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "ერთნაირ პირობებში თეთრი და შავი ფერის ორი ერთნაირი სხეულიდან",
    options: ["ორივე ერთნაირად ასხივებს და შთანთქავს სითბოს", "თეთრი ფერის სხეული ნაკლებად ასხივებს და ნაკლებად შთანთქავს სითბოს", "თეთრი ფერის სხეული ნაკლებად ასხივებს, მაგრამ მეტად შთანთქავს სითბოს", "თეთრი ფერის სხეული მეტად ასხივებს, მაგრამ ნაკლებად შთანთქავს სითბოს", "თეთრი ფერის სხეული მეტად ასხივებს და მეტად შთანთქავს სითბოს"],
    correct: 1,
    solution: "ღია (თეთრი) ზედაპირი სითბურ გამოსხივებას უფრო მეტად არეკლავს: იგი ნაკლებად შთანთქავს და ნაკლებად ასხივებს, შავი — პირიქით.<br><br><strong>პასუხი:</strong> ბ) თეთრი ფერის სხეული ნაკლებად ასხივებს და ნაკლებად შთანთქავს სითბოს",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "$5$ მ სიგრძის და $2$ მ სიმაღლის დახრილ სიბრტყეზე მის პარალელურად მიმართული ძალით მუდმივი სიჩქარით სრიალით აქვთ სხეული. ხახუნის კოეფიციენტი $0{,}1$-ია. თუ ჩავთვლით, რომ სხეული სიბრტყეს სიმძიმის ძალის ტოლი ძალით აწვება, მაშინ სიბრტყის მქ კოეფიციენტი იქნება",
    options: ["$10\\%$", "$20\\%$", "$40\\%$", "$60\\%$", "$80\\%$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $l=5$ მ, $h=2$ მ, $\\mu=0{,}1$, $N=mg$<br><strong>საძიებელია:</strong> $\\eta$<br><br>თანაბარი მოძრაობისას $F=mg\\frac hl+\\mu mg=0{,}4mg+0{,}1mg=0{,}5mg$.<br><br>$\\eta=\\frac{mgh}{Fl}=\\frac{2mg}{0{,}5mg\\cdot5}=0{,}8=80\\%$.<br><br><strong>პასუხი:</strong> ე) $80\\%$",
    tags: [],
    area: "mechanics",
    topics: ["inclined-plane","machine-efficiency","friction"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "საწვავის წვის კუთრი სითბო $4 \\cdot 10^7$ ჯ/კგ-ია. თუ $100$ გრამი ასეთი საწვავის დაწვისას გამოყოფილი სითბო მთლიანად მიეწოდება $10^\\circ$C ტემპერატურისა და $50$ კჯ/$^\\circ$C სითბოტევადობის წყალს, მაშინ წყლის საბოლოო ტემპერატურაა",
    options: ["$30^\\circ$C", "$40^\\circ$C", "$50^\\circ$C", "$80^\\circ$C", "$90^\\circ$C"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $q=4\\cdot10^7$ ჯ/კგ, $m=0{,}1$ კგ, $t_1=10^\\circ$C, $C=50$ კჯ/$^\\circ$C<br><strong>საძიებელია:</strong> $t$<br><br>$Q=qm=4\\cdot10^6$ ჯ $=4000$ კჯ.<br><br>$\\Delta t=\\frac QC=\\frac{4000}{50}=80^\\circ$C ⇒ $t=10+80=90^\\circ$C.<br><br><strong>პასუხი:</strong> ე) $90^\\circ$C",
    tags: [],
    area: "thermal",
    topics: ["combustion","heat-balance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "$10^\\circ$C ტემპერატურისა და $48$ კჯ/$^\\circ$C სითბოტევადობის წყალი ჩაასხეს $110^\\circ$C ტემპერატურისა და $2$ კჯ/$^\\circ$C სითბოტევადობის ლითონის ჭურჭელში. განსაზღვრეთ დამყარებული ტემპერატურა. გარემოსთან სითბოცვლა უგულებელყავით.",
    options: ["$14^\\circ$C", "$22^\\circ$C", "$24^\\circ$C", "$60^\\circ$C", "$72^\\circ$C"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $C_1=48$ კჯ/$^\\circ$C, $t_1=10^\\circ$C, $C_2=2$ კჯ/$^\\circ$C, $t_2=110^\\circ$C<br><strong>საძიებელია:</strong> $t$<br><br>$C_1(t-t_1)=C_2(t_2-t)$ ⇒ $48(t-10)=2(110-t)$ ⇒ $50t=700$ ⇒ $t=14^\\circ$C.<br><br><strong>პასუხი:</strong> ა) $14^\\circ$C",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "იპოვეთ $4$ კგ $80^\\circ$C ტემპერატურისა და $3$ ლ $10^\\circ$C ტემპერატურის წყლის შერევისას დამყარებული ტემპერატურა. ჭურჭლის სითბოტევადობა ნულის ტოლად ჩათვალეთ. გარემოსთან სითბოცვლა უგულებელყავით.",
    options: ["$15^\\circ$C", "$30^\\circ$C", "$50^\\circ$C", "$60^\\circ$C", "$70^\\circ$C"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m_1=4$ კგ, $t_1=80^\\circ$C, $m_2=3$ კგ ($3$ ლ წყალი), $t_2=10^\\circ$C<br><strong>საძიებელია:</strong> $t$<br><br>$m_1(t_1-t)=m_2(t-t_2)$ ⇒ $4(80-t)=3(t-10)$ ⇒ $7t=350$ ⇒ $t=50^\\circ$C.<br><br><strong>პასუხი:</strong> გ) $50^\\circ$C",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "$80^\\circ$C ტემპერატურისა და $4{,}5$ კჯ/$^\\circ$C სითბოტევადობის წყალი ჩაასხეს $100$ ჯ/(კგ$\\cdot^\\circ$C) კუთრი სითბოტევადობის ლითონის ჭურჭელში, რომლის მასა $5$ კგ-ია, ხოლო ტემპერატურა $40^\\circ$C. რისი ტოლია წყლის მიერ გაცემული სითბოს რაოდენობა? გარემოსთან სითბოცვლა უგულებელყავით.",
    options: ["$54$ კჯ", "$18$ კჯ", "$9$ კჯ", "$36$ კჯ", "$27$ კჯ"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $C_წ=4{,}5$ კჯ/$^\\circ$C, $t_1=80^\\circ$C, $c=100$ ჯ/(კგ$\\cdot^\\circ$C), $m=5$ კგ, $t_2=40^\\circ$C<br><strong>საძიებელია:</strong> $Q$<br><br>ჭურჭლის სითბოტევადობა: $C_ჭ=cm=500$ ჯ/$^\\circ$C $=0{,}5$ კჯ/$^\\circ$C.<br><br>$4{,}5(80-t)=0{,}5(t-40)$ ⇒ $5t=380$ ⇒ $t=76^\\circ$C.<br><br>$Q=C_წ(t_1-t)=4{,}5\\cdot4=18$ კჯ.<br><br><strong>პასუხი:</strong> ბ) $18$ კჯ",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "თუ არადეფორმირებული ზამბარის $x$-ით გასაჭიმად $20$ ჯ მუშაობა შესრულდა, მაშინ ამის შემდეგ ზამბარის კიდევ $x$-ით გასაჭიმად სრულდება",
    options: ["$20$ ჯ მუშაობა", "$40$ ჯ მუშაობა", "$80$ ჯ მუშაობა", "$120$ ჯ მუშაობა", "$60$ ჯ მუშაობა"],
    correct: 4,
    solution: "$A=\\frac{kx^2}{2}=20$ ჯ.<br><br>$2x$-მდე გასაჭიმად სულ საჭიროა $\\frac{k(2x)^2}{2}=4\\cdot20=80$ ჯ ⇒ დამატებით $80-20=60$ ჯ.<br><br><strong>პასუხი:</strong> ე) $60$ ჯ მუშაობა",
    tags: [],
    area: "mechanics",
    topics: ["work","elastic-force"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 21
  {
    question: "როდესაც ხახუნი უმნიშვნელო არ არის, მაშინ $h$ სიმაღლისა და $l$ სიგრძის დახრილი სიბრტყის გამოყენებით $h$ სიმაღლეზე სხეულის ატანა შეიძლება",
    options: ["$mg\\dfrac{h}{l}$ ძალით", "$\\left(mg\\dfrac{h}{l} - F_{\\text{ხახ}}\\right)$ ძალით", "$\\left(mg\\dfrac{h}{l} + F_{\\text{ხახ}}\\right)$ ძალით", "$mg\\dfrac{l}{h}$ ძალით", "$mg$ ძალით"],
    correct: 2,
    solution: "გლუვ სიბრტყეზე საკმარისია $mg\\frac hl$ ძალა; ხახუნის ძალა მოძრაობას ეწინააღმდეგება და ემატება: $F=mg\\frac hl+F_{ხახ}$.<br><br><strong>პასუხი:</strong> გ) $\\left(mg\\dfrac{h}{l} + F_{\\text{ხახ}}\\right)$ ძალით",
    tags: [],
    area: "mechanics",
    topics: ["inclined-plane","friction"],
    grade: 8,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "თუ ნავთქურაში $50$ გრამი ნავთი $0{,}5$ სთ-ში დაიწვა, მაშინ გამოყოფილი სითბოს რაოდენობა და ნავთქურის სიმძლავრე შესაბამისად (ნავთის წვის კუთრი სითბო $4{,}6 \\cdot 10^7$ ჯ/კგ-ია)",
    options: ["$2{,}3 \\cdot 10^6$ ჯ, $\\ 1{,}3$ კვტ", "$2{,}3 \\cdot 10^6$ ჯ, $\\ 13$ კვტ", "$2{,}3 \\cdot 10^8$ ჯ, $\\ 1{,}3 \\cdot 10^5$ ვტ", "$9{,}2 \\cdot 10^8$ ჯ, $\\ 5{,}1 \\cdot 10^5$ ვტ", "$2{,}3 \\cdot 10^7$ ჯ, $\\ 1{,}3 \\cdot 10^4$ ვტ"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $m=50$ გ $=0{,}05$ კგ, $t=0{,}5$ სთ $=1800$ წმ, $q=4{,}6\\cdot10^7$ ჯ/კგ<br><strong>საძიებელია:</strong> $Q$, $P$<br><br>$Q=qm=4{,}6\\cdot10^7\\cdot0{,}05=2{,}3\\cdot10^6$ ჯ.<br><br>$P=\\frac Qt=\\frac{2{,}3\\cdot10^6}{1800}\\approx1{,}3\\cdot10^3$ ვტ $=1{,}3$ კვტ.<br><br><strong>პასუხი:</strong> ა) $2{,}3 \\cdot 10^6$ ჯ, $\\ 1{,}3$ კვტ",
    tags: [],
    area: "thermal",
    topics: ["combustion","power"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "როდესაც ოთახის ერთი ნაწილი მარმარილოთია მოპირკეთებული, მეორე კი ხით, მაშინ მარმარილოს ტემპერატურა",
    options: ["მეტია ხის ტემპერატურაზე", "ნაკლებია ხის ტემპერატურაზე", "ისეთივეა, როგორიც ხის", "ზოგჯერ მეტია ხის ტემპერატურაზე, ზოგჯერ ნაკლები", "ზოგჯერ მეტია ხის ტემპერატურაზე, ზოგჯერ ტოლი"],
    correct: 2,
    solution: "ოთახში დიდი ხნის განმავლობაში ყველა სხეული თბურ წონასწორობაშია — მარმარილოსაც და ხესაც ერთნაირი ტემპერატურა აქვს (ხელით მარმარილო უფრო ცივი გვეჩვენება მხოლოდ მისი უკეთესი თბოგამტარობის გამო).<br><br><strong>პასუხი:</strong> გ) ისეთივეა, როგორიც ხის",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "ნედლი შეშის დაწვისას გამოყოფილი სითბო იმავე ჯიშის და მასის ხმელი შეშის დაწვისას გამოყოფილ",
    options: ["სითბოზე მეტია", "სითბოზე ნაკლებია", "სითბოს ტოლია", "სითბოზე ზოგჯერ მეტია, ზოგჯერ ნაკლები", "სითბოზე ზოგჯერ მეტია, ზოგჯერ ტოლი"],
    correct: 1,
    solution: "ნედლ შეშაში წყალია: დაწვისას სითბოს ნაწილი ამ წყლის აორთქლებას ხმარდება, ხოლო იმავე მასაში საწვავი ნაკლებია.<br><br><strong>პასუხი:</strong> ბ) სითბოზე ნაკლებია",
    tags: [],
    area: "thermal",
    topics: ["combustion"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    question: "$20^\\circ$C ტემპერატურის წყალში $100^\\circ$C ტემპერატურის ბურთულას ჩაშვებისას დამყარდა $28^\\circ$C ტემპერატურა. იმავე წყალში ერთის ნაცვლად სამი ისეთივე ბურთულა რომ ჩაგვეშვა, დამყარებული ტემპერატურა იქნებოდა",
    options: ["$40^\\circ$C", "$44^\\circ$C", "$52^\\circ$C", "$50^\\circ$C", "$60^\\circ$C"],
    correct: 0,
    solution: "ერთი ბურთულა: $C_წ(28-20)=C_ბ(100-28)$ ⇒ $C_წ=9C_ბ$.<br><br>სამი ბურთულა: $9C_ბ(t-20)=3C_ბ(100-t)$ ⇒ $12t=480$ ⇒ $t=40^\\circ$C.<br><br><strong>პასუხი:</strong> ა) $40^\\circ$C",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  }
];
