{
const $=s=>document.querySelector(s),view=$('#view');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='gta6-guide-v1',TIP='gta6-guide-tip';
const APP=document.documentElement.hasAttribute('data-app'); // true in the installable version
const fresh=()=>({ch:1,pad:'ps',spoil:false,fin:false,step:{},on:{},did:{},aside:{},hold:null,slots:{},prog:{}});
const S=fresh();
// Before missions had their own ticks, only the save reminders remembered what was played.
const oldPlays=o=>{if(o.played&&!o.did){o.did={};MISSIONS.forEach(m=>{if(m.s&&o.played[m.s[0]])o.did[m.id]=1})}delete o.played;return o};
try{Object.assign(S,oldPlays(JSON.parse(localStorage.getItem(KEY)||'{}')))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// What the current page is showing. None of this is saved.
const V={see:0,info:0,names:false,slot:'',hint:{},keep:new Set,at:'',pick:'',night:false,job:'Store',heat:{},cu:0,msg:'',pending:null,wipe:false};

// ---- lookups
const FINDS=[...GUNS,...LASTING,...BUYS,...LATER,...CARS],PEOPLE=[...CHAINS,...MOMENTS,...SECRETS];
const IT={};[...PEOPLE,...FINDS].forEach(x=>IT[x.id]=x);
const BEFORE={};CHAPTERS.forEach(c=>c.before.forEach(b=>BEFORE[b[0]]=c.n));
const ONCE=new Set(['b1-save','b1-donnie','b2-cash','b4-jobs','b5-cash','b5-fee']); // reminders that mean nothing once the chapter is over
const PROG={};for(const k in HUNDRED)HUNDRED[k].forEach(p=>PROG[p[0]]=p);
const known=x=>S.spoil||S.fin||x.ch<=S.ch;
const parts=x=>Math.min(x.n||0,S.step[x.id]||0);
const done=id=>IT[id]?.n?parts(IT[id])>=IT[id].n:!!S.on[id];
const mark=(id,v)=>{if(IT[id]?.n){if(v)S.step[id]=IT[id].n;else delete S.step[id]}else if(v)S.on[id]=1;else delete S.on[id]};
const gone=x=>x.end&&(S.ch>x.end||S.fin)&&!done(x.id);
const CH=n=>CHAPTERS[n-1];
const val=id=>id==='p-story'?(S.fin?1:0):Math.min(PROG[id][2],S.prog[id]||0);
const full=()=>Object.keys(PROG).filter(id=>val(id)>=PROG[id][2]).length;
const MS={};MISSIONS.forEach(m=>MS[m.id]=m);
const inCh=n=>MISSIONS.filter(m=>m.ch===n);
// The mission you're on: the first one left in this chapter that you haven't set aside.
const cur=()=>{if(S.fin)return null;const l=inCh(S.ch);return l.find(m=>!S.did[m.id]&&!S.aside[m.id])||l.find(m=>!S.did[m.id])||l[l.length-1]};

// ---- pieces
const top=(c,h,x='')=>`<header class="top"><div class="crumb">${c} /</div><h1 tabindex="-1">${h}</h1>${x}</header>`;
const hd=(t,r='')=>`<div class="hd"><h2>${t}</h2>${r?`<span>${r}</span>`:''}</div>`;
const tabs=(cur,l)=>`<div class="tabs">${l.map(([h,t])=>`<a href="#${h}" ${h===cur?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
const check=svg('<path d="M4 12.500L10 18 20 6" fill="none" stroke="currentColor" stroke-width="3.800"/>',24);
const box='<span class="box">'+check+'</span>';
const tick=(id,a,b,c='mu')=>`<button class="tick" role="checkbox" aria-checked="${done(id)}" data-act="mark" data-id="${id}">${box}<span><b>${esc(a)}</b><span class="${c}">${esc(b)}</span></span></button>`;
const link=(h,a,b)=>`<a class="link" href="#${h}"><span><b>${esc(a)}</b><small>${esc(b)}</small></span>${GO}</a>`;
const btn=(t,act,c='',x='')=>`<button class="btn ${c}" data-act="${act}" ${x}>${t}</button>`;
const line=(a,b)=>`<li class="li"><b>${esc(a)}</b><span class="mu">${esc(b)}</span></li>`;
const many=(n,a)=>n+' '+a+(n===1?'':'s');
const hot=(t,pre='')=>t.map(x=>x[0]==='!'?`<span class="hot">${esc(x.slice(1))}</span>`:`<span>${esc(x)}</span>`).join('');

// ---- 1 now
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
function installTip(){
  let hid=false;try{hid=!!localStorage.getItem(TIP)}catch(e){}
  if(!APP||hid||standalone())return'';
  return`<aside class="tip"><b>Add this to your Home Screen first</b><p>iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app. On iPhone, what you tick here won't carry over to the icon.</p><button class="txt" data-act="tip">Hide</button></aside>`;
}
function hero(see){
  const hid=see>S.ch&&!S.spoil&&!S.fin,c=CH(see),reach=S.fin?5:S.ch;
  return`<div class="hero">${HEROMAP}<div class="in">${ROADS}<path d="${ROUTE[reach-1]}" stroke="#54e0cc" stroke-width="7" stroke-linejoin="round" fill="none"/></svg>${STOPS.map(([x,y],i)=>`<button class="stop ${i+1<S.ch||S.fin?'past':i+1===S.ch?'cur':''}" style="left:${x}px;top:${y}px" data-act="see" data-v="${i+1}" aria-pressed="${see===i+1}" aria-label="Chapter ${i+1}${i+1===S.ch&&!S.fin?', where you are':''}"><span>${i+1}</span></button>`).join('')}</div><div class="ttl"><div class="crumb">Chapter ${see} /</div><h1 tabindex="-1">${hid?'Not yet':c.name}</h1></div></div>`;
}
function slotGrid(act){return`<div class="slots" role="group" aria-label="Save slot">${Array.from({length:15},(_,i)=>{const u=S.slots[i+1];return`<button class="${u?'used':''}" data-act="${act}" data-v="${i+1}" aria-label="Slot ${i+1}${u?', holds '+esc(u.t):''}">${i+1}</button>`}).join('')}</div>`}
const keyed=l=>l.map(t=>`<li>${pad(t)}</li>`).join('');
function savePart(m){ // only for missions that need a manual save
  const end=m.s[1]==='e',h=S.hold?.id===m.s[0]?S.hold:null;
  let head,text,rest;
  if(V.slot===m.s[0]){head='Which slot did you use?';text='Dark ones are in use. Tap one to replace it.';rest=slotGrid('slot')+`<button class="txt un" data-act="slot" data-v="0">Skip the slot number</button>`}
  else if(h){head=h.slot?'Saved in slot '+h.slot:'Saved. Go play it';text=`Change your mind later? ${h.slot?'Load slot '+h.slot+'.':'Load that save.'}`;rest=`<button class="txt un" data-act="unhold">Change the slot</button>`}
  else{head='Save first';text=(end?"There's no way back after it, and you can't save once it starts.":"It has a choice that sticks, and you can't save once it starts.")+` <b>${S.pad==='ps'?'Options':'Menu'}, then Game, then Save Game.</b>`;rest=`<div class="row">${btn('I saved','saved','dk')}</div>`}
  return`<div class="sv ${h&&!V.slot?'held':''}"><div class="hh">${DISK}<div><h3>${head}</h3><p>${text}</p></div></div>${rest}</div>`;
}
const canBack=m=>m.ch>1||inCh(m.ch).indexOf(m)>0;
function missionCard(){
  const m=cur(),l=inCh(S.ch),i=l.indexOf(m),last=i===l.length-1,left=l.filter(x=>!S.did[x.id]),held=S.hold&&S.hold.id===m.s?.[0];
  const facts=[['Where',m.w],['Play as',m.who],['Map name',m.map]].filter(f=>f[1]);
  return`<section class="card ms" aria-label="Next mission"><div class="body"><div class="top2"><b>${last?'Last mission of the chapter':'Next mission'}</b><span>${i+1} of ${l.length}</span></div><h2>${esc(m.a)}</h2>`
  +(V.info?`<dl>${facts.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>${m.note?`<p>${esc(m.note)}</p>`:''}`:'')
  +(V.info>1?`<ol class="how">${keyed(m.d)}</ol><a class="ext" href="https://www.powerpyx.com/${m.u}/" target="_blank" rel="noopener">Still stuck? Open PowerPyx</a>`:'')
  +`<div class="tx">${V.info?`<button class="txt un" data-act="steps">${V.info>1?'Hide the steps':'Tell me how'}</button>`:''}<button class="txt un" data-act="info">${V.info?'Hide details':'Show details'}</button></div></div>`
  +(m.s?savePart(m):'')
  +`<div class="body end">${btn(last?S.ch<5?'Done, start Chapter '+(S.ch+1):'Done, story finished':'Done, next one','did',m.s&&!held?'ln':'dk')}<div class="tx sp">${last||left.length<2?'<i></i>':'<button class="txt un" data-act="later">Not on my map yet</button>'}${canBack(m)?'<button class="txt un" data-act="undo">Go back one</button>':''}</div></div></section>`
  +left.filter(x=>x!==m&&S.aside[x.id]).map(x=>`<div class="aside"><span>Set aside <b>${esc(x.a)}</b></span><button class="txt" data-act="bring" data-id="${x.id}" aria-label="Bring back ${esc(x.a)}">Bring back</button></div>`).join('')
  +link('missions','Every mission in this chapter',"Jump to the one you're on.");
}
function missions(){
  if(S.fin)return top('Story','Every mission')+`<p class="pad">You finished the story. To go back to a chapter, <a href="#catchup">change where you are</a>.</p>`;
  const c=cur(),l=inCh(S.ch),i=l.indexOf(c),all=V.names||S.spoil,rows=l.filter((m,k)=>all||k<=i||S.did[m.id]||S.aside[m.id]),hid=l.length-rows.length;
  return top('Chapter '+S.ch,'Every mission')+`<p class="pad">Tap the name of the one you're on, and everything above it gets ticked. Tap a circle to tick just that one.</p><ol class="ml">${rows.map(m=>{const d=!!S.did[m.id],on=m===c;return`<li class="${d?'on':on?'cur':''}"><button class="dot" role="checkbox" aria-checked="${d}" aria-label="${esc(m.a)}, done" data-act="didone" data-id="${m.id}"><i></i></button><button class="nm" data-act="jump" data-id="${m.id}"><b>${esc(m.a)}</b>${on?"<span>You're here</span>":S.aside[m.id]&&!d?'<span class="mu">Set aside</span>':''}</button></li>`}).join('')}</ol>`
  +`<div class="pad" style="border-top:1px solid var(--ln)">${hid?`<p>${many(hid,'more mission')}. ${hid===1?'Its name appears':'Their names appear'} as you get there.</p>`:''}${S.spoil?'':`<button class="txt" data-act="names">${V.names?'Hide the later names':'Show the names in this chapter'}</button>`}</div><div class="acts"><a class="btn" href="#now">Back to Now</a></div>`;
}
function now(){
  const see=V.see||S.ch,here=see===S.ch&&!S.fin;
  let o=installTip()+hero(see);
  if(see>S.ch&&!S.spoil&&!S.fin)return o+`<div class="pad" style="padding-top:22px"><h2 style="font-size:29px;padding-bottom:6px">Hidden so nothing is spoiled</h2><p style="padding-bottom:16px">Names and missables for this chapter appear when you say you've reached it.</p>${btn("I'm here now",'here','',`data-v="${see}"`)}</div>`;
  const c=CH(see);
  o+=`<a class="strip" href="#catchup"><span>${S.fin?'Finished the story. <b>Change that</b>':S.ch===1?'Already playing? <b>Pick your chapter</b>':`You're in Chapter ${S.ch}. <b>Change or catch up</b>`}</span>${GO}</a>`;
  if(here)o+=missionCard();
  const list=c.before.filter(b=>see>=S.ch&&!S.fin||!ONCE.has(b[0])),n=list.filter(b=>done(b[0])).length;
  if(list.length)o+=hd(here?'Before you go':see>S.ch?'Before you leave it':'What you could miss',`${n} of ${list.length} done`)+(here?`<div class="warn"><h3>${esc(c.stop)}</h3><p style="margin-top:2px">${esc(c.why)}</p></div>`:'')+list.map(b=>tick(b[0],b[1],see<S.ch||S.fin?done(b[0])?'Done':'Gone if you missed it':b[2])).join('');
  if(here||S.fin){
    const ch=CHAINS.filter(x=>known(x)&&!done(x.id)&&!gone(x)),last=ch.filter(x=>x.end===S.ch).length,f=[...GUNS,...CARS].find(x=>known(x)&&x.tier===1&&!done(x.id)&&!gone(x));
    o+=hd("While you're here");
    if(ch.length)o+=link('strangers',many(ch.length,'stranger')+' could turn into more',last?(last===1?'One of them leaves':last+' of them leave')+' with this chapter.':'No names, only clues.');
    if(f)o+=link(CARS.includes(f)?'cars':'finds','Worth the trip: '+f.a,f.b);
    o+=link('saves','Your saves','See which slot holds what.');
  }
  return o+link('options','Options and backup','Spoilers, controller, and moving to another phone.');
}

// ---- your saves
function saves(){
  const ns=Object.keys(S.slots).map(Number).sort((a,b)=>a-b),c=cur(),left=c?inCh(S.ch).filter(x=>x.s&&x!==c&&!S.did[x.id]).length:0;
  return top(S.fin?'After the story':'Chapter '+S.ch,'Your saves')+`<p class="pad" style="padding-bottom:4px">The game has 15 slots. This is what you put in each one.</p>`
  +(ns.length?`<ul>${ns.map(n=>`<li class="slot"><i class="${S.hold?.slot===n?'r':''}">${n}</i><span><b>${esc(S.slots[n].t)}</b><small>${S.hold?.slot===n?'Ready to play':S.slots[n].ch?'Chapter '+S.slots[n].ch:'Your note'}</small></span><button class="txt" data-act="clear" data-v="${n}" aria-label="Clear slot ${n}">Clear</button></li>`).join('')}</ul>`:'<p class="pad mu">Nothing yet. Slots you pick on a mission show up here.</p>')
  +(left?`<div class="slot"><i class="q">?</i><span><b>${left} more to save for in this chapter</b><small>Names appear when they are next.</small></span></div>`:'')
  +hd('Note another save')+`<form class="pad" id="note" style="display:grid;grid-template-columns:104px 1fr;gap:10px"><label>Slot<select class="field" id="note-slot">${Array.from({length:15},(_,i)=>`<option ${i+1===freeSlot()?'selected':''}>${i+1}</option>`).join('')}</select></label><label>What it is<input class="field" id="note-text" maxlength="60" autocomplete="off" placeholder="Start of Chapter ${S.ch}"></label><button class="btn sl" style="grid-column:1/-1">Add it</button></form>`
  +hd('Good habits')+`<ul>${line('Save now before you load an old one','Loading can replace your autosave.')}${line('Keep one save for each chapter','Missions can never be replayed.')}${line("Can't save?","You're in a mission, or the police are after you.")}</ul>`;
}
const freeSlot=()=>{for(let i=1;i<16;i++)if(!S.slots[i])return i;return 1};

// ---- catch up
function group(c,cu){ // everything the guide tracks that belongs to one chapter
  const now=c===cu,ids=new Set,out=[],add=(id,a,miss)=>{if(!ids.has(id)){ids.add(id);out.push([id,a,miss])}};
  CH(c).before.forEach(b=>{if(now||!ONCE.has(b[0]))add(b[0],b[1],!IT[b[0]]||!!IT[b[0]].end)});
  [...CHAINS,...MOMENTS,...SECRETS,...GUNS,...CARS,...LASTING].filter(x=>x.ch===c).forEach(x=>add(x.id,x.a,!!x.end&&x.end<=cu));
  return out;
}
function catchup(){
  const cu=V.cu||S.ch,all=[];
  const gs=Array.from({length:cu},(_,i)=>cu-i).map(c=>{const l=group(c,cu),now=c===cu,ok=l.every(x=>done(x[0]));all.push(...l);
    return`<section><div class="hd" style="align-items:center"><h2>Chapter ${c}${now?', so far':''}</h2><button class="out" data-act="all" data-v="${c}">${ok?'Clear these':'Did them all'}</button></div>${l.map(([id,a,miss])=>done(id)?tick(id,a,'Done','pk'):now?tick(id,a,miss?'Do it before the chapter ends':'Open now',miss?'pk':'tl'):tick(id,a,miss?'Gone if you missed it':'Still there',miss?'mu':'tl')).join('')}</section>`}).join('');
  return top('Catch up','Where are you?')+`<div class="panel"><label for="chapter">I'm playing</label><div class="sel"><select id="chapter">${CHAPTERS.map(c=>`<option value="${c.n}" ${c.n===cu?'selected':''}>Chapter ${c.n}${c.n===1?', new game':''}</option>`).join('')}</select>${svg('<path d="M4 8L12 16 20 8" fill="none" stroke="currentColor" stroke-width="3.500"/>',26)}</div><p style="margin-top:8px;color:#d9d5ee">You'll see names from this chapter and the ones before it, never later ones.</p></div>`
  +`<div class="hd" style="padding-bottom:0"><p>Tap what you've already done.</p><span>${all.filter(x=>done(x[0])).length} of ${all.length}</span></div>${gs}<div class="pad" style="padding-top:18px">${btn('Go to Chapter '+cu,'arrive','wide',`data-v="${cu}"`)}</div>`;
}

// ---- 2 strangers
const PAGES={strangers:['One thing leads to another',CHAINS,"The game won't point you to these. Read posters, stop for people, and answer your phone."],moments:['Stop the car',MOMENTS,'Short encounters. Some give more than they seem to.'],secrets:['Strange places',SECRETS,'Only a place and a time. Take a hint if you want one.']};
const SURPRISE=`<a class="sur" href="#surprise">${svg(PIN,34)}<span><b>Surprise me</b>Pick one that's near you</span>${GO}</a>`;
const allTags=x=>[...(x.night?['Night']:[]),...(gone(x)?['!Gone']:x.end===S.ch&&!S.fin?['!Leaves with Chapter '+x.end]:[]),...x.t];
const KEYS={L1:'LB',R1:'RB',R2:'RT',X:'A',Y:'Y'},PSK={X:'Cross',Y:'Triangle'};
const pad=t=>esc(t).replace(/\{(\w+)\}/g,(_,k)=>S.pad==='xb'?KEYS[k]:PSK[k]||k);
const stage=x=>x.p&&!done(x.id)?x.p[parts(x)]:null; // the part of a chain you're on
// The name of the part you're on. Later parts keep theirs hidden until you get there.
const partName=x=>{const k=parts(x),p=stage(x);return p?`<div class="part"><span>${x.n===1?'One long visit':`Part ${k+1} of ${x.n}`}</span><b>${esc(p[0])}</b></div>`:x.p?`<div class="part"><span>Finished</span><p class="mu">${x.p.map(q=>esc(q[0])).join(', ')}</p></div>`:''};
const more=x=>{const p=stage(x),[u,n]=x.p?[p[3]&&'https://www.powerpyx.com/'+p[3]+'/','PowerPyx']:SECRETS.includes(x)?['https://sixshore.com/gta-6/guides/easter-eggs/','SixShore']:['https://gtascoop.com/guides/gta-6-random-encounters/','GTA Scoop'];return u?`<a class="ext" href="${u}" target="_blank" rel="noopener">Still stuck? Open ${n}</a>`:''};
const hints=x=>{
  if(x.p&&done(x.id))return'';
  const h=V.hint[x.id]||0,p=stage(x),t=['Give me a hint','Tell me how','Hide the hints'][h];
  return(h>0?`<p>${esc(p&&p[1]||x.h)}</p>`:'')+(h>1?`<ol class="how">${(p?p[2]:x.d).map(l=>`<li>${pad(l)}</li>`).join('')}</ol>${more(x)}`:'')+`<button class="txt" data-act="hint" data-id="${x.id}" aria-label="${t}: ${esc(p?p[0]:x.a)}">${t}</button>`;
};
function person(x){
  const d=done(x.id),k=parts(x);
  return`<article class="per ${d?'off':''}"><div class="h"><div><h3>${esc(x.a)}</h3><span class="tl">${esc(x.b)}</span></div>${x.n?'':`<button class="cb" role="checkbox" aria-checked="${d}" aria-label="${esc(x.a)}, done" data-act="mark" data-id="${x.id}">${box}</button>`}</div>`
  +(x.n?`<div class="chain">${Array.from({length:x.n},(_,j)=>(j?`<i class="${j<k?'on':''}"></i>`:'')+`<button class="${j<k?'on':j===k?'nx':''}" data-act="step" data-id="${x.id}" data-v="${j+1}" aria-pressed="${j<k}" aria-label="${esc(x.a)}, part ${j+1}${j<=k?': '+esc(x.p[j][0]):''}"></button>`).join('')}</div>${partName(x)}`:'')
  +`<div class="tags">${hot(allTags(x))}</div>${hints(x)}</article>`;
}
function strangers(r){
  const[t,l,intro]=PAGES[r],kn=l.filter(known),shut=x=>!V.keep.has(x.id)&&(done(x.id)||gone(x)),open=kn.filter(x=>!shut(x)),old=kn.filter(shut),hid=l.length-kn.length;
  open.sort((a,b)=>(b.end===S.ch)-(a.end===S.ch));
  return top('Strangers & secrets',t)+tabs(r,[['strangers','Chains'],['moments','Moments'],['secrets','Secrets']])+`<p class="pad">${intro}</p>${SURPRISE}`
  +(open.map(person).join('')||'<p class="pad" style="border-top:1px solid var(--ln)">You\'ve found everything here for now.</p>')
  +(old.length?`<details><summary>Finished or gone (${old.length})</summary>${old.map(person).join('')}</details>`:'')
  +`<p class="pad mu" style="border-top:1px solid var(--ln)">${hid?`${hid} more ${hid===1?'turns':'turn'} up in later chapters. `:''}${r==='strangers'?'Tap a stop when you finish that part. The next name shows up when you get there.':''}</p>`;
}
const openIn=k=>PEOPLE.filter(x=>known(x)&&!done(x.id)&&!gone(x)&&(V.night||!x.night)&&(x.r.includes(k)||x.r.includes('any')));
function surprise(){
  const x=V.pick&&IT[V.pick];
  if(V.at&&!x)return top('Surprise me','Nothing left here')+`<div class="pad"><p style="padding-bottom:14px">You've found everyone the guide knows about here. Try after dark, or drive somewhere new.</p>${btn('Pick a place','away')}</div>`;
  if(V.at)return`<div class="found">${FOUNDMAP}<div class="crumb">Surprise me /</div></div><div class="pad" style="padding-top:16px"><h1 tabindex="-1">${esc(x.a)}</h1><p class="tl" style="padding:4px 0 6px;font-size:18px">${esc(x.b)}</p><div class="tags">${hot([...(x.n>1?['Leads somewhere']:[]),...allTags(x)])}</div><div style="display:grid;gap:7px;padding-top:6px;font-size:17px">${x.n>1&&V.hint[x.id]?partName(x):''}${hints(x)}</div><div class="two">${btn(x.n>1?'Did this part':'Found it','found')}${btn('Pick another','another','sl')}</div><button class="txt un" style="color:var(--w);margin-top:6px" data-act="away">I'm somewhere else</button></div>`;
  return top('Surprise me','Where are you?')+`<p class="pad">The guide picks one you haven't done. You only get a clue.</p><div>${REGIONS.map(([k,n])=>{const c=openIn(k).length;return`<button class="reg" data-act="region" data-v="${k}"><i></i><span><b>${n}</b><span class="mu">${c?c+' waiting':'Nothing right now'}</span></span>${GO}</button>`}).join('')}</div><button class="sw" role="switch" aria-checked="${V.night}" data-act="night"><span><b>It's night in the game</b><span class="mu">Adds the ones that only happen after dark.</span></span><i></i></button>`;
}
const pickOne=()=>{const l=openIn(V.at).map(x=>x.id),o=l.length>1?l.filter(i=>i!==V.pick):l;V.pick=o.length?o[Math.floor(Math.random()*o.length)]:''};

// ---- 3 jobs
const JT=[['jobs','How to'],['pays','What pays']];
function jobs(){
  const l=JOBS.filter(j=>j[1]<4||known({ch:j[1]}));if(!l.some(j=>j[0]===V.job))V.job=l[0][0];
  const[,ch,pay,ps,code]=l.find(j=>j[0]===V.job);
  return top('Jobs','Do it clean')+tabs('jobs',JT)+`<div class="jobs" role="group" aria-label="Which job">${l.map(j=>`<button data-act="job" data-v="${j[0]}" aria-pressed="${j[0]===V.job}">${j[0]}</button>`).join('')}</div><div class="pay"><span>${known({ch})?'Open now':'From Chapter '+ch}</span><b>${pay}</b></div>`
  +ps.map(([h,st])=>`<section>${hd(h)}<ol class="steps">${st.map(([a,b])=>`<li><i></i><div><b>${esc(a)}</b><span class="mu">${esc(b)}</span></div></li>`).join('')}</ol></section>`).join('')
  +(V.job==='Jewelry'?`<p class="note"><b>Pawn shops</b> work the same way and open after Coffee Break in Chapter 2. Smash the cases, then rob the back room safe.</p>`:'')
  +(code?`<details style="margin-top:18px"><summary>Show the safe codes</summary><p class="pad" style="padding-top:0">${esc(code)}</p></details>`:'')
  +(V.job==='Bank'||V.job==='Vault'||V.job==='Jewelry'?`<div class="acts" style="padding-top:14px"><a class="btn sl" href="#heat">Lose the cops</a></div>`:'');
}
function pays(){
  const n=S.fin?5:S.ch,p=PAYS[n];
  return top('Jobs','Chapter '+n+' money')+tabs('pays',JT)+`<ul class="earn" style="padding-top:8px">${p.rows.map(([a,b,lo,hi,t])=>`<li><div class="l"><span><b>${esc(a)}</b><span class="mu">${esc(b)}</span></span><b class="m">${t}</b></div><div class="bar"><i style="left:${lo===hi?0:lo/p.max*100}%;right:${100-hi/p.max*100}%"></i></div></li>`).join('')}</ul>`
  +hd('Who buys it')+`<ul>${p.buy.map(b=>line(...b)).join('')}</ul>`+hd('Keep it safe')+`<ul>${n===1?line("Under Jason's floorboards",'Until the Buck Me mission gives you a bank.')+line('Then any ATM','You can only carry $20,000, and you lose it if you die or get busted.'):line('Any ATM, after every job','You can only carry $20,000, and you lose it if you die or get busted.')}${line('Family Savings only goes one way',"Money you put in can't be spent, but it still counts for you.")}</ul><p class="pad mu">Payouts are what players report. They vary with what you find.</p>`;
}

// ---- 4 finds
const FT=[['finds','Best first'],['cars','Cars'],['collect','Collect']];
const find=x=>`<button class="find" role="checkbox" aria-checked="${done(x.id)}" data-act="mark" data-id="${x.id}"><span><b>${esc(x.a)}${x.end&&!done(x.id)&&!LATER.includes(x)?` <em>${gone(x)?'Gone':'Can be missed'}</em>`:''}</b><span class="tl">${esc(x.b)}</span><span class="c">${esc(x.c)}</span></span>${box}</button>${x.x?`<div class="more">${V.hint[x.id]?`<p>${esc(x.x)}</p>`:''}<button class="txt" data-act="code" data-id="${x.id}">${V.hint[x.id]?'Hide the code':'Stuck? Show the code'}</button></div>`:''}`;
const tier=(t,l)=>l.length?`<section><h2 class="tier">${t}</h2>${l.map(find).join('')}</section>`:'';
function finds(){
  const shut=x=>!V.keep.has(x.id)&&(done(x.id)||gone(x)),o=l=>l.filter(x=>known(x)&&!shut(x)),old=[...GUNS,...LASTING,...BUYS].filter(x=>known(x)&&shut(x)),hid=GUNS.filter(x=>!known(x)).length;
  const g=o(GUNS);g.sort((a,b)=>(b.end===S.ch)-(a.end===S.ch));
  return top(S.fin?'After the story':'Chapter '+S.ch,'Worth the trip')+tabs('finds',FT)+`<p class="pad" style="padding-bottom:0">Named guns stay yours for good. Guns taken from enemies do not.</p>`
  +tier('Get these first',g.filter(x=>x.tier===1))+tier('On the way',g.filter(x=>x.tier===2))+tier('Boosts that last',o(LASTING))+tier('Buy in this order',o(BUYS))+tier('Leave it for now',o(LATER))
  +(old.length?`<details style="margin-top:14px"><summary>Got it, or gone (${old.length})</summary>${old.map(find).join('')}</details>`:'')+(hid?`<p class="pad mu">${hid} more special ${hid===1?'gun shows':'guns show'} up in later chapters.</p>`:'');
}
function cars(){
  const l=CARS.filter(known),shut=x=>!V.keep.has(x.id)&&(done(x.id)||gone(x)),o=l.filter(x=>!shut(x)),old=l.filter(shut);
  return top(S.ch>1||S.fin||S.spoil?'Free to take':'From Chapter 2','Cars to keep')+tabs('cars',FT)
  +(l.length?tier('Best ones to keep',o.filter(x=>x.tier===1))+tier('Also good',o.filter(x=>x.tier===2))+(old.length?`<details style="margin-top:14px"><summary>Got it, or gone (${old.length})</summary>${old.map(find).join('')}</details>`:''):`<p class="pad">You can't keep a stolen car until Chapter 2. The best ones appear here when you get there.</p>`)
  +hd('Before you take one')+`<ul>${CARTIPS.map(t=>line(...t)).join('')}</ul><p class="pad mu">Taking the car is free. Keeping it costs the registration fee players report.</p>`;
}
const collect=()=>top('All game','Things to collect')+tabs('collect',FT)+`<p class="pad" style="padding-bottom:0">Nothing here can be missed. You can finish after the story.</p>${COLLECT.map(([id,t])=>counter(id,t)).join('')}<div class="acts" style="padding-top:18px"><a class="btn sl" href="#progress">Everything for 100%</a></div>`;

// ---- 5 progress
const short=n=>n>=1000?n/1000+'k':n;
function counter(id,tip){
  const[,a,need,note,u]=PROG[id],n=val(id),st=u?10000:1,lock=id==='p-story';
  return`<div class="cnt ${n>=need?'full':''}"><div><div class="l"><b>${esc(a)}</b><span class="num">${lock?n:`${u||''}<input style="width:${String(n).length+.6}ch" type="number" inputmode="numeric" min="0" max="${need}" value="${n}" data-prog="${id}" aria-label="${esc(a)}, how many so far">`}/${u?short(need):need}</span></div><div class="bar"><i style="width:${100*n/need}%"></i></div><span class="mu">${esc(tip||(lock?n?'Finished':'Ticks itself when you finish':note))}</span></div><button data-act="less" data-id="${id}" data-v="${st}" aria-label="Less, ${esc(a)}" ${n<=0||lock?'disabled':''}>−</button><button data-act="plus" data-id="${id}" data-v="${st}" aria-label="More, ${esc(a)}" ${n>=need||lock?'disabled':''}>+</button></div>`;
}
const PT=[['crime','Crime'],['progress','Explore'],['discover','Discover']];
function progress(r){
  const f=full();
  return top('To 100%',f+' of 35 done',`<div class="cells" role="img" aria-label="${f} of 35 finished">${Array.from({length:35},(_,i)=>`<i class="${i<f?'on':''}"></i>`).join('')}</div>`)+tabs(r,PT)+HUNDRED[PT.find(t=>t[0]===r)[1]].map(p=>counter(p[0])).join('')+`<p class="pad mu" style="padding-top:16px">Tap a number to type it in. The game's own checklist only appears after the story.</p>`;
}

// ---- 6 how to
const HT=[['heat','Heat'],['buttons','Buttons'],['stats','Stats'],['caricons','Cars'],['phone','Phone']];
const star=(f,s='none',d='')=>svg(`<path d="${ST}" fill="${f}" stroke="${s}" stroke-width="2" ${d}/>`,28);
function heat(){
  const on=HEAT.filter(h=>V.heat[h[0]]);
  return top('How to','Lose the cops')+tabs('heat',HT)+`<div class="heat"><p>Tap the red icons you see under your stars.</p>${HEAT.map(h=>`<button data-act="heat" data-v="${h[0]}" aria-pressed="${!!V.heat[h[0]]}"><i>${svg(HEATIC[h[0]],32)}</i>${h[1]}</button>`).join('')}</div>`
  +hd('Do this')+`<ol class="do"><li><i class="ring"></i><span><b>Get out of the red circle</b><span class="mu">Break their line of sight first.</span></span></li>${on.map(h=>`<li><i>${svg(HEATIC[h[0]],21)}</i><span><b>${h[2]}</b><span class="mu">${h[3]}</span></span></li>`).join('')}${on.length?'':'<li><i class="ring"></i><span><b>Stay hidden until it cools</b><span class="mu">With no icons left, they have nothing to go on.</span></span></li>'}</ol>`
  +hd('What the stars mean')+`<div class="stars">${[[star('#fff'),'White','They see you'],[star('none','#fff'),'Hollow',"They don't know who"],[star('#6b6992','#fff','stroke-dasharray="4 3"'),'Flashing','They lost you'],[star('#e5434f'),'Red','Still searching the area']].map(([s,a,b])=>`<div>${s}<span><b>${a}</b><span class="mu">${b}</span></span></div>`).join('')}</div><p class="pad">You can't shake off six stars. The game tells you when you get there.</p>`;
}
const PADS=()=>`<div class="seg" role="group" aria-label="Controller">${[['ps','PS5'],['xb','Xbox']].map(([v,t])=>`<button data-act="pad" data-v="${v}" aria-pressed="${S.pad===v}">${t}</button>`).join('')}</div>`;
const HTT={buttons:'Use the buttons',stats:'Get stronger',cars:'Read the car icons',phone:'Use the phone'};
const howto=(r,k)=>top('How to',HTT[k])+tabs(r,HT)+(k==='buttons'?PADS():'')+HOWTO[k].map(([a,p,x,d])=>`<div class="key"><div><h3>${esc(a)}</h3><span>${esc(k==='buttons'&&S.pad==='xb'?x:p)}</span></div><p>${esc(d)}</p></div>`).join('')+(k==='stats'?`<div class="acts" style="padding-top:16px"><a class="btn sl" href="#strangers">Go to Strangers</a></div>`:'');

// ---- options and backup
const say=t=>{V.msg=t;draw();$('#msg')?.scrollIntoView({block:'center'})};
const backupText=()=>JSON.stringify({app:'gta6-guide',v:1,saved:new Date().toLocaleDateString('en-CA'),progress:S});
function options(){
  return top('Now','Options')+`<button class="sw" style="margin:0" role="switch" aria-checked="${S.spoil}" data-act="spoil"><span><b>Show spoilers</b><span class="mu">Names, places and items before you reach them.</span></span><i></i></button>`
  +hd('Controller')+PADS().replace('margin','x')+hd('Back up')+`<p class="pad" style="padding-top:4px">Save what you've ticked, or bring it in from another device. Clearing your browser data would erase it.</p><div class="acts">${APP?btn('Back up','backup')+'<label class="btn sl"><input type="file" id="file" accept="application/json,.json,.txt">Restore from file</label>':''}${btn('Copy as text','copy',APP?'sl':'')}</div><div class="pad" style="padding-top:4px"><label for="paste">Or paste copied text</label><textarea class="field" id="paste" rows="3" autocomplete="off" spellcheck="false"></textarea></div><div class="acts" style="padding-top:0">${btn('Read it','paste','sl')}</div>`
  +(V.msg?`<p class="note" id="msg" role="status">${esc(V.msg)}</p>`:'')+(V.pending?`<div class="acts">${btn("Replace what's here",'restore')}${btn('Cancel','cancel','sl')}</div>`:'')
  +hd('Start over')+`<p class="pad" style="padding-top:4px">Goes back to a new game and clears every tick.</p><div class="acts">${btn(V.wipe?'Tap again to clear':'Clear everything','wipe','sl')}</div>`
  +`<footer><details><summary>Sources</summary><ul>${SOURCES.map(s=>`<li>${s[0]}: <a href="${s[2]}">${s[1]}</a></li>`).join('')}</ul></details><p style="padding-top:14px">Checked December 28, 2026. Guides disagree on some places and cutoffs, so treat those as a best guess.</p><p>Unofficial fan guide. Grand Theft Auto VI belongs to Rockstar Games and Take-Two Interactive. Everything you enter stays on this device.</p></footer>`;
}
// A backup is checked field by field, so a damaged or edited file can't break the guide.
function clean(p){
  const o=fresh(),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
  if(int(p.ch,1,5))o.ch=p.ch;
  if(p.pad==='xb')o.pad='xb';
  o.spoil=p.spoil===true;o.fin=p.fin===true;
  for(const x of CHAINS)if(int(p.step?.[x.id],1,x.n))o.step[x.id]=p.step[x.id];
  for(const id of[...Object.keys(IT),...Object.keys(BEFORE)])if(p.on?.[id])o.on[id]=1;
  oldPlays(p);for(const m of MISSIONS){if(p.did?.[m.id])o.did[m.id]=1;if(p.aside?.[m.id])o.aside[m.id]=1}
  for(let i=1;i<16;i++){const s=p.slots?.[i];if(s&&typeof s.t==='string')o.slots[i]={t:s.t.slice(0,60),ch:int(s.ch,1,5)?s.ch:0}}
  if(p.hold&&MISSIONS.some(m=>m.s?.[0]===p.hold.id))o.hold={id:p.hold.id,slot:int(p.hold.slot,0,15)?p.hold.slot:0};
  for(const id in PROG)if(int(p.prog?.[id],1,PROG[id][2]))o.prog[id]=p.prog[id];
  return o;
}
function read(text){
  V.pending=null;
  try{const o=JSON.parse(text);if(o.app!=='gta6-guide'||!o.progress)throw 0;
    const p=V.pending=clean(o.progress);say(`Found a backup${/^\d{4}-\d\d-\d\d$/.test(o.saved)?' from '+o.saved:''}: ${p.fin?'story finished':'Chapter '+p.ch}, ${many(Object.keys(p.on).length+Object.keys(p.step).length+Object.keys(p.did).length,'ticked item')}, ${many(Object.keys(p.slots).length,'save slot')}.`);
  }catch(e){say("That isn't a backup from this guide.")}
}

// ---- pages
const ROUTES={now,missions,saves,catchup,surprise,jobs,pays,finds,cars,collect,heat,options,strangers:()=>strangers('strangers'),moments:()=>strangers('moments'),secrets:()=>strangers('secrets'),crime:()=>progress('crime'),progress:()=>progress('progress'),discover:()=>progress('discover'),buttons:()=>howto('buttons','buttons'),stats:()=>howto('stats','stats'),caricons:()=>howto('caricons','cars'),phone:()=>howto('phone','phone')};
const HOME={now:'now',missions:'now',saves:'now',catchup:'now',options:'now',strangers:'strangers',moments:'strangers',secrets:'strangers',surprise:'strangers',jobs:'jobs',pays:'jobs',finds:'finds',cars:'finds',collect:'finds',crime:'progress',progress:'progress',discover:'progress'};
const route=()=>{const h=location.hash.slice(1);return Object.hasOwn(ROUTES,h)?h:'now'};
let last='';
function draw(){
  const r=route(),el=document.activeElement,key=el&&view.contains(el)?JSON.stringify(el.dataset):'',moved=r!==last,open=[...view.querySelectorAll('details')].map(d=>d.open);
  view.innerHTML=ROUTES[r]();
  $('nav div').innerHTML=NAV.map(([n,h,i])=>`<a href="#${h}" ${(HOME[r]||'heat')===h?'aria-current="page"':''}>${svg(i)}${n}</a>`).join('');
  if(moved){last=r;scrollTo(0,0)}
  else{
    view.querySelectorAll('details').forEach((d,i)=>{if(open[i])d.open=true});
    if(key&&key!=='{}')[...view.querySelectorAll('[data-act],[data-prog]')].find(e=>JSON.stringify(e.dataset)===key)?.focus({preventScroll:true});
  }
}
const go=h=>{if(route()===h)draw();else location.hash=h};
const up=()=>{save();draw();scrollTo(0,0);view.querySelector('h1')?.focus({preventScroll:true})};
const dropHold=()=>{S.hold=null};
const moved=()=>{V.info=0;V.slot='';if(S.hold&&S.hold.id!==cur()?.s?.[0])dropHold()};
const ACT={
  tip(){try{localStorage.setItem(TIP,'1')}catch(e){}},
  see(d){V.see=+d.v===S.ch&&!S.fin?0:+d.v},
  here(d){V.cu=+d.v;V.see=0;go('catchup');return 1},
  mark(d){V.keep.add(d.id);mark(d.id,!done(d.id))},
  step(d){V.keep.add(d.id);const x=IT[d.id],k=parts(x),j=+d.v;const n=j<=k?j-1:j;if(n)S.step[d.id]=n;else delete S.step[d.id];delete V.hint[d.id]},
  hint(d){V.hint[d.id]=((V.hint[d.id]||0)+1)%3},
  code(d){V.hint[d.id]=V.hint[d.id]?0:1},
  saved(){V.slot=cur().s[0]},
  slot(d){const m=cur(),n=+d.v;V.slot='';S.hold={id:m.s[0],slot:n};if(n)S.slots[n]={t:'Before '+m.a,ch:m.ch}},
  unhold(){V.slot=S.hold.id;if(S.hold.slot)delete S.slots[S.hold.slot];dropHold()},
  info(){V.info=V.info?0:1},
  steps(){V.info=V.info>1?1:2},
  did(){const m=cur(),l=inCh(S.ch);S.did[m.id]=1;delete S.aside[m.id];moved();if(m===l[l.length-1]){if(S.ch<5)S.ch++;else S.fin=true;V.see=0;V.cu=0;up();return 1}},
  later(){S.aside[cur().id]=1;moved()},
  bring(d){delete S.aside[d.id];moved()},
  undo(){const m=cur(),l=inCh(m.ch),i=l.indexOf(m);moved();
    if(i>0){const p=l[i-1];delete S.did[p.id];delete S.aside[p.id];return}
    S.ch--;V.see=0;V.cu=0;const o=inCh(S.ch);o.forEach(x=>S.did[x.id]=1);delete S.did[o[o.length-1].id];up();return 1},
  jump(d){const l=inCh(S.ch),k=l.indexOf(MS[d.id]);l.forEach((m,i)=>{if(i<k){if(!S.aside[m.id])S.did[m.id]=1}else{delete S.did[m.id];delete S.aside[m.id]}});moved();save();go('now');return 1},
  didone(d){if(S.did[d.id])delete S.did[d.id];else{S.did[d.id]=1;delete S.aside[d.id]}moved()},
  names(){V.names=!V.names},
  clear(d){delete S.slots[d.v];if(S.hold?.slot===+d.v)S.hold.slot=0},
  all(d){const l=group(+d.v,V.cu||S.ch),ok=l.every(x=>done(x[0]));l.forEach(x=>mark(x[0],!ok))},
  arrive(d){const n=+d.v;if(n!==S.ch||S.fin){dropHold();MISSIONS.forEach(m=>{if(m.ch>=n){delete S.did[m.id];delete S.aside[m.id]}})}V.info=0;V.names=false;S.ch=n;S.fin=false;V.see=0;V.cu=0;save();go('now');return 1},
  region(d){V.at=d.v;V.pick='';pickOne();up();return 1},
  night(){V.night=!V.night},
  found(){const x=IT[V.pick];if(x.n)S.step[x.id]=parts(x)+1;else mark(x.id,true);delete V.hint[x.id];pickOne();up();return 1},
  another(){pickOne();up();return 1},
  away(){V.at='';V.pick='';up();return 1},
  job(d){V.job=d.v},
  less(d){S.prog[d.id]=Math.max(0,val(d.id)-d.v)},
  plus(d){S.prog[d.id]=Math.min(PROG[d.id][2],val(d.id)+ +d.v)},
  heat(d){V.heat[d.v]=!V.heat[d.v]},
  pad(d){S.pad=d.v},
  spoil(){S.spoil=!S.spoil},
  async backup(){
    const name='gta6-guide-backup.json',f=new File([backupText()],name,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}say('Backup saved.')}
    catch(e){say('No file was saved. Try again, or use Copy as text.')}
  },
  async copy(){try{await navigator.clipboard.writeText(backupText());say('Copied. Paste it somewhere safe, or into the guide on another device.')}catch(e){say('Copying was blocked in this view.')}},
  paste(){read($('#paste').value);return 1},
  cancel(){V.pending=null;V.msg=''},
  restore(){Object.assign(S,V.pending);V.pending=null;save();say('Restored.');return 1},
  wipe(){if(!V.wipe){V.wipe=true;return}V.wipe=false;const p=S.pad;Object.assign(S,fresh(),{pad:p});save();say('Cleared. You are back at a new game.');return 1}};
view.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  if(b.dataset.act!=='wipe')V.wipe=false;
  const r=ACT[b.dataset.act](b.dataset);
  if(r instanceof Promise||r===1){save();return}
  save();draw();
});
view.addEventListener('change',async e=>{
  const t=e.target;
  if(t.id==='chapter'){V.cu=+t.value;draw();$('#chapter').focus({preventScroll:true})}
  else if(t.dataset.prog){const n=Math.round(+t.value);S.prog[t.dataset.prog]=Number.isFinite(n)?Math.max(0,Math.min(PROG[t.dataset.prog][2],n)):0;save();draw()}
  else if(t.id==='file'&&t.files[0])read(await t.files[0].text());
});
view.addEventListener('focusin',e=>{if(e.target.dataset?.prog)e.target.select()});
view.addEventListener('submit',e=>{e.preventDefault();const n=+$('#note-slot').value,t=$('#note-text').value.trim()||'Start of Chapter '+S.ch;S.slots[n]={t:t.slice(0,60),ch:0};if(S.hold?.slot===n)S.hold.slot=0;save();draw()});
addEventListener('hashchange',()=>{V.keep=new Set;V.msg='';V.names=false;V.wipe=false;V.see=0;if(route()!=='catchup')V.cu=0;if(route()!=='surprise'){V.at='';V.pick=''}draw();view.querySelector('h1')?.focus({preventScroll:true})});
draw();
}
