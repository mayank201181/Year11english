import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, checkWithTraps } from "../lib/answerCheck.ts";
import type { AnswerSpec } from "../lib/types.ts";
import { practice } from "../lib/topics/lang-p1-composition/practice.ts";

type Q = { id?: string; answer?: AnswerSpec };

function findQuestion(node: unknown, id: string): Q | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Q).id === id && (node as Q).answer) return node as Q;
  for (const child of Object.values(node as Record<string, unknown>)) {
    const hit = findQuestion(child, id);
    if (hit) return hit;
  }
  return undefined;
}

function specOf(id: string): AnswerSpec {
  const q = findQuestion(practice, id);
  assert.ok(q?.answer, `question ${id} not found`);
  return q.answer;
}

const SPELLING: [id: string, right: string, wrong: string[]][] = [
  ["lang-p1-composition-p1-q08", "definitely", ["definately", "definitly", "definetly"]],
  ["lang-p1-composition-p1-q09", "separate", ["seperate"]],
  ["lang-p1-composition-p2-q07", "necessary", ["neccessary", "necesary"]],
  ["lang-p1-composition-p2-q08", "accommodation", ["accomodation", "acommodation"]],
  ["lang-p1-composition-p2-q09", "conscience", ["consience", "concience", "conscious"]],
  ["lang-p1-composition-quiz-q08", "affect", ["effect", "afect"]],
  ["lang-p1-composition-p1-q10", "their", ["there", "thier"]],
];

test("spelling questions are flagged exact and reject the misspelling they test", () => {
  for (const [id, right, wrong] of SPELLING) {
    const spec = specOf(id);
    assert.equal(spec.type, "text", id);
    assert.equal(spec.type === "text" && spec.exact, true, `${id} should be exact`);
    assert.equal(checkAnswer(spec, right).status, "correct", `${id}: ${right}`);
    for (const w of wrong) assert.equal(checkAnswer(spec, w).status, "incorrect", `${id}: ${w}`);
  }
});

test("exact answers still ignore case and surrounding whitespace", () => {
  const spec = specOf("lang-p1-composition-p1-q08");
  assert.equal(checkAnswer(spec, "  Definitely ").status, "correct");
  assert.equal(checkAnswer(spec, "DEFINITELY").status, "correct");
  assert.equal(checkWithTraps(spec, "definately").status, "incorrect");
});

test("exact keeps apostrophes significant (its is not it's)", () => {
  const its: AnswerSpec = { type: "text", accept: ["its"], exact: true };
  assert.equal(checkAnswer(its, "its").status, "correct");
  assert.equal(checkAnswer(its, "it's").status, "incorrect");
  assert.equal(checkAnswer(its, "it’s").status, "incorrect");
});

test("questions without exact keep their typo tolerance", () => {
  const term: AnswerSpec = { type: "text", accept: ["personification"] };
  assert.equal(checkAnswer(term, "personifcation").status, "correct");
  assert.equal(checkAnswer({ ...term, exact: true }, "personifcation").status, "incorrect");
});
