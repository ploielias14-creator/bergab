/* ---------- Tempo-Gefühl ----------
   Schneller aussehen, ohne schneller zu sein: Die Kamera geht mit dem Tempo tiefer und näher heran, das Sichtfeld wird weit, der Boden rauscht dadurch dichter vorbei.
   Dazu Fahrtwind-Striche, die in der Landschaft stehen, und Staub hinter dem Hinterrad */
const TGN=40,tgG=new THREE.BufferGeometry,tgM=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),tgP=Array.from({length:TGN},()=>new V3(0,-999,0)),tgO=new THREE.Mesh(tgG,tgM),tgD=new V3,tgS=new V3,tgV=new V3;
tgG.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(TGN*12),3));tgG.setIndex(Array.from({length:TGN},(_,i)=>[0,1,2,2,1,3].map(k=>i*4+k)).flat());tgO.frustumCulled=false;tgO.visible=false;tgO.userData.weich=1;SC.add(tgO);
/* 0 bis 1.5: wie stark das Tempo gerade wirkt */
const tgK=()=>mode==='play'&&!B.dead&&!B.done&&!calm?clamp((B.v-5)/11,0,1.15)*[.35,1,1.45][S.set.tg]:0;
function tempoCam(dt){cam.s=(cam.s||0)+(tgK()-(cam.s||0))*Math.min(1,dt*2.6);/* beim Beschleunigen bleibt die Kamera kurz zurück */cam.lv=(cam.lv||0)+(B.v-(cam.lv||0))*Math.min(1,dt*1.8);cam.lg=mode==='play'&&!B.dead&&!calm?clamp((B.v-cam.lv)*.11,-.35,.7):0;return cam.s}
function tempo(dt){const k=cam.s||0,on=k>.3&&mode==='play'&&!FO&&!BT;tgO.visible=on;if(!on)return;tgM.opacity=(TM.sn?.5:.34)*ss(.25,.85,k);const A=B.ph,sx=Math.cos(A),sz=-Math.sin(A),m=B.g?Math.tan(clamp(B.pit,-1,1)):B.vy/Math.max(4,B.v);tgD.set(Math.sin(A),clamp(m,-1.2,1.2),Math.cos(A)).normalize();const L=clamp(B.v*.085,.5,2.2),a=tgG.attributes.position;
 for(let i=0;i<TGN;i++){const p=tgP[i],d=tgV.copy(p).sub(CA.position).dot(tgD);if(d<-L||d>46||p.y<-900){const r=Math.random,u=(r()<.5?-1:1)*(1.7+r()*6.5),f=(p.y<-900||d>46?2:16)+r()*24;p.copy(CA.position).addScaledVector(tgD,f);p.x+=sx*u;p.z+=sz*u;p.y+=-1.6+r()*r()*5.2}
  tgV.copy(CA.position).sub(p);tgS.crossVectors(tgD,tgV).normalize().multiplyScalar(.006+.0011*tgV.length());for(let j=0;j<4;j++){const e=j>1?L:0,z=j%2?1:-1;a.setXYZ(i*4+j,p.x+tgD.x*e+tgS.x*z,p.y+tgD.y*e+tgS.y*z,p.z+tgD.z*e+tgS.z*z)}}
 a.needsUpdate=true;if(B.g&&k>.55&&Math.random()<dt*16*k)puff(1,.8)}
