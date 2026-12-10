const quizData = [
  // 1
  {
    question: "$3$ ლ მოცულობის ჭურჭელში მოთავსებული $5$ გ მასის აირი კედლებზე $200$ კპა წნევას ანვითარებს. რამდენი მ/წმ-ის ტოლია მოლეკულების მოძრაობის საშუალო კვადრატული სიჩქარე?",
    options: ["$200$", "$300$", "$400$", "$500$", "$600$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $V=3$ ლ, $m=5$ გ, $P=200$ კპა<br><strong>საძიებელია:</strong> $v_{\\text{კვ}}$<br><br>$P=\\frac{mv^2}{3V}$: $v^2=\\frac{3PV}{m}=\\frac{3\\cdot2\\cdot10^5\\cdot3\\cdot10^{-3}}{5\\cdot10^{-3}}=3{,}6\\cdot10^5$, $v=600$ მ/წმ.<br><br><strong>პასუხი:</strong> ე) $600$",
    tags: [],
    area: "thermal",
    topics: ["mkt-equation"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 2
  {
    question: "როდესაც იდეალური აირის მოცულობა $20\\%$-ით შეამცირეს და ტემპერატურა $20\\%$-ით გაზარდეს, წნევა $100$ კპა-ით გაიზარდა. რამდენი კპა იყო აირის საწყისი წნევა?",
    options: ["$200$", "$300$", "$400$", "$500$", "$600$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $V_2=0{,}8V$, $T_2=1{,}2T$, $\\Delta P=100$ კპა<br><strong>საძიებელია:</strong> $P$<br><br>$P_2=P\\cdot\\frac{1{,}2}{0{,}8}=1{,}5P$. $0{,}5P=100$ კპა, $P=200$ კპა.<br><br><strong>პასუხი:</strong> ა) $200$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 3
  {
    question: "ბალონში $87^\\circ$C ტემპერატურის აირია. მისი $10\\%$-ის სწრაფად გაჟონვის გამო წნევა ბალონში $20\\%$-ით შემცირდა. რამდენი $^\\circ$C-ით შემცირდა აირის ტემპერატურა?",
    options: ["$20$", "$30$", "$40$", "$50$", "$60$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $T_1=360$ K, $m_2=0{,}9m$, $P_2=0{,}8P$<br><strong>საძიებელია:</strong> $\\Delta T$<br><br>$PV=\\frac mMRT$, $V$ უცვლელია: $\\frac{T_2}{T_1}=\\frac{P_2}{P_1}\\cdot\\frac{m_1}{m_2}=\\frac{0{,}8}{0{,}9}$.<br><br>$T_2=360\\cdot\\frac89=320$ K — შემცირდა $40^\\circ$-ით.<br><br><strong>პასუხი:</strong> გ) $40$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["ratio"],
    tagsReviewed: false
  },
  // 4
  {
    image: "physics-quizzes/class-11/images/2025-26-q5-1.webp",
    question: "დახშული ცილინდრული ჭურჭელი გაყოფილია სამ ტოლ ნაწილად ორი დამაგრებული, უწონადი თხელი დგუშით (სურ. 1): $L_1 = L_2 = L_3 = 9$ სმ. წნევების ფარდობა ჭურჭლებში ასეთია: $P_1 : P_2 : P_3 = 5 : 3 : 1$. დგუშები გაათავისუფლეს. რამდენი <strong>მილიმეტრით</strong> გადაიწევს პირველი დგუში სისტემის გაწონასწორებისას? ტემპერატურა სამივე ნაწილში ერთიდაიგივეა და არ იცვლება. დგუშების კედლებთან ხახუნი უგულებელყავით.",
    options: ["$20$", "$30$", "$40$", "$50$", "$60$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $L=9$ სმ თითო, $P_1:P_2:P_3=5:3:1$<br><strong>საძიებელია:</strong> $\\Delta x_1$ (მმ)<br><br>წონასწორობაში წნევა ყველგან ერთნაირი ($p$) ხდება. იზოთერმა ($P$ — ერთეული): სიგრძეები $\\frac{45}{p}$, $\\frac{27}{p}$, $\\frac{9}{p}$, ჯამი $\\frac{81}{p}=27$, $p=3$.<br><br>პირველი ნაწილი: $15$ სმ — დგუში $6$ სმ $=60$ მმ-ით გადაიწევს.<br><br><strong>პასუხი:</strong> ე) $60$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 5
  {
    question: "$100$ სმ$^2$ განივკვეთის ჰორიზონტალური ცილინდრული ფორმის ჭურჭელი ავსებულია ორატომიანი იდეალური აირით, რომელიც გარეთა ატმოსფერული ჰაერიდან გამოყოფილია თავისუფალი დგუშით. აირს გადასცეს $1050$ ჯ სითბო. რამდენი სანტიმეტრით წაინაცვლებს დგუში? ატმოსფერული წნევა ნორმალურია. ჭურჭელი და დგუში თბოგაუმტარია, ჭურჭლის სიგრძე კი საკმარისი.",
    options: ["$20$", "$30$", "$40$", "$50$", "$60$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $S=100$ სმ$^2$, $Q=1050$ ჯ, ორატომიანი, $P_0=10^5$ პა<br><strong>საძიებელია:</strong> $\\Delta x$<br><br>იზობარა: $Q=\\frac72P\\Delta V$. $P\\Delta V=300$ ჯ, $\\Delta V=3\\cdot10^{-3}$ მ$^3$, $\\Delta x=\\frac{\\Delta V}{S}=0{,}3$ მ $=30$ სმ.<br><br><strong>პასუხი:</strong> ბ) $30$",
    tags: [],
    area: "thermal",
    topics: ["first-law","thermo-work"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 6
  {
    image: "physics-quizzes/class-11/images/2025-26-q5-2.webp",
    question: "რამდენი კჯ მუშაობა შეასრულა იდეალურმა აირმა სურ. 2-ზე ნაჩვენები $1 \\to 2 \\to 3$ გადასვლისას, თუ $P_0 = 200$ კპა და $V_0 = 5$ ლ?",
    options: ["$9$", "$10$", "$11$", "$12$", "$13$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $1(V_0;P_0)$, $2(3V_0;4P_0)$, $3(5V_0;4P_0)$, $P_0V_0=1000$ ჯ<br><strong>საძიებელია:</strong> $A$<br><br>$1\\to2$: ტრაპეცია $\\frac{P_0+4P_0}{2}\\cdot2V_0=5P_0V_0$. $2\\to3$: $4P_0\\cdot2V_0=8P_0V_0$.<br><br>$A=13P_0V_0=13\\cdot200\\cdot10^3\\cdot5\\cdot10^{-3}=13$ კჯ.<br><br><strong>პასუხი:</strong> ე) $13$",
    tags: [],
    area: "thermal",
    topics: ["thermo-work"],
    grade: 11,
    difficulty: 1,
    type: ["graph","compute"],
    method: ["graph-area"],
    tagsReviewed: false
  },
  // 7
  {
    question: "$20$ ლ მოცულობის ცილინდრული ფორმის დგუშიან ჭურჭელში $60\\%$ ფარდობითი ტენიანობის ჰაერია მოთავსებული. რამდენ ლიტრამდე უნდა შევამციროთ ჰაერის მოცულობა იზოთერმულად, რათა მასში არსებული წყლის ორთქლის რაოდენობის $25\\%$ კონდენსირდეს? ჩათვალეთ, რომ ორთქლისგან მიღებული წყლის მოცულობა გაცილებით ნაკლებია ჰაერის მოცულობაზე.",
    options: ["$12$", "$4$", "$9$", "$2$", "$16$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $V=20$ ლ, $\\varphi=60\\%$, კონდენსირდება $25\\%$<br><strong>საძიებელია:</strong> $V'$<br><br>ორთქლის მასა: $0{,}6\\rho_{\\text{ნ}}\\cdot20=12\\rho_{\\text{ნ}}$. დარჩება $75\\%$, უკვე ნაჯერი:<br><br>$\\rho_{\\text{ნ}}V'=0{,}75\\cdot12\\rho_{\\text{ნ}}$, $V'=9$ ლ.<br><br><strong>პასუხი:</strong> გ) $9$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 8
  {
    question: "$50$ მ$^3$ ზომის ჰერმეტულ ოთახში ჰაერის ტემპერატურა $11^\\circ$C-ია, ფარდობითი ტენიანობა კი $50\\%$. რამდენი გრამი წყალი უნდა ავაორთქლოთ ოთახში, რომ ტენიანობა $66\\%$ გახდეს? წყლის ნაჯერი ორთქლის სიმკვრივე $11^\\circ$C-ზე $10{,}0$ გ/მ$^3$-ია.",
    options: ["$120$", "$40$", "$30$", "$80$", "$60$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $V=50$ მ$^3$, $\\varphi:50\\%\\to66\\%$, $\\rho_{\\text{ნ}}=10$ გ/მ$^3$<br><strong>საძიებელია:</strong> $\\Delta m$<br><br>$\\Delta m=0{,}16\\cdot10\\cdot50=80$ გ.<br><br><strong>პასუხი:</strong> დ) $80$",
    tags: [],
    area: "thermal",
    topics: ["humidity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 9
  {
    image: "physics-quizzes/class-11/images/2025-26-q5-3.webp",
    question: "სურ. 3-ზე წარმოდგენილია ერთატომიანი იდეალური აირის $1 \\to 2$ გადასვლის $V(T)$ დიაგრამა. რამდენი კჯ-ით გაიზარდა აირის შინაგანი ენერგია ამ გადასვლისას, თუ პირველ მდგომარეობაში აირის მოცულობა $20$ ლ-ია და წნევა კი $200$ კპა?",
    options: ["$9$", "$10$", "$11$", "$12$", "$13$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $1(T_0;V_0)\\to2(3T_0;6V_0)$, $P_1V_1=200$ კპა $\\cdot20$ ლ<br><strong>საძიებელია:</strong> $\\Delta U$<br><br>შინაგანი ენერგია მხოლოდ ტემპერატურაზეა დამოკიდებული: $\\Delta U=\\frac32\\nu R\\Delta T=\\frac32\\nu R\\cdot2T_0$.<br><br>$\\nu RT_0=P_1V_1=2\\cdot10^5\\cdot0{,}02=4000$ ჯ. $\\Delta U=\\frac32\\cdot2\\cdot4000=12000$ ჯ $=12$ კჯ.<br><br><strong>პასუხი:</strong> დ) $12$",
    tags: [],
    area: "thermal",
    topics: ["first-law","gas-laws"],
    grade: 11,
    difficulty: 2,
    type: ["graph","compute"],
    method: [],
    tagsReviewed: false
  },
  // 10
  {
    question: "ერთიდაიმავე სიხშირის სინათლით ასხივებენ განსხვავებული ნივთიერებისგან დამზადებულ ორ ზედაპირს. პირველ შემთხვევაში ამოტყორცნილი ელექტრონის კინეტიკური ენერგია არის $E$, მეორეში კი — $3E$. რისი ტოლია დაცემული ფოტონის ენერგია, თუ ამ ზედაპირებიდან ელექტრონების გამოსვლის მუშაობების ჯამი არის $3E$?",
    options: ["$2{,}5E$", "$E$", "$4E$", "$0{,}5E$", "$3{,}5E$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $E_1=E$, $E_2=3E$, $A_1+A_2=3E$<br><strong>საძიებელია:</strong> $h\\nu$<br><br>$h\\nu=A_1+E=A_2+3E$. შევკრიბოთ: $2h\\nu=(A_1+A_2)+4E=7E$, $h\\nu=3{,}5E$.<br><br><strong>პასუხი:</strong> ე) $3{,}5E$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 11
  {
    question: "ერთიდაიმავე ნივთიერებაზე ფოტოეფექტს პირველად $\\nu_1$ და მეორედ $\\nu_2$ სიხშირის სინათლით დააკვირდნენ. მეორე შემთხვევაში ჩამკეტი (შემაკავებელი) ძაბვის $2$-ჯერ გაზრდა გახდა საჭირო. იპოვეთ $\\nu_1/\\nu_2$ ფარდობის მნიშვნელობა, თუ მეორე შემთხვევაში დაცემული სინათლის სიხშირე $1{,}5$-ჯერ აღემატება მოცემული ნივთიერებისათვის წითელი საზღვრის შესაბამის სიხშირეს.",
    options: ["$1/2$", "$2/3$", "$2/5$", "$5/6$", "$4/5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $U_2=2U_1$, $\\nu_2=1{,}5\\nu_0$<br><strong>საძიებელია:</strong> $\\frac{\\nu_1}{\\nu_2}$<br><br>$h\\nu_2=A+eU_2=1{,}5A$, ამიტომ $eU_2=0{,}5A$, $eU_1=0{,}25A$.<br><br>$h\\nu_1=1{,}25A$. $\\frac{\\nu_1}{\\nu_2}=\\frac{1{,}25}{1{,}5}=\\frac56$.<br><br><strong>პასუხი:</strong> დ) $5/6$",
    tags: [],
    area: "modern",
    topics: ["photoeffect"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 12
  {
    image: "physics-quizzes/class-11/images/2025-26-q5-4.webp",
    question: "$AB = 180$ სმ სიგრძის ჰორიზონტალურ ცილინდრულ მილში $BC = 90$ სმ სიგრძის ვერცხლისწყლის სვეტით ჩაკეტილია ჰაერი (სურ. 4). მილის $A$ ბოლო დახშულია და $B$ კი ღია. რამდენი სმ სიგრძის ვერცხლისწყალი დარჩება მილში, თუ მას ვერტიკალურად, ღია ბოლოთი ქვევით დავაყენებთ? გარეთა ატმოსფერული წნევა $750$ მმ ვწყ. სვ-ის ტოლია და ტემპერატურა არ იცვლება.",
    options: ["$20$", "$30$", "$40$", "$50$", "$60$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $AB=180$ სმ, ვერცხლისწყალი $90$ სმ, ჰაერი $90$ სმ, $P_0=75$ სმ ვწყ. სვ.<br><strong>საძიებელია:</strong> დარჩენილი ვერცხლისწყალი $x$<br><br>ჰორიზონტალურად ჰაერის წნევა $P_0=75$ სმ. ვერტიკალურად (ღია ბოლო ქვემოთ) ნაწილი ჩაიღვრება; დარჩეს $x$ სმ, მაშინ ჰაერის სვეტი $180-x$, წნევა $75-x$.<br><br>იზოთერმა: $75\\cdot90=(75-x)(180-x)$, $x^2-255x+6750=0$.<br><br>$x=\\frac{255-\\sqrt{65025-27000}}{2}=\\frac{255-195}{2}=30$ სმ.<br><br><strong>პასუხი:</strong> ბ) $30$",
    tags: [],
    area: "thermal",
    topics: ["gas-laws","hydrostatics"],
    grade: 11,
    difficulty: 3,
    type: ["compute","diagram"],
    method: [],
    tagsReviewed: false
  },
  // 13
  {
    question: "შვეულ კედელს $v$ სიჩქარით ეჯახება ჰორიზონტალური წყლის ჭავლი, რომელიც დაჯახების შემდეგ კედელზე ვერტიკალურად ჩამოედინება. განსაზღვრეთ, რამდენი მ/წმ სიჩქარით ეჯახება ჭავლი კედელს, თუ დაჯახების ადგილზე ჭავლი $400$ კპა წნევას აწარმოებს? (წყლის სიმკვრივე $\\rho = 1000$ კგ/მ$^3$)",
    options: ["$20$", "$30$", "$40$", "$50$", "$60$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $P=400$ კპა, $\\rho=1000$ კგ/მ$^3$<br><strong>საძიებელია:</strong> $v$<br><br>$\\Delta t$ დროში კედელს ეჯახება $\\rho Sv\\Delta t$ მასა, რომელიც ჰორიზონტალურ სიჩქარეს მთლიანად კარგავს: $F\\Delta t=\\rho Sv\\Delta t\\cdot v$.<br><br>$P=\\frac FS=\\rho v^2$, $v=\\sqrt{\\frac{4\\cdot10^5}{1000}}=20$ მ/წმ.<br><br><strong>პასუხი:</strong> ა) $20$",
    tags: [],
    area: "mechanics",
    topics: ["momentum","hydrostatics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["momentum-conservation"],
    tagsReviewed: false
  },
  // 14
  {
    question: "ჰორიზონტალურ ზედაპირზე მოთავსებულ საკმარისი სიმაღლის ცილინდრულ ავზს ავსებენ წყლით. ავზს ფსკერიდან $1{,}25$ მ სიმაღლეზე გაკეთებული აქვს $4$ სმ$^2$ ფართობის ნახვრეტი, საიდანაც წყლის ჭავლი ჰორიზონტალურად გადმოედინება. გარკვეული დროის შემდეგ დამყარდა ისეთი დინამიური წონასწორობა, რომ ჭავლი ზედაპირს გამუდმებით ესხმება ძირიდან $2{,}5$ მ-ით დაშორებულ <strong>ერთიდაიმავე</strong> ადგილზე. წამში რამდენი ლიტრი წყალი ჩაედინება ამ დროს ავზში?",
    options: ["$1$", "$2$", "$2{,}5$", "$3{,}6$", "$4$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $h=1{,}25$ მ, $S=4$ სმ$^2$, $L=2{,}5$ მ<br><strong>საძიებელია:</strong> $Q$ (ლ/წმ)<br><br>ვარდნის დრო: $t=\\sqrt{\\frac{2h}{g}}=0{,}5$ წმ. გამოდინების სიჩქარე: $v=\\frac{L}{t}=5$ მ/წმ.<br><br>წონასწორობისას შემოდინება გამოდინებას უდრის: $Q=vS=5\\cdot4\\cdot10^{-4}=2\\cdot10^{-3}$ მ$^3$/წმ $=2$ ლ/წმ.<br><br><strong>პასუხი:</strong> ბ) $2$",
    tags: [],
    area: "mechanics",
    topics: ["torricelli","bernoulli"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 15
  {
    question: "ერთმანეთთან შეერთებულ $3$ სმ და $6$ სმ დიამეტრის მილებში მიედინება სითხე. მეორე მილში დინების სიჩქარეა $1$ სმ/წმ. რამდენი სმ/წმ-ის ტოლია დინების სიჩქარე პირველ მილში?",
    options: ["$2$", "$3$", "$2{,}5$", "$4$", "$4{,}5$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $d_1=3$ სმ, $d_2=6$ სმ, $v_2=1$ სმ/წმ<br><strong>საძიებელია:</strong> $v_1$<br><br>უწყვეტობა: $v_1S_1=v_2S_2$, $S\\sim d^2$. $v_1=1\\cdot\\left(\\frac63\\right)^2=4$ სმ/წმ.<br><br><strong>პასუხი:</strong> დ) $4$",
    tags: [],
    area: "mechanics",
    topics: ["bernoulli"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 16
  {
    question: "ცნობილია, რომ $4$ მმ დიამეტრის მქონე $8$ ერთნაირი სითხის წვეთის შერწყმისას $384\\pi \\cdot 10^{-8}$ ჯ ენერგია გამოიყო. რამდენი მნ/მ-ის ტოლია ამ სითხის ზედაპირული დაჭიმულობის კოეფიციენტი?",
    options: ["$120$", "$40$", "$30$", "$80$", "$60$"],
    correct: 4,
    solution: "<strong>მოცემულია:</strong> $8$ წვეთი, $d=4$ მმ, $E=384\\pi\\cdot10^{-8}$ ჯ<br><strong>საძიებელია:</strong> $\\sigma$<br><br>$r=2$ მმ, დიდი წვეთის $R=2r$ ($R^3=8r^3$).<br><br>$\\Delta S=8\\cdot4\\pi r^2-4\\pi\\cdot4r^2=16\\pi r^2=64\\pi\\cdot10^{-6}$ მ$^2$.<br><br>$\\sigma=\\frac{E}{\\Delta S}=\\frac{384\\pi\\cdot10^{-8}}{64\\pi\\cdot10^{-6}}=0{,}06$ ნ/მ $=60$ მნ/მ.<br><br><strong>პასუხი:</strong> ე) $60$",
    tags: [],
    area: "thermal",
    topics: ["surface-tension"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 17
  {
    question: "პიპეტის ხვრელის რადიუსია $R$, მისგან ჩამოვარდნილი სითხის წვეთის რადიუსი კი — $1{,}5R$. დაადგინეთ სითხის სიმკვრივე, თუ მისი ზედაპირული დაჭიმულობის კოეფიციენტია $\\sigma$. $g$ მუდმივა ცნობილია.",
    options: ["$\\dfrac{2\\sigma}{27gR^2}$", "$\\dfrac{4\\sigma}{27gR^2}$", "$\\dfrac{8\\sigma}{27gR^2}$", "$\\dfrac{4\\sigma}{9gR^2}$", "$\\dfrac{4\\sigma}{81gR^2}$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> ხვრელი $R$, წვეთი $1{,}5R$, $\\sigma$<br><strong>საძიებელია:</strong> $\\rho$<br><br>წვეთი წყდება, როცა მისი წონა ხვრელის კიდეზე ზედაპირული დაჭიმულობის ძალას გაუტოლდება: $mg=2\\pi R\\sigma$.<br><br>$\\rho\\cdot\\frac43\\pi(1{,}5R)^3g=2\\pi R\\sigma$, $\\rho\\cdot4{,}5\\pi R^3g=2\\pi R\\sigma$, $\\rho=\\frac{4\\sigma}{9gR^2}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{4\\sigma}{9gR^2}$",
    tags: [],
    area: "thermal",
    topics: ["surface-tension"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 18
  {
    question: "იდეალური სითბური ძრავას მქკ $60\\%$-ია, სახურებლის ტემპერატურა კი $427^\\circ$C. რამდენი $^\\circ$C-ია მაცივრის ტემპერატურა?",
    options: ["$7$", "$9$", "$4$", "$13$", "$12$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\eta=60\\%$, $T_1=700$ K<br><strong>საძიებელია:</strong> $t_2$<br><br>$T_2=T_1(1-\\eta)=700\\cdot0{,}4=280$ K $=7^\\circ$C.<br><br><strong>პასუხი:</strong> ა) $7$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 19
  {
    question: "მაქსიმუმ, რამდენი განსხვავებული ენერგიის კვანტი შეიძლება გამოსხივდეს წყალბადის ატომის მე-$4$ ენერგეტიკული მდგომარეობიდან პირველში ყველა შესაძლო შემთხვევით გადასვლისას?",
    options: ["$8$", "$7$", "$6$", "$5$", "$4$"],
    correct: 2,
    solution: "<strong>მოცემულია:</strong> $n=4\\to1$<br><strong>საძიებელია:</strong> კვანტების რაოდენობა<br><br>ნებისმიერ ორ დონეს შორის ($1$–$4$) ერთი გადასვლა: $C_4^2=6$.<br><br><strong>პასუხი:</strong> გ) $6$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["conceptual"],
    method: [],
    tagsReviewed: false
  },
  // 20
  {
    question: "რამდენი ნანომეტრის ტოლია წყალბადის ატომის მიერ გამოსხივებული ფოტონის შესაბამისი ტალღის სიგრძე, როდესაც იგი გადადის მე-$2$ სტაციონალური მდგომარეობიდან პირველ (ძირითად) სტაციონალურ მდგომარეობაში? (ჩათვალეთ, რომ $\\dfrac{E_0}{h} = 32 \\cdot 10^{14}$ წმ$^{-1}$, სადაც $E_0$ — ატომის ენერგიის მოდულია პირველ სტაციონალურ მდგომარეობაში, $h$ — პლანკის მუდმივა; $c = 3 \\cdot 10^8$ მ/წმ — სინათლის სიჩქარე.)",
    options: ["$125$", "$625$", "$100$", "$250$", "$500$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> $\\frac{E_0}{h}=32\\cdot10^{14}$ წმ$^{-1}$, $n=2\\to1$<br><strong>საძიებელია:</strong> $\\lambda$<br><br>$\\nu=\\frac{E_0}{h}\\left(1-\\frac14\\right)=24\\cdot10^{14}$ ჰც.<br><br>$\\lambda=\\frac c\\nu=\\frac{3\\cdot10^8}{2{,}4\\cdot10^{15}}=1{,}25\\cdot10^{-7}$ მ $=125$ ნმ.<br><br><strong>პასუხი:</strong> ა) $125$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 21
  {
    question: "რისი ტოლია წყალბადის ატომის ბორის მოდელში ელექტრონის ბირთვთან ელექტრული ურთიერთქმედების პოტენციალური ენერგია ატომის მე-$2$ ენერგეტიკულ მდგომარეობაში ყოფნისას, თუ მე-$3$ ენერგეტიკულ მდგომარეობაში ელექტრონის კინეტიკური ენერგია $E$-ს ტოლია?",
    options: ["$-\\dfrac{9}{4}E$", "$-\\dfrac{9}{2}E$", "$-\\dfrac{2}{9}E$", "$-\\dfrac{9}{8}E$", "$-\\dfrac{8}{9}E$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $E_{k3}=E$<br><strong>საძიებელია:</strong> $E_{p2}$<br><br>ბორის მოდელში $E_k\\sim\\frac1{n^2}$: $E_{k2}=\\frac94E$.<br><br>$E_p=-2E_k$: $E_{p2}=-\\frac92E$.<br><br><strong>პასუხი:</strong> ბ) $-\\dfrac{9}{2}E$",
    tags: [],
    area: "modern",
    topics: ["bohr"],
    grade: 11,
    difficulty: 2,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 22
  {
    question: "რადიოაქტიური ნივთიერების ნახევრადდაშლის პერიოდი $60$ წთ-ია. რამდენი წუთის შემდეგ დაიშლება ამ ნივთიერების $3/4$ ნაწილი?",
    options: ["$45$", "$60$", "$90$", "$120$", "$30$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $T_{1/2}=60$ წთ, დაიშალა $\\frac34$<br><strong>საძიებელია:</strong> $t$<br><br>დარჩა $\\frac14=2^{-2}$ — ორი ნახევრადდაშლის პერიოდი: $t=120$ წთ.<br><br><strong>პასუხი:</strong> დ) $120$",
    tags: [],
    area: "modern",
    topics: ["half-life"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 23
  {
    question: "$^{238}_{92}\\mathrm{X}$ ბირთვის რადიოაქტიური დაშლისას წარმოიქმნა $^{230}_{91}\\mathrm{Y}$ ბირთვი. რისი ტოლია $\\alpha$ და $\\beta$ (ელექტრონების) დაშლების რიცხვების ჯამი?",
    options: ["$8$", "$7$", "$6$", "$5$", "$4$"],
    correct: 3,
    solution: "<strong>მოცემულია:</strong> $^{238}_{92}$X $\\to$ $^{230}_{91}$Y<br><strong>საძიებელია:</strong> $N_\\alpha+N_\\beta$<br><br>$N_\\alpha=\\frac{238-230}{4}=2$. მუხტი: $92-4+N_\\beta=91$, $N_\\beta=3$. ჯამი $5$.<br><br><strong>პასუხი:</strong> დ) $5$",
    tags: [],
    area: "modern",
    topics: ["radioactivity"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    tagsReviewed: false
  },
  // 24
  {
    question: "მოცემულია სპილენძის $^{64}_{29}\\mathrm{Cu}$ ბირთვის ბმის ენერგია — $E$, პროტონის მასა — $m_p$ და ნეიტრონის მასა — $m_n$. ამ მონაცემებით განსაზღვრეთ $^{64}_{29}\\mathrm{Cu}$ ბირთვის მასა.",
    options: ["$29m_p + 64m_n - \\dfrac{E}{c^2}$", "$29m_p + 35m_n - \\dfrac{E}{c^2}$", "$35m_p + 29m_n - \\dfrac{E}{c^2}$", "$35m_p + 64m_n - \\dfrac{E}{c^2}$", "$29m_p + 35m_n + \\dfrac{E}{c^2}$"],
    correct: 1,
    solution: "<strong>მოცემულია:</strong> $^{64}_{29}$Cu, $E$, $m_p$, $m_n$<br><strong>საძიებელია:</strong> $M$<br><br>$29$ პროტონი, $64-29=35$ ნეიტრონი. $M=29m_p+35m_n-\\frac{E}{c^2}$.<br><br><strong>პასუხი:</strong> ბ) $29m_p + 35m_n - \\dfrac{E}{c^2}$",
    tags: [],
    area: "modern",
    topics: ["binding-energy","nucleus"],
    grade: 11,
    difficulty: 1,
    type: ["formula"],
    method: [],
    tagsReviewed: false
  },
  // 25
  {
    image: "physics-quizzes/class-11/images/2025-26-q5-5.webp",
    question: "ერთატომიანმა იდეალურმა აირმა შეასრულა $1 \\to 2 \\to 3 \\to 1$ ციკლური პროცესი: $1 \\to 2$ — იზოთერმულად; $2 \\to 3$ — იზოქორულად და $3 \\to 1$ — ადიაბატურად (სურ. 5). რა სითბო მიიღო აირმა ციკლისას, თუ მქ კოეფიციენტია $\\eta$?",
    options: ["$36P_0V_0/(1-\\eta)$", "$12P_0V_0/(1-\\eta)$", "$24P_0V_0/(1-\\eta)$", "$48P_0V_0/(1-\\eta)$", "$40P_0V_0/(1-\\eta)$"],
    correct: 0,
    solution: "<strong>მოცემულია:</strong> ერთატომიანი; $1\\to2$ იზოთერმა, $2\\to3$ იზოქორა, $3\\to1$ ადიაბატა; $3(8V_0;P_0)$, $1(V_0;\\dots)$<br><strong>საძიებელია:</strong> $Q_1$<br><br>ადიაბატა $3\\to1$: $P_1=P_0\\cdot8^{5/3}=32P_0$. იზოთერმა $1\\to2$: $P_2=\\frac{32P_0V_0}{8V_0}=4P_0$.<br><br>სითბო მიიღება მხოლოდ იზოთერმულ გაფართოებაზე, გაიცემა იზოქორულ გაცივებაზე:<br>$Q_2=\\frac32(P_2-P_0)\\cdot8V_0=\\frac32\\cdot3P_0\\cdot8V_0=36P_0V_0$.<br><br>$\\eta=1-\\frac{Q_2}{Q_1}$: $Q_1=\\frac{36P_0V_0}{1-\\eta}$.<br><br><strong>პასუხი:</strong> ა) $36P_0V_0/(1-\\eta)$",
    tags: [],
    area: "thermal",
    topics: ["heat-engines","adiabatic"],
    grade: 11,
    difficulty: 3,
    type: ["graph","formula"],
    method: [],
    tagsReviewed: false
  }
];
