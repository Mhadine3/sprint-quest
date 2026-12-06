"use strict";
/* Sprint Quest V3 · moteur du jeu. Les contenus sont dans js/data.js. */
{
/* ---------- Méta ---------- */
const EC=["#8F7EE7","#388BFF","#2ABB7F","#F38A3F","#E2483D","#1D9AAA"];
M.forEach((m,i)=>{m.c=EC[i];m.key="EPIC-"+(i+1)});
Q.forEach((q,i)=>{const sc=q.type==="order"||(q.ch&&q.ch.some(c=>c[2]));q.id="q"+i;q.key="SQ-"+(i+1);q.k=q.k||K[i]||q.t;q.pts=q.type==="order"||q.al?5:sc?3:2;q.ty=q.al?"inc":sc?"story":"task";q.pr=q.al?"hi":q.cp?"med":"high"});
const QM=Object.fromEntries(Q.map(q=>[q.id,q])),EM=Object.fromEntries(M.map(m=>[m.id,m]));
const byM=id=>Q.filter(q=>q.m===id).map(q=>q.id);
const DIAG=M.map(m=>(Q.find(q=>q.m===m.id&&q.ty==="task")||Q.find(q=>q.m===m.id&&q.type!=="order")).id);
const TN={story:"Story",task:"Tâche",inc:"Incident"},PN={hi:"Très haute",high:"Haute",med:"Moyenne"};
const LV=[[0,"Stagiaire agile"],[400,"Developer junior"],[1000,"Developer"],[1800,"Developer senior"],[2800,"Scrum Master"],[4000,"Product Owner"],[5500,"Coach agile"]];
const lvl=x=>{let i=0;LV.forEach((l,j)=>{if(x>=l[0])i=j});return i};
/* ---------- Icônes ---------- */
const I={
 home:'<svg viewBox="0 0 24 24"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zm16 0h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z"/></svg>',
 board:'<svg viewBox="0 0 24 24"><path d="M4 3h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm6 0h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm6 0h4a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/></svg>',
 list:'<svg viewBox="0 0 24 24"><path d="M4 5h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zm-4 6h2v2H4zm4 0h12v2H8z"/></svg>',
 lab:'<svg viewBox="0 0 24 24"><path d="M9 2h6v2h-1v5.3l5.6 9.2A2 2 0 0 1 17.9 21H6.1a2 2 0 0 1-1.7-2.5L10 9.3V4H9zm2.8 9-2.4 4h5.2l-2.4-4z"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M4 20h16v2H2V3h2zm2-3V10h3v7zm5 0V6h3v11zm5 0v-5h3v5z"/></svg>',
 cert:'<svg viewBox="0 0 24 24"><path d="M4 3h16v12H13l-1 1-1-1H4zm4 4v2h8V7zm0 4v2h5v-2zm4 6 2 5 1.5-2 2.5.5-2-4.5zm-2 0-2 4.5 2.5-.5L10 22z"/></svg>',
 user:'<svg viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.5-4-6-9-6z"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6.5 0 2 1 3.5 2.5 3.5C11 8 11 5 12 2z"/></svg>',
 search:'<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>',
 chev:'<svg viewBox="0 0 24 24"><path d="m7 9 5 5 5-5 1.4 1.4L12 16.8l-6.4-6.4z"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="m9 16.2-4.2-4.2-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
 loop:'<svg viewBox="0 0 24 24"><path d="M12 4V1L7 5.5 12 10V6a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>',
 trophy:'<svg viewBox="0 0 24 24"><path d="M7 3h10v2h4v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 15.9V18h4v3H7v-3h4v-2.1A5 5 0 0 1 7.3 12H7a4 4 0 0 1-4-4V5h4zm0 4H5v1a2 2 0 0 0 2 2zm10 0v3a2 2 0 0 0 2-2V7z"/></svg>',
 eye:'<svg viewBox="0 0 24 24"><path d="M12 5c5 0 9 4 10 7-1 3-5 7-10 7S3 15 2 12c1-3 5-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',
 dice:'<svg viewBox="0 0 24 24"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
 sort:'<svg viewBox="0 0 24 24"><path d="M3 4h8v7H3zm10 0h8v7h-8zM3 13h8v7H3zm10 0h8v7h-8z"/></svg>',
 glass:'<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm-1 4v4H7v2h2v0h2v-2h0V7z"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M5 3h2v1h11l-2 4 2 4H7v9H5z"/></svg>',
 dl:'<svg viewBox="0 0 24 24"><path d="M11 3h2v9l3-3 1.4 1.4L12 15.8l-5.4-5.4L8 9l3 3zM4 18h16v2H4z"/></svg>'
};
const EG=['<svg viewBox="0 0 24 24"><path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zm16 0h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z"/></svg>','<svg viewBox="0 0 24 24"><path d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 13c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5zm8 0c-.6 0-1.2 0-1.7.2 1.6 1.1 2.7 2.7 2.7 4.8v2h6v-2c0-3-3-5-7-5z"/></svg>','<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.4 5H22l-3.5 4L15 9h2.2A6 6 0 0 0 6 12H4a8 8 0 0 1 8-8zm-6.5 7L9 15H6.8A6 6 0 0 0 18 12h2a8 8 0 0 1-15.4 3H2z"/></svg>','<svg viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7zm0 2.3L18.6 8 12 11.7 5.4 8zM5 9.7l6 3.3v6.6l-6-3.3zm8 9.9V13l6-3.3v6.6z"/></svg>','<svg viewBox="0 0 24 24"><path d="M5 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 4v2h3V7zm0 4v6h3v-6zM18 6l3 1v12a2 2 0 0 1-2 2h-2a3 3 0 0 0 1-2z"/></svg>','<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>'];
const tile=(m,big)=>`<span class="etile" style="background:${m.c}">${EG[M.indexOf(m)]}</span>`;
const TYG={story:'<svg viewBox="0 0 12 12"><path d="M3 1.5h6v9L6 8.5 3 10.5z"/></svg>',task:'<svg viewBox="0 0 12 12"><path d="m4.8 8.6-2.4-2.4 1-1 1.4 1.4 3.8-3.8 1 1z"/></svg>',inc:'<svg viewBox="0 0 12 12"><path d="M5.2 2h1.6v5H5.2zm0 6h1.6v1.6H5.2z"/></svg>'};
const ty=t=>`<span class="ty ty-${t}" title="${TN[t]}">${TYG[t]}</span>`;
const pr=p=>`<span class="pr" title="Priorité ${PN[p]}">${p==="med"?'<svg viewBox="0 0 16 16"><path d="M3 5h10v2H3zm0 4h10v2H3z" fill="#E2B203"/></svg>':p==="hi"?'<svg viewBox="0 0 16 16"><path d="M8 2 3 7l1.4 1.4L8 4.8l3.6 3.6L13 7zm0 5-5 5 1.4 1.4L8 9.8l3.6 3.6L13 12z" fill="#E2483D"/></svg>':'<svg viewBox="0 0 16 16"><path d="M8 4 3 9l1.4 1.4L8 6.8l3.6 3.6L13 9z" fill="#F38A3F"/></svg>'}</span>`;
const LZ={todo:"À faire",prog:"En cours",review:"À revoir",done:"Terminé"};
const loz=s=>`<span class="loz ${s}">${LZ[s]}</span>`;
const stars=(n,big)=>`<span class="${big?"bigstars":"stars"}" aria-label="${n} étoile${n>1?"s":""} sur 3">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${big&&i<=n?"pop":""}" style="animation-delay:${i*.18}s"><path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z" fill="${i<=n?"#F5A623":"none"}" stroke="${i<=n?"#F5A623":"currentColor"}" stroke-width="1.6" stroke-linejoin="round" opacity="${i<=n?1:.4}"/></svg>`).join("")}</span>`;
const logo='<svg viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#0C66E4"/><path d="M10 10h5v16h-5zm6 0h5v10h-5zm6 0h4v6h-4z" fill="#fff"/><circle cx="24" cy="25" r="4" fill="#F5841F"/></svg>';
function av(k){const p=P[k];return`<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="36" fill="${p.c}"/><path d="M13 72c2-13 11-19 23-19s21 6 23 19z" fill="#1a1a1f"/><path d="M30 50h12v6H30z" fill="${p.s}"/>${p.l?`<path d="M20 35c0-14 7-21 16-21s16 7 16 21v15H20z" fill="${p.h}"/>`:""}<circle cx="36" cy="34" r="13" fill="${p.s}"/><path d="M23 32c0-10 6-15 13-15s13 5 13 15c-4-5-8-7-13-7s-9 2-13 7z" fill="${p.h}"/><circle cx="31" cy="35" r="1.7" fill="#1a1a1f"/><circle cx="41" cy="35" r="1.7" fill="#1a1a1f"/><path d="M31 40c3 3 7 3 10 0" stroke="#1a1a1f" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>`}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const src=k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`;
const fr=n=>String(n).replace(".",",");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=v=>Math.max(0,Math.min(100,v));
const cm=c=>c>=5?2:c>=3?1.5:1;
const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const dfr=t=>new Date(t).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
/* ---------- Badges ---------- */
const BD=[
 {id:"diag",n:"Point de départ",d:"Termine le diagnostic de départ.",i:"flag",c:"#626F86"},
 {id:"first",n:"Premier ticket",d:"Passe ton premier ticket en Terminé.",i:"check",c:"#22A06B"},
 {id:"read6",n:"Lecteur assidu",d:"Lis les 6 fiches de cours.",i:"book",c:"#1D9AAA"},
 {id:"combo3",n:"En rythme",d:"Enchaîne 3 bonnes réponses.",i:"flame",c:"#F5841F"},
 {id:"combo5",n:"Flow parfait",d:"Enchaîne 5 bonnes réponses.",i:"flame",c:"#E2483D"},
 {id:"fast",n:"Daily éclair",d:"Bonne réponse en moins de 5 secondes.",i:"bolt",c:"#E2B203"},
 {id:"perfect",n:"Sprint sans faute",d:"Termine un sprint à 100 %.",i:"star",c:"#F5A623"},
 {id:"nohint",n:"Autonome",d:"Termine un sprint sans indice.",i:"eye",c:"#1D9AAA"},
 {id:"comeback",n:"Amélioration continue",d:"Corrige un ticket « À revoir ».",i:"loop",c:"#388BFF"},
 {id:"daily",n:"Rituel quotidien",d:"Termine le défi du jour.",i:"bolt",c:"#F38A3F"},
 {id:"tri",n:"Œil de lynx",d:"Obtiens 90 % ou plus à l’atelier tri.",i:"sort",c:"#8F7EE7"},
 {id:"detective",n:"Détective",d:"Obtiens 80/100 ou plus à une enquête.",i:"glass",c:"#AE2E24"},
 {id:"certif",n:"Certifié",d:"Obtiens ton premier certificat.",i:"cert",c:"#0C66E4"},
 {id:"epic",n:"Epic bouclée",d:"Passe tous les tickets d’une epic en Terminé.",i:"list",c:"#8F7EE7"},
 {id:"all",n:"Definition of Done",d:`Passe les ${Q.length} tickets en Terminé.`,i:"trophy",c:"#0C66E4"}
];
const hex=(b,on=true)=>`<span class="hex" style="${on?`background:${b.c}`:""}">${I[b.i]}</span>`;
/* ---------- État ---------- */
const KEY="sprintquest-v3";
const fresh=()=>({name:"",role:"etu",seen:false,diag:null,xp:0,res:{},best:{},badges:[],stats:{ans:0,ok:0,combo:0,fast:null},hist:[],last:null,daily:null,read:{},tri:0,cases:{},certs:{},zen:false,sound:false,demo:false});
const st0=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.res&&d.stats)return Object.assign(fresh(),d)}catch(e){}return fresh()};
let S=st0(),R=null,T=null,C=null,OB=null,view="home",drawer=null,filt={ep:"all",q:"",rev:false},confirmReset=false,openEp={},flashId=null,coursSel=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const app=document.getElementById("app");
function status(id){if(R&&!R.fin&&R.ids.includes(id)&&!R.log.some(l=>l.id===id))return"prog";const r=S.res[id];return r?r.st:"todo"}
const cnt=ids=>{const o={done:0,review:0,todo:0,prog:0,dp:0,tp:0};ids.forEach(id=>{const s=status(id);o[s]++;o.tp+=QM[id].pts;if(s==="done")o.dp+=QM[id].pts});return o};
const seg=c=>{const n=c.done+c.review+c.todo+c.prog||1;return`<span class="seg" title="${c.done} terminés, ${c.review} à revoir, ${c.todo+c.prog} à faire"><i style="width:${c.done/n*100}%;background:var(--green)"></i><i style="width:${c.review/n*100}%;background:var(--red)"></i><i style="width:${c.prog/n*100}%;background:var(--blue)"></i></span>`};
const epicDone=id=>byM(id).every(q=>S.res[q]&&S.res[q].st==="done");
function dailyIds(){let s=[...today()].reduce((a,c)=>(a*31+c.charCodeAt(0))%2147483647,7)||1;const out=[];while(out.length<5){s=s*16807%2147483647;const id=Q[s%Q.length].id;if(!out.includes(id))out.push(id)}return out}
function path(){const role=ROLES.find(r=>r.id===S.role)||ROLES[0];const w=S.diag?M.filter(m=>S.diag[m.id]===false):[];const rest=M.filter(m=>!w.includes(m));rest.sort((a,b)=>(b.id===role.focus)-(a.id===role.focus));return w.concat(rest)}
/* ---------- Son et effets ---------- */
let AC=null;
function beep(kind){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const notes=kind==="ok"?[660,880]:kind==="lvl"?[523,659,784,1046]:[220,180];notes.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==="ko"?"sawtooth":"triangle";o.frequency.value=f;g.gain.setValueAtTime(.0001,AC.currentTime+i*.11);g.gain.exponentialRampToValueAtTime(.12,AC.currentTime+i*.11+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+i*.11+.18);o.connect(g).connect(AC.destination);o.start(AC.currentTime+i*.11);o.stop(AC.currentTime+i*.11+.2)})}catch(e){}}
const cv=document.getElementById("fx");
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const x=cv.getContext&&cv.getContext("2d");if(!x)return;const W=cv.width=innerWidth,H=cv.height=innerHeight;const ps=Array.from({length:150},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.4,vx:(Math.random()-.5)*16,vy:-Math.random()*15-5,r:Math.random()*7+5,c:EC[Math.random()*EC.length|0],a:Math.random()*6,va:(Math.random()-.5)*.3}));let t=0;const f=()=>{x.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=.38;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++t<160)requestAnimationFrame(f);else x.clearRect(0,0,W,H)};f()}
function toast(t,s,b){const box=document.getElementById("toasts");const d=document.createElement("div");d.className="toast";d.innerHTML=`${hex(b||BD[1])}<div><b>${esc(t)}</b><span>${esc(s)}</span></div>`;box.appendChild(d);setTimeout(()=>d.classList.add("out"),3400);setTimeout(()=>d.remove(),3900)}
function unlock(id){if(S.badges.includes(id))return;S.badges.push(id);const b=BD.find(x=>x.id===id);toast("Badge débloqué : "+b.n,b.d,b);if(R&&!R.fin)R.nb.push(id)}
function addXP(n){const ol=lvl(S.xp);S.xp+=n;const nl=lvl(S.xp);if(nl>ol)setTimeout(()=>levelUp(nl),700)}
function checkCerts(){M.forEach(m=>{if(epicDone(m.id)&&!S.certs[m.id]){S.certs[m.id]=Date.now();unlock("certif");toast("Certificat obtenu",m.t,BD.find(b=>b.id==="certif"))}});if(M.every(m=>S.certs[m.id])&&!S.certs.all){S.certs.all=Date.now();unlock("all")}}
const md=document.getElementById("modal");
function modal(h,wide){const cur=md.querySelector(".modal");if(h&&cur){cur.className="modal"+(wide?" wide":"");cur.innerHTML=h}else md.innerHTML=h?`<div class="mback"><div class="modal${wide?" wide":""}" role="dialog" aria-modal="true">${h}</div></div>`:"";const f=md.querySelector("input,button:not([data-closemodal])")||md.querySelector("button");if(f)f.focus()}
function levelUp(i){beep("lvl");modal(`<div class="lvup"><span class="lvn">${i+1}</span><h2>Niveau ${i+1} atteint</h2><p class="mut">Tu es maintenant <b>${LV[i][1]}</b>. Continue à faire avancer tes tickets !</p><div class="acts"><button class="btn pri" data-closemodal>Continuer</button></div></div>`);confetti()}
/* ---------- Onboarding : profil + diagnostic ---------- */
function obView(){const st=OB.step;const dots=`<div class="dots">${[0,1,2].map(i=>`<i class="${i<=st?"on":""}"></i>`).join("")}</div>`;
 if(st===0)return`${dots}<p class="obstep">Étape 1 sur 3</p><div class="crew" style="margin-top:12px">${Object.keys(P).map(k=>av(k)).join("")}</div><h2>Bienvenue dans l’équipe StudyBuddy</h2><p class="mut">Sprint Quest t’apprend Scrum en le vivant : des cours courts, des sprints à jouer, un atelier et des enquêtes. Tout est enregistré dans ton navigateur, sans compte.</p><p class="mut" style="font-size:13px;margin-top:6px">Une création de Mouad, Younes et Salah · ECE Lyon</p><label class="fld" for="oname">Ton pseudo<input id="oname" maxlength="24" autocomplete="nickname" placeholder="Ex. Mouad" value="${esc(S.name)}"></label><p class="fld" style="margin-bottom:0">Ton profil</p><div class="roles">${ROLES.map(r=>`<button class="role ${S.role===r.id?"on":""}" data-role="${r.id}"><b>${r.n}</b><span>${r.d}</span></button>`).join("")}</div><div class="acts"><button class="btn pri" data-ob="1">Continuer</button></div>`;
 if(st===1){const q=QM[DIAG[OB.i]],m=EM[q.m],pick=OB.pick;const order=OB.order||(OB.order=shuffle(q.ch.map((_,i)=>i)));
  return`${dots}<p class="obstep">Étape 2 sur 3 · Diagnostic ${OB.i+1} sur ${DIAG.length}</p><p class="ep" style="--c:${m.c};margin-top:10px"><span class="dot" style="background:${m.c}"></span>${m.n}</p><p class="quote">${q.t}</p><div class="opts">${order.map(ci=>{const c=q.ch[ci];const cls=pick==null?"":c[1]?"good":ci===pick?"bad":"";return`<button class="${cls}" data-dpick="${ci}" ${pick!=null?"disabled":""}>${c[0]}</button>`}).join("")}</div><p class="mut" style="font-size:13px">Pas de note : ce diagnostic sert seulement à construire ton parcours.</p><div class="acts">${pick!=null?`<button class="btn pri" data-dnext>${OB.i+1<DIAG.length?"Question suivante":"Voir mon parcours"}</button>`:""}<button class="btn sub" data-dskip>Passer le diagnostic</button></div>`}
 const ok=M.filter(m=>S.diag&&S.diag[m.id]).length;
 return`${dots}<p class="obstep">Étape 3 sur 3</p><h2>Ton parcours est prêt</h2><p class="mut">${S.diag?`Diagnostic : ${ok} bonne${ok>1?"s":""} réponse${ok>1?"s":""} sur ${M.length}. On commence par les notions à consolider.`:"Sans diagnostic, on suit l’ordre conseillé pour ton profil."}</p><ol>${path().map(m=>`<li><b>${m.t}</b>${S.diag&&S.diag[m.id]===false?' <span class="loz review">À consolider</span>':""}</li>`).join("")}</ol><div class="acts"><button class="btn pri" data-obend>C’est parti</button></div>`}
const obRender=()=>modal(obView(),true);
function onboarding(){OB={step:0,i:0,pick:null,order:null,ans:{}};obRender()}
/* ---------- Coquille ---------- */
const NAV=[["home","Accueil",I.home],["cours","Cours",I.book],["board","Tableau",I.board],["backlog","Backlog",I.list],["labo","Labo",I.lab],["reports","Rapports",I.chart],["certifs","Certificats",I.cert],["profile","Profil et badges",I.user]];
const curNav=()=>view==="play"||view==="review"?"board":view==="tri"||view==="case"?"labo":view;
function side(){const dd=S.daily===today(),li=lvl(S.xp);
 return`<aside class="side"><div class="proj">${logo}<div><b>Sprint Quest</b><span>Projet Scrum · B3</span></div></div><p class="sl">Apprendre et jouer</p>${NAV.map(n=>`<button class="nav ${curNav()===n[0]?"on":""}" data-nav="${n[0]}">${n[2]}<span>${n[1]}</span></button>`).join("")}
 <div class="dcard">${I.bolt}<b>Défi du jour</b><span>${dd?"Relevé ! Reviens demain pour un nouveau tirage.":"5 tickets tirés au hasard parmi tout le projet."}</span><button class="btn pri sm" data-daily>${dd?"Rejouer":"Relever le défi"}</button></div>
 <div class="lcard"><b>${esc(S.name||"Joueur")}</b><span class="mut">Niveau ${li+1} · ${LV[li][1]}</span><span class="mut" style="margin-top:6px">Une création de Mouad, Younes et Salah</span></div></aside>`}
function topbar(){const li=lvl(S.xp),a=LV[li][0],b=LV[li+1]?LV[li+1][0]:a,p=b>a?(S.xp-a)/(b-a)*100:100;
 return`<header class="tb">${view==="board"||view==="backlog"?`<label class="search">${I.search}<input id="q" type="search" placeholder="Rechercher un ticket" value="${esc(filt.q)}" aria-label="Rechercher un ticket"></label>`:""}<span class="sp"></span>${S.zen?`<span class="zen">Mode zen</span>`:""}<button class="ib" data-sound aria-label="${S.sound?"Couper le son":"Activer le son"}" title="${S.sound?"Son activé":"Son coupé"}">${S.sound?'<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zm13 3a4 4 0 0 0-2-3.5v7a4 4 0 0 0 2-3.5zm-2-8v2a6 6 0 0 1 0 12v2a8 8 0 0 0 0-16z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zm13.6 0L15 10.6 16.4 12 15 13.4l1.6 1.6 1.4-1.4 1.4 1.4 1.6-1.6-1.4-1.4 1.4-1.4L19.4 9 18 10.4z"/></svg>'}</button><span class="streak ${R&&!R.fin&&R.combo>=3?"hot":""}" title="Record de combo">${I.flame}${S.stats.combo}</span><button class="lvpill" data-nav="profile" aria-label="Profil, niveau ${li+1}"><span class="lvn">${li+1}</span><span class="lvt"><b>${LV[li][1]}</b><span class="xb"><i style="width:${p}%"></i></span></span><span class="xpn">${S.xp} XP</span></button></header>`}
function tabs(){const t=[["home","Accueil",I.home],["cours","Cours",I.book],["board","Tableau",I.board],["labo","Labo",I.lab],["profile","Profil",I.user]];return`<nav class="tabs">${t.map(x=>`<button class="tab ${curNav()===x[0]?"on":""}" data-nav="${x[0]}">${x[2]}<span>${x[1]}</span></button>`).join("")}</nav>`}
const resumeBanner=()=>R&&!R.fin&&view!=="play"?`<div class="banner">${I.play.replace("<svg",'<svg style="width:20px;height:20px;fill:var(--blue)"')}<b>Sprint en cours : ${esc(R.label)} (ticket ${R.i+1} sur ${R.ids.length})</b><button class="btn pri sm" data-resume>Reprendre</button><button class="btn sub sm" data-abandon>Abandonner</button></div>`:"";
const demoBanner=()=>S.demo?`<div class="demo"><b>Mode démo jury : profil fictif pré-rempli pour montrer toutes les fonctions.</b><button class="btn sm" data-demoexit>Quitter la démo</button></div>`:"";
/* ---------- Accueil ---------- */
function hero(){const li=lvl(S.xp),a=LV[li][0],b=LV[li+1]?LV[li+1][0]:a,p=b>a?(S.xp-a)/(b-a)*100:100,all=cnt(Q.map(q=>q.id));const nx=nextStep();
 return`<section class="hero"><div class="hl"><span class="lvn">${li+1}</span><div><p class="hk">Salut ${esc(S.name||"recrue")} !</p><h1>${LV[li][1]}</h1><div class="hxp"><i style="width:${p}%"></i></div><p class="hs">${S.xp} XP${LV[li+1]?` · encore ${b-S.xp} XP pour devenir ${LV[li+1][1]}`:" · niveau maximum"}</p></div></div>
 <div class="hst"><div><b>${all.done}/${Q.length}</b><span>tickets terminés</span></div><div><b>×${S.stats.combo}</b><span>record de combo</span></div><div><b>${S.badges.length}/${BD.length}</b><span>badges</span></div></div>
 <div class="hcta"><span>${nx.s}</span><b>${nx.t}</b><button class="btn pri" ${nx.a}>${I.play} ${nx.b}</button></div></section>`}
function nextStep(){for(const m of path()){if(!S.read[m.id])return{t:m.t,s:"Prochaine étape · fiche de cours",b:"Lire la fiche",a:`data-readgo="${m.id}"`};if(!epicDone(m.id))return{t:m.t,s:"Prochaine étape · sprint",b:"Lancer le sprint",a:`data-start="${m.id}"`}}return{t:"Tout est terminé, bravo !",s:"Projet bouclé",b:"Défi du jour",a:"data-daily"}}
function home(){const p=path();
 return`${demoBanner()}${resumeBanner()}<p class="crumb">Sprint Quest / Accueil</p>${hero()}
 <h2 class="h2" style="margin-top:0">Ton parcours</h2><div class="path">${p.map((m,i)=>{const c=cnt(byM(m.id)),pc=Math.round(c.done/byM(m.id).length*100);const rd=S.read[m.id],dn=epicDone(m.id);
  return`<div class="prow">${tile(m)}<div><span class="pnum">Étape ${i+1} · ${m.key}${S.diag&&S.diag[m.id]===false?" · à consolider":""}</span><h3>${m.t}</h3><div class="steps"><span class="st ${rd?"ok":"rec"}">${rd?I.check:I.book} Fiche ${rd?"lue":"à lire"}</span><span class="st ${dn?"ok":c.done?"rec":""}">${dn?I.check:I.board} Sprint ${pc} %${S.best[m.id]?" · "+S.best[m.id]+"/3 étoiles":""}</span><span class="st ${S.certs[m.id]?"ok":""}">${I.cert} Certificat ${S.certs[m.id]?"obtenu":"verrouillé"}</span></div></div>${!rd?`<button class="btn sub" data-readgo="${m.id}">Lire la fiche</button>`:`<button class="btn ${dn?"sub":"pri"}" data-start="${m.id}">${dn?"Rejouer":c.done||c.review?"Continuer":"Lancer le sprint"}</button>`}</div>`}).join("")}</div>
 <h2 class="h2">Envie de varier ?</h2><div class="qa">${[["data-daily",I.bolt,"Défi du jour",S.daily===today()?"Relevé aujourd’hui":"5 tickets au hasard","#F38A3F"],["data-random",I.dice,"Sprint aléatoire","10 tickets de tout le projet","#388BFF"],["data-trigo",I.sort,"Atelier tri","Scrum Guide ou pratique ?","#8F7EE7"],["data-nav=\"labo\"",I.glass,"Enquêtes","Trouve pourquoi un Sprint a raté","#AE2E24"]].map(x=>`<button class="qcard" ${x[0]}><span class="etile" style="background:${x[4]}">${x[1]}</span><b>${x[2]}</b><span>${x[3]}</span></button>`).join("")}</div>`}
/* ---------- Cours ---------- */
function cours(){const m=EM[coursSel]||path()[0];coursSel=m.id;const c=COURS[m.id];
 return`<div class="ph"><div><p class="crumb">Sprint Quest / Cours</p><h1>Cours</h1></div><p class="mut" style="max-width:48ch">Une fiche par notion : l’essentiel, le piège classique et un exemple. Lis-la, puis joue le sprint.</p></div>
 <div class="cours"><nav class="ctoc" aria-label="Fiches">${M.map(x=>`<button class="ctab ${x.id===m.id?"on":""}" data-cours="${x.id}">${tile(x)}<span>${x.t}</span>${S.read[x.id]?`<span class="ck" title="Fiche lue">${I.check}</span>`:""}</button>`).join("")}</nav>
 <article class="sheet"><span class="ek">${m.key} · ${m.n}${S.read[m.id]?" · "+loz("done"):""}</span><h2 style="font-size:clamp(26px,3vw,34px);font-weight:800;margin-top:8px">${m.t}</h2><p class="lead">${c.intro}</p>
 <ul class="kp">${c.pts.map(p=>`<li>${p}</li>`).join("")}</ul>
 <div class="box trap"><b>Piège classique</b>${c.piege}</div><div class="box ex"><b>Exemple StudyBuddy</b>${c.fil}</div>
 <p class="mut" style="font-size:13.5px">Sources : ${c.src.map(src).join(" · ")}${m.id==="m5"?" (pratiques hors Scrum Guide)":""}</p>
 <div class="acts">${S.read[m.id]?"":`<button class="btn" data-read="${m.id}">${I.check} J’ai lu la fiche (+20 XP)</button>`}<button class="btn pri" data-start="${m.id}">${I.play} Lancer le sprint</button></div></article></div>`}
/* ---------- Tableau, backlog ---------- */
function card(q){return`<button class="card${flashId===q.id?" flash":""}" data-open="${q.id}"><span class="sum">${q.k}</span><span><span class="ep" style="--c:${EM[q.m].c}"><span class="dot" style="background:${EM[q.m].c}"></span>${EM[q.m].n}</span></span><span class="cb">${ty(q.ty)}<span class="key">${q.key}</span><span class="sp"></span><span class="pts" title="Story points">${q.pts}</span>${pr(q.pr)}<span class="mini" title="${P[q.who].n}">${av(q.who)}</span></span></button>`}
const match=q=>(filt.ep==="all"||q.m===filt.ep)&&(!filt.rev||status(q.id)==="review")&&(!filt.q||(q.k+" "+q.key+" "+q.t).toLowerCase().includes(filt.q.toLowerCase()));
function ecard(m){const ids=byM(m.id),c=cnt(ids),pc=Math.round(c.done/ids.length*100);return`<div class="ecard"><div class="eh">${tile(m)}<span class="ering" style="--p:${pc};--c:${m.c}" title="${pc} % terminé"><span>${pc}%</span></span></div><span class="ek">${m.key}${stars(S.best[m.id]||0)}</span><h3>${m.t}</h3><p>${m.s}</p><div class="ef"><span>${c.done}/${ids.length} terminés · ${c.tp} pts</span><button class="btn ${c.done===ids.length?"sub":"pri"} sm" data-start="${m.id}">${c.done===ids.length?"Rejouer":c.done||c.review?"Continuer":"Démarrer"}</button></div></div>`}
function board(){const list=Q.filter(match),rv=Q.filter(q=>status(q.id)==="review").length;const C2=[["todo","À faire"],["prog","En cours"],["review","À revoir"],["done","Terminé"]];
 return`${demoBanner()}${resumeBanner()}<div class="ph"><div><p class="crumb">Projets / Sprint Quest</p><h1>Tableau du projet</h1></div><div class="phr">${rv?`<button class="btn" data-errors>${I.loop} Rejouer les ${rv} tickets à revoir</button>`:""}<button class="btn sub" data-random>${I.dice} Sprint aléatoire</button></div></div>
 <div class="estrip">${M.map(ecard).join("")}</div>
 <div class="filters" role="group" aria-label="Filtres"><button class="fchip ${filt.ep==="all"?"on":""}" data-ep="all">Toutes les epics</button>${M.map(m=>`<button class="fchip ${filt.ep===m.id?"on":""}" data-ep="${m.id}"><span class="dot" style="background:${m.c}"></span>${m.n}</button>`).join("")}<button class="fchip ${filt.rev?"on":""}" data-rev>À revoir seulement</button></div>
 <div class="cols">${C2.map(([s,l])=>{const it=list.filter(q=>status(q.id)===s);return`<section class="bcol"><h3><i class="sdot" style="background:${{todo:"var(--mut)",prog:"var(--blue)",review:"var(--red)",done:"var(--green)"}[s]}"></i>${l} <span>${it.length}</span></h3><div class="bl">${it.map(card).join("")||`<p class="empty">${s==="prog"?"Démarre un sprint pour voir ses tickets ici.":"Aucun ticket"}</p>`}</div></section>`}).join("")}</div>`}
function backlog(){return`${resumeBanner()}<div class="ph"><div><p class="crumb">Projets / Sprint Quest</p><h1>Backlog</h1></div><p class="mut" style="max-width:46ch">Chaque epic regroupe une notion du module. Ouvre un ticket pour voir sa description et sa correction.</p></div>
 ${M.map(m=>{const qs=byM(m.id).map(i=>QM[i]).filter(match),c=cnt(byM(m.id)),o=openEp[m.id]!==false;return`<section class="bsec"><div class="bsh"><button class="chev ${o?"o":""}" data-tog="${m.id}" aria-label="Replier ou déplier ${m.t}" aria-expanded="${o}">${I.chev}</button><span class="dot" style="background:${m.c}"></span><b>${m.t}</b><span class="mut" style="font-size:13px">${m.key} · ${byM(m.id).length} tickets</span><span class="sp"></span>${seg(c)}<span class="pts" title="Points terminés sur total">${c.dp}/${c.tp}</span><button class="btn pri sm" data-start="${m.id}">Démarrer le sprint</button></div>${o?(qs.map(q=>`<button class="brow" data-open="${q.id}">${ty(q.ty)}<span class="key">${q.key}</span><span class="rs">${q.k}</span>${loz(status(q.id))}<span class="pts">${q.pts}</span>${pr(q.pr)}<span class="mini">${av(q.who)}</span></button>`).join("")||`<p class="empty" style="margin:10px">Aucun ticket ne correspond au filtre.</p>`):""}</section>`}).join("")}`}
/* ---------- Labo ---------- */
function labo(){const c1=S.cases.c1||{},c2=S.cases.c2||{},rv=Q.filter(q=>status(q.id)==="review").length;
 return`<div class="ph"><div><p class="crumb">Sprint Quest / Labo</p><h1>Labo</h1></div><p class="mut" style="max-width:50ch">D’autres façons de s’entraîner : trier les notions, enquêter sur des Sprints ratés, réviser au hasard.</p></div>
 <div class="two"><div class="hcard"><div class="eh">${`<span class="etile" style="background:#8F7EE7">${I.sort}</span>`}<span class="pts" style="margin-left:auto">Record ${S.tri} %</span></div><h3 style="margin:12px 0 6px;font-size:20px">Atelier tri</h3><p class="mut">Scrum Guide 2020 ou pratique complémentaire ? 15 notions tirées parmi ${TRI.length}, classe-les à ton rythme puis valide.</p><div class="acts"><button class="btn pri" data-trigo>${I.play} Lancer l’atelier</button></div></div>
 <div class="hcard"><div class="eh"><span class="etile" style="background:#AE2E24">${I.glass}</span></div><h3 style="margin:12px 0 6px;font-size:20px">Enquêtes</h3><p class="mut">Ouvre le dossier d’un Sprint qui a raté, repère les anomalies et nomme la règle enfreinte. Attention aux fausses pistes !</p>
 ${CASES.map((k,i)=>{const r=S.cases[k.id]||{},lock=i>0&&!((S.cases[CASES[i-1].id]||{}).best>=50);return`<div class="set"><div><b>${k.lv} · ${k.t}</b><span>${lock?"Verrouillé : obtiens 50/100 à l’enquête précédente":r.best!=null?"Meilleur score : "+r.best+"/100":"Pas encore jouée"}</span></div><button class="btn ${lock?"sub":"pri"} sm" data-case="${k.id}" ${lock?"disabled":""}>${r.best!=null?"Rejouer":"Enquêter"}</button></div>`}).join("")}</div></div>
 <h2 class="h2">Révisions rapides</h2><div class="qa"><button class="qcard" data-daily><span class="etile" style="background:#F38A3F">${I.bolt}</span><b>Défi du jour</b><span>${S.daily===today()?"Relevé aujourd’hui":"5 tickets, nouveau tirage chaque jour"}</span></button><button class="qcard" data-random><span class="etile" style="background:#388BFF">${I.dice}</span><b>Sprint aléatoire</b><span>10 tickets tirés dans tout le projet</span></button><button class="qcard" data-errors ${rv?"":"disabled"}><span class="etile" style="background:#E2483D">${I.loop}</span><b>Tickets à revoir</b><span>${rv?rv+" ticket"+(rv>1?"s":"")+" à corriger":"Aucun pour l’instant"}</span></button></div>`}
/* ---------- Atelier tri ---------- */
function triStart(){T={ids:shuffle(TRI.map((_,i)=>i)).slice(0,15),i:0,ans:{},done:false};view="tri";render();scrollTo(0,0)}
function tri(){const n=T.ids.length,cur=TRI[T.ids[T.i]],a=T.ans[T.i],na=Object.keys(T.ans).length;
 if(T.done){const ok=T.ids.filter((id,i)=>T.ans[i]===TRI[id][1]).length,p=Math.round(ok/n*100);
  return`<div class="ph"><div><p class="crumb">Labo / Atelier tri</p><h1>Résultat : ${ok}/${n}</h1></div><div class="phr"><button class="btn pri" data-trigo>${I.loop} Nouveau tirage</button><button class="btn sub" data-nav="labo">Retour au labo</button></div></div>
  <div class="hcard" style="margin-bottom:16px"><p class="score">${p} %</p><p class="mut" style="margin-top:6px">${p>=90?"Excellent : tu distingues parfaitement le Scrum Guide des pratiques complémentaires.":p>=60?"Bien. Relis les explications des notions ratées.":"Relis la fiche « Planifier et estimer » et l’epic des artefacts, puis refais un tirage."} +${ok*10} XP</p></div>
  ${T.ids.map((id,i)=>{const x=TRI[id],good=T.ans[i]===x[1];return`<details class="rdet" ${good?"":"open"}><summary><span></span><span class="key">${i+1}</span><span class="rs">${x[0]}</span>${loz(good?"done":"review")}<span class="xpg">${x[1]?"Scrum Guide":"Complémentaire"}</span></summary><div><p>${x[2]}</p></div></details>`}).join("")}`}
 return`<div class="ph"><div><p class="crumb">Labo / Atelier tri</p><h1>Scrum Guide ou pratique ?</h1></div><div class="phr"><span class="mut">${na}/${n} classées</span><button class="btn sub" data-nav="labo">Quitter</button></div></div>
 <div class="tri"><div class="navn">${T.ids.map((_,i)=>`<button class="${T.ans[i]!=null?"a":""} ${i===T.i?"cur":""}" data-tgo="${i}" aria-label="Notion ${i+1}">${i+1}</button>`).join("")}</div>
 <div class="notion"><p class="mut">Notion ${T.i+1} sur ${n}</p><h2>${cur[0]}</h2><div class="bin"><button class="${a===1?"on":""}" data-tans="1">Scrum Guide 2020<span>Touche 1</span></button><button class="${a===0?"on":""}" data-tans="0">Pratique complémentaire<span>Touche 2</span></button></div></div>
 <div class="acts"><button class="btn sub" data-tprev ${T.i?"":"disabled"}>← Précédente</button><button class="btn sub" data-tnext ${T.i<n-1?"":"disabled"}>Suivante →</button><span class="sp"></span><button class="btn pri" data-tval ${na===n?"":"disabled"}>${I.check} Valider mes réponses</button></div><p class="mut" style="font-size:13px;margin-top:12px">Clavier : 1 ou 2 pour classer, flèches pour naviguer.</p></div>`}
function triVal(){T.done=true;const ok=T.ids.filter((id,i)=>T.ans[i]===TRI[id][1]).length,p=Math.round(ok/T.ids.length*100);S.tri=Math.max(S.tri,p);addXP(ok*10);if(p>=90)unlock("tri");beep(p>=60?"ok":"ko");if(p>=90)confetti();save();render();scrollTo(0,0)}
/* ---------- Enquête ---------- */
function caseStart(id){C={id,p:0,ans:{},open:null,closed:false};view="case";render();scrollTo(0,0)}
const cs=()=>CASES.find(c=>c.id===C.id);
const lines=k=>k.pieces.flatMap((p,pi)=>p.lines.map((l,li)=>({...l,key:pi+"-"+li})));
function caseScore(){const k=cs(),L=lines(k);let pts=0,max=0,found=0,fp=0;L.forEach(l=>{const anom=l.a!==3;max+=anom?15:5;const a=C.ans[l.key];if(a==null)return;if(anom){if(a===l.a){pts+=15;found++}else if(a!==3)pts+=5}else{if(a===3)pts+=5;else{pts-=10;fp++}}});return{score:Math.max(0,Math.round(pts/max*100)),found,nA:L.filter(l=>l.a!==3).length,fp}}
function caseV(){const k=cs(),pc=k.pieces[C.p],sc=caseScore(),L=lines(k);
 if(C.closed){return`<div class="ph"><div><p class="crumb">Labo / Enquêtes / ${k.t}</p><h1>Rapport d’enquête</h1></div><div class="phr"><button class="btn pri" data-case="${k.id}">${I.loop} Rejouer</button><button class="btn sub" data-nav="labo">Retour au labo</button></div></div>
  <div class="kpis"><div class="kpi"><span>Score</span><b>${sc.score}/100</b><small>${sc.score>=80?"Détective confirmé":sc.score>=50?"Enquête réussie":"Dossier à reprendre"}</small></div><div class="kpi"><span>Anomalies identifiées</span><b>${sc.found}/${sc.nA}</b><small>avec la bonne règle</small></div><div class="kpi"><span>Fausses pistes</span><b>${sc.fp}</b><small>bonnes pratiques accusées à tort</small></div></div>
  <h2 class="h2">Toutes les pièces, corrigées</h2>${L.map(l=>{const a=C.ans[l.key],anom=l.a!==3,ok=a===l.a;return`<details class="rdet" ${ok?"":"open"}><summary><span></span><span class="key">${esc(l.w)}</span><span class="rs">${l.x}</span>${anom?'<span class="loz review">Anomalie</span>':'<span class="loz done">Conforme</span>'}<span class="xpg">${a==null?"Non examiné":ok?"Trouvé":"Raté"}</span></summary><div><p><b>${anom?l.o[l.a]+" : ":""}</b>${l.e}</p><p class="mut" style="font-size:13px;margin-top:6px">Source : ${src(l.s)}</p></div></details>`}).join("")}`}
 return`<div class="ph"><div><p class="crumb">Labo / Enquêtes · ${k.lv}</p><h1>${k.t}</h1></div><div class="phr"><button class="btn sub" data-nav="labo">Quitter</button></div></div>
 <div class="case"><nav class="ptabs" aria-label="Pièces du dossier">${k.pieces.map((p,i)=>{const n=p.lines.filter((_,li)=>C.ans[i+"-"+li]!=null).length;return`<button class="ptab ${i===C.p?"on":""}" data-piece="${i}"><span>${i+1}. ${p.t}</span><span class="pts">${n}/${p.lines.length}</span></button>`}).join("")}</nav>
 <article class="doc"><span class="stamp">Confidentiel</span><h2>${pc.t}</h2><p class="mut">${C.p===0?k.pitch+" ":""}Clique sur chaque passage pour dire s’il est conforme ou s’il cache une anomalie.</p>
 <div class="lines">${pc.lines.map((l,li)=>{const key=C.p+"-"+li,a=C.ans[key];const cls=a==null?"":a===l.a?"ok":"ko";return`<button class="line ${cls}" data-line="${key}" ${a!=null?"disabled":""}><span class="lw">${esc(l.w)}</span><span class="lx">${l.x}</span><span class="mk2">${a==null?"":a===l.a?I.check:I.x}</span></button>`}).join("")}</div>
 <div class="acts">${C.p>0?`<button class="btn sub" data-piece="${C.p-1}">← Pièce précédente</button>`:""}${C.p<k.pieces.length-1?`<button class="btn sub" data-piece="${C.p+1}">Pièce suivante →</button>`:""}</div></article>
 <aside class="cside"><div class="hcard"><span class="mut" style="font-size:13px;font-weight:600">Passages examinés</span><p class="big2">${Object.keys(C.ans).length}/${L.length}</p></div><div class="hcard"><span class="mut" style="font-size:13px;font-weight:600">Score provisoire</span><p class="big2">${sc.score}/100</p><p class="mut" style="font-size:13px">+15 anomalie bien nommée · +5 passage conforme reconnu · −10 fausse piste</p></div><button class="btn pri" data-close-case style="justify-content:center">${I.flag} Clore l’enquête</button></aside></div>`}
function lineModal(key){const k=cs(),[pi,li]=key.split("-").map(Number),l=k.pieces[pi].lines[li],a=C.ans[key];
 modal(`<p class="obstep">${esc(k.pieces[pi].t)} · ${esc(l.w)}</p><p class="quote">${l.x}</p><h3 style="margin-top:16px">Qu’en penses-tu ?</h3><div class="opts">${l.o.map((o,i)=>`<button class="${a==null?"":i===l.a?"good":i===a?"bad":""}" data-lpick="${key}|${i}" ${a!=null?"disabled":""}>${o}</button>`).join("")}</div>${a!=null?`<div class="fbk ${a===l.a?"ok":"ko"}"><h3>${a===l.a?(l.a===3?"Bien vu, rien à signaler.":"Anomalie bien identifiée !"):(l.a===3?"Fausse piste : ce passage est conforme.":a===3?"Raté : c’était une anomalie.":"Anomalie repérée, mais ce n’est pas la bonne règle.")}</h3><p>${l.e}</p><p class="s">Source : ${src(l.s)}</p></div><div class="acts"><button class="btn pri" data-closemodal>Continuer l’enquête</button></div>`:`<div class="acts"><button class="btn sub" data-closemodal>Annuler</button></div>`}`,true)}
function caseClose(){C.closed=true;const sc=caseScore(),r=S.cases[C.id]||{};S.cases[C.id]={best:Math.max(r.best||0,sc.score)};addXP(sc.score*2);if(sc.score>=80){unlock("detective");confetti()}beep(sc.score>=50?"ok":"ko");save();render();scrollTo(0,0)}
/* ---------- Rapports ---------- */
function reports(){const all=cnt(Q.map(q=>q.id)),acc=S.stats.ans?Math.round(S.stats.ok/S.stats.ans*100):0,h=S.hist.slice(-8),mx=Math.max(1,...h.map(x=>x.c));
 return`${demoBanner()}<div class="ph"><div><p class="crumb">Projets / Sprint Quest</p><h1>Rapports</h1></div></div>
 <div class="kpis"><div class="kpi"><span>Tickets terminés</span><b>${all.done}/${Q.length}</b><small>${all.review} à revoir</small></div><div class="kpi"><span>Story points brûlés</span><b>${all.dp}/${all.tp}</b><small>${Math.round(all.dp/all.tp*100)} % du projet</small></div><div class="kpi"><span>Précision</span><b>${acc} %</b><small>${S.stats.ok} bonnes sur ${S.stats.ans}</small></div><div class="kpi"><span>Fiches lues</span><b>${Object.keys(S.read).length}/${M.length}</b><small>Atelier tri : record ${S.tri} %</small></div></div>
 <div class="two"><div class="hcard"><h3>Vélocité des derniers sprints</h3>${h.length?`<div class="vel">${h.map((x,i)=>`<div class="vc" title="${esc(x.l)} : ${x.d} pts terminés sur ${x.c} engagés"><div class="vb"><i style="height:${x.c/mx*100}%;background:var(--sf3)"></i><i style="height:${x.d/mx*100}%;background:var(--green)"></i></div><span>S${S.hist.length-h.length+i+1}</span></div>`).join("")}</div><div class="leg"><span><i style="background:var(--sf3)"></i>Engagé</span><span><i style="background:var(--green)"></i>Terminé</span></div>`:`<p class="empty">Termine un sprint pour voir ta vélocité.</p>`}</div>
 <div class="hcard"><h3>Burndown du dernier sprint${S.last?" : "+esc(S.last.l):""}</h3>${S.last?`<div class="burn tall" data-burn="last"></div><div class="leg"><span><i style="background:var(--mut)"></i>Idéal</span><span><i style="background:var(--blue)"></i>Points restants</span></div>`:`<p class="empty">Aucun sprint terminé pour l’instant.</p>`}</div></div>
 <h2 class="h2">Progression par epic</h2><div class="hcard scroll"><table class="tbl"><thead><tr><th>Epic</th><th>Terminés</th><th>À revoir</th><th>À faire</th><th style="min-width:120px">Progression</th><th>Conseil</th></tr></thead><tbody>${M.map(m=>{const ids=byM(m.id),c=cnt(ids),p=Math.round(c.done/ids.length*100);return`<tr><td><span class="ep" style="--c:${m.c}"><span class="dot" style="background:${m.c}"></span>${m.n}</span></td><td class="n">${c.done}</td><td class="n">${c.review}</td><td class="n">${c.todo+c.prog}</td><td>${seg(c)}<small class="mut">${p} %</small></td><td style="font-size:13.5px">${p>=70?"Notion maîtrisée.":`<button class="link" data-readgo="${m.id}">Relire la fiche</button> · <button class="link" data-train="${m.id}">S’entraîner</button>`}</td></tr>`}).join("")}</tbody></table></div>`}
/* ---------- Certificats ---------- */
function certHTML(id){const m=EM[id],t=S.certs[id];const all=id==="all";return`<div class="cert" style="--c:${all?"#0C66E4":m.c}"><div class="seal">${all?"SQ":m.key.replace("EPIC-","")}</div><p>Sprint Quest · Méthodes Agiles B3</p><h2>Certificat de réussite</h2><p>décerné à</p><p class="nm">${esc(S.name||"Joueur")}</p><p>${all?`pour avoir terminé les ${Q.length} tickets des ${M.length} epics du projet`:`pour avoir terminé tous les tickets de l’epic<br><b>${m.t}</b> (${m.n})`}</p><div class="meta"><span>Délivré le ${dfr(t)}</span><span>Réf. SQ-${(all?"ALL":m.key)}-${String(t).slice(-6)}</span><span>Référentiels : Scrum Guide 2020, Manifeste Agile</span></div>${S.demo?'<p style="margin-top:10px;font-size:12.5px">Certificat de démonstration</p>':""}</div>`}
function certifs(){const n=M.filter(m=>S.certs[m.id]).length;
 return`${demoBanner()}<div class="ph"><div><p class="crumb">Sprint Quest / Certificats</p><h1>Certificats</h1></div><p class="mut" style="max-width:48ch">Passe tous les tickets d’une epic en Terminé pour débloquer son certificat. ${n}/${M.length} obtenus.</p></div>
 <div class="certs">${M.map(m=>{const ok=S.certs[m.id],c=cnt(byM(m.id));return`<div class="ccard ${ok?"":"lock"}"><div class="eh">${tile(m)}<span class="ering" style="--p:${Math.round(c.done/byM(m.id).length*100)};--c:${m.c}"><span>${Math.round(c.done/byM(m.id).length*100)}%</span></span></div><h3>${m.t}</h3><p class="mut" style="font-size:13px">${ok?"Obtenu le "+dfr(ok):`${c.done}/${byM(m.id).length} tickets terminés`}</p>${ok?`<button class="btn pri sm" data-cert="${m.id}">Voir le certificat</button>`:`<button class="btn sub sm" data-start="${m.id}">Continuer l’epic</button>`}</div>`}).join("")}
 <div class="ccard ${S.certs.all?"":"lock"}"><div class="eh"><span class="etile" style="background:#0C66E4">${I.trophy}</span></div><h3>Certificat Sprint Quest</h3><p class="mut" style="font-size:13px">${S.certs.all?"Obtenu le "+dfr(S.certs.all):"Débloque les 6 certificats d’epic."}</p>${S.certs.all?`<button class="btn pri sm" data-cert="all">Voir le certificat</button>`:""}</div></div>`}
/* ---------- Profil ---------- */
function profile(){const li=lvl(S.xp),a=LV[li][0],b=LV[li+1]?LV[li+1][0]:a,p=b>a?(S.xp-a)/(b-a)*100:100;
 return`${demoBanner()}<div class="ph"><div><p class="crumb">Sprint Quest / Profil</p><h1>Profil et badges</h1></div></div>
 <div class="prof"><div style="display:grid;gap:16px"><div class="hcard"><div class="pav"><span class="lvn">${li+1}</span><div><h2 style="font-size:22px">${esc(S.name||"Joueur")}</h2><p class="mut">${(ROLES.find(r=>r.id===S.role)||ROLES[0]).n} · ${LV[li][1]} · ${S.xp} XP</p></div></div><div class="bigxp"><i style="width:${p}%"></i></div><p class="mut" style="font-size:13px">${LV[li+1]?`${b-S.xp} XP avant ${LV[li+1][1]}`:"Niveau maximum atteint"}</p><label class="fld" for="pname">Pseudo<input id="pname" maxlength="24" value="${esc(S.name)}"></label><div class="lvlist">${LV.map((l,i)=>`<div class="${i===li?"on":""}"><span>${i+1}. ${l[1]}</span><span>${l[0]} XP</span></div>`).join("")}</div></div>
 <div class="hcard"><h3>Réglages</h3><div class="set"><div><b>Mode zen</b><span>Pas de chrono ni de bonus vitesse : apprends sans pression.</span></div><button class="sw ${S.zen?"on":""}" data-zen role="switch" aria-checked="${S.zen}" aria-label="Mode zen"></button></div><div class="set"><div><b>Effets sonores</b><span>Petits sons pour les bonnes et mauvaises réponses.</span></div><button class="sw ${S.sound?"on":""}" data-sound role="switch" aria-checked="${S.sound}" aria-label="Effets sonores"></button></div><div class="set"><div><b>Refaire le diagnostic</b><span>Recalcule ton parcours conseillé.</span></div><button class="btn sm" data-rediag>Relancer</button></div></div>
 <div class="hcard"><h3>Sauvegarde</h3><p class="mut" style="font-size:14px">Ta progression reste dans ce navigateur. Exporte-la pour la retrouver sur un autre appareil.</p><div class="acts"><button class="btn sm" data-export>${I.dl} Exporter</button><label class="btn sm" style="cursor:pointer">Importer<input type="file" id="imp" accept="application/json" hidden></label><button class="btn sm" data-copy>Copier les données</button></div></div>
 <div class="hcard"><h3>Démo jury</h3><p class="mut" style="font-size:14px">Charge un profil fictif déjà avancé pour montrer toutes les fonctions en quelques secondes. Ta vraie progression est mise de côté et restaurée à la sortie.</p><div class="acts">${S.demo?`<button class="btn sm" data-demoexit>Quitter la démo</button>`:`<button class="btn pri sm" data-demo>Lancer la démo</button>`}</div></div>
 <div class="hcard panel"><h3>Comment gagner des XP</h3><ul><li>Ticket réussi : 50 XP + 20 XP par story point.</li><li>Combo : ×1,5 dès 3 bonnes réponses d’affilée, ×2 dès 5.</li><li>Vitesse : +40 XP dans le premier tiers du chrono, +20 XP dans le deuxième (hors mode zen).</li><li>Indice : la base est divisée par deux.</li><li>Fiche lue : +20 XP. Atelier tri : +10 XP par bonne réponse. Enquête : 2 XP par point.</li></ul></div>
 <div class="hcard panel"><h3>Sources pédagogiques</h3><ul>${Object.keys(SRC).map(k=>`<li>${src(k)}</li>`).join("")}</ul><p class="mut" style="font-size:13px;margin-top:8px">Les contenus « Pratique complémentaire » ne font pas partie du Scrum Guide.</p></div>
 <div class="hcard"><h3>L’équipe</h3><p>Sprint Quest est une création de <b>Mouad, Younes et Salah</b>, Bachelor 3, ECE Lyon, module Méthodes Agiles 2026-2027.</p></div>
 <button class="btn sub" data-reset>${confirmReset?"Confirmer : effacer toute la progression ?":"Effacer ma progression"}</button></div>
 <div class="hcard"><h3>Badges ${S.badges.length}/${BD.length}</h3><div class="badges">${BD.map(x=>{const on=S.badges.includes(x.id);return`<div class="badge ${on?"on":""}">${hex(x,on)}<b>${x.n}</b><span>${on?x.d:"Verrouillé : "+x.d.charAt(0).toLowerCase()+x.d.slice(1)}</span></div>`}).join("")}</div></div></div>`}
function demoState(){const d=fresh();const t=Date.now();Object.assign(d,{name:"Démo Jury",role:"sm",seen:true,demo:true,xp:2650,tri:87,zen:false,sound:S.sound,stats:{ans:58,ok:44,combo:6,fast:3.2},read:{m1:1,m2:1,m3:1,m4:1},cases:{c1:{best:73}},best:{m1:3,m2:3,m3:2,m4:2,m5:1},daily:null});
 Q.forEach((q,i)=>{if(["m1","m2"].includes(q.m))d.res[q.id]={st:"done"};else if(q.m==="m3"||q.m==="m4")d.res[q.id]={st:i%4===0?"review":"done"};else if(q.m==="m5"&&i%2)d.res[q.id]={st:i%3?"done":"review"}});
 d.certs={m1:t-5*864e5,m2:t-2*864e5};d.badges=["diag","first","combo3","combo5","fast","perfect","nohint","comeback","certif","epic"];d.diag={m1:true,m2:true,m3:false,m4:true,m5:false,m6:false};
 d.hist=[{l:"Le Manifeste",c:14,d:11},{l:"L’équipe Scrum",c:13,d:13},{l:"Défi du jour",c:12,d:9},{l:"Le rythme du Sprint",c:23,d:18},{l:"Artefacts",c:14,d:12},{l:"Planifier et estimer",c:17,d:10}];
 d.last={l:"Planifier et estimer",burn:[17,15,15,12,10,10,7,7],total:17,n:7};return d}
/* ---------- Ticket ouvert ---------- */
function drawerV(){if(!drawer)return"";const q=QM[drawer],s=status(q.id),m=EM[q.m],p=P[q.who],r=S.res[q.id];
 return`<div class="ovl" data-close></div><aside class="drawer" role="dialog" aria-label="Ticket ${q.key}"><div class="dh"><span class="crumb">${m.key} / ${q.key}</span><button class="ib" data-close aria-label="Fermer">${I.x}</button></div><h2>${q.k}</h2><div class="dmeta">${ty(q.ty)} ${TN[q.ty]} ${loz(s)}</div>
 <dl class="dl"><dt>Epic</dt><dd><span class="ep" style="--c:${m.c}"><span class="dot" style="background:${m.c}"></span>${m.t}</span></dd><dt>Story points</dt><dd><span class="pts">${q.pts}</span></dd><dt>Priorité</dt><dd>${pr(q.pr)} ${PN[q.pr]}</dd><dt>Rapporteur</dt><dd><span class="mini">${av(q.who)}</span>${p.n}, ${p.r}</dd><dt>Référentiel</dt><dd>${q.cp?"Pratique complémentaire":"Scrum et Agile"}</dd></dl>
 <h3>Description</h3><p>${q.t}</p>${r?`<h3>Correction</h3><p>${q.x}</p><p class="mut" style="font-size:13px;margin-top:8px">Source : ${src(q.src)}</p>`:`<p class="hint">La correction se débloque quand tu joues ce ticket.</p>`}
 <div class="acts"><button class="btn pri" data-one="${q.id}">${I.play} Jouer ce ticket</button><button class="btn" data-start="${q.m}">Jouer toute l’epic</button></div></aside>`}
/* ---------- Partie ---------- */
function start(ids,label,mid,daily){if(!ids.length){toast("Rien à rejouer","Tous ces tickets sont déjà terminés.",BD[1]);return}
 const total=ids.reduce((a,id)=>a+QM[id].pts,0);
 R={label,mid,daily:!!daily,ids,i:0,g:{v:60,e:60,q:60},dg:null,log:[],hint:false,usedHint:false,done:false,pick:null,sel:[],t0:Date.now(),el:0,combo:0,maxc:0,xp:0,gain:0,brk:null,total,burn:[total],nb:[],fin:false,
  sh:ids.map(id=>{const q=QM[id];return shuffle(q.type==="order"?q.items.map((_,i)=>i):q.ch.map((_,i)=>i))})};
 drawer=null;view="play";render();scrollTo(0,0)}
const lim=q=>q.type==="order"?45:30;
function hud(){const q=QM[R.ids[R.i]],L=[["v","Valeur client","#F38A3F"],["e","Moral de l’équipe","#E774BB"],["q","Qualité","#1D9AAA"]],rem=R.burn[R.burn.length-1];
 return`<aside class="hud"><div class="hcard timer">${S.zen?`<div class="ringw"><svg class="ring" viewBox="0 0 120 120"><circle class="rt" cx="60" cy="60" r="52"/></svg><div class="tc"><b style="font-size:16px">Zen</b></div></div><div><h3 style="margin:0 0 4px">Mode zen</h3><p>Pas de chrono, prends ton temps.</p></div>`:`<div class="ringw"><svg class="ring" viewBox="0 0 120 120"><circle class="rt" cx="60" cy="60" r="52"/><circle id="ring" class="rf" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><div class="tc"><b id="tsec">${lim(q)}</b><span>sec</span></div></div><div><h3 style="margin:0 0 4px">Chrono</h3><p id="tbonus">Bonus vitesse : +40 XP</p></div>`}</div>
 <div class="hcard combo ${R.combo?"on":""} ${R.combo>=3?"hot":""}"><span class="fl">${I.flame}</span><div><b>Combo ×${fr(cm(R.combo))}</b><br><span>${R.combo} bonne${R.combo>1?"s":""} réponse${R.combo>1?"s":""} d’affilée</span></div><div class="cdots">${[1,2,3,4,5].map(i=>`<i class="${R.combo>=i?"on":""}"></i>`).join("")}</div></div>
 <div class="hcard gs"><h3 style="margin:0">Santé du projet</h3>${L.map(([k,l,c])=>{const d=R.dg?R.dg[k]:0;return`<div class="g"><div><span>${l}</span><b>${R.g[k]}${d?`<span class="d ${d>0?"up":"dn"}">${d>0?"+":""}${d}</span>`:""}</b></div><span class="bar"><i style="width:${R.g[k]}%;background:${c}"></i></span></div>`}).join("")}</div>
 <div class="hcard burnc"><h3>Burndown du sprint</h3><div class="burn" data-burn="run"></div><p class="mut" style="font-size:13px">${rem} pts restants sur ${R.total}</p></div>
 <div class="hcard runxp"><span>XP de ce sprint</span><b>+${R.xp}</b></div></aside>`}
function play(){const q=QM[R.ids[R.i]],p=P[q.who],order=R.sh[R.i],last=R.log[R.log.length-1];
 const chips=(q.al?`<span class="chip al">Imprévu</span>`:"")+(q.cp?`<span class="chip cp">Pratique complémentaire</span>`:"");
 let body;
 if(q.type==="order"){const slots=q.items.map((_,i)=>{const v=R.sel[i];const st=R.done?(v===i?" good":" bad"):"";return`<button class="slot${v!=null?" full":""}${st}" data-slot="${i}" ${R.done||v==null?"disabled":""}><span class="k">${i+1}</span>${v!=null?q.items[v]:"Choisis un événement ci-dessous"}</button>`}).join("");
  body=`<div class="slots">${slots}</div>${R.done?`<p class="mut" style="font-size:14px">Ordre correct : ${q.items.join(" → ")}</p>`:`<div class="pool">${order.filter(i=>!R.sel.includes(i)).map(i=>`<button data-pool="${i}">${q.items[i]}</button>`).join("")}</div>${R.sel.length?`<div class="acts">${R.sel.length===q.items.length?`<button class="btn pri" data-check>Valider l’ordre</button>`:""}<button class="btn sub" data-clear>Recommencer</button></div>`:""}`}`}
 else body=`<div class="choices">${order.map((ci,n)=>{const c=q.ch[ci];let cls="";if(R.done)cls=c[1]?" good":ci===R.pick?" bad":" dim";return`<button class="ch${cls}" data-pick="${ci}" ${R.done?"disabled":""}><span class="k">${R.done&&c[1]?I.check.replace("<svg",'<svg style="width:16px;height:16px;fill:#fff"'):n+1}</span><span>${c[0]}${R.done&&(c[1]||ci===R.pick)&&c[3]?`<span class="fb">${c[3]}</span>`:""}</span></button>`}).join("")}</div>`;
 const fb=R.done?`<div class="fbk ${last.ok?"ok":"ko"}" role="status">${last.ok&&R.gain?`<span class="xpf">+${R.gain} XP</span>`:""}<h3>${last.ok?"Bonne réponse !":"Pas tout à fait."} ${q.key} passe en ${loz(last.ok?"done":"review")}</h3>${R.brk?`<p class="brk">Base ${R.brk.base} · Combo ×${fr(R.brk.mult)}${S.zen?"":` · Vitesse +${R.brk.sp}`} · Répondu en ${fr(R.el.toFixed(1))} s</p>`:""}<p>${q.x}</p><p class="s">Source : ${src(q.src)} · <button class="link" data-readgo="${q.m}">Revoir la fiche</button></p></div><div class="acts"><button class="btn pri" data-next>${R.i+1<R.ids.length?"Ticket suivant":"Voir la Sprint Review"} <span style="font-weight:500;opacity:.75">Entrée</span></button></div>`
  :(R.hint?`<div class="hint"><b>Indice :</b> ${q.h}</div>`:`<div class="acts"><button class="btn sub" data-hint>Afficher un indice <span class="mut">(base −50 %)</span></button></div>`);
 return`<div class="ph"><div><p class="crumb">Sprint Quest / Sprint actif</p><h1>${esc(R.label)}</h1></div><div class="phr"><span class="mut">Ticket ${R.i+1} sur ${R.ids.length}</span><button class="btn sub" data-pause>Mettre en pause</button></div></div>
 <div class="rprog"><i style="width:${R.log.length/R.ids.length*100}%"></i></div>
 <div class="play"><div class="pcard"><div class="pch">${ty(q.ty)}<span class="key">${q.key}</span><span class="pts" title="Story points">${q.pts} pts</span>${pr(q.pr)}<span class="ep" style="--c:${EM[q.m].c}"><span class="dot" style="background:${EM[q.m].c}"></span>${EM[q.m].n}</span>${chips}</div>
 <div class="who">${av(q.who)}<div><b>${p.n}</b><span>${p.r}</span></div></div><p class="bubble">${q.t}</p>${body}${fb}</div>${hud()}</div>`}
function answer(ok,fx){const q=QM[R.ids[R.i]];R.el=(Date.now()-R.t0)/1000;
 const f=fx||(ok?[1,1,1]:[-1,-1,-1]);R.dg={v:f[0]*6,e:f[1]*6,q:f[2]*6};for(const k of["v","e","q"])R.g[k]=clamp(R.g[k]+R.dg[k]);
 const prev=S.res[q.id],L=lim(q);let gain=0;
 if(ok){R.combo++;R.maxc=Math.max(R.maxc,R.combo);const base=Math.round((50+q.pts*20)*(R.hint?.5:1)),mult=cm(R.combo),sp=S.zen?0:R.el<=L/3?40:R.el<=L*2/3?20:0;gain=Math.round(base*mult)+sp;R.brk={base,mult,sp}}else{R.combo=0;R.brk=null}
 S.res[q.id]={st:ok?"done":"review"};R.log.push({id:q.id,ok,xp:gain});R.done=true;R.gain=gain;R.xp+=gain;
 S.stats.ans++;if(ok){S.stats.ok++;S.stats.combo=Math.max(S.stats.combo,R.combo);if(S.stats.fast==null||R.el<S.stats.fast)S.stats.fast=R.el}
 R.burn.push(R.total-R.log.filter(l=>l.ok).reduce((a,l)=>a+QM[l.id].pts,0));
 beep(ok?"ok":"ko");
 if(ok){unlock("first");if(R.combo>=3)unlock("combo3");if(R.combo>=5)unlock("combo5");if(R.el<5&&!S.zen)unlock("fast");if(prev&&prev.st==="review")unlock("comeback");if(M.some(m=>epicDone(m.id)))unlock("epic");checkCerts()}
 addXP(gain);save();render()}
function next(){if(R.i+1<R.ids.length){R.i++;Object.assign(R,{done:false,hint:false,pick:null,sel:[],dg:null,gain:0,brk:null,t0:Date.now()});render();scrollTo(0,0);return}
 const ok=R.log.filter(l=>l.ok).length,p=ok/R.log.length;R.fin=true;R.stars=p>=.9?3:p>=.7?2:p>=.5?1:0;
 if(R.mid)S.best[R.mid]=Math.max(S.best[R.mid]||0,R.stars);
 if(p===1&&R.ids.length>=3)unlock("perfect");if(!R.usedHint&&R.ids.length>=3)unlock("nohint");if(R.daily){S.daily=today();unlock("daily")}
 S.hist.push({l:R.label,c:R.total,d:R.total-R.burn[R.burn.length-1]});S.hist=S.hist.slice(-20);
 S.last={l:R.label,burn:R.burn,total:R.total,n:R.ids.length};save();view="review";render();scrollTo(0,0);if(R.stars>=2)setTimeout(confetti,300)}
function review(){const ok=R.log.filter(l=>l.ok).length,n=R.log.length,mi=M.findIndex(m=>m.id===R.mid),nm=mi>=0?M[mi+1]:null,wrong=R.log.filter(l=>!l.ok).length,done=R.total-R.burn[R.burn.length-1];
 const msg=R.stars===3?"Sprint Goal atteint : tu maîtrises cette notion.":R.stars===2?"Bon sprint ! Rejoue les tickets à revoir pour viser 3 étoiles.":R.stars===1?"Un début : lis les corrections puis rejoue.":"Relis la fiche de cours, puis relance le sprint.";
 return`<div class="ph"><div><p class="crumb">Sprint Quest / Sprint Review</p><h1>Sprint Review : ${esc(R.label)}</h1></div></div>
 <div class="rv"><div class="hcard">${stars(R.stars,1)}<p class="score">${ok}/${n} tickets terminés</p><p class="mut" style="margin-top:8px">${msg}</p><div class="mk"><div><span>XP gagnés</span><b>+${R.xp}</b></div><div><span>Points brûlés</span><b>${done}/${R.total}</b></div><div><span>Meilleur combo</span><b>×${R.maxc}</b></div><div><span>Badges débloqués</span><b>${R.nb.length}</b></div></div>
 ${R.nb.length?`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">${R.nb.map(id=>{const b=BD.find(x=>x.id===id);return`<span title="${b.n}">${hex(b)}</span>`}).join("")}</div>`:""}
 <div class="acts">${wrong?`<button class="btn pri" data-retry>${I.loop} Rejouer les ${wrong} ticket${wrong>1?"s":""} à revoir</button>`:""}${R.mid&&wrong?`<button class="btn" data-readgo="${R.mid}">${I.book} Revoir la fiche</button>`:""}${nm?`<button class="btn ${wrong?"":"pri"}" data-start="${nm.id}">Sprint suivant : ${nm.t}</button>`:""}<button class="btn sub" data-nav="home">Accueil</button></div></div>
 <div class="hcard"><h3>Burndown</h3><div class="burn tall" data-burn="run"></div><div class="leg"><span><i style="background:var(--mut)"></i>Idéal</span><span><i style="background:var(--blue)"></i>Points restants</span></div></div></div>
 <h2 class="h2">Rétrospective des tickets</h2>${R.log.map(l=>{const q=QM[l.id];return`<details class="rdet" ${l.ok?"":"open"}><summary>${ty(q.ty)}<span class="key">${q.key}</span><span class="rs">${q.k}</span>${loz(l.ok?"done":"review")}<span class="xpg">+${l.xp} XP</span></summary><div><p>${q.x}</p><p class="mut" style="font-size:13px;margin-top:6px">Source : ${src(q.src)}</p></div></details>`}).join("")}`}
/* ---------- Burndown ---------- */
function drawBurn(el){const d=el.dataset.burn==="run"?(R&&{burn:R.burn,total:R.total,n:R.ids.length}):S.last;if(!d||!d.total){el.innerHTML="";return}
 const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;const ml=30,mr=10,mt=10,mb=24,w=W-ml-mr,h=H-mt-mb,x=i=>ml+w*i/d.n,y=v=>mt+h*(1-v/d.total);
 let pth=`M${x(0)},${y(d.burn[0])}`;for(let i=1;i<d.burn.length;i++)pth+=`H${x(i)}V${y(d.burn[i])}`;const lx=x(d.burn.length-1),ly=y(d.burn[d.burn.length-1]);
 const ticks=[0,Math.round(d.total/2),d.total];
 el.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="Burndown : ${d.burn[d.burn.length-1]} points restants sur ${d.total}">${ticks.map(t=>`<line x1="${ml}" x2="${W-mr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--ln)"/><text x="${ml-6}" y="${y(t)+4}" text-anchor="end">${t}</text>`).join("")}<line x1="${x(0)}" y1="${y(d.total)}" x2="${x(d.n)}" y2="${y(0)}" stroke="var(--mut)" stroke-dasharray="4 4" stroke-width="1.5"/><path d="${pth}V${y(0)}H${x(0)}Z" fill="var(--blue)" opacity=".12"/><path d="${pth}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${lx}" cy="${ly}" r="5" fill="var(--blue)" stroke="var(--sf)" stroke-width="2"/><text x="${ml}" y="${H-6}">Début</text><text x="${W-mr}" y="${H-6}" text-anchor="end">${W<300?d.n:"Ticket "+d.n}</text></svg>`}
const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(es=>es.forEach(e=>drawBurn(e.target))):{observe(){},disconnect(){}};
/* ---------- Rendu ---------- */
const VIEWS={home,cours,board,backlog,labo,tri,case:caseV,reports,certifs,profile,play,review};
const ROUTES=["home","cours","board","backlog","labo","reports","certifs","profile"];
function render(){if(view==="play"&&!R||view==="review"&&!R||view==="tri"&&!T||view==="case"&&!C)view="home";
 const a=document.activeElement,fid=a&&a.id&&a.tagName==="INPUT"&&a.type!=="file"?a.id:null,sel=fid?a.selectionStart:0;
 app.innerHTML=`<div class="shell">${side()}<div class="main">${topbar()}<main class="content" id="main">${VIEWS[view]()}</main></div></div>${tabs()}${drawerV()}`;
 if(fid){const n=document.getElementById(fid);if(n){n.focus();try{n.setSelectionRange(sel,sel)}catch(e){}}}
 ro.disconnect();document.querySelectorAll("[data-burn]").forEach(el=>{ro.observe(el);drawBurn(el)});tick();flashId=null;
 document.title=({home:"Accueil",cours:"Cours",board:"Tableau",backlog:"Backlog",labo:"Labo",tri:"Atelier tri",case:"Enquête",reports:"Rapports",certifs:"Certificats",profile:"Profil",play:"Sprint",review:"Sprint Review"}[view]||"")+" · Sprint Quest"}
function tick(){if(view!=="play"||!R||S.zen)return;const q=QM[R.ids[R.i]],L=lim(q),el=R.done?R.el:(Date.now()-R.t0)/1000,left=Math.max(0,L-el);
 const r=document.getElementById("ring"),s=document.getElementById("tsec"),b=document.getElementById("tbonus");if(!r)return;
 r.setAttribute("stroke-dashoffset",(326.7*(1-left/L)).toFixed(1));r.style.stroke=left<L/3?"var(--red)":left<L*2/3?"#E2B203":"var(--blue)";
 s.textContent=Math.ceil(left);b.textContent=R.done?`Répondu en ${fr(R.el.toFixed(1))} s`:el<=L/3?"Bonus vitesse : +40 XP":el<=L*2/3?"Bonus vitesse : +20 XP":"Plus de bonus vitesse, prends ton temps."}
setInterval(tick,250);
function go(v){view=v;drawer=null;confirmReset=false;try{if(ROUTES.includes(v)&&location.hash!=="#"+v)history.replaceState(null,"","#"+v)}catch(e){}render();scrollTo(0,0)}
function exportData(){const blob=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sprint-quest-progression.json";document.body.appendChild(a);a.click();a.remove();toast("Export lancé","Fichier sprint-quest-progression.json",BD[1])}
/* ---------- Événements ---------- */
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-close]");if(!b||b.disabled)return;const d=b.dataset;
 if("closemodal"in d){modal("");if(view==="case")render();return}
 /* onboarding */
 if(d.role){S.role=d.role;const n=document.getElementById("oname");if(n)S.name=n.value.trim().slice(0,24);obRender();return}
 if(d.ob){const n=document.getElementById("oname");S.name=(n?n.value.trim():S.name).slice(0,24);OB.step=1;OB.i=0;OB.pick=null;OB.order=null;OB.ans={};obRender();return}
 if(d.dpick!=null){OB.pick=+d.dpick;const q=QM[DIAG[OB.i]];OB.ans[q.m]=!!q.ch[OB.pick][1];obRender();return}
 if("dnext"in d){if(OB.i+1<DIAG.length){OB.i++;OB.pick=null;OB.order=null}else{S.diag=OB.ans;unlock("diag");OB.step=2}obRender();return}
 if("dskip"in d){OB.step=2;obRender();return}
 if("obend"in d){S.seen=true;save();modal("");go("home");return}
 if(d.nav){go(d.nav);return}
 if("close"in d){drawer=null;render();return}
 if(d.open){drawer=d.open;render();return}
 if(d.start){const m=EM[d.start];start(byM(m.id),m.t,m.id);return}
 if(d.one){start([d.one],QM[d.one].key+" : "+QM[d.one].k,null);return}
 if(d.train){const m=EM[d.train];start(byM(m.id).filter(i=>status(i)!=="done"),"Entraînement : "+m.n,null);return}
 if("daily"in d){start(dailyIds(),"Défi du jour",null,true);return}
 if("random"in d){start(shuffle(Q.map(q=>q.id)).slice(0,10),"Sprint aléatoire",null);return}
 if("errors"in d){start(Q.filter(q=>status(q.id)==="review").map(q=>q.id),"Tickets à revoir",null);return}
 if("retry"in d){start(R.log.filter(l=>!l.ok).map(l=>l.id),"Rejouer : "+R.label.replace(/^Rejouer : /,""),null);return}
 if(d.readgo){coursSel=d.readgo;go("cours");return}
 if(d.cours){coursSel=d.cours;render();scrollTo(0,0);return}
 if(d.read){if(!S.read[d.read]){S.read[d.read]=1;addXP(20);toast("Fiche lue","+20 XP",BD.find(x=>x.id==="read6"));if(Object.keys(S.read).length>=M.length)unlock("read6");save()}render();return}
 if(d.ep){filt.ep=d.ep;render();return}
 if("rev"in d){filt.rev=!filt.rev;render();return}
 if(d.tog){openEp[d.tog]=openEp[d.tog]===false;render();return}
 /* labo */
 if("trigo"in d){triStart();return}
 if(d.tgo!=null){T.i=+d.tgo;render();return}
 if(d.tans!=null){T.ans[T.i]=+d.tans;if(T.i<T.ids.length-1)T.i++;render();return}
 if("tprev"in d){T.i=Math.max(0,T.i-1);render();return}
 if("tnext"in d){T.i=Math.min(T.ids.length-1,T.i+1);render();return}
 if("tval"in d){triVal();return}
 if(d.case){caseStart(d.case);return}
 if(d.piece!=null){C.p=+d.piece;render();return}
 if(d.line){lineModal(d.line);return}
 if(d.lpick){const[key,i]=d.lpick.split("|");C.ans[key]=+i;const k=cs(),[pi,li]=key.split("-").map(Number),l=k.pieces[pi].lines[li];beep(+i===l.a?"ok":"ko");lineModal(key);return}
 if("closeCase"in d){caseClose();return}
 if(d.cert){modal(`${certHTML(d.cert)}<div class="acts"><button class="btn pri" data-print>Imprimer ou enregistrer en PDF</button><button class="btn sub" data-closemodal>Fermer</button></div>`,true);return}
 if("print"in d){try{window.print()}catch(err){toast("Impression indisponible","Ouvre le site déployé pour imprimer.",BD[12])}return}
 /* profil */
 if("sound"in d){S.sound=!S.sound;save();render();beep("ok");return}
 if("zen"in d){S.zen=!S.zen;save();render();return}
 if("rediag"in d){OB={step:1,i:0,pick:null,order:null,ans:{}};obRender();return}
 if("export"in d){exportData();return}
 if("copy"in d){try{navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast("Copié","Données copiées dans le presse-papiers.",BD[1]),()=>toast("Copie refusée","Utilise plutôt Exporter.",BD[1]))}catch(err){}return}
 if("demo"in d){try{localStorage.setItem(KEY+"-backup",JSON.stringify(S))}catch(err){}window.__bk=JSON.stringify(S);S=demoState();R=null;save();go("home");toast("Mode démo jury","Profil fictif chargé.",BD[12]);return}
 if("demoexit"in d){let bk=null;try{bk=localStorage.getItem(KEY+"-backup")}catch(err){}bk=bk||window.__bk;S=bk?Object.assign(fresh(),JSON.parse(bk)):fresh();S.demo=false;S.seen=true;R=null;save();try{localStorage.removeItem(KEY+"-backup")}catch(err){}go("home");return}
 if("reset"in d){if(confirmReset){const n=S.name;S=fresh();S.name=n;R=null;save();confirmReset=false;render();onboarding()}else{confirmReset=true;render()}return}
 /* sprint */
 if("resume"in d){if(!R.done)R.t0=Date.now();view="play";render();return}
 if("abandon"in d){R=null;render();return}
 if(!R)return;const q=QM[R.ids[R.i]];
 if("pause"in d){go("board");return}
 if(d.pick!=null&&!R.done){R.pick=+d.pick;answer(!!q.ch[R.pick][1],q.ch[R.pick][2]);return}
 if("hint"in d){R.hint=true;R.usedHint=true;render();return}
 if("next"in d){if(R.log[R.log.length-1].ok)flashId=q.id;next();return}
 if(d.pool!=null){R.sel.push(+d.pool);render();return}
 if(d.slot!=null&&!R.done){R.sel.splice(+d.slot,1);render();return}
 if("clear"in d){R.sel=[];render();return}
 if("check"in d){answer(R.sel.every((v,i)=>v===i),null);return}
});
document.addEventListener("input",e=>{if(e.target.id==="q"){filt.q=e.target.value;render()}else if(e.target.id==="pname"){S.name=e.target.value.slice(0,24);save();render()}});
document.addEventListener("change",e=>{if(e.target.id!=="imp"||!e.target.files[0])return;const fr2=new FileReader();fr2.onload=()=>{try{const d=JSON.parse(fr2.result);if(!d||!d.res||!d.stats)throw 0;S=Object.assign(fresh(),d);S.seen=true;R=null;save();go("home");toast("Import réussi","Progression restaurée.",BD[1])}catch(err){toast("Fichier invalide","Choisis un export Sprint Quest.",BD[1])}};fr2.readAsText(e.target.files[0])});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){if(md.innerHTML&&!OB){modal("");if(view==="case")render();return}if(md.innerHTML&&OB&&S.seen){modal("");OB=null;return}if(drawer){drawer=null;render();return}}
 if(md.innerHTML){if(e.key==="Enter"&&!/BUTTON/.test(document.activeElement.tagName)){const b=md.querySelector("[data-ob],[data-dnext],[data-obend],[data-closemodal]");if(b){e.preventDefault();b.click()}}return}
 if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(view==="tri"&&T&&!T.done){if(e.key==="1"||e.key==="2"){T.ans[T.i]=e.key==="1"?1:0;if(T.i<T.ids.length-1)T.i++;render()}else if(e.key==="ArrowRight"){T.i=Math.min(T.ids.length-1,T.i+1);render()}else if(e.key==="ArrowLeft"){T.i=Math.max(0,T.i-1);render()}else if(e.key==="Enter"&&Object.keys(T.ans).length===T.ids.length)triVal();return}
 if(view!=="play"||!R)return;const q=QM[R.ids[R.i]];
 if(!R.done&&q.type!=="order"&&/^[1-9]$/.test(e.key)){const ci=R.sh[R.i][+e.key-1];if(ci!=null){R.pick=ci;answer(!!q.ch[ci][1],q.ch[ci][2])}}
 else if(R.done&&(e.key==="Enter"||e.key==="ArrowRight")){e.preventDefault();if(R.log[R.log.length-1].ok)flashId=q.id;next()}
 else if(!R.done&&e.key.toLowerCase()==="h"&&!R.hint){R.hint=true;R.usedHint=true;render()}});
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(ROUTES.includes(h)&&h!==view){view=h;drawer=null;render()}});
/* ---------- Démarrage ---------- */
window.claude?.hot?.snapshot?.(()=>({S,R,view,filt}));
const boot=d=>{if(d&&d.S)S=Object.assign(fresh(),d.S);if(d&&d.R)R=d.R;if(d&&d.view)view=d.view;if(d&&d.filt)filt=d.filt;const h=location.hash.slice(1);if(!(d&&d.view)&&ROUTES.includes(h))view=h;render();if(!S.seen)onboarding()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
/* Hors ligne : service worker, uniquement une fois déployé en HTTPS */
try{if("serviceWorker"in navigator&&location.protocol==="https:"&&!/claude\.ai|claudeusercontent/.test(location.hostname))navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}
}
