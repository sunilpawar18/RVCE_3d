// ============ SCENE, RENDERER, CAMERA, CONTROLS, SKY, LIGHTS ============
const container=document.getElementById('canvas-container');
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x9bd2f2,.002);
const camera=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.5,900);
const DEFAULT_CAM_POS=new THREE.Vector3(-24,78,102),DEFAULT_TARGET=new THREE.Vector3(-4,0,-2);
camera.position.copy(DEFAULT_CAM_POS);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
container.appendChild(renderer.domElement);renderer.domElement.style.touchAction='none';

// Fallback orbit controls, used only if the OrbitControls script fails to load
if(!THREE.OrbitControls){THREE.OrbitControls=function(cam,dom){const s=this,V=THREE.Vector3,P=new Map();s.target=new V();s.enableDamping=false;s.dampingFactor=.06;s.maxPolarAngle=Math.PI/2;s.minDistance=5;s.maxDistance=500;
let th=0,ph=1,r=1,pd=0;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sync=()=>{const o=cam.position.clone().sub(s.target);r=o.length();th=Math.atan2(o.x,o.z);ph=Math.acos(cl(o.y/r,-1,1))};
const put=()=>{cam.position.set(s.target.x+r*Math.sin(ph)*Math.sin(th),s.target.y+r*Math.cos(ph),s.target.z+r*Math.sin(ph)*Math.cos(th));cam.lookAt(s.target)};
dom.addEventListener('pointerdown',e=>{dom.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});sync();if(P.size==2){const[a,b]=[...P.values()];pd=Math.hypot(a.x-b.x,a.y-b.y)}});
dom.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
if(P.size==2){const[a,b]=[...P.values()],nd=Math.hypot(a.x-b.x,a.y-b.y);if(s.enableZoom!==false)r=cl(r*pd/nd,s.minDistance,s.maxDistance);pd=nd}
else if(p.b==2||e.shiftKey){const k=r*.0018;s.target.x-=(dx*Math.cos(th)+dy*Math.sin(th))*k;s.target.z-=(-dx*Math.sin(th)+dy*Math.cos(th))*k}
else{th-=dx*.006;ph=cl(ph-dy*.005,.08,s.maxPolarAngle)}put()});
const up=e=>P.delete(e.pointerId);dom.addEventListener('pointerup',up);dom.addEventListener('pointercancel',up);
dom.addEventListener('wheel',e=>{e.preventDefault();if(s.enableZoom===false)return;sync();r=cl(r*(1+e.deltaY*.001),s.minDistance,s.maxDistance);put()},{passive:false});
dom.addEventListener('contextmenu',e=>e.preventDefault());
s.update=()=>{if(!P.size){sync();put()}}}}
const controls=new THREE.OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.07;controls.maxPolarAngle=Math.PI/2-.05;
controls.minDistance=12;controls.maxDistance=260;controls.zoomSpeed=1.1;controls.target.copy(DEFAULT_TARGET);
if('screenSpacePanning' in controls)controls.screenSpacePanning=false;
renderer.domElement.addEventListener('wheel',e=>e.preventDefault(),{passive:false});

// Sky dome + environment reflections (reflections make glass and metal look real)
const skyCanvas=cv(16,256),skyCtx=skyCanvas.getContext('2d'),skyTex=new THREE.CanvasTexture(skyCanvas);skyTex.encoding=THREE.sRGBEncoding;
const pmrem=new THREE.PMREMGenerator(renderer);let envRT=null;
function updateEnv(){const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.SphereGeometry(10,16,8),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide})));if(envRT)envRT.dispose();envRT=pmrem.fromScene(s,.04);scene.environment=envRT.texture}
function updateSkyTexture(top,mid,bottom){const g=skyCtx.createLinearGradient(0,0,0,256);g.addColorStop(0,top);g.addColorStop(.48,mid);g.addColorStop(1,bottom);skyCtx.fillStyle=g;skyCtx.fillRect(0,0,16,256);skyTex.needsUpdate=true;updateEnv()}
updateSkyTexture('#2563eb','#60a5fa','#dbeafe');
scene.add(new THREE.Mesh(new THREE.SphereGeometry(420,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false})));

// Sun glow sprite (follows the sun direction; recoloured for sunset)
const sunGlow=(()=>{const c=cv(256,256),x=c.getContext('2d'),g=x.createRadialGradient(128,128,4,128,128,126);
g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(.12,'rgba(255,244,200,.85)');g.addColorStop(.4,'rgba(255,220,150,.25)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,256,256);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));s.scale.set(90,90,1);scene.add(s);return s})();
function placeSunGlow(dir){sunGlow.position.copy(dir).normalize().multiplyScalar(380)}
placeSunGlow(new THREE.Vector3(-70,110,60));

// Clouds
const clouds=[];{const c=cv(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const ct=new THREE.CanvasTexture(c);
for(let i=0;i<26;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:ct,transparent:true,opacity:.8,depthWrite:false,fog:false}));const k=60+Math.random()*60;s.scale.set(k,k*.45,1);s.position.set(-300+Math.random()*600,110+Math.random()*50,-250+Math.random()*400);scene.add(s);clouds.push(s)}}

// Lighting
const hemiLight=new THREE.HemisphereLight(0xf0f9ff,0x4d6b3c,.5);scene.add(hemiLight);
const sunLight=new THREE.DirectionalLight(0xfff3df,1.5);sunLight.position.set(-70,110,60);sunLight.castShadow=true;
const LOW=innerWidth<768||(matchMedia&&matchMedia('(pointer:coarse)').matches);sunLight.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);Object.assign(sunLight.shadow.camera,{near:10,far:340,left:-125,right:125,top:125,bottom:-125});sunLight.shadow.bias=-.0004;sunLight.shadow.normalBias=.04;scene.add(sunLight);
const rimLight=new THREE.DirectionalLight(0x93c5fd,.3);rimLight.position.set(90,45,-70);scene.add(rimLight);

// Shared state that other modules read/write
const windowMaterials=[],lampBulbMaterials=[],headlightMaterials=[],taillightMaterials=[];
let isSunset=false;
const nightGlowMats=[],lampPositions=[],lampHalos=[];
