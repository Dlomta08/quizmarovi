import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import quizHTML from "../quiz-content.js";
import quizzes from "../tools/tags-lib.js";

const source = file => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");

test("TeX comparisons survive HTML parsing without losing the surrounding formatting", () => {
  assert.equal(quizHTML("<em>$a<b$</em><br>$$x<y$$ and \\(m<n\\)"),
    "<em>$a&lt;b$</em><br>$$x&lt;y$$ and \\(m&lt;n\\)");
  assert.equal(quizHTML("$0&lt;a<1$"), "$0&lt;a&lt;1$");
});

test("published quizzes have intact content, gradeable answers, images and static pages", () => {
  const index = JSON.parse(source("quizzes.json"));
  for (const [subject, list] of [["math", quizzes.listMathQuizzes()], ["physics", quizzes.listPhysicsQuizzes()]]) {
    const live = new Set();
    for (const [grade, years] of Object.entries(index[subject])) {
      for (const [year, nums] of Object.entries(years)) {
        for (const q of nums) live.add(`${grade}/${year}/${q}`);
      }
    }
    for (const { file, grade, year, quiz, problems } of list) {
      if (!problems.length) continue;
      const id = `${grade}/${year}/${quiz}`;
      assert.ok(live.delete(id), file);
      const page = source("quiz/" + (subject === "physics" ? "physics/" : "") + id + ".html");
      assert.equal((page.match(/<li value="/g) || []).length, problems.length, file);
      for (const [i, p] of problems.entries()) {
        const where = file + " #" + (i + 1);
        assert.ok(p.question || p.image || p.task, where);
        if (p.image) assert.ok(fs.existsSync(new URL("../" + p.image, import.meta.url)), where);
        assert.ok(Array.isArray(p.options) && p.options.length <= 6, where);
        if (p.options.length) {
          const accepted = [p.correct].flat();
          assert.ok(accepted.length && accepted.every(n => Number.isInteger(n) && n >= 0 && n < p.options.length), where);
        }
      }
    }
    assert.deepEqual([...live], []);
  }
});

test("topics without children appear on the mastery map and count only their own practice", () => {
  const w = { TagUI: { state: { topic: new Map([["constructions", { parent: null, children: [] }]]) } } };
  vm.runInNewContext(source("mastery-lib.js"), { window: w, TagUI: w.TagUI });
  const row = { g: 8, y: "2024-25", q: 1, n: 1, o: ["a", "b"], t: ["constructions"] };
  const stats = ["constructions", "other"].map(practice_topic =>
    ({ problem_id: "8-2024-25-1-1", practice_topic, attempts: 1, correct_count: 1 }));
  const topic = w.QuizMasteryLib.buildTopics([row], stats, 8).get("constructions");
  assert.equal(topic.level, 4);
  assert.equal(topic.answers, 1);
});

function cloud(rpc) {
  const storage = new Map();
  const sessionStorage = {
    getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k),
  };
  const auth = {
    ready: Promise.resolve(), user: null, profile: null, client: { rpc },
    isLoggedIn() { return !!this.user; }, onChange() {},
  };
  const window = { QuizAuth: auth };
  vm.runInNewContext(source("cloud.js"), {
    window, sessionStorage, document: { readyState: "complete" }, console: { warn() {} },
    setTimeout() {}, clearTimeout() {},
  });
  return { auth, api: window.QuizCloud, queued: () => JSON.parse(storage.get("guest-attempts") || "[]") };
}

test("guest answers wait for a profile, retain order and cannot follow an account switch", async () => {
  const sent = [];
  const { auth, api, queued } = cloud(async (name, args) => {
    sent.push([auth.user.id, args.p_subject, args.p_answer, args.p_topic]);
    return { data: { is_correct: true } };
  });
  await api.recordAttempt("7-2025-26-1-1", 0, false, 1);
  auth.user = { id: "student" };
  await api.flushGuest();
  await api.recordAttempt("physics-8-2025-26-1-1", 2, true, 1, "speed");
  assert.equal(queued().length, 2);
  auth.user = auth.profile = { id: "other" };
  await api.flushGuest();
  assert.equal(sent.length, 0);
  auth.user = auth.profile = { id: "student" };
  await Promise.all([api.flushGuest(), api.flushGuest()]);
  assert.deepEqual(sent, [["student", "math", "0", undefined], ["student", "physics", "2", "speed"]]);
  assert.equal(queued().length, 0);
});

test("interrupted guest upload keeps unsent answers and retries only those", async () => {
  const sent = [];
  const { auth, api, queued } = cloud(async (_, args) => {
    sent.push(args.p_answer);
    if (sent.length === 2) throw new Error("offline");
    return { data: { is_correct: false } };
  });
  for (let n = 0; n < 3; n++) await api.recordAttempt("7-2025-26-1-1", n, false, 0);
  auth.user = auth.profile = { id: "student" };
  await api.flushGuest();
  assert.deepEqual(queued().map(a => a.answer), [1, 2]);
  await api.flushGuest();
  assert.deepEqual(sent, ["0", "1", "1", "2"]);
  assert.equal(queued().length, 0);
});

test("an answer the database refuses is dropped and does not hold up the ones behind it", async () => {
  const sent = [];
  const { auth, api, queued } = cloud(async (_, args) => {
    sent.push(args.p_problem_id);
    return args.p_problem_id === "7-2026-27-1-1"      // a new quiz, its answer key isn't in the database yet
      ? { error: { code: "P0001", message: "unknown problem" } } : { data: { is_correct: true } };
  });
  await api.recordAttempt("7-2026-27-1-1", 0, false, 1);
  await api.recordAttempt("7-2025-26-1-2", 1, true, 1);
  auth.user = auth.profile = { id: "student" };
  await api.flushGuest();
  assert.deepEqual(sent, ["7-2026-27-1-1", "7-2025-26-1-2"]);
  assert.equal(queued().length, 0);
});

test("a profile that failed to load does not keep answers from being saved", async () => {
  const sent = [];
  const { auth, api, queued } = cloud(async (_, args) => { sent.push(args.p_answer); return { data: {} }; });
  auth.user = { id: "student" };
  auth.profileFailed = true;
  await api.recordAttempt("7-2025-26-1-1", 3, false, 1);
  assert.deepEqual(sent, ["3"]);
  assert.equal(queued().length, 0);
});

test("an out-of-space practice quiz leaves the previous subject and simulation intact", () => {
  const sessionStorage = {
    randomQuizConfig: '{"subject":"physics"}', randomQuizData: "old", "sim-state:/random-quiz": "running",
    getItem(k) { return this[k]; }, removeItem(k) { delete this[k]; },
    setItem(k, v) { if (k === "randomQuizData") throw new Error("quota"); this[k] = v; },
  };
  const window = {};
  vm.runInNewContext(source("practice.js"), { window, sessionStorage });
  assert.throws(() => window.QuizPractice.openQuiz([], { subject: "math" }), /quota/);
  assert.equal(sessionStorage.randomQuizConfig, '{"subject":"physics"}');
  assert.equal(sessionStorage.randomQuizData, "old");
  assert.equal(sessionStorage["sim-state:/random-quiz"], "running");
});

test("a regular quiz preserves the daily first answer until midnight in Tbilisi", () => {
  const store = new Map();
  const localStorage = { getItem: k => store.get(k), setItem: (k, v) => store.set(k, v) };
  const window = {};
  let now = Date.parse("2026-12-31T19:59:59Z");
  vm.runInNewContext(source("progress.js"), { window, localStorage, Date: { now: () => now } });
  const progress = window.QuizProgress;
  const id = "9-2024-25-3-1";
  progress.record(id, false);
  progress.record(id, true);
  progress.record("physics-" + id, true);
  assert.equal(progress.status(id), "right");
  assert.deepEqual(JSON.parse(store.get("daily-first")), { [id]: { s: 0, d: "2026-12-31" } });
  now += 1000;
  progress.record(id, true);
  assert.deepEqual(JSON.parse(store.get("daily-first")), { [id]: { s: 1, d: "2027-01-01" } });
});

test("pagination breaks ties between multiple practised topics for the same problem", async () => {
  const { auth, api } = cloud();
  auth.user = auth.profile = { id: "student" };
  const orders = [];
  auth.client.from = () => ({
    select() { return this; },
    range(from) {
      orders.push([]);
      this.data = Array(from === 0 ? 1000 : 1).fill({});
      return this;
    },
    order(field) { orders.at(-1).push(field); return this; },
  });
  assert.equal((await api.fetchAll("my_topic_stats", "*", "problem_id")).length, 1001);
  assert.deepEqual(orders, [["problem_id", "practice_topic"], ["problem_id", "practice_topic"]]);
});
