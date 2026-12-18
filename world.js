// ============ GROUND, ROADS, METRO LINE, COMPOUND WALL, GREEN ROUTE ============
const groundGroup=new THREE.Group();scene.add(groundGroup);
const outerGround=new THREE.Mesh(new THREE.PlaneGeometry(460,360),mat(0xcfcdb4,{roughness:.96}));outerGround.rotation.x=-Math.PI/2;outerGround.position.y=-.12;outerGround.receiveShadow=true;groundGroup.add(outerGround);
const lawn=box(126,.2,102,new THREE.MeshStandardMaterial({map:grassTexture(),roughness:.95}),-16,-.05,9,groundGroup,false);lawn.receiveShadow=true;
const mysore=box(300,.26,15,new THREE.MeshStandardMaterial({map:asphaltTexture(),roughness:.8}),10,.02,-50,groundGroup,false);mysore.receiveShadow=true;
const curbM=mat(0xcbd0d8,{roughness:.8});
[-42.2,-57.8].forEach(z=>{const c=box(300,.36,1.2,curbM,10,.1,z,groundGroup,false);c.receiveShadow=true});
const yellowM=new THREE.MeshBasicMaterial({color:0xfacc15}),whiteM=new THREE.MeshBasicMaterial({color:0xf1f5f9});
for(let x=-130;x<150;x+=6){const a=new THREE.Mesh(new THREE.BoxGeometry(3.2,.04,.35),yellowM);a.position.set(x,.17,-50);groundGroup.add(a);
[-53.7,-46.3].forEach(lz=>{const l=new THREE.Mesh(new THREE.BoxGeometry(2.2,.04,.2),whiteM);l.position.set(x+1.5,.17,lz);groundGroup.add(l)})}
// zebra crossing at the gate
for(let i=-3;i<=3;i++){const z=new THREE.Mesh(new THREE.BoxGeometry(.7,.04,7),whiteM);z.position.set(-12+i*1.3,.17,-50);groundGroup.add(z)}

// Metro viaduct
const concrete=mat(0xcfd2d6,{roughness:.75});
box(300,1.5,5.6,concrete,10,9,-59.5,scene);
[-62.2,-56.8].forEach(pz=>box(300,.9,.35,mat(0x9ca3af,{roughness:.7}),10,10.1,pz,scene,false));
for(let x=-115;x<=135;x+=26){const p=new THREE.Mesh(new THREE.CylinderGeometry(.95,1.15,9,12),concrete);p.position.set(x,4.5,-59.5);p.castShadow=true;scene.add(p);box(3.4,.7,4.2,concrete,x,8.6,-59.5,scene)}
// Pattanagere station
const stationMat=mat(0xf1f5f9,{roughness:.4,emissive:0xfff0cc});stationMat.emissiveIntensity=0;stationMat.userData.k=.35;nightGlowMats.push(stationMat);
box(32,5.2,9.5,stationMat,-34,9.8,-59.5);
box(32.2,3,.2,new THREE.MeshStandardMaterial({color:lin(0x7fb2d6),transparent:true,opacity:.55,roughness:.1,metalness:.6,envMapIntensity:1.6}),-34,9.9,-54.7,scene,false);
box(34,1.1,11.2,mat(0x6b21a8,{roughness:.35,metalness:.2}),-34,12.8,-59.5);
for(let i=0;i<9;i++)box(.45,5.2,.45,mat(0x6b21a8),-48+i*4,9.8,-54.5);
const stSign=textPlane('PATTANAGERE',14,1.8,'#6b21a8','#ffffff');stSign.position.set(-34,12.2,-53.8);scene.add(stSign);
const stairs=box(4.2,.65,10.5,mat(0x9333ea,{roughness:.5}),-22,4.8,-50.5);stairs.rotation.x=.72;

// Internal campus roads
const roadMat=new THREE.MeshStandardMaterial({map:asphaltTexture(),roughness:.88});roadMat.map.repeat.set(4,1);
function road(x,z,w,d){const s=box(w,.14,d,roadMat,x,.06,z,groundGroup,false);s.receiveShadow=true}
[[-57,-2,2.8,78],[9,10,2.6,34],[9,44,2.6,26],[62,6,3.6,102],[-34,-31,46,2.4],[-32,-8,52,2.6],[-32,6,52,2.4],[-24,19,42,2.2],[24,42,22,2],[66,-2,8,2.6]].forEach(r=>road(...r));

// Compound wall (north and east) and main gate
const wallM=mat(0xe9e4d6,{roughness:.8}),capM=mat(0xa83a32,{roughness:.7});
function wallRun(ax,az,bx,bz){const L=Math.hypot(bx-ax,bz-az),a=Math.atan2(bz-az,bx-ax);const w=box(L,1.8,.5,wallM,(ax+bx)/2,.9,(az+bz)/2,groundGroup);w.rotation.y=-a;const c=box(L,.25,.8,capM,(ax+bx)/2,1.9,(az+bz)/2,groundGroup);c.rotation.y=-a;
for(let t=0;t<=L;t+=6){box(.8,2.1,.8,wallM,ax+(bx-ax)*t/L,1.05,az+(bz-az)*t/L,groundGroup)}}
wallRun(-80,-40.5,-16.5,-40.5);wallRun(-7.5,-40.5,42,-40.5);wallRun(42,-40.5,42,56);
{const g=new THREE.Group();g.position.set(-12,0,-40.5);scene.add(g);[-4.3,4.3].forEach(a=>box(1.5,5,1.5,wallM,a,2.5,0,g));box(10,1.3,1.3,capM,0,5.2,0,g);const s=textPlane('RV COLLEGE OF ENGINEERING',9,1.1,'#14423c','#ffffff');s.rotation.y=Math.PI;s.position.set(0,5.2,-.7);g.add(s)}

// Distant treeline (instanced, keeps the horizon from looking like a bare plane)
{const N=260,trunkG=new THREE.CylinderGeometry(.35,.55,4,6),leafG=new THREE.DodecahedronGeometry(3.4,1);
const trunks=new THREE.InstancedMesh(trunkG,mat(0x5c3d2e,{roughness:.95}),N),leaves=new THREE.InstancedMesh(leafG,mat(0xffffff,{roughness:.9,flatShading:true}),N);
const dummy=new THREE.Object3D(),greens=[0x2d6a32,0x3a7d3c,0x4a8a3e,0x356b2e,0x5a8f45].map(lin);let n=0;
while(n<N){const x=-215+Math.random()*430,z=-170+Math.random()*340;
const west=x<-98,east=x>100,south=z>78,north=z<-72&&z>-170;if(!(west||east||south||north))continue;
const s=.8+Math.random()*1.1;dummy.rotation.set(0,Math.random()*6,0);dummy.scale.set(s,s,s);
dummy.position.set(x,2*s,z);dummy.updateMatrix();trunks.setMatrixAt(n,dummy.matrix);
dummy.position.set(x,5.8*s,z);dummy.scale.set(s*(1+Math.random()*.3),s*(.85+Math.random()*.4),s*(1+Math.random()*.3));dummy.updateMatrix();leaves.setMatrixAt(n,dummy.matrix);
leaves.setColorAt(n,greens[Math.random()*greens.length|0]);n++}
trunks.castShadow=leaves.castShadow=false;scene.add(trunks);scene.add(leaves)}

// Green walking route
const routeGroup=new THREE.Group();
const routeMat=new THREE.MeshStandardMaterial({color:lin(0x16a34a),emissive:lin(0x15803d),emissiveIntensity:.2,roughness:.55});
const routeCurve=new THREE.CatmullRomCurve3([[-12,-41],[-12,-20],[-12,-2],[-13.5,6],[-13.5,18.5],[-2,19],[10,18],[11.5,6],[19,2]].map(p=>new THREE.Vector3(p[0],.22,p[1])),false,'catmullrom',.2);
const tubeGeo=new THREE.TubeGeometry(routeCurve,90,.85,6,false);tubeGeo.scale(1,.22,1);const routeMesh=new THREE.Mesh(tubeGeo,routeMat);routeMesh.position.y=.22;routeMesh.receiveShadow=true;routeGroup.add(routeMesh);
const arrowMat=new THREE.MeshBasicMaterial({color:0x064e3b});
for(let t=.08;t<=.94;t+=.14){const pt=routeCurve.getPointAt(t),tan=routeCurve.getTangentAt(t),c=new THREE.Mesh(new THREE.ConeGeometry(1.3,2.2,3),arrowMat);c.position.set(pt.x,.52,pt.z);c.rotation.x=Math.PI/2;c.rotation.z=-Math.atan2(tan.x,tan.z);routeGroup.add(c)}
scene.add(routeGroup);
