const quizData = [
// Task 1
{intro:"ბენზინის თბოუნარიანობაა $46 \\cdot 10^6$ჯ/კგ <br><br> ბენზინის სიმკვრივეა $700$ კგ/მ$^3$",
  question: "ჰორიზონტალურ ზედაპირზე დადებულ სხეულზე ზედაპირის პარალელურად მოქმედი ურთიერთსაპირისპიროდ მიმართული $3\\text{ნ}$ და $4\\text{ნ}$ ძალების ტოლქმედის მოდულის მუშაობა $6\\text{მ}$ მანძილზე არის",
 options: ["$18\\text{ჯ}$", "$24\\text{ჯ}$", "$6\\text{ჯ}$", "$6\\text{ნ}$", "$24\\text{ნ}$"],
   correct: 2,
    solution: "<strong>მოცემულია:</strong> $F_1=3$ ნ, $F_2=4$ ნ (საპირისპიროდ), $s=6$ მ<br><strong>საძიებელია:</strong> $A$<br><br>საპირისპიროდ მიმართული ძალების ტოლქმედის მოდული მათი სხვაობაა: $R=4-3=1$ ნ.<br><br>$A=Rs=1\\cdot6=6$ ჯ.<br><br><strong>პასუხი:</strong> გ) $6\\text{ჯ}$",
  tags: [],
    area: "mechanics",
    topics: ["work","vector-ops"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 2
{
  question: "თუ ნავზე მოქმედი წყლის წინაღობის ძალა ნავის სიჩქარის პირდაპირპროპორციულია, მაშინ სიჩქარის ორჯერ გასადიდებლად ნავის სასარგებლო სიმძლავრე",
   options: ["ორჯერ უნდა გაიზარდოს", "ოთხჯერ უნდა გაიზარდოს", "არ უნდა შეიცვალოს", "ოთხჯერ უნდა შემცირდეს", "ორჯერ უნდა შემცირდეს"],
   correct: 1,
    solution: "თანაბარი მოძრაობისას წევის ძალა წინაღობის ძალას უდრის: $F=kv$.<br><br>სიმძლავრე $P=Fv=kv^2$ — სიჩქარის $2$-ჯერ გაზრდა სიმძლავრეს $4$-ჯერ ზრდის.<br><br><strong>პასუხი:</strong> ბ) ოთხჯერ უნდა გაიზარდოს",
  tags: [],
    area: "mechanics",
    topics: ["power","friction"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: ["ratio"],
    tagsReviewed: false
  },
// Task 3
{
  question: "ტბის ფსკერიდან სხეულის ამოტანისას წყლის პოტენციური ენერგია",
   options: ["იზრდება", "მცირდება", "არ იცვლება", "მხოლოდ ჩქარა ამოტანისას იზრდება", "მხოლოდ ჩქარა ამოტანისას მცირდება"],
   correct: 1,
    solution: "სხეულის ამოტანისას მის ადგილს ზემოდან ჩამოსული წყალი იკავებს: წყლის იგივე მოცულობა ზემოდან ქვემოთ ინაცვლებს.<br><br>ამიტომ წყლის სიმძიმის ცენტრი ეშვება და მისი პოტენციური ენერგია მცირდება.<br><br><strong>პასუხი:</strong> ბ) მცირდება",
  tags: [],
    area: "mechanics",
    topics: ["kinetic-potential","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 4
{
  question: "თუ $m$ მასის ძელაკი ბიძგის შედეგად იწყებს სრიალს ჰორიზონტალურ ზედაპირზე საწყისი $v_{0}$ სიჩქარით და გაჩერებამდე გადის $S$ მანძილს, მაშინ იმავე ნივთიერებისაგან დამზადებული $8m$ მასის სხეული $\\frac{v_{0}}{2}$ საწყისი სიჩქარით გაივლის:",
  options: ["$0{,}5S$ მანძილს", "$S$ მანძილს", "$0{,}25S$ მანძილს", "$4S$ მანძილს", "$2S$ მანძილს"],
    correct: 2,
    solution: "ხახუნის ძალა $\\mu mg$; კინეტიკური ენერგია ხახუნის მუშაობაზე იხარჯება: $\\frac{mv_0^2}{2}=\\mu mgS$ ⇒ $S=\\frac{v_0^2}{2\\mu g}$.<br><br>მანძილი მასაზე არ არის დამოკიდებული (ნივთიერება და ზედაპირი იგივეა, $\\mu$ იგივეა); სიჩქარის $2$-ჯერ შემცირება მანძილს $4$-ჯერ ამცირებს: $0{,}25S$.<br><br><strong>პასუხი:</strong> გ) $0{,}25S$ მანძილს",
  tags: [],
    area: "mechanics",
    topics: ["work-energy","friction"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
// Task 5
{
  question: "წრიულ ორბიტაზე მოძრაობისას დედამიწის ხელოვნურ თანამგზავრზე მოქმედი სიმძიმის ძალის მუშაობა",
  options: ["დადებითია", "უარყოფითია", "ნულია", "შეიძლება დადებით იყოს, შეიძლება უარყოფითი, შეიძლება ნული.", "ნახევარი პერიოდის განმავლობაში დადებითია, მეორე ნახევარში უარყოფითი."],
    correct: 2,
    solution: "წრიულ ორბიტაზე სიმძიმის ძალა ცენტრისკენაა მიმართული, სიჩქარე კი — მხების გასწვრივ: ძალა გადაადგილების მართობულია.<br><br>$A=Fs\\cos90^\\circ=0$.<br><br><strong>პასუხი:</strong> გ) ნულია",
  tags: [],
    area: "mechanics",
    topics: ["work"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 6
{
  question: "$0{,}5\\text{კგ}$ მასის სხეული აისროლეს ვერტიკალურად $20\\text{მ/წმ}$ სიჩქარით. თუ მოძრაობისას ჰაერის წინააღმდეგობის ძალების მიერ შესრულებული მუშაობის მოდული $36$ ჯოულია, მაშინ სხეული საწყის მდებარეობას დაუბრუნდება სიჩქარით რომლის მოდულია:",
   options: ["$20\\text{მ/წმ}$", "$16\\text{მ/წმ}$", "$12\\text{მ/წმ}$", "$10\\text{მ/წმ}$", "$8\\text{მ/წმ}$"],
   correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=0{,}5$ კგ, $v_0=20$ მ/წმ, $|A_{წ}|=36$ ჯ<br><strong>საძიებელია:</strong> $v$<br><br>საწყისი კინეტიკური ენერგია $E_0=\\frac{0{,}5\\cdot400}{2}=100$ ჯ. საწყის სიმაღლეზე პოტენციური ენერგია იგივეა, ამიტომ კინეტიკური ენერგია მხოლოდ წინააღმდეგობის მუშაობით მცირდება: $E=100-36=64$ ჯ.<br><br>$\\frac{0{,}5v^2}{2}=64$ ⇒ $v^2=256$ ⇒ $v=16$ მ/წმ.<br><br><strong>პასუხი:</strong> ბ) $16\\text{მ/წმ}$",
  tags: [],
    area: "mechanics",
    topics: ["energy-conservation","work-energy"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
// Task 7
{
  question: "უდიდესი სიმაღლე რომელსაც მიაღწევს $10\\text{მ/წმ}$ სიჩქარით შვეულად ასროლილი სხელი არის:",
   options: ["$5\\text{მ}$", "$7{,}5\\text{მ}$", "$10\\text{მ}$", "$15\\text{მ}$", "$20\\text{მ}$"],
   correct: 0,
    solution: "$\\frac{mv^2}{2}=mgh$ ⇒ $h=\\frac{v^2}{2g}=\\frac{100}{20}=5$ მ.<br><br><strong>პასუხი:</strong> ა) $5\\text{მ}$",
  tags: [],
    area: "mechanics",
    topics: ["energy-conservation"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["energy-conservation"],
    tagsReviewed: false
  },
// Task 8
{image: "physics-quizzes/class-8/images/image-18.webp",
  question: "დინამომეტრზე დაკიდებული მსუბუქი ბერკეტი წონასწორობაშია. როდესაც დინამომეტრის ჩვენება $10\\text{ნ}$-ია და მარცხენა სხეულის მასაა $0{,}2\\text{კგ}$, მაშინ მარჯვენა სხეულის მასაა",
    options: ["$0{,}6\\text{კგ}$", "$1\\text{კგ}$", "$0{,}2\\text{კგ}$", "$0{,}8\\text{კგ}$", "$0{,}4\\text{კგ}$"],
  correct: 3,
    solution: "დინამომეტრი მსუბუქ ბერკეტს ორივე სხეულის წონის ტოლი ძალით იჭერს: $(m_1+m_2)g=10$ ნ ⇒ $m_1+m_2=1$ კგ.<br><br>$m_2=1-0{,}2=0{,}8$ კგ.<br><br><strong>პასუხი:</strong> დ) $0{,}8\\text{კგ}$",
  tags: [],
    area: "mechanics",
    topics: ["lever","equilibrium"],
    grade: 8,
    difficulty: 1,
    type: ["diagram"],
    method: [],
    tagsReviewed: false
  },
// Task 9
{image: "physics-quizzes/class-8/images/image-19.webp",
  question: "როდესაც ბერკეტი გაწონასწორებულია ერთი და იმავე ნივთიერებების განსხვავებული მოცულობის ორი სხეულით, მაშინ სხეულების წყლით დაფარვისას ბერკეტის წონასწორობა",
  options: ["არ დაირღვევა", "$A$ სხეული ქვევით დაიწევს", "$A$ სხეული ზევით აიწევს", "დაირღვევა თუ არა ვერ ვიტყვით", "$A$ სხეული ზოგჯერ ზევით აიწევს, ზოგჯერ ქვევით დაიწევს."],
    correct: 0,
    solution: "ბერკეტის წონასწორობა: $m_Agl_A=m_Bgl_B$. სხეულები ერთი ნივთიერებისაა, ამიტომ $m=\\rho V$ და $\\rho V_Al_A=\\rho V_Bl_B$.<br><br>წყალში თითოეულს არქიმედეს ძალა $\\rho_წgV$ აკლდება, ანუ ყოველი სხეულის «ეფექტური წონა» ერთნაირი წილით, $\\left(1-\\frac{\\rho_წ}{\\rho}\\right)$-ჯერ მცირდება.<br><br>ორივე მომენტი ერთნაირად მცირდება — წონასწორობა არ დაირღვევა.<br><br><strong>პასუხი:</strong> ა) არ დაირღვევა",
  tags: [],
    area: "mechanics",
    topics: ["lever","hydrostatics"],
    grade: 8,
    difficulty: 2,
    type: ["diagram","conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 10
{
  question: "უძრავი ჭოჭონაქის გამოყენებით",
  options: ["ძალას ვიგებთ ორჯერ", "მანძილს ვიგებთ ორჯერ", "ვერც ძალას ვიგებთ, ვერც მანძილს", "ზოგჯერ ძალას ვიგებთ, ზოგჯერ მანძილს", "ვიგებთ მუშაობაში"],
   correct: 2,
    solution: "უძრავი ჭოჭონაქი მხოლოდ ძალის მიმართულებას ცვლის: ძალა ტვირთის წონის ტოლია და თოკის ბოლო იმდენივე მანძილს გადის, რამდენსაც ტვირთი.<br><br><strong>პასუხი:</strong> გ) ვერც ძალას ვიგებთ, ვერც მანძილს",
  tags: [],
    area: "mechanics",
    topics: ["pulley"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 11
{
  question: "მოძრავი ჭოჭონაქის გამოყენებით",
   options: ["ძალას ვიგებთ ორჯერ", "მანძილს ვიგებთ ორჯერ", "ვერც ძალას ვიგებთ, ვერც მანძილს", "ზოგჯერ ძალას ვიგებთ, ზოგჯერ მანძილს", "ვიგებთ მუშაობაში"],
    correct: [0, 1, 3],
    solution: "ჩვეულებრივ ტვირთს ჭოჭონაქის ღერძზე ჰკიდებენ და თოკის ბოლოს ქაჩავენ: ტვირთი თოკის ორ მონაკვეთზე კიდია — ძალაში ორჯერ ვიგებთ (ა), მანძილში კი ორჯერ ვაგებთ.<br><br>თუ ძალას ჭოჭონაქის ღერძზე მოვდებთ და ტვირთს თოკის ბოლოზე დავკიდებთ, პირიქით, მანძილში ვიგებთ ორჯერ (ბ). ე.ი. ზოგჯერ ძალას ვიგებთ, ზოგჯერ მანძილს (დ).<br><br>მუშაობაში არცერთი მექანიზმი არ გვაძლევს მოგებას. ოფიციალურად ჩაითვალა ა, ბ და დ.<br><br><strong>პასუხი:</strong> ა), ბ) და დ) ითვლება სწორად",
  tags: [],
    area: "mechanics",
    topics: ["pulley"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 12
{
  question: "როდესაც ხახუნი უმნიშვნელო არ არის, მაშინ $h$ სიმაღლისა და $l$ სიგრძის დახრილი სიბრტყეზე სხეულის თანაბრად ასრიალება შეიძლება",
    options: [
      "$\\frac{mg h}{l}$ ძალით",
      "$\\left(\\frac{mg h}{l}-F_{ხახ}\\right)$ ძალით",
      "$\\left(\\frac{mg h}{l}+F_{ხახ}\\right)$ ძალით",
      "ისეთივე ძალით, როგორითაც დახრილი სიბრტყის გამოყენების გარეშე",
      "$\\frac{mgl}{h}$ ძალით"
    ],
    correct: 2,
    solution: "სიბრტყის გასწვრივ ქვევით მოქმედებს სიმძიმის ძალის მდგენელი $mg\\sin\\alpha=\\frac{mgh}{l}$ და, ასრიალებისას, ხახუნის ძალა.<br><br>თანაბარი მოძრაობისთვის: $F=\\frac{mgh}{l}+F_{ხახ}$.<br><br><strong>პასუხი:</strong> გ) $\\left(\\frac{mg h}{l}+F_{ხახ}\\right)$ ძალით",
  tags: [],
    area: "mechanics",
    topics: ["inclined-plane","friction"],
    grade: 8,
    difficulty: 2,
    type: ["formula"],
    method: ["free-body"],
    tagsReviewed: false
  },
// Task 13
{
  question: "დახრილი სიბტყის სიმაღლე $0{,}2\\text{მ}$-ია, სიგრძე $80\\text{სმ}$. თუ სიბრტყის პარალელურად მიმართული $5{,}4\\text{ნ}$ ძალის მოქმედებით ფუძიდან წვერომდე თანბრად აიტანეს $1{,}2\\text{კგ}$ მასის სხეული, მაშინ სიბრტყის მქ კოეფიციენტია მიახლოებით:",
  options: ["$0{,}56\\%$", "$5{,}6\\%$", "$56\\%$", "$35{,}7\\%$", "$88{,}9\\%$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $h=0{,}2$ მ, $l=0{,}8$ მ, $F=5{,}4$ ნ, $m=1{,}2$ კგ<br><strong>საძიებელია:</strong> $\\eta$<br><br>სასარგებლო მუშაობა $A_ს=mgh=12\\cdot0{,}2=2{,}4$ ჯ; სრული $A=Fl=5{,}4\\cdot0{,}8=4{,}32$ ჯ.<br><br>$\\eta=\\frac{2{,}4}{4{,}32}\\approx0{,}556\\approx56\\%$.<br><br><strong>პასუხი:</strong> გ) $56\\%$",
  tags: [],
    area: "mechanics",
    topics: ["machine-efficiency","inclined-plane"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 14
{
  question: "კოცონთან ვთბებით",
   options: ["თბოგამტარობით", "კონვექციით", "გამოსხივებით", "სამივე ხერხით", "თბოგამტარობით და გამოსხივებით"],
   correct: 2,
    solution: "ჰაერი ცუდი თბოგამტარია, თბილი ჰაერი კი ზევით ადის (კონვექცია ჩვენამდე სითბოს გვერდით არ მოიტანს). კოცონის გვერდით სითბოს გამოსხივება გვაწვდის.<br><br><strong>პასუხი:</strong> გ) გამოსხივებით",
  tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 15
{
  question: "მზიან დღეს ზღვიდან ნაპირისკენ სუსტი ქარი - ბრიზი წარმოიქმნება",
   options: ["თბოგამტარობით", "კონვექციით", "გამოსხივებით", "სამივე ხერხით", "გამოსხივებით და კონვექციით"],
  correct: 1,
    solution: "დღისით ხმელეთი ზღვაზე სწრაფად თბება; ხმელეთზე გამთბარი ჰაერი ზევით ადის და მის ადგილს ზღვიდან ცივი ჰაერი იკავებს — ეს კონვექციაა.<br><br><strong>პასუხი:</strong> ბ) კონვექციით",
  tags: [],
    area: "thermal",
    topics: ["heat-transfer"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 16
{
  question: "დნობისას ნივთიერების შინაგანი ენერგია",
  options: ["იზრდება", "მცირდება", "არ იცვლება", "ზოგჯერ იზრდება, ზოგჯერ მცირდება", "შეუძლებელია დავადგინოთ"],
   correct: 0,
    solution: "დნობისას ნივთიერება სითბოს შთანთქავს, ტემპერატურა კი არ იცვლება — სითბო მოლეკულების ურთიერთქმედების ენერგიის გაზრდას ხმარდება. შინაგანი ენერგია იზრდება.<br><br><strong>პასუხი:</strong> ა) იზრდება",
  tags: [],
    area: "thermal",
    topics: ["melting"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 17
{
  question: "თუ რადიატორში შემავალ ორთქლს და მისგან გამოსულ წყალს ერთი და იგივე ტემპერატურა აქვს, მაშინ ოთახი:",
   options: ["არ თბება", "თბება", "ცივდება", "ზოგჯერ თბება, ზოგჯერ ცივდება", "თბება თუ არა, ვერ დავადგენთ"],
    correct: 1,
    solution: "ორთქლი რადიატორში კონდენსირდება და ამ დროს $Q=Lm$ სითბოს გამოყოფს, ტემპერატურის შეცვლის გარეშეც. ეს სითბო ოთახს გადაეცემა — ოთახი თბება.<br><br><strong>პასუხი:</strong> ბ) თბება",
  tags: [],
    area: "thermal",
    topics: ["vaporization"],
    grade: 8,
    difficulty: 2,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 18
{
  question: "ორთქლადქცევის კუთრი სითბო $\\text{SI}$-ს ერთეულებით გამოისახება",
    options: [
      "$\\frac{ჯ}{კგ}$",
      "$\\frac{ნ\\cdot მ}{კგ}$",
      "$\\frac{მ^2}{წმ^2}$",
      "$\\frac{კგ\\cdot მ^2}{წმ^2}$",
      "$\\frac{მ}{წმ^2}$"
    ],
   correct: [0, 1, 2],
    solution: "$L=\\frac Qm$ ⇒ $\\frac{ჯ}{კგ}$.<br><br>$1$ ჯ $=1$ ნ·მ ⇒ $\\frac{ჯ}{კგ}=\\frac{ნ\\cdot მ}{კგ}$, და $1$ ნ $=1$ კგ·მ/წმ$^2$ ⇒ $\\frac{ნ\\cdot მ}{კგ}=\\frac{მ^2}{წმ^2}$.<br><br>ა, ბ და გ ერთი და იგივე ერთეულია, ამიტომ სამივე სწორია.<br><br><strong>პასუხი:</strong> ა), ბ) და გ) ითვლება სწორად",
  tags: [],
    area: "thermal",
    topics: ["vaporization"],
    grade: 8,
    difficulty: 1,
    type: ["formula"],
    method: ["dimensional"],
    tagsReviewed: false
  },
// Task 19
{
  question: "$10\\text{კგ}$ მასის ყინულის დნობის კუთრი სითბო და $1\\text{გ}$ მასის ყინულის დნობის კუთრი სითბო",
   options: ["ერთმანეთის ტოლია", "$10\\text{კგ}$-ის მეტია", "$1\\text{გ}$-ის მეტია", "$10\\text{კგ}$-ის $10$-ჯერ მეტია", "$10\\text{კგ}$-ის $10000$-ჯერ მეტია"],
   correct: 0,
    solution: "დნობის კუთრი სითბო ნივთიერების მახასიათებელია (სითბო $1$ კგ-ზე), ის მასაზე არ არის დამოკიდებული.<br><br><strong>პასუხი:</strong> ა) ერთმანეთის ტოლია",
  tags: [],
    area: "thermal",
    topics: ["melting"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
// Task 20
{
  question: "$4\\text{კგ}$ $20^{\\circ}\\text{C}$ ტემპერატურისა და $5\\text{კგ}$ $65^{\\circ}\\text{C}$ ტემპერატურის წყალის შერევისას დამყარებული ტემპერატურაა",
  options: ["$15^{\\circ}\\text{C}$", "$30^{\\circ}\\text{C}$", "$45^{\\circ}\\text{C}$", "$50^{\\circ}\\text{C}$", "$60^{\\circ}\\text{C}$"],
  correct: 2,
    solution: "სითბური ბალანსი: $4(t-20)=5(65-t)$ ⇒ $9t=405$ ⇒ $t=45^\\circ$C.<br><br><strong>პასუხი:</strong> გ) $45^{\\circ}\\text{C}$",
  tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 21
{
  question: "თუ სითბური ძრავას მქ კოეფიციენტი $40\\%$-ია, მაშინ მის მიერ გამახურებლიდან მიღებული სითბოს რაოდენობა მაცივარზე გადაცემულ სითბოს რაოდენობაზე მეტია",
    options: ["$1{,}67$-ჯერ", "$2{,}7$-ჯერ", "$1{,}32$-ჯერ", "$1{,}9$-ჯერ", "$3{,}22$-ჯერ"],
   correct: [0, 1, 2, 3, 4],
    solution: "$\\eta=1-\\frac{Q_2}{Q_1}=0{,}4$ ⇒ $\\frac{Q_2}{Q_1}=0{,}6$ ⇒ $\\frac{Q_1}{Q_2}=\\frac1{0{,}6}\\approx1{,}67$ (ა).<br><br>ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად.<br><br><strong>პასუხი:</strong> $1{,}67$-ჯერ (ა) — ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად",
  tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 22
{
  question: "როდესაც შიგაწვის ძრავა $27{,}6\\text{მგჯ}$ მუშაობას ასრულებს და მოიხმარს $3\\text{ლ}$ ბენზინს, მაშინ მისი მქ კოეფიციენტია მიახლოებით",
 options: ["$20\\%$", "$25\\%$", "$30\\%$", "$40\\%$", "$50\\%$"],
    correct: [0, 1, 2, 3, 4],
    solution: "<strong>მოცემულია:</strong> $A=27{,}6\\cdot10^6$ ჯ, $V=3\\cdot10^{-3}$ მ$^3$, $\\rho=700$ კგ/მ$^3$<br><strong>საძიებელია:</strong> $\\eta$<br><br>ბენზინის მასა $m=\\rho V=2{,}1$ კგ. $\\eta=\\frac{A}{qm}$.<br><br>$q=46\\cdot10^6$ ჯ/კგ-ით $Q=96{,}6\\cdot10^6$ ჯ და $\\eta\\approx29\\%$; $q=44\\cdot10^6$ ჯ/კგ-ით $Q=92{,}4\\cdot10^6$ ჯ და $\\eta\\approx30\\%$.<br><br>პასუხი დამოკიდებულია ბენზინის კუთრი წვის სითბოს მნიშვნელობაზე, რომელიც პირობაში არ არის მოცემული, ამიტომ ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად.<br><br><strong>პასუხი:</strong> $\\approx30\\%$ (გ) — ოფიციალურად ყველა პასუხი (ა–ე) ჩაითვალა სწორად",
  tags: [],
    area: "thermal",
    topics: ["combustion","heat-engines"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 23
{
  question: "საწვავის წვის კუთრი სითბო $4\\cdot10^{7}\\text{ჯ/კგ}$-ია. თუ $100\\text{გ}$ ასეთი საწვავის დაწვისას გამოყოფილი სითბო მთლიანად მიეწოდება $10^{\\circ}\\text{C}$ ტემპერატურისა და $50\\text{კჯ}/^{\\circ}\\text{C}$ სითბოტევადობის წყალს, მაშინ წყლის საბოლოო ტემპერატურაა",
  options: ["$30^{\\circ}\\text{C}$", "$40^{\\circ}\\text{C}$", "$50^{\\circ}\\text{C}$", "$80^{\\circ}\\text{C}$", "$90^{\\circ}\\text{C}$"],
  correct: 4,
    solution: "$Q=qm=4\\cdot10^7\\cdot0{,}1=4\\cdot10^6$ ჯ.<br><br>$\\Delta t=\\frac{Q}{C}=\\frac{4\\cdot10^6}{5\\cdot10^4}=80^\\circ$C ⇒ $t=10+80=90^\\circ$C.<br><br><strong>პასუხი:</strong> ე) $90^{\\circ}\\text{C}$",
  tags: [],
    area: "thermal",
    topics: ["combustion","heat-capacity"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 24
{
  question: "როდესაც $10^{\\circ}\\text{C}$ ტემპერატურისა და $48\\text{კჯ}/^{\\circ}\\text{C}$ სითბოტევადობის წყალი ჩაასხეს $110^{\\circ}\\text{C}$ ტემპერატურისა და $2\\text{კჯ}/^{\\circ}\\text{C}$ სითბოტევადობის ლითონის ჭურჭელში, დამყარდა ტემპერატურა",
  options: ["$14^{\\circ}\\text{C}$", "$22^{\\circ}\\text{C}$", "$24^{\\circ}\\text{C}$", "$60^{\\circ}\\text{C}$", "$72^{\\circ}\\text{C}$"],
  correct: 0,
    solution: "$48(t-10)=2(110-t)$ ⇒ $50t=700$ ⇒ $t=14^\\circ$C.<br><br><strong>პასუხი:</strong> ა) $14^{\\circ}\\text{C}$",
  tags: [],
    area: "thermal",
    topics: ["heat-balance"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
// Task 25
{
  question: "ნედლი შეშის დაწვისას გამოყოფილი სითბოს რაოდენობა, იმავე ჯიშის და მასის ხმელი შეშის დაწვისას გამოყოფილ სითბოს რაოდენობაზე",
  options: ["მეტია", "ნაკლებია", "ტოლია", "ზოგჯერ მეტია, ზოგჯერ ნაკლები", "ზოგჯერ მეტია, ზოგჯერ ტოლი"],
  correct: 1,
    solution: "იმავე მასის ნედლ შეშაში წვადი ნივთიერება ნაკლებია (მასის ნაწილი წყალია), თან სითბოს ნაწილი ამ წყლის გაცხელებასა და აორთქლებას ხმარდება. ამიტომ ნედლი შეშა ნაკლებ სითბოს გამოყოფს.<br><br><strong>პასუხი:</strong> ბ) ნაკლებია",
  tags: [],
    area: "thermal",
    topics: ["combustion"],
    grade: 8,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  }
];