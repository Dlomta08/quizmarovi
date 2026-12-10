const quizData = [
  // 1
  {
    intro: "მუდმივების მიახლოებითი მნიშვნელობები: ავოგადროს რიცხვი $N_A = 6{,}02 \\cdot 10^{23}$ მოლი$^{-1}$; აირის უნივერსალური მუდმივა $R = 8{,}31$ ჯ/(მოლი·K); ბოლცმანის მუდმივა $k = 1{,}38 \\cdot 10^{-23}$ ჯ/K; ნორმალური ატმოსფერული წნევა $P_0 = 10^5$ პა; $\\pi^2 = g = 10$; $[R] = 8{,}31$.",
    question: "რამდენ საათში აორთქლდება ქარიან ამინდში გუბურადან $1{,}62$ კგ წყალი, თუ ყოველ წამში მის ზედაპირს $3{,}01 \\cdot 10^{21}$ ცალი მოლეკულა ტოვებს? წყლის მოლური მასა $18$ გ/მოლი-ა.",
    options: ["$5$", "$3$", "$2$", "$6$", "$2{,}5$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $m=1{,}62$ კგ, $M=18$ გ/მოლი, $3{,}01\\cdot10^{21}$ მოლეკულა/წმ<br><strong>საძიებელია:</strong> $t$<br><br>$N=\\frac{m}{M}N_A=\\frac{1620}{18}\\cdot6{,}02\\cdot10^{23}=90\\cdot6{,}02\\cdot10^{23}$.<br><br>$t=\\frac{N}{3{,}01\\cdot10^{21}}=90\\cdot200=18000$ წმ $=5$ სთ.<br><br><strong>პასუხი:</strong> ა) $5$",
    tags: [],
    area: "thermal",
    topics: ["mkt-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "რამდენი კუბური მეტრი მოცულობის ჭურჭელში უნდა მივათავსოთ $5$ კგ აირი, რომ მისი მოლეკულების $600$ მ/წმ საშუალო კვადრატული სიჩქარით მოძრაობის შემთხვევაში კედლებზე $200$ კპა წნევა განვითარდეს?",
    options: ["$5$", "$3$", "$2$", "$6$", "$2{,}5$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=5$ კგ, $v_{\\text{კვ}}=600$ მ/წმ, $P=200$ კპა<br><strong>საძიებელია:</strong> $V$<br><br>$P=\\frac13\\rho v^2=\\frac{mv^2}{3V}$: $V=\\frac{5\\cdot360000}{3\\cdot200000}=3$ მ$^3$.<br><br><strong>პასუხი:</strong> ბ) $3$",
    tags: [],
    area: "thermal",
    topics: ["mkt-equation"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "$23$ ლ მოცულობის ჭურჭელში მოთავსებულია $100$ K ტემპერატურის იდეალური აირი. რამდენი კილოპასკალის ტოლია აირის წნევა, თუ მასში მოლეკულების რაოდენობა $4 \\cdot 10^{24}$-ია?",
    options: ["$5$", "$30$", "$240$", "$250$", "$24$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $V=23$ ლ, $T=100$ K, $N=4\\cdot10^{24}$<br><strong>საძიებელია:</strong> $P$<br><br>$P=nkT=\\frac{NkT}{V}=\\frac{4\\cdot10^{24}\\cdot1{,}38\\cdot10^{-23}\\cdot100}{0{,}023}=2{,}4\\cdot10^5$ პა $=240$ კპა.<br><br><strong>პასუხი:</strong> გ) $240$",
    tags: [],
    area: "thermal",
    topics: ["mkt-equation","gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 4
  {
    question: "როდესაც იდეალური აირის მოცულობა გაზარდეს $20\\%$-ით და ტემპერატურა შეამცირეს $25$ K-ით, წნევა $25\\%$-ით შემცირდა. რამდენი კელვინის ტოლი ყოფილა აირის საწყისი ტემპერატურა?",
    options: ["$300$", "$400$", "$240$", "$250$", "$200$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $V_2=1{,}2V$, $T_2=T-25$, $P_2=0{,}75P$<br><strong>საძიებელია:</strong> $T$<br><br>$\\frac{PV}{T}=\\text{const}$: $\\frac{0{,}75\\cdot1{,}2}{T-25}=\\frac1T$, $0{,}9T=T-25$, $T=250$ K.<br><br><strong>პასუხი:</strong> დ) $250$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "როდესაც დახშულ ჭურჭელში მოთავსებული აირის ტემპერატურა $45^\\circ$C-ით შეამცირეს, წნევა $15\\%$-ით შემცირდა. რამდენი კელვინის ტოლი ყოფილა აირის საწყისი ტემპერატურა?",
    options: ["$300$", "$400$", "$240$", "$250$", "$200$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $V=\\text{const}$, $\\Delta T=-45$ K, $P_2=0{,}85P$<br><strong>საძიებელია:</strong> $T$<br><br>იზოქორა: $\\frac{T-45}{T}=0{,}85$, $0{,}15T=45$, $T=300$ K.<br><br><strong>პასუხი:</strong> ა) $300$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    question: "ცილინდრული ფორმის ჭურჭელში თავისუფალი უწონო გლუვი დგუშით ჩაკეტილია $27^\\circ$C ტემპერატურის აირი. დგუში ფსკერიდან დაშორებულია $40$ სმ-ით. აირის ტემპერატურა გაზარდეს $30^\\circ$C-ით. რამდენი სანტიმეტრით აიწევს დგუში? ჭურჭელი და დგუში თბოგაუმტარია, ჭურჭლის გარეთ ჰაერის წნევა მუდმივია.",
    options: ["$5$", "$3$", "$2$", "$20$", "$4$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $T_1=300$ K, $h=40$ სმ, $\\Delta T=30$ K, $P=\\text{const}$<br><strong>საძიებელია:</strong> $\\Delta h$<br><br>იზობარა: $h\\sim T$. $h_2=40\\cdot\\frac{330}{300}=44$ სმ, $\\Delta h=4$ სმ.<br><br><strong>პასუხი:</strong> ე) $4$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 7
  {
    question: "ორი ჭურჭლიდან პირველის მოცულობა ორჯერ მეტია მეორისაზე. პირველში მოთავსებულია $180$ კპა წნევის აირი, მეორეში კი — $240$ კპა წნევის იგივე ტემპერატურის სხვა აირი. ჭურჭლები წვრილი მილით შეაერთეს. რამდენი კილოპასკალის ტოლი წნევა დამყარდება ჭურჭლებში? აირების ტემპერატურა არ იცვლება.",
    options: ["$180$", "$40$", "$240$", "$200$", "$300$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $V_1=2V$, $P_1=180$ კპა; $V_2=V$, $P_2=240$ კპა<br><strong>საძიებელია:</strong> $P$<br><br>იზოთერმულად თითოეული აირი მთელ $3V$-ს ავსებს (დალტონის კანონი): $P=\\frac{180\\cdot2V+240\\cdot V}{3V}=200$ კპა.<br><br><strong>პასუხი:</strong> დ) $200$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$6$ ლ მოცულობის ბალონში $17^\\circ$C ტემპერატურის ჰაერი $277$ კპა წნევის ქვეშ იმყოფება. ჰაერი ჩათვალეთ იდეალურ აირად $29$ გ/მოლი მოლური მასით და გამოთვალეთ, თუ რამდენი გრამის ტოლია მისი მასა.",
    options: ["$3$", "$30$", "$20$", "$2$", "$200$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $V=6$ ლ, $T=290$ K, $P=277$ კპა, $M=29$ გ/მოლი<br><strong>საძიებელია:</strong> $m$<br><br>$m=\\frac{PVM}{RT}=\\frac{277000\\cdot0{,}006\\cdot0{,}029}{8{,}31\\cdot290}=0{,}02$ კგ $=20$ გ.<br><br><strong>პასუხი:</strong> გ) $20$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    question: "ბალონში $27^\\circ$C ტემპერატურის $27$ კგ მასის ბუნებრივი აირია მაღალი წნევის ქვეშ. სწრაფი გაჟონვის გამო მასში წნევა $20\\%$-ით შემცირდა და ტემპერატურა კი <strong>მინუს $3^\\circ$C</strong>-მდე დავარდა. ბუნებრივი აირი იდეალურად მიიჩნიეთ და დაადგინეთ, თუ რამდენი კილოგრამია გაჟონილი აირის მასა.",
    options: ["$3$", "$30$", "$0{,}3$", "$20$", "$2$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $m_1=27$ კგ, $T_1=300$ K, $P_2=0{,}8P_1$, $T_2=270$ K<br><strong>საძიებელია:</strong> $\\Delta m$<br><br>ერთ მოცულობაში $m\\sim\\frac PT$: $\\frac{m_2}{m_1}=0{,}8\\cdot\\frac{300}{270}=\\frac89$.<br><br>$m_2=24$ კგ, გაჟონა $3$ კგ.<br><br><strong>პასუხი:</strong> ა) $3$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 10
  {
    image: "physics-quizzes/class-11/images/2025-26-q3-1.webp",
    question: "სურ. 1-ზე წარმოდგენილია ცვლადი დენის $i(t)$ შესაბამისობის დიაგრამა. როგორც დადებითი, ასევე უარყოფითი დენის ძალების შესაბამისი დიაგრამები სინუსოიდას ნახევრებია. რამდენი მილიამპერის ტოლია ასეთი დენის ეფექტური მნიშვნელობა დიდი დროის განმავლობაში, თუ $I_0 = 240$ მა ($t \\gg T_0$)?",
    options: ["$200$", "$240$", "$240\\sqrt{2}$", "$240/\\sqrt{2}$", "$120$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> ნახევარსინუსოიდები: $+2I_0$ ($T_0$ ხანგრძლივობით), $-I_0$ ($2T_0$), $I_0=240$ მა<br><strong>საძიებელია:</strong> $I_{\\text{ეფ}}$<br><br>პერიოდი $3T_0$. ნახევარსინუსოიდის $\\int i^2dt=\\frac{A^2\\tau}{2}$.<br><br>$\\overline{i^2}=\\frac{\\frac{4I_0^2T_0}{2}+\\frac{I_0^2\\cdot2T_0}{2}}{3T_0}=\\frac{2I_0^2+I_0^2}{3}=I_0^2$.<br><br>$I_{\\text{ეფ}}=I_0=240$ მა.<br><br><strong>პასუხი:</strong> ბ) $240$",
    tags: [],
    area: "oscillations",
    topics: ["ac-power"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "ნივთიერი წერტილი ასრულებს რხევებს $X$ ღერძის გასწვრივ $x = \\cos(\\pi t)$ კანონით ($x$ და $t$ წარმოდგენილია SI-ში). რამდენი მ/წმ$^2$-ის ტოლია წერტილის აჩქარება $t = 8/3$ წამის მომენტში?",
    options: ["$5$", "$0{,}5$", "$\\sqrt{3}$", "$2\\sqrt{3}$", "$\\sqrt{3}\\,\\pi$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $x=\\cos(\\pi t)$, $t=\\frac83$ წმ, $\\pi^2=10$<br><strong>საძიებელია:</strong> $a$<br><br>$a=-\\pi^2\\cos(\\pi t)$. $\\cos\\frac{8\\pi}{3}=\\cos\\frac{2\\pi}{3}=-\\frac12$.<br><br>$a=\\frac{\\pi^2}{2}=5$ მ/წმ$^2$.<br><br><strong>პასუხი:</strong> ა) $5$",
    tags: [],
    area: "oscillations",
    topics: ["osc-basics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    question: "$k$ სიხისტის ზამბარაზე $9$ კგ და $4$ კგ ტვირთების ცალ-ცალკე მიმაგრებისას, მასში აღძრული თავისუფალი რხევის პერიოდებს შორის განსხვავება $0{,}2$ წამია. რამდენი ნ/სმ-ის ტოლია ზამბარის სიხისტე?",
    options: ["$5$", "$1$", "$8$", "$10$", "$100$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $m_1=9$ კგ, $m_2=4$ კგ, $\\Delta T=0{,}2$ წმ, $\\pi^2=10$<br><strong>საძიებელია:</strong> $k$<br><br>$T=2\\pi\\sqrt{\\frac mk}$: $\\Delta T=\\frac{2\\pi}{\\sqrt k}(3-2)=0{,}2$, $\\sqrt k=10\\pi$.<br><br>$k=100\\pi^2=1000$ ნ/მ $=10$ ნ/სმ.<br><br><strong>პასუხი:</strong> დ) $10$",
    tags: [],
    area: "oscillations",
    topics: ["spring-pendulum"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "ლაბორატორიულ პირობებში $2$ კგ ორატომიანი აზოტი მუდმივი წნევის ქვეშ გააცხელეს $22^\\circ$C-დან $72^\\circ$C ტემპერატურამდე. გაზომვებმა აჩვენა, რომ ამ დროს აირმა $13000[R]$ ჯ სითბო მოიხმარა. ამ მონაცემებით დაადგინეთ, თუ რამდენი $\\%$-ით აღემატება ლაბორატორიულად გაზომილი აზოტის კუთრი სითბოტევადობა (მუდმივი წნევისას) თეორიულად დადგენილი ორატომიანი აზოტის $c_p$ კუთრ სითბოტევადობას. აზოტის მოლური მასა $28$ გ/მოლია.",
    options: ["$10$", "$4$", "$3$", "$2$", "$5$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $m=2$ კგ, $\\Delta T=50$ K, $Q=13000R$ ჯ, $M=28$ გ/მოლი<br><strong>საძიებელია:</strong> სხვაობა %-ში<br><br>ორატომიანი აირისთვის თეორიულად $C_p=\\frac72R$ (მოლზე). $\\nu=\\frac{2000}{28}$ მოლი.<br><br>$Q_{\\text{თ}}=\\nu\\cdot\\frac72R\\cdot50=\\frac{2000}{28}\\cdot175R=12500R$.<br><br>$\\frac{13000}{12500}=1{,}04$ — გაზომილი $4\\%$-ით მეტია.<br><br><strong>პასუხი:</strong> ბ) $4$",
    tags: [],
    area: "thermal",
    topics: ["gas-heat-capacity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 14
  {
    question: "იდეალური აირი პირველი მდგომარეობიდან მეორეში გადავიდა ისე, რომ მუდმივი დარჩა ნამრავლი: $P^2V^3 = \\mathrm{const}$. განსაზღვრეთ $P_2/P_1$ შეფარდების მნიშვნელობა, თუ $T_2/T_1 = 4$.",
    options: ["$1/64$", "$4$", "$8$", "$1/16$", "$64$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $P^2V^3=\\text{const}$, $\\frac{T_2}{T_1}=4$<br><strong>საძიებელია:</strong> $\\frac{P_2}{P_1}$<br><br>$V\\sim P^{-2/3}$, ამიტომ $T\\sim PV\\sim P^{1/3}$.<br><br>$\\frac{P_2}{P_1}=\\left(\\frac{T_2}{T_1}\\right)^3=64$.<br><br><strong>პასუხი:</strong> ე) $64$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    image: "physics-quizzes/class-11/images/2025-26-q3-2.webp",
    question: "სურ. 2-ზე ნაჩვენები იდეალური აირის $A$ მდგომარეობიდან $C$ მდგომარეობაში გადასვლის ამსახველი $ABC$ წირი სიმეტრიულია $B$ წერტილის მიმართ. რამდენი ჯოულის ტოლია აირის მიერ შესრულებული მუშაობა, თუ $P_0 = 100$ კპა და $V_0 = 1$ ლ?",
    options: ["$4$", "$40$", "$400$", "$600$", "$500$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $A(V_0;P_0)$, $B(2V_0;2P_0)$, $C(3V_0;3P_0)$, წირი სიმეტრიულია $B$-ს მიმართ<br><strong>საძიებელია:</strong> $A$<br><br>მუშაობა წირის ქვეშ ფართობია. $B$-ს მიმართ სიმეტრიის გამო წირის „ამობურცული“ და „ჩაზნექილი“ ნაწილები ერთმანეთს აბალანსებს: ფართობი ისეთივეა, როგორც $A$–$C$ მონაკვეთის ქვეშ.<br><br>$A=2P_0\\cdot2V_0=4P_0V_0=4\\cdot10^5\\cdot10^{-3}=400$ ჯ.<br><br><strong>პასუხი:</strong> გ) $400$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 1,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 16
  {
    question: "ჰორიზონტალურ ცილინდრულ ჭურჭელში მყოფი $2$ ლ მოცულობისა და $7^\\circ$C ტემპერატურის იდეალური აირი ატმოსფერული ჰაერიდან გამოყოფილია დგუშით, რომელსაც ხახუნის გარეშე შეუძლია მოძრაობა. აირი გააცხელეს $70^\\circ$C-ით. რამდენი ჯოული მუშაობა შეასრულა აირმა? ატმოსფერული წნევა ნორმალურია.",
    options: ["$5$", "$50$", "$500$", "$400$", "$25$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $V=2$ ლ, $T=280$ K, $\\Delta T=70$ K, $P_0=10^5$ პა<br><strong>საძიებელია:</strong> $A$<br><br>იზობარა: $\\Delta V=V\\frac{\\Delta T}{T}=2\\cdot\\frac{70}{280}=0{,}5$ ლ.<br><br>$A=P\\Delta V=10^5\\cdot0{,}5\\cdot10^{-3}=50$ ჯ.<br><br><strong>პასუხი:</strong> ბ) $50$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work","gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "ჭურჭელში მოთავსებული $m$ მასის $0^\\circ$C ტემპერატურის ორატომიანი ჟანგბადი (მოლური მასაა $32$ გ/მოლი) იზობარულად გააცხელეს $40^\\circ$C-მდე. ამ დროს აირმა $83{,}1$ კჯ მუშაობა შეასრულა. დაადგინეთ, რამდენი კილოგრამია $m$-ის მნიშვნელობა.",
    options: ["$4$", "$3$", "$0{,}8$", "$8$", "$16$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\Delta T=40$ K, $A=83{,}1$ კჯ, $M=32$ გ/მოლი<br><strong>საძიებელია:</strong> $m$<br><br>იზობარა: $A=\\nu R\\Delta T$, $\\nu=\\frac{83100}{8{,}31\\cdot40}=250$ მოლი.<br><br>$m=250\\cdot0{,}032=8$ კგ.<br><br><strong>პასუხი:</strong> დ) $8$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    image: "physics-quizzes/class-11/images/2025-26-q3-3.webp",
    question: "$1$ სმ$^2$ განივკვეთის U-ს მაგვარ მილში, რომლის ერთი ბოლო დახშულია, ჩასხმულია ვერცხლისწყალი, რომლის დონეებს შორის სხვაობა $6$ სმ-ია, ჰაერის სვეტის სიმაღლე დახშულ მუხლში კი — $19$ სმ (სურ. 3). რამდენი კუბური სანტიმეტრი მოცულობის ვერცხლისწყალი უნდა დავუმატოთ თავისუფალ მუხლში, რათა სითხის დონეები გათანაბრდეს? ატმოსფერული წნევა $760$ მმ ვწყ. სვ-ის ტოლია, ტემპერატურა კი მუდმივი.",
    options: ["$2$", "$8$", "$4$", "$10$", "$9$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $S=1$ სმ$^2$, $\\Delta h=6$ სმ, $\\ell=19$ სმ, $P_0=760$ მმ<br><strong>საძიებელია:</strong> $\\Delta V$<br><br>ნახაზზე დახშულ მუხლში ვერცხლისწყლის დონე $6$ სმ-ით მაღლაა, ამიტომ ჰაერის წნევა $760-60=700$ მმ ვწყ. სვ.<br><br>დონეების გათანაბრებისას ჰაერის წნევა $760$ მმ ხდება: $700\\cdot19=760\\ell'$, $\\ell'=17{,}5$ სმ. დახშულ მუხლში დონე $1{,}5$ სმ-ით აიწევს.<br><br>თავისუფალ მუხლში დონე უნდა აიწიოს $6+1{,}5=7{,}5$ სმ-ით. ჯამში უნდა დავამატოთ $(1{,}5+7{,}5)\\cdot1=9$ სმ$^3$.<br><br><strong>პასუხი:</strong> ე) $9$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws","hydrostatics"],
    grade: 11,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "რამდენი კილოჯოულის ტოლია აირზე გადაცემული ჯამური სითბოს რაოდენობა, თუ მასზე გარე ძალების მიერ შესრულებული მუშაობა $1{,}5$ კჯ-ია, ხოლო შინაგანი ენერგიის ცვლილება კი $4{,}5$ კჯ?",
    options: ["$2$", "$3$", "$4$", "$1{,}5$", "$6$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $A_{\\text{გ}}=1{,}5$ კჯ, $\\Delta U=4{,}5$ კჯ<br><strong>საძიებელია:</strong> $Q$<br><br>$\\Delta U=Q+A_{\\text{გ}}$: $Q=4{,}5-1{,}5=3$ კჯ.<br><br><strong>პასუხი:</strong> ბ) $3$",
    tags: [],
    area: "thermal",
    topics: ["first-law"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "რამდენ $^\\circ$C ტემპერატურამდე უნდა გავაცხელოთ $10^\\circ$C ტემპერატურის $640$ გ ჟანგბადი, რომ მისი შინაგანი ენერგია $16{,}62$ კჯ-ით გაიზარდოს? ჟანგბადი ორატომიანია და მისი მოლური მასა $32$ გ/მოლი-ის ტოლია.",
    options: ["$20$", "$30$", "$40$", "$60$", "$50$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $m=640$ გ, $t_1=10^\\circ$C, $\\Delta U=16{,}62$ კჯ, ორატომიანი<br><strong>საძიებელია:</strong> $t_2$<br><br>$\\nu=20$ მოლი. $\\Delta U=\\frac52\\nu R\\Delta T=415{,}5\\,\\Delta T$.<br><br>$\\Delta T=\\frac{16620}{415{,}5}=40$ K, $t_2=50^\\circ$C.<br><br><strong>პასუხი:</strong> ე) $50$",
    tags: [],
    area: "thermal",
    topics: ["first-law","gas-heat-capacity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "$100$ სმ$^2$ განივკვეთის ჰორიზონტალური ცილინდრული ფორმის ჭურჭელი ავსებულია ორატომიანი იდეალური აირით, რომელიც გარეთა ატმოსფერული ჰაერიდან გამოყოფილია თავისუფალი დგუშით. აირს გადასცეს $700$ ჯ სითბო. რამდენი სანტიმეტრით წაინაცვლებს დგუში? ჭურჭელი და დგუში თბოგაუმტარია. ატმოსფერული წნევა ნორმალურია.",
    options: ["$20$", "$25$", "$40$", "$6$", "$10$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $S=100$ სმ$^2$, $Q=700$ ჯ, ორატომიანი, $P_0=10^5$ პა<br><strong>საძიებელია:</strong> $\\Delta x$<br><br>იზობარული პროცესი: $Q=\\frac72P\\Delta V$ ($\\Delta U=\\frac52P\\Delta V$ და $A=P\\Delta V$).<br><br>$P\\Delta V=200$ ჯ, $\\Delta V=2\\cdot10^{-3}$ მ$^3$, $\\Delta x=\\frac{\\Delta V}{S}=0{,}2$ მ $=20$ სმ.<br><br><strong>პასუხი:</strong> ა) $20$",
    tags: [],
    area: "thermal",
    topics: ["first-law","thermo-work"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    image: "physics-quizzes/class-11/images/2025-26-q3-4.webp",
    question: "სურ. 4-ზე ნაჩვენებია ერთი მოლი იდეალური აირის ციკლური $1 \\to 2 \\to 3 \\to 4 \\to 1$ პროცესის ამსახველი $P(T)$ დიაგრამა. რამდენი ჯოულის ტოლია ერთი ციკლის დროს აირის მიერ შესრულებული მუშაობა? $T_0 = 200$ K.",
    options: ["$831$", "$166{,}2$", "$8310$", "$1662$", "$16{,}62$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $\\nu=1$, $T_0=200$ K, $P(T)$ ციკლი<br><strong>საძიებელია:</strong> $A$<br><br>$1\\to2$ და $3\\to4$ კოორდინატთა სათავეზე გამავალ წრფეებზეა — იზოქორებია; $2\\to3$ და $4\\to1$ — იზობარები. $P$–$V$ დიაგრამაზე ციკლი მართკუთხედია.<br><br>$1$: $T_0$, $P_1$, $V_1=\\frac{RT_0}{P_1}$. $2$: $T=2T_0$ იმავე მოცულობაზე — $P_2=2P_1$. $3$: $4T_0$, $P_2$, $V_3=\\frac{4RT_0}{2P_1}=2V_1$.<br><br>$A=(P_2-P_1)(V_3-V_1)=P_1V_1=RT_0=8{,}31\\cdot200=1662$ ჯ.<br><br><strong>პასუხი:</strong> დ) $1662$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work","gas-laws"],
    grade: 11,
    difficulty: 3,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "როდესაც მოცემული მასის იდეალური აირის მოცულობა $1$ ლიტრით შეამცირეს და ტემპერატურა $20$ K-ით გაზარდეს, წნევა $20\\%$-ით გაიზარდა. ხოლო როცა იგივე აირის მოცულობა $2$ ლიტრით გაზარდეს და ტემპერატურა $10$ K-ით შეამცირეს, წნევა $20\\%$-ით შემცირდა. რამდენი ლიტრია მოცემული აირის მოცულობა?",
    options: ["$2$", "$8$", "$4$", "$10$", "$5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $V-1$, $T+20$ → $1{,}2P$; $V+2$, $T-10$ → $0{,}8P$<br><strong>საძიებელია:</strong> $V$<br><br>$\\frac{1{,}2(V-1)}{T+20}=\\frac VT$: $0{,}2TV-1{,}2T=20V$.<br>$\\frac{0{,}8(V+2)}{T-10}=\\frac VT$: $0{,}2TV-1{,}6T=10V$.<br><br>გამოვაკლოთ: $0{,}4T=10V$, $T=25V$. ჩავსვათ: $5V^2-30V=20V$, $V=10$ ლ.<br><br><strong>პასუხი:</strong> დ) $10$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "$36$ სმ სიგრძის დახშული ცილინდრული ჭურჭელი გაყოფილია სამ ტოლ ნაწილად ორი დამაგრებული, უწონადი თხელი დგუშით. თითოეულ ნაწილში აირის წნევებია $6P$, $2P$ და $P$ (შუაში $2P$ წნევის აირია). დგუშები გაათავისუფლეს. რამდენი სანტიმეტრი იქნება დგუშებს შორის დაშორება სისტემის გაწონასწორებისას? ტემპერატურა სამივე ნაწილში ერთიდაიგივეა და არ იცვლება. დგუშების კედლებთან ხახუნი უგულებელყავით.",
    options: ["$2$", "$8$", "$4$", "$10$", "$9$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $36$ სმ, სამი ნაწილი $12$ სმ, წნევები $6P$, $2P$, $P$<br><strong>საძიებელია:</strong> შუა ნაწილის სიგრძე<br><br>წონასწორობაში სამივე ნაწილში წნევა ერთნაირი ($p$) ხდება. იზოთერმა: სიგრძეები $\\frac{72P}{p}$, $\\frac{24P}{p}$, $\\frac{12P}{p}$, ჯამი $\\frac{108P}{p}=36$, $p=3P$.<br><br>შუა ნაწილი: $\\frac{24P}{3P}=8$ სმ.<br><br><strong>პასუხი:</strong> ბ) $8$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-11/images/2025-26-q3-5.webp",
    question: "სურ. 5-ზე წარმოდგენილია ერთატომიანი იდეალური აირის მდგომარეობის $1 \\to 2$ ცვლილების ამსახველი $P(V)$ დიაგრამა. რამდენი კილოჯოულის ტოლია ამ პროცესში აირის მიერ მიღებული სითბოს რაოდენობა? $P_0 = 200$ კპა და $V_0 = 5$ ლ.",
    options: ["$31$", "$26$", "$21$", "$50$", "$35$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> ერთატომიანი, $1(V_0;5P_0)\\to2(5V_0;3P_0)$, $P_0V_0=1000$ ჯ<br><strong>საძიებელია:</strong> $Q$<br><br>$P_0V_0=200\\cdot10^3\\cdot5\\cdot10^{-3}=1000$ ჯ.<br><br>მუშაობა (ტრაპეცია): $A=\\frac{5P_0+3P_0}{2}\\cdot4V_0=16P_0V_0$.<br>$\\Delta U=\\frac32(P_2V_2-P_1V_1)=\\frac32(15-5)P_0V_0=15P_0V_0$.<br><br>$Q=31P_0V_0=31$ კჯ.<br><br><strong>პასუხი:</strong> ა) $31$",
    tags: [],
    area: "thermal",
    topics: ["first-law","thermo-work"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  }
];
