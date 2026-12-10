quizData = [
//1
{
  question: "ჩამოთვლილთაგან რომლის ტოლია $\\sqrt[16]{8^{12}}$ გამოსახულების მნიშვნელობა?",
  options: ["$4^{\\frac{3}{4}}$", "$2^{\\frac{9}{4}}$", "$8^{\\frac{1}{4}}$", "$2^{\\frac{3}{4}}$", "$8^{\\frac{1}{2}}$", "ყველა წინა პასუხი მცდარია"],
  correct: 1,
  solution: "$\\sqrt[16]{8^{12}} = 8^{\\frac{12}{16}} = 2^{\\frac{3 \\cdot 12}{16}} = 2^{\\frac{9}{4}}$.<br><br><strong>პასუხი:</strong> ბ) $2^{\\frac{9}{4}}$.",
  tags: [],
  area: "algebra",
  topics: ["powers","nth-roots"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//2
{
  question: "ჩამოთვლილთაგან რომელი ტოლობაა ნებისმიერი ორი $A$ და $B$ დამოუკიდებელი ხდომილებისთვის აუცილებლად ჭეშმარიტი? ($p(A)$ — $A$-ს მოხდენის ალბათობაა, $A + B$ გაერთიანებაა, $AB$ თანაკვეთაა)",
  options: [
    "$p(A + B) = 1$",
    "$p(A + B) = p(A) + p(B)$",
    "$p(A) + p(B) = 1$",
    "$p(A + B) = p(A) + p(B) - p(A)p(B)$",
    "$p(AB) = 1$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 3,
  solution: "ნებისმიერი ორი ხდომილებისთვის $p(A + B) = p(A) + p(B) - p(AB)$, ხოლო დამოუკიდებლობის დროს $p(AB) = p(A)p(B)$.<br><br><strong>პასუხი:</strong> დ) $p(A + B) = p(A) + p(B) - p(A)p(B)$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","sets"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//3
{
  question: "ჩამოთვლილთაგან რომელი ტოლობაა ნებისმიერი ორი $A$ და $B$ არათავსებადი ხდომილებისთვის აუცილებლად ჭეშმარიტი? ($p(A)$ — $A$-ს მოხდენის ალბათობაა, $A + B$ გაერთიანებაა, $AB$ თანაკვეთაა)",
  options: [
    "$p(A + B) = 1$",
    "$p(A + B) = p(A) + p(B)$",
    "$p(A) + p(B) = 1$",
    "$p(A + B) = p(A) + p(B) - p(A)p(B)$",
    "$p(AB) = 1$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 1,
  solution: "არათავსებადი ხდომილებებისთვის $AB$ შეუძლებელია, $p(AB) = 0$, ამიტომ $p(A + B) = p(A) + p(B)$.<br><br><strong>პასუხი:</strong> ბ) $p(A + B) = p(A) + p(B)$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","sets"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//4
{
  question: "$ABCD$ პარალელოგრამის $B$ წვეროდან გავლებული სიმაღლეების სიგრძეები $2$-ისა და $3$-ის ტოლია, ამ სიმაღლეებს შორის კუთხე კი $\\alpha$-ს ტოლია. იპოვეთ პარალელოგრამის ფართობი.",
  options: [
    "$6 \\sin \\alpha$",
    "$3 \\sin \\alpha$",
    "$12 \\sin \\alpha$",
    "$\\frac{6}{\\sin \\alpha}$",
    "$\\frac{3}{\\sin \\alpha}$",
    "$\\frac{12}{\\sin \\alpha}$"
  ],
  correct: 3,
  solution: "სიმაღლეები $AD$-სა და $CD$-ს მართობულია, ამიტომ მათ შორის კუთხე პარალელოგრამის კუთხის ტოლია (ან მისი მოსაზღვრე კუთხისა — სინუსი ერთნაირია).<br><br>$B$-დან $CD$-მდე სიმაღლე $AD \\cdot \\sin\\alpha = 3$, ამიტომ $AD = \\dfrac{3}{\\sin\\alpha}$, ხოლო $S = AD \\cdot 2 = \\dfrac{6}{\\sin\\alpha}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{6}{\\sin \\alpha}$.",
  tags: [],
  area: "geometry",
  topics: ["parallelogram"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//5
{
  question: "იპოვეთ $\\vec{a}(\\sqrt[3]{5^7}; 2^{\\frac{5}{6}})$ და $\\vec{b}(-\\sqrt[6]{2^5}; 5^{\\frac{7}{3}})$ ვექტორებს შორის კუთხე.",
  options: ["$180^{\\circ}$", "$150^{\\circ}$", "$135^{\\circ}$", "$120^{\\circ}$", "$90^{\\circ}$", "$60^{\\circ}$"],
  correct: 4,
  solution: "$\\vec{a}\\left(5^{\\frac{7}{3}}; 2^{\\frac{5}{6}}\\right)$, $\\vec{b}\\left(-2^{\\frac{5}{6}}; 5^{\\frac{7}{3}}\\right)$.<br><br>$\\vec{a} \\cdot \\vec{b} = -5^{\\frac{7}{3}} \\cdot 2^{\\frac{5}{6}} + 2^{\\frac{5}{6}} \\cdot 5^{\\frac{7}{3}} = 0$, კუთხე $90^\\circ$.<br><br><strong>პასუხი:</strong> ე) $90^{\\circ}$.",
  tags: [],
  area: "geometry",
  topics: ["vectors","nth-roots"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//6
{
  image: "quizzes/class-9/images/image6.webp",
  question: "კამათელი გააგორეს $10$-ჯერ. მოცემულია მიღებული შედეგების ფარდობითი სიხშირეთა ცხრილი. ამ მონაცემების მიხედვით იპოვეთ შედეგების მოდის, მედიანისა და საშუალოს ჯამი.",
  options: ["$10$", "$9$", "$11$", "$10{,}5$", "$9{,}5$", "$11{,}5$"],
  correct: 0,
  solution: "ცხრილის მიხედვით $1$ მოვიდა $1$-ჯერ, $2$ — $2$-ჯერ, $3$ — $3$-ჯერ, $4$ — $4$-ჯერ.<br><br>მოდა $4$, მედიანა (მე-$5$ და მე-$6$ მნიშვნელობა) $3$, საშუალო $\\dfrac{1 + 4 + 9 + 16}{10} = 3$.<br><br>ჯამი $4 + 3 + 3 = 10$.<br><br><strong>პასუხი:</strong> ა) $10$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","statistics"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//7
{
  question: "მიმდევრობა, რომელიც $a_{n} = (-2)^{n}$ ზოგადი წევრის ფორმულით მოიცემა, არის ...",
  options: ["ზრდადი", "კლებადი", "შემოსაზღვრული", "მუდმივი", "არითმეტიკული პროგრესია", "ყველა წინა პასუხი მცდარია"],
  correct: 5,
  solution: "$-2, 4, -8, 16, \\ldots$ — ნიშანი მონაცვლეობს და მოდული იზრდება. მიმდევრობა არც ზრდადია, არც კლებადი, არც შემოსაზღვრული, არც მუდმივი; სხვაობები ტოლი არ არის.<br><br><strong>პასუხი:</strong> ვ) ყველა წინა პასუხი მცდარია.",
  tags: [],
  area: "algebra",
  topics: ["arithmetic-prog"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//8
{
  question: "იპოვეთ $f(x) = \\frac{3x - 4}{5x - 6}$ ფუნქციის მნიშვნელობათა სიმრავლე.",
  options: [
    "$\\mathbb{R} \\setminus (-\\frac{1}{2})$",
    "$\\mathbb{R} \\setminus (-\\frac{4}{5})$",
    "$\\mathbb{R} \\setminus (\\frac{4}{3})$",
    "$\\mathbb{R} \\setminus (\\frac{6}{5})$",
    "$\\mathbb{R} \\setminus (\\frac{2}{3})$",
    "$\\mathbb{R} \\setminus (\\frac{3}{5})$"
  ],
  correct: 5,
  solution: "$\\dfrac{3x - 4}{5x - 6} = \\dfrac{3}{5} - \\dfrac{2}{5(5x - 6)}$. მეორე შესაკრები ყველა არანულოვან მნიშვნელობას იღებს.<br><br><strong>პასუხი:</strong> ვ) $\\mathbb{R} \\setminus (\\frac{3}{5})$.",
  tags: [],
  area: "algebra",
  topics: ["function-basics"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//9
{
  question: "ტრაპეციაში დიაგონალების გატარებით მიღებული ოთხი სამკუთხედის ფართობებიდან უმცირესი $2$-ის, უდიდესი კი $3$-ის ტოლია. იპოვეთ ტრაპეციის ფართობი.",
  options: ["$4\\sqrt{5}$", "$4\\sqrt{6}$", "$9$", "$10$", "$(\\sqrt{2} + \\sqrt{3})^{2}$", "$7{,}5$"],
  correct: 4,
  solution: "უმცირესი და უდიდესი ფართობი ფუძეებთან მდებარე სამკუთხედებისაა, ხოლო ფერდებთან მდებარე ორის ფართობი $\\sqrt{2 \\cdot 3} = \\sqrt{6}$.<br><br>$S = 2 + 3 + 2\\sqrt{6} = (\\sqrt{2} + \\sqrt{3})^2$.<br><br><strong>პასუხი:</strong> ე) $(\\sqrt{2} + \\sqrt{3})^{2}$.",
  tags: [],
  area: "geometry",
  topics: ["trapezoid"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//10
{
  question: "$2\\sqrt{3}$-ის ტოლ რადიუსიან წრეში გავლებულია ორი არაგადამკვეთი და არაპარალელური $2\\sqrt{6}$ და $6$ სიგრძის ქორდა. იპოვეთ ამ ქორდებს შორის მოქცეული წრის ნაწილის ფართობი.",
  options: [
    "$6\\pi + 5 + 3\\sqrt{3}$",
    "$6\\pi + 3 + 5\\sqrt{3}$",
    "$5\\pi + 6 + 3\\sqrt{3}$",
    "$5\\pi + 3 + 6\\sqrt{3}$",
    "$3\\pi + 6 + 5\\sqrt{3}$",
    "$3\\pi + 5 + 6\\sqrt{3}$"
  ],
  correct: 2,
  solution: "$R^2 = 12$. $2\\sqrt{6}$ სიგრძის ქორდა $90^\\circ$-იან რკალს მოჭიმავს ($\\sin 45^\\circ = \\frac{\\sqrt{6}}{2\\sqrt{3}}$), $6$ სიგრძისა — $120^\\circ$-იანს.<br><br>სეგმენტები: $6\\left(\\dfrac{\\pi}{2} - 1\\right) = 3\\pi - 6$ და $6\\left(\\dfrac{2\\pi}{3} - \\dfrac{\\sqrt{3}}{2}\\right) = 4\\pi - 3\\sqrt{3}$.<br><br>ქორდებს შორის: $12\\pi - (3\\pi - 6) - (4\\pi - 3\\sqrt{3}) = 5\\pi + 6 + 3\\sqrt{3}$.<br><br><strong>პასუხი:</strong> გ) $5\\pi + 6 + 3\\sqrt{3}$.",
  tags: [],
  area: "geometry",
  topics: ["chords-tangents"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
//11
{
  question: "დადებითწევრებიანი, უსასრულოდ კლებადი გეომეტრული პროგრესიის წევრთა ჯამი $4$-ჯერ მეტია მისი პირველი და მეორე წევრის ჯამზე. იპოვეთ ამ პროგრესიის მნიშვნელი.",
  options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{1}{3}$", "$\\frac{\\sqrt{2}}{3}$", "$\\frac{\\sqrt{3}}{3}$"],
  correct: 2,
  solution: "$\\dfrac{b_1}{1 - q} = 4b_1(1 + q)$, $1 = 4(1 - q^2)$, $q^2 = \\dfrac{3}{4}$.<br><br>$q > 0$, ამიტომ $q = \\dfrac{\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{\\sqrt{3}}{2}$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//12
{
  question: "იპოვეთ ყველა დადებითი, უკვეცი, $10$-ზე ნაკლები წილადის ჯამი, რომელთა მნიშვნელი $3$-ის ტოლია.",
  options: ["$100$", "$70$", "$105$", "$90$", "$85$", "$115$"],
  correct: 0,
  solution: "წილადები $\\dfrac{k}{3}$, სადაც $1 \\le k \\le 29$ და $k$ არ იყოფა $3$-ზე.<br><br>$k$-ების ჯამი $435 - 3(1 + 2 + \\ldots + 9) = 435 - 135 = 300$, წილადების ჯამი $\\dfrac{300}{3} = 100$.<br><br><strong>პასუხი:</strong> ა) $100$.",
  tags: [],
  area: "algebra",
  topics: ["arithmetic-prog"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//13
{
  question: "იპოვეთ $[ \\{ x \\} ] = [ \\{ x \\} ]$ განტოლების ამონახსნთა სიმრავლე ($[\\ldots]$ მთელი ნაწილი, $\\{\\ldots\\}$ წილადი ნაწილი).",
  options: ["$\\mathbb{R}$", "∅", "$\\{0; 1\\}$", "$(0; 1)$", "$[0; 1]$", "ყველა წინა პასუხი მცდარია"],
  correct: 0,
  solution: "განტოლების ორივე მხარე ერთი და იგივე გამოსახულებაა, რომელიც ყველა ნამდვილ $x$-ზეა განსაზღვრული. ტოლობა ყოველთვის სრულდება.<br><br><strong>პასუხი:</strong> ა) $\\mathbb{R}$.",
  tags: [],
  area: "algebra",
  topics: ["integer-part"],
  grade: 9,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//14
{
  question: "სამკუთხედის გვერდების სიგრძეებია $13$, $14$ და $15$. ამ სამკუთხედის სიმაღლეების სიგრძეებია $m$, $n$ და $k$. იპოვეთ $\\frac{1}{m} + \\frac{1}{n} + \\frac{1}{k}$ ჯამის მნიშვნელობა.",
  options: ["$\\frac{6}{19}$", "$\\frac{5}{16}$", "$\\frac{4}{13}$", "$\\frac{3}{10}$", "$\\frac{2}{7}$", "$\\frac{1}{4}$"],
  correct: 5,
  solution: "ჰერონის ფორმულით $S = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$. $\\dfrac{1}{h_a} = \\dfrac{a}{2S}$.<br><br>$\\dfrac{13 + 14 + 15}{2 \\cdot 84} = \\dfrac{42}{168} = \\dfrac{1}{4}$.<br><br><strong>პასუხი:</strong> ვ) $\\frac{1}{4}$.",
  tags: [],
  area: "geometry",
  topics: ["cevians"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//15
{
  question: "იპოვეთ წესიერი სამკუთხედის ფართობის შეფარდება მასზე შემოხაზულ და მასში ჩახაზულ წრეწირებს შორის მოქცეულ რგოლის ფართობთან.",
  options: [
    "$\\frac{3\\sqrt{2}}{\\pi}$",
    "$\\frac{3}{\\pi}$",
    "$\\frac{3\\sqrt{3}}{\\pi}$",
    "$\\frac{\\sqrt{3}}{\\pi}$",
    "$\\frac{2\\sqrt{3}}{\\pi}$",
    "$\\frac{2}{\\pi}$"
  ],
  correct: 3,
  solution: "$R^2 - r^2 = \\left(\\dfrac{a}{2}\\right)^2$ (ცენტრი, გვერდის შუაწერტილი და წვერო). რგოლის ფართობი $\\dfrac{\\pi a^2}{4}$.<br><br>$\\dfrac{\\frac{\\sqrt{3}}{4}a^2}{\\frac{\\pi a^2}{4}} = \\dfrac{\\sqrt{3}}{\\pi}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{\\sqrt{3}}{\\pi}$.",
  tags: [],
  area: "geometry",
  topics: ["regular-polygon","inscribed-circum"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//16
{
  question: "ექვს წევრიანი გეომეტრული პროგრესიის წევრების ჯამი $28$-ჯერ მეტია ბოლო სამი წევრის ჯამზე. იპოვეთ ამ პროგრესიის მნიშვნელი.",
  options: ["$-\\frac{1}{2}$", "$-\\frac{1}{3}$", "$-\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{4}$"],
  correct: 4,
  solution: "პირველი სამი წევრის ჯამი $S_3$, ბოლო სამისა $q^3S_3$. $\\dfrac{S_3(1 + q^3)}{q^3S_3} = 28$.<br><br>$1 + q^3 = 28q^3$, $q^3 = \\dfrac{1}{27}$, $q = \\dfrac{1}{3}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{1}{3}$.",
  tags: [],
  area: "algebra",
  topics: ["geometric-prog"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//17
{
  question: "ნებისმიერი ნატურალური $n$ რიცხვისათვის $a_{n}$ მიმდევრობის პირველი $n$ წევრის საშუალო არითმეტიკული $2n - 1$-ის ტოლია. იპოვეთ $a_{1} + a_{4} + a_{7}$.",
  options: ["$12$", "$36$", "$39$", "$48$", "$60$", "$65$"],
  correct: 2,
  solution: "$S_n = n(2n - 1)$, $a_n = S_n - S_{n-1} = 4n - 3$.<br><br>$a_1 + a_4 + a_7 = 1 + 13 + 25 = 39$.<br><br><strong>პასუხი:</strong> გ) $39$.",
  tags: [],
  area: "prob-stats",
  topics: ["statistics"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//18
{
  question: "იპოვეთ $a$ პარამეტრის ყველა იმ დადებითი მნიშვნელობათა სიმრავლე, რომელთათვისაც $\\frac{x - 1}{x - a} < 0$ უტოლობას ექნება ორი მთელი ამონახსნი.",
  options: ["$(0; 1)$", "$[1; 2]$", "$[2; 3)$", "$(3; 4]$", "$[4; 5]$", "$(5; 6)$"],
  correct: 3,
  solution: "ამონახსნები $1$-სა და $a$-ს შორისაა (ბოლოების გარეშე). $0 < a < 1$-ზე მთელი ამონახსნი არ არის. $a > 1$-ზე $(1; a)$ ზუსტად $2$-სა და $3$-ს შეიცავს, როცა $3 < a \\le 4$.<br><br><strong>პასუხი:</strong> დ) $(3; 4]$.",
  tags: [],
  area: "algebra",
  topics: ["function-basics","linear-ineq","interval-method"],
  grade: 9,
  difficulty: 3,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//19
{
  question: "$ABC$ სამკუთხედის ფართობი $1$-ის ტოლია. $N$ წერტილი $AC$ გვერდის შუაწერტილია, ხოლო $BC$ გვერდზე აღებულია ისეთი $M$ წერტილი, რომ $BM : MC = 1:2$. $AM$ და $BN$ მონაკვეთები $O$ წერტილში იკვეთებიან. იპოვეთ $OMCN$ ოთხკუთხედის ფართობი.",
  options: ["$\\frac{9}{20}$", "$\\frac{11}{20}$", "$\\frac{7}{16}$", "$\\frac{9}{16}$", "$\\frac{5}{12}$", "$\\frac{7}{12}$"],
  correct: 4,
  solution: "$B(0; 0)$, $C(3; 0)$, $A(0; h)$: $M(1; 0)$, $N\\left(1{,}5; \\frac{h}{2}\\right)$. $AM$ და $BN$ იკვეთება $O\\left(0{,}75; \\frac{h}{4}\\right)$-ში.<br><br>$S_{OMCN} = \\dfrac{5h}{8}$, $S_{ABC} = \\dfrac{3h}{2}$. შეფარდება $\\dfrac{5}{12}$, ამიტომ $S_{OMCN} = \\dfrac{5}{12}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{5}{12}$.",
  tags: [],
  area: "algebra",
  topics: ["proportion"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//20
{
  question: "იპოვეთ მანძილი $A(-1;5)$ წერტილიდან $B(3;2)$ და $C(1;-2)$ წერტილებზე გამავალ წრფემდე.",
  options: ["$\\frac{11}{\\sqrt{5}}$", "$5$", "$2\\sqrt{6}$", "$\\frac{14}{3}$", "$\\frac{24}{5}$", "$\\frac{12\\sqrt{5}}{5}$"],
  correct: 0,
  solution: "$BC$ წრფე: $2x - y - 4 = 0$.<br><br>$d = \\dfrac{|-2 - 5 - 4|}{\\sqrt{5}} = \\dfrac{11}{\\sqrt{5}}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{11}{\\sqrt{5}}$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//21
{
  question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობათა სიმრავლე, რომელთათვისაც $y = x^{2} - 2x + a$ და $y = x^{2} - 4x + 2a$ ფუნქციების გრაფიკების წვეროები $y = 2x$ ფუნქციის გრაფიკის სხვადასხვა მხარეს მდებარეობენ (იგულისხმება, არცერთი წვერო არ მდებარეობს $y = 2x$ ფუნქციის გრაფიკზე).",
  options: [
    "$(\\frac{5}{2}; \\frac{9}{2})$",
    "$(\\frac{1}{2}; \\frac{9}{2})$",
    "$(0; 5)$",
    "$(\\frac{3}{2}; \\frac{7}{2})$",
    "$(1; 2)$",
    "$(3; 4)$"
  ],
  correct: 5,
  solution: "წვეროები: $(1; a - 1)$ და $(2; 2a - 4)$. $y - 2x$-ის მნიშვნელობები: $a - 3$ და $2a - 8$.<br><br>სხვადასხვა მხარეს: $(a - 3)(2a - 8) < 0$, $3 < a < 4$.<br><br><strong>პასუხი:</strong> ვ) $(3; 4)$.",
  tags: [],
  area: "algebra",
  topics: ["function-basics","quadratic-func"],
  grade: 9,
  difficulty: 3,
  type: ["graph"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//22
{
  question: "$y = f(x)$ კვადრატული ფუნქციისათვის ცნობილია, რომ $f(50) < 0$, $f(100) > 0$, $f(150) > 0$ და $f(200) < 0$. ჩამოთვლილთაგან რომელი აუცილებლად ჭეშმარიტია?",
  options: ["$f(75) = 0$", "$f(125) > 0$", "$f(175) < 0$", "$f(75) < 0$", "$f(125) = 0$", "$f(175) > 0$"],
  correct: 1,
  solution: "ფუნქცია ნიშანს იცვლის $(50; 100)$-სა და $(150; 200)$-ში, ანუ ფესვები სწორედ ამ შუალედებშია, ხოლო შტოები ქვევითაა. ფესვებს შორის $f > 0$, ამიტომ $f(125) > 0$. დანარჩენი ვარიანტები ფესვების მდებარეობაზეა დამოკიდებული.<br><br><strong>პასუხი:</strong> ბ) $f(125) > 0$.",
  tags: [],
  area: "algebra",
  topics: ["linear-ineq"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//23
{
  question: "ჩამოთვლილთაგან რომელი მარტივი რიცხვი შეიძლება იყოს $p$, თუ რომელიღაც $a$, $b$ და $c$ ნატურალური რიცხვებისათვის სრულდება $a \\equiv b - 5~(mod~p)$, $b \\equiv c - 15~(mod~p)$ და $c \\equiv a - 7~(mod~p)$ სადარობები?",
  options: ["$p = 2$", "$p = 3$", "$p = 5$", "$p = 7$", "$p = 11$", "$p = 13$"],
  correct: 1,
  solution: "სამივე სადარობის შეკრებით: $a + b + c \\equiv a + b + c - 27 \\pmod p$, ანუ $p \\mid 27$.<br><br>$p = 3$.<br><br><strong>პასუხი:</strong> ბ) $p = 3$.",
  tags: [],
  area: "algebra",
  topics: ["divisibility","prime-factor"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//24
{
  question: "$n$ კენტი რიცხვია. წესიერ $n$-კუთხედში ერთი წვეროდან გავლებულ ყველაზე პატარა სიგრძის და ყველაზე დიდი სიგრძის მქონე დიაგონალებს შორის კუთხე $199$-ჯერ მეტია იმავე წვეროდან გავლებულ ორ ყველაზე დიდი სიგრძის დიაგონალს შორის. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $n$?",
  options: ["$199$", "$203$", "$403$", "$207$", "$397$", "$197$"],
  correct: 2,
  solution: "ერთი წვეროდან გავლებულ დიაგონალებს შორის კუთხე ჩახაზული კუთხეა: ყოველ „ნაბიჯზე“ $\\dfrac{180^\\circ}{n}$. ორ უდიდეს დიაგონალს შორის — ერთი ნაბიჯი.<br><br>უმცირესი დიაგონალი მეორე მეზობელზე მიდის, უდიდესები — $\\frac{n - 1}{2}$-ე და $\\frac{n + 1}{2}$-ე წვეროზე. მათ შორის $\\frac{n - 5}{2}$ ან $\\frac{n - 3}{2}$ ნაბიჯია.<br><br>$\\frac{n - 5}{2} = 199$-დან $n = 403$ ($\\frac{n - 3}{2} = 199$-დან $n = 401$, რაც ჩამონათვალში არ არის).<br><br><strong>პასუხი:</strong> გ) $403$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

//25
{
  question: "$ABC$ სამკუთხედში $M$ მედიანების გადაკვეთის წერტილია. გამოსახეთ $\\vec{AM}$ ვექტორი $\\vec{AB} = \\vec{x}$ და $\\vec{AC} = \\vec{y}$ ვექტორების საშუალებით.",
  options: [
    "$\\frac{\\vec{x} + 2\\vec{y}}{3}$",
    "$\\frac{\\vec{x} + \\vec{y}}{4}$",
    "$\\frac{\\vec{x} + \\vec{y}}{2}$",
    "$\\frac{2\\vec{x} + 2\\vec{y}}{5}$",
    "$\\frac{2\\vec{x} + 2\\vec{y}}{3}$",
    "$\\frac{\\vec{x} + \\vec{y}}{3}$"
  ],
  correct: 5,
  solution: "$\\vec{AM} = \\dfrac{2}{3}$ მედიანისა: $\\dfrac{2}{3} \\cdot \\dfrac{\\vec{x} + \\vec{y}}{2} = \\dfrac{\\vec{x} + \\vec{y}}{3}$.<br><br><strong>პასუხი:</strong> ვ) $\\frac{\\vec{x} + \\vec{y}}{3}$.",
  tags: [],
  area: "geometry",
  topics: ["notable-points","vectors"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
