// Dependency-free tests for WeekEase's pure helpers.
// Extracts the marked core block from index.html so the tests always
// exercise the exact code the page ships.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const core = html.match(/\/\* core:start[\s\S]*?\*\/([\s\S]*?)\/\* core:end \*\//);
assert.ok(core, "core block markers present in index.html");
const { todayName, weekToMarkdown, DAYS } = new Function(
  `const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]; ${core[1]}; return { todayName, weekToMarkdown, DAYS };`
)();

// todayName: JS getDay() is Sun=0..Sat=6; WeekEase is Mon-first.
assert.equal(todayName(new Date(2026, 11, 21)), "Mon"); // 2026-12-21 is a Monday
assert.equal(todayName(new Date(2026, 11, 25)), "Fri"); // 2026-12-25 is a Friday
assert.equal(todayName(new Date(2026, 11, 27)), "Sun"); // Sunday wraps to the last card
assert.deepEqual(DAYS.length, 7);

// weekToMarkdown: grouping, checkboxes, clear days, summary, whitespace.
const md = weekToMarkdown([
  { title: "Plan top 3", day: "Mon", cat: "Work", done: true },
  { title: "  30-min   run ", day: "Tue", cat: "Health", done: false },
]);
assert.match(md, /^# My week \(WeekEase\)/);
assert.match(md, /## Mon\n- \[x\] Plan top 3 \(Work\)/);
assert.match(md, /## Tue\n- \[ \] 30-min run \(Health\)/);
assert.match(md, /## Wed\n- _\(clear day\)_/);
assert.match(md, /_1 of 2 done\._$/);
assert.equal(weekToMarkdown([]).includes("_0 of 0 done._"), true);

console.log("weekease.test.mjs: all assertions passed");
