// ============ LIGHTING STATES: DAY / SUNSET / NIGHT ============
const LIGHT_ORDER=['day','sunset','night'];
const LIGHT_STATES={
day:{icon:'☀️',label:'Day',sky:['#2563eb','#60a5fa','#dbeafe'],fog:[0x9bd2f2,.002],sun:[0xfff3df,1.5,[-70,110,60]],hemi:[0xf0f9ff,0x4d6b3c,.5],rim:[0x93c5fd,.3],exp:.95,win:0,glass:0,lamp:.15,head:.4,tail:.5,lampLight:0,halo:0,stars:0,moon:0,glow:[0xffffff,90,1],cloud:.8},
sunset:{icon:'🌅',label:'Sunset',sky:['#312e81','#c2410c','#fdba74'],fog:[0xea580c,.002],sun:[0xffb74d,1.7,[-110,34,42]],hemi:[0xfde68a,0x271f2b,.5],rim:[0x93c5fd,.3],exp:.95,win:1,glass:.4,lamp:2.4,head:2.2,tail:2.2,lampLight:.7,halo:.55,stars:0,moon:0,glow:[0xff8a3d,150,1],cloud:.8},
night:{icon:'🌙',label:'Night',sky:['#030614','#0a1330','#1a2a55'],fog:[0x0b1430,.0032],sun:[0x8fa8ff,.4,[70,95,-50]],hemi:[0x2b3a6e,0x080b14,.26],rim:[0x6b7fd0,.12],exp:1.05,win:1,glass:.9,lamp:3,head:2.6,tail:2.4,lampLight:1.5,halo:1,stars:1,moon:1,glow:[0xffffff,90,0],cloud:.14}};
let lightKey='day';
const byId=id=>document.getElementById(id);

// Stars
const stars=(()=>{const n=900,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const y=Math.random()*.95+.05,r=Math.sqrt(1-y*y),a=Math.random()*Math.PI*2;pos[i*3]=Math.cos(a)*r*400;pos[i*3+1]=y*400;pos[i*3+2]=Math.sin(a)*r*400}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
const p=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,fog:false}));p.visible=false;scene.add(p);return p})();
// Moon (disc + soft halo)
const moon=(()=>{const g=new THREE.Group();const c=cv(128,128),x=c.getContext('2d');x.fillStyle='#eef2ff';x.beginPath();x.arc(64,64,52,0,7);x.fill();
[[48,50,10],[78,70,13],[60,86,7],[82,44,6]].forEach(([a,b,r])=>{x.fillStyle='rgba(150,160,190,.4)';x.beginPath();x.arc(a,b,r,0,7);x.fill()});
const disc=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,fog:false,depthWrite:false}));disc.scale.set(34,34,1);g.add(disc);
const h=cv(128,128),y=h.getContext('2d'),rg=y.createRadialGradient(64,64,6,64,64,64);rg.addColorStop(0,'rgba(170,190,255,.55)');rg.addColorStop(1,'rgba(170,190,255,0)');y.fillStyle=rg;y.fillRect(0,0,128,128);
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(h),transparent:true,fog:false,depthWrite:false,blending:THREE.AdditiveBlending}));halo.scale.set(150,150,1);g.add(halo);
g.position.set(70,95,-50).normalize().multiplyScalar(375);g.visible=false;scene.add(g);return g})();

// Real point lights on some street lamps (a limited pool keeps it fast)
const LAMP_IDX=[0,2,4,6,7,8,9,10,11,12];
const lampLights=LAMP_IDX.map(i=>lampPositions[i]).filter(Boolean).map(p=>{const l=new THREE.PointLight(0xffd9a0,0,38,1.5);l.position.set(p.x,p.y-.3,p.z);l.visible=false;scene.add(l);return l});

function applyLighting(key){const S=LIGHT_STATES[key];lightKey=key;isSunset=key!=='day';
updateSkyTexture(...S.sky);if(inClassroom)scene.environment=null;
scene.fog.color.setHex(S.fog[0]);scene.fog.density=S.fog[1];
sunLight.color.setHex(S.sun[0]);sunLight.intensity=S.sun[1];sunLight.position.set(...S.sun[2]);
hemiLight.color.setHex(S.hemi[0]);hemiLight.groundColor.setHex(S.hemi[1]);hemiLight.intensity=S.hemi[2];
rimLight.color.setHex(S.rim[0]);rimLight.intensity=S.rim[1];renderer.toneMappingExposure=S.exp;
placeSunGlow(new THREE.Vector3(...S.sun[2]));sunGlow.material.color.setHex(S.glow[0]);sunGlow.scale.set(S.glow[1],S.glow[1],1);sunGlow.material.opacity=S.glow[2];sunGlow.visible=S.glow[2]>0;
windowMaterials.forEach(m=>m.emissiveIntensity=S.win);nightGlowMats.forEach(m=>m.emissiveIntensity=S.glass*(m.userData.k||1));
lampBulbMaterials.forEach(m=>m.emissiveIntensity=S.lamp);headlightMaterials.forEach(m=>m.emissiveIntensity=S.head);taillightMaterials.forEach(m=>m.emissiveIntensity=S.tail);
lampLights.forEach(l=>{l.visible=S.lampLight>0;l.intensity=S.lampLight});
lampHalos.forEach(h=>{h.visible=S.halo>0});if(lampHalos[0])lampHalos[0].material.opacity=S.halo;
stars.visible=S.stars>0;stars.material.opacity=S.stars;moon.visible=S.moon>0;
clouds.forEach(c=>c.material.opacity=S.cloud);
updateClassroomLighting(key);
if(byId('lighting-icon')){byId('lighting-icon').textContent=S.icon;byId('lighting-label').textContent=S.label}}
function cycleLighting(){applyLighting(LIGHT_ORDER[(LIGHT_ORDER.indexOf(lightKey)+1)%LIGHT_ORDER.length])}
applyLighting('day');
