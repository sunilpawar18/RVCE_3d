// ============ REALISM: GSAP camera, larger buildings, interiors per building type ============
(()=>{
const Y=new THREE.Vector3(0,1,0);
// camera now starts on the north (metro) side, looking south at the building fronts
DEFAULT_CAM_POS.set(-24,78,-106);camera.position.copy(DEFAULT_CAM_POS);

// ---- 1. Larger, taller buildings (BT Quadrangle and AI-ML keep footprint: they sit close together)
BUILDINGS.forEach(b=>{if(b.h<2)return;const sx=1;
buildingMeshes[b.id].group.scale.set(sx,1.3,sx);{const phi=Math.atan2(-34-b.x,-(-59.5-b.z));buildingMeshes[b.id].group.rotation.y=Math.PI-Math.max(-.5,Math.min(.5,phi))}b.w*=sx;b.d*=sx;b.h*=1.3});

// ---- 2. GSAP camera: eased fly-to, intro swoop, orbit toggle
let camT=null,held=false;const stop=()=>{if(camT){camT.kill();camT=null}};
flyTo=function(tp,off){zoomDist=null;pendingPan.set(0,0,0);flyAnim=null;stop();off=off.clone();off.z=-Math.abs(off.z);const ep=tp.clone().add(off);
camT=gsap.timeline({defaults:{duration:1.7,ease:'power3.inOut'},onComplete:()=>camT=null}).to(camera.position,{x:ep.x,y:ep.y,z:ep.z},0).to(controls.target,{x:tp.x,y:tp.y,z:tp.z},0)};
const dom2=renderer.domElement;
dom2.addEventListener('pointerdown',()=>{held=true;stop()});addEventListener('pointerup',()=>held=false);dom2.addEventListener('wheel',stop,{passive:true});
gsap.from(camera.position,{x:-160,y:230,z:-280,duration:3.4,ease:'power3.out'});

const orb={a:0};let orbT=null,last=0;
function setOrbit(on){if(orbT){orbT.kill();orbT=null}if(!on)return;orb.a=last=0;
orbT=gsap.to(orb,{a:Math.PI*2,duration:75,ease:'none',repeat:-1,onUpdate(){const d=orb.a-last;last=orb.a;if(d<0||held||(camT&&camT.isActive()))return;
const v=camera.position.clone().sub(controls.target).applyAxisAngle(Y,d);camera.position.copy(controls.target).add(v)}})}
{const bar=document.querySelector('.fixed.top-3.right-3'),bt=document.createElement('button');let on=false;
bt.className='glass rounded-xl px-3 py-2 text-xs font-semibold hover:bg-white transition';bt.style.color='#6d28d9';bt.textContent='🔄 Orbit: off';
bt.onclick=()=>{on=!on;setOrbit(on);bt.textContent='🔄 Orbit: '+(on?'on':'off')};bar.appendChild(bt)}

// ---- 3. Bigger interiors with furniture that matches the building
const RG=roomGroup;RG.scale.setScalar(1.3);
const base=[];RG.children.forEach(o=>{const p=o.position;if(p.x>-4.45&&p.x<3.9&&p.z>-2.8&&p.z<4.3&&((p.y>.1&&p.y<1.3)||(p.y<0&&p.y>-.4)))base.push(o)});
let vg=null;
const R=(g,w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z,g,false),M=(h,o)=>mat(h,o),rnd=a=>a[Math.random()*a.length|0];
const cyl=(g,r,h,m,x,y,z,s=14)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,s),m);o.position.set(x,y,z);g.add(o);return o};
const scr=new THREE.MeshBasicMaterial({color:0x3b82f6}),gl=new THREE.MeshStandardMaterial({color:lin(0xbfe3f5),transparent:true,opacity:.35,roughness:.05}),
BM=[0xb91c1c,0x1d4ed8,0x15803d,0xca8a04,0x6d28d9,0x0f766e,0x9a3412,0x374151].map(c=>M(c,{roughness:.8}));
function chair(g,x,z,ry=0,m=steelM){const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;R(c,.45,.05,.45,m,0,.46,0);R(c,.45,.5,.05,m,0,.75,.22);R(c,.05,.44,.05,steelM,0,.22,0);R(c,.4,.03,.4,steelM,0,.03,0);g.add(c)}
const stool=(g,x,z)=>{cyl(g,.18,.05,steelM,x,.62,z);cyl(g,.03,.6,steelM,x,.3,z)};
function shelf(g,x,z){R(g,2.4,2.1,.04,woodD,x,1.05,z-.18);[-1.2,1.2].forEach(o=>R(g,.05,2.1,.4,woodD,x+o,1.05,z));
for(let i=0;i<5;i++){R(g,2.4,.04,.4,woodM,x,.05+i*.42,z);let cx=-1.1;while(cx<1.1){const w=.05+Math.random()*.06,h=.25+Math.random()*.12;R(g,w,h,.25,rnd(BM),x+cx,.07+i*.42+h/2,z-.04);cx+=w+.004}}R(g,2.4,.04,.4,woodM,x,2.1,z)}
const B={
pc:g=>[-1.8,-.2,1.4,3.0].forEach(z=>{R(g,8.2,.05,.7,woodM,-.3,.75,z);[-4.3,3.7].forEach(x=>R(g,.05,.74,.6,steelM,x,.37,z));
for(let i=0;i<6;i++){const x=-3.6+i*1.4;R(g,.55,.34,.03,darkM2,x,1.04,z-.15);R(g,.5,.28,.005,scr,x,1.04,z-.13);R(g,.08,.2,.05,steelM,x,.87,z-.15);R(g,.42,.02,.15,darkM2,x,.78,z+.12);R(g,.07,.02,.1,darkM2,x+.4,.78,z+.12);R(g,.2,.42,.4,darkM2,x+.6,.22,z-.05);chair(g,x,z+.75)}}),
library:g=>{[-2.5,-.9].forEach(z=>[-3.1,-.7,1.7].forEach(x=>shelf(g,x,z)));
[-3,-.2,2.6].forEach(x=>{R(g,1.8,.05,.9,woodM,x,.75,2);[-.8,.8].forEach(o=>[-.35,.35].forEach(d=>R(g,.05,.74,.05,woodD,x+o,.37,2+d)));
R(g,.3,.02,.2,M(0xf8fafc),x-.4,.78,2);R(g,.06,.35,.06,steelM,x+.6,.95,1.8);R(g,.25,.05,.15,M(0x15803d),x+.6,1.14,1.8);chair(g,x-.4,1.25,Math.PI);chair(g,x+.4,2.75)})},
chem:g=>{[.2,2.4].forEach(z=>[-3.2,-.4,2.4].forEach(x=>{R(g,2.2,.84,.9,M(0xe5e7eb),x,.42,z);R(g,2.3,.06,1,M(0x1f2937,{roughness:.3}),x,.87,z);cyl(g,.03,.3,steelM,x,1.05,z-.2);
for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.08,.2,12),new THREE.MeshStandardMaterial({color:lin(rnd([0x22c55e,0xef4444,0x3b82f6,0xf59e0b])),transparent:true,opacity:.7,roughness:.1}));f.position.set(x-.8+i*.5,1.0,z+.1);g.add(f)}
cyl(g,.05,.12,gl,x+.8,.96,z-.1);stool(g,x-.5,z+.8)}));
[-2,.8].forEach(x=>{R(g,1.6,2.3,.8,M(0xe5e7eb),x,1.15,3.95);R(g,1.4,.9,.02,gl,x,1.5,3.54)})},
shop:g=>{[-1.4,.4,2.2].forEach(z=>[-2.9,1.4].forEach(x=>{R(g,2.2,.2,.6,M(0x374151,{metalness:.6,roughness:.4}),x,.95,z);[-.8,.8].forEach(o=>R(g,.5,.9,.5,M(0x6b7280),x+o,.45,z));
R(g,.7,.55,.6,M(0x1d4ed8,{roughness:.4}),x-.8,1.3,z);cyl(g,.16,.2,steelM,x-.4,1.35,z,16).rotation.z=Math.PI/2;R(g,.4,.35,.4,M(0x1d4ed8),x+.8,1.2,z);R(g,.6,.04,.5,M(0xfacc15),x,.01,z+.8)}));
R(g,4,.06,.7,woodD,-1.5,.9,4.1);[-3.4,-.4].forEach(x=>R(g,.06,.9,.6,steelM,x,.45,4.1));R(g,.3,.2,.2,steelM,-2.5,1.03,4.1);R(g,.5,.4,.3,M(0xdc2626),-.6,1.13,4.1)},
food:g=>{R(g,6,1,.8,M(0xb45309),-.2,.5,-2.3);R(g,6.2,.06,.9,whiteM2,-.2,1.03,-2.3);R(g,2,.5,.6,gl,-1.5,1.35,-2.3);[1,2,3].forEach(i=>R(g,.5,.12,.4,steelM,-.2+i*.6,1.12,-2.3));
[-3,-.4,2.2].forEach(x=>[.3,2.3].forEach(z=>{cyl(g,.5,.05,woodM,x,.75,z,24);cyl(g,.05,.72,steelM,x,.37,z);cyl(g,.12,.01,M(0xfafafa),x+.2,.79,z);
[0,1,2,3].forEach(k=>{const a=k*Math.PI/2;chair(g,x+Math.sin(a)*.85,z+Math.cos(a)*.85,a+Math.PI)})}))},
office:g=>{[-3,-.3,2.4].forEach(x=>{R(g,1.6,.05,.8,woodM,x,.75,.6);R(g,.05,.74,.7,woodD,x-.75,.37,.6);R(g,.05,.74,.7,woodD,x+.75,.37,.6);R(g,.5,.32,.03,darkM2,x,1.02,.4);R(g,.45,.26,.005,scr,x,1.02,.42);R(g,.3,.02,.2,M(0xf8fafc),x+.45,.78,.7);chair(g,x,1.3,0,M(0x1e293b))});
[3.4].forEach(x=>[-2,-1.3,-.6].forEach(z=>R(g,.5,1.3,.6,steelM,x,.65,z)));R(g,2.2,.4,.8,M(0x1e40af),-2.5,.3,3.6);R(g,2.2,.5,.2,M(0x1e40af),-2.5,.65,3.95);R(g,.9,.35,.5,woodD,-.5,.2,3.5);
cyl(g,.15,.3,M(0xb45309),1.5,.15,3.6);const lf=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),M(0x2f7a3a));lf.position.set(1.5,.6,3.6);g.add(lf)},
hostel:g=>{[-1.2,1.4].forEach(z=>[-3.4,-1.4,.6].forEach(x=>{[-.5,.5].forEach(a=>[-1,1].forEach(c=>R(g,.05,1.8,.05,steelM,x+a,.9,z+c)));
[.35,1.25].forEach(y=>{R(g,1,.15,2,M(0xf1f5f9),x,y,z);R(g,.96,.05,1.3,M(rnd([0x2563eb,0xdc2626,0x16a34a,0x7c3aed])),x,y+.1,z+.3);R(g,.5,.08,.3,M(0xffffff),x,y+.1,z-.8)})}));
[-3,-.5,2].forEach(x=>{R(g,1.2,.04,.6,woodM,x,.75,3.6);R(g,.04,.74,.6,woodD,x-.58,.37,3.6);R(g,.04,.74,.6,woodD,x+.58,.37,3.6);chair(g,x,3.1,Math.PI)})},
draft:g=>[-1.3,.4,2.1].forEach(z=>[-3,-.2,2.6].forEach(x=>{const t=R(g,1.5,.04,1,M(0xe7e0cf),x,.95,z);t.rotation.x=-.35;const p=R(g,1.3,.005,.85,M(0xffffff),x,.98,z);p.rotation.x=-.35;
[-.6,.6].forEach(o=>R(g,.05,.9,.05,steelM,x+o,.45,z));stool(g,x,z+.85)}))};
const KIND=b=>{const n=b.name.toLowerCase();if(b.category==='food')return'food';if(b.category==='hostel')return'hostel';if(b.category==='admin')return'office';
if(n.includes('library'))return'library';if(n.includes('chem'))return'chem';if(/mech|workshop/.test(n))return'shop';if(n.includes('civil'))return'draft';
if(/cse|ai-ml|ase|ise|ete|ece|eee|incub/.test(n))return'pc';return null};
const TAG={pc:'Computer Lab',library:'Reading Hall',chem:'Chemistry Lab',shop:'Workshop',food:'Dining Hall',office:'Office',hostel:'Hostel Room',draft:'Drawing Studio'};
const _t=setClassroomTheme;setClassroomTheme=function(b){_t(b);if(vg){RG.remove(vg);vg=null}base.forEach(o=>o.visible=true);const k=KIND(b);if(!k)return;
base.forEach(o=>o.visible=false);vg=new THREE.Group();B[k](vg);RG.add(vg);document.getElementById('room-hud').textContent=TAG[k]+' '+(200+b.id)+' · '+b.name};
const _e=enterClassroom;enterClassroom=function(id){_e(id);setTimeout(()=>{if(inClassroom){controls.maxDistance=5.5;controls.update()}},330)};

// ---- 4. Wider gaps (footprints back to original, buildings stay taller), high mouse sensitivity, black roads, black jet
controls.rotateSpeed=2.6;controls.panSpeed=1.8;controls.dampingFactor=.09;
const blk=lin(0x0a0a0b);
[mysore.material,roadMat].forEach(m=>{m.map=null;m.color.copy(blk);m.roughness=.75;m.needsUpdate=true});
jetGroup.traverse(o=>{if(o.material&&o.material.color){o.material.color.copy(lin(0x0d0d0e));o.material.needsUpdate=true}});

// ---- 5. Bigger green lawn so every building (incl. AI-ML, Poornima Palace) sits on grass
lawn.scale.set(190/126,1,108/102);lawn.position.set(3,-.05,12);lawn.material.map.repeat.set(10*190/126,8*108/102);

// ---- 6. Black walking route instead of green
routeMat.color.copy(lin(0x060607));routeMat.emissive.copy(lin(0x000000));routeMat.emissiveIntensity=0;routeMat.needsUpdate=true;
arrowMat.color.copy(lin(0xe5e7eb));
{const rb2=document.getElementById('btn-route');rb2.style.color='#111';rb2.style.setProperty('--tw-ring-color','rgba(15,15,15,.45)');
rb2.firstElementChild.className='w-2.5 h-2.5 rounded-full';rb2.firstElementChild.style.background='#000';rb2.lastElementChild.textContent='Black route'}
})();