const quizData = [

  // #1
  {
    intro:"წყლის სიმკვრივეა $1000$ კგ/მ$^3$ <br><br> ყველა ამოცანაში მიიღეთ $g = 10$ ნ/კგ <br><br> ნავთის წვის კუთრი სითბოა $4{,}6 \\cdot 10^7$ჯ/კგ <br><br> ნავთის სიმკვრივეა $800$ კგ/მ$^3$ <br><br> ბუნებრივი აირის წვის კუთრი სითბოა $4{,}4$ ∙ $10^7$ჯ/კგ <br><br> ტყვიის კუთრი სითბოტევადობაა $140$ ჯ/(კგ∙$K$) <br><br> სპილენძის კუთრი სითბოტევადობაა $380$ ჯ/(კგ∙$K$) <br><br> წყლის კუთრი სითბოტევადობაა $4200$ ჯ/(კგ∙$K$)",
    taskCount: 4,
    task:"$270$ კგ მასის და $0{,}1$ მ$^3$ მოცულობის ქვა ამწემ ამოიღო $5$ მ სიღრმის ტბიდან $0{,}05$ მ/წმ თანაბარი სიჩქარით. უპასუხეთ კითხვებს $1-4$",
    question: "რა მუშაობა შეასრულა წყლის ამომგდებმა ძალამ?",
    options: ["$13{,}5$ კჯ", "$8{,}5$ კჯ", "$5$ კჯ", "$3{,}5$ კჯ", "$12$ კჯ"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $m=270$ კგ, $V=0{,}1$ მ$^3$, $h=5$ მ<br><strong>საძიებელია:</strong> $A_{ამ}$<br><br>ამომგდები ძალა: $F_A=\\rho gV=1000\\cdot10\\cdot0{,}1=1000$ ნ, მიმართულია ზევით — მოძრაობის მიმართულებით.<br><br>$A=F_Ah=1000\\cdot5=5000$ ჯ $=5$ კჯ.<br><br><strong>პასუხი:</strong> გ) $5$ კჯ",
    tags: [],
    area: "mechanics",
    topics: ["work","hydrostatics"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #2
  {
    question: "რა მუშაობა შეასრულა სიმძიმის ძალამ?",
    options: ["$-13{,}5$ კჯ", "$-8{,}5$ კჯ", "$-5$ კჯ", "$8{,}5$ კჯ", "$5$ კჯ"],
    correct: 0,
    solution: "სიმძიმის ძალა $mg=2700$ ნ მოძრაობის საწინააღმდეგოდაა: $A=-2700\\cdot5=-13{,}5$ კჯ.<br><br><strong>პასუხი:</strong> ა) $-13{,}5$ კჯ",
    tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #3
  {
    question: "რა სასარგებლო მუშაობა შეასრულა ამწემ ქვის ამოღებისას?",
    options: ["$13{,}5$ კჯ", "$-13{,}5$ კჯ", "$12$ კჯ", "$8{,}5$ კჯ", "$5$ კჯ"],
    correct: 3,
    solution: "თანაბარი მოძრაობისას ამწის ძალა $F=mg-F_A=2700-1000=1700$ ნ.<br><br>$A=Fh=1700\\cdot5=8500$ ჯ $=8{,}5$ კჯ.<br><br><strong>პასუხი:</strong> დ) $8{,}5$ კჯ",
    tags: [],
    area: "mechanics",
    topics: ["work","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #4
  {
    question: "რა სასარგებლო სიმძლავრე განავითარა ამწემ ქვის ამოღებისას?",
    options: ["$135$ ვტ", "$85$ ვტ", "$50$ ვტ", "$850$ ვტ", "$1350$ ვტ"],
    correct: 1,
    solution: "$P=Fv=1700\\cdot0{,}05=85$ ვტ.<br><br><strong>პასუხი:</strong> ბ) $85$ ვტ",
    tags: [],
    area: "mechanics",
    topics: ["power"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #5
  {
    question: "უძრავი ჭოჭონაქით $30$ კგ მასის ტვირთის $7$ მ სიმაღლეზე აწევისას შესრულდა $2{,}5$ კჯ მუშაობა. განსაზღვრეთ ჭოჭონაქის მ.ქ. კოეფიციენტი",
    options: ["$64\\%$", "$68\\%$", "$75\\%$", "$80\\%$", "$84\\%$"],
    correct: 4,
    solution: "სასარგებლო მუშაობა: $mgh=30\\cdot10\\cdot7=2100$ ჯ.<br><br>$\\eta=\\frac{2100}{2500}=0{,}84=84\\%$.<br><br><strong>პასუხი:</strong> ე) $84\\%$",
    tags: [],
    area: "mechanics",
    topics: ["machine-efficiency","pulley"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #6
  {
    image: "physics-quizzes/class-8/images/image11.webp",
    question: "სურათზე გამოსახული სისტემის წონასწორობისას, როცა ჭოჭონაქების მასა და ხახუნი უმნიშვნელოა, მაშინ:",
    options: ["$F = mg$", "$F = \\frac{mg}{2}$", "$F = 2mg$", "$F = \\frac{m}{2}$", "$F = \\frac{2mg}{3}$"],
    correct: 1,
    solution: "ტვირთი მოძრავ ჭოჭონაქზე კიდია, რომელსაც თოკის ორი ნაწილი იჭერს; უძრავი ჭოჭონაქი მხოლოდ ძალის მიმართულებას ცვლის.<br><br>$2F=mg$ ⇒ $F=\\frac{mg}{2}$.<br><br><strong>პასუხი:</strong> ბ) $F = \\frac{mg}{2}$",
    tags: [],
    area: "mechanics",
    topics: ["pulley"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #7
  {
    image: "physics-quizzes/class-8/images/image12.webp",
    question: "თუ ჭოჭონაქების მასები და ხახუნი უმნიშვნელოა და მოძრავი ჭოჭონაქის თანაბრად ქვევით მოძრაობით $0{,}4$ კგ მასის სხეულმა $60$ სმ გაიარა, მაშინ მოძრავი ჭოჭონაქის მიერ გავლილი მანძილი და მის ღერძზე მოქმედი ძალა არის",
    options: ["$120$ სმ და $8$ ნ", "$30$ სმ და $4$ ნ", "$60$ სმ და $8$ ნ", "$30$ სმ და $8$ ნ", "$120$ სმ და $4$ ნ"],
    correct: 3,
    solution: "სხეულზე მიბმული თოკის ბოლო $60$ სმ-ით ადის; მოძრავი ჭოჭონაქის ორ მხარეზე თოკი თანაბრად მოკლდება, ამიტომ ჭოჭონაქი $\\frac{60}{2}=30$ სმ-ით ჩადის.<br><br>თოკის დაჭიმულობა სხეულის წონაა: $T=0{,}4\\cdot10=4$ ნ (მოძრაობა თანაბარია).<br><br>ჭოჭონაქის ღერძზე მოქმედი ძალა $F=2T=8$ ნ.<br><br><strong>პასუხი:</strong> დ) $30$ სმ და $8$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["pulley"],
    grade: 8,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #8
  {
    taskCount: 2,
    task:"დახრილი სიბრტყის სიმაღლეა $0{,}2$ მ სიგრძე $1$ მ. სიბრტყის პარალელურად ზევით მიმართული $4$ ნ ძალის მოქმედებით ფუძიდან წვერომდე თანაბრად აასრიალეს $1{,}2$ კგ მასის ძელაკი. უპასუხეთ კითხვებს $8, 9$",
    question: "განსაზღვრეთ სიბრტყის მ.ქ. კოეფიციენტი",
    options: ["$40\\%$", "$50\\%$", "$60\\%$", "$64\\%$", "$68\\%$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $h=0{,}2$ მ, $l=1$ მ, $F=4$ ნ, $m=1{,}2$ კგ<br><strong>საძიებელია:</strong> $\\eta$<br><br>$\\eta=\\frac{mgh}{Fl}=\\frac{1{,}2\\cdot10\\cdot0{,}2}{4\\cdot1}=0{,}6=60\\%$.<br><br><strong>პასუხი:</strong> გ) $60\\%$",
    tags: [],
    area: "mechanics",
    topics: ["inclined-plane","machine-efficiency"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #9
  {
    question: "განსაზღვრეთ ასრიალებისას სხეულზე მოქმედი ხახუნის ძალის მოდული",
    options: ["$1{,}6$ ნ", "$2{,}4$ ნ", "$1{,}2$ ნ", "$0{,}8$ ნ", "$4$ ნ"],
    correct: 0,
    solution: "დახარჯული მუშაობის დანარჩენი ნაწილი ხახუნზე იხარჯება: $F_{ხ}l=Fl-mgh=4-2{,}4=1{,}6$ ჯ.<br><br>$F_{ხ}=\\frac{1{,}6}{1}=1{,}6$ ნ.<br><br><strong>პასუხი:</strong> ა) $1{,}6$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["inclined-plane","friction"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #10
  {
    taskCount: 2,
    task:"დინამომეტრზე დაკიდებული მსუბუქი ბერკეტი მასზე დაკიდებული $m_1$ და $m_2$ მასის ტვირთებით წონასწორობაშია. $m_2 = 400$გ. უპასუხეთ კითხვებს $10, 11$",
    image: "physics-quizzes/class-8/images/image13.webp",
    question: "განსაზღვრეთ $m_1$ მასა",
    options: ["$120$ გ", "$600$ გ", "$250$ გ", "$300$ გ", "$750$ გ"],
    correct: 3,
    solution: "ბერკეტი $8$ ტოლ ნაწილადაა დაყოფილი. დინამომეტრი მარცხენა ბოლოდან $4$ ნაწილზეა, $m_1$ — მარცხენა ბოლოში, $m_2$ — $7$-ე ნაწილის ბოლოს.<br><br>მხრები: $4$ და $3$ ნაწილი. $m_1\\cdot4=400\\cdot3$ ⇒ $m_1=300$ გ.<br><br><strong>პასუხი:</strong> დ) $300$ გ",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 8,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },

  // #11
  {
    image: "physics-quizzes/class-8/images/image13.webp",
    question: "განსაზღვრეთ დინამომეტრის ჩვენება",
    options: ["$7$ ნ", "$5{,}2$ ნ", "$10$ ნ", "$8$ ნ", "$6{,}5$ ნ"],
    correct: 0,
    solution: "მსუბუქ ბერკეტზე დინამომეტრი ორივე ტვირთს იჭერს: $F=(0{,}3+0{,}4)\\cdot10=7$ ნ.<br><br><strong>პასუხი:</strong> ა) $7$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["lever"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #12
  {
    taskCount: 2,
    task:"$m_1$ მასის ერთგვაროვანი ბერკეტი მასზე დაკიდებული $m_2 = 5$კგ და $m_3 = 2$კგ მასის ტვირთებით წონასწორობაშია. უპასუხეთ კითხვებს $12, 13$",
    image: "physics-quizzes/class-8/images/image14.webp",
    question: "განსაზღვრეთ ბერკეტის მასა $m_1$",
    options: ["$1$ კგ", "$3$ კგ", "$4{,}5$ კგ", "$5$ კგ", "$7{,}5$ კგ"],
    correct: 3,
    solution: "ბერკეტი $8$ ნაწილია, საყრდენი მარცხენა ბოლოდან $3$ ნაწილზე. $m_2$ მარცხენა ბოლოშია ($3$ ნაწილი), $m_3$ — მარჯვენაში ($5$ ნაწილი), ბერკეტის მასათა ცენტრი შუაშია ($1$ ნაწილით მარჯვნივ).<br><br>$m_2\\cdot3=m_1\\cdot1+m_3\\cdot5$ ⇒ $15=m_1+10$ ⇒ $m_1=5$ კგ.<br><br><strong>პასუხი:</strong> დ) $5$ კგ",
    tags: [],
    area: "mechanics",
    topics: ["lever","center-of-gravity"],
    grade: 8,
    difficulty: 2,
    type: ["compute","diagram"],
    method: ["torque-balance"],
    tagsReviewed: false
  },

  // #13
  {
    image: "physics-quizzes/class-8/images/image14.webp",
    question: "რა ძალით აწვება ბერკეტი საყრდენს",
    options: ["$80$ ნ", "$120$ ნ", "$100$ ნ", "$115$ ნ", "$145$ ნ"],
    correct: 1,
    solution: "საყრდენი მთელ სისტემას იჭერს: $N=(m_1+m_2+m_3)g=(5+5+2)\\cdot10=120$ ნ.<br><br><strong>პასუხი:</strong> ბ) $120$ ნ",
    tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #14
  {
    image: "physics-quizzes/class-8/images/image15.webp",
    question: "განსაზღვრეთ ჭოჭონაქების სისტემის მ.ქ. კოეფიციენტი, თუ პირველი ჭოჭონაქის მ.ქ. კოეფიციენტი არის $90\\%$, მეორის $80\\%$, მესამესი $75\\%$",
    options: ["$60{,}5\\%$", "$64\\%$", "$48\\%$", "$62{,}5\\%$", "$54\\%$"],
    correct: 4,
    solution: "თითოეული ჭოჭონაქი წინას მიერ გადაცემულ მუშაობას თავისი მ.ქ.კ.-ით ამცირებს.<br><br>$\\eta=0{,}9\\cdot0{,}8\\cdot0{,}75=0{,}54=54\\%$.<br><br><strong>პასუხი:</strong> ე) $54\\%$",
    tags: [],
    area: "mechanics",
    topics: ["pulley","machine-efficiency"],
    grade: 8,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },

  // #15
  {
    question: "წყლის ჯერ $0^\\circ C$-იდან $4^\\circ C$-მდე, შემდეგ $4^\\circ C$-იდან $8^\\circ C$-მდე გათბობისას წყლის სიმკვრივე",
    options: ["იზრდება, იზრდება", "მცირდება, იზრდება", "არ იცვლება, მცირდება", "იზრდება, მცირდება", "მცირდება, მცირდება"],
    correct: 3,
    solution: "წყალს უდიდესი სიმკვრივე $4^\\circ C$-ზე აქვს (წყლის ანომალია).<br><br>$0$-დან $4^\\circ C$-მდე წყალი იკუმშება — სიმკვრივე იზრდება; $4^\\circ C$-ის ზემოთ ფართოვდება — სიმკვრივე მცირდება.<br><br><strong>პასუხი:</strong> დ) იზრდება, მცირდება",
    tags: [],
    area: "thermal",
    topics: ["thermal-expansion"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // #16
  {
    warning:"ყველა პასუხი ჩათვლილია",
    question: "ძლიერი ყინვის დროს ფანჯრის მინის მოყინვისას მინის რომელი ნაწილი მოიყინება უფრო ადრე?",
    options: ["ზედა", "შუა", "ქვედა", "ერთნაირად", "ქვედა და ზედა"],
    correct: [0, 1, 2, 3, 4],
    solution: "ოთახში ცივ მინასთან გაცივებული ჰაერი ქვევით ეშვება (კონვექცია), ამიტომ მინის ქვედა ნაწილს ყველაზე ცივი ჰაერი ეხება და ჩვეულებრივ ის მოიყინება ადრე (გ).<br><br>თუმცა შედეგი ბევრ რამეზეა დამოკიდებული (ჩარჩოს სითბოგამტარობა, გამათბობლის მდებარეობა, ჰაერის ტენიანობა), ამიტომ ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად.<br><br><strong>პასუხი:</strong> ჩვეულებრივ ქვედა (გ) — ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად",
    tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },

  // #17
  {
    question: "გამოსახეთ კუთრი სითბოტევადობის ერთეული $SI$ სისტემის ძირითადი ერთეულებით",
    options: ["მ$^2 \\cdot$ წმ$^{-2} \\cdot K^{-1}$", "მ$^2 \\cdot $ წმ$^{-2}$", "მ$^2 \\cdot$ წმ $ \\cdot K^{-1}$", "კგ$ \\cdot $მ$^2 \\cdot$ წმ$^{-2}$", "კგ$^{-1} \\cdot $ წმ $ \\cdot K$"],
    correct: 0,
    solution: "$c=\\frac{Q}{m\\Delta t}$: $\\frac{\\text{ჯ}}{\\text{კგ}\\cdot K}=\\frac{\\text{კგ}\\cdot\\text{მ}^2\\cdot\\text{წმ}^{-2}}{\\text{კგ}\\cdot K}=$ მ$^2\\cdot$წმ$^{-2}\\cdot K^{-1}$.<br><br><strong>პასუხი:</strong> ა) მ$^2 \\cdot$ წმ$^{-2} \\cdot K^{-1}$",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },

  // #18
  {
    question: "ერთნაირი მასის და ტემპერატურის ტყვიის და სპილენძის სხეულები ერთი და იმავე სიმაღლიდან ჩამოვარდა. ჩათვალეთ რომ დაცემისას მათი მექანიკური ენერგია მთლიანად მათივე შინაგან ენერგიად გარდაიქმნა. მაშინ ტყვიის სხეულის ტემპერატურის ცვლილების შეფარდება სპილენძის სხეულის ტემპერატურის ცვლილებასთან იქნება",
    options: ["$\\frac{19}{7}$", "$\\frac{7}{19}$", "$\\frac{26}{7}$", "$\\frac{7}{26}$", "$\\frac{26}{19}$"],
    correct: 0,
    solution: "$mgh=cm\\Delta t$ ⇒ $\\Delta t=\\frac{gh}{c}$ — ტოლი სიმაღლისას $\\Delta t\\sim\\frac1c$.<br><br>$\\frac{\\Delta t_{ტ}}{\\Delta t_{ს}}=\\frac{380}{140}=\\frac{19}{7}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{19}{7}$",
    tags: [],
    area: "thermal",
    topics: ["mech-to-heat"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },

  // #19
  {
    question: "თუ ნავთქურაში $1{,}25$ ლ ნავთის დაწვისას $2{,}3 \\cdot 10^7$ ჯ სასარგებლო სითბო გამოიყო, მაშინ მისი მ.ქ. კოეფიციენტია",
    options: ["$6{,}25\\%$", "$25\\%$", "$46\\%$", "$62{,}5\\%$", "$50\\%$"],
    correct: 4,
    solution: "ნავთის მასა: $m=\\rho V=800\\cdot1{,}25\\cdot10^{-3}=1$ კგ, გამოყოფილი სითბო $Q=4{,}6\\cdot10^7$ ჯ.<br><br>$\\eta=\\frac{2{,}3\\cdot10^7}{4{,}6\\cdot10^7}=50\\%$.<br><br><strong>პასუხი:</strong> ე) $50\\%$",
    tags: [],
    area: "thermal",
    topics: ["combustion"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #20
  {
    question: "თუ $100$ გ ბუნებრივი აირის დაწვისას გამოყოფილი სითბო მთლიანად მიეწოდა $10^\\circ C$ ტემპერატურის და $50$ კჯ$/^\\circ C$ სითბოტევადობის წყალს, მაშინ წყლის საბოლოო ტემპერატურაა:",
    options: ["$50^\\circ C$", "$64^\\circ C$", "$44^\\circ C$", "$98^\\circ C$", "$88^\\circ C$"],
    correct: 3,
    solution: "$Q=qm=4{,}4\\cdot10^7\\cdot0{,}1=4{,}4\\cdot10^6$ ჯ.<br><br>$\\Delta t=\\frac{Q}{C}=\\frac{4{,}4\\cdot10^6}{5\\cdot10^4}=88^\\circ C$ ⇒ $t=10+88=98^\\circ C$.<br><br><strong>პასუხი:</strong> დ) $98^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["combustion","heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #21
  {
    question: "$20^\\circ C$ ტემპერატურის წყალში $100^\\circ C$ ტემპერატურის სპილენძის ბურთულას ჩაშვების შემდეგ დამყარდა $36^\\circ C$ ტემპერატურა. რა ტემპერატურა დამყარდება, თუ იმავე წყალში კიდევ $5$ ასეთივე $100^\\circ C$ ტემპერატურის ბურთულას ჩავუშვებთ? სითბოს დანაკარგს ნუ გაითვალისწინებთ",
    options: ["$68^\\circ C$", "$44^\\circ C$", "$55^\\circ C$", "$60^\\circ C$", "$52^\\circ C$"],
    correct: 0,
    solution: "აღვნიშნოთ წყლის სითბოტევადობა $C$, ბურთულისა $C_ბ$. პირველი ცდიდან: $C\\cdot16=C_ბ\\cdot64$ ⇒ $C=4C_ბ$.<br><br>მეორე ცდაში $36^\\circ C$-იანი წყალი და ბურთულა ($5C_ბ$) და $5$ ცხელი ბურთულა ($5C_ბ$): $5C_ბ(t-36)=5C_ბ(100-t)$.<br><br>$t=68^\\circ C$.<br><br><strong>პასუხი:</strong> ა) $68^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #22
  {
    question: "რა ტემპერატურა დამყარდება თუ $4$ კჯ$/^\\circ C$ სითბოტევადობის და $80^\\circ C$ ტემპერატურის ბურთულას ჩავუშვებთ $5$ კგ მასის და $30^\\circ C$ ტემპერატურის წყალში. სითბოს დანაკარგს ნუ გაითვალისწინებთ",
    options: ["$28^\\circ C$", "$32^\\circ C$", "$38^\\circ C$", "$44^\\circ C$", "$48^\\circ C$"],
    correct: 2,
    solution: "$4000(80-t)=4200\\cdot5\\cdot(t-30)$.<br><br>$320000+630000=25000t$ ⇒ $t=38^\\circ C$.<br><br><strong>პასუხი:</strong> გ) $38^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #23
  {
    warning:"ყველა პასუხი ჩათვლილია",
    question: "$140$ მ/წმ სიჩქარით მოძრავი ტყვია (ნივთიერებაც ტყვიაა) მოხვდა კედელს. რამდენი გრადუსით გაიზარდა ტყვიის ტემპერატურა, თუ კინეტიკური ენერგიის $50\\%$ ტყვიის შინაგან ენერგიად გარდაიქმნა?",
    options: ["$112^\\circ C$", "$140^\\circ C$", "$70^\\circ C$", "$210^\\circ C$", "$48^\\circ C$"],
    correct: [0, 1, 2, 3, 4],
    solution: "<strong>მოცემულია:</strong> $v=140$ მ/წმ, $\\eta=50\\%$, $c=140$ ჯ/(კგ·K)<br><strong>საძიებელია:</strong> $\\Delta t$<br><br>$0{,}5\\cdot\\frac{mv^2}{2}=cm\\Delta t$ ⇒ $\\Delta t=\\frac{0{,}5\\cdot140^2}{2\\cdot140}=35^\\circ C$.<br><br>ეს მნიშვნელობა ვარიანტებში არ არის, ამიტომ ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად.<br><br><strong>პასუხი:</strong> $35^\\circ C$ — ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად",
    tags: [],
    area: "thermal",
    topics: ["mech-to-heat"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #24
  {
    question: "რა სითბოს რაოდენობაა საჭირო $10$ გ მასის ტყვიის $20^\\circ C$-დან $120^\\circ C$-მდე გასათბობად?",
    options: ["$112$ ჯ", "$140$ ჯ", "$28$ ჯ", "$14$ კჯ", "$140$ კჯ"],
    correct: 1,
    solution: "$Q=cm\\Delta t=140\\cdot0{,}01\\cdot100=140$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $140$ ჯ",
    tags: [],
    area: "thermal",
    topics: ["heat-capacity"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },

  // #25
  {
    question: "თუ სითბოს დანაკარგი უმნიშვნელოა, მაშინ $4$ კგ $25^\\circ C$ ტემპერატურის და $1$ კგ $80^\\circ C$ ტემპერატურის წყლის შერევისას დამყარებული ტემპერატურაა:",
    options: ["$45^\\circ C$", "$30^\\circ C$", "$36^\\circ C$", "$40^\\circ C$", "$28^\\circ C$"],
    correct: 2,
    solution: "$4(t-25)=1\\cdot(80-t)$ ⇒ $5t=180$ ⇒ $t=36^\\circ C$.<br><br><strong>პასუხი:</strong> გ) $36^\\circ C$",
    tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  }

];
