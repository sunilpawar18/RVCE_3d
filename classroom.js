// ============ CLASSROOM INTERIOR ============
// A detailed classroom is built once, far below the campus (hidden). "Enter classroom" teleports the camera into it.
const ROOM={W:12,D:9,H:3.4};
const roomGroup=new THREE.Group();roomGroup.position.set(0,-300,0);roomGroup.visible=false;scene.add(roomGroup);
let inClassroom=false,roomSaved=null;
const roomFans=[],roomHands={};
const rb=(w,h,d,m,x,y,z,p)=>box(w,h,d,m,x,y,z,p||roomGroup,false);

// ---------- textures ----------
const plasterCv=(()=>{const c=cv(256,256),x=c.getContext('2d');x.fillStyle='#ece7da';x.fillRect(0,0,256,256);
for(let i=0;i<3500;i++){x.fillStyle=Math.random()>.5?'rgba(255,255,255,.06)':'rgba(90,70,40,.05)';x.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*3,2+Math.random()*3)}return c})();
const floorCv=(()=>{const c=cv(512,512),x=c.getContext('2d');
for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=196+Math.random()*16|0;x.fillStyle=`rgb(${v},${v-4},${v-14})`;x.fillRect(i*256,j*256,256,256);
for(let k=0;k<700;k++){x.fillStyle='rgba(255,255,255,.05)';x.fillRect(i*256+Math.random()*256,j*256+Math.random()*256,2,2)}}
x.strokeStyle='#8f8a7e';x.lineWidth=4;x.strokeRect(0,0,512,512);x.beginPath();x.moveTo(256,0);x.lineTo(256,512);x.moveTo(0,256);x.lineTo(512,256);x.stroke();return c})();
const woodCv=(()=>{const c=cv(256,128),x=c.getContext('2d');x.fillStyle='#a9763e';x.fillRect(0,0,256,128);
for(let i=0;i<70;i++){x.strokeStyle=`rgba(${60+Math.random()*40},${30+Math.random()*20},10,${.1+Math.random()*.15})`;x.lineWidth=1+Math.random()*1.5;x.beginPath();const y=Math.random()*128;x.moveTo(0,y);x.bezierCurveTo(80,y+Math.random()*8-4,170,y+Math.random()*8-4,256,y+Math.random()*6-3);x.stroke()}return c})();
const boardCanvas=cv(1024,256),boardTex=tex(boardCanvas),screenCanvas=cv(512,320),screenTex=tex(screenCanvas);
const wbCv=(()=>{const c=cv(512,256),x=c.getContext('2d');x.fillStyle='#f7f8f6';x.fillRect(0,0,512,256);
['#1d4ed8','#dc2626','#16a34a'].forEach((col,k)=>{x.strokeStyle=col;x.lineWidth=3;x.beginPath();let px=30,py=50+k*70;x.moveTo(px,py);for(let i=0;i<9;i++){px+=44;py+=Math.random()*30-15;x.lineTo(px,py)}x.stroke()});
x.strokeStyle='#1d4ed8';x.strokeRect(300,20,160,90);return c})();
const corkCv=(()=>{const c=cv(512,256),x=c.getContext('2d');x.fillStyle='#b98a56';x.fillRect(0,0,512,256);
for(let i=0;i<2500;i++){x.fillStyle=Math.random()>.5?'rgba(80,50,20,.25)':'rgba(230,190,130,.3)';x.fillRect(Math.random()*512,Math.random()*256,2,2)}
const cols=['#fff','#fde68a','#bfdbfe','#fecaca','#d9f99d'];for(let i=0;i<9;i++){const px=20+(i%5)*98,py=24+Math.floor(i/5)*118+Math.random()*10;x.save();x.translate(px+40,py+50);x.rotate(Math.random()*.16-.08);x.fillStyle=cols[i%5];x.fillRect(-40,-50,80,100);
x.fillStyle='rgba(30,30,30,.55)';for(let l=0;l<7;l++)x.fillRect(-32,-40+l*12,50+Math.random()*14,3);x.fillStyle='#dc2626';x.beginPath();x.arc(0,-46,4,0,7);x.fill();x.restore()}return c})();
function windowViewCanvas(kind){const c=cv(256,256),x=c.getContext('2d');
const sky={day:['#6bb8ee','#cfe8f8'],sunset:['#3b2a7a','#f08a4b'],night:['#030614','#1a2a55']}[kind];
const g=x.createLinearGradient(0,0,0,170);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);x.fillStyle=g;x.fillRect(0,0,256,256);
if(kind==='night'){for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,'+(.4+Math.random()*.6)+')';x.fillRect(Math.random()*256,Math.random()*120,1.3,1.3)}x.fillStyle='#e8ecff';x.beginPath();x.arc(200,40,9,0,7);x.fill()}
if(kind==='day'){x.fillStyle='rgba(255,255,255,.85)';[[50,50,26],[80,56,20],[190,34,22],[215,40,16]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()})}
x.fillStyle=kind==='day'?'#b7a98c':kind==='sunset'?'#3a2a3c':'#0d1220';x.fillRect(20,110,90,70);x.fillRect(120,125,70,55);
if(kind==='night'){x.fillStyle='#ffd98a';for(let i=0;i<14;i++)x.fillRect(26+(i%7)*12,116+Math.floor(i/7)*16,6,8)}
x.fillStyle=kind==='day'?'#5f9444':kind==='sunset'?'#2c2a2e':'#0a0f0c';x.fillRect(0,175,256,81);
const tc=kind==='day'?['#2f6a31','#3c8a3d']:kind==='sunset'?['#1d2a24']:['#0b140f'];
for(let i=0;i<14;i++){x.fillStyle=tc[i%tc.length];x.beginPath();x.arc(i*20+Math.random()*10,165+Math.random()*18,14+Math.random()*12,0,7);x.fill()}
return c}
const windowViews={day:tex(windowViewCanvas('day')),sunset:tex(windowViewCanvas('sunset')),night:tex(windowViewCanvas('night'))};
const patchTex=(()=>{const c=cv(256,256),x=c.getContext('2d');if('filter' in x)x.filter='blur(4px)';
for(let i=0;i<3;i++)for(let j=0;j<2;j++){const px=14+i*80,py=14+j*114,g=x.createLinearGradient(px,py,px+70,py+104);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(1,'rgba(255,220,150,.55)');x.fillStyle=g;x.fillRect(px,py,70,104)}return tex(c)})();

// ---------- materials ----------
const plasterM=new THREE.MeshStandardMaterial({map:tex(plasterCv,3,1.5),roughness:.95});
const dadoM=mat(0x2f6f6b,{roughness:.55}),trimM2=mat(0xf1eee6,{roughness:.6});
const floorM=new THREE.MeshStandardMaterial({map:tex(floorCv,ROOM.W/1.2,ROOM.D/1.2),roughness:.35});
const ceilM=mat(0xf4f2ec,{roughness:.9}),woodM=new THREE.MeshStandardMaterial({map:tex(woodCv),roughness:.55}),woodD=mat(0x5a3a22,{roughness:.6});
const steelM=mat(0x2f3640,{metalness:.6,roughness:.4}),darkM2=mat(0x1b1f24,{roughness:.6}),greyM=mat(0x8d949c,{metalness:.4,roughness:.5}),whiteM2=mat(0xf5f5f2,{roughness:.5});
const roomGlass=new THREE.MeshStandardMaterial({color:lin(0xcfe6f2),transparent:true,opacity:.18,roughness:.05,metalness:.2});
const viewM=new THREE.MeshBasicMaterial({map:windowViews.day});
const tubeM=new THREE.MeshBasicMaterial({color:0xfffbe8});

// ---------- shell ----------
{const {W,D,H}=ROOM;
const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),floorM);fl.rotation.x=-Math.PI/2;roomGroup.add(fl);
rb(W+.6,.2,D+.6,ceilM,0,H+.1,0);
rb(W+.6,H,.3,plasterM,0,H/2,-D/2-.15);rb(W+.6,H,.3,plasterM,0,H/2,D/2+.15);rb(.3,H,D,plasterM,-W/2-.15,H/2,0);
const ex=W/2+.15;rb(.3,1,D,dadoM,ex,.5,0);rb(.3,.9,D,plasterM,ex,H-.45,0);
[[-4.125,.75],[-1.4,.9],[1.4,.9],[4.125,.75]].forEach(([z,w])=>rb(.3,1.5,w,plasterM,ex,1.75,z));
// dado paint and trim on the other walls
[[W,.04,-D/2+.02,0],[W,.04,D/2-.02,0]].forEach(([w,t,z])=>{rb(w,1.1,t,dadoM,0,.55,z);rb(w,.05,t+.01,trimM2,0,1.12,z)});
rb(.04,1.1,D,dadoM,-W/2+.02,.55,0);rb(.05,.05,D,trimM2,-W/2+.025,1.12,0);
rb(W,.12,.03,trimM2,0,.06,-D/2+.02);rb(W,.12,.03,trimM2,0,.06,D/2-.02);
[-3,0,3].forEach(z=>rb(W,.16,.22,ceilM,0,H-.08,z));
// windows on the east wall
const frameM=mat(0xd9dde2,{metalness:.5,roughness:.35}),wx=W/2-.1;
[-2.8,0,2.8].forEach(zc=>{
rb(.03,1.4,1.8,roomGlass,wx,1.75,zc);rb(.08,.07,1.95,frameM,wx,2.5,zc);rb(.18,.06,2.05,trimM2,wx,1.0,zc);
[-.95,.95,0].forEach(o=>rb(.08,1.5,.07,frameM,wx,1.75,zc+o));rb(.06,.05,1.9,frameM,wx,1.75,zc);
for(let i=0;i<5;i++)rb(.02,1.5,.02,darkM2,W/2+.04,1.75,zc-.8+i*.4);
const v=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.6),viewM);v.rotation.y=-Math.PI/2;v.position.set(W/2+.4,1.75,zc);roomGroup.add(v);
const pg=new THREE.Group();pg.position.set(W/2-3,.025,zc);pg.rotation.y=-.3;const pm=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.3),new THREE.MeshBasicMaterial({map:patchTex,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));pm.rotation.x=-Math.PI/2;pm.name='patch';pg.add(pm);roomGroup.add(pg)});
}
// ---------- front of class: dais, boards, screen ----------
{const {W,D,H}=ROOM,zf=-D/2;
rb(7.4,.15,1.6,woodM,.4,.075,zf+.8);
rb(5.1,1.6,.08,woodD,.9,1.75,zf+.04);const bd=new THREE.Mesh(new THREE.PlaneGeometry(4.9,1.4),new THREE.MeshStandardMaterial({map:boardTex,roughness:.9}));bd.position.set(.9,1.75,zf+.085);roomGroup.add(bd);
rb(4.9,.05,.12,woodD,.9,1.0,zf+.1);[[.3,'#f5f5ee'],[1.1,'#e8d36a'],[1.9,'#f0a0a0']].forEach(([o,c])=>rb(.14,.03,.03,mat(parseInt(c.slice(1),16)),o,1.03,zf+.12));
rb(2.0,1.35,.06,greyM,4.6,1.75,zf+.03);const wb=new THREE.Mesh(new THREE.PlaneGeometry(1.88,1.23),new THREE.MeshStandardMaterial({map:tex(wbCv),roughness:.25}));wb.position.set(4.6,1.75,zf+.065);roomGroup.add(wb);
rb(3.2,.12,.14,darkM2,-3.9,2.9,zf+.1);const sc=new THREE.Mesh(new THREE.PlaneGeometry(3.0,1.85),new THREE.MeshBasicMaterial({map:screenTex}));sc.position.set(-3.9,1.95,zf+.07);roomGroup.add(sc);
// teacher table, laptop, chair
rb(1.5,.05,.7,woodM,-2.0,.95,zf+1.1);[-.7,.7].forEach(x=>[-.3,.3].forEach(z=>rb(.05,.8,.05,steelM,-2.0+x,.55,zf+1.1+z)));
rb(.36,.02,.25,darkM2,-2.1,.995,zf+1.1);const lid=rb(.36,.24,.015,darkM2,-2.1,1.12,zf+.98);lid.rotation.x=-.25;
rb(.45,.05,.45,woodD,-2.0,.62,zf+1.85);rb(.45,.5,.05,woodD,-2.0,.9,zf+2.05);
// projector hanging from ceiling
rb(.05,.5,.05,darkM2,-3.0,H-.25,-.4);rb(.5,.14,.36,whiteM2,-3.0,H-.57,-.4);const ln=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,12),darkM2);ln.rotation.x=Math.PI/2;ln.position.set(-3.0,H-.57,-.6);roomGroup.add(ln);
}
// ---------- lights and fans ----------
{const {H}=ROOM;
[-1.7,1.5].forEach(x=>[-2.8,0,2.8].forEach(z=>{rb(1.3,.06,.2,greyM,x,H-.03,z);rb(1.25,.02,.15,tubeM,x,H-.07,z)}));
[[-3.4,-1.4],[3.2,-1.4],[-3.4,1.4],[3.2,1.4]].forEach(([x,z])=>{const g=new THREE.Group();g.position.set(x,H,z);roomGroup.add(g);rb(.04,.3,.04,darkM2,0,-.15,0,g);
const hub=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.08,14),darkM2);hub.position.y=-.34;g.add(hub);
const rot=new THREE.Group();rot.position.y=-.34;g.add(rot);for(let k=0;k<3;k++){const a=new THREE.Group();a.rotation.y=k*Math.PI*2/3;rb(.95,.015,.18,whiteM2,.6,0,0,a);rot.add(a)}roomFans.push(rot)});
[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(([x,z])=>{const l=new THREE.PointLight(0xfff1d6,1.05,20,1.2);l.position.set(x,H-.5,z);roomGroup.add(l)});
}
// ---------- bench and desk units ----------
const deskNotebooks=[0x2563eb,0xdc2626,0x16a34a,0xf59e0b];
function benchUnit(cx,cz){rb(2.0,.04,.5,woodM,cx,.76,cz);rb(2.0,.32,.02,woodM,cx,.6,cz-.24);
[-.95,.95].forEach(o=>[-.2,.2].forEach(d=>rb(.04,.74,.04,steelM,cx+o,.37,cz+d)));
rb(2.0,.05,.3,woodM,cx,.45,cz+.6);[-.95,.95].forEach(o=>[.52,.68].forEach(d=>rb(.04,.43,.04,steelM,cx+o,.215,cz+d)));
[-.95,.95].forEach(o=>rb(.03,.03,.45,steelM,cx+o,.3,cz+.3));
[-.5,.5].forEach(off=>{if(Math.random()>.58)return;const s=createStudent();s.group.rotation.y=Math.PI;s.group.position.set(cx+off,-.29,cz+.68);
s.leftLegPivot.rotation.x=s.rightLegPivot.rotation.x=-1.45;s.leftArmPivot.rotation.x=s.rightArmPivot.rotation.x=-1.15;roomGroup.add(s.group);
const nb=rb(.3,.015,.22,mat(deskNotebooks[Math.random()*4|0],{roughness:.7}),cx+off,.79,cz+.02);nb.rotation.y=Math.random()*.4-.2;
if(Math.random()>.6){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.2,10),mat(0x3b82f6,{roughness:.3}));bt.position.set(cx+off+.35,.88,cz-.1);roomGroup.add(bt)}})}
[-3.3,-.3,2.7].forEach(cx=>[-1.9,-.55,.8,2.15,3.5].forEach(cz=>benchUnit(cx,cz)));
{const t=createStudent();t.group.position.set(1.4,.15,-3.95);t.group.rotation.y=Math.PI;t.rightArmPivot.rotation.x=-2.5;roomGroup.add(t.group)}
// ---------- back and side wall details ----------
{const {W,D}=ROOM;
const cg=new THREE.Group();cg.position.set(0,2.75,D/2-.05);cg.rotation.y=Math.PI;roomGroup.add(cg);
const face=new THREE.Mesh(new THREE.CircleGeometry(.3,32),whiteM2);cg.add(face);const ring=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,8,32),darkM2);cg.add(ring);
for(let i=0;i<12;i++){const a=i/12*Math.PI*2;rb(.012,i%3?.03:.06,.004,darkM2,Math.sin(a)*.25,Math.cos(a)*.25,.006,cg)}
const mkHand=(len,w)=>{const p=new THREE.Group();p.position.z=.012;rb(w,len,.004,darkM2,0,len/2-.02,0,p);cg.add(p);return p};roomHands.h=mkHand(.15,.018);roomHands.m=mkHand(.23,.012);
rb(1.2,2.0,.5,greyM,-4.8,1.0,D/2-.28);rb(.02,1.9,.02,darkM2,-4.8,1.0,D/2-.52);rb(.05,.2,.03,darkM2,-4.65,1.0,D/2-.54);
const bin=new THREE.Mesh(new THREE.CylinderGeometry(.18,.15,.42,14),mat(0x1d4ed8,{roughness:.6}));bin.position.set(5.2,.21,D/2-.4);roomGroup.add(bin);
const tt=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.9),new THREE.MeshStandardMaterial({map:tex(corkCv),roughness:.9}));tt.rotation.y=Math.PI;tt.position.set(2.6,1.9,D/2-.03);roomGroup.add(tt);
// door, notice board, extinguisher on the west wall
const wx=-W/2;rb(.08,2.25,1.25,woodD,wx+.04,1.125,3.2);rb(.05,2.1,1.0,woodM,wx+.07,1.05,3.2);rb(.1,.03,.2,greyM,wx+.14,1.0,2.75);
rb(.05,1.0,2.0,woodD,wx+.025,1.8,-1.4);const nbp=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.9),new THREE.MeshStandardMaterial({map:tex(corkCv),roughness:.9}));nbp.rotation.y=Math.PI/2;nbp.position.set(wx+.06,1.8,-1.4);roomGroup.add(nbp);
const ex=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.45,12),mat(0xc62828,{roughness:.4,metalness:.3}));ex.position.set(wx+.12,1.0,1.9);roomGroup.add(ex);rb(.06,.08,.06,darkM2,wx+.12,1.27,1.9);
rb(.03,.3,.2,whiteM2,wx+.03,1.3,1.35);[0,1,2].forEach(i=>rb(.02,.04,.04,darkM2,wx+.05,1.4-i*.08,1.35));
}

// ---------- theming, lighting, enter / exit ----------
function formulaFor(n){n=n.toLowerCase();
if(n.includes('civil'))return['σ = P / A     M / I = σ / y','Δ = P·L / (A·E)'];
if(n.includes('mech'))return['Q = m · c · ΔT','η = W_out / Q_in'];
if(n.includes('eee')||n.includes('ece')||n.includes('ete'))return['V = I · R     P = V · I','Z = R + jωL + 1/(jωC)'];
if(n.includes('cse')||n.includes('ai-ml')||n.includes('ase')||n.includes('ise'))return['T(n) = O(n log n)','f(x) = σ(Wx + b)'];
if(n.includes('chem'))return['PV = nRT','ΔG = ΔH − TΔS'];
if(n.includes('bt')||n.includes('library'))return['DNA → RNA → Protein','v = Vmax·[S] / (Km + [S])'];
return['E = m c²','∫ f(x) dx = F(b) − F(a)']}
function setClassroomTheme(b){
const col=new THREE.Color(real(b.color)).multiplyScalar(.62);dadoM.color.copy(col.convertSRGBToLinear());
const c=boardCanvas,x=c.getContext('2d'),W=c.width,H=c.height,g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2b4538');g.addColorStop(1,'#1f362b');x.fillStyle=g;x.fillRect(0,0,W,H);
for(let i=0;i<260;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.05+')';x.beginPath();x.ellipse(Math.random()*W,Math.random()*H,20+Math.random()*60,3+Math.random()*8,Math.random()*3,0,7);x.fill()}
const font='"Segoe Print","Bradley Hand","Comic Sans MS",cursive';x.textBaseline='middle';x.textAlign='left';x.fillStyle='rgba(245,245,235,.93)';x.font='bold 54px '+font;x.fillText(b.name,48,62);
x.fillRect(48,96,Math.min(W-96,x.measureText(b.name).width),3);x.font='40px '+font;formulaFor(b.name).forEach((t,i)=>x.fillText(t,60,150+i*54));
x.fillStyle='rgba(250,220,120,.9)';x.font='30px '+font;x.textAlign='right';x.fillText('Unit 3 · Module 2',W-40,40);boardTex.needsUpdate=true;
const s=screenCanvas.getContext('2d'),sg=s.createLinearGradient(0,0,512,320);sg.addColorStop(0,'#0f2a5c');sg.addColorStop(1,'#1d4ed8');s.fillStyle=sg;s.fillRect(0,0,512,320);
s.fillStyle='#fff';s.textAlign='left';s.textBaseline='middle';s.font='bold 34px Inter,system-ui,sans-serif';s.fillText(b.name.length>26?b.name.slice(0,25)+'…':b.name,34,90);s.fillStyle='#fbbf24';s.fillRect(34,122,90,5);
s.fillStyle='#dbeafe';s.font='22px Inter,system-ui,sans-serif';s.fillText('RV College of Engineering · Semester V',34,166);s.fillText('•  Course outcomes & syllabus overview',34,216);s.fillText('•  Lab schedule and internal assessment',34,250);screenTex.needsUpdate=true;
byIdRoom('room-hud').textContent='Room '+(200+b.id)+' · '+b.name}
function byIdRoom(i){return document.getElementById(i)}
function updateClassroomLighting(key){viewM.map=windowViews[key];viewM.needsUpdate=true;
roomGroup.traverse(o=>{if(o.name==='patch'){o.parent.visible=key!=='night';o.material.opacity=key==='day'?.5:.32;o.material.color.setHex(key==='day'?0xffffff:0xffa55a)}})}
function updateRoom(dt){if(!inClassroom)return;roomFans.forEach((f,i)=>f.rotation.y+=dt*(9+i*.4));
const d=new Date(),m=d.getMinutes()+d.getSeconds()/60,h=(d.getHours()%12)+m/60;roomHands.m.rotation.z=-m/60*Math.PI*2;roomHands.h.rotation.z=-h/12*Math.PI*2}
function fadeThen(fn){const f=document.getElementById('fade');f.style.opacity='1';setTimeout(()=>{fn();requestAnimationFrame(()=>{f.style.opacity='0'})},230)}
function enterClassroom(id){if(inClassroom||!buildingMeshes[id])return;const b=buildingMeshes[id].data;fadeThen(()=>{
inClassroom=true;document.body.classList.add('in-room');setClassroomTheme(b);
roomSaved={pos:camera.position.clone(),tgt:controls.target.clone(),min:controls.minDistance,max:controls.maxDistance,minP:controls.minPolarAngle,maxP:controls.maxPolarAngle,pan:controls.enablePan,near:camera.near};
roomGroup.visible=true;sunLight.visible=false;rimLight.visible=false;scene.environment=null;camera.near=.1;camera.updateProjectionMatrix();
const o=roomGroup.position;controls.minDistance=.6;controls.maxDistance=3.8;controls.minPolarAngle=.35;controls.maxPolarAngle=1.72;controls.enablePan=false;
controls.target.set(o.x,o.y+1.15,o.z+.2);camera.position.set(o.x+1.8,o.y+1.5,o.z+2.8);flyAnim=null;zoomDist=null;pendingPan.set(0,0,0);
labelsContainer.style.display='none';controls.update()})}
function exitClassroom(){if(!inClassroom)return;fadeThen(()=>{
inClassroom=false;document.body.classList.remove('in-room');roomGroup.visible=false;sunLight.visible=true;rimLight.visible=true;scene.environment=envRT.texture;
camera.near=roomSaved.near;camera.updateProjectionMatrix();controls.minDistance=roomSaved.min;controls.maxDistance=roomSaved.max;controls.minPolarAngle=roomSaved.minP;controls.maxPolarAngle=roomSaved.maxP;controls.enablePan=roomSaved.pan;
camera.position.copy(roomSaved.pos);controls.target.copy(roomSaved.tgt);flyAnim=null;zoomDist=null;pendingPan.set(0,0,0);
labelsContainer.style.display=labelsVisible?'block':'none';controls.update()})}
