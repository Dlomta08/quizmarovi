quizData = [
  //1
  {
    question: "რამდენი გადაკვეთის წერტილი ექნებათ $y=-x^{3}$ და $y=-\\frac{1}{x^{3}}$ ფუნქციების გრაფიკებს?",
    options: ["არცერთი", "$5$-ზე მეტი", "$5$", "$4$", "$1$", "$2$"],
    correct: 5,
    solution: "$-x^3=-\\dfrac{1}{x^3}$, $x^6=1$, $x=\\pm1$.<br><br>ორი წერტილი: $(1;-1)$ და $(-1;1)$.<br><br><strong>პასუხი:</strong> ვ) $2$.",
    area: "algebra",
    topics: ["function-props","higher-degree"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "იპოვეთ $A$ წერტილის კოორდინატები, თუ მასზე გატარებული $x$ და $y$ ღერძების პარალელური წრფეები არ კვეთენ $f(x)=\\frac{x-199}{x-200}$ ფუნქციის გრაფიკს.",
    options: ["$A(200;199)$", "$A(199;1)$", "$A(200;198)$", "$A(198;1)$", "$A(200;1)$", "$A(199;200)$"],
    correct: 4,
    solution: "$f(x)=\\dfrac{x-200+1}{x-200}=1+\\dfrac{1}{x-200}$.<br><br>გრაფიკი არ კვეთს წრფეებს $x=200$ (განსაზღვრული არ არის) და $y=1$ ($\\dfrac{1}{x-200}\\ne0$). $A(200;1)$.<br><br><strong>პასუხი:</strong> ე) $A(200;1)$.",
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "რამდენი გადაკვეთის წერტილი აქვთ $y=x^{5}$ და $y=x^{12}$ ფუნქციების გრაფიკებს?",
    options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "ოთხზე მეტი"],
    correct: 2,
    solution: "$x^{12}-x^5=x^5(x^7-1)=0$: $x=0$ ან $x=1$.<br><br>ორი წერტილი.<br><br><strong>პასუხი:</strong> გ) ორი.",
    area: "algebra",
    topics: ["function-props","higher-degree"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "$ABCD$ ტრაპეციაში $AC$ და $BD$ დიაგონალები $O$ წერტილში იკვეთება. $AOD$ და $BOC$ სამკუთხედების ფართობები შესაბამისად, $18$ და $2$-ის ტოლია. იპოვეთ $ABCD$ ტრაპეციის ფართობი.",
    options: ["$32$", "$40$", "$16$", "$24$", "$36$", "$44$"],
    correct: 0,
    solution: "$AOD\\sim COB$, ფართობების შეფარდება $9$, ამიტომ $\\dfrac{AO}{OC}=3$. $S_{AOB}=\\dfrac{AO}{OC}\\cdot S_{BOC}=6$, ასევე $S_{COD}=6$.<br><br>$S=18+2+6+6=32$.<br><br><strong>პასუხი:</strong> ა) $32$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "სამკუთხედის ერთი გვერდია $10$, ხოლო დანარჩენი ორი გვერდისადმი გავლებული მედიანები კი — $15$ და $18$. იპოვეთ სამკუთხედის ფართობი.",
    options: ["$41$", "$5$", "$144$", "$48$", "$96$", "$240$"],
    correct: 2,
    solution: "$BC=10$, მედიანები $BB_1=15$, $CC_1=18$, $G$ — მედიანების გადაკვეთა: $BG=10$, $CG=12$.<br><br>$BGC$ ტოლფერდაა ($10;10;12$): სიმაღლე $\\sqrt{100-36}=8$, $S_{BGC}=48$.<br><br>$S_{ABC}=3S_{BGC}=144$.<br><br><strong>პასუხი:</strong> გ) $144$.",
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "ცვლადის დასაშვები მნიშვნელობებისათვის რას უდრის $\\sqrt[4]{x\\cdot\\sqrt[3]{x\\cdot\\sqrt{x}}}$ გამოსახულების მნიშვნელობა?",
    options: ["$x$", "$\\sqrt{x}$", "$\\sqrt[24]{x^3}$", "$\\sqrt[8]{x^3}$", "$\\sqrt[24]{x}$", "$\\sqrt[8]{x}$"],
    correct: 3,
    solution: "$x\\sqrt x=x^{3/2}$, $\\sqrt[3]{x^{3/2}}=x^{1/2}$, $x\\cdot x^{1/2}=x^{3/2}$, $\\sqrt[4]{x^{3/2}}=x^{3/8}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt[8]{x^3}$.",
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "ცვლადის დასაშვები მნიშვნელობებისათვის რას უდრის $x\\cdot\\sqrt[3]{-x}$ გამოსახულების მნიშვნელობა?",
    options: ["$\\sqrt[3]{\\lvert -x^4\\rvert}$", "$\\sqrt[3]{-x^4}$", "$-\\sqrt[3]{-x^4}$", "$\\left\\lvert\\sqrt[3]{-x^4}\\right\\rvert$", "$\\sqrt[3]{x^4}$", "ყველა წინა პასუხი მცდარია"],
    correct: 1,
    solution: "$x=\\sqrt[3]{x^3}$, ამიტომ $x\\sqrt[3]{-x}=\\sqrt[3]{x^3\\cdot(-x)}=\\sqrt[3]{-x^4}$ (კუბური ფესვი ნებისმიერი ნიშნის რიცხვზე განსაზღვრულია).<br><br><strong>პასუხი:</strong> ბ) $\\sqrt[3]{-x^4}$.",
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "ცვლადის დასაშვები მნიშვნელობებისათვის რას უდრის $-\\sqrt[4]{-a^9}$ გამოსახულების მნიშვნელობა?",
    options: ["$-a^2\\cdot\\sqrt[4]{\\lvert a\\rvert}$", "$-a^2\\cdot\\sqrt[4]{a}$", "$\\lvert -a^2\\rvert\\cdot\\sqrt[4]{-a}$", "$a^2\\cdot\\sqrt[4]{-a}$", "$a^2\\cdot\\sqrt[4]{a}$", "$-a^2\\cdot\\sqrt[4]{-\\lvert a\\rvert}$"],
    correct: 0,
    solution: "$-a^9\\ge0$, ამიტომ $a\\le0$ და $|a|=-a$.<br><br>$\\sqrt[4]{-a^9}=\\sqrt[4]{a^8\\cdot(-a)}=a^2\\sqrt[4]{|a|}$, ამიტომ გამოსახულება $-a^2\\sqrt[4]{|a|}$-ია.<br><br><strong>პასუხი:</strong> ა) $-a^2\\cdot\\sqrt[4]{\\lvert a\\rvert}$.",
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "რომბის წვეროები მდებარეობს პარალელოგრამის გვერდებზე და მისი გვერდები პარალელოგრამის დიაგონალების პარალელურია. იპოვეთ რომბისა და პარალელოგრამის ფართობების შეფარდება, თუ პარალელოგრამის დიაგონალების შეფარდება $2$-ის ტოლია.",
    options: ["$\\frac{1}{2}$", "$\\frac{2}{3}$", "$\\frac{3}{7}$", "$\\frac{1}{3}$", "$\\frac{4}{9}$", "$\\frac{3}{5}$"],
    correct: 4,
    solution: "დიაგონალები $d_1=2d_2$. თუ რომბის წვერო გვერდს $t:(1-t)$ შეფარდებით ყოფს, მისი გვერდები (თალესის თეორემით) $td_1$ და $(1-t)d_2$-ია.<br><br>რომბისთვის $2td_2=(1-t)d_2$, $t=\\dfrac13$. ფართობების შეფარდება $\\dfrac{t(1-t)d_1d_2\\sin\\varphi}{\\frac12d_1d_2\\sin\\varphi}=2t(1-t)=\\dfrac49$.<br><br><strong>პასუხი:</strong> ე) $\\frac{4}{9}$.",
    area: "geometry",
    topics: ["parallelogram","area-ratios","rhombus-rect-sq"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "სამკუთხედში ჩახაზული წრეწირი შეხების წერტილით მის ერთ-ერთ გვერდს ყოფს $3$-ისა და $1$-ის ტოლ მონაკვეთებად. სამკუთხედში ამ გვერდის მოპირდაპირე კუთხე არის $120^\\circ$. იპოვეთ სამკუთხედის ფართობი.",
    options: ["$1$", "$\\sqrt{3}$", "$3$", "$\\sqrt{10}$", "$2\\sqrt{3}$", "$2$"],
    correct: 1,
    solution: "$BC=4$, მხებების მონაკვეთები $B$-დან $3$, $C$-დან $1$, $A$-დან $x$: $AB=x+3$, $AC=x+1$.<br><br>კოსინუსების თეორემა ($\\angle A=120^\\circ$): $16=(x+3)^2+(x+1)^2+(x+3)(x+1)$, ანუ $3x^2+12x+13=16$, $x^2+4x=1$, $(x+3)(x+1)=x^2+4x+3=4$.<br><br>$S=\\dfrac12\\cdot4\\cdot\\dfrac{\\sqrt3}{2}=\\sqrt3$.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt{3}$.",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "იპოვეთ $x$-ის ყველა მნიშვნელობა, რომლებისთვისაც $y=\\sqrt{x+1}-3$ ფუნქციის მნიშვნელობა უარყოფითია.",
    options: ["$x\\in[-1;8)$", "$x\\in(-\\infty;8)$", "$x\\in[-1;+\\infty)$", "$x\\in[8;+\\infty)$", "$x\\in\\varnothing$", "$x\\in\\mathbb{R}$"],
    correct: 0,
    solution: "$\\sqrt{x+1}<3$: $0\\le x+1<9$.<br><br>$-1\\le x<8$.<br><br><strong>პასუხი:</strong> ა) $x\\in[-1;8)$.",
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "იპოვეთ $y=\\sqrt[3]{x-2}+3$ ფუნქციის ზრდადობის შუალედი.",
    options: ["$[0; +\\infty)$", "$[-25; +\\infty)$", "$[3; +\\infty)$", "$[2; +\\infty)$", "$\\varnothing$", "$\\mathbb{R}$"],
    correct: 5,
    solution: "$\\sqrt[3]{t}$ ზრდადია მთელ რიცხვით ღერძზე, ამიტომ $\\sqrt[3]{x-2}+3$-იც.<br><br><strong>პასუხი:</strong> ვ) $\\mathbb{R}$.",
    area: "algebra",
    topics: ["nth-roots","function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "იპოვეთ $y=2x-1$ ფუნქციის შექცეული ფუნქცია.",
    options: ["$y=-2x+1$", "$y=\\frac{1}{2}x+\\frac{1}{2}$", "$y=-\\frac{1}{2}x+\\frac{1}{2}$", "$y=2x+1$", "$y=\\frac{1}{2}x+1$", "$y=\\frac{1}{2}x-\\frac{1}{2}$"],
    correct: 1,
    solution: "$y=2x-1$-დან $x=\\dfrac{y+1}{2}$. ცვლადების გაცვლით: $y=\\dfrac12x+\\dfrac12$.<br><br><strong>პასუხი:</strong> ბ) $y=\\frac{1}{2}x+\\frac{1}{2}$.",
    area: "algebra",
    topics: ["function-basics","linear-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "სამკუთხედის ორი გვერდია $2$ და $4$. იპოვეთ სამკუთხედის მესამე გვერდი, თუ მასზე დაშვებული სიმაღლის სიგრძე ამ ორ ცნობილ გვერდზე დაშვებულ სიმაღლეების სიგრძეთა საშუალო არითმეტიკულია.",
    options: ["$3$", "$\\frac{7}{3}$", "$4$", "$\\frac{8}{3}$", "$2\\sqrt{2}$", "$2{,}5$"],
    correct: 3,
    solution: "$h=\\dfrac{2S}{\\text{გვერდი}}$: $\\dfrac{2S}{c}=\\dfrac12\\left(\\dfrac{2S}{2}+\\dfrac{2S}{4}\\right)$, $\\dfrac1c=\\dfrac38$.<br><br>$c=\\dfrac83$ (სამკუთხედის უტოლობა სრულდება: $2+\\dfrac83>4$).<br><br><strong>პასუხი:</strong> დ) $\\frac{8}{3}$.",
    area: "prob-stats",
    topics: ["statistics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "ტრაპეციის ფერდებია $13$ და $20$, ფუძეები კი — $1$ და $22$. იპოვეთ ამ ტრაპეციის ფართობი.",
    options: ["$128$", "$150$", "$176$", "$160$", "$138$", "$178$"],
    correct: 4,
    solution: "ფერდების გეგმილები დიდ ფუძეზე $x$ და $y$: $x+y=21$, $169-x^2=400-y^2$, $y^2-x^2=231$, $y-x=11$.<br><br>$x=5$, $y=16$, სიმაღლე $\\sqrt{169-25}=12$.<br><br>$S=\\dfrac{1+22}{2}\\cdot12=138$.<br><br><strong>პასუხი:</strong> ე) $138$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "ჩამოთვლილთაგან რომელი ფუნქციის ზრდადობის შუალედი დაემთხვევა $y=\\lvert f(x)\\rvert$ ფუნქციის კლებადობის შუალედს, თუ $f(x)=3x+1$?",
    options: ["$y=f(\\lvert x\\rvert)$", "$y=f(-x)$", "$y=\\lvert f(x)\\rvert$", "$y=-f(\\lvert x\\rvert)$", "$y=-f(x)$", "$y=-\\lvert f(x)\\rvert$"],
    correct: 5,
    solution: "$|3x+1|$ კლებადია $\\left(-\\infty;-\\dfrac13\\right]$-ზე.<br><br>$-|f(x)|$-ის გრაფიკი მისი სარკულია $Ox$-ის მიმართ, ამიტომ ზრდადია ზუსტად იმავე შუალედზე.<br><br><strong>პასუხი:</strong> ვ) $y=-\\lvert f(x)\\rvert$.",
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "$y=f(x)$ ფუნქციის მნიშვნელობათა სიმრავლეა $[-9;4]$. იპოვეთ $y=|f(x)|$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: ["$[0;4]$", "$[-4;9]$", "$[0;9]$", "$[-9;4]$", "$[0;6]$", "$[4;9]$"],
    correct: 2,
    solution: "$|f|$ იღებს $|t|$-ს, სადაც $t\\in[-9;4]$: $0$-დან ($t=0$) $9$-მდე ($t=-9$).<br><br><strong>პასუხი:</strong> გ) $[0;9]$.",
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "$y=f(x)$ ფუნქციის განსაზღვრის არეა $[-9;4]$. იპოვეთ $y=f(|x|)$ ფუნქციის განსაზღვრის არე.",
    options: ["$[-2;2]$", "$[-9;4]$", "$[0;4]$", "$[-4;4]$", "$[0;9]$", "$[4;9]$"],
    correct: 3,
    solution: "საჭიროა $|x|\\in[-9;4]$, ანუ $|x|\\le4$.<br><br><strong>პასუხი:</strong> დ) $[-4;4]$.",
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "$ABCD$ ტრაპეციის $AD$ ფუძის შუაწერტილია $M$. $BM$ და $AC$ მონაკვეთები $K$ წერტილში იკვეთება. იპოვეთ $AKM$ სამკუთხედის ფართობი, თუ $ABCD$ ტრაპეციის ფართობი $280$-ის ტოლია, ხოლო $AD:BC=6:1$.",
    options: ["$45$", "$50$", "$120$", "$60$", "$72$", "$90$"],
    correct: 5,
    solution: "$AD=6k$, $BC=k$, $AM=3k$. სიმაღლე $h$: $\\dfrac{7k}{2}h=280$, $kh=80$.<br><br>$AM\\parallel BC$: $AKM\\sim CKB$, $\\dfrac{AK}{KC}=\\dfrac{AM}{BC}=3$, ანუ $AK=\\dfrac34AC$.<br><br>$S_{AMC}=\\dfrac12\\cdot3k\\cdot h=120$, $S_{AKM}=\\dfrac34\\cdot120=90$.<br><br><strong>პასუხი:</strong> ვ) $90$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "ტრაპეციას მართობული დიაგონალები აქვს. ერთ-ერთი დიაგონალი $9$-ის ტოლია. იპოვეთ მეორე დიაგონალის სიგრძე, თუ ამ ტრაპეციის შუახაზი $7{,}5$-ის ტოლია.",
    options: ["$\\sqrt{150}$", "$6$", "$8$", "$9\\sqrt{2}$", "$12$", "$3\\sqrt{15}$"],
    correct: 4,
    solution: "ერთ-ერთი დიაგონალი პარალელურად გადავიტანოთ ფუძის გასწვრივ: მივიღებთ მართკუთხა სამკუთხედს კათეტებით $d_1$, $d_2$ და ჰიპოტენუზით $a+b=2\\cdot7{,}5=15$.<br><br>$d_2=\\sqrt{225-81}=12$.<br><br><strong>პასუხი:</strong> ე) $12$.",
    area: "geometry",
    topics: ["midline","trapezoid"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "$f(x)$ არის კენტი პერიოდული ფუნქცია, რომლის პერიოდი $4$-ის ტოლია. $[0;2)$ შუალედში ეს ფუნქცია $f(x)=3x^{2}-x$ ფორმულით განისაზღვრება. იპოვეთ $f(199)$.",
    options: ["$25$", "$2$", "$4$", "$-25$", "$-2$", "$-4$"],
    correct: 4,
    solution: "$199=4\\cdot50-1$, ამიტომ $f(199)=f(-1)=-f(1)$.<br><br>$f(1)=3-1=2$, $f(199)=-2$.<br><br><strong>პასუხი:</strong> ე) $-2$.",
    area: "algebra",
    topics: ["function-props","quadratic-func"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "$ABC$ სამკუთხედში, რომელშიც $AB=3$ და $AC=8$, გავლებულია $AD$ ბისექტრისა. $AC$ გვერდზე აღებულია ისეთი $E$ წერტილი, რომ $DE\\parallel AB$. იპოვეთ $ADE$ და $ABC$ სამკუთხედების ფართობების შეფარდება.",
    options: ["$\\frac{35}{199}$", "$\\frac{9}{64}$", "$\\frac{3}{8}$", "$\\frac{24}{121}$", "$\\frac{3}{11}$", "$\\frac{11}{24}$"],
    correct: 3,
    solution: "ბისექტრისის თვისება: $\\dfrac{CD}{CB}=\\dfrac{8}{11}$. $DE\\parallel AB$: $\\dfrac{AE}{AC}=\\dfrac{BD}{BC}=\\dfrac{3}{11}$.<br><br>$D$-დან $AC$-მდე მანძილი $B$-დან მანძილის $\\dfrac{CD}{CB}=\\dfrac{8}{11}$-ია.<br><br>$\\dfrac{S_{ADE}}{S_{ABC}}=\\dfrac{3}{11}\\cdot\\dfrac{8}{11}=\\dfrac{24}{121}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{24}{121}$.",
    area: "geometry",
    topics: ["area-ratios"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "ქვემოთ ჩამოთვლილთაგან რომელია $[x]=\\{x\\}+19{,}9$ განტოლების ამონახსნი ($[x]$ ნიშნავს $x$-ის მთელ ნაწილს, $\\{x\\}$ ნიშნავს $x$-ის წილად ნაწილს)?",
    options: ["$5{,}6$", "$17{,}8$", "$19{,}9$", "$20{,}1$", "$21$", "$199$"],
    correct: 3,
    solution: "$\\{x\\}=[x]-19{,}9\\in[0;1)$, ხოლო $[x]$ მთელია: $[x]=20$, $\\{x\\}=0{,}1$.<br><br>$x=20{,}1$.<br><br><strong>პასუხი:</strong> დ) $20{,}1$.",
    area: "algebra",
    topics: ["integer-part"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "სამკუთხედის ერთი წვეროდან გავლებული სიმაღლე და მედიანა სამკუთხედის კუთხეს სამ ტოლ ნაწილად ყოფს. რა შეფარდებით დაიყოფა სამკუთხედის ფართობი?",
    options: ["$1:1:2$", "$1:1:1$", "$1:2:3$", "$1:2:4$", "$1:1:3$", "$2:2:3$"],
    correct: 0,
    solution: "$CH$ სიმაღლეა, $CM$ — მედიანა, $\\angle ACH=\\angle HCM=\\angle MCB$. $ACM$-ში $CH$ სიმაღლეც არის და ბისექტრისაც, ამიტომ $AH=HM$.<br><br>$MB=AM=2HM$. $HCB$-ში $CM$ ბისექტრისაა, ამიტომ ფუძეზე მონაკვეთები $AH:HM:MB=1:1:2$.<br><br>სამივე სამკუთხედს ერთი სიმაღლე აქვს, ამიტომ ფართობები $1:1:2$.<br><br><strong>პასუხი:</strong> ა) $1:1:2$.",
    area: "algebra",
    topics: ["divisibility"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "$R=\\frac{2}{\\sqrt{3}}$ რადიუსიან წრეწირში ჩახაზულია ტრაპეცია, რომლის დიდი ფუძე დანარჩენ სამივე გვერდზე $2$-ჯერ დიდია. იპოვეთ ამ ტრაპეციის დიდი ფუძის სიგრძე.",
    options: ["$\\frac{4}{3}$", "$2\\sqrt{3}$", "$\\frac{4}{\\sqrt{3}}$", "$3$", "$4\\sqrt{3}$", "$1$"],
    correct: 2,
    solution: "გვერდები $a,a,a$, დიდი ფუძე $2a$. ფერდის გეგმილი $\\dfrac{2a-a}{2}=\\dfrac a2$, ამიტომ ფუძესთან კუთხე $60^\\circ$ — ტრაპეცია წესიერი ექვსკუთხედის ნახევარია, დიდი ფუძე დიამეტრია.<br><br>$2a=2R=\\dfrac{4}{\\sqrt3}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{4}{\\sqrt{3}}$.",
    area: "geometry",
    topics: ["trapezoid","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
