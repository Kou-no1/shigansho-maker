import {APP_VERSION,STORAGE_KEY,OFFICIAL,STEPS,FIELDS,FIELD_IDS,CHECKS,SCHOOL_CARDS,initialState,normalizeState,escapeHTML as esc,countChars,hasPlaceholders,answerFingerprint,buildDraft,stepDone,wrapForPreview,rememberDraft} from './model.mjs';

const ICONS={
 clover:'<path d="M12 12C3 13 1 7 5 4c3-2 6 0 7 4 1-4 4-6 7-4 4 3 2 9-7 8Zm0 0c-9-1-11 5-7 8 3 2 6 0 7-4 1 4 4 6 7 4 4-3 2-9-7-8Z"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 book:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2V5Z"/><path d="M12 7v14"/>',
 save:'<path d="M5 3h12l4 4v14H3V3h2Z"/><path d="M7 3v6h10V3M7 21v-8h10v8"/>',
 print:'<path d="M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6z"/><path d="M17 11h1"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
 sprout:'<path d="M12 21v-9c-7 0-9-4-9-8 6 0 9 3 9 8 0-6 3-9 9-9 0 6-3 9-9 9"/>',
 search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 people:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6m2 3c3 1 3 4 3 8"/>',
 pencil:'<path d="m15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6Z"/>',
 heart:'<path d="M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6l-9 9Z"/>',
};
const icon=(name,cls='')=>`<svg class="icon ${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.book}</svg>`;
const app=document.querySelector('#app');
const modalRoot=document.querySelector('#modal-root');
const printRoot=document.querySelector('#print-root');
let state=initialState(),saveTimer=null,toastTimer=null,storageOk=true,pendingImport=null,modalFocus=null;
let initialReadError=false;
try{const stored=localStorage.getItem(STORAGE_KEY);if(stored)state=normalizeState(JSON.parse(stored));}catch{initialReadError=true;storageOk=false;}
function saveSoon(){
 clearTimeout(saveTimer);setSaveLabel('保存中…');saveTimer=setTimeout(saveNow,300);
}
function saveNow(){
 clearTimeout(saveTimer);state.savedAt=new Date().toISOString();
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));storageOk=true;setSaveLabel('この端末に保存済み');}
 catch{storageOk=false;setSaveLabel('保存できません・データ保存を開いてください');}
}
function setSaveLabel(s){document.querySelectorAll('[data-save-status]').forEach(e=>{e.textContent=s;e.classList.toggle('save-error',!storageOk);});}
function toast(s){const el=document.querySelector('#toast');clearTimeout(toastTimer);el.textContent=s;el.classList.add('show');toastTimer=setTimeout(()=>el.classList.remove('show'),4200);}
function dateLabel(d){try{return new Intl.DateTimeFormat('ja-JP',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tokyo'}).format(new Date(d));}catch{return '保存した下書き';}}
function header(){return `<header class="app-header"><a href="#step-1" class="brand" data-action="step" data-step="0" aria-label="四ツ葉へのみちしるべ 最初のステップへ"><span class="brand-mark">${icon('clover')}</span><span class="brand-text">四ツ葉へのみちしるべ<span class="brand-subtitle">自分の言葉でつくる、志願理由ノート</span></span></a><div class="header-actions"><span class="save-state">${icon('check')}<span data-save-status>${storageOk?(state.savedAt?'この端末に保存済み':'この端末に自動保存'):'保存を確認してください'}</span></span><button type="button" class="button button-quiet" data-action="parent">${icon('heart')}<span>おうちの方へ</span></button><button type="button" class="button button-secondary" data-action="data">${icon('save')}<span>データ保存</span></button></div></header>`;}
function sidebar(){const done=STEPS.filter((_,i)=>stepDone(state,i)).length;return `<aside class="sidebar"><div class="sidebar-label">YOUR ROADMAP <span>自分のペースで進もう</span></div><div class="progress-copy"><strong data-progress-count>${done}</strong> / 6 ステップ</div><div class="progress-track" role="progressbar" aria-label="材料と見直しの進み具合" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="6"><div class="progress-bar" style="width:${done/6*100}%"></div></div><nav class="roadmap" aria-label="志願理由の6ステップ">${STEPS.map((s,i)=>`<button type="button" class="step-link ${state.step===i?'is-active':''} ${stepDone(state,i)?'is-complete':''}" data-action="step" data-step="${i}" ${state.step===i?'aria-current="step"':''}><span class="step-index">${String(i+1).padStart(2,'0')}</span><span class="step-copy"><span class="step-title">${s.title}</span><span class="step-subtitle">${s.subtitle}</span></span><span class="step-state" aria-label="${stepDone(state,i)?'材料あり':''}">${stepDone(state,i)?icon('check'):''}</span></button>`).join('')}</nav><div class="sidebar-foot"><span class="sidebar-note-icon">${icon('sprout')}</span><strong>小さな言葉から、<br>あなたらしい理由へ。</strong><p>途中で休んでも大丈夫。<br>どのステップにも戻れます。</p><button class="source-link" data-action="print-menu">質問シートを印刷する</button></div></aside>`;}
function render(){
 app.innerHTML=header()+`<div class="shell">${sidebar()}<main class="workspace" id="main"><div class="main-column"><div class="page-heading"><div><div class="eyebrow">STEP ${String(state.step+1).padStart(2,'0')} <span>／ 06</span></div><h1 id="page-title" tabindex="-1">${STEPS[state.step].heading}</h1><p class="lead">${STEPS[state.step].lead}</p><span class="time-chip">${icon('pencil')}${STEPS[state.step].minutes}・途中で保存してOK</span></div>${state.step===0?'<div class="hero-art" aria-hidden="true">__JOURNEY_SVG__</div>':''}</div>${stepContent()}${bottomNav()}<footer class="app-footer"><span>伊勢崎市立四ツ葉学園中等教育学校 志願理由書の学習サポート（非公式）</span><button type="button" class="source-link" data-action="sources">公式資料・作成のルール</button></footer></div>${insight()}</main></div>`;
 document.title=`${STEPS[state.step].title}｜四ツ葉へのみちしるべ`;
 updatePreview();
 const roadmap=document.querySelector('.roadmap');const activeStep=roadmap?.querySelector('.is-active');
 if(roadmap&&activeStep&&matchMedia('(max-width: 760px)').matches)roadmap.scrollLeft+=activeStep.getBoundingClientRect().left-roadmap.getBoundingClientRect().left-16;
}
function question(k,index){const f=FIELDS[k];return `<section class="question-card"><div class="question-head"><span class="question-number">${String(FIELD_IDS.indexOf(k)+1).padStart(2,'0')}</span><div><label class="question-label" for="field-${k}">${f.label}</label>${f.optional?'<span class="optional-label">思い付いたら</span>':''}${f.role?`<span class="optional-label">${f.role}</span>`:''}</div></div><p class="question-help" id="help-${k}">${f.help}</p><div class="textarea-wrap"><textarea class="field-input" id="field-${k}" data-field="${k}" aria-describedby="help-${k}" rows="${k==='school'||k==='fit'?4:3}" maxlength="6000" placeholder="${f.placeholder}">${esc(state.answers[k])}</textarea></div><div class="field-meta"><button type="button" class="stem-button" data-action="stem" data-field-id="${k}">${icon('pencil')}書き出しの型を入れる</button><span class="char-count" data-count="${k}">${countChars(state.answers[k])}字</span></div><details class="hint-details"><summary>うまく思い付かないときは</summary><p>${f.prompt}</p><p class="mini-note">短い言葉やメモでも大丈夫。あとで文に直せるよ。</p></details></section>`;}
function stepContent(){
 if(state.step<4){
  let before='';
  if(state.step===0)before='<div class="step-intro">'+icon('book')+'<div><strong>今日のゴールは、気持ちのたねを2つ。</strong><p>ここは自分を知るためのメモ。全部を志願理由書に入れる必要はないよ。</p></div></div>';
  if(state.step===1)before=`<div class="banner"><strong>経験は、書きたいときに加えよう。</strong><p>公式の案内では、これまで頑張ったことは任意です。経験を入れずに組み立てることもできます。</p><label class="toggle-row"><input type="checkbox" id="include-experience" ${state.includeExperience?'checked':''}> 下書きに、この経験を入れる</label></div>`;
  if(state.step===2)before=schoolCards()+memoryCard('気持ちのたねを振り返る',['interest','spark','learning']);
  if(state.step===3)before=memoryCard('自分と四ツ葉のつながり',['school','fit']);
  return before+STEPS[state.step].fields.map(question).join('')+(state.step===2?`<div class="mini-note official-inline">学校の情報は、<a href="${OFFICIAL.policy}" target="_blank" rel="noopener noreferrer">公式の学校紹介</a>や<a href="${OFFICIAL.guide}" target="_blank" rel="noopener noreferrer">スクールガイド</a>でも確かめよう。</div>`:'');
 }
 return state.step===4?assembly():review();
}
function schoolCards(){return `<section class="school-section"><div class="section-heading"><h2>気になる学びを、のぞいてみよう</h2><span class="badge">学校公式情報をもとに要約</span></div><div class="school-grid">${SCHOOL_CARDS.map(c=>`<button type="button" class="school-card ${state.schoolHints.includes(c.id)?'is-selected':''}" data-action="school-hint" data-hint="${c.id}" aria-pressed="${state.schoolHints.includes(c.id)}"><span class="school-card-icon">${icon(c.icon)}</span><span class="school-card-tag">${c.tag}</span><strong>${c.name}</strong><span>${c.text}</span><span class="school-card-choice">${state.schoolHints.includes(c.id)?'考えるヒントに選択中':'気になる'}</span></button>`).join('')}</div><div id="school-hint-detail">${selectedHints()}</div><p class="mini-note">選んだだけでは下書きに入りません。どこにひかれたかを、下の質問に自分の言葉で書こう。活動内容は変更される場合があります。</p></section>`;}
function selectedHints(){return state.schoolHints.map(k=>{const c=SCHOOL_CARDS.find(c=>c.id===k);return `<div class="question-tip"><strong>${c.tag}の問い</strong><p>${c.question}</p></div>`;}).join('');}
function memoryCard(title,keys){const filled=keys.filter(k=>state.answers[k].trim());if(!filled.length)return '';return `<details class="memory-block"><summary>${icon('book')}${title}<span>${filled.length}つのメモ</span></summary>${filled.map(k=>`<div><p class="memory-label">${FIELDS[k].label}</p><p class="memory-text">${esc(state.answers[k])}</p></div>`).join('')}</details>`;}
function assembly(){
 const stale=state.draft&&state.draftSource!==answerFingerprint(state);
 return `<div class="assembly-grid"><div class="assembly-card"><span class="paragraph-role">はじめ</span><strong>四ツ葉で学びたい理由</strong><p>学校の魅力と、自分とのつながり。</p></div>${state.includeExperience?'<div class="assembly-card"><span class="paragraph-role">自分の経験</span><strong>自分で考え、取り組んだこと</strong><p>場面・工夫・気付きをつなぐ。</p></div>':''}<div class="assembly-card"><span class="paragraph-role">入学後</span><strong>したいことと、行動</strong><p>どんなことに、どう取り組む？</p></div><div class="assembly-card"><span class="paragraph-role">むすび</span><strong>6年間で目指す自分</strong><p>身に付けたい力や、大切な姿勢。</p></div></div><p class="mini-note">この順番は、書きやすくするための一例です。学校指定の段落数ではありません。</p><div class="toolbar"><button class="button button-primary" data-action="assemble">${icon('pencil')}${state.draft?'メモから組み立て直す':'メモから下書きをつくる'}</button><button class="button button-quiet" data-action="templates">書き方の型を見る</button>${state.history.length?'<button class="button button-quiet" data-action="history">前の下書き</button>':''}</div>${stale?'<div class="banner compact">メモが変わっています。編集した下書きはそのまま残しています。必要なら「組み立て直す」を使ってね。</div>':''}<section class="question-card draft-card"><div class="question-head"><div><label class="question-label" for="draft">あなたの下書き</label><p class="question-help">メモを文に直し、同じ内容を整理して、声に出して読める文章にしよう。</p></div><span class="badge">自由に編集できます</span></div><textarea id="draft" class="draft-editor" data-draft rows="15" maxlength="100000" placeholder="「メモから下書きをつくる」を押すか、ここに自分で文章を書いてみよう。">${esc(state.draft)}</textarea><div class="draft-stats"><strong data-draft-count>${countChars(state.draft)}字</strong><span>改行を除く・空白を含む</span><span class="placeholder-warning" data-placeholder-warning>${hasPlaceholders(state.draft)?'【 】の中を、自分の言葉に直そう':''}</span></div><p class="mini-note">入力した言葉を並べるだけなので、短いメモはそのまま残ります。入力にない経験や成果を付け加える機能はありません。</p></section>${memoryCard('段落に使うメモを見返す',['school','fit',...(state.includeExperience?['experience','challenge','effort','result','learning']:[]),'plan','action','future'])}<div class="toolbar"><button class="button button-secondary" data-action="copy">${icon('copy')}本文をコピー</button><button class="button button-quiet" data-action="text-download">文章を保存</button></div>`;
}
function review(){
 if(!state.draft.trim())return `<div class="empty-state">${icon('book')}<h2>まずは、下書きをつくろう。</h2><p>前のステップでメモを文章にしてから、ここで確かめよう。</p><button class="button button-primary" data-action="step" data-step="4">下書きを組み立てる</button></div>`;
 const checked=CHECKS.filter(c=>state.checks[c.id]).length;
 return `${hasPlaceholders(state.draft)?'<div class="banner"><strong>【 】の中に、まだ書きかけの場所があります。</strong><p>「下書きを直す」に戻って、自分の言葉に置き換えよう。</p></div>':''}<section class="question-card"><div class="section-heading"><h2>声に出して、読んでみよう</h2><button class="button button-quiet" data-action="step" data-step="4">${icon('pencil')}下書きを直す</button></div><div class="read-draft">${esc(state.draft)}</div><div class="draft-stats"><strong>${countChars(state.draft)}字</strong><span>文字数は文章の長さを見るための目安です。</span></div></section><section class="question-card"><div class="section-heading"><h2>自分で確かめること</h2><span class="badge" data-check-count>${checked} / ${CHECKS.length} 確認</span></div><p class="question-help">読んで確かめたものにチェックしよう。文章の点数ではないよ。</p><div class="checklist">${CHECKS.map(c=>`<label class="check-item"><input type="checkbox" data-check="${c.id}" ${state.checks[c.id]?'checked':''}><span>${c.text}</span></label>`).join('')}</div><div id="finish-note">${finishNote()}</div></section><section class="question-card"><div class="section-heading"><h2>13行で、分量を見てみよう</h2><span class="badge">練習用の目安</span></div><p class="question-help">公式用紙の本文は13行です。1行に書く字数を変えて、分量をざっくり確かめよう。</p><div class="form-row"><label for="preview-cols">1行あたりの字数</label><input id="preview-cols" type="number" min="18" max="48" step="1" value="${state.previewCols}" data-cols><span>字で試す</span></div><p class="mini-note">この字数は自分で調整する練習用の設定です。公式の字数制限ではありません。手書きの字幅や句読点の置き方は再現していません。</p><div class="paper-preview"><div class="preview-lines" id="line-preview"></div></div><p class="mini-note" id="line-estimate"></p><p class="question-tip">最後は、公式用紙に自分の字で試し書きして、読みやすく収まるか確かめよう。</p></section><section class="question-card final-rules"><h2>清書するときに</h2><ol><li>公式サイトの<strong>A4の様式2</strong>を用意する。</li><li>本文は<strong>本人が読みやすい字で直筆</strong>する。日付は記入した日。</li><li>保護者氏名は、<strong>保護者が記入</strong>する。</li><li><strong>白黒コピーを提出</strong>し、原本は本人が保管する。</li></ol><p class="mini-note">英語による発表の希望欄については、該当する場合に公式要項と様式の注意を確認してください。</p><div class="toolbar"><a class="button button-primary" href="${OFFICIAL.form}" target="_blank" rel="noopener noreferrer">${icon('download')}公式の志願理由書を開く</a><button class="button button-secondary" data-action="print-draft">${icon('print')}下書きを印刷・PDF保存</button></div><p class="mini-note">このアプリの印刷は練習・下書き用です。提出には公式様式を使ってください。</p></section><div class="toolbar"><button class="button button-secondary" data-action="copy">${icon('copy')}本文をコピー</button><button class="button button-quiet" data-action="print-menu">質問シート・練習紙を印刷</button></div>`;
}
function finishNote(){return CHECKS.every(c=>state.checks[c.id])&&!hasPlaceholders(state.draft)?`<div class="final-celebration">${icon('clover')}<div><strong>自分の言葉で、確かめられたね。</strong><p>次は公式用紙で、読みやすく書ける分量か試してみよう。</p></div></div>`:'';}
function updatePreview(){
 const el=document.querySelector('#line-preview');if(!el)return;
 const rows=wrapForPreview(state.draft,state.previewCols);
 el.innerHTML=Array.from({length:13},(_,i)=>`<div class="preview-row"><span class="line-number">${i+1}</span><span>${esc(rows[i]||'')}</span></div>`).join('');
 const estimate=document.querySelector('#line-estimate');
 estimate.textContent=`この設定では約${rows.length}行。${rows.length>13?`13行の表示に入りきらない分が、約${rows.length-13}行あります。`:'表示上は13行以内です。'}実際に入るかは、公式用紙への試し書きで確かめてください。`;
 estimate.classList.toggle('over-lines',rows.length>13);
}
function insight(){const s=STEPS[state.step];return `<aside class="insight-panel"><div class="insight-card"><span class="insight-kicker">ひとつ、ヒント</span><div class="insight-title">${icon('sprout')}言葉のたねを育てよう</div><p class="quote-tip">${s.tip}</p><div class="seed-tags"><span class="seed-tag">自分の経験</span><span class="seed-tag">自分の気持ち</span><span class="seed-tag">自分の言葉</span></div></div><div class="insight-card soft"><h2>志願理由の大切な2つ</h2><div class="essential-item"><span>1</span><p>なぜ、<strong>四ツ葉で学びたい？</strong></p></div><div class="essential-item"><span>2</span><p>入学したら、<strong>何をしたい？</strong></p></div><p class="mini-note">この2つが伝わるように、少しずつ組み立てよう。</p></div><details class="insight-card parent-tip"><summary>${icon('heart')}おうちの方へ</summary><p>${s.parent}</p></details><div class="privacy-note">${icon('save')}<p>入力はこのブラウザに保存。<br>端末を変えるときは「データ保存」からバックアップを。</p></div></aside>`;}
function bottomNav(){return `<div class="bottom-nav"><button class="button button-secondary" data-action="step" data-step="${Math.max(0,state.step-1)}" ${state.step===0?'disabled':''}>前のステップ</button><div class="nav-caption">${state.step<4?'空欄があっても、進んで大丈夫。':state.step===4?'何度でも、戻って直せます。':'自分のペースで、仕上げよう。'}</div>${state.step<5?`<button class="button button-primary" data-action="step" data-step="${state.step+1}">${state.step===3?'下書きを組み立てる':state.step===4?'見直しに進む':'次のステップ'}</button>`:'<button class="button button-primary" data-action="data">バックアップを保存</button>'}</div>`;}
function updateProgress(){
 const done=STEPS.filter((_,i)=>stepDone(state,i)).length;
 const count=document.querySelector('[data-progress-count]');if(count)count.textContent=done;
 const track=document.querySelector('.progress-track');if(track)track.setAttribute('aria-valuenow',done);
 const bar=document.querySelector('.progress-bar');if(bar)bar.style.width=done/6*100+'%';
 document.querySelectorAll('.step-link').forEach(el=>{const ok=stepDone(state,Number(el.dataset.step));el.classList.toggle('is-complete',ok);const flag=el.querySelector('.step-state');flag.innerHTML=ok?icon('check'):'';flag.setAttribute('aria-label',ok?'材料あり':'');});
}
function goStep(n){saveNow();state.step=Math.max(0,Math.min(5,n));saveNow();render();history.replaceState(null,'',`#step-${state.step+1}`);document.querySelector('#page-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
function modal(title,body,actions=''){modalFocus=document.activeElement;modalRoot.innerHTML=`<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${title}</h2><button class="button button-quiet icon-only" aria-label="閉じる" data-action="close-modal">${icon('close')}</button></div><div class="modal-body">${body}</div>${actions?`<div class="modal-actions">${actions}</div>`:''}</section></div>`;document.body.classList.add('modal-open');app.setAttribute('inert','');modalRoot.querySelector('button,input,textarea,a')?.focus();}
function closeModal(){modalRoot.innerHTML='';document.body.classList.remove('modal-open');app.removeAttribute('inert');pendingImport=null;modalFocus?.focus();}
function sourceLinks(){return `<ul class="source-list"><li><a href="${OFFICIAL.form}" target="_blank" rel="noopener noreferrer">令和9年度 志願理由書（様式2・PDF）</a></li><li><a href="${OFFICIAL.requirements}" target="_blank" rel="noopener noreferrer">令和9年度 入学者選抜実施要項（PDF）</a></li><li><a href="${OFFICIAL.policy}" target="_blank" rel="noopener noreferrer">学校紹介・スクールポリシー</a></li><li><a href="${OFFICIAL.guide}" target="_blank" rel="noopener noreferrer">スクールガイド（2026年10月26日更新）</a></li><li><a href="${OFFICIAL.admissions}" target="_blank" rel="noopener noreferrer">説明会・入試情報（更新の確認）</a></li></ul>`;}
function showSources(){modal('公式資料と、作成のルール',`<p>伊勢崎市立四ツ葉学園中等教育学校の<strong>令和9年度（2027年度入学）</strong>の公式資料を参照しています。</p><p>志願した理由と、入学したらしたいことを明確にすることが中心です。経験の記載は任意です。</p><p>公式用紙の本文は13行で、文字数の指定はありません。このアプリの段落構成・質問・字数表示は、考えを整理するための練習用です。</p><p>本人直筆、保護者氏名は保護者記入、白黒コピー提出・原本保管など、提出時は公式の注意を確認してください。</p>${sourceLinks()}<p class="mini-note">確認日：${OFFICIAL.checked}。学校公式のサービスではありません。最新の変更は、学校の公式ページをご確認ください。</p>`);}
function showParent(){modal('おうちの方へ',`<p class="lead">お子さんの言葉を、引き出すお手伝いを。</p><ol class="parent-list"><li><strong>まず、話を最後まで聞く。</strong><p>「そのとき、何をしたの？」「どの場面が楽しかった？」と、具体的な場面を尋ねてみてください。</p></li><li><strong>大きな実績がなくても大丈夫。</strong><p>授業や日常の中で考えたこと、工夫したことが、本人らしい材料になります。</p></li><li><strong>学校と本人をつなぐ。</strong><p>学校の特徴を書いたら、「それのどこが、あなたにとって魅力？」と聞いてみましょう。</p></li><li><strong>最後は、本人が声に出して読む。</strong><p>自分で説明できる言葉か、自分の気持ちに合っているかを確かめます。</p></li></ol><div class="banner"><strong>アプリは、下書きのための道具です。</strong><p>入力した言葉を配置します。経験や感情を自動で作り足しません。清書は公式用紙に本人が直筆します。</p></div><p class="mini-note">自動保存はこの端末・このブラウザのみです。別の端末へはバックアップファイルで移せます。</p>`);}
function showData(){modal('データを保存・持ち運ぶ',`<p>入力したメモと下書きは、この端末のブラウザに保存しています。アプリから入力内容をサーバーへ送る処理はありません。</p><p class="mini-note">ブラウザのデータ消去やプライベートモードでは残らないことがあります。別の端末・ブラウザには自動で同期されません。</p>${!storageOk?'<div class="banner"><strong>このブラウザに保存できていません。</strong><p>今の内容を失わないように、下のボタンでバックアップしてください。</p></div>':''}<div class="data-actions"><button class="button button-primary" data-action="export">${icon('download')}メモ・下書きをバックアップ</button><label class="button button-secondary file-label">${icon('book')}バックアップを読み込む<input type="file" id="import-file" accept=".json,application/json" class="file-input"></label><button class="button button-secondary" data-action="text-download">${icon('download')}下書きをテキストで保存</button></div><p class="mini-note">バックアップには、回答・下書き・前の下書きが入ります。読み込むときは、今の内容を確認してから入れ替えます。</p><hr><h3>子どもの端末でも使う</h3><p class="mini-note">アプリ本体を保存すると、インストールせずにHTMLファイルをブラウザで開いて使えます。保存する本体に、入力したメモや下書きは含まれません。途中の続きは、別にバックアップを読み込んでください。</p><a class="button button-secondary" href="${esc(location.href.split('#')[0])}" download="yotsuba-note.html">${icon('download')}アプリ本体（HTML）を保存</a><hr><button class="button button-quiet button-danger" data-action="reset-prompt">この端末の入力をすべて消す</button>`);}
function showTemplates(){modal('書き方の型',`<p>これは書き始めるための手がかりです。自分が話すときの、分かりやすい言葉に変えて大丈夫。</p><div class="template-block"><h3>はじめ</h3><p>私は、【四ツ葉で学びたい理由】と考え、貴校を志願しました。</p><h3>自分の経験（入れる場合）</h3><p>私は、【取り組んだこと】に取り組んできました。<br>【自分で考えて行動したこと】。<br>この経験から、【気付いたこと】。</p><h3>入学後</h3><p>入学後は、【取り組みたいこと】。<br>そのために、【実際にしたい行動】。</p><h3>むすび</h3><p>6年間の学びを通して、【目指す自分】。</p></div><p class="mini-note">全部を使う必要はありません。語尾や文のつながりを整え、【 】を自分の言葉に置き換えてください。</p>`);}
function download(name,text,type){const blob=new Blob([text],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function exportState(){saveNow();download('yotsuba-note-backup.json',JSON.stringify({app:'yotsuba-michishirube',exportedAt:new Date().toISOString(),...state},null,2),'application/json;charset=utf-8');toast('バックアップファイルの保存を開始しました。');}
async function copyDraft(){if(!state.draft.trim()){toast('先に下書きをつくろう。');return;}try{await navigator.clipboard.writeText(state.draft);toast('下書きの本文をコピーしました。');}catch{modal('本文を選んでコピー',`<p>このブラウザでは自動コピーが使えません。下の文章を選択してコピーしてください。</p><textarea id="manual-copy" class="draft-editor" rows="12" readonly>${esc(state.draft)}</textarea>`);const e=document.querySelector('#manual-copy');e.focus();e.select();}}
function printMenu(){modal('紙に書いて考える・印刷する',`<p>印刷画面で「PDFに保存」を選ぶと、PDFとして保存できます。</p><div class="print-options"><button class="button button-secondary" data-action="print-questions">${icon('print')}空欄の質問シート</button><button class="button button-secondary" data-action="print-memos">${icon('print')}回答入りのメモ</button><button class="button button-secondary" data-action="print-draft">${icon('print')}文章の下書き</button><button class="button button-secondary" data-action="print-practice">${icon('print')}13行の清書練習紙</button></div><p class="mini-note">どの印刷も練習・下書き用です。提出には学校の公式A4様式を使ってください。</p>`);}
function printDocument(type){
 if(type==='draft'&&!state.draft.trim()){toast('先に下書きをつくろう。');return;}
 const footer='<div class="print-footer">四ツ葉へのみちしるべ｜家庭学習用・非公式。提出には公式の様式2を使用し、本人が直筆してください。</div>';
 if(type==='questions'||type==='memos'){
  printRoot.innerHTML=STEPS.slice(0,4).map((s,i)=>`<section class="print-sheet"><div class="print-heading"><span>志願理由を考える質問シート｜STEP ${i+1}</span><h1>${s.title}</h1><p>${s.lead}</p></div>${i===1?'<p>経験を書くかどうかは自由です。思い付いたところから書きましょう。</p>':''}${s.fields.map(k=>`<div class="print-question"><h2>${FIELD_IDS.indexOf(k)+1}. ${FIELDS[k].label}</h2><p>${FIELDS[k].help}</p><div class="print-answer ${type==='questions'?'blank-answer':''}">${type==='memos'?esc(state.answers[k])||'（まだ書いていません）':''}</div></div>`).join('')}${footer}</section>`).join('');
 }else if(type==='practice'){
  printRoot.innerHTML=`<section class="print-sheet"><div class="print-heading"><span>練習用・提出できません</span><h1>志願理由書　13行の清書練習</h1><p>学校の公式様式とは寸法・配置が異なります。最終確認は公式用紙で行ってください。</p></div><div class="practice-paper">${Array.from({length:13},()=>'<div class="practice-line"></div>').join('')}</div><p>読みやすい字で、自分の言葉を確かめながら書いてみよう。</p>${footer}</section>`;
 }else{
  printRoot.innerHTML=`<section class="print-sheet"><div class="print-heading"><span>練習用・提出は公式様式に本人直筆</span><h1>志願理由書の下書き</h1><p>伊勢崎市立四ツ葉学園中等教育学校｜${countChars(state.draft)}字（改行を除く）</p></div><div class="print-draft">${esc(state.draft)}</div><div class="print-checks"><h2>声に出して確かめよう</h2><p>□ なぜ四ツ葉で学びたいか　□ 入学後にしたいこと　□ 自分で説明できる言葉</p></div>${footer}</section>`;
 }
 closeModal();modal('印刷プレビュー',`<p class="mini-note">内容を確認してから「印刷・PDF保存」を押してください。PDFにする場合は、印刷画面で「PDFに保存」を選びます。</p><div class="print-preview-pane">${printRoot.innerHTML}</div>`,`<button class="button button-secondary" data-action="close-modal">戻る</button><button class="button button-primary" data-action="launch-print">${icon('print')}印刷・PDF保存</button>`);
}
function createDraft(){const result=buildDraft(state);if(state.draft.trim()){modal('今の下書きを残して、組み立て直す',`<p>編集した下書きは「前の下書き」に残します（新しいものから5件）。新しい案には、今のメモを並べます。</p><h3>組み立て直した案</h3><div class="read-draft candidate-draft">${esc(result.text)}</div>`,`<button class="button button-secondary" data-action="close-modal">今のままにする</button><button class="button button-primary" data-action="confirm-assemble">この案で組み立て直す</button>`);}else applyDraft();}
function applyDraft(){rememberDraft(state,state.draft);state.draft=buildDraft(state).text;state.draftSource=answerFingerprint(state);for(const c of CHECKS)state.checks[c.id]=false;closeModal();saveNow();render();document.querySelector('#draft')?.focus();toast('メモを並べました。文のつながりを、自分の言葉で整えよう。');}
function historyDialog(){modal('前の下書き',state.history.length?state.history.map((h,i)=>`<section class="saved-draft"><div class="section-heading"><strong>${dateLabel(h.date)}</strong><button class="button button-secondary" data-action="restore-draft" data-index="${i}">この下書きに戻す</button></div><p>${esc(h.text)}</p></section>`).join(''):'<p>保存された前の下書きはありません。</p>');}

document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-action]');if(!el)return;
 e.preventDefault();const action=el.dataset.action;
 if(action==='step'){goStep(Number(el.dataset.step));return;}
 if(action==='close-modal'){closeModal();return;}
 if(action==='sources'){showSources();return;}
 if(action==='parent'){showParent();return;}
 if(action==='data'){showData();return;}
 if(action==='templates'){showTemplates();return;}
 if(action==='school-hint'){const id=el.dataset.hint;state.schoolHints=state.schoolHints.includes(id)?state.schoolHints.filter(k=>k!==id):[...state.schoolHints,id];el.classList.toggle('is-selected',state.schoolHints.includes(id));el.setAttribute('aria-pressed',state.schoolHints.includes(id));el.querySelector('.school-card-choice').textContent=state.schoolHints.includes(id)?'考えるヒントに選択中':'気になる';document.querySelector('#school-hint-detail').innerHTML=selectedHints();saveSoon();return;}
 if(action==='stem'){const k=el.dataset.fieldId;if(state.answers[k].trim()){modal('書き出しの型',`<p>今のメモを残して、型を下に追加できます。【 】の中を自分の言葉に置き換えてね。</p><div class="read-draft">${FIELDS[k].stem}</div>`,`<button class="button button-secondary" data-action="close-modal">今のままにする</button><button class="button button-primary" data-action="append-stem" data-field-id="${k}">メモの下に追加する</button>`);}else{state.answers[k]=FIELDS[k].stem;const input=document.querySelector(`#field-${k}`);input.value=state.answers[k];input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}return;}
 if(action==='append-stem'){const k=el.dataset.fieldId;state.answers[k]+='\n'+FIELDS[k].stem;closeModal();const input=document.querySelector(`#field-${k}`);input.value=state.answers[k];input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();return;}
 if(action==='assemble'){createDraft();return;}
 if(action==='confirm-assemble'){applyDraft();return;}
 if(action==='history'){historyDialog();return;}
 if(action==='restore-draft'){const text=state.history[Number(el.dataset.index)]?.text;if(text===undefined)return;rememberDraft(state,state.draft);state.draft=text;state.draftSource='';for(const c of CHECKS)state.checks[c.id]=false;closeModal();saveNow();render();toast('前の下書きを戻しました。');return;}
 if(action==='copy'){await copyDraft();return;}
 if(action==='export'){exportState();return;}
 if(action==='text-download'){if(!state.draft.trim()){toast('先に下書きをつくろう。');return;}download('yotsuba-shigan-draft.txt',state.draft,'text/plain;charset=utf-8');toast('下書きのテキスト保存を開始しました。');return;}
 if(action==='print-menu'){printMenu();return;}
 if(action==='launch-print'){window.print();return;}
 if(action.startsWith('print-')){printDocument(action.replace('print-',''));return;}
 if(action==='confirm-import'){if(!pendingImport)return;const imported=pendingImport;closeModal();state=imported;history.replaceState(null,'',`#step-${state.step+1}`);saveNow();render();toast('バックアップを読み込みました。');return;}
 if(action==='reset-prompt'){modal('この端末の入力を消しますか？','<p>回答・下書き・前の下書き・チェックを、このブラウザから消します。必要な内容は先にバックアップしてください。</p><button class="button button-secondary" data-action="export">先にバックアップを保存する</button>','<button class="button button-secondary" data-action="close-modal">消さずに戻る</button><button class="button button-danger" data-action="reset-confirm">すべて消して最初から</button>');return;}
 if(action==='reset-confirm'){clearTimeout(saveTimer);closeModal();state=initialState();history.replaceState(null,'','#step-1');try{localStorage.removeItem(STORAGE_KEY);}catch{}saveNow();render();window.scrollTo({top:0});toast('入力を消して、最初に戻りました。');}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset.field){const k=el.dataset.field;state.answers[k]=el.value;document.querySelector(`[data-count="${k}"]`).textContent=countChars(el.value)+'字';saveSoon();updateProgress();}
 if(el.hasAttribute('data-draft')){state.draft=el.value;for(const c of CHECKS)state.checks[c.id]=false;document.querySelector('[data-draft-count]').textContent=countChars(state.draft)+'字';document.querySelector('[data-placeholder-warning]').textContent=hasPlaceholders(state.draft)?'【 】の中を、自分の言葉に直そう':'';saveSoon();updateProgress();}
 if(el.hasAttribute('data-cols')){const n=Number(el.value);if(Number.isInteger(n)&&n>=18&&n<=48){state.previewCols=n;saveSoon();updatePreview();}}
});
document.addEventListener('focusin',e=>{if(e.target.hasAttribute('data-draft')){rememberDraft(state,state.draft);saveSoon();}});
document.addEventListener('change',async e=>{
 const el=e.target;
 if(el.id==='include-experience'){state.includeExperience=el.checked;saveNow();updateProgress();}
 if(el.dataset.check){state.checks[el.dataset.check]=el.checked;saveSoon();document.querySelector('[data-check-count]').textContent=`${CHECKS.filter(c=>state.checks[c.id]).length} / ${CHECKS.length} 確認`;document.querySelector('#finish-note').innerHTML=finishNote();updateProgress();}
 if(el.id==='import-file'&&el.files?.[0]){
  const file=el.files[0];if(file.size>10000000){toast('ファイルが大きすぎます。このアプリのバックアップを選んでください。');el.value='';return;}
  try{const raw=JSON.parse(await file.text());if(raw.app!=='yotsuba-michishirube')throw new Error('このアプリで保存したバックアップを選んでください。');const incoming=normalizeState(raw);pendingImport=incoming;modal('バックアップを読み込みますか？',`<p>読み込む内容：<strong>${FIELD_IDS.filter(k=>incoming.answers[k].trim()).length}個のメモ</strong>、下書き<strong>${countChars(incoming.draft)}字</strong>。</p><p>今の内容と入れ替わります。残したい場合は、先に今の内容をバックアップしてください。</p><button class="button button-secondary" data-action="export">今の内容をバックアップする</button>`,`<button class="button button-secondary" data-action="close-modal">やめる</button><button class="button button-primary" data-action="confirm-import">読み込んで入れ替える</button>`);}
  catch(err){toast(err instanceof SyntaxError?'ファイルを読めませんでした。正しいバックアップJSONを選んでください。':err.message);el.value='';}
 }
});
document.addEventListener('keydown',e=>{
 if(!modalRoot.innerHTML)return;
 if(e.key==='Escape'){closeModal();return;}
 if(e.key==='Tab'){const items=[...modalRoot.querySelectorAll('button:not([disabled]),a[href],input,textarea,[tabindex="0"]')];if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
});
window.addEventListener('pagehide',()=>{if(saveTimer)saveNow();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveTimer)saveNow();});
const stepHash=location.hash.match(/^#step-([1-6])$/);if(stepHash)state.step=Number(stepHash[1])-1;
render();
if(initialReadError)modal('保存した内容を確認してください','<p>このブラウザの保存内容を読み込めませんでした。バックアップファイルがあれば「データ保存」から読み込めます。</p><p>現在は新しいノートを表示しています。入力を始めると、このブラウザの保存内容は新しい内容に変わります。</p>');
