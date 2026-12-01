export const APP_VERSION = 1;
export const STORAGE_KEY = 'yotsuba-michishirube-v1';
export const OFFICIAL = {
  admissions: 'https://www.yotsuba-ss.ed.jp/briefing_session.html',
  form: 'https://yotsuba-ss.ed.jp/setumeikai/siganriyu2026.pdf',
  policy: 'https://www.yotsuba-ss.ed.jp/information.html',
  guide: 'https://yotsuba-ss.ed.jp/setumeikai/schoolguide1026.pdf',
  requirements: 'https://yotsuba-ss.ed.jp/setumeikai/zisshiyoko2026.pdf',
  checked: '2026年11月28日',
};
export const STEPS = [
  {title:'気持ちのたね', subtitle:'好き・気になるを見つける', heading:'まずは、好きなことから。', lead:'立派な文章にしなくて大丈夫。あなたの「好き」や「もっと知りたい」を、短い言葉で集めよう。', minutes:'5分くらい', fields:['interest','spark'], tip:'「なぜ？」で止まったら、「どんなとき？」を思い出そう。', parent:'「最近、楽しそうだったのはどんなとき？」と聞いてみてください。言葉を先回りせず、お子さんが話すのを待ちましょう。'},
  {title:'自分のエピソード', subtitle:'経験の中の工夫を見つける', heading:'あなたが動いた、その場面。', lead:'大きな賞や特別な経験でなくても大丈夫。自分で考えて取り組んだ場面を、一つ思い出そう。', minutes:'10分くらい', fields:['experience','challenge','effort','result','learning'], tip:'「頑張った」の中身を見つけよう。何を、どんなふうに変えたり、続けたりした？', parent:'授業・係・習い事・家でのことなど、出来事を思い出す手助けを。結果を大きく見せたり、本人が言っていない気持ちを足したりする必要はありません。'},
  {title:'四ツ葉とのつながり', subtitle:'この学校を選ぶ理由を考える', heading:'「四ツ葉で学びたい」を見つけよう。', lead:'学校のどんなところが、自分の気持ちとつながるかな。学校のことと、自分のことを結びつけよう。', minutes:'10分くらい', fields:['school','fit'], tip:'学校の特徴を書いたら、そのあとに「私にとって、なぜ魅力なのか」を続けよう。', parent:'「学校の特徴をもう一つ」より、「それの、どこがあなたにとって魅力？」と聞くと、本人の志願理由に近づきます。'},
  {title:'入学後の一歩', subtitle:'したいことを行動にする', heading:'入学したら、何をしよう。', lead:'やってみたいことを、一つにしぼってみよう。「頑張る」を、実際にすることに変えるのがコツ。', minutes:'5〜10分くらい', fields:['plan','action','future'], tip:'将来の職業が決まっていなくても大丈夫。伸ばしたい力や、大切にしたい姿勢も目標になるよ。', parent:'まだ決まっていない将来の夢を無理に決めなくて大丈夫です。「どんな力がついたらうれしい？」と聞いてみましょう。'},
  {title:'下書きを組み立てる', subtitle:'集めた言葉を文章にする', heading:'言葉をつないで、下書きに。', lead:'集めたメモを並べてみよう。短いメモは文に直し、つながりを整えると、あなたの志願理由になるよ。', minutes:'10〜15分くらい', fields:[], tip:'「学びたいですと考え」のように文がつながっていないところは、自分の言葉で言い直そう。', parent:'大人らしい表現に置き換えるより、本人が意味を説明できる言葉を大切にしてください。型をそのまま使う必要はありません。'},
  {title:'見直して仕上げる', subtitle:'読んで、確かめて、書き写す', heading:'自分の言葉で、伝わるかな。', lead:'声に出して読んでみよう。「これは自分の気持ちだ」と思えたら、公式用紙への清書に進もう。', minutes:'10分くらい', fields:[], tip:'長い文は、途中で二つに分けてみよう。読みやすい言葉と、実際の自分の気持ちが大切。', parent:'最後は本人が声に出して読み、内容を説明できるか確認します。提出は公式A4様式への本人直筆です。保護者氏名は保護者が記入してください。'},
];
export const FIELDS = {
  interest:{label:'今、好きなことや、もっと知りたいことは？', help:'教科、本、スポーツ、ものづくり、生き物、身近な疑問。どんなことでも大丈夫。', placeholder:'好きなこと、気になっていることを一つ書いてみよう。', prompt:'時間を忘れて取り組むことはある？　人に話したくなることは？', stem:'私が好きなことは、【好きなこと】です。', role:'材料メモ'},
  spark:{label:'そのことの、どんなところがおもしろい？', help:'「好き」と感じた場面を思い出そう。できたとき、分かったとき、誰かと考えたとき…。', placeholder:'おもしろいと感じた場面や、その理由を書いてみよう。', prompt:'最近「なるほど」「やってみたい」と感じたのは、どんなとき？', stem:'特に、【おもしろいところ】にひかれています。', role:'材料メモ'},
  experience:{label:'これまで、自分から取り組んだことは？', help:'いつ、どこで、何をしたか。一つの出来事にしぼってみよう。', placeholder:'授業・係や委員会・習い事・家でのことなど。', prompt:'頼まれる前にしたこと、もっとよくしようとしたことはある？', stem:'私は、【いつ・どこで・取り組んだこと】に取り組みました。'},
  challenge:{label:'難しかったことや、困ったことは？', help:'特に思い付かなければ、空欄のままで大丈夫。', placeholder:'最初にうまくいかなかったこと、続けるのが難しかったこと。', prompt:'最初からうまくいった？　途中で困った場面は？', stem:'はじめは、【難しかったこと】が難しかったです。', optional:true},
  effort:{label:'自分で考えて、どんな工夫をした？', help:'「頑張った」をくわしく。やり方を変えた、調べた、練習した、相談した…。', placeholder:'自分がした行動を、具体的に書いてみよう。', prompt:'どうやって？　何回くらい？　前と変えたところは？　覚えている事実だけでOK。', stem:'そこで私は、【自分で考えてしたこと】。'},
  result:{label:'その後、何が変わった？', help:'結果だけでなく、考えや行動の変化でもOK。思い付かなければ空欄でも大丈夫。', placeholder:'できるようになったこと、次に試したくなったことなど。', prompt:'うまくいかなくても、次につながる発見はあった？', stem:'その結果、【変わったこと】。', optional:true},
  learning:{label:'その経験から、どんなことに気付いた？', help:'これからも大切にしたいことや、もっと伸ばしたいことを考えよう。', placeholder:'「この経験から、〜」と続けてみよう。', prompt:'もう一度同じことをするとしたら、何を大切にしたい？', stem:'この経験から、【気付いたこと・大切にしたいこと】。'},
  school:{label:'四ツ葉学園の、どんなところにひかれた？', help:'学校案内や説明会で実際に確かめた、授業・活動・学び方から考えよう。', placeholder:'学校の学びや活動と、ひかれたところを書いてみよう。', prompt:'「この学校で学んでみたい」と思ったのは、どんな話を聞いたとき？', stem:'私が貴校にひかれたのは、【学校の学びや活動・ひかれたところ】です。'},
  fit:{label:'それが、自分に合っていると思うのはなぜ？', help:'好きなこと、これまでの経験、これから挑戦したいこととつなげよう。', placeholder:'自分にとって、なぜその学びが大切なのか書いてみよう。', prompt:'その授業や活動の中で、あなたは何をしていそう？　どんな力を伸ばしたい？', stem:'その理由は、【自分の気持ちや経験とのつながり】からです。'},
  plan:{label:'入学したら、特に取り組みたいことは？', help:'調べたいテーマ、身に付けたい力、参加したい活動。まずは一つ考えよう。', placeholder:'「入学後は、〜」と書き始めてもいいよ。', prompt:'四ツ葉の学びの中で、何について調べたり、誰と学んだりしたい？', stem:'入学後は、【特に取り組みたいこと】。'},
  action:{label:'そのために、自分からどんな行動をしたい？', help:'調べる、質問する、試す、練習する、話し合う、発表する。行動を具体的に。', placeholder:'「そのために、〜」と、最初の一歩を書いてみよう。', prompt:'「頑張る」を使わずに言うと、何をすることになる？', stem:'そのために、【実際にしたい行動】。'},
  future:{label:'6年間で、どんな自分になりたい？', help:'職業が決まっていなくても大丈夫。身に付けたい力や、周りとの関わり方でも書けるよ。', placeholder:'今の自分から、伸ばしたいところを考えてみよう。', prompt:'6年後、どんなことができたらうれしい？　誰にどう役立ちたい？', stem:'6年間の学びを通して、【目指す自分】。'},
};
export const FIELD_IDS = Object.keys(FIELDS);
export const CHECKS = [
  {id:'reason',text:'なぜ四ツ葉学園で学びたいのかが、伝わる。'},
  {id:'plan',text:'入学後にしたいことを、自分の行動とともに書いた。'},
  {id:'connection',text:'学校の特徴と、自分の気持ちや経験がつながっている。'},
  {id:'truth',text:'実際の自分の経験・考え・気持ちを、正直に書いた。'},
  {id:'source',text:'学校について書いた内容を、公式案内などで確かめた。'},
  {id:'voice',text:'声に出して読み、自分で意味を説明できた。'},
  {id:'clear',text:'同じ内容の繰り返し、誤字、読みにくい文を直した。'},
];
export const SCHOOL_CARDS = [
  {id:'inquiry',icon:'search',name:'問いを見つけ、探究する',tag:'みらい探究',text:'自分で見つけた課題について、調べ、解決策を考えて提案する学び。',question:'身近な「どうして？」を、どんな方法で調べてみたい？'},
  {id:'global',icon:'globe',name:'世界とつながる',tag:'グローバル教育',text:'異なる文化や考え方に触れ、相手と伝え合いながら視野を広げる学び。',question:'違う文化の人と、どんなことを話したり一緒に考えたりしたい？'},
  {id:'together',icon:'people',name:'仲間と、学び合う',tag:'共同・共生',text:'友達の考えや個性を認め合い、互いの力を生かして学ぶ姿勢を大切に。',question:'友達と力を合わせた経験を、どんな学びにつなげたい？'},
  {id:'self',icon:'sprout',name:'自分で決めて、続ける',tag:'6年間の一貫教育',text:'自ら学び続ける力を育て、夢や希望に向けて挑戦する6年間。',question:'6年間かけて、どんな力を少しずつ伸ばしていきたい？'},
];
export function initialState(){return {version:APP_VERSION,step:0,answers:Object.fromEntries(FIELD_IDS.map(k=>[k,''])),includeExperience:true,schoolHints:[],draft:'',draftSource:'',history:[],checks:Object.fromEntries(CHECKS.map(c=>[c.id,false])),previewCols:32,savedAt:null};}
const cleanString=(v,max=6000)=>typeof v==='string'?v.slice(0,max):'';
export function normalizeState(raw){
  if(!raw || typeof raw!=='object' || Array.isArray(raw) || raw.version!==APP_VERSION || !raw.answers || typeof raw.answers!=='object' || Array.isArray(raw.answers)) throw new Error('このアプリで保存したバックアップを選んでください。');
  const s=initialState();
  for(const k of FIELD_IDS)s.answers[k]=cleanString(raw.answers[k]);
  s.step=Number.isInteger(raw.step)?Math.max(0,Math.min(5,raw.step)):0;
  s.includeExperience=raw.includeExperience!==false;
  s.schoolHints=Array.isArray(raw.schoolHints)?raw.schoolHints.filter(k=>SCHOOL_CARDS.some(c=>c.id===k)):[];
  s.draft=cleanString(raw.draft,100000);s.draftSource=cleanString(raw.draftSource,500000);
  s.history=Array.isArray(raw.history)?raw.history.slice(0,5).filter(h=>h && typeof h.text==='string').map(h=>({text:cleanString(h.text,100000),date:cleanString(h.date,40)})):[];
  for(const c of CHECKS)s.checks[c.id]=Boolean(raw.checks?.[c.id]);
  s.previewCols=Number.isInteger(raw.previewCols)?Math.max(18,Math.min(48,raw.previewCols)):32;
  s.savedAt=typeof raw.savedAt==='string'?raw.savedAt:null;
  return s;
}
export function escapeHTML(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
export function countChars(v){return [...String(v).replace(/[\r\n]/g,'')].length;}
export function hasPlaceholders(v){return /【[^】]*】|\[[^\]]*\]/.test(v);}
export function sentence(v){const t=String(v||'').trim();if(!t)return '';return /[。！？!?」』）)]$/.test(t)?t:t+'。';}
export function answerFingerprint(s){return JSON.stringify([s.includeExperience,...FIELD_IDS.map(k=>s.answers[k])]);}
export function buildDraft(s){
  const a=s.answers;
  const present=(k,label)=>a[k].trim()?sentence(a[k]):`【まだ書いていない：${label}】`;
  const blocks=[{title:'はじめ｜四ツ葉で学びたい理由',text:[present('school','学校のどこにひかれたか'),present('fit','自分にとっての理由')].join('')}];
  if(s.includeExperience){
    const any=['experience','challenge','effort','result','learning'].some(k=>a[k].trim());
    blocks.push({title:'経験｜自分で考え、取り組んだこと',text:any?['experience','challenge','effort','result','learning'].map(k=>sentence(a[k])).filter(Boolean).join(''):'【まだ書いていない：自分の経験（書かないときは、経験を入れる設定をOFFに）】'});
  }
  blocks.push({title:'入学後｜したいことと具体的な行動',text:[present('plan','入学後にしたいこと'),present('action','自分からしたい行動')].join('')});
  blocks.push({title:'むすび｜6年間で目指す自分',text:present('future','6年間で目指す自分')});
  return {blocks,text:blocks.map(b=>'　'+b.text).join('\n\n')};
}
export function stepDone(s,n){
  const filled=k=>Boolean(s.answers[k].trim())&&!hasPlaceholders(s.answers[k]);
  if(n===0)return ['interest','spark'].every(filled);
  if(n===1)return !s.includeExperience||['experience','effort','learning'].every(filled);
  if(n===2)return ['school','fit'].every(filled);
  if(n===3)return ['plan','action','future'].every(filled);
  if(n===4)return Boolean(s.draft.trim())&&!hasPlaceholders(s.draft);
  return stepDone(s,4)&&CHECKS.every(c=>s.checks[c.id]);
}
export function wrapForPreview(text,cols=32){
  // This intentionally estimates character positions, not handwriting or official formatting.
  const rows=[];
  const paragraphs=String(text).split(/\n\s*\n/).filter(p=>p.trim());
  for(const paragraph of paragraphs){
    for(const line of paragraph.split('\n')){
      const chars=[...line];
      if(!chars.length){rows.push('');continue;}
      while(chars.length)rows.push(chars.splice(0,cols).join(''));
    }
  }
  return rows;
}
export function rememberDraft(s,text){
  if(!text.trim())return;
  if(s.history[0]?.text!==text)s.history.unshift({text,date:new Date().toISOString()});
  s.history=s.history.slice(0,5);
}
