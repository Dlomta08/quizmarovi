function toggleAllClasses() {
    const checkboxes = document.querySelectorAll('input[name="class"]');
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    checkboxes.forEach(cb => {
        cb.checked = !allChecked;
        cb.dispatchEvent(new Event('change'));
    });
}

function toggleAllQuizzes() {
    const checkboxes = document.querySelectorAll('input[name="quiz"]:enabled');
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    checkboxes.forEach(cb => {
        cb.checked = !allChecked;
        cb.dispatchEvent(new Event('change'));
    });
}

// Subject comes from the URL (?subject=physics) via subjects.js.
const RANDOM_SUBJECT = window.QuizSite.subject.id;
const QUIZ_BASE_DIR = window.QuizSite.subject.dir;

// Unbiased Fisher–Yates shuffle (returns a new array).
function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

async function generateQuiz() {
    const errorDiv = document.getElementById('errorMessage');
    const loadingDiv = document.getElementById('loadingSpinner');
    const generateBtn = document.querySelector('.generate-btn');

    errorDiv.style.display = 'none';
    loadingDiv.style.display = 'none';

    const classes = Array.from(document.querySelectorAll('input[name="class"]:checked')).map(cb => cb.value);
    const quizNumbers = Array.from(document.querySelectorAll('input[name="quiz"]:enabled:checked')).map(cb => cb.value);
    const problemCount = document.getElementById('problemCount').valueAsNumber;

    if (!classes.length || !quizNumbers.length || !Number.isInteger(problemCount) || problemCount < 1 || problemCount > 100) {
        errorDiv.textContent = 'აირჩიეთ კლასი და ქვიზი. ამოცანების რაოდენობა უნდა იყოს მთელი რიცხვი 1-დან 100-მდე.';
        errorDiv.style.display = 'block';
        return;
    }

    loadingDiv.style.display = 'block';
    generateBtn.disabled = true;

    // Only request quiz files that exist (listed in quizzes.json).
    let index = {};
    try { index = await window.QuizSite.loadQuizIndex(); } catch (err) { console.warn('quizzes.json not loaded', err); }

    const paths = [];
    for (const classNum of classes) {
        for (const [year, numbers] of Object.entries(index[classNum] || {})) {
            for (const quizNum of quizNumbers) {
                if (!numbers.includes(Number(quizNum))) continue;
                paths.push({
                    path: `${QUIZ_BASE_DIR}/class-${classNum}/${year}/quiz-${quizNum}.js`,
                    meta: { class: classNum, year: year, quiz: quizNum }
                });
            }
        }
    }
    
    const results = await Promise.all(
        paths.map(async ({path, meta}) => {
            try {
                const data = await QuizPractice.loadQuizScript(path);
                if (data) {
                    return data.map((p, k) => ({
                        // with its group's shared statement (and picture), see practice.js
                        ...window.QuizPractice.standalone(data, k),
                        // original grade/year/quiz/number, for saved results (progress.js).
                        // (`source` stays the problem's own textbook reference.)
                        origin: { ...meta, n: k + 1 }
                    })).filter(p => p.options && p.options.length);
                }
                return [];
            } catch (err) {
                console.warn(`Failed to load ${path}:`, err);
                return [];
            }
        })
    );

    const allProblems = results.flat();
    
    loadingDiv.style.display = 'none';
    generateBtn.disabled = false;

    if (allProblems.length == 0) {
        errorDiv.textContent = 'არჩეული პარამეტრებით ამოცანები ვერ მოიძებნა.';
        errorDiv.style.display = 'block';
        return;
    }

    const shuffled = shuffle(allProblems);
    const selectedProblems = shuffled.slice(0, Math.min(problemCount, allProblems.length));

    try {
        const config = { subject: RANDOM_SUBJECT, classes, quizNumbers, totalAvailable: allProblems.length };
        QuizPractice.openQuiz(selectedProblems, config);
    } catch (e) {
        errorDiv.textContent = 'მონაცემების შენახვისას მოხდა შეცდომა.';
        errorDiv.style.display = 'block';
    }
}
