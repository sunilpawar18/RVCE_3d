// ============ BUILDINGS (one group per campus landmark) ============
const interactiveMeshes=[],buildingMeshes={},labelElements={},labelsContainer=document.getElementById('labels-container');
const solarMat=mat(0x1e3a8a,{metalness:.7,roughness:.25,envMapIntensity:1.4}),
glassMat=new THREE.MeshStandardMaterial({color:lin(0x8fb8d6),transparent:true,opacity:.5,roughness:.08,metalness:.5,envMapIntensity:1.6}),
darkMat=mat(0x2b2f36,{roughness:.6}),trimMat=mat(0xe6e1d3,{roughness:.7}),roofMat=mat(0x8b8f94,{roughness:.9});
function dkTrim(){return mat(0x475569,{metalness:.5,roughness:.4})}

BUILDINGS.forEach(b=>{
const group=new THREE.Group();group.position.set(b.x,0,b.z);if(b.rotY)group.rotation.y=b.rotY;
const flat=b.h<2,circle=b.shape==='circle',hex=real(b.color),fl=Math.max(1,Math.round(b.h/3.4));let main;
const plinthMat=mat(b.border||0x94a3b8,{roughness:.85});
if(circle){const p=new THREE.Mesh(new THREE.CylinderGeometry(b.w/2+.8,b.w/2+.8,.35,40),plinthMat);p.position.y=.175;p.receiveShadow=true;group.add(p);
main=new THREE.Mesh(new THREE.CylinderGeometry(b.w/2,b.w/2,b.h,40),facadeMat(hex,Math.round(Math.PI*b.w/13.6),fl));main.position.y=b.h/2+.35;main.castShadow=main.receiveShadow=true;group.add(main);
const court=new THREE.Mesh(new THREE.CylinderGeometry(b.w/4,b.w/4,.35,24),mat(0x4c8f3f,{roughness:.9}));court.position.y=b.h+.55;group.add(court);
const ring=new THREE.Mesh(new THREE.TorusGeometry(b.w/2,.18,6,40),trimMat);ring.rotation.x=Math.PI/2;ring.position.y=b.h+.4;group.add(ring)}
else{const p=box(b.w+1.5,.35,b.d+1.5,plinthMat,0,.175,0,group,false);p.receiveShadow=true;
if(flat){main=box(b.w,b.h,b.d,mat(b.id===1?0x9a3b2a:0x44484e,{roughness:.9}),0,b.h/2+.35,0,group,false);main.receiveShadow=true;
const top=new THREE.Mesh(new THREE.PlaneGeometry(b.w,b.d),new THREE.MeshStandardMaterial({map:b.id===1?groundTexture(b.w,b.d):parkingTexture(b.w,b.d),roughness:.9}));top.rotation.x=-Math.PI/2;top.position.y=b.h+.36;top.receiveShadow=true;group.add(top)}
else{const mx=facadeMat(hex,Math.max(1,Math.round(b.d/13.6)),fl),mz=facadeMat(hex,Math.max(1,Math.round(b.w/13.6)),fl);
main=new THREE.Mesh(new THREE.BoxGeometry(b.w,b.h,b.d),[mx,mx,roofMat,roofMat,mz,mz]);main.position.y=b.h/2+.35;main.castShadow=main.receiveShadow=true;group.add(main);
for(let i=1;i<=fl;i++)box(b.w+.5,.26,b.d+.5,trimMat,0,.35+i*b.h/fl,0,group);
[-1,1].forEach(a=>[-1,1].forEach(c=>box(.55,b.h,.55,mat(hex,{roughness:.75}),a*b.w/2,b.h/2+.35,c*b.d/2,group)));
box(b.w+.5,.7,b.d+.5,mat(hex,{roughness:.75}),0,b.h+.7,0,group);
const pm=mat(hex,{roughness:.75}),py=b.h+1.45;box(b.w+.5,.8,.2,pm,0,py,b.d/2+.15,group);box(b.w+.5,.8,.2,pm,0,py,-b.d/2-.15,group);box(.2,.8,b.d+.5,pm,b.w/2+.15,py,0,group);box(.2,.8,b.d+.5,pm,-b.w/2-.15,py,0,group);
box(b.w+.7,.1,.34,trimMat,0,b.h+1.9,b.d/2+.15,group,false);box(b.w+.7,.1,.34,trimMat,0,b.h+1.9,-b.d/2-.15,group,false);
for(let k=1;k<fl;k++){const yy=.35+k*b.h/fl;box(b.w*.94,.16,1.3,trimMat,0,yy,b.d/2+.65,group);box(b.w*.94,.07,.05,darkMat,0,yy+1.0,b.d/2+1.27,group,false);box(b.w*.94,.04,.05,darkMat,0,yy+.55,b.d/2+1.27,group,false);
for(let px=-b.w*.47;px<=b.w*.47;px+=1.6)box(.04,.9,.04,darkMat,px,yy+.55,b.d/2+1.27,group,false);
box(.7,.5,.4,mat(0xe5e7eb,{roughness:.5}),b.w/2+.3,yy+1.3,-b.d*.22+(k%2)*b.d*.3,group);box(.5,.5,.02,darkMat,b.w/2+.52,yy+1.3,-b.d*.22+(k%2)*b.d*.3,group,false)}
box(Math.min(4.2,b.w*.28),1.4,Math.min(4.2,b.d*.28),mat(0xd8dde4,{roughness:.7}),b.w*.22,b.h+1.7,-b.d*.16,group);
if(b.h>6){const t=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1.8,14),mat(0x2a3138,{roughness:.5}));t.position.set(-b.w*.32,b.h+1.9,-b.d*.25);t.castShadow=true;group.add(t)}
if(b.w>=12&&b.d>=9){const pn=box(b.w*.34,.12,b.d*.26,solarMat,-b.w*.18,b.h+1.5,b.d*.16,group);pn.rotation.x=.25}
const dw=Math.min(4.4,b.w*.34);box(dw,2.3,.14,glassMat,0,1.5,b.d/2+.08,group,false);box(.1,2.3,.16,darkMat,0,1.5,b.d/2+.1,group,false);box(dw+.2,.12,.18,darkMat,0,2.7,b.d/2+.1,group,false);
box(dw+1.2,.14,.8,mat(0xcfc9ba),0,.42,b.d/2+.6,group);
box(Math.min(6,b.w*.4),.35,2.4,mat(0x334155,{roughness:.5}),0,3.2,b.d/2+1.1,group);
if(b.w>6){const sg=textPlane(b.name,Math.min(b.w*.78,13),1.1,'#14423c','#ffffff','RV COLLEGE OF ENGINEERING');sg.position.set(0,b.h+.7,b.d/2+.27);group.add(sg)}
[-1,1].forEach(a=>{const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.75,0),mat(0x3f7a3a,{flatShading:true}));s.position.set(a*b.w*.32,.9,b.d/2+1.5);s.scale.y=.8;s.castShadow=true;group.add(s)})}}
// Main Stage extras
if(b.id===1){const dk=mat(0x1e293b,{roughness:.5});
box(15,1.3,6.5,dk,0,1.3,-14,group);box(15.5,4.8,.65,mat(0x991b1b,{roughness:.4}),0,4.35,-16.9,group);
box(17,.5,7.6,dk,0,7.1,-14.2,group);[-7.5,7.5].forEach(a=>{box(.5,5.5,.5,dk,a,4.2,-11.2,group);box(1.4,2.6,1.2,mat(0x16181c),a*1.1,2.6,-12,group)});
box(9,3.4,.15,new THREE.MeshStandardMaterial({color:lin(0x0b1220),emissive:lin(0x2b6cb0),emissiveIntensity:.5}),0,4.6,-16.5,group,false);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{box(.4,16,.4,dkTrim(),p[0]*(b.w/2+1.2),8.4,p[1]*(b.d/2-1),group);const l=box(3.4,1.6,.4,mat(0xffffff,{emissive:0xfff3c4,emissiveIntensity:.1}),p[0]*(b.w/2+1.2),16.8,p[1]*(b.d/2-1),group);lampBulbMaterials.push(l.material)})}
if(b.id===3){const fc=cv(96,64),fx=fc.getContext('2d');fx.fillStyle='#ff9933';fx.fillRect(0,0,96,22);fx.fillStyle='#fff';fx.fillRect(0,21,96,22);fx.fillStyle='#138808';fx.fillRect(0,42,96,22);fx.strokeStyle='#000080';fx.lineWidth=2;fx.beginPath();fx.arc(48,32,9,0,7);fx.stroke();
const fp=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,12,8),mat(0xd1d5db,{metalness:.7,roughness:.3}));fp.position.set(b.w/2+3,6,b.d/2+4);fp.castShadow=true;group.add(fp);
const fg=new THREE.Mesh(new THREE.PlaneGeometry(2.7,1.8),new THREE.MeshStandardMaterial({map:tex(fc),side:THREE.DoubleSide,roughness:.8}));fg.position.set(b.w/2+4.4,11,b.d/2+4);group.add(fg);box(1.4,.3,1.4,mat(0x9ca3af),b.w/2+3,.15,b.d/2+4,group)}
main.userData={buildingId:b.id};interactiveMeshes.push(main);buildingMeshes[b.id]={group,mesh:main,data:b};scene.add(group);
const label=document.createElement('div');label.className='building-label';label.innerHTML=`<span class="dot" style="background:${CATEGORY_META[b.category].hex}"></span><span>${b.id}</span>`;labelsContainer.appendChild(label);labelElements[b.id]=label});
