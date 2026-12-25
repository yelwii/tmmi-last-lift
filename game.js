'use strict';
const locks = rooms.flatMap(r=>r.locks), questions = rooms.flatMap(r=>r.tests);
const game = document.getElementById('game');
const storageKey='lastlift.seng440.v2';
const fresh=()=>({stage:'pre',room:0,done:0,pre:[],post:[],q:0,seen:[],attempts:locks.map(()=>0),help:[],reflections:['','',''],sources:[],review:false,elapsed:0,notes:'',answers:{},practice:false});
const read=()=>{try{const o=JSON.parse(localStorage.getItem(storageKey));return o&&o.attempts?.length===6?o:null}catch{return null}};
let save=read(),s=save||fresh(),screen='title',over='',err='',selected=null,idx=0,guideTab=0,navBack='',sound=false,ac=null,offline=false;
s.sources ||= [];
const art=['room0.webp','room1.webp','room2.webp'];
// Layers share the same room, even while the full-size file is unavailable.
function paintRoomArt(){
 const i=screen==='title'?0:s.room;
 game.style.setProperty('--back',`url("${art[i]}"),var(--preview-${i},none)`);
}
// Keep the three images warm while the player solves the earlier locks.
const roomImages=art.map((file,i)=>{
 if(!window.Image||file.startsWith('data:'))return null;
 const image=new window.Image();
 let retries=0;
 const retry=()=>{image.src=file+'?retry='+(++retries)};
 image.onerror=()=>{
  if(retries<2)setTimeout(retry,retries?3000:900);
  else window.addEventListener('online',retry,{once:true});
 };
 image.onload=()=>{
  if(!retries)return;
  art[i]=image.getAttribute('src');
  // A late response must not replace a different room or reset input/focus.
  if(i===(screen==='title'?0:s.room))paintRoomArt();
 };
 image.src=file;
 return image;
});
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const two=n=>String(n).padStart(2,'0');
const clock=()=>two(Math.floor(s.elapsed/60))+':'+two(s.elapsed%60);
function persist(){if(screen==='title'||s.practice)return;save=s;try{localStorage.setItem(storageKey,JSON.stringify(s))}catch{offline=true}}
function tone(high=false){
 if(!sound)return;
 try{
 ac ||= new AudioContext();ac.resume();
 (high?[329,493,659]:[370]).forEach((freq,j)=>{const t=ac.currentTime+j*.09,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=freq;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.085,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.34)});
 }catch{sound=false}
}
const icons={
mountain:'M1 20 10 3l4 8 3-5 6 14H1Zm5-9 4 2 2-3 3 5',
play:'M7 4v16l13-8Z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
close:'M5 5l14 14M5 19 19 5',lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
unlock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0M12 14v3',
file:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7m-7 4h6',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q8 8 0 16',
silent:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
time:'M12 3a9 9 0 1 0 .01 0M12 7v5l4 2',check:'M4 12l5 5L20 6',hint:'M9 18h6m-5 3h4M9 15c0-4-4-3-4-8a7 6 0 0 1 14 0c0 5-4 4-4 8Z',
home:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-8h4v8',download:'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',case:'M2 7h20v13H2zM8 7V4h8v3M2 12q10 4 20 0M12 12v4',reset:'M4 4v6h6M4 10a8 8 0 1 1 2 8',info:'M12 2a10 10 0 1 0 .01 0M12 11v6m0-10v.6',
lift:'M1 6 23 1M10 4v3h5v3M6 10h12l3 6-2 5H5l-2-5zM4 16h16m-8-6v6',
};
const ic=(k)=>`<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${icons[k]||''}"/></svg>`;
const btn=(act,label,cls='',ico='',extra='')=>`<button type="button" class="${cls}" data-a="${act}" ${extra}>${ico?ic(ico):''}${label}</button>`;
const circle=(act,label,icon)=>btn(act,'','circle',icon,`aria-label="${label}" title="${label}"`);
const tag=t=>`<div class="tag">${t}</div>`;
const soundBtn=()=>circle('audio',sound?'Mute sound':'Enable sound',sound?'sound':'silent');
const logo=()=>`<div class="brand">${ic('mountain')}<span>NORTHLINE<small>ALPINE TRANSIT</small></span></div>`;
const stamp=(i)=>`<span class="stamp ${i<s.done?'on':''}">${i<s.done?ic('check'):two(i+1)}</span>`;
const handoffs=[
 ['Shift briefing','Imagine a new squad that has high attendance and keeps missing the same boundary. What fresh evidence would you collect and when would you review it?','Look for a new, scored boundary task after training. Involve testers in refinement and compare later work against the same criterion.'],
 ['Lab clearance','A manager wants to use the mean from Run A. What does that miss, and which record supports your decision?','E07 requires p95. E08 shows that A breaches the limit. Check the agreed load and duration as well as the right metric.'],
 ['Archive release','A director wants a Level 3 badge today. Explain what blocks it and how to check progress at the next review.','Training G2 is P. Ask the training lead for observed transfer in every squad within four weeks. Reassess the gap before changing the level.']
];
const evidenceGate=[
 ['Which record compares attendance with observed performance?',3,'The staffing and rollout plans describe intent. Look for results from the first trial.','TMMi 3.2 G2 P2.3, p. 86'],
 ['Which record sets the binding workload and latency limit?',2,'A trace tells you what happened. Look for the signed acceptance rule that tells you what must happen.','TMMi 3.4 G2 P2.3, p. 98'],
 ['Which record explains why the partial training goal survives the follow-up?',2,'The plan defines scope. The worksheet summarizes ratings. Look for the final explanation from the assessors.','TAMAR sections 3.4.3–3.5, pp. 15–16']
];
function handoff(){
 const [ask,target,tip,ref]=evidenceGate[s.room], records=rooms[s.room].locks.flatMap(l=>l.docs);
 const selectedRecord=s.sources[s.room];
 const pick=`<p class="prompt">${ask}</p><div class="choices proofs">${records.map(([id,name],i)=>btn('proof:'+i,id+' · '+name,selectedRecord===i?'chosen':'ghost','','aria-pressed="'+(selectedRecord===i)+'"')).join('')}</div>
 ${selectedRecord==null?'':docView(records[selectedRecord])}`;
 const [t,q,model]=handoffs[s.room],review=s.review;
 return `<section class="panel brief">${tag('Hand-off   /   '+rooms[s.room].code)}<h2>${t}</h2><p>${q}</p>
 ${review?`<div class="paper"><b>${records[target][0]} · Your note</b><p>${esc(s.reflections[s.room])}</p></div><p><b>Compare with the lead assessor</b></p><p>${model}</p><div class="citation">${ref} · Review the meaning of your note with your facilitator.</div><div class="actions">${btn('forward',s.room===2?'Take exit check':'Next room','primary','unlock')}${btn('edit','Revise','ghost')}</div>`:`${pick}<p class="muted">${['Compare the attendance count with the trial result. Explain why one of them is stronger evidence.','Compare the mean and p95 with the agreed limit. Cite the workload and the test duration.','Trace the weakest goal through the area and level. State who should check progress and when.'][s.room]}</p><label for="reflection">Explain the decision in your own words.</label><textarea id="reflection" maxlength="750" placeholder="Write one or two sentences. Keep names out.">${esc(s.reflections[s.room])}</textarea><p class="muted">Private on this device. Your note stays out of the score export.</p>
 ${err?`<div class="notice" role="alert">${err}</div>`:''}<div class="actions">${btn('seal','Compare reasoning','primary','check')}${btn('leave','Back to room','ghost')}</div>`}</section>`;
}
function title(){
 return `<div class="titlebar">${logo()}<div class="actions">${soundBtn()}${circle('about','How to play','info')}</div></div>
 <section class="splash"><div class="eyebrow"><i></i> A TMMi ESCAPE ROOM</div>
 <h1>LAST <em>LIFT</em></h1>
 <p>The final gondola leaves at dawn. Recover the lost audit, open six locks and get off the mountain.</p>
 <div class="actions">${btn(save?'continue':'start',save?(s.stage==='result'?'View report':'Resume shift'):'Start shift','primary large','play') }${btn('about','How to play','ghost large','book')}</div>
 ${save?btn('restart','New shift','text','reset'):''}
 </section>
 <div class="bottom"><span>${ic('time')}30–45 min class</span><span>${ic('lock')}6 locks</span><span class="unit">K4 / K5 / K6</span><b>SENG 440 &nbsp; / &nbsp; G18</b></div>`;
}
function hud(){
 return `<header><div class="actions">${circle('home','Return to title','home')}<div class="wordmark">LAST <b>LIFT</b></div></div>
 <div class="rail" aria-label="${s.done} of 6 locks open">${locks.map((l,i)=>stamp(i)).join('')}</div>
 <div class="actions">${screen==='pre'||screen==='post'?'':btn('guide','<span>Field guide</span>','ghost sub','book','aria-label="Field guide"')}${soundBtn()}</div></header>`;
}
function about(){
 return `${tag('Northline • Shift manual')}<h2>How to play</h2>
 <p>Northline runs a mountain railway and gondola. A storm damaged the quality report for its booking software. Recover it before you leave. You can take as long as you need.</p>
 <ol class="instructions"><li><b>Check in.</b> Answer eight short questions. Guess if unsure. You will see the answers after your final check.</li>
 <li><b>Explore three rooms.</b> Select a lit marker or the current objective. Inspect both records and solve each lock. Use the field guide for TMMi concepts and TAMAR rules.</li>
 <li><b>Follow the evidence.</b> Each decision changes the report. Hints and retries are unlimited. Solve both locks, then use the door to write a brief hand-off. Compare it with the lead assessor’s response.</li>
 <li><b>Check out.</b> Answer eight new questions and download your anonymous shift report.</li></ol>
 <p class="muted">Single player • Mouse, touch or Tab and Enter • Esc closes a panel. Progress stays in this browser when storage is available. No data is sent. This is a fictional exercise.</p>
 <div class="actions">${btn('dismiss','Got it','primary','check')}</div>`
}
const scaleKey='<p class="scale-key"><b>Rating key</b> · N = Not achieved · P = Partially achieved · L = Largely achieved · F = Fully achieved · NA = Not applicable · NR = Not rated</p>';
function test(){
 const post=s.stage==='post',a=s[s.stage],q=s.q,entry=questions[q][+post];
 return `<section class="panel test">${tag((post?'Exit check':'Entry check')+'  /  '+two(q+1)+' of 08')}
 <div class="meter">${questions.map((_,i)=>`<i class="${q===i?'here':a[i]!=null?'done':''}"></i>`).join('')}</div>
 <h2>${entry[0]}</h2>${q>=6?scaleKey:''}<p class="muted">${post?'Apply what you learned in the station.':'Before the first lock, establish your starting point. Unsure? Make your best guess.'}</p>
 <div class="answers">${entry[1].split('|').map((o,i)=>btn('answer:'+i,`<kbd>${String.fromCharCode(65+i)}</kbd>${o}`,a[q]===i?'opt chosen':'opt','',`aria-pressed="${a[q]===i}"`)).join('')}</div>
 <div class="spread">${q?btn('prev','Back','ghost'):`<span class="muted">8 questions</span>`}${btn('next',q===7?(post?'See my report':'Enter dispatch'):'Next question','primary','',a[q]==null?'disabled':'')}</div></section>`
}
function room(){
 const r=rooms[s.room],door=s.done===s.room*2+2;
 const target=door?r.label:locks[s.done].object;
 const point=(key,title,xy,mode,icon)=>`<button class="point ${mode}" style="left:${xy[0]}%;top:${xy[1]}%" data-a="${key}" aria-label="${title}"><i>${ic(icon)}</i><span class="${xy[0]>80?'left':xy[0]<23?'right':''}">${title}</span></button>`;
 return `<div class="land"><div class="scene" style="background-image:var(--back)">
 ${r.locks.map((l,j)=>{let n=s.room*2+j;return point('open:'+n,l.object,l.point,n===s.done?'now':n<s.done?'past':'later',n===s.done?'file':n<s.done?'check':'lock')}).join('')}
 ${point('door',r.label,r.door,door?'now':'later',door?'unlock':'lock')}</div></div>
 <div class="location">${tag('ROOM '+two(s.room+1)+' / 03    •    '+r.code)}<h2>${r.place}</h2></div>
 <div class="objective"><div><div class="small">${door?'ROOM COMPLETE':'LOCK '+two(s.done+1)+'    /    06'}</div>
 <h3>${door?r.label:locks[s.done].title}</h3></div>${btn(door?'door':'open:'+s.done,door?'Continue':'Inspect '+target.toLowerCase(),'primary',door?'unlock':'file')}
 ${btn('bag','<span>Case file</span>','ghost sub','case','aria-label="Case file"')}<span class="timer" data-clock>${clock()}</span></div>`;
}
function brief(){
 let r=rooms[s.room];return `<section class="panel brief">${tag('Room '+two(s.room+1)+'   /   '+r.code)}<h2>${r.place}</h2><p>${r.story}</p><p class="muted">${r.intro}</p>
 <div class="pair">${r.locks.map((l,i)=>`<div>${stamp(s.room*2+i)}${l.object}</div>`).join('')}</div>
 ${btn('enter','Explore room','primary','play')}</section>`
}
const docView=(d)=>`<article class="paper">${tag(d[0]+'   /   '+d[2])}<h3>${d[1]}</h3><div class="record">${d[3]}</div></article>`;
const deepGuide=[
 ['K4 · How the goals connect',
 '3.1 · G1 establishes a testing group. G2 defines and fills specialist roles. G3 builds career paths. G4 turns weaknesses into tracked improvements. E01 adds an independence rule local to Northline.',
 '3.2 · G1 identifies skills and plans training. G2 delivers training, records it and checks transfer. Use new work to evaluate a skill.',
 '3.3 · G1 maintains shared processes and assets. G2 integrates testing with development. G3 deploys and monitors the process. An early review is one way to connect the two lifecycles.',
 'TMMi 2.0 · pp. 74, 82–83, 88'],
 ['K5 · From a defect to a test',
 '3.5 · G1 sets the approach and selects work products. G2 examines the test basis and verifies resolution. Compare each boundary with its expected result.',
 '3.4 · G1 evaluates product risks. G2 defines the approach and exit criteria. G3 designs cases and test data. G4 implements tests. G5 executes tests and records results.',
 'For a percentile check, compare like workloads. A lower average can hide a failing tail. In this case the signed specification sets the limit.',
 'TMMi 2.0 · pp. 95–102, 103–106'],
 ['K6 · Record a defensible assessment',
 'A formal assessment uses interviews plus documents. Record the source confidentially. Test conflicting claims against other evidence. Report the date, scope and planning inputs, objective evidence, method and overall rating to the sponsor.',
 'Only practices use percentage bands. N is 0–15%, P is above 15% through 50%, L is above 50% through 85% and F is above 85%. These describe achievement, not a percentage of teams. Assessors weigh the evidence and record their reasoning.',
 'Use NR for insufficient evidence, lack of consensus or exclusion from scope. NA is for an inapplicable area. An NR goal makes the area NR. An NR area makes its level NR. Account for lower-level ratings when reporting the overall result.',
 'TAMAR 1.3 · sections 3.3–3.5, pp. 13–16, Annex 2 pp. 28–30']
];
function guide(){
 const r=rooms[guideTab];return `${tag('Pocket reference  /  TMMi 2.0 + TAMAR 1.3')}<h2>Field guide</h2>
 <div class="tabs">${rooms.map((rr,i)=>btn('tab:'+i,rr.code+' · '+rr.name,i===guideTab?'chosen':'ghost')).join('')}</div>
 ${r.guide.map(g=>`<article class="entry"><h3>${g[0]}</h3><p>${g[1]}</p><div class="citation">${g[2]}</div></article>`).join('')}
 <details><summary>${deepGuide[guideTab][0]}</summary>${deepGuide[guideTab].slice(1,-1).map(t=>`<p>${t}</p>`).join('')}<div class="citation">${deepGuide[guideTab].at(-1)}</div></details>
 <p class="muted">A process area groups goals. A goal is required. Practices describe expected ways to achieve it. Equivalent alternatives may work. TMMi 2.0, pp. 21–23.</p>`
}
function bag(){
 return `${tag('Recovered evidence  /  '+s.seen.length*2+' of 12 records')}<h2>Case file</h2>
 <p>${rooms[s.room].story}</p>${s.seen.length?s.seen.map(i=>`<details><summary>${two(i+1)} &nbsp; ${locks[i].title} • ${i<s.done?'Filed':'In progress'}</summary>${locks[i].docs.map(docView).join('')}${i<s.done?`<p>${locks[i].why}</p>`:''}<div class="citation">${locks[i].ref}</div></details>`).join(''):'<p class="muted">Inspect the lit marker to collect your first two records.</p>'}
 <label for="notes">Private notes</label><textarea id="notes" maxlength="2400" placeholder="What did you find?">${esc(s.notes)}</textarea><small>Notes stay on this device and are excluded from exports.</small>`
}
function puzzle(l,v){
 const o=l.options;
 const opt=(a,t,b,cl='')=>btn(a,t,(b?'chosen ':'ghost ')+cl,'',`aria-pressed="${!!b}"`);
 if(l.type==='match')return `<div class="badges">${o.map((x,i)=>btn('pick:'+i,x,(selected===i?'chosen':'ghost')+(v.includes(i)?' assigned':''),'',`draggable="true" data-badge="${i}" aria-pressed="${selected===i}"`)).join('')}</div>
 <div class="muted">Drag a badge, or select it and then select a duty. Select an assigned duty to clear it.</div>
 ${l.rows.map((x,i)=>btn('drop:'+i,`${x}<strong>${o[v[i]]||'Place badge'}</strong>`,'slot','','data-drop="'+i+'"')).join('')}`;
 if(l.type==='order')return `<div class="sequence">${o.map((t,i)=>[t,i]).sort((a,b)=>(v.includes(a[1])?v.indexOf(a[1]):10)-(v.includes(b[1])?v.indexOf(b[1]):10)).map(([t,i])=>opt('step:'+i,`<kbd>${v.includes(i)?v.indexOf(i)+1:'+'}</kbd>${t}`,v.includes(i),'opt')).join('')}</div>`;
 if(l.type==='mark')return `<div class="sequence">${o.map((x,i)=>opt('mark:'+i,ic(v.slice(0,2).includes(i)?'check':'file')+x,v.slice(0,2).includes(i),'opt')).join('')}</div>
 <h4>Close the findings</h4><div class="choices">${l.actions.map((x,i)=>opt('val:2:'+i,x,v[2]===i)).join('')}</div>`;
 if(l.type==='dial')return `<div class="dials">${l.rows.map((x,i)=>`<div><h4>${x}</h4><strong>${l.scales[i][v[i]]}</strong><div class="actions">${btn('turn:'+i+':-1','−','ghost','',`aria-label="Decrease ${x}"`)}${btn('turn:'+i+':1','+','ghost','',`aria-label="Increase ${x}"`)}</div></div>`).join('')}</div>
 <h4>Trace to certify</h4><div class="choices">${o.map((x,i)=>opt('val:3:'+i,x,v[3]===i)).join('')}</div>`;
 return l.rows.map((x,i)=>`<h4>${x}</h4><div class="choices">${l.scales[i].map((t,j)=>opt('val:'+i+':'+j,t,v[i]===j)).join('')}</div>`).join('');
}
const empty=i=>locks[i].type==='dial'?[1,0,0]:[];
const mismatch=(l,v)=>l.key.findIndex((x,j)=>v[j]!==x);
function bench(){
 const l=locks[idx],v=s.answers[idx]||empty(idx),past=idx<s.done;
 return `<section class="panel work">
 <div class="spread"><div>${tag(rooms[s.room].code+'   /   LOCK '+two(idx+1)+' OF 06')}<h2>${l.title}</h2></div>${circle('leave','Back to room','close')}</div>
 <div class="columns"><div class="docs">${l.docs.map(docView).join('')}<div class="citation">${l.ref}</div></div>
 <div class="task">${past?`<div class="success">${ic('unlock')}${tag('Record recovered')}<h2>Lock open</h2><p>${l.why}</p><hr><p>${l.gain}</p>${btn('leave','Back to room','primary','check')}</div>`:
 `<p class="prompt">${l.prompt}</p>
 ${l.type==='rating'?'<p class="scale-key"><b>Goals → Area → Level 3</b><br>N &lt; P &lt; L &lt; F. An unresolved NR carries up. To attain Level 3, every applicable area must reach L or F and Level 2 must be achieved.</p>':''}
 ${puzzle(l,v)}
 <div id="response" aria-live="polite">${err?`<div class="notice">${err}</div>`:''}${s.help.includes(idx)?`<p class="tip"><b>Hint</b> &nbsp; ${l.hint}</p>`:''}</div>
 <div class="actions controls">${btn('check','Test lock','primary','lock')}${btn('hint','Hint','ghost','hint')}${circle('clear','Reset this lock','reset')}</div>`}
 </div></div></section>`
}
const score=(a,j)=>questions.reduce((n,q,i)=>n+Number(a[i]===q[j][2]),0);
const reviewCases=[
 ['01 · Training','All 12 testers attended. Eleven passed the same exercise they saw in class. Who can show whether the new skill transferred?',[
 ['The trainer, using the repeat scores','The class exercise measures recall of a familiar example. Look for independent work on an unfamiliar boundary.'],
 ['A reviewer, scoring new work against the same criteria across squads','Correct. A fresh work sample tests application. Compare later samples before claiming the improvement lasted.'],
 ['The lead, comparing attendance with the previous course','Attendance measures exposure. It cannot tell you how someone handled a new rule.']]],
 ['02 · Release','The limit is p95 ≤ 2.0 s at 240 users for 15 minutes. X has a mean of 0.9 s and p95 of 2.1 s under that load. Y has p95 of 1.9 s at 240 users for 12 minutes. Which run supports release?',[
 ['X because the full interval was observed','X covers the interval, but its p95 misses the limit. A low mean cannot repair that breach.'],
 ['Y because its p95 has a margin of 0.1 s','Y stops three minutes early. Repeat the full interval before accepting it.'],
 ['Neither run supports release yet','Correct. X fails on p95 and Y lacks three minutes of evidence. Rerun the specified workload for all 15 minutes.']]],
 ['03 · Reassessment','Level 2 remains achieved. Training now has goals F and L. All other Level 3 areas are L or F except Peer Reviews, where a goal is NR. That goal later becomes L and the remaining review goals are F. What changes?',[
 ['Level 3 goes from NR to L. Achieved maturity moves from 2 to 3.','Correct. The unresolved goal first propagates NR. When it is rated L, the weakest area is L and the prerequisite is met.'],
 ['Level 3 goes from P to L. Achieved maturity moves from 2 to 3.','Missing evidence and confirmed partial implementation have different meanings. Trace the NR goal through its area.'],
 ['Level 3 stays L because an unrated goal can be omitted.','Peer Reviews is applicable. Keep the unresolved goal in the assessment until the evidence supports a decision.']]]
];
function extension(){
 return `<details class="extension"><summary>Overtime · Three optional cases</summary>
 <p>Your result is saved on this screen. The timer has stopped. These cases leave your score and CSV unchanged. Explain the evidence for each choice before opening the feedback.</p>
 ${reviewCases.map(([title,question,answers],n)=>`<fieldset><legend>${title}</legend><p>${question}</p>
 ${answers.map(([label],i)=>`<label><input type="radio" name="case${n}" data-case="${n}" value="${i}"> <span>${label}</span></label>`).join('')}
 <p class="case-reply" role="status"></p></fieldset>`).join('')}</details>`;
}
game.addEventListener('change',e=>{
 const input=e.target;
 if(input.dataset.case==null)return;
 const reply=input.closest('fieldset').querySelector('.case-reply');
 reply.textContent=reviewCases[+input.dataset.case][2][+input.value][1];
});
function report(){
 const a=score(s.pre,0),b=score(s.post,1);
 return `<section class="panel result">${tag('Shift complete    /    6 locks opened')}<h2>You caught the last lift.</h2>
 <p>Northline stays at Level 2. The morning crew has a concrete plan to verify training across all three squads.</p>
 <div class="results">${[['Entry',a+'/8'],['Exit',b+'/8'],['Change',(b>a?'+':'')+(b-a)],['Time',clock()]].map(([x,y])=>`<div>${tag(x)}<strong>${y}</strong></div>`).join('')}</div>
 <p class="muted">${a===8&&b===8?'Full marks on both checks. Entry was already at the maximum, so the score could not increase. Try the optional cases below to test your reasoning.':a===b?'Your total stayed the same. Compare each pair below to see which decisions changed.':'Change is the exit score minus the entry score. Review each pair below.'}</p>
 <div class="actions">${btn('export','Save anonymous CSV','primary','download')}${btn('restart','Play again','ghost','reset')}${btn('replay','Watch replay','ghost','play')}</div>
 <p class="muted">The file includes scores, choices, attempts, hints and elapsed time. Share it with your facilitator if you are a pilot participant.</p>
 ${extension()}<h3>Review your answers</h3>${questions.map((q,i)=>`<details><summary>${i+1}. ${q[1][0]} • ${s.post[i]===q[1][2]?'Correct':'Review'}</summary>
 ${q.map(([stem,list,k,why],j)=>`<p><b>${j?'Exit':'Entry'} · ${stem}</b><br>Your choice: ${list.split('|')[(j?s.post:s.pre)[i]]}<br>Key: ${list.split('|')[k]}. ${why}</p>`).join('')}</details>`).join('')}</section>`
}
function exportReport(){
 if(s.practice||s.stage!=='result')return;
 const data={entry:score(s.pre,0),exit:score(s.post,1),seconds:s.elapsed,hints:s.help.length};
 questions.forEach((_,i)=>{data['entry'+(i+1)]='ABCD'[s.pre[i]];data['exit'+(i+1)]='ABCD'[s.post[i]]});
 locks.forEach((_,i)=>{data['tries'+(i+1)]=s.attempts[i];data['hint'+(i+1)]=Number(s.help.includes(i))});
 const a=document.createElement('a');a.download='last-lift-anonymous.csv';
 a.href=URL.createObjectURL(new Blob([Object.keys(data).join(',')+'\r\n'+Object.values(data).join(',')+'\r\n'],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function modal(){
 if(!over)return '';
 const content=over==='guide'?guide():over==='bag'?bag():over==='about'?about():over==='reset'?`${tag('Start over')}<h2>Replace this shift?</h2><p>Existing progress and private notes will be erased. Save your CSV first if you need it.</p><div class="actions">${btn('new','Start fresh','primary') }${btn('dismiss','Cancel','ghost')}</div>`:`${tag('Locked')}<h2>Finish the current task</h2><p>Inspect the lit marker at the ${locks[s.done]?.object.toLowerCase()} before moving on.</p>${btn('dismiss','Back to room','primary')}`;
 return `<div class="veil"><section class="panel pop" role="dialog" aria-modal="true" aria-label="Station menu">${circle('dismiss','Close panel','close')}${content}</section></div>`
}
function render(focus=''){
 const old=game.querySelector('.work, .brief')?.scrollTop||0;
 const active=screen==='room',isTitle=screen==='title';
 const body=isTitle?title():active?room():screen==='handoff'?handoff():screen==='brief'?brief():screen==='bench'?bench():screen==='result'?report():test();
 game.className='view-'+screen;
 paintRoomArt();
 game.innerHTML=`<div class="surface" ${over?'inert':''}>${isTitle?'':hud()}${body}${offline?'<div class="warn">Saving unavailable. Keep this tab open.</div>':''}</div>${modal()}`;
 if(old&&focus&&game.querySelector('.work, .brief'))game.querySelector('.work, .brief').scrollTop=old;
 if(!focus&&!over){const heading=game.querySelector('h1, h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
 const target=focus&&Array.from(game.querySelectorAll('[data-a]')).find(el=>el.dataset.a===focus&&!el.closest('[inert]'));
 if(target)target.focus({preventScroll:true});else if(over)game.querySelector('.pop button')?.focus({preventScroll:true});
 const live=document.getElementById('announce');
 if(live)live.textContent=err?err.replace(/<[^>]*>/g,' '):over?'Menu open':game.querySelector('h2')?.textContent||'Last Lift';
 if(err)game.querySelector('.notice')?.scrollIntoView({block:'nearest'});
}
function explainMismatch(l,v,fault){
 const value=v[fault];
 if(l.type==='match'&&fault===0&&value!==1)return l.options[value]+' has no verified boundary exercise in E02. Compare the reviewer criteria with both skill records.';
 if(l.type==='mark'&&fault<2){
  if(!v.slice(0,2).includes(1))return 'Clause 02 still leaves two terms undefined. A tester needs an observable workload and a measurable response limit.';
  return 'The word “over” excludes the boundary itself. Determine which clause fails to price a rider aged exactly twelve.';
 }
 if(l.type==='dial'&&fault===3)return ['Run A takes 2.4 s at p95. Its fast average cannot meet the 2.0 s tail requirement.','Run B uses 120 users. The signed risk profile needs twice that load.','','Run D stops after five minutes. It does not cover the full steady interval.'][value]||l.wrong[fault];
 if(l.type==='order'&&value===1)return 'Attendance records show who came. They do not show whether a skill transferred to new work.';
 if(l.type==='order'&&value===5)return 'A release-only review loses the early feedback agreed in E03. Involve testers before coding.';
 return l.wrong[fault];
}
function action(a){
 const [k,x,y]=a.split(':'),i=+x,j=+y;
 if(k==='guide'&&(screen==='pre'||screen==='post'))return;
 let keep=false, ding=false, l=locks[idx],v=s.answers[idx]||empty(idx);
 err='';
 switch(k){
 case 'audio':sound=!sound;keep=true;break;
 case 'about':case 'bag':case 'restart':case 'guide':navBack=a;guideTab=s.room;over=k==='restart'?'reset':k;break;
 case 'tab':guideTab=i;keep=true;break;
 case 'dismiss':over='';break;
 case 'home':persist();screen='title';break;
 case 'start':case 'new':s=fresh();over='';screen=s.stage;break;
 case 'continue':screen=s.stage;break;
 case 'answer':s[s.stage][s.q]=i;keep=true;break;
 case 'prev':s.q=Math.max(0,s.q-1);break;
 case 'next':
  if(s[s.stage][s.q]==null)return;
  if(++s.q===8){s.q=0;screen=s.stage=s.stage==='pre'?'brief':'result';ding=true}break;
 case 'enter':screen=s.stage='room';break;
 case 'open':
  if(i>s.done){over='locked';break}
  idx=i;selected=null;if(!s.seen.includes(i))s.seen.push(i);
  s.answers[i] ||= empty(i);screen='bench';break;
 case 'leave':screen=s.stage='room';break;
 case 'door':
  if(s.done!==2*s.room+2){over='locked';break}
  screen=s.stage='handoff';s.review=false;break;
 case 'proof':if(screen!=='handoff'||s.review||i<0||i>3)return;s.sources[s.room]=i;keep=true;break;
 case 'seal':{
  const [,target,tip,ref]=evidenceGate[s.room];
  if(s.sources[s.room]!==target){err=(s.sources[s.room]==null?'Select one supporting record.':tip)+'<br><small>'+ref+'</small>';keep=true;break}
  if(s.reflections[s.room].trim().length<12){err='Give one concrete reason before comparing your decision.';keep=true;break}s.review=true;break;}
 case 'edit':s.review=false;break;
 case 'forward':if(!s.review||screen!=='handoff')return;s.review=false;if(s.room===2)screen=s.stage='post';else{s.room++;screen=s.stage='brief'}ding=true;break;
 case 'pick':selected=selected===i?null:i;keep=true;break;
 case 'drop':
  if(selected==null){if(v[i]!=null)v[i]=null;else err='Select a badge above first.'}
  else{if(v.includes(selected))v[v.indexOf(selected)]=null;v[i]=selected;selected=null}keep=true;break;
 case 'step':if(v.includes(i))v.splice(v.indexOf(i),1);else if(v.length<5)v.push(i);else err='Remove a step before adding another.';keep=true;break;
 case 'mark':{
  const p=v.slice(0,2).filter(z=>z!=null),old=v[2];
  if(p.includes(i))p.splice(p.indexOf(i),1);else if(p.length<2)p.push(i);else err='Unmark a clause before choosing another.';
  p.sort((a,b)=>a-b);v.splice(0,v.length,p[0]??null,p[1]??null,old??null);keep=true;break}
 case 'val':v[i]=j;keep=true;break;
 case 'turn':v[i]=(v[i]+j+l.scales[i].length)%l.scales[i].length;keep=true;break;
 case 'hint':if(!s.help.includes(idx))s.help.push(idx);keep=true;break;
 case 'clear':s.answers[idx]=empty(idx);selected=null;keep=true;break;
 case 'check':{
  if(idx!==s.done||screen!=='bench')return;
  keep=true;if(l.key.some((_,n)=>v[n]==null)){err='Complete every part of this lock before testing.';break}
  const fault=mismatch(l,v);s.attempts[idx]++;
  if(fault<0){s.done=idx+1;ding=true;keep=false}
  else err=explainMismatch(l,v,fault)+'<br><small>'+l.ref+'</small>';
  break}
 case 'replay':location.href='replay.html';return;
 case 'export':if(screen==='result'&&!s.practice)exportReport();return;
 default:return;
 }
 tone(ding);persist();render(keep?a:k==='dismiss'?navBack:'');
 if(k==='check'&&ding)game.querySelector('.success')?.scrollIntoView({block:'nearest'});
 if(k==='hint')game.querySelector('.tip')?.scrollIntoView({block:'nearest'});
}
game.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)action(b.dataset.a);else if(e.target.classList.contains('veil'))action('dismiss')});
game.addEventListener('input',e=>{if(e.target.id==='reflection'){s.reflections[s.room]=e.target.value;persist()}if(e.target.id==='notes'){s.notes=e.target.value;persist()}});
game.addEventListener('dragstart',e=>{const b=e.target.closest('[data-badge]');if(b){selected=+b.dataset.badge;e.dataTransfer.setData('text/plain',String(selected))}});
game.addEventListener('dragover',e=>{if(e.target.closest('[data-drop]'))e.preventDefault()});
game.addEventListener('drop',e=>{const b=e.target.closest('[data-drop]');if(b){e.preventDefault();action('drop:'+b.dataset.drop)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(over)action('dismiss');else if(screen==='bench')action('leave')}});
setInterval(()=>{if(screen!=='title'&&screen!=='result'&&!document.hidden){s.elapsed++;game.querySelectorAll('[data-clock]').forEach(el=>el.textContent=clock());if(s.elapsed%5===0)persist()}},1000);
window.addEventListener('pagehide',persist);
render();

