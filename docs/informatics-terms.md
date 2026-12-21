# Informatics terms (English → Georgian)

The wording of every page in `informatics/`. The list was reviewed by the site's owner in December 2026; use these words, and
add new ones here when a page needs them. C++ names (`vector`, `set`, `map`, `sort`, `break`…) stay in English. On first use a
term gets its English name in brackets.

**Basics.** program პროგრამა · code კოდი · statement ბრძანება · operation (counting time) მოქმედება · variable ცვლადი · type ტიპი ·
overflow გადავსება · condition პირობა · true / false ჭეშმარიტი / მცდარი · conditional statement პირობითი ოპერატორი · loop ციკლი ·
nested loop ჩადგმული ციკლი · outer / inner loop გარე / შიდა ციკლი · repetition გამეორება · step of an algorithm ბიჯი (a step
walked in a maze or along a path: ნაბიჯი) · initialization / update of `for` დასაწყისი / ცვლილება · infinite loop უსასრულო ციკლი ·
off-by-one ერთით აცდენა · block ბლოკი · curly braces ფიგურული ფრჩხილები · semicolon წერტილ-მძიმე · input / output შეტანა / გამოტანა ·
input data / printed result შესატანი მონაცემები / გამოტანილი შედეგი · read / print წაკითხვა / დაბეჭდვა · run გაშვება ·
function ფუნქცია · library ბიბლიოთეკა · integer / real number მთელი / ნამდვილი რიცხვი · character სიმბოლო · parameter / argument
პარამეტრი / არგუმენტი · return a value მნიშვნელობის დაბრუნება · function call ფუნქციის გამოძახება · local / global variable
ლოკალური / გლობალური ცვლადი · assignment მინიჭება · remainder ნაშთი · number systems თვლის სისტემები · binary system ორობითი
სისტემა · bit ბიტი. Not used: ტანი for a loop body (ბრძანებები, ციკლის შიგნით).

**Arrays, search, complexity.** array მასივი · element / index ელემენტი / ინდექსი · string, also a row of a table სტრიქონი · table
ცხრილი · cell უჯრა · sorting / sorted სორტირება / სორტირებული (not დალაგება; the verb დავალაგოთ, ვალაგებთ is fine) · increasing ზრდადობით · linear search წრფივი ძებნა · binary search
ორობითი ძებნა (on the answer: პასუხზე) · search range საძიებელი არე · boundary საზღვარი · limit on n ზღვარი · monotonic condition
მონოტონური პირობა · invariant ინვარიანტი · iterator იტერატორი · query შეკითხვა · precision სიზუსტე · complexity სირთულე · time /
memory დრო / მეხსიერება · comparison function შედარების ფუნქცია · prefix sums პრეფიქს ჯამები (not პრეფიქსული) · two pointers ორი
მაჩვენებელი · subarray / subsequence ქვემასივი / ქვემიმდევრობა · merge sort შერწყმით სორტირება · selection / insertion sort
ამორჩევით / ჩასმით სორტირება · bubble sort გაცვლებით სორტირება (not ბუშტისებური).

**Graphs.** graph გრაფი · vertex / edge წვერო / წიბო · neighbor მეზობელი · directed / undirected მიმართული / არამიმართული · weight /
weighted graph წონა / წონიანი გრაფი · path / shortest path გზა / უმოკლესი გზა · distance მანძილი · source საწყისი წვერო · visited
ნანახი · to mark მონიშვნა · layer ფენა · connected component ბმული კომპონენტი · state / move მდგომარეობა / სვლა · maze ლაბირინთი ·
BFS სიგანეში ძებნა · DFS სიღრმეში ძებნა · cycle ციკლი · degree წვეროს ხარისხი · in-degree შემომავალი ხარისხი · adjacency list / matrix მეზობლობის სია / მატრიცა ·
Dijkstra's algorithm დეიქსტრას ალგორითმი · minimum spanning tree მინიმალური დამფარავი ხე · tree / root / leaf ხე / ფესვი / ფოთოლი ·
parent / child მშობელი / შვილი.

**Methods and structures.** data structure მონაცემთა სტრუქტურა · queue რიგი · stack სტეკი · priority queue პრიორიტეტული რიგი ·
segment tree სეგმენტ ხე (not სეგმენტების) · recursion რეკურსია · base case საბაზისო შემთხვევა · brute force სრული გადარჩევა ·
backtracking უკან დაბრუნება · greedy algorithm ხარბი ალგორითმი · dynamic programming დინამიური პროგრამირება (not დინამიკური) · DP
transition გადასვლა · knapsack problem ზურგჩანთის ამოცანა · fast exponentiation სწრაფი ახარისხება · Euclid's algorithm ევკლიდეს
ალგორითმი · greatest common divisor უდიდესი საერთო გამყოფი · sieve of Eratosthenes ერატოსთენეს საცერი · test / time limit ტესტი /
დროის ლიმიტი.

**Added while writing the pages (on pages the user has reviewed).** top of a stack სტეკის თავი · monotonic stack მონოტონური სტეკი ·
deque ორმხრივი რიგი · sliding window მოძრავი ფანჯარა · key / value of a map გასაღები / მნიშვნელობა · heap გროვა · median მედიანა ·
entry / exit time შესვლის / გამოსვლის დრო · subtree ქვეხე · ancestor წინაპარი · topological sort ტოპოლოგიური სორტირება ·
relaxation გაუმჯობესება · representative of a set წარმომადგენელი · path compression გზის შემოკლება · spanning tree დამფარავი ხე ·
Kruskal's algorithm კრასკალის ალგორითმი · memoization რეკურსია მახსოვრობით · 0-1 / unbounded knapsack 0-1 / შეუზღუდავი ზურგჩანთა ·
increasing subsequence ზრდადი ქვემიმდევრობა · verdict ვერდიქტი · online judge შემმოწმებელი სისტემა · editor რედაქტორი · compiler კომპილატორი · modulo ნაშთი / მოდული · matrix მატრიცა · identity matrix ერთეულოვანი მატრიცა.
