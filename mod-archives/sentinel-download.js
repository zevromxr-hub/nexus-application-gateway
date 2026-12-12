(() => {
const progress=document.getElementById('progress'),state=document.getElementById('state'),start=document.getElementById('start');let ready=null,busy=false;
function save(){const url=URL.createObjectURL(ready.blob),a=document.createElement('a');a.href=url;a.download=ready.filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);state.textContent='Verified. The ZIP download was requested. Press the button again if it did not start.';start.textContent='Save verified ZIP again ↓'}
async function run(){
 if(busy)return;if(ready){save();return}busy=true;start.disabled=true;progress.value=0;
 try{
   const metaResponse=await fetch('download-info.json?v=0.1-M.0');if(!metaResponse.ok)throw Error('Download manifest unavailable');
   const meta=await metaResponse.json();
   if(!crypto.subtle)throw Error('A secure HTTPS connection is required');
   if(!Number.isInteger(meta.parts)||meta.parts<1||meta.parts>100||!Number.isInteger(meta.bytes)||meta.bytes<1||!Number.isInteger(meta.partSize)||!/^[a-f0-9]{64}$/.test(meta.sha256)||!/^downloads\/sentinel-monarch-[a-z]+-parts\/$/.test(meta.path))throw Error('Invalid manifest');
   progress.max=meta.bytes;const chunks=[];let count=0;
   for(let i=0;i<meta.parts;i++){
    const r=await fetch(meta.path+'part-'+String(i).padStart(2,'0')+'.bin');
    if(!r.ok)throw Error('Part '+(i+1)+' unavailable (HTTP '+r.status+')');
    const b=await r.arrayBuffer(),expected=Math.min(meta.partSize,meta.bytes-i*meta.partSize);
    if(b.byteLength!==expected)throw Error('Part '+(i+1)+' size mismatch');
    chunks.push(b);count+=b.byteLength;progress.value=count;state.textContent='Downloading '+(count/1000000).toFixed(1)+' / '+(meta.bytes/1000000).toFixed(1)+' MB…'
   }
   state.textContent='Verifying full ZIP…';
   const blob=new Blob(chunks,{type:'application/zip'});if(blob.size!==meta.bytes)throw Error('Size mismatch');
   const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');
   if(hash!==meta.sha256)throw Error('Checksum mismatch');
   ready={blob,filename:meta.filename};save();
 }catch(e){state.textContent='Download could not be completed: '+e.message+'. Please retry.'}finally{busy=false;start.disabled=false}
}
start.addEventListener('click',run);
})();
