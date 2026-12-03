quizData = [
  //1
  {
    question: "შემდეგი ოთხი ფუნქციიდან რომელ ორს აქვს ერთნაირი მნიშვნელობათა სიმრავლე?<br>I. $y=\\lvert \\cos 3x-3\\rvert$<br>II. $y=\\cos 3x-3$<br>III. $y=\\cos^{2}3x-3$<br>IV. $y=\\lvert \\cos 3x\\rvert-3$",
    options: ["I და II", "I და III", "I და IV", "II და III", "II და IV", "III და IV"],
    correct: 5,
    solution: "$t=\\cos3x\\in[-1;1]$. I: $|t-3|=3-t\\in[2;4]$. II: $[-4;-2]$. III: $t^2-3\\in[-3;-2]$. IV: $|t|-3\\in[-3;-2]$.<br><br><strong>პასუხი:</strong> ვ) III და IV.",
    area: "algebra",
    topics: ["trig-ineq","function-basics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "იპოვეთ $\\sin x+\\sin y$ გამოსახულების უდიდესი მნიშვნელობა, თუ $x+y=\\frac{\\pi}{3}$.",
    options: ["$\\frac{\\sqrt{2}}{2}$", "$2$", "$\\frac{\\sqrt{3}}{2}$", "$\\sqrt{2}$", "$1$", "$\\sqrt{3}$"],
    correct: 4,
    solution: "$\\sin x+\\sin y=2\\sin\\dfrac{x+y}{2}\\cos\\dfrac{x-y}{2}=2\\sin\\dfrac\\pi6\\cos\\dfrac{x-y}{2}=\\cos\\dfrac{x-y}{2}$.<br><br>უდიდესი მნიშვნელობა $1$ ($x=y=\\dfrac\\pi6$).<br><br><strong>პასუხი:</strong> ე) $1$.",
    area: "algebra",
    topics: ["max-min","product-sum"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "გამოთვალეთ $\\cos 15^\\circ -\\sin 15^\\circ$.",
    options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{6}-\\sqrt{2}}{2}$", "$\\frac{1}{\\sqrt{2}}$", "$\\frac{\\sqrt{3}}{2}$", "$\\sqrt{3}-1$", "$\\frac{\\sqrt{2}-1}{2}$"],
    correct: 2,
    solution: "$\\cos15^\\circ-\\sin15^\\circ=\\sqrt2\\cos(15^\\circ+45^\\circ)=\\sqrt2\\cdot\\dfrac12=\\dfrac{1}{\\sqrt2}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{\\sqrt{2}}$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "პრიზმაში წახნაგების, წვეროებისა და წიბოების რაოდენობა ადგენენ გეომეტრიულ პროგრესიას. რამდენი დიაგონალი აქვს ამ პრიზმას?",
    options: ["$18$", "$30$", "$9$", "$10$", "$28$", "$14$"],
    correct: 0,
    solution: "$n$-კუთხა პრიზმას აქვს $n+2$ წახნაგი, $2n$ წვერო და $3n$ წიბო. $(2n)^2=(n+2)\\cdot3n$, $n=6$.<br><br>ექვსკუთხა პრიზმის ყოველი წვეროდან გამოდის $n-3=3$ დიაგონალი მეორე ფუძის არამეზობელ წვეროებთან: სულ $6\\cdot3=18$.<br><br><strong>პასუხი:</strong> ა) $18$.",
    area: "algebra",
    topics: ["geometric-prog","prism"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "$ABCDA_{1}B_{1}C_{1}D_{1}$ წესიერი პრიზმის დიაგონალი ფუძესთან ადგენს $60^\\circ$-ს. იპოვეთ $\\cos \\angle B_{1}DC$.",
    options: ["$\\frac{3}{\\sqrt{10}}$", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{1}{2}$", "$\\frac{\\sqrt{6}}{4}$", "$\\frac{1}{2\\sqrt{2}}$", "$\\frac{\\sqrt{10}}{5}$"],
    correct: 4,
    solution: "ფუძე კვადრატია გვერდით $a$, დიაგონალი $a\\sqrt2$, ამიტომ პრიზმის დიაგონალი $DB_1=\\dfrac{a\\sqrt2}{\\cos60^\\circ}=2\\sqrt2a$.<br><br>$CB_1\\perp DC$ ($DC$ მართობულია $BCC_1B_1$ წახნაგის), ამიტომ $\\cos\\angle B_1DC=\\dfrac{DC}{DB_1}=\\dfrac{a}{2\\sqrt2a}=\\dfrac{1}{2\\sqrt2}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{1}{2\\sqrt{2}}$.",
    area: "prob-stats",
    topics: ["combinatorics","prism"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "გამოთვალეთ $\\operatorname{ctg}\\frac{\\pi}{8}-\\operatorname{tg}\\frac{\\pi}{8}$.",
    options: ["$2\\sqrt{2}$", "$\\sqrt{2}+1$", "$\\sqrt{2}$", "$2$", "$-1$", "$\\sqrt{2}-1$"],
    correct: 3,
    solution: "$\\operatorname{ctg}x-\\operatorname{tg}x=\\dfrac{\\cos^2x-\\sin^2x}{\\sin x\\cos x}=2\\operatorname{ctg}2x$.<br><br>$x=\\dfrac\\pi8$: $2\\operatorname{ctg}\\dfrac\\pi4=2$.<br><br><strong>პასუხი:</strong> დ) $2$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "იპოვეთ $\\cos \\frac{\\alpha}{2}$, თუ $\\sin \\alpha=-\\frac{12}{13}$ და $\\frac{\\pi}{2}<\\alpha<\\frac{3\\pi}{2}$.",
    options: ["$\\frac{3}{\\sqrt{13}}$", "$-\\frac{2}{\\sqrt{13}}$", "$-\\frac{5}{13}$", "$-\\frac{3}{\\sqrt{13}}$", "$\\frac{2}{\\sqrt{13}}$", "$\\frac{5}{13}$"],
    correct: 1,
    solution: "$\\sin\\alpha<0$ და $\\dfrac\\pi2<\\alpha<\\dfrac{3\\pi}{2}$ — III მეოთხედი: $\\cos\\alpha=-\\dfrac5{13}$. $\\dfrac\\alpha2\\in\\left(\\dfrac\\pi2;\\dfrac{3\\pi}4\\right)$, კოსინუსი უარყოფითია.<br><br>$\\cos^2\\dfrac\\alpha2=\\dfrac{1+\\cos\\alpha}{2}=\\dfrac4{13}$, $\\cos\\dfrac\\alpha2=-\\dfrac{2}{\\sqrt{13}}$.<br><br><strong>პასუხი:</strong> ბ) $-\\frac{2}{\\sqrt{13}}$.",
    area: "algebra",
    topics: ["trig-ineq"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "ჩამოთვლილთაგან რომელი წარმოადგენს $x^{3}-3x=3x^{2}-1$ განტოლების ამონახსნს?",
    options: ["$\\operatorname{tg}\\frac{\\pi}{10}$", "$\\operatorname{ctg}\\frac{3\\pi}{4}$", "$\\cos \\frac{\\pi}{12}$", "$\\operatorname{tg}\\frac{\\pi}{18}$", "$\\sin \\frac{\\pi}{4}$", "$\\operatorname{ctg}\\frac{\\pi}{9}$"],
    correct: 1,
    solution: "$x^3-3x^2-3x+1=0$; $x=-1$: $-1-3+3+1=0$ — ფესვია.<br><br>$\\operatorname{ctg}\\dfrac{3\\pi}{4}=-1$.<br><br><strong>პასუხი:</strong> ბ) $\\operatorname{ctg}\\frac{3\\pi}{4}$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "პრიზმის ფუძე კვადრატია და ერთ-ერთი გვერდითი წიბო ფუძის მიმდებარე გვერდებთან ორივესთან $\\alpha$-ს ტოლ მახვილ კუთხეს ადგენს. იპოვეთ დიაგონალური კვეთების ფართობების შეფარდება (მცირე დიდთან).",
    options: ["$\\sqrt{\\sin 2\\alpha}$", "$-\\cos \\alpha$", "$\\sin 2\\alpha$", "$\\operatorname{tg}\\alpha$", "$\\sqrt{-\\cos 2\\alpha}$", "$\\cos \\alpha$"],
    correct: 4,
    solution: "ფუძე $ABCD$ (გვერდი $a$), $\\overrightarrow{AA_1}=(l\\cos\\alpha;\\ l\\cos\\alpha;\\ z)$, სადაც $z^2=l^2(1-2\\cos^2\\alpha)=-l^2\\cos2\\alpha$.<br><br>დიაგონალური კვეთები პარალელოგრამებია: $S_1=|\\overrightarrow{AC}\\times\\overrightarrow{AA_1}|=a\\sqrt2\\cdot z$, $S_2=|\\overrightarrow{BD}\\times\\overrightarrow{AA_1}|=a\\sqrt2\\cdot l$.<br><br>$\\dfrac{S_1}{S_2}=\\dfrac zl=\\sqrt{-\\cos2\\alpha}$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{-\\cos 2\\alpha}$.",
    area: "solid",
    topics: ["prism","area-ratios","cross-sections"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "მართკუთხა პარალელეპიპედის დიაგონალი მის ერთ ბოლოდან გამოსულ წიბოებთან ადგენს $\\alpha$, $\\beta$ და $\\gamma$ კუთხეებს. რომელი ტოლობა იქნება აუცილებლად ჭეშმარიტი?",
    options: ["$\\cos \\alpha\\cos \\beta+\\cos \\beta\\cos \\gamma+\\cos \\gamma\\cos \\alpha=1$", "$\\cos \\alpha\\sin \\beta+\\cos \\beta\\sin \\gamma+\\cos \\gamma\\sin \\alpha=1$", "$\\cos \\alpha+\\cos \\beta+\\cos \\gamma=1$", "$\\cos^{2}\\alpha+\\cos^{2}\\beta+\\cos^{2}\\gamma=1$", "$\\cos \\alpha\\sin \\alpha+\\cos \\beta\\sin \\beta+\\cos \\gamma\\sin \\gamma=1$", "$\\sin \\alpha\\sin \\beta+\\sin \\beta\\sin \\gamma+\\sin \\gamma\\sin \\alpha=1$"],
    correct: 3,
    solution: "წიბოები $a,b,c$, დიაგონალი $d=\\sqrt{a^2+b^2+c^2}$: $\\cos\\alpha=\\dfrac ad$, $\\cos\\beta=\\dfrac bd$, $\\cos\\gamma=\\dfrac cd$.<br><br>$\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=\\dfrac{a^2+b^2+c^2}{d^2}=1$.<br><br><strong>პასუხი:</strong> დ) $\\cos^{2}\\alpha+\\cos^{2}\\beta+\\cos^{2}\\gamma=1$.",
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "იპოვეთ $3\\sin^{2}\\alpha+2\\cos^{2}\\alpha+\\cos \\alpha$ გამოსახულების მაქსიმალური მნიშვნელობა.",
    options: ["$3{,}25$", "$6$", "$3$", "$2$", "$5$", "$4{,}75$"],
    correct: 0,
    solution: "$3\\sin^2\\alpha+2\\cos^2\\alpha+\\cos\\alpha=3-\\cos^2\\alpha+\\cos\\alpha$.<br><br>$c=\\cos\\alpha$: $3-c^2+c$, მაქსიმუმი $c=\\dfrac12$-ზე: $3+\\dfrac14=3{,}25$.<br><br><strong>პასუხი:</strong> ა) $3{,}25$.",
    area: "algebra",
    topics: ["max-min","product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "ცვლადების დასაშვები მნიშვნელობებისათვის ჭეშმარიტია $\\operatorname{tg}\\frac{\\beta-\\alpha}{2}=\\frac{3\\sin \\alpha}{5-3\\cos \\alpha}$ ტოლობა. ჩამოთვლილთაგან, რომელს შეიძლება გაუტოლდეს $\\frac{\\operatorname{tg}\\frac{\\beta}{2}}{\\operatorname{tg}\\frac{\\alpha}{2}}$ შეფარდების მნიშვნელობა?",
    options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 4,
    solution: "$t=\\operatorname{tg}\\dfrac\\alpha2$: $\\dfrac{3\\sin\\alpha}{5-3\\cos\\alpha}=\\dfrac{6t}{5(1+t^2)-3(1-t^2)}=\\dfrac{3t}{1+4t^2}$.<br><br>თუ $u=\\operatorname{tg}\\dfrac\\beta2$, $\\operatorname{tg}\\dfrac{\\beta-\\alpha}{2}=\\dfrac{u-t}{1+ut}$; $u=4t$-ზე ეს $\\dfrac{3t}{1+4t^2}$-ია. ამიტომ $\\dfrac ut=4$.<br><br><strong>პასუხი:</strong> ე) $4$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "რას უდრის $\\cos \\frac{2\\pi}{3}+\\cos \\frac{4\\pi}{3}+\\cos \\frac{5\\pi}{3}$ გამოსახულების მნიშვნელობა.",
    options: ["$-\\frac{1}{4}$", "$-\\frac{3}{2}$", "$\\frac{1}{2}$", "$-\\frac{1}{2}$", "$\\frac{1}{4}$", "$0$"],
    correct: 3,
    solution: "$\\cos\\dfrac{2\\pi}3=-\\dfrac12$, $\\cos\\dfrac{4\\pi}{3}=-\\dfrac12$, $\\cos\\dfrac{5\\pi}{3}=\\dfrac12$.<br><br>ჯამი $-\\dfrac12$.<br><br><strong>პასუხი:</strong> დ) $-\\frac{1}{2}$.",
    area: "algebra",
    topics: ["product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "მართი პარალელეპიპედის $12$-ვე წიბო ერთმანეთის ტოლია. დიაგონალური კვეთების ფართობების შეფარდება $2$-ის ტოლია. იპოვეთ ფუძისა და გვერდითი ზედაპირის ფართობების შეფარდება.",
    options: ["$\\frac{1}{4}$", "$\\frac{\\sqrt{2}}{5}$", "$\\frac{1}{5}$", "$\\frac{1}{2}$", "$\\frac{1}{\\sqrt{5}}$", "$\\frac{1}{3}$"],
    correct: 2,
    solution: "ფუძე რომბია გვერდით $a$, სიმაღლე $a$. დიაგონალური კვეთები $d_1a$ და $d_2a$, ამიტომ $d_1=2d_2$; $d_1^2+d_2^2=4a^2$: $d_2=\\dfrac{2a}{\\sqrt5}$, $d_1=\\dfrac{4a}{\\sqrt5}$.<br><br>$S_{\\text{ფუძე}}=\\dfrac{d_1d_2}{2}=\\dfrac{4a^2}{5}$, $S_{\\text{გვ}}=4a^2$. შეფარდება $\\dfrac15$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{5}$.",
    area: "solid",
    topics: ["prism","area-ratios","cross-sections"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "მართი პრიზმის ფუძე ტრაპეციაა. ფუძის დიაგონალზე გავლებულია ორი სიბრტყე, რომლებიც ფუძისადმი დახრილი არიან $30^\\circ$ და $45^\\circ$-ით და სხვადასხვა გვერდით წიბოებს კვეთენ. იპოვეთ პრიზმის ფუძეში არსებული ტრაპეციის ფუძეების შეფარდება (მცირე დიდთან), თუ კვეთაში ტოლდიდი ფიგურები მიიღება.",
    options: ["$\\frac{\\sqrt{2}}{\\sqrt{3}}$", "$\\frac{1}{\\sqrt{2}}$", "$\\frac{\\sqrt[4]{2}}{\\sqrt[4]{3}}$", "$\\frac{2}{3}$", "$\\frac{1}{\\sqrt{3}}$", "$\\frac{1}{\\sqrt[4]{3}}$"],
    correct: 0,
    solution: "დიაგონალი $AC$ ტრაპეციას ყოფს ორ სამკუთხედად, რომელთა ფუძეები ტრაპეციის ფუძეებია და სიმაღლე საერთოა — ფართობები ფუძეების პროპორციულია. კვეთის ფართობი $=\\dfrac{\\text{გეგმილის ფართობი}}{\\cos\\varphi}$.<br><br>$\\dfrac{S_{\\text{მცირე}}}{\\cos45^\\circ}=\\dfrac{S_{\\text{დიდი}}}{\\cos30^\\circ}$ (მცირე დახრა დიდ სამკუთხედს შეესაბამება), $\\dfrac{S_{\\text{მცირე}}}{S_{\\text{დიდი}}}=\\dfrac{\\cos45^\\circ}{\\cos30^\\circ}=\\dfrac{\\sqrt2}{\\sqrt3}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{\\sqrt{2}}{\\sqrt{3}}$.",
    area: "geometry",
    topics: ["trapezoid","prism"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "ცნობილია, რომ $\\alpha+\\beta=45^\\circ$ და $(1+\\operatorname{tg}\\alpha)(1+\\operatorname{tg}\\beta)=x$. იპოვეთ $x$.",
    options: ["$1$", "$\\sqrt{3}$", "$2$", "$0{,}5$", "$3$", "$4$"],
    correct: 2,
    solution: "$\\operatorname{tg}(\\alpha+\\beta)=1$: $\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta=1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta$.<br><br>$x=1+\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta=2$.<br><br><strong>პასუხი:</strong> გ) $2$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "მართკუთხა $ABC$ სამკუთხედის $BC$ დიდ კათეტზე აღებულია ორი $D$ და $E$ წერტილი. ცნობილია, რომ $AC=CD=DE=EB$ და $\\angle AEC=\\beta$, $\\angle ABC=\\gamma$. რისი ტოლია $\\sin (\\beta+\\gamma)$?",
    options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{1}{3}$", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{1}{\\sqrt{5}}$", "$\\frac{2}{\\sqrt{5}}$"],
    correct: 1,
    solution: "$AC=CD=DE=EB=1$, $BC=3$, $CE=2$.<br><br>$\\operatorname{tg}\\beta=\\dfrac{AC}{CE}=\\dfrac12$, $\\operatorname{tg}\\gamma=\\dfrac{AC}{BC}=\\dfrac13$; $\\operatorname{tg}(\\beta+\\gamma)=\\dfrac{\\frac12+\\frac13}{1-\\frac16}=1$, $\\beta+\\gamma=45^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{\\sqrt{2}}{2}$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "$y=\\sin (2x+2)$ ფუნქციის განსაზღვრის არეა $[0;5]$ შუალედი. იპოვეთ ზრდადობის შუალედი.",
    options: ["$\\left[-\\frac{5\\pi}{4}; -\\frac{3\\pi}{4}\\right]$", "$\\left[\\frac{3\\pi-2}{2}; \\frac{5\\pi-2}{2}\\right]$", "$\\left[\\frac{3\\pi}{4}+1; \\frac{5\\pi}{4}+1\\right]$", "$\\left[\\frac{3\\pi}{4}; \\frac{5\\pi}{4}\\right]$", "$\\left[\\frac{3\\pi}{8}; \\frac{5\\pi}{8}\\right]$", "$\\left[\\frac{3\\pi-4}{4}; \\frac{5\\pi-4}{4}\\right]$"],
    correct: 5,
    solution: "$t=2x+2\\in[2;12]$. $\\sin t$ ზრდადია $\\left[\\dfrac{3\\pi}{2};\\dfrac{5\\pi}{2}\\right]\\approx[4{,}71;7{,}85]$-ზე (ასევე $\\left[\\dfrac{7\\pi}{2};12\\right]$-ზე).<br><br>$x=\\dfrac{t-2}{2}$: $\\left[\\dfrac{3\\pi-4}{4};\\dfrac{5\\pi-4}{4}\\right]$.<br><br><strong>პასუხი:</strong> ვ) $\\left[\\frac{3\\pi-4}{4}; \\frac{5\\pi-4}{4}\\right]$.",
    area: "algebra",
    topics: ["function-basics","function-props"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "წესიერ ექვსკუთხა პრიზმაში გვერდითი წიბო ისე შეეფარდება ფუძის გვერდს, როგორც $\\frac{\\sqrt{5}}{3}$. იპოვეთ პრიზმის დიდი დიაგონალური კვეთის ფართობის შეფარდება ამ პრიზმის გვერდითი ზედაპირის ფართობთან.",
    options: ["$\\frac{\\sqrt{5}}{2\\sqrt{3}}$", "$\\frac{6}{\\sqrt{5}}$", "$\\frac{5}{6}$", "$\\frac{5}{3}$", "$\\frac{1}{3}$", "$\\frac{1}{2\\sqrt{3}}$"],
    correct: 4,
    solution: "ფუძის გვერდი $a$, სიმაღლე $h$. დიდი დიაგონალური კვეთა მართკუთხედია $2a\\times h$, გვერდითი ზედაპირი $6ah$.<br><br>შეფარდება $\\dfrac{2ah}{6ah}=\\dfrac13$ (არ არის დამოკიდებული $h:a$-ზე).<br><br><strong>პასუხი:</strong> ე) $\\frac{1}{3}$.",
    area: "solid",
    topics: ["prism","cross-sections"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "მართი სამკუთხა პრიზმის ფუძე ტოლფერდა მართკუთხა სამკუთხედია, რომლის კათეტი პრიზმის სიმაღლეზე $4$-ჯერ დიდია. ფუძეში კათეტის პარალელურ შუახაზზე ფუძისადმი $45^\\circ$-იანი დახრით გატარებულია ორი სხვადასხვა სიბრტყე. იპოვეთ კვეთაში მიღებული ფიგურების ფართობთა შეფარდება (მცირე დიდთან).",
    options: ["$\\frac{1}{2}$", "$\\frac{3}{5}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$", "$\\frac{2}{5}$", "$\\frac{1}{4}$"],
    correct: 1,
    solution: "$h=1$, $C(0;0)$, $A(4;0)$, $B(0;4)$; შუახაზი $y=2$-ზეა. სიბრტყეები: $z=y-2$ და $z=2-y$, $0\\le z\\le1$.<br><br>გეგმილები: $2\\le y\\le3$ ზოლი სამკუთხედში — $\\displaystyle\\int_2^3(4-y)\\,dy=1{,}5$; $1\\le y\\le2$ — $\\displaystyle\\int_1^2(4-y)\\,dy=2{,}5$. ორივე კვეთა $\\cos45^\\circ$-ზე იყოფა.<br><br>შეფარდება $\\dfrac{1{,}5}{2{,}5}=\\dfrac35$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{3}{5}$.",
    area: "geometry",
    topics: ["midline","prism","isosceles"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "იპოვეთ $4\\cdot\\frac{\\operatorname{tg}\\alpha}{1+\\operatorname{tg}^{2}\\alpha}-3\\cdot\\frac{1-\\operatorname{tg}^{2}\\alpha}{1+\\operatorname{tg}^{2}\\alpha}$ გამოსახულების მაქსიმალური მნიშვნელობა.",
    options: ["$5$", "$7$", "$\\sqrt{13}$", "$4$", "$2\\sqrt{3}$", "$3{,}5$"],
    correct: 2,
    solution: "$\\dfrac{2\\operatorname{tg}\\alpha}{1+\\operatorname{tg}^2\\alpha}=\\sin2\\alpha$, $\\dfrac{1-\\operatorname{tg}^2\\alpha}{1+\\operatorname{tg}^2\\alpha}=\\cos2\\alpha$: გამოსახულება $2\\sin2\\alpha-3\\cos2\\alpha$.<br><br>მაქსიმუმი $\\sqrt{4+9}=\\sqrt{13}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{13}$.",
    area: "algebra",
    topics: ["max-min"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "გამოთვალეთ $\\sin 18^\\circ \\cdot\\cos 36^\\circ \\cdot\\sin 54^\\circ \\cdot\\cos 72^\\circ$ გამოსახულების მნიშვნელობა.",
    options: ["$\\frac{1}{16}$", "$\\frac{1}{4}$", "$\\frac{1}{12}$", "$\\frac{1}{8}$", "$\\frac{1}{20}$", "$\\frac{1}{24}$"],
    correct: 0,
    solution: "$\\sin54^\\circ=\\cos36^\\circ$, $\\cos72^\\circ=\\sin18^\\circ$: ნამრავლი $(\\sin18^\\circ\\cos36^\\circ)^2$.<br><br>$\\sin18^\\circ\\cos36^\\circ=\\dfrac{2\\sin18^\\circ\\cos18^\\circ\\cos36^\\circ}{2\\cos18^\\circ}=\\dfrac{\\sin72^\\circ}{4\\cos18^\\circ}=\\dfrac14$.<br><br>პასუხი $\\dfrac1{16}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{1}{16}$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "ცნობილია, რომ $\\sin \\alpha+\\cos \\alpha=\\frac{1}{2}$. იპოვეთ $\\sin 2\\alpha$ გამოსახულების მნიშვნელობა.",
    options: ["$-\\frac{1}{4}$", "$-\\frac{1}{2}$", "$\\frac{1}{4}$", "$-\\frac{3}{4}$", "$\\frac{1}{2}$", "$-\\frac{3}{8}$"],
    correct: 3,
    solution: "კვადრატში აყვანით: $1+\\sin2\\alpha=\\dfrac14$.<br><br>$\\sin2\\alpha=-\\dfrac34$.<br><br><strong>პასუხი:</strong> დ) $-\\frac{3}{4}$.",
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "$ABCA_{1}B_{1}C_{1}$ დახრილ სამკუთხა პრიზმაში $CC_{1}B_{1}B$ წახნაგი მართკუთხედია და $A_{1}$ წვეროს გეგმილი მეორე ფუძეზე არის $BC$ გვერდის $K$ წერტილი. მაშინ $ABC$ ფუძისათვის აუცილებლად ჭეშმარიტია, რომ ...",
    options: ["$AK$ მედიანაა", "$ABC$ ბლაგვკუთხაა", "$AK$ სიმაღლეა", "$ABC$ მართკუთხაა", "$AK$ ბისექტრისაა", "$ABC$ მახვილკუთხაა"],
    correct: 2,
    solution: "$CC_1B_1B$ მართკუთხედია, ამიტომ გვერდითი წიბოები $BC$-ს მართობულია: $AA_1\\perp BC$. $A_1K\\perp(ABC)$, ამიტომ $A_1K\\perp BC$.<br><br>$BC$ მართობულია $AA_1K$ სიბრტყის, ანუ $AK\\perp BC$ — $AK$ სიმაღლეა.<br><br><strong>პასუხი:</strong> გ) $AK$ სიმაღლეა.",
    area: "prob-stats",
    topics: ["combinatorics","prism","rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "დახრილი სამკუთხა პრიზმის გვერდითი წიბო $1$-ის ტოლია და მასთან მდებარე ორწახნაგა კუთხე $120^\\circ$-ია. ამ წიბოდან დანარჩენ ორ გვერდით წიბოებამდე მანძილებია $2$ და $3$. იპოვეთ ამ პრიზმის უდიდესი ფართობის მქონე გვერდითი წახნაგის ფართობი.",
    options: ["$3\\sqrt{2}$", "$3{,}5$", "$4{,}5$", "$\\sqrt{13}$", "$4$", "$\\sqrt{19}$"],
    correct: 5,
    solution: "წიბოს მართობული კვეთა სამკუთხედია, რომლის ორი გვერდი $2$ და $3$-ია, მათ შორის კუთხე კი $120^\\circ$: მესამე გვერდი $\\sqrt{4+9+6}=\\sqrt{19}$.<br><br>გვერდითი წახნაგის ფართობი $=$ წიბო $\\times$ კვეთის შესაბამისი გვერდი: $2$, $3$, $\\sqrt{19}$.<br><br><strong>პასუხი:</strong> ვ) $\\sqrt{19}$.",
    area: "solid",
    topics: ["prism","angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
