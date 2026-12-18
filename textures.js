// ============ PROCEDURAL TEXTURES ============
function grassTexture(){const c=cv(512,512),x=c.getContext('2d');x.fillStyle='#7fa65a';x.fillRect(0,0,512,512);
for(let i=0;i<60;i++){x.fillStyle=`rgba(${60+Math.random()*40},${110+Math.random()*40},${40+Math.random()*30},.18)`;x.beginPath();x.arc(Math.random()*512,Math.random()*512,10+Math.random()*40,0,7);x.fill()}
for(let i=0;i<9000;i++){x.fillStyle=Math.random()>.5?'rgba(40,90,30,.22)':'rgba(200,225,130,.2)';x.fillRect(Math.random()*512,Math.random()*512,1,2+Math.random()*4)}return tex(c,10,8)}
function asphaltTexture(){const c=cv(256,256),x=c.getContext('2d');x.fillStyle='#3a3e44';x.fillRect(0,0,256,256);
for(let i=0;i<6000;i++){const v=40+Math.random()*50|0;x.fillStyle=`rgba(${v},${v},${v},.5)`;x.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*2,1+Math.random()*2)}return tex(c,14,1)}
const FC={};
function facadeSet(hex){if(FC[hex])return FC[hex];const W=512,H=128,c=cv(W,H),b=cv(W,H),e=cv(W,H),x=c.getContext('2d'),y=b.getContext('2d'),z=e.getContext('2d');
x.fillStyle='#'+hex.toString(16).padStart(6,'0');x.fillRect(0,0,W,H);
for(let i=0;i<2500;i++){x.fillStyle=Math.random()>.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.045)';x.fillRect(Math.random()*W,Math.random()*H,2+Math.random()*4,2+Math.random()*4)}
for(let i=0;i<40;i++){x.fillStyle='rgba(40,30,20,.05)';x.fillRect(Math.random()*W,0,2+Math.random()*3,H)}
y.fillStyle='#808080';y.fillRect(0,0,W,H);z.fillStyle='#000';z.fillRect(0,0,W,H);
x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,H-9,W,9);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(0,H-11,W,2);y.fillStyle='#b4b4b4';y.fillRect(0,H-10,W,10);
for(let i=0;i<4;i++){const o=i*128;
x.fillStyle='rgba(0,0,0,.3)';x.fillRect(o+20,22,88,78);x.fillStyle='#eceae4';x.fillRect(o+22,24,84,74);
const g=x.createLinearGradient(0,28,0,94);g.addColorStop(0,'#bcd7ea');g.addColorStop(.45,'#5f8fb5');g.addColorStop(1,'#26405c');x.fillStyle=g;x.fillRect(o+27,29,74,64);
x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.moveTo(o+27,29);x.lineTo(o+62,29);x.lineTo(o+27,72);x.fill();
x.fillStyle='#eceae4';x.fillRect(o+62,29,3,64);x.fillRect(o+27,60,74,3);
x.fillStyle='#d9d5cb';x.fillRect(o+18,98,92,6);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(o+18,104,92,3);
const st=x.createLinearGradient(0,106,0,128);st.addColorStop(0,'rgba(55,45,35,.28)');st.addColorStop(1,'rgba(55,45,35,0)');x.fillStyle=st;for(let k=0;k<5;k++)x.fillRect(o+24+k*17+Math.random()*5,106,3+Math.random()*4,22);
y.fillStyle='#9a9a9a';y.fillRect(o+22,24,84,74);y.fillStyle='#262626';y.fillRect(o+27,29,74,64);y.fillStyle='#d4d4d4';y.fillRect(o+18,98,92,6);
if(Math.random()<.5){z.fillStyle='#ffcf7a';z.fillRect(o+27,29,74,64)}}
return FC[hex]={c,b,e}}
function facadeMat(hex,rx,ry){const s=facadeSet(hex),m=new THREE.MeshStandardMaterial({map:tex(s.c,rx,ry),bumpMap:tex(s.b,rx,ry,false),bumpScale:2.2,emissiveMap:tex(s.e,rx,ry),emissive:0xffffff,emissiveIntensity:isSunset?1:0,roughness:.72,metalness:.04,envMapIntensity:1.1});windowMaterials.push(m);return m}
function groundTexture(w,d){const sc=36,c=cv(Math.round(w*sc/2),Math.round(d*sc/2)),x=c.getContext('2d'),W=c.width,H=c.height,k=W/w;
x.fillStyle='#b5452f';x.fillRect(0,0,W,H);for(let i=0;i<4000;i++){x.fillStyle='rgba(0,0,0,.08)';x.fillRect(Math.random()*W,Math.random()*H,2,2)}
const t=3.2*k;x.fillStyle='#e8e2d4';x.fillRect(t-3,t-3,W-2*t+6,H-2*t+6);
for(let i=0;i<14;i++){x.fillStyle=i%2?'#4a8f3a':'#55a042';x.fillRect(t,t+i*(H-2*t)/14,W-2*t,(H-2*t)/14)}
x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(t,t,W-2*t,H-2*t);x.beginPath();x.moveTo(t,H/2);x.lineTo(W-t,H/2);x.stroke();x.beginPath();x.arc(W/2,H/2,3*k,0,7);x.stroke();
[t,H-t-8*k].forEach(y=>x.strokeRect(W/2-6*k,y,12*k,8*k));return tex(c)}
function parkingTexture(w,d){const k=12,c=cv(w*k,d*k),x=c.getContext('2d');x.fillStyle='#464a50';x.fillRect(0,0,c.width,c.height);
for(let i=0;i<5000;i++){x.fillStyle='rgba(255,255,255,.05)';x.fillRect(Math.random()*c.width,Math.random()*c.height,1,1)}
x.fillStyle='#e8e8e8';for(let j=0;j<=5;j++){const y=(2.75+j*6.5)*k;x.fillRect(1*k,y,7*k,2);x.fillRect(10*k,y,7*k,2)}return tex(c)}
