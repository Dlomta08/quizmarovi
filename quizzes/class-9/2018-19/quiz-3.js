quizData = [
  //1
  {
    question: "რომელ ხარისხში უნდა ავიყვანოთ $(\\frac{1}{4})^{\\frac{1}{5}}$, რომ მივიღოთ $(\\frac{1}{8})^{\\frac{1}{7}}$?",
    options: [],
    solution: "ორივე ფუძე ჩავწეროთ როგორც $2$-ის ხარისხი. თუ საძიებელი მაჩვენებელია $t$, გვაქვს $(2^{-2/5})^t=2^{-3/7}$. ამიტომ $-2t/5=-3/7$.<br><br><strong>პასუხი:</strong> $\\dfrac{15}{14}$.",
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "გაამარტივეთ $\\frac{x^{\\frac{1}{3}}-y^{\\frac{1}{3}}}{x^{\\frac{1}{2}}-x^{\\frac{1}{3}}\\cdot y^{\\frac{1}{6}}}\\cdot\\frac{x^{\\frac{4}{3}}\\cdot y^{\\frac{3}{2}}}{x^{\\frac{1}{6}}\\cdot y^{\\frac{1}{2}}+y^{\\frac{2}{3}}}$ გამოსახულება და იპოვეთ მისი მნიშვნელობა, თუ $x=199^{\\frac{4}{3}}$ და $y=199^{-\\frac{1}{3}}$.",
    options: [],
    solution: "ავიღოთ $u=\\sqrt[6]x$ და $v=\\sqrt[6]y$. დასაშვებ არეში პირველი წილადი ხდება $\\dfrac{(u-v)(u+v)}{u^2(u-v)}=\\dfrac{u+v}{u^2}$, მეორე კი $\\dfrac{u^8v^9}{v^3(u+v)}$. ნამრავლი უდრის $u^6v^6=xy$-ს. მოცემულ მნიშვნელობებზე $xy=199^{4/3-1/3}$.<br><br><strong>პასუხი:</strong> $199$.",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "იპოვეთ $R$ რადიუსიანი სექტორის ფართობი, რომლის შესაბამისი რკალის სიგრძე $l$ რადიუსიანი წრეწირის სიგრძის ტოლია.",
    options: [],
    solution: "სექტორის რკალის სიგრძეა $L=2\\pi l$. თუ ცენტრალური კუთხე რადიანებშია $\\theta$, მაშინ $L=R\\theta$ და $S=R^2\\theta/2=RL/2$.<br><br><strong>პასუხი:</strong> $\\pi Rl$.",
    area: "geometry",
    topics: ["circle-length-area","circle-angles","circle-segments"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "მიმდევრობის პირველი $20$ წევრი $a_{n}=-2n^{2}+21n+15$ ფორმულით განისაზღვრება, ხოლო $21$-ე წევრიდან დაწყებული ყველა $19$-ის ტოლია. იპოვეთ მიმდევრობის უდიდესი და უმცირესი წევრები.",
    options: [],
    solution: "პირველი ოცი წევრის ფორმულა შეიძლება ჩავწეროთ $a_n=561/8-2(n-21/4)^2$. $21/4$-თან უახლოესი ინდექსია $5$, ხოლო ყველაზე შორეული არის $20$. ამიტომ პირველი ოცი წევრიდან უდიდესია $a_5=70$, უმცირესი კი $a_{20}=-365$. დარჩენილი წევრები $19$-ის ტოლია და ამ საზღვრებშია.<br><br><strong>პასუხი:</strong> უდიდესია $70$, უმცირესი $-365$.",
    area: "algebra",
    topics: ["quadratic-func","max-min"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "დაამტკიცეთ, რომ ნებისმიერი ნატურალური $n>1$ რიცხვისათვის სრულდება შემდეგი ტოლობა:<br>$1\\cdot2+2\\cdot3+3\\cdot4+\\ldots+(n-1)\\cdot n=\\frac{n(n-1)(n+1)}{3}$",
    options: [],
    solution: "ყოველი $k$-სთვის $3k(k+1)=k(k+1)(k+2)-(k-1)k(k+1)$. შევკრიბოთ $k=1$-დან $n-1$-მდე. ყველა შუალედური ნამრავლი ურთიერთგაუქმდება და დარჩება $(n-1)n(n+1)-0$. სამზე გაყოფით მივიღებთ მოცემულ ტოლობას.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "$A_{1}A_{2}A_{3}\\ldots A_{30}$ წესიერ $30$-კუთხედზე შემოხაზულია $O$ ცენტრის მქონე წრეწირი. იპოვეთ კუთხე $A_{1}A_{5}$ დიაგონალსა და $OA_{4}$ რადიუსს შორის.",
    options: [],
    solution: "მეზობელ რადიუსებს შორის ცენტრალური კუთხეა $360^\\circ/30=12^\\circ$. $OA_3$ არის $A_1A_5$ ქორდის შუამართობის მიმართულება, რადგან $A_3$ რკალის შუაწერტილია. $OA_4$ მასთან $12^\\circ$-ს ქმნის, ამიტომ ქორდის წრფესთან მცირე კუთხეა $90^\\circ-12^\\circ$.<br><br><strong>პასუხი:</strong> $78^\\circ$.",
    area: "geometry",
    topics: ["regular-polygon"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "იპოვეთ ოთხი ნატურალური $n$ რიცხვი, რომელთათვისაც შესრულდება $5n+7\\equiv3n+4\\pmod{11}$ სადარობა და $50\\le n\\le100$ უტოლობა.",
    options: [],
    solution: "სადარობა ტოლფასია $2n\\equiv-3\\equiv8\\pmod{11}$-ის. რადგან $2$ და $11$ ურთიერთმარტივია, $n\\equiv4\\pmod{11}$. $n=11k+4$ შუალედში $50\\le n\\le100$ მოთავსდება $k=5,6,7,8$-ისთვის.<br><br><strong>პასუხი:</strong> $59,70,81,92$.",
    area: "algebra",
    topics: ["divisibility","linear-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "წესიერი $8$-კუთხედის ფართობი არის $Q=\\frac{2\\sqrt{2}}{\\pi}$. იპოვეთ მასზე შემოხაზულ და მასში ჩახაზულ წრეწირებს შორის მოთავსებული რგოლის ფართობი. შეგიძლიათ გამოიყენოთ, რომ $\\sin 22{,}5^\\circ =\\frac{\\sqrt{2-\\sqrt{2}}}{2}$.",
    options: [],
    solution: "თუ შემოხაზული და ჩახაზული წრეების რადიუსებია $R,r$, ცენტრიდან გავლებული რადიუსებით რვაკუთხედის ფართობია $8\\cdot R^2\\sin45^\\circ/2=2\\sqrt2R^2$. ამიტომ $R^2=1/\\pi$. ასევე $r=R\\cos22{,}5^\\circ$. რგოლის ფართობია $\\pi(R^2-r^2)=\\pi R^2\\sin^222{,}5^\\circ$.<br><br><strong>პასუხი:</strong> $\\dfrac{2-\\sqrt2}{4}$.",
    area: "geometry",
    topics: ["regular-polygon","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა ისეთი მნიშვნელობა, რომელთათვისაც $x^{2}+ax+a-3=0$ განტოლების ერთი ამონახსნი იქნება $(-3; -1)$ შუალედში, მეორე კი — $(1; 2)$ შუალედში.",
    options: [],
    solution: "მოვნიშნოთ მარცხენა მხარე $f(x)$-ით. ორი ფესვი მოცემულ ღია შუალედებშია ზუსტად მაშინ, როცა $f(-3)>0$, $f(-1)<0$, $f(1)<0$ და $f(2)>0$. აუცილებლობა გამომდინარეობს ზემოთ გახსნილი პარაბოლის ნიშნებიდან, საკმარისობა კი უწყვეტობიდან. ჩასმით გვაქვს $6-2a>0$, $-2<0$, $2a-2<0$ და $1+3a>0$.<br><br><strong>პასუხი:</strong> $a\\in(-1/3;1)$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "წესიერი ექვსკუთხედის ექვსივე წვეროდან შემოხაზულია წრეწირი, რომელთაგან თითოეული ამ ექვსკუთხედზე შემოხაზული წრეწირის ტოლია. იპოვეთ ნახაზზე გამუქებული ფიგურის ფართობი, თუ ექვსკუთხედის გვერდი $a$-ს ტოლია.",
    options: [],
    solution: "ყოველი ფურცელი შედგება ორი ერთნაირი წრიული სეგმენტისგან. ფურცლის ბოლოებია ცენტრი და ერთი წვერო, ხოლო მისი რკალების ცენტრები ამ წვეროს ორი მეზობელია. თითოეული სეგმენტის ქორდაც და რადიუსიც $a$-ს უდრის, ამიტომ შესაბამისი ცენტრალური კუთხეა $60^\\circ$. ერთი სეგმენტის ფართობია $\\pi a^2/6-\\sqrt3a^2/4$. ფურცლების შიდა არეები არ იკვეთება და სულ არის ექვსი ფურცელი, ანუ თორმეტი სეგმენტი.<br><br><strong>პასუხი:</strong> $(2\\pi-3\\sqrt3)a^2$.",
    image: "quizzes/class-9/images/2018-19-q3-1.webp",
    area: "geometry",
    topics: ["regular-polygon","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
