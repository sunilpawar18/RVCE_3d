// ============ UI: LEGEND, SEARCH, INFO CARD, TOOLBAR, PICKING ============
const $=id=>document.getElementById(id),legendList=$('legend-list'),searchInput=$('search-input'),infoCard=$('info-card');
let selectedId=null,labelsVisible=true,isLive=true,flyAnim=null;

function renderLegend(f=''){const q=f.trim().toLowerCase();const keepTop=legendList.scrollTop;legendList.innerHTML='';BUILDINGS.forEach(b=>{if(q&&!b.name.toLowerCase().includes(q)&&!String(b.id).includes(q))return;const m=CATEGORY_META[b.category],btn=document.createElement('button');
btn.className='w-full text-left px-2.5 py-2 rounded-xl flex items-center gap-2.5 transition '+(selectedId===b.id?'bg-orange-100/90 ring-1 ring-orange-400':'hover:bg-white/75');
btn.innerHTML=`<span class="w-6 h-6 rounded-lg text-[11px] font-bold text-white flex items-center justify-center shrink-0 shadow-sm" style="background:${m.hex}">${b.id}</span><span class="text-xs font-semibold text-slate-800 truncate">${b.name}</span>`;
btn.onclick=()=>{selectBuilding(b.id);if(innerWidth<768)toggleSidebar(false)};legendList.appendChild(btn)});legendList.scrollTop=keepTop}
renderLegend();searchInput.addEventListener('input',e=>renderLegend(e.target.value));

function flyTo(tp,off){zoomDist=null;pendingPan.set(0,0,0);flyAnim={t0:performance.now(),dur:900,sp:camera.position.clone(),ep:tp.clone().add(off),st:controls.target.clone(),et:tp.clone()}}
function clearActive(){Object.values(labelElements).forEach(e=>e.classList.remove('active'))}
function selectBuilding(id){const en=buildingMeshes[id];if(!en)return;selectedId=id;const b=en.data,m=CATEGORY_META[b.category];clearActive();labelElements[id].classList.add('active');
$('info-badge').textContent=b.id;$('info-badge').style.background=m.hex;$('info-category').textContent=m.label;$('info-title').textContent=b.id+'. '+b.name;$('info-desc').textContent=b.desc;
infoCard.classList.remove('hidden','animate-fade-up');void infoCard.offsetWidth;infoCard.classList.add('animate-fade-up');renderLegend(searchInput.value);const sel=legendList.querySelector('.ring-orange-400');if(sel)sel.scrollIntoView({block:'nearest',behavior:'smooth'});
$('btn-enter-room').classList.toggle('hidden',!(b.h>2));
const d=Math.max(22,Math.max(b.w,b.d)*1.45);flyTo(new THREE.Vector3(b.x,b.h*.4,b.z),new THREE.Vector3(-d*.35,d*.78,d*.92))}

const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let down={x:0,y:0};
renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};flyAnim=null});
renderer.domElement.addEventListener('pointerup',e=>{if(inClassroom)return;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>6)return;pointer.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);raycaster.setFromCamera(pointer,camera);const h=raycaster.intersectObjects(interactiveMeshes,false);if(h.length)selectBuilding(h[0].object.userData.buildingId)});
renderer.domElement.addEventListener('wheel',()=>{flyAnim=null},{passive:true});

const sidebar=$('sidebar'),openBtn=$('open-sidebar-btn');
function toggleSidebar(show){sidebar.classList.toggle('collapsed',!show);openBtn.classList.toggle('hidden',show)}
openBtn.onclick=()=>toggleSidebar(true);$('close-sidebar-btn').onclick=()=>toggleSidebar(false);
function closeInfo(){infoCard.classList.add('hidden');selectedId=null;clearActive();renderLegend(searchInput.value)}
$('close-info-btn').onclick=closeInfo;if(innerWidth<640)toggleSidebar(false);

$('btn-reset').onclick=()=>{flyTo(DEFAULT_TARGET,DEFAULT_CAM_POS.clone().sub(DEFAULT_TARGET));closeInfo()};
$('btn-route').onclick=e=>{routeGroup.visible=!routeGroup.visible;e.currentTarget.style.opacity=routeGroup.visible?'1':'.55'};
$('btn-live').onclick=()=>{isLive=!isLive;$('live-label').textContent=isLive?'Live: on':'Paused';$('live-dot').classList.toggle('animate-pulse',isLive);$('live-dot').classList.toggle('bg-blue-500',isLive);$('live-dot').classList.toggle('bg-slate-400',!isLive)};
$('btn-lighting').onclick=cycleLighting;
$('btn-enter-room').onclick=()=>{if(selectedId)enterClassroom(selectedId)};$('btn-exit-room').onclick=exitClassroom;
$('btn-labels').onclick=()=>{labelsVisible=!labelsVisible;labelsContainer.style.display=labelsVisible?'block':'none';$('labels-text').textContent=labelsVisible?'Labels on':'Labels off'};
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
