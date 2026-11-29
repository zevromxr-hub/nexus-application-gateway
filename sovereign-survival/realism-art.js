/* Original raster champion atlas. Local HD atlas import; never uploads a user's file. */
const CHAMPIONS=['warden','sentinel','reaver','herald'],DB='proximus-sovereign-raster-v1',KEY='atlas';
let atlas=null,defaultAtlas=null,defaultLoad=null,mode='realistic',source='loading',revision=0,dbPromise=null;
const listeners=new Set();
export function atlasRegion(id,width,height){const i=CHAMPIONS.indexOf(id);if(i<0||!Number.isFinite(width)||!Number.isFinite(height)||width<2||height<2)return null;const x=Math.floor(width/2),y=Math.floor(height/2);return {x:(i%2)*x,y:Math.floor(i/2)*y,w:x,h:y}}
export function validAtlasDimensions(w,h){return Number.isInteger(w)&&Number.isInteger(h)&&w>=128&&h>=128&&w<=4096&&h<=4096&&Math.abs(w/h-1)<.025}
export function onRasterReady(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
function notify(){for(const fn of listeners)fn()}
export function setRasterMode(v){mode=v==='illustrated'?'illustrated':'realistic';notify()}
export function rasterMode(){return mode}
export function rasterStatus(){return source}
function decode(src){return new Promise((resolve,reject)=>{if(typeof Image==='undefined'){reject(new Error('Image unavailable'));return}const i=new Image();i.decoding='async';i.onload=()=>validAtlasDimensions(i.naturalWidth,i.naturalHeight)?resolve(i):reject(new Error('Use a square 2×2 champion atlas, 128–4096 pixels.'));i.onerror=()=>reject(new Error('Artwork could not be decoded.'));i.src=src})}
function openDB(){if(!dbPromise)dbPromise=new Promise((res,rej)=>{if(typeof indexedDB==='undefined'){rej(new Error('Local storage unavailable'));return}const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('art'))req.result.createObjectStore('art')};req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);req.onblocked=()=>rej(new Error('Storage blocked'))});return dbPromise}
async function storage(action,value){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction('art',action==='get'?'readonly':'readwrite'),s=tx.objectStore('art');const req=action==='get'?s.get(KEY):action==='put'?s.put(value,KEY):s.delete(KEY);tx.oncomplete=()=>res(req.result);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
async function decodeBlob(blob){const url=URL.createObjectURL(blob);try{return await decode(url)}finally{URL.revokeObjectURL(url)}}
export async function initializeAtlas(){
 const token=revision;
 try{defaultAtlas=await (defaultLoad??=decode('./champion-atlas-v2.5.webp'));if(token===revision){atlas=defaultAtlas;source='built-in';notify()}}catch{if(token===revision){source='fallback';notify()}}
 try{const blob=await storage('get');if(blob&&token===revision){const img=await decodeBlob(blob);if(token===revision){atlas=img;source='HD local';notify()}}}catch{}
}
export async function importAtlas(file){if(!file||!['image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw new Error('Select a PNG or WebP atlas under 10 MB.');const img=await decodeBlob(file);const token=++revision;atlas=img;source='HD local';notify();try{await storage('put',file);return {saved:token===revision}}catch{return {saved:false}}}
export async function resetAtlas(){const token=++revision;try{defaultAtlas=defaultAtlas||await (defaultLoad??=decode('./champion-atlas-v2.5.webp'))}catch{}if(token===revision){atlas=defaultAtlas;source=atlas?'built-in':'fallback';notify()}try{await storage('delete');return true}catch{return false}}
export function rasterAvailable(id){return mode==='realistic'&&!!atlas&&CHAMPIONS.includes(id)}
export function drawRasterChampion(ctx,id,x,y,w,h,style='standard',weapon='signature'){
 if(!rasterAvailable(id))return false;
 const r=atlasRegion(id,atlas.naturalWidth,atlas.naturalHeight);if(!r)return false;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 // Keep the atlas undistorted; cosmetic rings and attack colors remain independent.
 const size=Math.min(w,h);ctx.drawImage(atlas,r.x,r.y,r.w,r.h,x+(w-size)/2,y+(h-size)/2,size,size);ctx.restore();return true;
}
export function drawTitleChampion(canvas,id){if(!canvas)return;const c=canvas.getContext('2d');if(!c)return;c.clearRect(0,0,canvas.width,canvas.height);if(!rasterAvailable(id)){canvas.hidden=true;return}canvas.hidden=false;drawRasterChampion(c,id,0,0,canvas.width,canvas.height)}
