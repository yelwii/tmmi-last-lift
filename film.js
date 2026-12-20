// Fixed-resolution canvas presentation of game state for offline replay and video.
function renderShift(c,images,rooms,F,index){
 const {s,screen,idx,over,focus,err}=F;
 const r=rooms[s.room],locks=rooms.flatMap(r=>r.locks),l=locks[idx],v=s.answers[idx]||[],questions=rooms.flatMap(r=>r.tests);
 const W=1600,H=900,pale='#fff2d8',aqua='#86ecda',gold='#ffbb60',mid='#bdd3d9',dark='#081d2a',border='#506c76',mono='Consolas',sans='Segoe UI',ink='#112530';
 const two=n=>String(n).padStart(2,'0');
 let point=[1290,740];
 function rect(x,y,w,h,fill,stroke,rad=8){
  c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=1.5;c.strokeStyle=stroke;c.stroke()}
 }
 function text(t,x,y,z=22,col=pale,bold=true,font=sans,align='left',max=1600){
  c.fillStyle=col;c.font=(bold?'bold ':'')+z+'px "'+font+'"';c.textAlign=align;c.textBaseline='top';c.fillText(String(t),x,y,max)
 }
 function lines(t,x,y,width,z=22,col=mid,bold=false,font=sans){
  c.font=(bold?'bold ':'')+z+'px "'+font+'"';
  for(const p of t.split('\n')){let row='';for(const word of p.split(' ')){
   const step=row?row+' '+word:word;if(c.measureText(step).width>width&&row){text(row,x,y,z,col,bold,font);y+=Math.ceil(z*1.37);row=word}else row=step
  }text(row,x,y,z,col,bold,font);y+=Math.ceil(z*1.37)}return y
 }
 function button(t,x,y,w,h=50,mode=0,id='',z=20){
  rect(x,y,w,h,mode===1?gold:mode===2?'#183e43':'#0a222f',mode===1?'#ffce85':mode===2?aqua:border,7);
  text(t,x+w/2,y+(h-z)/2-1,z,mode===1?dark:mode===2?aqua:pale,true,sans,'center',w-18);
  if(id===focus)point=[x+w*.70,y+h*.64];
 }
 function card(x,y,w,h){rect(x,y,w,h,'#0b2330fa','#728c91',13)}
 function bg(){
  c.drawImage(images[s.room],0,0,W,H);
  let g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#02121dd9');g.addColorStop(.28,'#00111a00');g.addColorStop(.66,'#00111a00');g.addColorStop(1,'#00131fc7');
  rect(0,0,W,H,g,null,0)
 }
 function header(){
  rect(0,0,W,76,'#061a25f7',null,0);text('LAST',55,22,26,pale,true,mono);text('LIFT',125,22,26,gold,true,mono);
  for(let i=0;i<6;i++){let x=650+i*47+Math.floor(i/2)*13;button(two(i+1),x,19,38,38,i<s.done?2:0,'',17)}
  if(screen!=='pre'&&screen!=='post')button('Field guide',1330,15,148,46,0,'guide');
  button('SFX',1492,15,48,46,0,'',15)
 }
 function paper(d,x,y,w){
  c.font='21px "Georgia"';let n=0;
  for(let line of d[3].split('\n')){let row='';for(const word of line.split(' ')){let next=row?row+' '+word:word;
   if(c.measureText(next).width>w-44&&row){n++;row=word}else row=next}n++}
  const h=n*29+99;rect(x,y,w,h,'#f8ebcd',null,4);rect(x,y,5,h,'#c58149',null,0);
  text(d[0]+'  /  '+d[2].toUpperCase(),x+22,y+15,16,'#7b432a',true,mono,'left',w-38);
  text(d[1],x+22,y+41,25,ink);lines(d[3],x+22,y+77,w-44,21,ink,false,'Georgia');return y+h+15
 }
 bg();
 if(screen==='title'){
  let g=c.createLinearGradient(0,0,1210,0);g.addColorStop(0,'#04121efc');g.addColorStop(.4,'#041826b0');g.addColorStop(1,'#06172400');rect(0,0,W,H,g,null,0);
  c.beginPath();c.moveTo(78,79);c.lineTo(100,38);c.lineTo(116,69);c.lineTo(124,53);c.lineTo(141,79);c.closePath();c.lineWidth=4;c.strokeStyle=gold;c.stroke();
  text('N O R T H L I N E',158,36,21);text('ALPINE TRANSIT',159,65,16,pale,true,mono);
  rect(115,272,58,3,gold);text('A  T M M i  E S C A P E  R O O M',191,260,19,gold,true,mono);
  text('LAST',108,303,152,pale,false,'Impact');text('LIFT',426,303,152,gold,false,'Impact');
  lines('The final gondola leaves at dawn. Recover the lost audit, open six locks and get off the mountain.',118,497,545,27,pale);
  button('Start shift',118,653,195,64,1,'start',24);button('How to play',331,653,200,64);
  text('30–45 MIN      /      6 LOCKS      /      K4   K5   K6',85,834,19,pale,true,mono);
  text('SENG 440   /   G18',1515,834,19,pale,true,mono,'right')
 }else{
  if(screen!=='room')rect(0,0,W,H,'#00131c91',null,0);header();
  if(screen==='room'){
   rect(48,108,380,106,'#031624cd');text('ROOM '+two(s.room+1)+' / 03   •   '+r.code,70,122,19,gold,true,mono);text(r.place,69,151,38);
   [...r.locks.map(q=>q.point),r.door].forEach(([x,y],j)=>{
    const on=j===0;x=16*x;y=9*y;c.fillStyle=on?gold:'#0b202adc';c.beginPath();c.arc(x,y,on?33:26,0,2*Math.PI);c.fill();c.strokeStyle=pale;c.lineWidth=2;c.stroke();
    text(on?'+':'•',x,y-24,40,on?ink:pale,true,sans,'center');
    if(on){point=[x+5,y+2];button(r.locks[j].object,x-95,y-97,190,47)}
   });
   card(341,780,918,96);text('LOCK '+two(s.done+1)+' / 06',370,795,17,gold,true,mono);text(locks[s.done].title,370,824,26);button('Inspect '+locks[s.done].object.toLowerCase(),710,801,290,54,1);button('Case file',1020,801,200,54);
  }else if(['pre','post'].includes(screen)){
   const p=screen==='post',q=questions[0][+p];
   card(390,163,820,632);text((p?'EXIT':'ENTRY')+' CHECK    /   01 OF 08',434,205,19,gold,true,mono);
   for(let n=0;n<8;n++)rect(435+n*92,243,85,5,n===0?gold:border);
   lines(q[0],435,278,730,29,pale,true);text(p?'Apply what you learned in the station.':'Establish your starting point. Unsure? Make your best guess.',435,374,20,mid,false);
   q[1].split('|').forEach((a,i)=>button('ABCD'[i]+'      '+a,435,426+i*65,730,53,0,'answer:'+i));
   button(p?'Next question':'Next question',965,708,200,53,1)
  }else if(screen==='brief'||screen==='handoff'){
   let b=screen==='brief';card(402,184,796,572);text(b?'ROOM 01    /   K4':'HAND-OFF    /    K4',445,224,19,gold,true,mono);
   text(b?r.place:'Shift briefing',445,262,43);let y=lines(b?r.story:'Imagine a new squad that has high attendance and keeps missing the same boundary. What fresh evidence would you collect and when would you review it?',445,337,695,22,pale);
   if(b){y=lines(r.intro,445,y+24,685,21,mid);text('01   Shift terminal       02   Red logbook',445,y+24,20,aqua,true,mono)}
   else{y=lines('E04  /  Training record · '+s.reflections[0],445,y+16,685,21,aqua);lines('Lead assessor · Score an unseen task, then compare later work. TMMi 3.2 G2 P2.3, p. 86.',445,y+20,680,21,mid)}
   button(b?'Explore room':'Next room',445,658,215,56,1,b?'enter':'forward')
  }else if(over==='guide'){
   card(320,106,960,756);text('POCKET REFERENCE    /   TAMAR 1.3',359,141,18,gold,true,mono);text('Field guide',359,176,43);button('×',1182,138,52,50,0,'dismiss',31);
   rooms.forEach((rr,i)=>button(rr.code+'   '+rr.name,360+i*296,250,278,52,i===2?2:0));
   let y=328;r.guide.forEach(g=>{text(g[0],360,y,24);y=lines(g[1],360,y+37,867,20,mid);text(g[2],360,y+7,16,aqua,true,mono);y+=51});
  }else if(screen==='result'){
   card(345,173,910,633);text('SHIFT COMPLETE    /    6 LOCKS OPENED',393,214,20,gold,true,mono);text('You caught the last lift.',392,258,47);
   lines('Northline stays at Level 2. The morning crew has a concrete plan to verify training across all three squads.',394,333,800,23,pale);
   const scores=[s.pre,s.post].map((a,j)=>a.filter((x,i)=>x===questions[i][j][2]).length);
   ['Entry','Exit','Change','Locks'].forEach((label,i)=>{const x=392+i*207;rect(x,447,189,120,'#041822',border);text(label.toUpperCase(),x+94,465,18,gold,true,mono,'center');text([scores[0]+'/8',scores[1]+'/8','+'+(scores[1]-scores[0]),'6/6'][i],x+94,500,35,aqua,true,mono,'center')});
   button('Save anonymous CSV',393,606,295,58,1,'export');button('Play again',710,606,175,58);
   lines('Scripted playthrough for demonstration. These scores do not represent a pilot participant.',393,702,805,20,mid)
  }else if(screen==='bench'){
   card(89,101,1422,764);text(r.code+'   /   LOCK '+two(idx+1)+' OF 06',130,132,18,gold,true,mono);text(l.title,128,163,39);button('×',1410,138,48,45,0,'leave',28);
   let left=230;for(let d of l.docs)left=paper(d,130,left,627);
   left=lines(l.ref,130,left,625,17,aqua,false,mono);if(left>863)console.warn('Left overflow',index,left);
   const x=808,w=655;let y=230;
   if(s.done>idx){
    text('RECORD RECOVERED',x,y+8,20,gold,true,mono);text('Lock open',x,y+47,45);
    y=lines(l.why,x,y+127,w,24,pale);y=lines(l.gain,x,y+38,w,22,aqua);button('Back to room',x,y+41,222,58,1,'leave');
   }else{
    y=lines(idx===5?'Use E11 and E12. Rate the area and Level 3, then choose the level achieved and a repair.':l.prompt,x,y,w,22,pale,true)+17;
    if(idx===0){
     l.options.forEach((t,i)=>button(t,x+i*162,y,149,51,v.includes(i)?2:0,'pick:'+i));y+=69;
     y=lines('Drag a badge, or select it and then select a duty.',x,y,w,20,mid)+13;
     l.rows.forEach((t,i)=>{rect(x,y,w,55,dark,border);text(t,x+21,y+13,21);text(l.options[v[i]]||'Place badge',x+w-21,y+13,22,aqua,true,sans,'right');if(focus==='drop:'+i)point=[x+w-50,y+30];y+=66});
    }else if(idx===1){
     [...v,...l.options.map((z,i)=>i).filter(i=>!v.includes(i))].forEach(i=>{button((v.includes(i)?(v.indexOf(i)+1):'+')+'    '+l.options[i],x,y,w,47,v.includes(i)?2:0,'step:'+i);y+=55})
    }else if(idx===2){
     l.options.forEach((t,i)=>{button(t,x,y,w,52,v.slice(0,2).includes(i)?2:0,'mark:'+i);y+=61});
     text('Close the findings',x,y+7,21);y+=46;l.actions.forEach((t,i)=>{button(t,x,y,w,42,v[2]===i?2:0);y+=48});
    }else if(idx===3){
     l.rows.forEach((t,i)=>{const X=x+i*222;rect(X,y,207,177,'#041923',border);text(t,X+104,y+16,20,pale,true,sans,'center');text(l.scales[i][v[i]],X+104,y+53,41,aqua,true,mono,'center');button('−',X+41,y+112,55,45);button('+',X+111,y+112,55,45)});
     y+=209;text('Trace to certify',x,y,22);y+=44;
     l.options.forEach((t,i)=>button(t,x+i*164,y,152,54,v[3]===i?2:0,'val:3:'+i));y+=83
    }else{
     l.rows.forEach((t,i)=>{text(t,x,y,20);y+=34;const a=l.scales[i];
     a.forEach((name,j)=>{let long=idx===5&&i===3;button(name,x+(long?0:j*(w+8)/a.length),y,(long?w:(w+8)/a.length-8),long?38:47,v[i]===j?2:0,'val:'+i+':'+j,19);if(long)y+=43});y+=idx===5&&i===3?0:64})
    }
    if(err){rect(x,y,w,100,'#4b2c24');lines(err.split('<br>')[0],x+15,y+10,w-30,20,'#ffd7ac');point=[x+392,y+55];y+=113}
    button('Test lock',x,y+10,186,51,1,'check');button('Hint',x+200,y+10,117,51);button('Reset',x+334,y+10,83,51,0,'',18);
    if(y+61>860)console.warn('Right overflow',index,y+61)
   }
  }
 }
 return point
}
if(typeof module!=='undefined')module.exports=renderShift;
