// FELLES FOR LÆRINGSSTIER: lagring, framdrift, lesestøtte og opplesning.
// Sett data-lagring="navn" på <html>, id på alle felt og data-done="s1" på avkrysningen for hver stasjon.
{
const KEY=document.documentElement.dataset.lagring;
let st={};
try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const $=id=>document.getElementById(id);

/* felt og avkrysning */
document.querySelectorAll('main textarea, main input[type=text]').forEach(el=>{el.value=(st.f&&st.f[el.id])||'';el.addEventListener('input',()=>{st.f=st.f||{};st.f[el.id]=el.value;save()})});
const ferdig=[...document.querySelectorAll('[data-done]')];
const paint=()=>{let n=0;ferdig.forEach(c=>{const li=document.querySelector(`#path li[data-s="${c.dataset.done}"]`);li.classList.toggle('done',c.checked);if(c.checked)n++});
 $('progTxt').textContent=`${n} av ${ferdig.length} stasjoner ferdig`;$('progBar').style.width=(n/ferdig.length*100)+'%'};
ferdig.forEach(c=>{c.checked=!!(st.d&&st.d[c.dataset.done]);c.addEventListener('change',()=>{st.d=st.d||{};st.d[c.dataset.done]=c.checked;save();paint()})});
paint();

/* lesestøtte */
const root=document.documentElement;
const lb=$('leseBtn');
const setLese=on=>{root.classList.toggle('lese',on);lb.setAttribute('aria-pressed',String(on));st.lese=on;save()};
lb.addEventListener('click',()=>setLese(!root.classList.contains('lese')));
setLese(!!st.lese);
const sws=[...document.querySelectorAll('.sw')];
const setBg=b=>{root.dataset.bg=b;sws.forEach(s=>s.setAttribute('aria-pressed',String(s.dataset.bg===b)));st.bg=b;save()};
sws.forEach(s=>s.addEventListener('click',()=>setBg(s.dataset.bg)));
setBg(st.bg||'krem');
const ruler=$('ruler'),rb=$('rulerBtn');
const setRuler=on=>{ruler.classList.toggle('on',on);rb.setAttribute('aria-pressed',String(on));st.ruler=on;save()};
rb.addEventListener('click',()=>setRuler(!ruler.classList.contains('on')));
document.addEventListener('pointermove',e=>{if(ruler.classList.contains('on'))ruler.style.top=(e.clientY-ruler.offsetHeight/2)+'px'});
document.addEventListener('focusin',e=>{if(ruler.classList.contains('on')){const r=e.target.getBoundingClientRect();ruler.style.top=(r.top+r.height/2-ruler.offsetHeight/2)+'px'}});
setRuler(!!st.ruler);

/* opplesning med nettleserens egen stemme */
let cur=null,paused=false;
const player=$('player'),plTxt=$('plTxt'),plPause=$('plPause'),plRate=$('plRate');
const synth=window.speechSynthesis;
const BLOCKS='h2,h3,h4,p,li,tr,summary,figcaption,legend,label.felt,label.done-row,.howto div';
const linesFrom=el=>{
 const all=[...el.querySelectorAll(BLOCKS)].filter(b=>!b.closest('.rd,.player,.sort,.leg,.meta,[hidden]'));
 const leaf=all.filter(b=>!all.some(o=>o!==b&&b.contains(o)));
 const out=[];
 for(const b of leaf){let t=b.tagName==='TR'?[...b.cells].map(c=>c.textContent.trim()).filter(Boolean).join('. '):b.textContent;
  t=t.replace(/Les opp/g,'').replace(/\s+/g,' ').trim();if(t)out.push(t)}
 return out.slice(0,100);
};
const clearMark=()=>{if(cur)cur.classList.remove('reading');cur=null};
const end=()=>{clearMark();player.classList.remove('on');paused=false;plPause.textContent='Pause'};
const readLines=(lines,mark)=>{
 if(!lines.length)return;synth.cancel();clearMark();cur=mark;mark.classList.add('reading');player.classList.add('on');plTxt.textContent='Leser opp …';paused=false;plPause.textContent='Pause';
 const vo=synth.getVoices().find(x=>/^(nb|no|nn)/i.test(x.lang));
 lines.forEach((l,i)=>{const u=new SpeechSynthesisUtterance(l);u.lang='nb-NO';if(vo)u.voice=vo;u.rate=+plRate.value;if(i===lines.length-1)u.onend=()=>{if(cur===mark)end()};synth.speak(u)});
};
const addButtons=()=>{
 const targets=[...document.querySelectorAll('#mal .wrap > h2, section .sthead > h2, #lever .wrap > h2, #vurdering .wrap > h2, .task > h3, .wrap > h3')];
 targets.filter(h=>!h.closest('#mal .grid')).forEach(h=>{
  let box,grp;
  if(h.tagName==='H3'&&h.parentElement.classList.contains('wrap')){let n=h.nextElementSibling;grp=[h];while(n&&!(n.tagName==='H3'||n.classList.contains('done-row'))){grp.push(n);n=n.nextElementSibling}}
  else box=h.closest('.card,.task')||h.closest('section');
  const b=document.createElement('button');b.className='rd';b.type='button';
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><use href="#i-speak"/></svg><span>Les opp</span>';
  b.setAttribute('aria-label','Les opp: '+h.textContent.trim().slice(0,60));
  b.addEventListener('click',()=>{if(grp){const tmp=document.createElement('div');grp.forEach(x=>tmp.appendChild(x.cloneNode(true)));readLines(linesFrom(tmp),h)}else readLines(linesFrom(box),box)});
  h.insertAdjacentElement('afterend',b)});
};
plPause.addEventListener('click',()=>{
 paused?synth.resume():synth.pause();
 paused=!paused;plPause.textContent=paused?'Fortsett':'Pause';plTxt.textContent=paused?'Pause':'Leser opp …'});
$('plStop').addEventListener('click',()=>{synth.cancel();end()});
if(synth&&window.SpeechSynthesisUtterance){addButtons();addEventListener('pagehide',()=>synth.cancel())}

/* påminnelse om anførselstegn og sidetall: .pef-oppgaver og felt med data-sitat */
const sitat=/[«“”"][^«»“”"]+[»“”"]/;
const minn=(felt,msg,harSitat,harSide)=>{
 const vis=()=>{const mangler=[];if(!harSitat())mangler.push('anførselstegn « » rundt sitatet');if(!harSide())mangler.push('sidetall');
  const tekst=felt.every(f=>!f.value.trim())?'':mangler.length?`Husk ${mangler.join(' og ')}.`:'✓ Sitat og sidetall er med.';
  if(msg.textContent!==tekst)msg.textContent=tekst;msg.classList.toggle('ok',!mangler.length)};
 felt.forEach(f=>f.addEventListener('input',vis));vis();
};
document.querySelectorAll('main .pef').forEach(o=>{const e=o.querySelector('[data-pef-del=e]'),s=o.querySelector('[data-pef-del=s]');
 minn([e,s],o.querySelector('.sjekk'),()=>sitat.test(e.value),()=>/\d/.test(s.value))});
document.querySelectorAll('main [data-sitat]').forEach(f=>{const msg=document.createElement('span');msg.className='sjekk';msg.setAttribute('aria-live','polite');f.after(msg);
 minn([f],msg,()=>sitat.test(f.value),()=>/\b(s\.?|side)\s*\d/i.test(f.value))});

/* én side om gangen: sett class="sider" på <main>. Hver .task i en stasjon blir en egen side. */
const main=document.querySelector('main.sider');
if(main){
 const sider=[];
 main.querySelectorAll(':scope > section').forEach(sec=>{
  const oppg=[...sec.querySelectorAll('.task')];
  (oppg.length?oppg:[null]).forEach((o,k)=>sider.push({sec,o,k,antall:oppg.length||1}));
 });
 const lag=(tag,attr,tekst)=>{const e=document.createElement(tag);Object.assign(e,attr);if(tekst)e.textContent=tekst;return e};
 const nav=lag('nav',{className:'blar'});nav.setAttribute('aria-label','Bla i læringsstien');
 const forrige=lag('button',{type:'button',className:'btn'},'← Forrige');
 const neste=lag('button',{type:'button',className:'btn fill'},'Neste →');
 const hvor=lag('span',{className:'hvor'});hvor.setAttribute('aria-live','polite');
 const lever=lag('a',{href:'#lever-1'},'Lever');
 const midt=lag('div',{className:'midt'});midt.append(hvor,lever);
 nav.append(forrige,midt,neste);main.after(nav);
 let nå=0;
 const finn=h=>{const m=h.replace('#','').match(/^(.+?)(?:-(\d+))?$/);if(!m)return 0;const i=sider.findIndex(s=>s.sec.id===m[1]&&s.k===(+m[2]||1)-1);return i<0?0:i};
 const vis=flytt=>{
  nå=finn(location.hash);const s=sider[nå];
  if(synth)synth.cancel();end();
  sider.forEach(x=>{x.sec.hidden=x.sec!==s.sec;if(x.o)x.o.hidden=x!==s});
  s.sec.classList.toggle('videre',s.k>0);
  const kryss=s.sec.querySelector('.done-row');if(kryss)kryss.hidden=s.k!==s.antall-1;
  document.body.classList.toggle('inne',nå>0);
  document.body.dataset.sek=s.sec.id; /* gir stasjonen sin egen farge */
  document.querySelectorAll('#path li').forEach(li=>{const på=li.dataset.s===s.sec.id;li.classList.toggle('aktiv',på);const a=li.querySelector('a');på?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current')});
  const stasjon=s.sec.querySelector('.badge');
  hvor.textContent=nå===0?'Start':stasjon?stasjon.textContent.trim()+(s.antall>1?` · side ${s.k+1} av ${s.antall}`:''):'Lever arbeidet';
  forrige.disabled=nå===0;neste.disabled=nå===sider.length-1;lever.hidden=s.sec.id==='lever';
  if(flytt){scrollTo({top:0,behavior:'instant'});const h=s.sec.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}
 };
 const gå=i=>{const s=sider[i];location.hash=`${s.sec.id}-${s.k+1}`};
 forrige.onclick=()=>gå(nå-1);neste.onclick=()=>gå(nå+1);
 addEventListener('hashchange',()=>vis(true));
 vis(false);
}
}
