quizData = [
    {
        question: "გამოთვალეთ $f'(1)$, თუ $f(x) = 2x^3 + 5(3x-1)^2 + 4$.",
        options: [
            "$16$",
            "$26$",
            "$36$",
            "$46$",
            "$56$",
            "$66$"
        ],
        correct: 5, 
        solution: "$f'(x) = 6x^2 + 30(3x - 1)$, $f'(1) = 6 + 60 = 66$.<br><br><strong>პასუხი:</strong> ვ) $66$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["derivative","cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ქვემოთჩამოთვლილთაგან, რისი ტოლი შეიძლება იყოს $a$ და $b$, თუ ცნობილია, რომ $y=\\frac{x^2+ax+b}{2-x}$ ფუნქციის დახრილი ასიმპტოტია $y=7-x$ წრფე?",
        options: [
            "$a=1; b=199$",
            "$a=-9; b=11$",
            "$a=5; b=-4$",
            "$a=-5; b=0$",
            "$a=b=1$",
            "ასეთი $a$ და $b$ არ არსებობს."
        ],
        correct: 1, 
        solution: "$\\dfrac{x^2 + ax + b}{2 - x} = -\\left(x + a + 2 + \\dfrac{b + 2a + 4}{x - 2}\\right)$, ამიტომ დახრილი ასიმპტოტი $y = -x - (a + 2)$. $-(a + 2) = 7$, $a = -9$ ($b$-ზე პირობა არ არის) — შესაბამისი პასუხი $a = -9$, $b = 11$.<br><br><strong>პასუხი:</strong> ბ) $a=-9; b=11$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["curve-sketching","cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "$(\\arcsin x + \\arccos x)' = $",
        options: [
            "$\\frac{1}{x}$",
            "$\\frac{2}{x}$",
            "$\\frac{1}{\\sqrt{1-x^2}}$",
            "$\\frac{2}{\\sqrt{1-x^2}}$",
            "$\\frac{\\pi}{2}$",
            "$0$"
        ],
        correct: 5, // ე) πR³/√2 is the correct answer
        solution: "$\\arcsin x + \\arccos x = \\dfrac{\\pi}{2}$ — მუდმივა, წარმოებული $0$.<br><br><strong>პასუხი:</strong> ვ) $0$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "algebra",
        topics: ["inverse-trig","cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "იპოვეთ $\\frac{x^2}{9} + \\frac{y^2}{5} = 1$ ელიფსის ექსცენტრისიტეტი.",
        options: [
            "$\\frac{9}{5}$",
            "$\\frac{2}{3}$",
            "$\\frac{1}{5}$",
            "$\\frac{3}{2}$",
            "$\\frac{3}{5}$",
            "$\\frac{1}{9}$"
        ],
        correct: 1, // ე) πR³/√2 is the correct answer
        solution: "$c = \\sqrt{9 - 5} = 2$, $e = \\dfrac{c}{a} = \\dfrac{2}{3}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{2}{3}$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["conics","cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ცნობილია, რომ $x-3y-12=0$ წრფე ეხება $\\frac{x^2}{36} + \\frac{y^2}{12} = 1$ ელიფსს. ჩამოთვლილთაგან რომელია შეხების წერტილის კოორდინატები.",
        options: [
            "$(6; -2)$",
            "$(3; -3)$",
            "$(4; 7)$",
            "$(-5; 2)$",
            "$(3;1)$",
            "$(-2;5)$"
        ],
        correct: 1, // ე) πR³/√2 is the correct answer
        solution: "$(x_0; y_0)$-ში მხები: $\\dfrac{xx_0}{36} + \\dfrac{yy_0}{12} = 1$; მოცემული: $\\dfrac{x}{12} - \\dfrac{y}{4} = 1$. $\\dfrac{x_0}{36} = \\dfrac{1}{12}$, $\\dfrac{y_0}{12} = -\\dfrac{1}{4}$: $(3; -3)$.<br><br><strong>პასუხი:</strong> ბ) $(3; -3)$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["conics","cylinder","quadratic-eq"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: ["coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "რამდენი ექსტრემუმის წერტილი გააჩნია $f(x) = \\sin2x$ ფუნქციას $(0;3)$ შუალედში?",
        options: [
            "$0$",
            "$1$",
            "$2$",
            "$3$",
            "$4$",
            "$5$"
        ],
        correct: 2, // ე) πR³/√2 is the correct answer
        solution: "ექსტრემუმები: $2x = \\dfrac{\\pi}{2} + \\pi k$, $x = \\dfrac{\\pi}{4} + \\dfrac{\\pi k}{2}$. $(0; 3)$-ში: $\\dfrac{\\pi}{4}$ და $\\dfrac{3\\pi}{4}$ ($\\dfrac{5\\pi}{4} > 3$).<br><br><strong>პასუხი:</strong> გ) $2$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["monotonic-extrema","cylinder","sum-formulas"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "გამოთვალეთ $f'\\left(\\frac{\\pi}{16}\\right)$, თუ $f(x) = \\tan^34x$.",
        options: [
            "$\\frac{\\pi}{4}$",
            "$6$",
            "$12$",
            "$24$",
            "$18$",
            "$4$"
        ],
        correct: 3, // ე) πR³/√2 is the correct answer
        solution: "$f'(x) = 3\\tan^2 4x \\cdot \\dfrac{4}{\\cos^2 4x}$. $x = \\frac{\\pi}{16}$: $\\tan\\frac{\\pi}{4} = 1$, $\\cos^2\\frac{\\pi}{4} = \\frac{1}{2}$: $12 \\cdot 2 = 24$.<br><br><strong>პასუხი:</strong> დ) $24$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "იპოვეთ $A(1;1;1)$ წერტილზე გამავალი იმ სიბრტყის განტოლება, რომელიც პარალელურია $\\vec{a} = (1;1;1)$ და $\\vec{b} = (-1; 1;2)$ ვექტორების.",
        options: [
            "$x+2y-3z=0$",
            "$2x-3y-z+2=0$",
            "$x+3y+2z-6=0$",
            "$x+y=2$",
            "$2y-z=1$",
            "$x-3y+2z=0$"
        ],
        correct: 5, // ე) πR³/√2 is the correct answer
        solution: "ნორმალი $\\vec{a} \\times \\vec{b} = (1 \\cdot 2 - 1 \\cdot 1;\\ 1 \\cdot (-1) - 1 \\cdot 2;\\ 1 \\cdot 1 - 1 \\cdot (-1)) = (1; -3; 2)$. $A$-ზე: $x - 3y + 2z = 0$.<br><br><strong>პასუხი:</strong> ვ) $x-3y+2z=0$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["vectors","cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["solve"],
        method: ["vectors","coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "რამდენი ამონახსნი აქვს $Ax=B$ განტოლებას, თუ $Ax+By+Cz+9=0$ სიბრტყე პარალელურია $Oxy$ სიბრტყის?",
        options: [
            "არცერთი",
            "$1$",
            "$2$",
            "$3$",
            "$4$",
            "$4$-ზე მეტი"
        ],
        correct: 5, // ე) πR³/√2 is the correct answer
        solution: "$Oxy$-ის პარალელური სიბრტყისთვის $A = B = 0$, განტოლება $0 \\cdot x = 0$ — ნებისმიერი $x$ ამონახსნია.<br><br><strong>პასუხი:</strong> ვ) $4$-ზე მეტი.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["cylinder"],
        grade: 11,
        difficulty: 1,
        type: ["solve"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "რამდენი მხები გაივლება $\\frac{x^2}{20} + \\frac{y^2}{16} = 1$ ელიფსისადმი $A(1;2)$ წერტილიდან?",
        options: [
            "$1$",
            "$2$",
            "$4$",
            "$6$",
            "$8$",
            "არცერთი"
        ],
        correct: 5, // ე) πR³/√2 is the correct answer
        solution: "$\\dfrac{1}{20} + \\dfrac{4}{16} = 0{,}3 < 1$ — $A$ ელიფსის შიგნითაა, მხები არ გაივლება.<br><br><strong>პასუხი:</strong> ვ) არცერთი.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["conics","cylinder","chords-tangents"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: ["coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "გამოთვალეთ $f'(1)$, თუ $f(x) = \\sin(x\\cdot e^x)$.",
        options: [
            "$e\\cdot\\cos e$",
            "$\\cos e$",
            "$2e\\cdot\\cos e$",
            "$\\sin e$",
            "$e^2 \\cdot \\tan e$",
            "$e^e$"
        ],
        correct: 2, // ე) πR³/√2 is the correct answer
        solution: "$f'(x) = \\cos(xe^x)(e^x + xe^x)$, $f'(1) = 2e\\cos e$.<br><br><strong>პასუხი:</strong> გ) $2e\\cdot\\cos e$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["derivative","cylinder"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "მოცემულია $[-1;2]$ შუალედში განსაზღვრული $f(x) = \\frac{x^3}{3} - 4x^2 + 7x + 5$ ფუნქცია და $[-2;4]$ შუალედში განსაზღვრული $g(x) = 3^{x^2 - ax}$ ფუნქცია. ცნობილია, რომ $f(x)$ ფუნქცია მაქსიმალურ მნიშვნელობას და $g(x)$ ფუნქცია მინიმალურ მნიშვნელობას არგუმენტის ერთი და იგივე მნიშვნელობისათვის აღწევენ. იპოვეთ $a$.",
        options: [
            "$2$",
            "$1$",
            "$3$",
            "$-3$",
            "$0$",
            "$4$"
        ],
        correct: 0, // ე) πR³/√2 is the correct answer
        solution: "$f'(x) = (x - 1)(x - 7)$: $[-1; 2]$-ზე $f$ იზრდება $x = 1$-მდე, შემდეგ კლებულობს — მაქსიმუმი $x = 1$-ში. $g$ მინიმალურია, როცა $x^2 - ax$ მინიმალურია, ანუ $x = \\dfrac{a}{2} = 1$.<br><br><strong>პასუხი:</strong> ა) $2$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["cylinder","max-min"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "გამოთვალეთ $f'\\left(\\sqrt{\\frac{\\pi}{6}}\\right)$, თუ $f(x) = \\sin^3\\left(x^2 + \\frac{\\pi}{6}\\right)$.",
        options: [
            "$1$",
            "$\\frac{9}{8}$",
            "$\\frac{1}{2}$",
            "$\\frac{9}{4}\\sqrt{\\frac{\\pi}{6}}$",
            "$\\frac{\\pi}{6}\\sqrt{\\frac{\\pi}{6}}$",
            "$\\frac{2\\pi}{3}$"
        ],
        correct: 3, // ე) πR³/√2 is the correct answer
        solution: "$f'(x) = 3\\sin^2\\left(x^2 + \\frac{\\pi}{6}\\right)\\cos\\left(x^2 + \\frac{\\pi}{6}\\right) \\cdot 2x$. $x^2 + \\frac{\\pi}{6} = \\frac{\\pi}{3}$: $3 \\cdot \\frac{3}{4} \\cdot \\frac{1}{2} \\cdot 2\\sqrt{\\frac{\\pi}{6}} = \\frac{9}{4}\\sqrt{\\frac{\\pi}{6}}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{9}{4}\\sqrt{\\frac{\\pi}{6}}$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["cylinder"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ჩამოთვლილთაგან რომელია $9x^2 - 16y^2 = 144$ ჰიპერბოლის ფოკუსი?",
        options: [
            "$(9; 0)$",
            "$(0; 9)$",
            "$(16; 0)$",
            "$(5; 0)$",
            "$(0; 12)$",
            "$(3; 0)$"
        ],
        correct: 3, // ე) πR³/√2 is the correct answer
        solution: "$\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$, $c = \\sqrt{16 + 9} = 5$: ფოკუსები $(\\pm 5; 0)$.<br><br><strong>პასუხი:</strong> დ) $(5; 0)$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["conics","cylinder"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "მოცემულია პარაბოლა $y^2 = 12x$. იპოვეთ მანძილი $A(3;6)$ წერტილიდან პარაბოლის ფოკუსამდე.",
        options: [
            "$12$",
            "$3$",
            "$6$",
            "$24$",
            "$4$",
            "$8$"
        ],
        correct: 2, // ე) πR³/√2 is the correct answer
        solution: "$y^2 = 12x$: ფოკუსი $(3; 0)$. $A(3; 6)$ — მანძილი $6$ (ის პარაბოლაზეა: $36 = 36$, და მანძილი დირექტრისამდე $x = -3$ ასევე $6$).<br><br><strong>პასუხი:</strong> გ) $6$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["conics","cylinder","quadratic-func"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: ["coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {   
        warning: "ყველა პასუხი ჩათვლილია",
        question: "ჩამოთვლილთაგან რისი ტოლი უნდა იყოს $a$, რომ $f(x) = ax^3 + 3x^2 + x + 7$ ფუნქციას ჰქონდეს ერთადერთი ექსტრემუმის წერტილი?",
        options: [
            "$2$ ან $5$",
            "$1$ ან $4$",
            "$3$",
            "$0$ ან $3$",
            "$1$",
            "$0$ ან $7$"
        ],
        correct: [0,1,2,3,4,5], // ე) πR³/√2 is the correct answer
        solution: "$f'(x) = 3ax^2 + 6x + 1$. $a = 0$-ზე $f' = 6x + 1$ — ერთი ექსტრემუმი. $a \\ne 0$-ზე: $D > 0$ — ორი ექსტრემუმი, $D \\le 0$ — არცერთი (ნიშანი არ იცვლება). ამიტომ მხოლოდ $a = 0$; ზუსტად ეს პასუხი ჩამოთვლილთა შორის არ არის, ამიტომ ყველა პასუხი ჩაითვალა.<br><br><strong>პასუხი:</strong> $a = 0$ (ყველა პასუხი ჩათვლილია).",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["monotonic-extrema","cylinder"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "იპოვეთ $f(x) = \\frac{x^4}{4} - 2\\cdot\\frac{x^3}{3} - 5\\cdot\\frac{x^2}{2} + 6x$ ფუნქციის ზრდადობის შუალედი.",
        options: [
            "$(-1; 4)$",
            "$(-2;1) \\cup (3;+\\infty)$",
            "$(-\\infty;2) \\cup (3; +\\infty)$",
            "$(-2; 5)$",
            "$(5; 7)$",
            "$(-1;9)$"
        ],
        correct: 1, // ე) πR³/√2 is the correct answer
        solution: "$f'(x) = x^3 - 2x^2 - 5x + 6 = (x - 1)(x - 3)(x + 2) > 0$: $(-2; 1) \\cup (3; +\\infty)$.<br><br><strong>პასუხი:</strong> ბ) $(-2;1) \\cup (3;+\\infty)$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["monotonic-extrema","cylinder","function-props"],
        grade: 11,
        difficulty: 2,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "$XOY$ საკოორდინატო სიბრტყეზე იპოვეთ უმოკლესი მანძილი $y=4x-7$ წრფესა და $f(x) = x^2$ ფუნქციის გრაფიკს შორის.",
        options: [
            "$\\frac{2}{3}$",
            "$\\frac{7}{4}$",
            "$\\frac{3}{\\sqrt{17}}$",
            "$\\frac{2\\sqrt{3}}{7}$",
            "$4$",
            "$7$"
        ],
        correct: 2, // ე) πR³/√2 is the correct answer
        solution: "წრფე პარაბოლას არ კვეთს ($x^2 - 4x + 7 > 0$). უახლოესი წერტილი იქაა, სადაც მხები წრფის პარალელურია: $2x = 4$, $(2; 4)$. $d = \\dfrac{|8 - 4 - 7|}{\\sqrt{17}} = \\dfrac{3}{\\sqrt{17}}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{3}{\\sqrt{17}}$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["line-circle-eq","cylinder","linear-func"],
        grade: 11,
        difficulty: 3,
        type: ["compute"],
        method: ["coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ჩამოთვლილთაგან რომელია იმ სიბრტყის განტოლება, რომელიც $x+2y-2z+7=0$ სიბრტყის პარალელურია და დაშორებულია $A(4; 3;-2)$ წერტილიდან $d=7$ მანძილით.",
        options: [
            "$x+2y-2z-35=0$",
            "$x+2y-2z+12=0$",
            "$x+2y-2z-8=0$",
            "$2x+4y-4z+9=0$",
            "$3x+6y-6z+7=0$",
            "$3x+6y-2z+45=0$"
        ],
        correct: 0, // ე) πR³/√2 is the correct answer
        solution: "$x + 2y - 2z + D = 0$: $\\dfrac{|4 + 6 + 4 + D|}{3} = 7$, $D = 7$ ან $D = -35$.<br><br><strong>პასუხი:</strong> ა) $x+2y-2z-35=0$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["parallel-space","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["solve"],
        method: ["coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "$\\vec{a}$ ვექტორის გასწვრივ პარალელურმა გადატანამ $2x-3y+5z+7=0$ სიბრტყე თავის თავში ასახა. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $\\vec{a}$ ვექტორის კოორდინატები?",
        options: [
            "$(-1; 7; 3)$",
            "$(3; 1; 2)$",
            "$(1; 4; 2)$",
            "$(5; 1; 5)$",
            "$(5;-1;-2)$",
            "$(0; 7; 1)$"
        ],
        correct: 2, // ე) πR³/√2 is the correct answer
        solution: "სიბრტყე თავის თავში გადადის, თუ $\\vec{a}$ სიბრტყის პარალელურია: $\\vec{n} \\cdot \\vec{a} = 0$. $(2; -3; 5) \\cdot (1; 4; 2) = 2 - 12 + 10 = 0$.<br><br><strong>პასუხი:</strong> გ) $(1; 4; 2)$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "geometry",
        topics: ["vectors","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["compute"],
        method: ["vectors","coordinates"],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ამოხსენით უტოლობა $f'(x) \\geq 0$, თუ $f(x) = \\log_{0{,}3}(x^2-4)$.",
        options: [
            "$[0; +\\infty)$",
            "$(-2;2)$",
            "$(2; +\\infty)$",
            "$(-\\infty; -2)$",
            "$[-2; 2]$",
            "$(-\\infty; 2) \\cup (2; +\\infty)$"
        ],
        correct: 3, // ე) πR³/√2 is the correct answer
        solution: "არე: $|x| > 2$. $f'(x) = \\dfrac{2x}{(x^2 - 4)\\ln 0{,}3}$, $\\ln 0{,}3 < 0$ და $x^2 - 4 > 0$, ამიტომ $f' \\ge 0 \\iff x \\le 0$, ე.ი. $x < -2$.<br><br><strong>პასუხი:</strong> დ) $(-\\infty; -2)$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "algebra",
        topics: ["log-ineq","derivative","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["solve"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ჩამოთვლილთაგან რომელია $f(x) = \\frac{x^2+2x-1}{x}$ ფუნქციის დახრილი ასიმპტოტი.",
        options: [
            "$y=x+2$",
            "$y=x+5$",
            "$y=x-1$",
            "$y=2x+3$",
            "$y=2x-5$",
            "$y=3x-1$"
        ],
        correct: 0, // ე) πR³/√2 is the correct answer
        solution: "$f(x) = x + 2 - \\dfrac{1}{x}$, ამიტომ $f(x) - (x + 2) \\to 0$.<br><br><strong>პასუხი:</strong> ა) $y=x+2$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["curve-sketching","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "რამდენი უწყვეტი წირისგან შედგება $f(x) = \\frac{x^3}{x^2-5}$ ფუნქციის გრაფიკი?",
        options: [
            "$0$",
            "$1$",
            "$2$",
            "$3$",
            "$4$",
            "$5$"
        ],
        correct: 3, // ე) πR³/√2 is the correct answer
        solution: "ფუნქცია განსაზღვრული და უწყვეტია სამ შუალედზე: $(-\\infty; -\\sqrt{5})$, $(-\\sqrt{5}; \\sqrt{5})$, $(\\sqrt{5}; +\\infty)$.<br><br><strong>პასუხი:</strong> დ) $3$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "calculus",
        topics: ["continuity","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["graph"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ქვემოთ ჩამოთვლილთაგან რომელი $a$-სთვის, მოიძებნება ისეთი $b$, რომ $(a-4)x+2y+tz+5=0$ და $x+bty+tz+9=0$ სიბრტყეებს შორის კუთხე იქნება მახვილი ნებისმიერი $t$-სთვის?",
        options: [
            "$1$",
            "$2$",
            "$3$",
            "$-1$",
            "$5$",
            "$4$"
        ],
        correct: 4, // ე) πR³/√2 is the correct answer
        solution: "სიბრტყეებს შორის კუთხე მახვილია, თუ ისინი მართობული არ არის: $\\vec{n}_1 \\cdot \\vec{n}_2 = t^2 + 2bt + a - 4 \\ne 0$ ყველა $t$-ზე, ანუ $b^2 < a - 4$. ასეთი $b$ არსებობს, როცა $a > 4$.<br><br><strong>პასუხი:</strong> ე) $5$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["angles-space","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    },
    {
        question: "ჩამოთვლილთაგან რომელ წერტილში გადაკვეთს $Oz$ ღერძს ის სიბრტყე, რომელიც გადის $2x-2y+z-3=0$ და $x+2y-2z+12=0$ სიბრტყეების გადაკვეთის წრფეზე და მოცემულ სიბრტყეებით შექმნილ ორწახნაგა კუთხეს შუაზე ყოფს?",
        options: [
            "$(0; 0; -1)$",
            "$(0; 0; -3)$",
            "$(0; 0; 2)$",
            "$(0; 0; 3)$",
            "$(0; 0; 4)$",
            "$(0; 0; 5)$"
        ],
        correct: 5, // ე) πR³/√2 is the correct answer
        solution: "ბისექტორი სიბრტყე (ნორმალების სიგრძე ორივეს $3$-ია): $2x - 2y + z - 3 = \\pm(x + 2y - 2z + 12)$. „$+$“: $x - 4y + 3z - 15 = 0$, $Oz$-ზე $z = 5$; „$-$“: $3x - z + 9 = 0$, $z = 9$ (პასუხებში არ არის).<br><br><strong>პასუხი:</strong> ვ) $(0; 0; 5)$.",
        tags: ["სტერეომეტრია", "ცილინდრი"],
        area: "solid",
        topics: ["angles-space","cylinder"],
        grade: 11,
        difficulty: 3,
        type: ["compute"],
        method: [],
        source: {"book":"","section":"","number":null},
        tagsReviewed: false
    }
];
