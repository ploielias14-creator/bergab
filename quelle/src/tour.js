/* ---------- Tour mit Coach Sepp: erster Trick, Werkstatt, Oberwelt ----------
   Jeder Schritt wartet, bis man es wirklich gemacht hat. Wer ins Menü geht, macht später an derselben Stelle weiter (S.tu) */
let TU=null;const TUS=[
 {o:0,t:()=>'Servus, ich bin der Sepp! '+(KEYB?'Lenk einmal hin und her, mit A und D.':'Zieh links mit dem Daumen: So lenkst du.'),ok:(q,d)=>(q.x=(q.x||0)+(Math.abs(IN.x)>.3?d:0))>.7},
 {o:0,t:()=>KEYB?'Passt! Jetzt ein Hop: Tippe die Leertaste.':'Passt! Jetzt ein Hop: Tippe rechts kurz auf den Knopf.',ok:()=>!B.g&&B.pop&&!B.dead},
 {o:0,t:()=>'Dein erster Trick! In der Luft '+(KEYB?'eine Pfeiltaste halten':'rechts wischen und halten')+', vor der Landung loslassen.',an:q=>q.l=LND,ok:q=>LND&&LND!==q.l&&!B.dead&&tnI(LND.n)>=0},
 {o:1,t:()=>'Stark gelandet! Das ist deine Werkstatt. Tippe auf ein Teil vom Bike.',ok:()=>WK&&WK.k},
 {o:1,b:'Weiter',t:()=>'Hier schraubst du neue Teile an, wechselst Farben und bemalst dein Bike. Neue Teile kaufst du im Shop am Handy.'},
 {o:2,t:()=>'Die Oberwelt! Alles offen, Lifte, Spots und andere Fahrer. '+(KEYB?'Fahr mit W los.':'Fahr los: Stick nach oben.'),an:q=>q.p=null,ok:q=>{if(!cur.open||mode!=='play')return false;if(!q.p)q.p=[B.u,B.s];return Math.hypot(B.u-q.p[0],B.s-q.p[1])>18}},
 {o:2,t:()=>'Verlaufen? Tippe auf die kleine Weltkarte'+(KEYB?' oder drück M':'')+'. Dort suchst du dir ein Ziel aus.',an:q=>q.k=0,ok:q=>q.k},
 {o:2,b:'Tour beenden',t:()=>'Das war’s! Probier noch den Skatepark, den Contest und die Karriere. Die Knöpfe sind im Menü. Kopf hoch, Hüfte locker!'}];
/* Am Handy endet die Tour in der Werkstatt */if(!OFW){TUS.splice(5,2);TUS[5].o=1;TUS[5].t=()=>'Das war’s! Probier die Strecken, den Contest und die Karriere. Die Knöpfe sind im Menü. Kopf hoch, Hüfte locker!'}
const TUO=[()=>play(TR[0]),()=>{haus(0,.2);werk()},()=>welt()],tuNeu=()=>!S.tu9&&!S.tl&&!S.coins&&!Object.keys(S.best).length;
function tour(i=0){TU={i,q:{},w:0,z:performance.now()};S.tu9=1;S.tu=i;save();TUO[TUS[i].o]();TUS[i].an?.(TU.q);tuBild()}
function tuEnde(){TU=null;$('tu').hidden=true}
function tuWeiter(){if(!TU)return;const i=TU.i+1;if(i>=TUS.length){tuEnde();S.tu=0;if(!S.tuf){S.tuf=1;S.coins+=60;toast('Tour geschafft: +60 Ritzel')}save();return}const neuO=TUS[i].o!==TUS[TU.i].o;Object.assign(TU,{i,q:{},w:0,z:performance.now()});S.tu=i;save();if(neuO)TUO[TUS[i].o]();TUS[i].an?.(TU.q);tuBild()}
function tuBild(){const s=TUS[TU.i];$('tu').innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#1fa34a"/><path d="M9 48c1-9 7-13 15-13s14 4 15 13z" fill="#e8481c"/><path d="M15 21h18v7a9 9 0 0 1-18 0z" fill="#f3cba6"/><path d="M15 28c2 3 5 2 9 2s7 1 9-2c1 8-4 12-9 12s-10-4-9-12z" fill="#e9e6df"/><path d="M12 21c0-9 5-13 12-13s12 4 12 13z" fill="#2f5d3a"/><path d="M9 21h30v3H9z" fill="#23462c"/><path d="M33 13l6-8-1 9z" fill="#f4f2ea"/><path d="M19 23h3v2h-3zM26 23h3v2h-3z" fill="#17150f"/></svg><div><b>Coach Sepp <small>${TU.i+1} von ${TUS.length}</small></b><p>${s.t()}</p><nav>${s.b?`<button data-tu="w">${s.b}</button>`:'<button data-tu="u" class="u">Überspringen</button>'}${TU.i<TUS.length-1?'<button data-tu="e" class="u">Tour beenden</button>':''}</nav></div>`;$('tu').hidden=false;$('tu').className=TU.i===6?'tief':TUS[TU.i].o===1?'links':''}
$('tu').addEventListener('click',e=>{const b=e.target.closest('[data-tu]');if(!b||!TU)return;e.stopPropagation();b.dataset.tu==='e'?tuEnde():tuWeiter()});
/* Läuft in jedem Bild */
function tuTick(d){if(!TU)return;if(mode==='menu'&&$('ob').hidden&&performance.now()-TU.z>400)return tuEnde();const s=TUS[TU.i];$('tu').hidden=!!phOn||mode==='pause'&&TU.i!==TUS.length-1;if(TU.w){TU.w-=d;if(TU.w<=0)tuWeiter();return}if(s.ok&&s.ok(TU.q,d)){TU.w=.9;$('tu').classList.add('ok');snd('coin')}}
function tuFrag(){card('<h2>Servus!</h2><p><span>Ich bin Coach Sepp. In '+(OFW?'drei Minuten zeig ich dir deinen ersten Trick, die Werkstatt und die Oberwelt':'zwei Minuten zeig ich dir deinen ersten Trick und die Werkstatt')+'. Am Ende gibt es 60 Ritzel.</span></p>',[['Tour starten',()=>tour(0)],['Selbst schauen',()=>{S.tu9=1;save();menu()}]]);$('menu').hidden=true}
