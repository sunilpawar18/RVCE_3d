// ============ SMOOTH ZOOM, PINCH, KEYBOARD PAN ============
// Zoom is handled here (eased, toward the cursor) instead of by OrbitControls' stepwise dolly.
controls.enableZoom=false;
let zoomDist=null;const pendingPan=new THREE.Vector3(),_o=new THREE.Vector3(),_ray=new THREE.Raycaster(),_pt=new THREE.Vector2();
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
function groundPoint(cx,cy){_pt.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);_ray.setFromCamera(_pt,camera);const r=_ray.ray;if(r.direction.y>=-1e-4)return null;const t=-r.origin.y/r.direction.y;return r.origin.clone().addScaledVector(r.direction,t)}
function zoomBy(k,cx,cy){const cur=camera.position.distanceTo(controls.target);if(zoomDist===null)zoomDist=cur;
const nd=clampN(zoomDist*k,controls.minDistance,controls.maxDistance),eff=nd/zoomDist;zoomDist=nd;
if(!inClassroom&&eff<1&&cx!==undefined){const p=groundPoint(cx,cy);if(p){const mv=p.sub(controls.target);mv.y=0;if(mv.length()<260)pendingPan.addScaledVector(mv,(1-eff)*.55)}}
flyAnim=null}
const dom=renderer.domElement;
dom.addEventListener('wheel',e=>{e.preventDefault();const k=Math.exp(clampN(e.deltaY*(e.deltaMode===1?.04:e.deltaMode===2?.5:.0011),-.6,.6));zoomBy(k,e.clientX,e.clientY)},{passive:false});
let pinchD=0;const td=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
dom.addEventListener('touchstart',e=>{if(e.touches.length===2)pinchD=td(e.touches)},{passive:true});
dom.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchD){const d=td(e.touches);if(d>0)zoomBy(pinchD/d,(e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2);pinchD=d}},{passive:true});
dom.addEventListener('touchend',e=>{if(e.touches.length<2)pinchD=0},{passive:true});

// Arrow keys / WASD pan the map (Q/E not used)
const keys=new Set(),fwd=new THREE.Vector3(),rgt=new THREE.Vector3();
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)){keys.add(k);if(k.startsWith('arrow'))e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
function keyPan(dt){if(!keys.size||inClassroom)return;camera.getWorldDirection(fwd);fwd.y=0;if(fwd.lengthSq()<1e-6)return;fwd.normalize();rgt.set(-fwd.z,0,fwd.x);
const sp=camera.position.distanceTo(controls.target)*.9*dt,m=new THREE.Vector3();
if(keys.has('w')||keys.has('arrowup'))m.addScaledVector(fwd,sp);if(keys.has('s')||keys.has('arrowdown'))m.addScaledVector(fwd,-sp);
if(keys.has('d')||keys.has('arrowright'))m.addScaledVector(rgt,sp);if(keys.has('a')||keys.has('arrowleft'))m.addScaledVector(rgt,-sp);
camera.position.add(m);controls.target.add(m);flyAnim=null}
function smoothUpdate(dt){const a=1-Math.exp(-dt*9);
if(pendingPan.lengthSq()>1e-6){const m=pendingPan.clone().multiplyScalar(a);pendingPan.sub(m);camera.position.add(m);controls.target.add(m)}else pendingPan.set(0,0,0);
if(zoomDist!==null){const cur=camera.position.distanceTo(controls.target);let n=cur+(zoomDist-cur)*a;if(Math.abs(zoomDist-n)<.02){n=zoomDist;zoomDist=null}_o.copy(camera.position).sub(controls.target).setLength(n);camera.position.copy(controls.target).add(_o)}
keyPan(dt)}
