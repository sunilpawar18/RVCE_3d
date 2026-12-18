// ============ MAIN: ANIMATION LOOP ============
const tv=new THREE.Vector3(),clock=new THREE.Clock();let trainPause=0;

function updateLabels(){if(!labelsVisible)return;BUILDINGS.forEach(b=>{const el=labelElements[b.id];tv.set(b.x,b.h+2.5,b.z).project(camera);if(tv.z>1){el.style.opacity='0';return}el.style.opacity='1';el.style.left=(tv.x*.5+.5)*innerWidth+'px';el.style.top=(-tv.y*.5+.5)*innerHeight+'px'})}

let fAcc=0,fN=0,dpr=Math.min(devicePixelRatio,2);const maxDpr=dpr;
function adaptQuality(raw){if(raw>.25)return;fAcc+=raw;if(++fN<90)return;const avg=fAcc/fN;fAcc=0;fN=0;
if(avg>.034&&dpr>1){dpr=Math.max(1,dpr-.25);renderer.setPixelRatio(dpr)}else if(avg<.0185&&dpr<maxDpr){dpr=Math.min(maxDpr,dpr+.25);renderer.setPixelRatio(dpr)}}
function animate(){requestAnimationFrame(animate);const raw=clock.getDelta(),dt=Math.min(raw,.05),el=clock.elapsedTime;adaptQuality(raw);
if(isLive){
students.forEach(s=>{s.t+=s.dir*s.speed*dt;if(s.t>=1){s.t=1;s.dir=-1}if(s.t<=0){s.t=0;s.dir=1}const p=s.curve.getPointAt(s.t),tg=s.curve.getTangentAt(s.t);
s.group.position.set(p.x-tg.z*s.lateralOffset,.14,p.z+tg.x*s.lateralOffset);s.group.rotation.y=Math.atan2(tg.x*s.dir,tg.z*s.dir);const sw=Math.sin(el*8.5+s.phase)*.45;
s.leftLegPivot.rotation.x=sw;s.rightLegPivot.rotation.x=-sw;s.leftArmPivot.rotation.x=-sw*.8;s.rightArmPivot.rotation.x=sw*.8});
vehicles.forEach(v=>{v.mesh.position.x+=v.dir*v.speed*dt;if(v.dir===1&&v.mesh.position.x>135)v.mesh.position.x=-125;if(v.dir===-1&&v.mesh.position.x<-125)v.mesh.position.x=135});
if(trainPause>0)trainPause-=dt;else{const px=metroTrain.position.x;metroTrain.position.x+=24*dt;if(px<-34&&metroTrain.position.x>=-34){metroTrain.position.x=-34;trainPause=2.6}if(metroTrain.position.x>155)metroTrain.position.x=-155}
clouds.forEach(c=>{c.position.x+=dt*1.2;if(c.position.x>320)c.position.x=-320})}
if(flyAnim){const t=Math.min(1,(performance.now()-flyAnim.t0)/flyAnim.dur),e=1-Math.pow(1-t,3);camera.position.lerpVectors(flyAnim.sp,flyAnim.ep,e);controls.target.lerpVectors(flyAnim.st,flyAnim.et,e);if(t>=1)flyAnim=null}
smoothUpdate(dt);updateRoom(dt);controls.update();updateLabels();renderer.render(scene,camera)}
animate();
