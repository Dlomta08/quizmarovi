quizData = [
  //1
  {
    question: "აჩვენეთ, რომ $f(x) = \\log_2\\left(\\sqrt{1 + x^2} - x\\right)$ ფუნქცია კენტია.",
    options: [],
    solution: "ყველა ნამდვილ $x$-ზე $\\sqrt{1+x^2}>\\lvert x\\rvert$, ამიტომ ლოგარითმის ორივე შესაძლო არგუმენტი დადებითია. მათი ნამრავლია $(\\sqrt{1+x^2}-x)(\\sqrt{1+x^2}+x)=1$. აქედან $f(x)+f(-x)=\\log_2 1=0$.<br><br><strong>პასუხი:</strong> $f$ კენტია.",
    tags: [],
    area: "algebra",
    topics: ["function-props","logarithms"],
    grade: 11,
    difficulty: 2,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "ამოხსენით $0{,}6^x \\cdot \\left(\\dfrac{25}{9}\\right)^{x^2 - 12} = \\left(\\dfrac{27}{125}\\right)^3$ განტოლება.",
    options: [],
    solution: "ავიღოთ $b=3/5$. მაშინ $25/9=b^{-2}$ და $27/125=b^3$. ხარისხების მაჩვენებლების გატოლებით $x-2(x^2-12)=9$, ანუ $(x-3)(2x+5)=0$.<br><br><strong>პასუხი:</strong> $x=3$ ან $x=-5/2$.",
    tags: [],
    area: "algebra",
    topics: ["exp-eq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "პრიზმის ფუძე პარალელოგრამია, რომლის გვერდებია $1$ და $8$, ხოლო მახვილი კუთხე $30^\\circ$. პრიზმის გვერდითი წიბოს სიგრძე $5$-ის ტოლია და იგი ფუძისადმი დახრილია $45^\\circ$-ის ტოლი კუთხით. იპოვეთ ამ პრიზმის მოცულობა.",
    options: [],
    solution: "ფუძის ფართობია $1\\cdot8\\sin30^\\circ=4$. პრიზმის სიმაღლე გვერდითი წიბოს ფუძის მართობული გეგმილის სიგრძეა, ანუ $5\\sin45^\\circ=5\\sqrt2/2$.<br><br><strong>პასუხი:</strong> $10\\sqrt2$.",
    tags: [],
    area: "geometry",
    topics: ["parallelogram","prism","volume-surface"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "ცნობილია, რომ $\\log_2 7 = a$ და $\\log_7 5 = b$. $a$ და $b$ სიდიდეების საშუალებით იპოვეთ $\\log_{20} 10$.",
    options: [],
    solution: "ლოგარითმის ფუძის შეცვლით $\\log_2 5=(\\log_2 7)(\\log_7 5)=ab$. ამიტომ $\\log_2 10=1+ab$ და $\\log_2 20=2+ab$.<br><br><strong>პასუხი:</strong> $\\log_{20}10=\\dfrac{1+ab}{2+ab}$.",
    tags: [],
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(2;\\ 16)$ წერტილი. იპოვეთ $f(x) = \\log_4 x$ ფუნქციის გრაფიკზე მდებარე ერთი მაინც ისეთი $B$ წერტილის კოორდინატები, რომლისთვისაც $AB$ მონაკვეთის შუამართობი კოორდინატთა სათავეზე გაივლის (პასუხი დაასაბუთეთ).",
    options: [],
    solution: "ავიღოთ $B=(16;2)$, რადგან $\\log_4 16=2$. $A$-დან და $B$-დან სათავემდე მანძილების კვადრატები ტოლია: $2^2+16^2=16^2+2^2$. ამიტომ სათავე $AB$-ის შუამართობზე მდებარეობს.<br><br><strong>პასუხი:</strong> $B=(16;2)$.",
    tags: [],
    area: "geometry",
    topics: ["line-circle-eq","logarithms"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "მართი პრიზმის ფუძეში არის სამკუთხედი, რომლის ორი მახვილი კუთხეა $\\alpha$ და $\\beta$. იპოვეთ ამ პრიზმის მოცულობა, თუ $\\operatorname{tg}\\alpha = \\operatorname{ctg}\\beta = \\dfrac{4}{3}$ და ამ პრიზმაში ჩახაზული სფეროს რადიუსი $2$-ის ტოლია.",
    options: [],
    solution: "$\\operatorname{tg}\\alpha=\\operatorname{ctg}\\beta=\\operatorname{tg}(90^\\circ-\\beta)$, ამიტომ $\\alpha+\\beta=90^\\circ$. ფუძე მართკუთხა სამკუთხედია გვერდებით $3t,4t,5t$. სფეროს ორივე ფუძესთან შეხებიდან პრიზმის სიმაღლეა $4$. ფუძეზე სფეროს ცენტრის გეგმილი ფუძის სამივე გვერდის წრფიდან $2$-ითაა დაშორებული, ამიტომ ფუძის ჩახაზული წრის რადიუსია $2$. ეს რადიუსი უდრის $(3t+4t-5t)/2=t$-ს. შესაბამისად ფუძის ფართობია $6t^2=24$.<br><br><strong>პასუხი:</strong> $96$.",
    tags: [],
    area: "solid",
    topics: ["prism","sphere","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "ამოხსენით $\\begin{cases} x^{\\log_3 y} + y^{\\log_3 x} = 54 \\\\ \\log_3 x + \\log_3 y = 4 \\end{cases}$ განტოლებათა სისტემა.",
    options: [],
    solution: "დავსვათ $u=\\log_3 x$ და $v=\\log_3 y$, სადაც $x,y>0$. პირველ ტოლობაში ორივე შესაკრები $3^{uv}$-ია, ამიტომ $3^{uv}=27$ და $uv=3$. მეორე ტოლობით $u+v=4$. ამ ჯამისა და ნამრავლის მქონე რიცხვებია $1$ და $3$.<br><br><strong>პასუხი:</strong> $(x;y)=(3;27)$ ან $(27;3)$.",
    tags: [],
    area: "algebra",
    topics: ["log-eq","linear-systems"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "$\\omega$ წაკვეთილი კონუსია, რომლის ფუძეების სიგრძეებია $2$ და $8$. განხილულია $\\alpha$ კონუსი, რომლის ფუძე ემთხვევა $\\omega$-ს ზედა ფუძეს, წვერო კი $\\omega$-ს ქვედა ფუძის ცენტრს. ანალოგიურად, $\\beta$ კონუსია, რომლის ფუძე ემთხვევა $\\omega$-ს ქვედა ფუძეს, წვერო კი $\\omega$-ს ზედა ფუძის ცენტრს. იპოვეთ $\\alpha$-სა და $\\beta$-ს გვერდითი ზედაპირების თანაკვეთი წრეწირის სიგრძე.",
    options: [],
    solution: "თუ წაკვეთილი კონუსის სიმაღლეა $h$ და ქვედა ფუძიდან დაშორებაა $t$, პარალელური კვეთის წრეების სიგრძეები მსგავსებით არის $2t/h$ და $8(1-t/h)$. ზედაპირები იკვეთება, როცა ეს სიგრძეები ტოლია. განტოლება იძლევა $t/h=4/5$-ს.<br><br><strong>პასუხი:</strong> $\\dfrac85$.",
    tags: [],
    area: "geometry",
    topics: ["circle-length-area","cone","sets"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "ამოხსენით $\\log_2(6 + 4\\cos 4x) = \\sin^2\\left(x + \\dfrac{\\pi}{4}\\right)$ განტოლება.",
    options: [],
    solution: "ლოგარითმის არგუმენტი სულ მცირე $2$-ია, ამიტომ მარცხენა მხარე სულ მცირე $1$-ია. მარჯვენა მხარე მაქსიმუმ $1$-ია. ორივე პირობა ერთად მოითხოვს $\\cos4x=-1$-სა და $x+\\pi/4=\\pi/2+k\\pi$-ს. მეორე პირობით მიღებულ ყველა $x$-ზე პირველი პირობაც სრულდება.<br><br><strong>პასუხი:</strong> $x=\\pi/4+k\\pi$, $k\\in\\mathbb Z$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","log-eq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "ოთხი ტოლი სფერო, რომელთა რადიუსები $\\sqrt{3}$-ის ტოლია, წყვილ-წყვილად ეხება ერთმანეთს (<em>თითოეული ეხება დანარჩენ სამს</em>). იპოვეთ იმ სფეროს რადიუსი, რომელიც ოთხივე თავდაპირველ სფეროს გარედან ეხება (<em>ანუ ოთხივე თავდაპირველი ამ სფეროს გარეთაა</em>).",
    options: [],
    solution: "ოთხი ცენტრი ქმნის წესიერ ტეტრაედრს წიბოთი $a=2\\sqrt3$. საძიებელი სფეროს ცენტრი ოთხივე წვეროდან თანაბრადაა დაშორებული. ტეტრაედრის სიმაღლეა $a\\sqrt{2/3}$, რადგან ფუძის ტოლგვერდა სამკუთხედის ცენტრიდან წვერომდე მანძილია $a/\\sqrt3$. შემოხაზული სფეროს ცენტრი ტეტრაედრის ცენტროიდია და წვეროდან სიმაღლის $3/4$ მანძილზეა. ეს მანძილია $a\\sqrt6/4=3\\sqrt2/2$. გარე შეხებისთვის მას გამოვაკლოთ თავდაპირველი რადიუსი.<br><br><strong>პასუხი:</strong> $\\dfrac{3\\sqrt2}{2}-\\sqrt3$.",
    tags: [],
    area: "solid",
    topics: ["sphere","linear-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
