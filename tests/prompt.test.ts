import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPrompt, buildHandoffPrompt, buildDiagnosisMarkdown } from '../src/content/prompt.ts';
import { zh } from '../src/content/zh.ts';
import { en } from '../src/content/en.ts';

test('every task has the same copy in both languages', () => {
  assert.deepEqual(Object.keys(zh.goals), Object.keys(en.goals));
  assert.equal(Object.keys(zh.goals).length, 5);
  assert.deepEqual(Object.keys(zh.pains), Object.keys(en.pains));
  assert.equal(Object.keys(zh.pains).length, 6);
});

test('every blocker has three steps, prompt rules, traps and valid related links', () => {
  const painIds = new Set(Object.keys(zh.pains));
  for (const [id, pain] of Object.entries(zh.pains)) {
    assert.equal(pain.steps.length, 3, id);
    assert.ok(pain.promptRules.length > 0, id);
    assert.ok(pain.avoid.length > 0, id);
    for (const related of pain.related) assert.ok(painIds.has(related), `${id} -> ${related}`);
  }
});

test('buildPrompt uses the task-specific fallback and the selected blocker', () => {
  const goal = zh.goals.writing;
  const pain = zh.pains.unclear;
  const prompt = buildPrompt({ lang: 'zh', goal, pain, task: '   ', tried: '' });
  assert.match(prompt, new RegExp(goal.task));
  assert.match(prompt, new RegExp(pain.label));
  assert.match(prompt, /我已經試過：還沒有具體嘗試。/);
  for (const rule of pain.promptRules) assert.match(prompt, new RegExp(rule.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('buildPrompt returns English copy when lang is en', () => {
  const goal = en.goals.writing;
  const pain = en.pains.unclear;
  const prompt = buildPrompt({ lang: 'en', goal, pain, task: 'Draft a status email', tried: 'A short draft' });
  assert.match(prompt, /^You are a senior consultant in /);
  assert.match(prompt, /My task: Draft a status email/);
  assert.match(prompt, /What I've tried: A short draft/);
  assert.match(prompt, /Where I'm stuck:/);
  assert.match(prompt, /Definition of done:/);
});

test('handoff prompt continues from the diagnosis instead of restarting', () => {
  const pain = en.pains.generic;
  const handoff = buildHandoffPrompt({
    lang: 'en',
    goal: en.goals.summarizing,
    pain,
    task: 'Summarize this report',
    tried: '',
    progress: 'The first answer was too vague.',
  });
  assert.match(handoff, /do not start over/);
  assert.match(handoff, /Diagnosis completed so far/);
  assert.match(handoff, /The first answer was too vague\./);
  assert.match(handoff, /Ask at most two genuinely missing questions/);
});

test('markdown export includes both prompts and the source link', () => {
  const goal = zh.goals.planning;
  const pain = zh.pains.format;
  const prompt = buildPrompt({ lang: 'zh', goal, pain });
  const handoff = buildHandoffPrompt({ lang: 'zh', goal, pain });
  const markdown = buildDiagnosisMarkdown({
    lang: 'zh',
    goal,
    pain,
    task: '安排下週的出差行程',
    tried: '',
    progress: '',
    prompt,
    handoff,
    sourceUrl: 'https://stansu.github.io/ai-unstuck/#/result/planning/format',
  });
  assert.match(markdown, /^# AI 解題室 · 診斷交接包/);
  assert.match(markdown, /安排下週的出差行程/);
  assert.match(markdown, /## 起始提示詞/);
  assert.match(markdown, /## 接手提示詞（貼給下一個 AI）/);
  assert.match(markdown, /stansu\.github\.io\/ai-unstuck/);
});
