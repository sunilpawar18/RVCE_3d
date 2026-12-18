// ============ HELPERS (shared utility functions) ============
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=(c,rx=1,ry=1,srgb=true)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.encoding=THREE.sRGBEncoding;return t};
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
const mat=(h,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.85},o));m.color=lin(h);if(o.emissive!==undefined)m.emissive=lin(o.emissive);return m};
// `scene` is declared in scene.js; it is only read when box() is called, after scene.js has loaded
const box=(w,h,d,m,x,y,z,p,sh=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(sh){o.castShadow=true;o.receiveShadow=true}(p||scene).add(o);return o};
function textPlane(t,w,h,bg,fg,sub){const c=cv(1024,Math.round(1024*h/w)),x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font='bold '+Math.round(c.height*(sub?.42:.55))+'px Inter,system-ui,sans-serif';x.fillText(t,512,c.height*(sub?.4:.5));if(sub){x.font=Math.round(c.height*.2)+'px Inter,system-ui,sans-serif';x.fillStyle='#f2c14e';x.fillText(sub,512,c.height*.8)}return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex(c)}))}
