---
id: set-map
title: set და map
area: core-tools
group: data-structures
grades: []
prerequisites: [arrays, strings, complexity]
next: [priority-queue, graph-representation]
reviewed: true
---

## მთავარი იდეა

`set` სიმრავლეა: ყოველ ელემენტს მხოლოდ ერთხელ ინახავს და სწრაფად გვპასუხობს, არის თუ არა ის შიგნით. `map` ლექსიკონია: ყოველ **გასაღებს** (key) თავისი **მნიშვნელობა** (value) შეესაბამება, მაგალითად სახელს ტელეფონის ნომერი.

`map` შეგვიძლია აღვიქვათ როგორც მასივი, რომლის „ინდექსი“ ნებისმიერი შეიძლება იყოს: სტრიქონი, უარყოფითი რიცხვი ან $10^{18}$.

## განმარტებები და კოდი

### set

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    set<int> s;
    for (int x : {5, 1, 9, 5, 1}) s.insert(x);
    cout << s.size() << "\n";              // გამეორებები არ ითვლება
    cout << s.count(9) << s.count(4) << "\n";
    s.erase(5);
    for (int x : s) cout << x << " ";      // ყოველთვის ზრდადობით
    cout << "\n";
    cout << *s.begin() << " " << *s.rbegin() << "\n";  // უმცირესი, უდიდესი
}
```

```output
3
10
1 9 
1 9
```

`s.lower_bound(x)` იპოვის პირველ ელემენტს, რომელიც $\ge x$, `s.upper_bound(x)` კი პირველს, რომელიც $>x$. თუ ასეთი არ არის, ვიღებთ `s.end()`-ს.

### map

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    map<string, int> cnt;
    string w;
    while (cin >> w) cnt[w]++;             // ახალი გასაღები 0-ით იწყება
    for (const auto& [word, c] : cnt) cout << word << ": " << c << "\n";
}
```

```input
to be or not to be
```

```output
be: 2
not: 1
or: 1
to: 2
```

`while (cin >> w)` კითხულობს, სანამ მონაცემები არ დამთავრდება.

### ნათესავები

| სტრუქტურა | რით განსხვავდება |
|---|---|
| `multiset` | ერთნაირ ელემენტებსაც ინახავს |
| `unordered_set`, `unordered_map` | სორტირების გარეშე, საშუალოდ $O(1)$ |

:::complexity
`set`-სა და `map`-ში ერთი გასაღების ჩასმას, წაშლასა და ძებნას $O(\log n)$ დრო სჭირდება. გავრცელებული რეალიზაცია დაბალანსებულ საძიებო ხეს იყენებს. მისი სიმაღლე ლოგარითმულია, თუმცა მარცხენა და მარჯვენა ქვეხეების ზომები შეიძლება განსხვავდებოდეს.
:::

## ამოხსნილი მაგალითები

:::example მარტივი
მოცემულია $n$ რიცხვი. ყოველი მათგანისთვის დაბეჭდე `YES`, თუ იგივე რიცხვი უკვე შეგვხვდა, სხვა შემთხვევაში `NO` ($n\le2\cdot10^5$, $|a_i|\le10^9$).
:::solution
მთვლელი მასივი არ გამოდგება: მნიშვნელობები ძალიან დიდია და უარყოფითიც. ნანახებს `set`-ში ვინახავთ.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<int> seen;
    while (n--) {
        int x;
        cin >> x;
        cout << (seen.count(x) ? "YES" : "NO") << "\n";
        seen.insert(x);
    }
}
```

```input
5
7 -3 7 0 -3
```

```output
NO
NO
YES
NO
YES
```
:::
:::

:::example საშუალო
ბიბლიოთეკაში ორი სახის ბრძანებაა: `+ x` ნიშნავს, რომ $x$ სიმაღლის წიგნი დაამატეს, `? x` კი კითხვაა: რა არის უმცირესი სხვაობა $x$-სა და რომელიმე წიგნის სიმაღლეს შორის? ერთი წიგნი მაინც ყოველთვის არის.
:::solution
საუკეთესო კანდიდატი მხოლოდ ორია: პირველი, რომელიც $\ge x$, და მის წინ მდგომი. ორივეს `lower_bound` გვაძლევს.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int q;
    cin >> q;
    set<long long> s;
    while (q--) {
        char c;
        long long x;
        cin >> c >> x;
        if (c == '+') {
            s.insert(x);
            continue;
        }
        long long best = LLONG_MAX;
        auto it = s.lower_bound(x);
        if (it != s.end()) best = min(best, *it - x);
        if (it != s.begin()) {
            --it;                       // წინა ელემენტი
            best = min(best, x - *it);
        }
        cout << best << "\n";
    }
}
```

```input
5
+ 20
+ 35
? 26
? 100
? 35
```

```output
6
65
0
```
:::
:::

:::example რთული
მოცემულია მასივი ($n\le2\cdot10^5$) და $k$. ყოველი $k$ სიგრძის ფანჯრისთვის დაბეჭდე, რამდენი **განსხვავებული** რიცხვია მასში.
:::solution
`map`-ში ვინახავთ, რამდენჯერ გვხვდება ყოველი რიცხვი ფანჯარაში. ახალს ვუმატებთ, გასულს ვაკლებთ. თუ რაოდენობა ნული გახდა, გასაღები **უნდა წავშალოთ**. მაშინ `map`-ის ზომა სწორედ პასუხია.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    map<int, int> cnt;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;
        if (i >= k) {
            int old = a[i - k];
            cnt[old]--;
            if (cnt[old] == 0) cnt.erase(old);
        }
        if (i >= k - 1) cout << cnt.size() << " ";
    }
    cout << "\n";
}
```

```input
7 3
1 2 1 3 3 3 2
```

```output
2 3 2 1 2
```

სირთულე $O(n\log n)$.
:::
:::

## გავრცელებული შეცდომები

- **`if (m[key])` შემოწმებისთვის.** თუ გასაღები არ იყო, `[]` მას **ქმნის** ნულოვანი მნიშვნელობით. გამოიყენე `m.count(key)`.
- **`lower_bound(s.begin(), s.end(), x)` `set`-ზე.** ის $O(n)$ დროს მოითხოვს. უნდა დაწერო `s.lower_bound(x)`.
- **`*s.end()`.** ბოლოს შემდეგ ელემენტი არ არის. ჯერ შეადარე `s.end()`-ს.
- **`multiset`-ში `erase(x)`.** ის $x$-ის **ყველა** ასლს შლის. ერთის წასაშლელად: `ms.erase(ms.find(x))`.
- **`unordered_map` Codeforces-ზე.** არსებობს სპეციალურად შერჩეული ტესტები, რომლებიც მას $O(n)$-მდე ანელებს. `map` უფრო საიმედოა.

## შეამოწმე თავი

:::check
რა დაიბეჭდება: `set<int> s = {3, 1, 2, 3}; cout << s.size() << *s.begin();`?
:::answer
`31`: სამი განსხვავებული ელემენტი, უმცირესია $1$.
:::
:::

:::check
როდის სჯობს `vector<int> cnt` `map<int,int>`-ს?
:::answer
როცა მნიშვნელობები არაუარყოფითი და პატარაა (დაახლოებით $10^6$-მდე). მაშინ წვდომა $O(1)$-ია და მუდმივიც ბევრად მცირეა.
:::
:::

:::check
როგორ დავთვალოთ სტრიქონის განსხვავებული ასოები ერთი ბრძანებით?
:::answer
`set<char>(s.begin(), s.end()).size()`.
:::
:::

## ივარჯიშე

- [Boy or Girl](https://codeforces.com/problemset/problem/236/A) — მარტივი. რამდენი განსხვავებული ასოა მომხმარებლის სახელში?
- [Registration System](https://codeforces.com/problemset/problem/4/C) — საშუალო. დაკავებულ სახელს რიცხვი უნდა მიაწერო. `map`-ის კლასიკური ამოცანა.
- [Misha and Changing Handles](https://codeforces.com/problemset/problem/501/B) — საშუალო. მომხმარებლები სახელებს იცვლიან. რა იყო თავდაპირველი სახელი?
- [Concert Tickets](https://cses.fi/problemset/task/1091) — საშუალო. ყოველ მყიდველს მიეცი ყველაზე ძვირი ბილეთი, რომელიც მის ფასს არ აჭარბებს.
- [Traffic Lights](https://cses.fi/problemset/task/1163) — საშუალო. ქუჩაზე რიგრიგობით დგამენ შუქნიშნებს. რა არის უგრძესი მონაკვეთი მათ შორის?
- [Anton and Letters](https://codeforces.com/problemset/problem/443/A) — Codeforces · 800. მოცემულია სიმრავლის ჩანაწერი, რომელშიც ასოები შეიძლება განმეორდეს. დათვალე განსხვავებული ასოები და გაითვალისწინე ცარიელი სიმრავლე.
