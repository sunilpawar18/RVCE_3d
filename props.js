// ============ PROPS: MONUMENT, TREES, STREET LAMPS ============
const jetGroup=new THREE.Group();jetGroup.position.set(-20,0,-25);jetGroup.rotation.y=.65;
const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.8,2.2,16),mat(0x7a8696,{roughness:.8}));ped.position.y=1.1;ped.castShadow=true;jetGroup.add(ped);
const jetMat=mat(0x6b7380,{metalness:.7,roughness:.3});const fus=new THREE.Mesh(new THREE.ConeGeometry(.65,5.2,12),jetMat);fus.rotation.x=Math.PI/2-.25;fus.position.y=3.2;fus.castShadow=true;jetGroup.add(fus);
box(5.4,.14,1.8,jetMat,0,3,-.3,jetGroup).rotation.x=-.25;box(.14,1.4,1.1,jetMat,0,3.7,-1.8,jetGroup);scene.add(jetGroup);

const trunkMat=mat(0x5c3d2e,{roughness:.95}),leafMats=[0x2d6a32,0x388e3c,0x43a047,0x4f7f3a].map(c=>mat(c,{roughness:.85,flatShading:true}));
function addTree(x,z,s=1){const t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.2*s,.38*s,2.6*s,8),trunkMat);tr.position.y=1.3*s;tr.castShadow=true;t.add(tr);
[[0,3.3,0,1.7],[.9,3.9,.4,1.15],[-.8,3.7,-.3,1.25],[.2,4.6,-.2,1]].forEach(([dx,dy,dz,r])=>{const c=new THREE.Mesh(new THREE.DodecahedronGeometry(r*s,1),leafMats[Math.random()*4|0]);c.position.set(dx*s,dy*s,dz*s);c.rotation.set(Math.random()*3,Math.random()*3,0);c.castShadow=true;t.add(c)});
t.position.set(x,0,z);t.rotation.y=Math.random()*6;scene.add(t)}
[[-52,-34],[-44,-34],[-26,-34],[-18,-34],[12,-34],[38,-34],[-74,-27],[-74,-7],[-74,24],[-60,26],[-60,42],[-34,46],[-26,46],[8,46],[10,36],[38,12],[38,30],[38,48],[-4,-30],[-20,-14],[-46,-15],[-34,25],[-32,36],[52,-26],[52,-10],[52,12],[52,30],[52,46],[70,-28],[70,24],[84,-28],[84,24],[-80,-34],[-80,-10],[-80,18]].forEach(([x,z])=>addTree(x,z,.85+Math.random()*.45));

const haloTex=(()=>{const c=cv(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,236,170,1)');g.addColorStop(.35,'rgba(255,214,130,.35)');g.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const haloMat=new THREE.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0});
const poleMat=mat(0x334155,{metalness:.6,roughness:.4});
function addStreetLamp(x,z){const l=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,5.2,8),poleMat);p.position.y=2.6;l.add(p);box(1.2,.1,.1,poleMat,.5,5.2,0,l,false);
const bm=mat(0xfef9c3,{emissive:0xfde047,emissiveIntensity:.15});lampBulbMaterials.push(bm);const bl=new THREE.Mesh(new THREE.SphereGeometry(.32,10,8),bm);bl.position.set(1,5.1,0);l.add(bl);l.position.set(x,0,z);scene.add(l);lampPositions.push({x:x+1,y:5.1,z});const hs=new THREE.Sprite(haloMat);hs.scale.set(6,6,1);hs.position.set(x+1,5.1,z);hs.visible=false;scene.add(hs);lampHalos.push(hs)}
for(let x=-70;x<=90;x+=26)addStreetLamp(x,-42.5);
[[-12,-28],[-12,-8],[-12,12],[9,10],[-57,-14],[-57,16]].forEach(([x,z])=>addStreetLamp(x,z));
