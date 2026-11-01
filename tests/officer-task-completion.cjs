const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const jsx = require('react/jsx-runtime');
function nodes(tree, predicate) {
  const result = [];
  function walk(n) { if (Array.isArray(n)) return n.forEach(walk); if (!n?.props) return; if (predicate(n)) result.push(n); walk(n.props.children); }
  walk(tree); return result;
}
function harness(overrides = {}, evaluations = []) {
  let scored = true;
  const saved = [];
  const props = { task: { id: 'task', assigned_to: 'alice', status: 'in_progress', title: 'Workshop', ...overrides }, evaluations, peopleNames: { alice: 'Alice', bob: 'Bob' }, busy: false, onCancel() {}, onSave: (...args) => saved.push(args) };
  const deps = { react: { useState: () => [scored, value => { scored = value; }] }, 'react/jsx-runtime': jsx, '@/lib/peet': { officerTaskPeople: task => [task.assigned_to, ...(task.officer_task_members || []).map(row => row.officer_id)] }, './officerboard.module.css': { default: {} } };
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync('components/officerboard/OfficerTaskCompletion.tsx', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText, { exports, require: name => deps[name], FormData: class { constructor(fields) { this.fields = fields; } get(name) { return this.fields[name] ?? null; } } });
  return { props, saved, render: () => exports.default(props), submit(fields) { this.render().props.onSubmit({ preventDefault() {}, currentTarget: fields }); } };
}
test('Unsubmitted solo work defaults to scored completion and sends explicit scores', () => {
  const h = harness(); const tree = h.render();
  assert.equal(nodes(tree, n => n.type === 'select')[0].props.value, 'scored');
  h.submit({ notes: 'Reviewer verified work.', 'alice-efficiency': '3', 'alice-effectiveness': '3.5', 'alice-time': '2.5' });
  assert.equal(h.saved[0][0], 'complete_officer_task');
  assert.deepEqual(JSON.parse(JSON.stringify(h.saved[0][1].p_scores)), [{ officer_id: 'alice', efficiency: 3, effectiveness: 3.5, time: 2.5 }]);
});
test('Collaborations provide independent score inputs even without any reflections', () => {
  const h = harness({ individual_peet: true, officer_task_members: [{ officer_id: 'bob' }] });
  assert.equal(nodes(h.render(), n => n.type === 'input').length, 6);
  h.submit({ notes: 'Observed both contributions.', 'alice-efficiency': '2', 'alice-effectiveness': '3', 'alice-time': '4', 'bob-efficiency': '4', 'bob-effectiveness': '3', 'bob-time': '2' });
  assert.equal(h.saved[0][1].p_scores[0].efficiency, 2);
  assert.equal(h.saved[0][1].p_scores[1].efficiency, 4);
});
test('Unscored completion removes required score inputs and sends no scores', () => {
  const h = harness(); nodes(h.render(), n => n.type === 'select')[0].props.onChange({ target: { value: 'unscored' } });
  assert.equal(nodes(h.render(), n => n.type === 'input').length, 0);
  h.submit({ notes: 'Closed after priorities changed.' });
  assert.equal(h.saved[0][1].p_scores, null);
});
test('Completed history permits adding and adjusting individual scores', () => {
  const h = harness({ status: 'completed', individual_peet: true }, [{ task_id: 'task', officer_id: 'alice', efficiency: 2, effectiveness: 3, time: 4 }]);
  const tree = h.render();
  assert.equal(nodes(tree, n => n.type === 'select').length, 0);
  assert.equal(nodes(tree, n => n.props.name === 'alice-efficiency')[0].props.defaultValue, 2);
  assert.ok(nodes(tree, n => n.type === 'button' && n.props.children === 'Save scores').length);
});
