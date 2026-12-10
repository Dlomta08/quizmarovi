quizData = [
  //1
  {
    question: "იპოვეთ $|2x − 3| = 9$ განტოლების ამონახსნთა ჯამი.",
    options: ["$1$", "$0$", "$2$", "$3$", "$−1$", "$−9$"],
    correct: 3,
    solution: "$2x - 3 = 9$ ან $2x - 3 = -9$, საიდანაც $x = 6$ ან $x = -3$.<br><br>ჯამი: $6 + (-3) = 3$.<br><br><strong>პასუხი:</strong> დ) $3$.",
    tags: [],
    area: "algebra",
    topics: ["abs-eq"],
    grade: 7,
    difficulty: 1,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "$ABC$ სამკუთხედში $\\angle A = a^\\circ$, $\\angle B = b^\\circ$, $\\angle C = c^\\circ$. გამოთვალეთ შემდეგი გამოსახულების უმცირესი მნიშვნელობა: $|3(a^\\circ − 2b^\\circ) − 5(a^\\circ − 3c^\\circ) − 4(c^\\circ − b^\\circ) − 11c^\\circ + 4b^\\circ|$.",
    options: ["$1^\\circ$", "$10^\\circ$", "$0^\\circ$", "$20^\\circ$", "$5^\\circ$", "$180^\\circ$"],
    correct: 2,
    solution: "გავხსნათ ფრჩხილები: $3a - 6b - 5a + 15c - 4c + 4b - 11c + 4b = -2a + 2b$.<br><br>გამოსახულება უდრის $2|b - a|$-ს. ის $0$-ია, როცა $a = b$, მაგალითად ტოლფერდა სამკუთხედში.<br><br><strong>პასუხი:</strong> გ) $0^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["angle-sum","negative-abs"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "წინა წელს სკოლის მოსწავლეთა $10\\%$ დადიოდა სპორტზე, წელს კი $25\\%$ დადის. რამდენი პროცენტით მეტი მოსწავლე დადის სპორტზე წელს, წინა წელთან შედარებით, თუ სკოლაში მოსწავლეთა რაოდენობა არ შეცვლილა?",
    options: ["$10\\%$", "$15\\%$", "$20\\%$", "$50\\%$", "$150\\%$", "$200\\%$"],
    correct: 4,
    solution: "ვთქვათ, სკოლაში $N$ მოსწავლეა. წინა წელს სპორტზე დადიოდა $0{,}1N$, წელს — $0{,}25N$.<br><br>ზრდა: $\\dfrac{0{,}25N - 0{,}1N}{0{,}1N} \\cdot 100\\% = 150\\%$.<br><br><strong>პასუხი:</strong> ე) $150\\%$.",
    tags: [],
    area: "algebra",
    topics: ["percent"],
    grade: 7,
    difficulty: 1,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს სამკუთხედის ორი გვერდის შუა მართობებს შორის კუთხე, თუ ამ სამკუთხედის ორი კუთხეა $57^\\circ$ და $67^\\circ$.",
    options: ["$72^\\circ$", "$56^\\circ$", "$52^\\circ$", "$66^\\circ$", "$45^\\circ$", "$76^\\circ$"],
    correct: 1,
    solution: "შუა მართობები გვერდების მართობულია, ამიტომ მათ შორის კუთხე ტოლია იმ გვერდებს შორის კუთხისა, ანუ სამკუთხედის ერთ-ერთი კუთხისა (ან მისი შემავსებლის $180^\\circ$-მდე).<br><br>სამკუთხედის კუთხეებია $57^\\circ$, $67^\\circ$ და $180^\\circ - 57^\\circ - 67^\\circ = 56^\\circ$. ჩამოთვლილთაგან გვაქვს $56^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $56^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["angle-sum"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "$ABC$ სამკუთხედის $A$ და $C$ კუთხეებიდან გავლებულ სიმაღლეებს შორის კუთხე $30^\\circ$-ია. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $B$ კუთხის სიდიდე?",
    options: ["$30^\\circ$", "$36^\\circ$", "$72^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
    correct: 0,
    solution: "$A$-დან გავლებული სიმაღლე $BC$-ს მართობულია, $C$-დან გავლებული — $AB$-ს. ამიტომ სიმაღლეებს შორის კუთხე ტოლია $AB$ და $BC$ წრფეებს შორის კუთხისა: $\\angle B$ ან $180^\\circ - \\angle B$.<br><br>აქედან $\\angle B = 30^\\circ$ ან $\\angle B = 150^\\circ$.<br><br><strong>პასუხი:</strong> ა) $30^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "რიცხვი $470$ დაყვეს სამ $3$, $4$ და $5$-ის უკუპროპორციულ ნაწილად. იპოვეთ უდიდესისა და უმცირესი ნაწილების სხვაობა.",
    options: ["$\\dfrac{175}{12}$", "$\\dfrac{217}{12}$", "$\\dfrac{470}{7}$", "$80$", "$50$", "$30$"],
    correct: 3,
    solution: "ნაწილები პროპორციულია $\\dfrac{1}{3} : \\dfrac{1}{4} : \\dfrac{1}{5} = 20 : 15 : 12$. $20 + 15 + 12 = 47$, ერთი წილი $470 : 47 = 10$.<br><br>ნაწილებია $200$, $150$, $120$. სხვაობა: $200 - 120 = 80$.<br><br><strong>პასუხი:</strong> დ) $80$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "$A$ სიმრავლე შედგება ისეთი ხუთი განსხვავებული ნატურალური რიცხვისგან, რომელთა საშუალო $10$-ის ტოლია. $B$ სიმრავლე შედგება ისეთი ექვსი განსხვავებული ნატურალური რიცხვისგან, რომელთა საშუალო $10$-ის ტოლია. იპოვეთ $|a − b|$ გამოსახულების უდიდესი მნიშვნელობა, თუ $a ∈ A$ და $b ∈ B$.",
    options: ["$1$", "$10$", "$0$", "$59$", "$39$", "$44$"],
    correct: 5,
    solution: "$A$-ს ელემენტების ჯამია $50$, $B$-სი — $60$.<br><br>$B$-ს უდიდესი შესაძლო ელემენტია $60 - (1 + 2 + 3 + 4 + 5) = 45$, $A$-ს უმცირესი — $1$: $|a - b| = 44$.<br><br>მეორე ვარიანტი: $A$-ს უდიდესი $50 - (1 + 2 + 3 + 4) = 40$, $B$-ს უმცირესი $1$ — მხოლოდ $39$. უდიდესია $44$.<br><br><strong>პასუხი:</strong> ვ) $44$.",
    tags: [],
    area: "prob-stats",
    topics: ["statistics"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "იპოვეთ $5|x − 1{,}4| + 3|x − 7| − 2(x − 12)$ გამოსახულების მნიშვნელობა, თუ $x = 1{,}99$.",
    options: ["$0$", "$199$", "$19{,}9$", "$27$", "$38$", "$15$"],
    correct: 4,
    solution: "$x = 1{,}99$-ზე: $x - 1{,}4 = 0{,}59 > 0$, $x - 7 = -5{,}01 < 0$.<br><br>$5 \\cdot 0{,}59 + 3 \\cdot 5{,}01 - 2 \\cdot (1{,}99 - 12) = 2{,}95 + 15{,}03 + 20{,}02 = 38$.<br><br><strong>პასუხი:</strong> ე) $38$.",
    tags: [],
    area: "algebra",
    topics: ["negative-abs"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "იპოვეთ ტოლფერდა $ABC$ სამკუთხედის $A$ კუთხის გრადუსული ზომა, თუ $C$ კუთხის გრადუსული ზომაა $100^\\circ$.",
    options: ["$30^\\circ$", "$10^\\circ$", "$40^\\circ$", "$80^\\circ$", "$100^\\circ$", "შეუძლებელია განსაზღვრა"],
    correct: 2,
    solution: "სამკუთხედს ორი ბლაგვი კუთხე ვერ ექნება, ამიტომ $100^\\circ$-იანი $C$ კუთხე წვეროსთან მდებარე კუთხეა, $A$ და $B$ კი ფუძესთან მდებარე ტოლი კუთხეები.<br><br>$\\angle A = \\dfrac{180^\\circ - 100^\\circ}{2} = 40^\\circ$.<br><br><strong>პასუხი:</strong> გ) $40^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "სამკუთხედის გვერდების სიგრძეები $7$-ის, $8$-ისა და $10$-ის პირდაპირპროპორციულია. იპოვეთ სამკუთხედის პერიმეტრი, თუ უმცირესი გვერდი $14\\text{სმ}$-ია.",
    options: ["$70\\text{სმ}$", "$55\\text{სმ}$", "$60\\text{სმ}$", "$50\\text{სმ}$", "$80\\text{სმ}$", "$65\\text{სმ}$"],
    correct: 3,
    solution: "გვერდებია $7k$, $8k$, $10k$. $7k = 14$, ამიტომ $k = 2$.<br><br>პერიმეტრი: $25k = 50$ სმ.<br><br><strong>პასუხი:</strong> დ) $50\\text{სმ}$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //11
  {
    question: "რამდენ პროცენტიანი $50$ ლიტრი მარილხსნარი უნდა დავამატოთ $30$ ლიტრ $10\\%$-იან მარილხსნარს, რომ მივიღოთ $5\\%$-იანი მარილხსნარი?",
    options: ["$1\\%$", "$2\\%$", "$4\\%$", "$5\\%$", "$10\\%$", "$20\\%$"],
    correct: 1,
    solution: "$30$ ლ $10\\%$-იან ხსნარში $3$ ლ მარილია. მიღებულ $80$ ლ $5\\%$-იან ხსნარში უნდა იყოს $4$ ლ მარილი.<br><br>ესე იგი, $50$ ლ ხსნარში $1$ ლ მარილია: $\\dfrac{1}{50} = 2\\%$.<br><br><strong>პასუხი:</strong> ბ) $2\\%$.",
    tags: [],
    area: "algebra",
    topics: ["percent","word-problems"],
    grade: 7,
    difficulty: 2,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "ყუთში $10$ თეთრი, $8$ წითელი, $7$ მწვანე ფანქარია. ყუთში არსებული ფანქრების მაქსიმუმ რამდენი პროცენტი უნდა ამოვიღოთ ყუთიდან მასში ჩაუხედავად, რომ ყუთში აუცილებლად დარჩეს სამივე ფერის ორ-ორი ფანქარი მაინც?",
    options: ["$20\\%$", "$24\\%$", "$76\\%$", "$72\\%$", "$52\\%$", "$48\\%$"],
    correct: 0,
    solution: "ყუთში $25$ ფანქარია. ყველაზე ცუდ შემთხვევაში ყველა ამოღებული ფანქარი მწვანეა. რომ მწვანე ორი მაინც დარჩეს, შეიძლება ამოვიღოთ არაუმეტეს $7 - 2 = 5$ ფანქრისა.<br><br>$\\dfrac{5}{25} = 20\\%$.<br><br><strong>პასუხი:</strong> ა) $20\\%$.",
    tags: [],
    area: "algebra",
    topics: ["percent"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "გიორგიმ პირველ დღეს სამუშაოს $20\\%$ შეასრულა, სამუშაოს დარჩენილი ნაწილის რამდენი პროცენტი უნდა შეასრულოს მეორე დღეს, რომ ამ ორი დღის მუშაობის შედეგად მთელი სამუშაოს ნახევარი იყოს შესრულებული?",
    options: ["$47{,}5\\%$", "$30\\%$", "$32\\%$", "$37{,}5\\%$", "$44{,}5\\%$", "$14\\%$"],
    correct: 3,
    solution: "მეორე დღეს უნდა შესრულდეს მთელი სამუშაოს $50\\% - 20\\% = 30\\%$. დარჩენილი ნაწილი მთელის $80\\%$-ია.<br><br>$\\dfrac{30}{80} = 37{,}5\\%$.<br><br><strong>პასუხი:</strong> დ) $37{,}5\\%$.",
    tags: [],
    area: "algebra",
    topics: ["percent","word-problems"],
    grade: 7,
    difficulty: 2,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "ტოლფერდა სამკუთხედის ორი გვერდი ისე შეეფარდება ერთმანეთს, როგორც $3 : 4$. ამ სამკუთხედის პერიმეტრია $88\\text{სმ}$. იპოვეთ სამკუთხედის უმცირესი გვერდი, თუ სამივე გვერდი მთელი რიცხვია.",
    options: ["$18$", "$20$", "$24$", "$28$", "$32$", "$33$"],
    correct: 2,
    solution: "თუ გვერდებია $3k, 3k, 4k$, მაშინ $10k = 88$, $k = 8{,}8$ — გვერდები მთელი არ არის.<br><br>თუ გვერდებია $4k, 4k, 3k$, მაშინ $11k = 88$, $k = 8$: გვერდებია $32, 32, 24$.<br><br>უმცირესი გვერდია $24$.<br><br><strong>პასუხი:</strong> გ) $24$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "$ABC$ სამკუთხედის $A$ და $C$ კუთხეების ჯამის გრადუსული ზომა $B$ კუთხის გრადუსული ზომის $80\\%$-ია. იპოვეთ $A$ და $C$ კუთხის ბისექტრისებს შორის უმცირესი კუთხე.",
    options: ["$15^\\circ$", "$10^\\circ$", "$45^\\circ$", "$20^\\circ$", "$40^\\circ$", "$30^\\circ$"],
    correct: 4,
    solution: "$\\angle A + \\angle C = 0{,}8\\angle B$ და $\\angle A + \\angle B + \\angle C = 180^\\circ$, ამიტომ $1{,}8\\angle B = 180^\\circ$, $\\angle B = 100^\\circ$, $\\angle A + \\angle C = 80^\\circ$.<br><br>ბისექტრისების გადაკვეთის წერტილში $\\angle AIC = 180^\\circ - \\dfrac{\\angle A + \\angle C}{2} = 140^\\circ$, ხოლო წრფეებს შორის უმცირესი კუთხეა $180^\\circ - 140^\\circ = 40^\\circ$.<br><br><strong>პასუხი:</strong> ე) $40^\\circ$.",
    tags: [],
    area: "algebra",
    topics: ["percent"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "$a$ რიცხვი ნაკლებია $b$ რიცხვზე $20\\%$-ით, ხოლო $c$ რიცხვი მეტია $a$ რიცხვზე $40\\%$-ით. რამდენი პროცენტითაა მეტი $b$ და $c$ რიცხვებს შორის უდიდესი უმცირესზე?",
    options: ["$10\\%$", "$20\\%$", "$60\\%$", "$48\\%$", "$75\\%$", "$12\\%$"],
    correct: 5,
    solution: "$a = 0{,}8b$, $c = 1{,}4a = 1{,}4 \\cdot 0{,}8b = 1{,}12b$.<br><br>$c$ მეტია $b$-ზე $12\\%$-ით.<br><br><strong>პასუხი:</strong> ვ) $12\\%$.",
    tags: [],
    area: "algebra",
    topics: ["percent"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "იპოვეთ $|||3x − 1| − 1| + 6| = 7$ განტოლების ამონახსნთა ჯამი.",
    options: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{6}$", "$0$", "$1$", "$7$", "$12$"],
    correct: 3,
    solution: "$||3x - 1| - 1| = 1$, ამიტომ $|3x - 1| - 1 = 1$ ან $|3x - 1| - 1 = -1$.<br><br>$|3x - 1| = 2$: $x = 1$ ან $x = -\\dfrac{1}{3}$. $|3x - 1| = 0$: $x = \\dfrac{1}{3}$.<br><br>ჯამი: $1 - \\dfrac{1}{3} + \\dfrac{1}{3} = 1$.<br><br><strong>პასუხი:</strong> დ) $1$.",
    tags: [],
    area: "algebra",
    topics: ["abs-eq"],
    grade: 7,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "ვაჭარმა $A$ ქალაქიდან $B$ ქალაქში პროდუქციის ჩასატანად სამი საბაჟო უნდა გაიაროს. პირველზე ის ტოვებს პროდუქციის მეათედ ნაწილს, მეორეზე დარჩენილის $20\\%$-ს, ხოლო მესამეზე დარჩენილის მესამედ ნაწილს. თავდაპირველი პროდუქციის რამდენი პროცენტი მიიტანა ვაჭარმა $B$ ქალაქში?",
    options: ["$10\\%$", "$25\\%$", "$33\\%$", "$48\\%$", "$50\\%$", "$72\\%$"],
    correct: 3,
    solution: "პირველი საბაჟოს შემდეგ რჩება $0{,}9$, მეორის შემდეგ $0{,}9 \\cdot 0{,}8 = 0{,}72$, მესამის შემდეგ $0{,}72 \\cdot \\dfrac{2}{3} = 0{,}48$.<br><br><strong>პასუხი:</strong> დ) $48\\%$.",
    tags: [],
    area: "algebra",
    topics: ["percent"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "$ABC$ სამკუთხედის $AB$ და $BC$ გვერდების შუამართობები $AC$ გვერდზე გადაიკვეთებიან. იპოვეთ $\\angle A + \\angle C$.",
    options: ["$120^\\circ$", "$150^\\circ$", "$100^\\circ$", "$90^\\circ$", "$80^\\circ$", "შეუძლებელია განსაზღვრა"],
    correct: 3,
    solution: "შუამართობების გადაკვეთის წერტილი შემოხაზული წრეწირის ცენტრია. თუ ის $AC$-ზეა, $AC$ დიამეტრია და $B$ კუთხე მასზე დაყრდნობილი ჩახაზული კუთხეა: $\\angle B = 90^\\circ$.<br><br>$\\angle A + \\angle C = 90^\\circ$.<br><br><strong>პასუხი:</strong> დ) $90^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","angle-sum","right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "ტოლფერდა $ABC$ ($AB = AC$) სამკუთხედის $AC$ გვერდზე აღებულია $E$ წერტილი. $AE$ მონაკვეთზე აღებულია $D$ წერტილი ისე, რომ $ED = BE$. იპოვეთ $\\angle DBC$, თუ $\\angle CBE = \\angle DBA$.",
    options: ["$60^\\circ$", "$72^\\circ$", "$75^\\circ$", "$30^\\circ$", "$45^\\circ$", "$54^\\circ$"],
    correct: 0,
    solution: "ვთქვათ $\\angle ABC = \\angle ACB = \\beta$ და $\\angle CBE = \\angle DBA = x$. მაშინ $\\angle DBE = \\beta - 2x$ და $\\angle DBC = \\beta - x$.<br><br>$ED = BE$, ამიტომ $\\angle BDE = \\angle DBE = \\beta - 2x$. $DBC$ სამკუთხედიდან $\\angle BDC = 180^\\circ - (\\beta - x) - \\beta$.<br><br>$\\angle BDE = \\angle BDC$, ამიტომ $180^\\circ - 2\\beta + x = \\beta - 2x$, ანუ $\\beta - x = 60^\\circ$.<br><br><strong>პასუხი:</strong> ა) $60^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "$A$ არის იმ ორნიშნა რიცხვების რაოდენობა, რომელთაც $7$ გამყოფი აქვს, ხოლო $B$ იმ სამნიშნა რიცხვების რაოდენობა, რომელთაც $7$ გამყოფი აქვს. რისი ტოლია $A \\cdot B$ ნამრავლი?",
    options: ["$6$", "$7$", "$8$", "$3$", "$2$", "$1$"],
    correct: 5,
    solution: "რიცხვს ზუსტად $7$ გამყოფი აქვს მხოლოდ მაშინ, როცა ის $p^6$ სახისაა ($p$ მარტივია), რადგან $7$ მარტივი რიცხვია.<br><br>ორნიშნა: მხოლოდ $2^6 = 64$, $A = 1$. სამნიშნა: მხოლოდ $3^6 = 729$, $B = 1$.<br><br>$A \\cdot B = 1$.<br><br><strong>პასუხი:</strong> ვ) $1$.",
    tags: [],
    area: "algebra",
    topics: ["prime-factor"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "ჩამოთვლილთაგან რისი ტოლია $a + b$, თუ $5x − 2 = 2a + 3b$ და $|2x − 1| = b$ განტოლებები ტოლფასია?",
    options: ["$0$", "$1$", "$\\dfrac{1}{2}$", "$\\dfrac{1}{4}$", "$2$", "$5$"],
    correct: 3,
    solution: "პირველ განტოლებას ზუსტად ერთი ამონახსნი აქვს. $|2x - 1| = b$-ს ერთი ამონახსნი აქვს მხოლოდ $b = 0$-ზე: $x = \\dfrac{1}{2}$.<br><br>ის პირველსაც უნდა აკმაყოფილებდეს: $5 \\cdot \\dfrac{1}{2} - 2 = 2a$, ანუ $a = \\dfrac{1}{4}$.<br><br>$a + b = \\dfrac{1}{4}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{1}{4}$.",
    tags: [],
    area: "algebra",
    topics: ["abs-eq"],
    grade: 7,
    difficulty: 3,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "სკოლის ხუთი სხვადასხვა კლასის $30$-მა მოსწავლემ სკოლის ბიბლიოთეკისთვის $40$ წიგნი მოიტანა. ამასთან, თანაკლასელებმა ერთნაირი რაოდენობის, ხოლო სხვადასხვა კლასის მოსწავლეებმა სხვადასხვა რაოდენობის წიგნები მოიტანეს. რამდენმა მოსწავლემ მოიტანა თითო წიგნი?",
    options: ["$29$", "$20$", "$24$", "$23$", "$26$", "$25$"],
    correct: 4,
    solution: "ხუთ კლასს წიგნების განსხვავებული რაოდენობა მოაქვს ერთ მოსწავლეზე, ამიტომ ეს რიცხვები მინიმუმ $1, 2, 3, 4, 5$-ია.<br><br>თუ ყველამ თითო წიგნი მოიტანა, იქნებოდა $30$ წიგნი; დამატებით $10$ წიგნია. $2, 3, 4, 5$ წიგნის მომტან კლასებში თითო მოსწავლე მაინც არის და ისინი უკვე იძლევიან $1 + 2 + 3 + 4 = 10$ დამატებით წიგნს.<br><br>ამიტომ ამ კლასებში ზუსტად თითო მოსწავლეა, დანარჩენმა $30 - 4 = 26$-მა თითო წიგნი მოიტანა.<br><br><strong>პასუხი:</strong> ე) $26$.",
    tags: [],
    area: "algebra",
    topics: ["diophantine","word-problems"],
    grade: 7,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "$ABC$ ტოლგვერდა სამკუთხედის $BC$ გვერდზე აღებულია $M$ წერტილი. ხოლო $AC$ გვერდის გაგრძელებაზე $N$ წერტილი ($C$ წერტილი $A$ და $N$ წერტილებს შორისაა) ისე, რომ $AM = MN$. იპოვეთ $CN$ მონაკვეთის სიგრძის რამდენი პროცენტია $BM$ მონაკვეთის სიგრძე.",
    options: ["$100\\%$", "$50\\%$", "$75\\%$", "$80\\%$", "$150\\%$", "$125\\%$"],
    correct: 0,
    solution: "ვთქვათ, გვერდი $a$-ა, $BM = x$, მაშინ $MC = a - x$. $AMN$ ტოლფერდაა, ამიტომ $M$-დან $AN$-ზე დაშვებული მართობის ფუძე $H$ არის $AN$-ის შუა წერტილი.<br><br>$MHC$ მართკუთხა სამკუთხედში $\\angle C = 60^\\circ$, ამიტომ $CH = \\dfrac{a - x}{2}$ და $AH = a - \\dfrac{a - x}{2} = \\dfrac{a + x}{2}$.<br><br>$AN = 2AH = a + x$, ამიტომ $CN = x = BM$.<br><br><strong>პასუხი:</strong> ა) $100\\%$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","percent"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    image: "quizzes/class-7/images/image.18.webp",
    question: "მოცემულ ნახაზზე $KB$ და $FC$ პარალელური წრფეებია, ხოლო $KPL$ და $FPN$ მართკუთხა სამკუთხედებია ($\\angle L = 90^\\circ$, $\\angle N = 90^\\circ$). იპოვეთ $\\angle NFC$, თუ $\\angle BKL = 47^\\circ$, $\\angle LPN = 122^\\circ$.",
    options: ["$8^\\circ$", "$13^\\circ$", "$15^\\circ$", "$11^\\circ$", "$9^\\circ$", "$17^\\circ$"],
    correct: 3,
    solution: "$P$ პარალელურ წრფეებს შორისაა, ამიტომ $\\angle KPF = \\angle BKP + \\angle CFP$. აქ $\\angle BKP = 47^\\circ + \\angle LKP$ და $\\angle CFP = \\angle NFC + \\angle NFP$.<br><br>მართკუთხა სამკუთხედებიდან $\\angle KPL = 90^\\circ - \\angle LKP$, $\\angle FPN = 90^\\circ - \\angle NFP$.<br><br>$P$ წერტილის გარშემო კუთხეების ჯამი: $\\angle KPL + \\angle KPF + \\angle FPN + \\angle LPN = 360^\\circ$, ანუ $(90^\\circ - \\angle LKP) + (47^\\circ + \\angle LKP + \\angle NFC + \\angle NFP) + (90^\\circ - \\angle NFP) + 122^\\circ = 360^\\circ$.<br><br>აქედან $349^\\circ + \\angle NFC = 360^\\circ$, $\\angle NFC = 11^\\circ$.<br><br><strong>პასუხი:</strong> დ) $11^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle","parallel-lines"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
