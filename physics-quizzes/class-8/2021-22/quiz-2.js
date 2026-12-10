const quizData = [
  // #1
  {
    intro:"თუჯის კუთრი სითბოტევადობაა $540$ ჯ/კგ∙$К$ <br><br> წყლის კუთრი სითბოტევადობაა $4200$ ჯ/კგ∙$К$",
    image: "physics-quizzes/class-8/images/image16.webp",
    question: "ერთნაირი მოცულობის ალუმინისა და ტყვიის სხულებით გაწონასწორებული ბერკეტის წონასწორობა სხეულების წყალში ჩაშვებისას (ტყვიის სიმკვრივე მეტია ალუმინის სიმკვრივეზე)",
    options: ["არ დაირღვევა", "დაირღვევა, ტყვიის სხეული ქვევით დაიწევს", "დაირღვევა, ტყვიის სხეული ზევით აიწევს", "დაირღვავა თუ არა, ვერ განვსაზღვრავთ", "დაირღვევა, ტყვიის სხეული ზოგჯერ ზევით აიწევს, ზოგჯერ ქვევით დაიწევს."],
    correct: 1,
    solution: "ტყვია მძიმეა, ამიტომ წონასწორობისას ის მოკლე მხარზე კიდია, ალუმინი — გრძელზე.<br><br>მოცულობები ტოლია ⇒ წყალში ორივეზე ერთნაირი ამომგდები ძალა მოქმედებს. ეს ძალა გრძელ მხარზე (ალუმინის მხარეს) მეტ მომენტს ქმნის.<br><br>ალუმინის მხარე უფრო მეტად „მსუბუქდება“ — ტყვია ქვევით დაიწევს.<br><br><strong>პასუხი:</strong> ბ) დაირღვევა, ტყვიის სხეული ქვევით დაიწევს",
    tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #2
  {
    image: "physics-quizzes/class-8/images/image17.webp",
    question: "სურათზე გამოსახული სისტემების მეშვეობით ერთი და იგივე მასის სხეულები თანაბრად ააქვთ ზევით. როდესაც ჭოჭონაქები უმასოა, და ხახუნი ჭოჭნაქების ღერძებთან არ გვაქვს, მაშინ ტვირთების ერთ სიმაღლეზე აწევისას შესრულებული მუშაობა:",
    options: ["ბ სისტემის $2$ ჯერ მეტია", "ა სისტემის $2$ ჯერ მეტია", "ორივე სისტემის ერთნაირია", "ბ სისტემის $4$ ჯერ მეტია", "ა სისტემის $4$ ჯერ მეტია"],
    correct: 2,
    solution: "ჭოჭონაქები უმასოა და ხახუნი არ არის, ამიტომ ორივე შემთხვევაში მუშაობა ტვირთის პოტენციური ენერგიის ნამატის ტოლია: $A=mgh$.<br><br>მოძრავი ჭოჭონაქი ძალაში იგებს, მაგრამ იმდენჯერვე აგებს მანძილში.<br><br><strong>პასუხი:</strong> გ) ორივე სისტემის ერთნაირია",
    tags: [],
    area: "mechanics",
    topics: ["pulley","work"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #3
  {
    question: "ჭურჭელში ჩასხმულ $1^\\circ C$ ტემპერატურის წყალს $4^\\circ C$-მდე ათბობენ. მაშინ:",
    options: ["წყლის დონე ჭურჭელში გაიზრდება", "წყლის დონე ჭურჭელში შემცირდება", "წყლის დონე ჭურჭელში არ შეიცვლება", "წყლის მასა ჭურჭელში გაიზრდება", "წყლის მასა ჭურჭელში შემცირდება"],
    correct: 1,
    solution: "წყალი $0$-დან $4^\\circ C$-მდე გათბობისას იკუმშება (უდიდესი სიმკვრივე $4^\\circ C$-ზეა), ამიტომ მოცულობა და დონე მცირდება.<br><br><strong>პასუხი:</strong> ბ) წყლის დონე ჭურჭელში შემცირდება",
    tags: [],
    area: "thermal",
    topics: ["thermal-expansion"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #4
  {
    question: "მზიან დღეს, ზღვის ქვიშიანი ნაპირი წყალზე:",
    options: ["უფრო მეტად ხურდება და სუსტი ქარი ზღვიდან ნაპირისკენ ქრის", "უფრო მეტად ხურდება და სუსტი ქარი ნაპირიდან ზღვისკენ ქრის", "უფრო ცუდად ხურდება და სუსტი ქარი ზღვიდან ნაპირისკენ ქრის", "უფრო ცუდად ხურდება და ქარი არ ქრის", "უფრო მეტად ხურდება და ქარი არ ქრის"],
    correct: 0,
    solution: "ქვიშის კუთრი სითბოტევადობა გაცილებით ნაკლებია წყლისაზე — ის უფრო მეტად ხურდება.<br><br>თბილი ჰაერი ნაპირზე ზევით ადის და მის ადგილს ზღვიდან ცივი ჰაერი იკავებს (დღის ბრიზი).<br><br><strong>პასუხი:</strong> ა) უფრო მეტად ხურდება და სუსტი ქარი ზღვიდან ნაპირისკენ ქრის",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer","heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #5
  {
    question: "დაღმართზე სხეულის მუდმივი სიჩქარით ჩამოსრიალებისას მისი შინაგანი ენერგია:",
    options: ["იზრდება", "მცირდება", "არ იცვლება", "ზოგჯერ იზრდება, ზოგჯერ მცირდება", "ზოგჯერ იზრდება, ზოგჯერ არ იცვლება"],
    correct: 0,
    solution: "სიჩქარე მუდმივია, ანუ კინეტიკური ენერგია არ იცვლება; პოტენციური კი მცირდება — ის ხახუნის გამო შინაგან ენერგიად გადადის.<br><br><strong>პასუხი:</strong> ა) იზრდება",
    tags: [],
    area: "thermal",
    topics: ["mech-to-heat"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #6
  {
    question: "სხეულის ტემპერატურის გაზრდისას მისი შინაგანი ენერგია:",
    options: ["მცირდება", "არ იცვლება", "ზოგი ნივთიერებისთვის იზრდება, ზოგისთვის მცირდება", "იზრდება", "ზოგი ნივთიერებისთვის იზრდება, ზოგისთვის არ იცვლება"],
    correct: 3,
    solution: "ტემპერატურის ზრდა მოლეკულების სითბური მოძრაობის გაძლიერებას ნიშნავს — შინაგანი ენერგია იზრდება.<br><br><strong>პასუხი:</strong> დ) იზრდება",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #7
  {
    question: "$2$კგ მასის თუჯის $20$-დან $220^\\circ C$-მდე გათბობისას დახარჯული სითბოს რაოდენობაა:",
    options: ["$259000$ჯ", "$237600$ჯ", "$216000$ჯ", "$21600$ჯ", "$2160$ჯ"],
    correct: 2,
    solution: "$Q=cm\\Delta t=540\\cdot2\\cdot200=216000$ ჯ.<br><br><strong>პასუხი:</strong> გ) $216000$ჯ",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #8
  {
    question: "ტოლი რაოდენობის და ტოლი ტემპერატურის ცხელი წყალი ჩაასხეს ერთნაირ ჭურჭლებში, რომელებიც მხოლოდ ფერით განსხვავდება. მაშინ წყალი:",
    options: ["ყველა ფერის ჭურჭელში ერთნაირად ცივდება", "ღია ფერის ჭურჭელში უფრო სწრაფად ცივდება", "მუქ ჭურჭელში უფრო სწრაფად ცივდება", "მუქ ჭურჭელში არ იცვლება", "ღია ფერის ჭურჭელში არ იცვლება"],
    correct: 2,
    solution: "მუქი ზედაპირი უკეთ ასხივებს (და შთანთქავს) სითბურ გამოსხივებას — მუქ ჭურჭელში წყალი უფრო სწრაფად ცივდება.<br><br><strong>პასუხი:</strong> გ) მუქ ჭურჭელში უფრო სწრაფად ცივდება",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #9
  {
    question: "როდესაც ჩანჩქერის სიმაღლე $21$მ-ია და წყლის პოტენციური ენერგიის $25\\%$ გადადის სითბურში, მაშინ წყლის ტემპერატურის ნამატია:",
    options: ["$0{,}0005^\\circ C$", "$0{,}00125^\\circ C$", "$0{,}0050^\\circ C$", "$0{,}0125^\\circ C$", "$0{,}05^\\circ C$"],
    correct: 3,
    solution: "$0{,}25mgh=cm\\Delta t$ ⇒ $\\Delta t=\\frac{0{,}25\\cdot10\\cdot21}{4200}=0{,}0125^\\circ C$.<br><br><strong>პასუხი:</strong> დ) $0{,}0125^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["mech-to-heat"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #10
  {
    question: "თუ $Q$ სითბოს რაოდენობის გადაცემით $m$ მასის და $c$ კუთრი სითბოტევადობის სხეულის ტემპერატურა $12^\\circ C$-ით გაიზარდა, მაშინ $3m$ მასისა და $0{,}5c$ კუთრი სითბოტევადობის სხეულის $8^\\circ C$-ით გასათბობათ საჭირო სითბოს რაოდენობაა:",
    options: ["$\\frac{Q}{4}$", "$\\frac{Q}{3}$", "$\\frac{Q}{2}$", "$\\frac{2Q}{3}$", "$Q$"],
    correct: 4,
    solution: "$Q=cm\\cdot12$; ახალი: $Q'=0{,}5c\\cdot3m\\cdot8=12cm=Q$.<br><br><strong>პასუხი:</strong> ე) $Q$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // #11
  {
    question: "$20^\\circ C$ ტემპერატურის წყალში $100^\\circ C$ ტემპერატურის ბურთულას ჩაშვების შემდეგ დამყარდა $28^\\circ C$ ტემპერატურა. თუ ამის შემდეგ წყალში ჩაუშვებენ $100^\\circ C$ ტემპერატურის კიდევ ორ ასეთვე ბურთულას, მაშინ დამყარდება ტემპერატურა:",
    options: ["$40^\\circ C$", "$44^\\circ C$", "$52^\\circ C$", "$50^\\circ C$", "$60^\\circ C$"],
    correct: 0,
    solution: "პირველი ჩაშვება: $C_წ(28-20)=C_ბ(100-28)$ ⇒ $C_ბ=\\frac{C_წ}{9}$.<br><br>შემდეგ წყალი და პირველი ბურთულა ($28^\\circ C$) თბება, ორი ახალი ბურთულა ცივდება:<br><br>$\\left(C_წ+\\frac{C_წ}{9}\\right)(t-28)=\\frac{2C_წ}{9}(100-t)$ ⇒ $10(t-28)=2(100-t)$ ⇒ $t=40^\\circ C$.<br><br><strong>პასუხი:</strong> ა) $40^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #12
  {
    question: "$5$ლ $100^\\circ C$ ტემპერატურისა და $3$ლ $20^\\circ C$ ტემპერატურის წყლის შერევის შემდეგ დამყარებული ტემპერატურაა:",
    options: ["$50^\\circ C$", "$70^\\circ C$", "$55^\\circ C$", "$60^\\circ C$", "$65^\\circ C$"],
    correct: 1,
    solution: "$5(100-t)=3(t-20)$ ⇒ $500+60=8t$ ⇒ $t=70^\\circ C$.<br><br><strong>პასუხი:</strong> ბ) $70^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #13
  {
    question: "სითბოს რაოდენობა $SI$-ს ძირითადი ერთეულებით გამოისახება:",
    options: ["$\\frac{კგ\\cdot მ}{წმ^3}$", "$\\frac{კგ\\cdot მ}{წმ^2}$", "$\\frac{მ}{წმ^2}$", "$\\frac{კგ\\cdot მ^2}{წმ^2}$", "$\\frac{კგ\\cdot მ}{წმ}$"],
    correct: 3,
    solution: "სითბოს რაოდენობა ენერგიაა: $1$ ჯ $=1$ ნ$\\cdot$მ $=1\\frac{კგ\\cdot მ^2}{წმ^2}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{კგ\\cdot მ^2}{წმ^2}$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
  // #14
  {
    question: "ჩამოთვლილთაგან სხეულის მასას გამოსახავს ($Q$-სითბოს რაოდენობა, $C$-სითბოტევადობა, $c$-კუთრი სითბოტევადობა, $\\Delta t$-ტემპერატურის ცვლილება): <br><br> I. $\\frac{Q}{C}$; II. $\\frac{Q}{C\\Delta t}; $ III. $\\frac{C}{c}$",
    options: ["მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "I და II", "II და III"],
    correct: [2, 4],
    solution: "$Q=cm\\Delta t$, $C=cm$.<br><br>I: $\\frac QC=\\Delta t$ — არა. III: $\\frac Cc=m$ — დიახ.<br><br>II: $\\frac{Q}{C\\Delta t}=1$ — მასა არ არის. თუ იგულისხმებოდა $\\frac{Q}{c\\Delta t}$ (პატარა $c$), ეს მასაა. ამის გამო ჩაითვალა როგორც გ) (მხოლოდ III), ისე ე) (II და III).<br><br><strong>პასუხი:</strong> გ) ან ე) ითვლება სწორად",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #15
  {
    question: "როდესაც $80^\\circ C$ ტემპერატურისა და $4{,}5$კჯ/°$C$ სითბოტევადობის წყალი ჩაასხეს $100$ჯ/კგ°$C$ კუთრი სითბოტევადობის $5$კგ მასისა და $40^\\circ C$ ტემპერატურის ჭურჭელში, მაშინ წყლის მიერ გაცემული სითბოს რაოდენობაა:",
    options: ["$54$კჯ", "$18$კჯ", "$9$კჯ", "$36$კჯ", "$27$კჯ"],
    correct: 1,
    solution: "ჭურჭლის სითბოტევადობა $C_ჭ=100\\cdot5=500$ ჯ/°C.<br><br>$4500(80-t)=500(t-40)$ ⇒ $9(80-t)=t-40$ ⇒ $t=76^\\circ C$.<br><br>$Q=4500\\cdot4=18000$ ჯ $=18$ კჯ.<br><br><strong>პასუხი:</strong> ბ) $18$კჯ",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #16
  {
    question: "როდესაც წყალში ჩავარდნილი ქვა თანაბრად მოძრაობს ვერტიკალურად ქვევით, მაშინ:",
    options: ["წყლის პოტენციური ენერგია მცირდება", "წყლის პოტენციური ენერგია იზრდება", "წყლის კინეტიკური ენერგია მცირდება", "წყლის კინეტიკური ენერგია იზრდება", "წყლის სრული მექანიკური ენერგია არ იცვლება"],
    correct: 1,
    solution: "ქვა ჩადის, მის ადგილს კი ზემოდან წყალი იკავებს — წყლის ნაწილი ქვემოდან ზემოთ ინაცვლებს, ამიტომ წყლის პოტენციური ენერგია იზრდება.<br><br><strong>პასუხი:</strong> ბ) წყლის პოტენციური ენერგია იზრდება",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // #17
  {
    image: "physics-quizzes/class-8/images/image18.webp",
    question: "თუ სურათზე გამოსახული მოძრავი ჭოჭონაქის თანაბრად ქვევით მოძრაობით $0{,}4$კგ მასის სხეულმა $60$სმ გაიარა, მაშინ ჭოჭონაქის მიერ გავლილი მანძილი და მის ღერძზე მოქმედი ძალა შესაბამისად არის:",
    options: ["$15$სმ და $8$ნ", "$30$სმ და $4$ნ", "$60$სმ და $8$ნ", "$30$სმ და $8$ნ", "$30$სმ და $16$ნ"],
    correct: 3,
    solution: "მოძრავი ჭოჭონაქი მანძილში ორჯერ აგებს: ტვირთი $60$ სმ-ს გადის, ჭოჭონაქი — $30$ სმ-ს.<br><br>ძაფის დაჭიმულობა ტვირთის წონის ტოლია: $T=4$ ნ; ჭოჭონაქის ღერძზე ორი ძაფი მოქმედებს: $F=2T=8$ ნ.<br><br><strong>პასუხი:</strong> დ) $30$სმ და $8$ნ",
    tags: [],
    area: "mechanics",
    topics: ["pulley"],
    grade: 8,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // #18
  {
    question: "დახრილი სიბრტყის ფუძიდან $0{,}8$მ სიმაღლეზე დადეს $1$კგ მასის ძელაკი. ძელაკი ჩამოსრიალდა, და მისი სიჩქარე დახრილი სიბრტყის ფუძესთან იყო $3$მ/წმ. განსაზღვრეთ ხახუნის ძალის მუშაობა:",
    options: ["$-2{,}5$ჯ", "$-3{,}5$ჯ", "$-4{,}5$ჯ", "$-6{,}5$ჯ", "$-8$ჯ"],
    correct: 1,
    solution: "$A_ხ=\\frac{mv^2}{2}-mgh=4{,}5-8=-3{,}5$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $-3{,}5$ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work-energy","friction"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #19
  {
    question: "თუ $30$ნ ძალის მოქმედებით ზამბარა $4$სმ-ით დაგრძელდა, მაშინ ზამბარის გაჭიმვისას შესრულებული მუშაობაა:",
    options: ["$120$ჯ", "$60$ჯ", "$1{,}2$ჯ", "$12$ჯ", "$0{,}6$ჯ"],
    correct: 4,
    solution: "ძალა $0$-დან $30$ ნ-მდე წრფივად იზრდება: $A=\\frac{Fx}{2}=\\frac{30\\cdot0{,}04}{2}=0{,}6$ ჯ.<br><br><strong>პასუხი:</strong> ე) $0{,}6$ჯ",
    tags: [],
    area: "mechanics",
    topics: ["elastic-force","work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #20
  {
    question: "თუ ამწეს $2$ტ მასის ტვირთი თანაბრად აჰყავს $1$მ/წმ სიჩქარით, მაშინ იგი ავითარებს:",
    options: ["$2$კვტ სიმძლავრეს", "$80$კვტ სიმძლავრეს", "$20$კვტ სიმძლავრეს", "$10$კვტ სიმძლავრეს", "$4$კვტ სიმძლავრეს"],
    correct: 2,
    solution: "$P=mgv=2000\\cdot10\\cdot1=20000$ ვტ $=20$ კვტ.<br><br><strong>პასუხი:</strong> გ) $20$კვტ სიმძლავრეს",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #21
  {
    question: "$8$მ სიღმის ჭიდან $6$კგ მასის ბაგირით, $11$კგ მასის წყლიანი ვედროს ამოტანისას შესრულებული მუშაობაა:",
    options: ["$112$ჯ", "$1120$ჯ", "$1360$ჯ", "$880$ჯ", "$136$ჯ"],
    correct: 1,
    solution: "ვედრო $8$ მ-ით ადის: $11\\cdot10\\cdot8=880$ ჯ. ბაგირის მასათა ცენტრი $4$ მ-ით ადის: $6\\cdot10\\cdot4=240$ ჯ.<br><br>$A=880+240=1120$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $1120$ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work","center-of-gravity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #22
  {
    question: "ჰორიზონტალურ ზედაპირზე $2$მ/წმ სიჩქარით მოძრავმა სხეულმა ხახუნის ძალის მოქმედებით გაჩერებამდე $2$მ გაიარა. განსაზღვრეთ ხახუნის კოეფიციენტი:",
    options: ["$0{,}1$", "$0{,}15$", "$0{,}2$", "$0{,}25$", "$0{,}3$"],
    correct: 0,
    solution: "$\\frac{mv^2}{2}=\\mu mgs$ ⇒ $\\mu=\\frac{v^2}{2gs}=\\frac{4}{40}=0{,}1$.<br><br><strong>პასუხი:</strong> ა) $0{,}1$",
    tags: [],
    area: "mechanics",
    topics: ["friction","work-energy"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // #23
  {
    question: "თუ $x$-ით გაჭიმული ზამბარის ენერგიაა $E$, მაშინ $2x$-ით გაჭიმულის არის:",
    options: ["$\\frac{E}{8}$", "$\\frac{E}{2}$", "$E$", "$2E$", "$4E$"],
    correct: 4,
    solution: "$E=\\frac{kx^2}{2}\\sim x^2$ ⇒ $2x$-ისას $4E$.<br><br><strong>პასუხი:</strong> ე) $4E$",
    tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","elastic-force"],
    grade: 8,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // #24
  {
    question: "სხეული აისროლეს ვერტიკალურად ზევით $20$მ/წმ სიჩქარით. მაშინ მისი სიჩქარე $15$მ სიმაღლეზე არის:",
    options: ["$2$მ/წმ", "$10$მ/წმ", "$8$მ/წმ", "$5$მ/წმ", "$3$მ/წმ"],
    correct: 1,
    solution: "$v^2=v_0^2-2gh=400-300=100$ ⇒ $v=10$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $10$მ/წმ",
    tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
  // #25
  {
    question: "ჰორიზონტალურ ზედაპირზე დადებულ თავდაპირველად უძრავ სხეულზე ზედაპირის პარალელურად ურთიერთსაპირისპიროდ მოქმედი $3$ და $4$ნ ძალების ტოლქმედის მოდულის მუშაობა $6$მ მანძილზე არის:",
    options: ["$18$ჯ", "$24$ჯ", "$6$ჯ", "$12$ჯ", "$60$ჯ"],
    correct: 2,
    solution: "ტოლქმედი $4-3=1$ ნ ⇒ $A=1\\cdot6=6$ ჯ.<br><br><strong>პასუხი:</strong> გ) $6$ჯ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }
];
