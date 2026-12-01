import test from 'node:test';
import assert from 'node:assert/strict';
import {initialState,normalizeState,buildDraft,hasPlaceholders,answerFingerprint,escapeHTML,countChars,wrapForPreview,stepDone,rememberDraft} from '../src/model.mjs';
test('empty notes are marked, never replaced with fabricated experience',()=>{
 const s=initialState(); const {text}=buildDraft(s);
 assert.ok(hasPlaceholders(text));assert.ok(text.includes('まだ書いていない'));
 assert.ok(!text.includes('努力しました'));assert.equal(s.draft,'');
});
test('only actual answers are assembled; optional experience is omitted',()=>{
 const s=initialState(); s.includeExperience=false;
 s.answers.school='探究を通して自分の疑問を調べたいです。';
 s.answers.fit='家でも実験することが好きだからです。';
 s.answers.experience='これは今回使わないメモです。';
 s.answers.plan='地域の水について調べたいです。';s.answers.action='川を観察します。';s.answers.future='自分の考えを伝えられる人になりたいです。';
 const d=buildDraft(s);assert.equal(d.blocks.length,3);assert.ok(!hasPlaceholders(d.text));assert.ok(!d.text.includes('今回使わない'));
 assert.ok(d.text.includes(s.answers.school+s.answers.fit));assert.equal(s.answers.experience,'これは今回使わないメモです。');
});
test('rebuilding does not mutate a manually edited draft',()=>{
 const s=initialState();s.draft='自分で直した大切な文章';const old=answerFingerprint(s);s.answers.fit='新しい理由です。';
 buildDraft(s);assert.equal(s.draft,'自分で直した大切な文章');assert.notEqual(answerFingerprint(s),old);
});
test('import round trip retains notes, draft, history and review status',()=>{
 const s=initialState();s.answers.school='テスト用の言葉';s.draft='試験用の下書き。';s.checks.reason=true;rememberDraft(s,'前の文章');
 const n=normalizeState(JSON.parse(JSON.stringify(s)));assert.deepEqual(n,s);
});
test('import rejects invalid versions and limits fields, indices and untrusted keys',()=>{
 assert.throws(()=>normalizeState({version:99,answers:{}}));assert.throws(()=>normalizeState({version:1,answers:[]}));
 const s=initialState();s.step=900;s.previewCols=100;s.answers.school='あ'.repeat(9000);s.schoolHints=['inquiry','bad-id'];s.answers.injected='ignored';
 const n=normalizeState(s);assert.equal(n.step,5);assert.equal(n.previewCols,48);assert.equal(n.answers.school.length,6000);assert.deepEqual(n.schoolHints,['inquiry']);assert.equal(n.answers.injected,undefined);
});
test('user content is escaped for HTML including textarea closing tags',()=>{
 const input='</textarea><img src=x onerror="alert(1)"> &';const out=escapeHTML(input);assert.ok(!out.includes('<'));assert.ok(out.includes('&lt;/textarea&gt;'));assert.ok(out.includes('&amp;'));
});
test('Unicode count and line estimate handle paragraphs without blank spacer rows',()=>{
 assert.equal(countChars('あ\n🍀 '),3);assert.deepEqual(wrapForPreview('　あいう\n\n　えお',3),['　あい','う','　えお']);
 assert.equal(wrapForPreview('あ'.repeat(32*14),32).length,14);
});
test('review cannot be complete with unfilled placeholders; experience can be skipped',()=>{
 const s=initialState();s.includeExperience=false;assert.ok(stepDone(s,1));s.draft='【未記入】';Object.keys(s.checks).forEach(k=>s.checks[k]=true);assert.ok(!stepDone(s,5));s.draft='自分の文章。';assert.ok(stepDone(s,5));
});
test('history is deduplicated and bounded to five earlier drafts',()=>{
 const s=initialState();for(let i=0;i<8;i++)rememberDraft(s,`文章${i}`);rememberDraft(s,'文章7');assert.equal(s.history.length,5);assert.equal(s.history[0].text,'文章7');
});
test('the largest assembled answers survive a backup round trip',()=>{
 const s=initialState();for(const k of Object.keys(s.answers))s.answers[k]='あ'.repeat(6000);s.draft=buildDraft(s).text;s.draftSource=answerFingerprint(s);
 for(let i=0;i<5;i++)rememberDraft(s,s.draft+i);
 const restored=normalizeState(JSON.parse(JSON.stringify(s)));assert.equal(restored.draft,s.draft);assert.deepEqual(restored.history,s.history);assert.equal(restored.draftSource,s.draftSource);
 assert.ok(Buffer.byteLength(JSON.stringify(s))<10000000);
});
