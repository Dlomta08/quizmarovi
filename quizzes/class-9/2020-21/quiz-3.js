quizData = [
  // 1
  {
    question: "იპოვეთ $1; 2; 2; 3; 3; 3; 4; 4; 5$ მონაცემების მოდა, მედიანა, საშუალო, გაბნევის დიაპაზონი, დისპერსია და საშუალო კვადრატული გადახრა.",
    options: [],
    tags: [],
    solution: "მონაცემები უკვე დალაგებულია, $n = 9$. მოდა $3$ (სამჯერ გვხვდება), მედიანა — მე-$5$ რიცხვი, $3$. საშუალო: $\\dfrac{27}{9} = 3$. დიაპაზონი: $5 - 1 = 4$.<br><br>გადახრების კვადრატები: $4, 1, 1, 0, 0, 0, 1, 1, 4$, ჯამი $12$. დისპერსია: $\\dfrac{12}{9} = \\dfrac{4}{3}$, საშუალო კვადრატული გადახრა: $\\sqrt{\\dfrac{4}{3}} = \\dfrac{2\\sqrt{3}}{3}$.<br><br><strong>პასუხი:</strong> მოდა $3$, მედიანა $3$, საშუალო $3$, დიაპაზონი $4$, დისპერსია $\\dfrac{4}{3}$, გადახრა $\\dfrac{2\\sqrt{3}}{3}$.",
    area: "prob-stats",
    topics: ["statistics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "ვთქვათ, ვაგორებთ ორ იდეალურ კამათელს. $A$ არის ხდომილობა იმისა, რომ ორივე კამათელზე მოსული რიცხვი კენტია, ხოლო $B$ არის ხდომილობა იმისა, რომ ორივე კამათელზე მოსული რიცხვი ლუწია. იპოვეთ $A$, $A \\cdot B$, $A + B$ და $A \\setminus B$ ხდომილობების ალბათობები.",
    options: [],
    tags: [],
    solution: "$P(A) = \\dfrac{3}{6} \\cdot \\dfrac{3}{6} = \\dfrac{1}{4}$, ასევე $P(B) = \\dfrac{1}{4}$. $A$ და $B$ ერთად ვერ მოხდება: $P(A \\cdot B) = 0$.<br><br>$P(A + B) = \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{1}{2}$, $A \\setminus B = A$, ამიტომ $P(A \\setminus B) = \\dfrac{1}{4}$.<br><br><strong>პასუხი:</strong> $\\dfrac{1}{4}$; $0$; $\\dfrac{1}{2}$; $\\dfrac{1}{4}$.",
    area: "prob-stats",
    topics: ["probability","sets","function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ვთქვათ, ვაგორებთ ერთ იდეალურ კამათელს. მოცემულია ხდომილობები: \n\n$A = \\{\\text{მოვიდა ლუწი რიცხვი}\\}$, $B = \\{\\text{მოვიდა კენტი რიცხვი}\\}$, $C = \\{\\text{მოვიდა მარტივი რიცხვი}\\}$, $D = \\{\\text{მოვიდა შედგენილი რიცხვი}\\}$, $E = \\{\\text{მოვიდა 3-ის ჯერადი რიცხვი}\\}$.\n\n$A$, $B$, $C$, $D$ და $E$ ხდომილობებიდან იპოვეთ საწინააღმდეგო, არათავსებადი და დამოუკიდებელი ხდომილობების წყვილები (პასუხი დაასაბუთეთ).",
    options: [],
    tags: [],
    solution: "$A = \\{2; 4; 6\\}$, $B = \\{1; 3; 5\\}$, $C = \\{2; 3; 5\\}$, $D = \\{4; 6\\}$, $E = \\{3; 6\\}$; $P(A) = P(B) = P(C) = \\frac{1}{2}$, $P(D) = P(E) = \\frac{1}{3}$.<br><br>საწინააღმდეგო: მხოლოდ $A$ და $B$ (არ იკვეთება და ერთად ყველა შედეგს მოიცავს; $C \\cup D$-ში $1$ არ შედის).<br><br>არათავსებადი (თანაკვეთა ცარიელია): $A$ და $B$, $B$ და $D$, $C$ და $D$.<br><br>დამოუკიდებელი ($P(XY) = P(X)P(Y)$): $A$ და $E$ ($\\frac{1}{6} = \\frac{1}{2} \\cdot \\frac{1}{3}$), $B$ და $E$, $C$ და $E$ (სამივეგან თანაკვეთა ერთი შედეგია). სხვა წყვილებში ტოლობა არ სრულდება (მაგ. $P(AC) = \\frac{1}{6} \\ne \\frac{1}{4}$).<br><br><strong>პასუხი:</strong> საწინააღმდეგო — $(A; B)$; არათავსებადი — $(A; B)$, $(B; D)$, $(C; D)$; დამოუკიდებელი — $(A; E)$, $(B; E)$, $(C; E)$.",
    area: "prob-stats",
    topics: ["probability","divisibility","prime-factor"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სამი მსროლელი ერთმანეთისგან დამოუკიდებლად თითოჯერ ესვრის მიზანში. პირველის მიერ მიზანში მოხვედრის ალბათობაა $0{,}6$, მეორის − $0{,}7$, მესამის − $0{,}8$. იპოვეთ ალბათობა იმისა, რომ <br><br> ა) სამივე ააცილებს მიზანს; <br><br> ბ) ერთი მაინც მოახვედრებს მიზანს; <br><br> გ) ზუსტად ერთი მოახვედრებს მიზანს.",
    options: [],
    tags: [],
    solution: "ა) $0{,}4 \\cdot 0{,}3 \\cdot 0{,}2 = 0{,}024$.<br><br>ბ) $1 - 0{,}024 = 0{,}976$.<br><br>გ) $0{,}6 \\cdot 0{,}3 \\cdot 0{,}2 + 0{,}4 \\cdot 0{,}7 \\cdot 0{,}2 + 0{,}4 \\cdot 0{,}3 \\cdot 0{,}8 = 0{,}036 + 0{,}056 + 0{,}096 = 0{,}188$.<br><br><strong>პასუხი:</strong> ა) $0{,}024$; ბ) $0{,}976$; გ) $0{,}188$.",
    area: "prob-stats",
    topics: ["probability","linear-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ცდას ვატარებთ არასტანდარტული მონეტით, რომელიც ყოველი აგდებისას იცვლის ხასიათს. პირველ აგდებისას საფასურის მოსვლის ალბათობაა $\\frac{1}{2}$, მეორე აგდებისას საფასურის მოსვლის ალბათობაა $\\frac{1}{3}$ და ა.შ. მე-$n$ აგდებისას საფასურის მოსვლის ალბათობა $\\frac{1}{n+1}$-ის ტოლია. ასეთი მონეტის შემთხვევაში აჩვენეთ, რომ ნებისმიერი ნატურალური $n$ რიცხვისათვის მე-$n$ აგდებისას გერბის მოსვლა და პირველ $n$ აგდებაში ერთხელ მაინც საფასურის მოსვლა თანაბრად მოსალოდნელია (ანუ მათი ალბათობები ტოლია).",
    options: [],
    tags: [],
    solution: "მე-$n$ აგდებისას გერბის ალბათობა: $1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}$.<br><br>პირველ $n$ აგდებაში არცერთხელ საფასური: $\\dfrac{1}{2} \\cdot \\dfrac{2}{3} \\cdot \\ldots \\cdot \\dfrac{n}{n + 1} = \\dfrac{1}{n + 1}$, ამიტომ ერთხელ მაინც საფასური: $1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}$.<br><br>ალბათობები ტოლია.<br><br><strong>პასუხი:</strong> ორივე ალბათობა $\\dfrac{n}{n + 1}$-ია (დამტკიცებულია).",
    area: "prob-stats",
    topics: ["probability"],
    grade: 9,
    difficulty: 2,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "აჩვენეთ, რომ ნებისმიერი ნატურალური $n$ რიცხვისათვის $3^{n+1} \\cdot 5^n + 2^{3n+2}$ იყოფა $7$-ზე.",
    options: [],
    tags: [],
    solution: "$3^{n+1} \\cdot 5^n + 2^{3n+2} = 3 \\cdot 15^n + 4 \\cdot 8^n$. $15 \\equiv 1$ და $8 \\equiv 1 \\pmod 7$, ამიტომ გამოსახულება $\\equiv 3 + 4 = 7 \\equiv 0 \\pmod 7$.<br><br><strong>პასუხი:</strong> დამტკიცებულია.",
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 9,
    difficulty: 3,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეში მოცემულია $A(1; 1)$, $B(9; 7)$ და $C(1; 7)$ წერტილები. დაწერეთ $ABC$ სამკუთხედზე შემოხაზული წრეწირის განტოლება.",
    options: [],
    tags: [],
    solution: "$AC$ ვერტიკალურია ($x = 1$), $CB$ ჰორიზონტალური ($y = 7$), ამიტომ $∠C = 90°$ და $AB$ დიამეტრია. ცენტრი $AB$-ს შუაწერტილია $(5; 4)$, რადიუსი $\\dfrac{\\sqrt{64 + 36}}{2} = 5$.<br><br><strong>პასუხი:</strong> $(x - 5)^2 + (y - 4)^2 = 25$.",
    area: "geometry",
    topics: ["inscribed-circum","line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეში მოცემულია $3x − 2y = 7$ განტოლებით განსაზღვრული $a$ წრფე, $x + 2y = 13$ ტოლობით განსაზღვრული $b$ წრფე და $A(1; 1)$ წერტილი. იპოვეთ <br><br> ა) $a$ და $b$ წრფეების გადაკვეთის $B$ წერტილის კოორდინატები; <br><br> ბ) $a$ და $b$ წრფეებს შორის კუთხის კოსინუსი; <br><br> გ) მანძილი $A$ წერტილიდან $B$ წერტილამდე; <br><br> დ) მანძილი $A$ წერტილიდან $a$ წრფემდე.",
    options: [],
    tags: [],
    solution: "ა) შევკრიბოთ: $4x = 20$, $x = 5$, $y = 4$: $B(5; 4)$.<br><br>ბ) ნორმალები $(3; -2)$ და $(1; 2)$: $\\cos φ = \\dfrac{|3 - 4|}{\\sqrt{13} \\cdot \\sqrt{5}} = \\dfrac{1}{\\sqrt{65}}$.<br><br>გ) $AB = \\sqrt{16 + 9} = 5$.<br><br>დ) $\\dfrac{|3 - 2 - 7|}{\\sqrt{13}} = \\dfrac{6}{\\sqrt{13}}$.<br><br><strong>პასუხი:</strong> ა) $(5; 4)$; ბ) $\\dfrac{1}{\\sqrt{65}}$; გ) $5$; დ) $\\dfrac{6}{\\sqrt{13}}$.",
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეში დაწერეთ $(0; 2)$ წერტილზე გამავალი ორი ისეთი ურთიერთმართობული წრფის განტოლება, რომ ამ წრფეებითა და $Ox$ ღერძით შემოსაზღვრული სამკუთხედის ფართობი $5$-ის ტოლი იყოს.",
    options: [],
    tags: [],
    solution: "$y = kx + 2$ და $y = -\\dfrac{x}{k} + 2$. $Ox$-თან გადაკვეთები: $-\\dfrac{2}{k}$ და $2k$. სამკუთხედის ფართობი: $\\dfrac{1}{2} \\cdot \\left|2k + \\dfrac{2}{k}\\right| \\cdot 2 = 2\\left|k + \\dfrac{1}{k}\\right| = 5$.<br><br>$\\left|k + \\dfrac{1}{k}\\right| = \\dfrac{5}{2}$: $k = \\pm 2$ ან $\\pm\\dfrac{1}{2}$ (ერთი და იგივე წყვილები).<br><br><strong>პასუხი:</strong> $y = 2x + 2$ და $y = -\\dfrac{1}{2}x + 2$ (ან სიმეტრიულად $y = -2x + 2$ და $y = \\dfrac{1}{2}x + 2$).",
    area: "geometry",
    topics: ["line-circle-eq","function-props"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(2; 1)$, $B(4; 7)$ და $C(8; 3)$ წერტილები. იპოვეთ $ABC$ სამკუთხედის სიმაღლეების გადაკვეთის წერტილის კოორდინატები.",
    options: [],
    tags: [],
    solution: "$BC = (4; -4)$, $A$-დან სიმაღლე: $(x - 2) - (y - 1) = 0$, ანუ $y = x - 1$. $AC = (6; 2)$, $B$-დან სიმაღლე: $6(x - 4) + 2(y - 7) = 0$, ანუ $3x + y = 19$.<br><br>გადაკვეთა: $4x - 1 = 19$, $x = 5$, $y = 4$. (შემოწმება: $C$-დან სიმაღლეზეც დევს, $\\overrightarrow{CH} \\cdot \\overrightarrow{AB} = -6 + 6 = 0$.)<br><br><strong>პასუხი:</strong> $(5; 4)$.",
    area: "geometry",
    topics: ["notable-points","line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
