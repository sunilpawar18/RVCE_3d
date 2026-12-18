// ============ ACTORS: STUDENTS, VEHICLES, METRO TRAIN ============
const students=[],SHIRT=[0x2563eb,0xdc2626,0x16a34a,0x9333ea,0xea580c,0x0d9488,0xdb2777,0x334155,0xf59e0b],SKIN=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524];
function createStudent(){const g=new THREE.Group(),sh=mat(SHIRT[Math.random()*9|0],{roughness:.85}),sk=mat(SKIN[Math.random()*4|0],{roughness:.8}),pa=mat(0x1e293b,{roughness:.85});
const pivot=(x,y,w,h,m,oy)=>{const p=new THREE.Group();p.position.set(x,y,0);const l=new THREE.Mesh(new THREE.BoxGeometry(w,h,w+.04),m);l.position.y=oy;l.castShadow=true;p.add(l);g.add(p);return p};
const ll=pivot(-.16,.82,.18,.8,pa,-.4),rl=pivot(.16,.82,.18,.8,pa,-.4),la=pivot(-.34,1.4,.14,.56,sh,-.26),ra=pivot(.34,1.4,.14,.56,sh,-.26);
const t=new THREE.Mesh(new THREE.BoxGeometry(.5,.68,.28),sh);t.position.y=1.15;t.castShadow=true;g.add(t);
box(.38,.48,.2,mat(0x0f172a),0,1.16,-.22,g,false);const hd=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),sk);hd.position.y=1.72;g.add(hd);
const hr=new THREE.Mesh(new THREE.SphereGeometry(.23,12,8,0,Math.PI*2,0,Math.PI*.55),mat(0x18181b,{roughness:.9}));hr.position.y=1.76;g.add(hr);
return{group:g,leftLegPivot:ll,rightLegPivot:rl,leftArmPivot:la,rightArmPivot:ra}}
const P=(x,z)=>new THREE.Vector3(x,.14,z);
const STUDENT_PATHS=[[P(-12,-39),P(-12,-18),P(-13.5,6),P(-13.5,18.5),P(10,18),P(12,2)],[P(-56,-8),P(-34,-8),P(-12,-8),P(9,-8)],[P(-57,-32),P(-57,2),P(-57,34)],[P(-42,19),P(-12,19),P(9,19),P(9,48)]];
for(let i=0;i<36;i++){const s=createStudent();scene.add(s.group);students.push(Object.assign(s,{curve:new THREE.CatmullRomCurve3(STUDENT_PATHS[i%4],false),t:Math.random(),dir:Math.random()>.5?1:-1,speed:.018+Math.random()*.014,lateralOffset:(Math.random()-.5)*1.4,phase:Math.random()*6.28}))}
[[-60,4],[-59,6],[-42,34],[-41,35.5],[-16,13],[-15,14.5]].forEach(([x,z])=>{const s=createStudent();s.group.position.set(x,.14,z);s.group.rotation.y=Math.random()*6.28;scene.add(s.group)});

const vehicles=[];
function createVehicle(type){const g=new THREE.Group(),hm=mat(0xfef9c3,{emissive:0xfef08a,emissiveIntensity:.4}),tm=mat(0xef4444,{emissive:0xdc2626,emissiveIntensity:.5});headlightMaterials.push(hm);taillightMaterials.push(tm);
const gl=new THREE.MeshStandardMaterial({color:lin(0x1b2430),metalness:.9,roughness:.1,envMapIntensity:1.5}),wm=mat(0x18181b,{roughness:.9});
const wheel=(x,z,r,w)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,14),wm);m.rotation.x=Math.PI/2;m.position.set(x,r,z);g.add(m)};
if(type==='bus'){box(8.2,2.5,2.3,mat(0x0284c7,{roughness:.35,metalness:.3}),0,1.6,0,g);box(8.26,.45,2.34,mat(0xf8fafc),0,1.2,0,g,false);box(7.2,.9,2.36,gl,0,2.05,0,g,false);[[-2.5,1.1],[2.5,1.1],[-2.5,-1.1],[2.5,-1.1]].forEach(p=>wheel(p[0],p[1],.48,.3));box(.1,.3,1.8,hm,4.12,.9,0,g,false);box(.1,.3,1.8,tm,-4.12,.9,0,g,false)}
else if(type==='auto'){box(2.4,.9,1.4,mat(0x15803d,{roughness:.5}),0,.72,0,g);box(1.9,.75,1.35,mat(0xfacc15,{roughness:.5}),-.15,1.5,0,g);[[.8,.62],[.8,-.62],[-.8,0]].forEach(p=>wheel(p[0],p[1],.3,.22))}
else{const cs=[0xf5f5f5,0x1e293b,0xdc2626,0x3b82f6,0x64748b,0xf59e0b],suv=type==='suv';box(suv?4.2:3.8,suv?.88:.72,1.8,mat(cs[Math.random()*6|0],{metalness:.5,roughness:.25,envMapIntensity:1.3}),0,.68,0,g);box(suv?2.6:2.1,suv?.72:.58,1.58,gl,-.2,suv?1.4:1.25,0,g);[[-1.2,.88],[1.2,.88],[-1.2,-.88],[1.2,-.88]].forEach(p=>wheel(p[0],p[1],.34,.24));box(.08,.22,1.4,hm,suv?2.12:1.92,.68,0,g,false);box(.08,.22,1.4,tm,suv?-2.12:-1.92,.68,0,g,false)}
return g}
const LANES=[{z:-44.6,dir:1,speed:22},{z:-48,dir:1,speed:28},{z:-52,dir:-1,speed:26},{z:-55.4,dir:-1,speed:20}];
['car','suv','auto','bus','car','auto','car','suv','car','car','bus','auto','car','suv'].forEach((type,i)=>{const lane=LANES[i%4],m=createVehicle(type);m.position.set(-115+(i*32)%230,.16,lane.z);if(lane.dir===-1)m.rotation.y=Math.PI;scene.add(m);vehicles.push({mesh:m,dir:lane.dir,speed:lane.speed+(Math.random()-.5)*4})});
// Parked cars at Poornima Palace
for(let r=0;r<5;r++)for(let c=0;c<2;c++)if(Math.random()>.25){const pc=createVehicle(Math.random()>.7?'suv':'car');pc.position.set(72.5+c*9,.6,-13+r*6.5);pc.rotation.y=c===0?0:Math.PI;scene.add(pc)}

// Metro train (stops at Pattanagere for a couple of seconds)
const metroTrain=new THREE.Group(),silver=mat(0xe2e8f0,{metalness:.7,roughness:.25,envMapIntensity:1.3}),purple=mat(0x7e22ce,{roughness:.35});
const trainGlass=new THREE.MeshStandardMaterial({color:lin(0x16202b),metalness:.8,roughness:.12,envMapIntensity:1.5,emissive:lin(0xffe7b0),emissiveIntensity:0});nightGlowMats.push(trainGlass);
for(let i=0;i<4;i++){const car=new THREE.Group();box(11.5,2.7,2.7,silver,0,1.4,0,car);box(11.56,.6,2.74,purple,0,.85,0,car,false);box(10.4,.9,2.76,trainGlass,0,1.8,0,car,false);car.position.x=(i-1.5)*12.2;metroTrain.add(car)}
metroTrain.position.set(-110,9.8,-59.5);scene.add(metroTrain);
