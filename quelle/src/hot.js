/* ---------- Hot Shots, Bikepark Leogang ----------
   Belegt (Seiten des Bikeparks, Outdooractive, Trailforks, INSIDE Mountainbike, BIKE, Steffi Marth): 3,3 km, 352 Höhenmeter, 2,5 m breit, Start unter der Bergstation,
   Drop am Einstieg, großer Hip im oberen Teil, Tables, Wellen, Sharkfins, Wallrides, Northshores, Step-downs, große Anlieger, flache Absprünge, Ende am Flow Link.
   Geschätzt: genaue Reihenfolge und Maße der einzelnen Sprünge.
   D Drop, o Wellen, t Table, T großer Table, S Anlieger, h/H Hip, f Sharkfins, W Wallride, N Northshore, n Step-down */
Object.assign(World.prototype,{
 hot(t){const r=this.r,q=(L,k,sl)=>this.seg(Math.round(L),k,sl+t.ofs),END=t.len-8;let g=1;this.wr=[];this.sf=[];this.nz=[];
  const hn=(s,d=2)=>this.hints.push([this.n+d,s]),
  /* Kurve in Richtung w (Bogenmaß) mit Radius R */
  k9=(w,R,sl)=>{const L=Math.round(Math.abs(w)*R/.72);q(L,Math.sign(w)/R,sl);return L},weg=a=>{g=Math.abs(this.a)>.12?-Math.sign(this.a):-g;return g*a-this.a};
  this.hints=[[4,'Hot Shots, Leogang: 3,3 km und 352 Höhenmeter']];
  const jump=o=>{const{v,m,Lk,hl,Ln,sw,run,rs,h=0,w=1.75}=o,dk=3;q(run,0,rs);q(8+Lk,0,-.08);const s0=this.n-Lk,lip=this.n,hk=m*Lk/2,mm=m+this.sl;
   let x=0,gy=0,sl=this.sl;while(x<60){x++;const a=sl;sl+=(sw+t.ofs-sl)*.09;gy+=(a+sl)/2;if(hk+mm*x-G0*x*x/(2*v*v)<gy+.85*hl&&mm<G0*x/(v*v)+sl)break}
   const D=Math.max(6,Math.round(x-dk-Ln*.28)),e=lip+D,l=x=>hl*(.5+.5*Math.cos(PI*clamp((x-dk)/Ln,0,1))),a=x=>m*x*x/(2*Lk),to=e+dk+Ln*.6;
   if(h){const L=D+dk+6;q(L,h*.36/(L*.72),sw);q(Ln+6,0,sw)}else q(D+dk+Ln+8,0,sw);
   if(h){this.ramps.push({dirt:1,s:s0,e,w:w+.2,p:x=>x<Lk?a(x):mix(hk-.25,hl*.97,ss(0,D,x-Lk)),lip:Lk,to});this.hill(e,hl,Ln,D-7,{w:5.5,u:-h*2.6})}
   else this.ramps.push({dirt:1,s:s0,e:e+dk+Ln,w,p:x=>x<Lk?a(x):x<Lk+D?mix(hk-.25,hl,ss(0,D,x-Lk)):l(x-Lk-D),lip:Lk,to});
   if(!h)this.coins(lip+3,5,0,x=>this.y0(lip)+hk+mm*(x+3)-G0/2*((x+3)/v)**2+1)};
  let i=0;while(this.n<END-70){const k=t.hs[i++%t.hs.length],n=this.n;this.cp.push(n);
   if(k==='D'){hn('Steindrop am Einstieg');q(8,0,-.08);const s=this.n,h=1.7;q(13,0,-.1);q(26,0,-.42);this.ramps.push({s,e:s+12,w:1.7,dirt:1,p:x=>h*ss(0,10,x)});this.dec.push({t:'fels',s:s+12,h})}
   if(k==='o'){if(i<9)hn('Wellen: drücken oder springen');q(66,0,-.13);this.ramps.push({s:n+6,e:n+54,w:1.6,dirt:1,p:x=>.3*(1-Math.cos(x/12*TAU))})}
   if(k==='t')jump({v:11.7,m:.52,Lk:7,hl:1.7,Ln:13,sw:-.15,run:22,rs:-.17});
   if(k==='T'){hn('Großer Table');jump({v:12.5,m:.62,Lk:9,hl:2.6,Ln:17,sw:-.2,run:30,rs:-.24,w:2})}
   if(k==='n'){hn('Step-down: es geht tief hinunter');jump({v:12.2,m:.4,Lk:7.5,hl:1.2,Ln:18,sw:-.36,run:24,rs:-.16,w:2})}
   if(k==='h'||k==='H'){hn('Der Hip: in der Luft zur Seite');jump({v:11.9,m:.72,Lk:9.5,hl:2.6,Ln:18,sw:-.2,run:32,rs:-.24,h:Math.abs(this.a)>.12?-Math.sign(this.a):1})}
   if(k==='S'){const N=2+(r()*2|0);if(i<6)hn('Große Anlieger: hoch hineinfahren');for(let j=0;j<N;j++){k9(weg(mix(.5,.68,r())),mix(36,46,r()),-.11);q(5,0,-.1)}}
   if(k==='W'){hn('Wallride: außen an der Holzwand hoch');q(12,0,-.14);const s=this.n,w=weg(.62),L=k9(w,40,-.1);this.wr.push({s:s+3,e:s+L-3,g:-Math.sign(w)});this.coins(s+L*.36,5,-Math.sign(w)*3.1,x=>this.y0(s+L*.36+x)+2.5);q(6,0,-.12)}
   if(k==='N'){hn('Northshore: über die Holzbrücke');q(66,0,-.1);const L=46;this.ramps.push({s:n+10,e:n+10+L,w:1.15,wood:1,open:1,c:['#978f7f','#857c6c','#5a4a3a'],p:x=>1.35*Math.min(ss(0,10,x),ss(0,12,L-x))+(x>14&&x<34?.35*(1-Math.cos((x-14)/10*TAU)):0)})}
   if(k==='f'){/* Sharkfins: Am Außenrand der Kurve wächst eine geschwungene Flosse aus Erde hoch und endet spitz. Man fährt wie in einen Anlieger hinein, springt seitlich heraus
     und landet auf dem Hügel dahinter. Wer in der Mitte bleibt, fährt unten vorbei */
    hn('Sharkfins: außen in die Flosse fahren und rausspringen');q(16,0,-.24);for(let j=0;j<3;j++){const w=weg(.4),z=-Math.sign(w);k9(w,44,-.15);q(4,0,-.1);const L=11,s=this.n-L-1;this.sf.push({s,L,g:z,h:2.7});this.nz.push({a:s-7,b:s+L+1,u:z*4.7});const T9=s+L;this.coins(T9-5,5,z*2.7,x=>this.y0(T9-5+x)+(x<5?this.sfP(this.sf[this.sf.length-1],6+x,2.2):2.6+(x-5)*.25)+1);
     q(23,0,-.17);this.ramps.push({s:T9+1.5,e:T9+22,w:2.9,u:z*1.4,dirt:1,p:x=>1.05*(x<8?ss(0,8,x):.5+.5*Math.cos(PI*clamp((x-8.5)/12,0,1)))})}}
   q(5,0,-.1)}
  /* Netze am Außenrand großer Anlieger */for(let a=0,k=0;a<this.n;a++){const K=this.K[a]||0,o=Math.abs(K)>.0165;if(o&&!k)k=a;if((!o||a===this.n-1)&&k){const z=-Math.sign(this.K[k+2]);if(a-k>16&&(k*7%5)<3&&!this.wr.some(q=>a>q.s-6&&k<q.e+6)&&!this.sf.some(q=>a>q.s-9&&k<q.s+q.L+4))this.nz.push({a:k-3,b:a+3,u:z*6.1});k=0}}
  hn('Gleich kommt der Flow Link');if(END>this.n)q(END-this.n,0,-.1)},
 /* Der Trail quert den Hang: auf der einen Seite geht es hinauf, auf der anderen hinunter */
 hang(s,u){const w=Math.abs(u),a=.09*Math.sin(s*.004+1)+Math.sin(this.lerp(this.A,s))*.62;return clamp(a,-.42,.42)*Math.sign(u)*(ss(1.7,5,w)*Math.max(0,w-2.6)*(w>26?26/w:1)+ss(1.6,3,w)*.35)},
 /* Sharkfin: x längs von 0 bis L, d quer ab dem Trailrand */
 sfP:(q,x,d)=>{const f=q.h*(clamp(x/q.L,0,1))**2;return d<=0?0:d<2.7?f*(d/2.7)**1.4:f-Math.max(0,d-3)*1.15},
 sfH(s,u){for(const q of this.sf)if(s>q.s&&s<q.s+q.L){const h=this.sfP(q,s-q.s,u*q.g-.5);return h>.01?this.y0(s)+h:-1e9}return-1e9},
 /* Holzwand in der Kurve: s-Verlauf, dann das Profil quer. Nur Fahrfläche, das Gelände darunter bleibt flach */
 wrE:(q,s)=>ss(0,9,s-q.s)*ss(0,9,q.e-s),
 wrF(s){if(this.wr)for(const q of this.wr)if(s>q.s-6&&s<q.e+6)return 1-ss(-6,3,s-q.s)*ss(-6,3,q.e-s);return 1},
 wrP:(d,z)=>2.7*z*(clamp(d,0,2.5)/2.5)**1.6,
 wrH(s,u){for(const q of this.wr)if(s>q.s&&s<q.e){const d=u*q.g-(q.o||1.5);return d>0&&d<2.65?this.y0(s)+this.wrP(d,this.wrE(q,s)):-1e9}return-1e9}});
/* Querneigung an Holzwand und Sharkfin: positiv heißt, links geht es hinauf */
const hotQ=(s,u)=>Math.max(W.wrH(s,u),W.sfH(s,u))-W.y0(s),
hotAn=()=>{const q=[...W.wr,...W.sf].find(q=>B.s>q.s&&B.s<(q.e||q.s+q.L));if(!q||hotQ(B.s,B.u)<.02)return null;const a=hotQ(B.s,B.u+.15),b=hotQ(B.s,B.u-.15),m=(Math.max(a,0)-Math.max(b,0))/.3;return m*q.g>0&&Math.abs(m)<2.4?[q,m]:null},
hotRol=()=>{const a=hotAn();return a?-.62*Math.atan(a[1]):0};
function hotTick(dt){const a=B.g&&!B.dead&&hotAn(),q=a&&a[0];/* Die steile Wand drückt das Rad um die Kurve, so wie echt: ohne Lenken trägt sie einen unten herum, wer nach außen lenkt, kommt höher. Das ist nur an Holzwand und Sharkfin so */
 if(a&&!B.ap){const w=-Math.sign(a[1])*Math.min(1.5,.62*G0*Math.abs(a[1])/Math.max(5,B.v))*(q.L?.8:1)*dt;B.ph+=w;B.yaw+=w}
 if(a&&q.e&&B.u*q.g>(q.o||1.5)+1.1&&W.wrE(q,B.s)>.5)B.wt9=(B.wt9||0)+dt;else if(B.wt9){if(B.wt9>.3&&mode==='play'&&!B.dead){const p=Math.round(B.wt9*22*(1+flow))*10+100;score+=p;flow=Math.min(1,flow+p/3500);kette(p);pop('Wallride '+B.wt9.toFixed(1).replace('.',',')+' s');pop('+'+num(p),1)}B.wt9=0}
 /* aus der Flosse gesprungen */if(B.g)B.sf9=a&&q.L&&B.s>q.s+q.L-1.6&&hotQ(B.s,B.u)>.7?1:0;else if(B.sf9&&B.air>.12){B.sf9=0;if(mode==='play'){const p=Math.round(30*(1+flow))*10;score+=p;flow=Math.min(1,flow+.1);pop('Sharkfin!');pop('+'+num(p),1)}}
 if(mode!=='sim'&&W.hs)hotLicht()}
/* Im Wald ist es dunkler und der Dunst grüner als oben auf der Alm */
const hoA=new THREE.Color,hoB=col('#2f3f30'),hoC=['#41592c','#2d4320','#5c7434'].map(c=>col(c));
function hotLicht(){if(!TM||!TM.st)return;const k=ss(210,420,B.s)*(1-ss(W.fin-70,W.fin+10,B.s)*.8);SC.fog.color.copy(hoA.copy(col(TM.hor)).lerp(hoB,k*.86));if(!S.set.pot){SC.fog.near=mix(50,14,k);SC.fog.far=mix(250,165,k)}['#5d8238','#40602b','#86a44a'].forEach((c,i)=>UN['g'+i].value.copy(col(c)).lerp(hoC[i],k*.75));hemi.intensity=mix(.72,.6,k);fill.intensity=mix(.42,.32,k)}
/* Hohe Fichte: kahler Stamm mit trockenen Aststummeln, die Krone sitzt weit oben */
function fichte(seed){const r=rnd(seed*7),g=pineTree(seed,TM.pine,0,1),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),k=y<3.4&&Math.hypot(P.getX(i),P.getZ(i))<.2?.25:.62;P.setXYZ(i,P.getX(i)*k,y<.9?mix(1.6,2.35,clamp((y+.4)/1.3,0,1)):2.35+(y-.9)*.83,P.getZ(i)*k)}
 const L=[tube([0,-.35,0],[0,3.3,0],.118,'#8b7c6d',.085)];for(let i=0;i<9;i++){const a=r()*TAU,y=.7+r()*1.7,l=.16+r()*.24;L.push(tube([0,y,0],[Math.sin(a)*l,y+.02-r()*.08,Math.cos(a)*l],.011,'#6b5d50',.004))}return join(merge(L),[...P.array],[...g.attributes.normal.array],[...g.attributes.color.array])}
let stmG=null,heiG=null;
/* einfacher Baum für den Waldhintergrund, Heidelbeersträucher am Boden */
function hotG(){if(stmG)return;stmG=merge([[cyl(.05,.1,5,5),'#5f5247',[0,2.2,0]],[cone(.85,3.2,6),'#1d3a27',[0,4.6,0]],[cone(.6,2,6),'#25482f',[0,5.9,0]]]);const p=[],n=[],k=[],r=rnd(8),A=col('#35561f'),B9=col('#6f9a35');for(let i=0;i<120;i++){const a=r()*TAU,d=Math.sqrt(r())*.55,h=.06+(1-d*1.5)*.3*r()+.05,x=Math.sin(a)*d,z=Math.cos(a)*d,e=r()*TAU,w=.02+r()*.018,c=A.clone().lerp(B9,r());for(const[q,t]of[[-1,0],[1,0],[0,1.5]]){p.push(x+Math.cos(e)*w*q,h+t*w*.7,z+Math.sin(e)*w*q+t*w*(r()-.5)*2);n.push(x*.6,1,z*.6);k.push(c.r,c.g,c.b)}}heiG=geo(p,k,n)}
/* Platz für die Stationen */
const hotFrei=(s,u)=>!(s<46&&u<-9||s>W.fin-6&&u<-9)&&!(W.lerp(W.K,s)*u<-.03&&Math.abs(u)<8.6)&&!W.ramps.some(q=>s>q.s-3&&s<q.e+4&&Math.abs(u-(q.u||0))<q.w+3.4)&&!W.sf.some(q=>s>q.s-4&&s<q.s+q.L+20&&u*q.g>0&&u*q.g<8)&&!W.wr.some(q=>s>q.s-3&&s<q.e+3&&u*q.g>0&&u*q.g<9);
/* Gondelbahn: gerade Linie von der Bergstation zur Mittelstation, Stützen neben dem Trail */
const HGH=13;
function hotGon(){if(W.gon)return W.gon;const P=(s,u)=>{const p=new V3;W.pos(s,u,p);return p},a=P(26,-25),b=P(W.fin+18,-25),d=b.clone().sub(a),L=Math.hypot(d.x,d.z),n=Math.round(L/78),o=[];
 const am=p=>{let m=1e9,k=0;for(let i=0;i<W.n;i+=3){const e=(W.X[i]-p.x)**2+(W.Z[i]-p.z)**2;if(e<m){m=e;k=i}}const c=W.A[k];return[k,(p.x-W.X[k])*Math.cos(c)-(p.z-W.Z[k])*Math.sin(c)]};
 for(let i=0;i<=n;i++)for(const v of i%n?[0,-14,14,-26,26]:[0]){const p=a.clone().addScaledVector(d,(i/n*L+v)/L),[s,u]=am(p);if(i%n&&(Math.abs(u)<9.5||Math.abs(u)>66||W.wr.some(q=>s>q.s-4&&s<q.e+4&&Math.abs(u)<12)))continue;p.y=W.T(s,u);o.push({s,u,p,st:!(i%n)});break}
 return W.gon={o,A:Math.atan2(d.x,d.z)}}
const hotP=merge([[cyl(.34,.55,HGH+3,14),'#9aa3aa',[0,HGH/2-1.5,0]],[box(6.6,.42,.5),'#7d868d',[0,HGH,0]],...[-3,3].flatMap(x=>[[box(.34,.3,3.6),'#2c353b',[x,HGH+.3,0]],[box(.5,.12,3.8),'#c3a024',[x*1.13,HGH,0]]]),[box(1.2,.06,1),'#7d868d',[0,HGH-1.1,.2]]]),
 hotK=merge([[cyl(.05,.05,2.2,8),'#4a545b',[0,-1.1,0]],[box(1.9,.16,2.2),'#2c353b',[0,-2.2,0]],[box(1.95,1.25,2.25),'#22343f',[0,-2.9,0]],[box(2.02,.62,2.32),'#d2222a',[0,-3.75,0]],[box(1.7,.1,2),'#17150f',[0,-4.1,0]],...[-1,1].flatMap(x=>[-1,1].map(z=>[box(.12,1.4,.12),'#f2f2ee',[x*.95,-2.9,z*1.1]])),[box(.06,.5,1.3),'#c8cfd6',[1.08,-3.55,0]]]);
function hotHaus(g,s,u,txt,sub){const L=[[box(13,9,24),'#b9b4a8',[0,-3.6,0]],[box(12.4,5.4,23.4),'#7a5638',[0,3.4,0]],[box(12.7,2.6,20),'#22343f',[0,3.6,-.6]],[box(9.6,4.6,24.2),'#2b3238',[0,3.7,0]],[box(15,.5,27),'#4d565c',[0,6.4,0]],[box(14.2,.3,26.2),'#d8dcd8',[0,6.05,0]],[box(4,2,7),'#4d565c',[0,7.4,-4]]];for(let i=-5;i<6;i++)L.push([box(12.9,2.8,.18),'#e9e4d8',[0,3.6,i*2-.6]]);
 const m=mesh(merge(L)),A=W.lerp(W.A,s);W.pos(s,u,pv);const y=W.T(s,u)+.4;m.position.set(pv.x,y,pv.z);m.rotation.y=A;g.userData.own.push(m.geometry);g.add(m);
 for(const[t,h,w,z,c]of[[txt,1.5,9.5,8.3,'#c9241b'],[sub,.9,6.5,9.9,'#14212c']]){const q=oSign(t,c,w,h);q.position.set(6.4,z-.3,0);q.rotation.y=PI/2;m.add(q);g.userData.own.push(q.geometry)}}
function hotBau(g,c,inst){hotG();const s0=c*CH,s1=s0+CH,own=m=>{g.userData.own.push(m.geometry);g.add(m);return m},r=rnd(c*83+9),
  netz=()=>{const p=[],k=[];return{p,k,Q(a,b,e,f,h){const C=col(h);for(const v of[a,b,e,a,e,f]){p.push(...v);k.push(C.r,C.g,C.b)}},ab(w=1){const m=own(new THREE.Mesh(geo(p,k),MRd));m.geometry.computeVertexNormals();m.castShadow=m.receiveShadow=true;m.userData.weich=w;return m}}},X9=(s,u,y)=>{W.pos(s,u,pv);return[pv.x,y,pv.z]};
 /* Waldhintergrund und Heidelbeeren */if(W.hs){if(s0>=240&&s0<W.fin+40){inst(stmG,GF[gq].g>.4?64:36,()=>[s0+r()*CH,(r()<.5?-1:1)*(29+r()*34),2.2+r()*1.3,0],0,MT,K=>{const q=.7+r()*.5;return K.setRGB(q,q,q)});}
 if(s0>=80)inst(heiG,Math.round(150*Math.max(.35,GF[gq].g)),()=>{const s=s0+r()*CH,u=(r()<.5?-1:1)*(2.3+Math.pow(r(),1.6)*15);return[s,u,W.lerp(W.K,s)*u<-.02&&Math.abs(u)<5.4||W.ramps.some(q=>s>q.s-1&&s<q.e+1&&Math.abs(u-(q.u||0))<q.w+1.2)||W.sf.some(q=>s>q.s-3&&s<q.s+q.L+1&&u*q.g>0&&u*q.g<4.6)||W.wr.some(q=>s>q.s-1&&s<q.e+1&&u*q.g>0&&u*q.g<5)?.001:.8+r()*1.1,r()*TAU+.01]},0,MGr,K=>{const q=.75+r()*.45;return K.setRGB(q,q,q)});
 /* dunkler Waldrand ganz hinten, damit zwischen den Stämmen kein heller Dunst steht */if(s0>=240&&s0<W.fin){const z=netz();for(const g9 of[-1,1]){const E=[];for(let i=0;i<=20;i++){const s=Math.min(W.n-2,s0+i*2),K=W.lerp(W.K,s),u=g9*(K*g9>0?Math.min(57,.7/K*g9):57),y=W.T(s,u);E.push([X9(s,u,y-14),X9(s,u,y+(i%2?16:9)+h2(s0+i,g9)*4)])}for(let i=0;i<20;i++){const[a,t]=E[i],[b,q]=E[i+1];g9>0?z.Q(a,b,q,t,'#1b2c20'):z.Q(b,a,t,q,'#1b2c20')}}z.ab().castShadow=false}
 /* Kies und Steine am Rand */inst(pebG,46,()=>[s0+r()*CH,(r()<.5?-1:1)*(1.15+r()*r()*1.5),.12+r()*r()*.5,r()*TAU+.01],0)}
 /* Wallrides: verwitterte, senkrechte Bretter, oben ungleich lang, davor Drahtgeflecht */
 for(const q of W.wr)if(q.s>=s0&&q.s<s1){const z=netz(),O=q.o||1.5,P=(s,d,o=0)=>X9(s,q.g*(d+O),W.y0(s)+W.wrP(d,W.wrE(q,s))+o),W2=.27,n=Math.round((q.e-q.s)/W2),kk=['#a79a84','#8f8371','#b8ab93','#9c8d76','#857a6a'];
  for(let i=0;i<n;i++){const a=q.s+i*W2,b=a+W2*.94;if(W.wrE(q,a+.13)<.05)continue;const h=kk[r()*5|0];for(let j=0;j<7;j++)z.Q(P(a,j*2.62/7,.04),P(b,j*2.62/7,.04),P(b,(j+1)*2.62/7,.04),P(a,(j+1)*2.62/7,.04),h);
   /* überstehendes Ende */const v=.05+r()*.3,A=P(a,2.62,.04),C=P(b,2.62,.04),D=P(b,2.62+v*.35,.04+v),E=P(a,2.62+v*.35,.04+v);z.Q(A,C,D,E,h);z.Q(E,D,C,A,'#6f6455');
   if(i%9===4){const u=q.g*(O+2.65),gy=W.T(a,u)-.4,t=P(a,2.6)[1];if(t-gy>.6){for(const[x,y]of[[.1,0],[0,.1]])z.Q(X9(a-x,u-y,gy),X9(a+x,u+y,gy),X9(a+x,u+y,t),X9(a-x,u-y,t),'#6f5a45');const v2=q.g*(O+4.2),w=W.T(a,v2)-.3;z.Q(X9(a-.09,v2,w),X9(a+.09,v2,w),X9(a+.09,u,t-.3),X9(a-.09,u,t-.3),'#7a6650')}}}
  /* Geflecht: feine dunkle Linien */for(let i=0;i<n;i+=2){const a=q.s+i*W2;if(W.wrE(q,a)<.1)continue;for(let j=1;j<6;j++)z.Q(P(a,j*.4,.055),P(a+W2*2,j*.4,.055),P(a+W2*2,j*.4+.018,.055),P(a,j*.4+.018,.055),'#5d564c')}z.ab()}
 /* Sharkfins aus Erde: Fahrfläche, bewachsene Rückseite und die steile Abrisskante */
 for(const q of W.sf)if(q.s>=s0&&q.s<s1){const p=[],t=[],ix=[],D=[-.35,0,.35,.7,1.05,1.4,1.75,2.1,2.4,2.7,2.85,3,3.6,4.3,5.2,6.2],nx=22,nd=D.length;for(let i=0;i<=nx;i++)for(const d of D){const s=q.s+q.L*i/nx-(i===nx?.001:0),u=q.g*(d+.5),y=Math.max(W.T(s,u)-.1,d>0?W.y0(s)+W.sfP(q,q.L*i/nx,d):-1e9);p.push(...X9(s,u,y+(d>0&&d<3.1?.035:0)));t.push(d<3?0:d-1.3,d<3?1.6:1.4)}
  for(let i=0;i<nx;i++)for(let j=0;j<nd-1;j++){const a=i*nd+j,b=a+1,e=a+nd,f=e+1;q.g>0?ix.push(a,e,b,b,e,f):ix.push(a,b,e,b,f,e)}
  const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('aT',new THREE.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const m=own(mesh(G,MGd));m.userData.weich=1;
  const z=netz(),e=q.s+q.L;for(let j=0;j<nd-1;j++){const a=q.g*(D[j]+.5),b=q.g*(D[j+1]+.5),ya=W.y0(e)+Math.max(-.1,W.sfP(q,q.L,D[j]))+.03,yb=W.y0(e)+Math.max(-.1,W.sfP(q,q.L,D[j+1]))+.03,d=.45;/* leicht ausgehöhlt */
   const ga=W.T(e-d,a)-.3,gb=W.T(e-d,b)-.3,A=X9(e,a,ya),C=X9(e,b,yb),E=X9(e-d,a,Math.min(ya,mix(ga,ya,.45))),F=X9(e-d,b,Math.min(yb,mix(gb,yb,.45))),H=X9(e-.1,a,ga),I=X9(e-.1,b,gb);z.Q(A,C,F,E,'#6d5f50');z.Q(E,F,I,H,'#594d41')}z.ab()}
 /* orange Netze */for(const q of W.nz)if(q.a>=s0&&q.a<s1){const p=[],uv=[],P=[];let l=0,o=null;for(let s=Math.max(2,q.a);s<=q.b;s+=1.6){const y=W.H(s,q.u,1)-.05,A=X9(s,q.u,y+.18),C=X9(s,q.u,y+1.2);if(o){const d=Math.hypot(A[0]-o[0][0],A[2]-o[0][2]);for(const[v,x,h]of[[o[0],l,0],[A,l+d,0],[C,l+d,1],[o[0],l,0],[C,l+d,1],[o[1],l,1]]){p.push(...v);uv.push(x,h)}l+=d}o=[A,C];if(P.length<40)P.push([cyl(.03,.035,1.5,6),'#c9502a',[A[0],y+.6,A[2]]])}
  if(!p.length)continue;const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.computeVertexNormals();own(new THREE.Mesh(G,nzM));own(mesh(merge(P)))}
 /* Steindrop: Felsplatten an der Kante */for(const d of W.dec)if(d.t==='fels'&&d.s>=s0&&d.s<s1){const y=W.y0(d.s-.2)+d.h,L=[];for(let i=0;i<6;i++){const g2=new THREE.IcosahedronGeometry(1,1),P=g2.attributes.position;for(let j=0;j<P.count;j++){const x=P.getX(j),v=P.getY(j),w=P.getZ(j),f=.8+.3*n2(x*2.3+i*5+9,w*2.1+v*2+9);P.setXYZ(j,x*f*.62,Math.min(.5,v*f)*.95,w*f*.85)}L.push([flat(g2),['#a89c8e','#94897d','#b5a393'][i%3],[-2.1+i*.84,-.46-(i%2)*.05,-.42+(i%3)*.12],[0,i*1.3,0]])}
  const m=own(mesh(merge(L)));m.position.set(...X9(d.s,0,y));m.rotation.y=W.lerp(W.A,d.s);m.userData.weich=1}
 if(!W.hs)return;
 /* Startbogen aus Stämmen mit Holztafel, unten derselbe als Ziel */for(const[s,t]of[[20,'HOT SHOTS'],[W.fin,'ZIEL']])if(s>=s0&&s<s1){const m=own(mesh(merge([...[-2.5,2.5].map(x=>[cyl(.15,.18,5.6,12),'#b98a56',[x,1.9,0]]),[cyl(.14,.15,6,12),'#c4965f',[0,4.55,0],[0,0,PI/2]],[cyl(.12,.13,5.4,12),'#b98a56',[0,3.75,0],[0,0,PI/2]],[box(2.5,1.15,.12),'#8f8371',[0,4.12,0]]]))),q=oSign(t,'#5a4a3a',2.35,.95);m.position.set(...X9(s,0,W.T(s,0)));m.rotation.y=W.lerp(W.A,s);q.position.set(0,4.12,-.08);q.rotation.y=PI;m.add(q);g.userData.own.push(q.geometry)}
 if(c===0){hotHaus(g,26,-25,'BERGSTATION','1.762 m');/* Tafel am Einstieg */hotTaf(g,15,4.6,'HOT SHOTS','L03 schwarz')}
 if(W.fin+18>=s0&&W.fin+18<s1)hotHaus(g,W.fin+18,-25,'MITTELSTATION','ASITZ');
 if(W.fin+8>=s0&&W.fin+8<s1)hotTaf(g,W.fin+8,5.4,'FLOW LINK','zur Mittelstation')}
/* Die Gondelbahn steht als Ganzes. Hinge sie an den Streckenabschnitten, wären Seil und Kabinen weg, sobald die Stütze hinter einem verschwindet */
let hoG=null;
function hotBahnWeg(){if(!hoG)return;SC.remove(hoG);hoG.traverse(o=>{if(o.isLineSegments)o.geometry.dispose()});hoG=null}
function hotBahn(){if(!hoG||hoG.w!==W){hotBahnWeg();hoG=new THREE.Group;hoG.w=W;SC.add(hoG);const{o,A}=hotGon(),cs=Math.cos(A),sn=-Math.sin(A);
 o.forEach((e,i)=>{const g=new THREE.Group;g.s0=e.s;g.s1=o[i+1]?o[i+1].s:e.s;hoG.add(g);if(!e.st){const m=mesh(hotP);m.position.copy(e.p);m.rotation.y=A;g.add(m)}const f=o[i+1];if(!f)return;const pt=[],H=q=>q.st?6.2:HGH+.45;
  for(const x of[-3,3]){const at=(t,v)=>{v.copy(e.p).lerp(f.p,t);v.x+=cs*x;v.z+=sn*x;v.y+=mix(H(e),H(f),t)-Math.sin(t*PI)*1.6;return v};let l=null;for(let j=0;j<=12;j++){const p=at(j/12,new V3);if(l)pt.push(l.x,l.y,l.z,p.x,p.y,p.z);l=p}
   for(let j=0;j<2;j++){const m=mesh(hotK);m.userData.weich=1;m.frustumCulled=false;m.rotation.y=A;const go=()=>{let t=(T*.055+j/2+i*.21)%1;at(x>0?t:1-t,m.position)};go();m.onBeforeRender=go;g.add(m)}}
  const G2=new THREE.BufferGeometry;G2.setAttribute('position',new THREE.Float32BufferAttribute(pt,3));g.add(new THREE.LineSegments(G2,seiM))})}
 for(const g of hoG.children)g.visible=g.s0<B.s+260&&g.s1>B.s-60}
function hotTaf(g,s,u,a,b){W.pos(s,u,pv);const G=mesh(merge([[cyl(.07,.09,3.4,8),'#8a5832',[-1.2,1.3,0]],[cyl(.07,.09,3.4,8),'#8a5832',[1.2,1.3,0]],[box(2.9,1.7,.08),'#5a3a22',[0,2.2,.02]]]));g.userData.own.push(G.geometry);G.position.set(pv.x,W.T(s,u),pv.z);G.rotation.y=W.lerp(W.A,s)+PI+(u>0?-.35:.35);for(const[t,y,h,c]of[[a,2.55,.8,'#17150f'],[b,1.8,.55,'#c9241b']]){const q=oSign(t,c,2.7,h);q.position.set(0,y,.08);G.add(q);g.userData.own.push(q.geometry)}g.add(G)}
