'use strict';
/* PROXIMUS Command Center — local preferences, published metadata, no game connection. */
(() => {
 const key='zev.archive.command.v1', tabs=['overview','architect','matrix','intelligence','gallery','themes'];
 const palettes=[
  ['frostbound','Frostbound','The original gold and winter-blue archive.','#e2be78','#101923'],
  ['obsidian','Obsidian','Graphite, silver and restrained contrast.','#cbd3e3','#14151b'],
  ['abyssal','Abyssal','Midnight violet and deep-space blue.','#b6a2ff','#111326'],
  ['crimson','Crimson','Dark steel and scarlet highlights.','#ff858d','#221319'],
  ['celestial','Celestial','Glacial cyan and luminous navy.','#76dfef','#10252e'],
  ['sovereign','Sovereign Gold','Warm black, brass and imperial gold.','#f2c96b','#241c12']
 ];
 const recipes=[
  {name:'Cinematic Creator',desc:'Personal artwork, music and screens with an optional post-raid replay.',base:['Sound Forge','Native Gallery','Dominion Broadcast'],extra:['Raid Theatre','Relic Foundry — visual update']},
  {name:'Raid Expedition',desc:'Explore quests, discover relics and follow the documented encounter setup.',base:['Quest Command','Forbidden Relics'],extra:['Monument Guard','Extinction Protocol','AI Reserve']},
  {name:'Survival Specialist',desc:'Reusable recovery and optional defensive abilities. Evaluate one defensive power at a time.',base:['Medical Ascension','Eternal Sustenance'],extra:['Ascendant Aegis','Divinity','Spectral Velocity']},
  {name:'The Art Collector',desc:'Build a media-focused setup with collectible artwork and a personal sanctuary.',base:['Native Gallery','Relic Foundry — visual update'],extra:['Eternity','Dominion Broadcast']},
  {name:'Minimalist',desc:'A small, independent quality-of-life setup with optional presentation tools.',base:['Sound Forge','Sovereign Hitmarker'],extra:['Native Gallery','Raid Theatre']}
 ];
 let state={theme:'frostbound',interests:[],versions:{},seen:[],draft:[],recipe:0,draftInitialized:false},volatile=false,view='overview',galleryCategory='all',galleryQuery='',galleryPage=0,gallerySelected=null,matrixMode='setup',clipUrl=null,clipElement=null;
 try{
  const v=JSON.parse(localStorage.getItem(key)||'{}');
  if(palettes.some(p=>p[0]===v.theme))state.theme=v.theme;
  for(const k of ['interests','seen','draft'])if(Array.isArray(v[k]))state[k]=[...new Set(v[k].filter(x=>typeof x==='string'))].slice(0,150);
  if(v.versions&&typeof v.versions==='object')for(const [n,vv] of Object.entries(v.versions))if(typeof vv==='string'&&vv.length<=32)state.versions[n]=vv;
  state.draftInitialized=v.draftInitialized===true||state.draft.length>0;
  if(Number.isInteger(v.recipe)&&recipes[v.recipe])state.recipe=v.recipe;
 }catch{}
 const root=$('cc-content'),dialog=$('command-center');
 const find=n=>rows.find(r=>r.name===n),names=()=>rows.map(r=>r.name),unique=a=>[...new Set(a)].filter(n=>find(n));
 const item=(tag,cls,txt)=>el(tag,cls,txt);
 const btn=(txt,fn,cls='')=>button(txt,fn,cls);
 const panel=(title,desc)=>{const p=item('section','cc-panel');p.append(item('h3','',title));if(desc)p.append(item('p','cc-muted',desc));return p};
 const card=(title,desc)=>{const c=item('article','cc-card');c.append(item('strong','',title));if(desc)c.append(item('p','cc-muted',desc));return c};
 const actions=(...children)=>{const a=item('div','cc-actions');a.append(...children);return a};
 function persist(){try{localStorage.setItem(key,JSON.stringify(state));volatile=false}catch{volatile=true;}status()}
 function status(){ $('cc-storage').textContent=volatile?'Session only · browser storage unavailable':'Private to this browser · no account or live game connection'; }
 function applyTheme(){document.documentElement.dataset.archiveTheme=state.theme}
 function releaseClip(){if(clipElement?.tagName==='VIDEO'){clipElement.pause();clipElement.removeAttribute('src');clipElement.load()}if(clipUrl)URL.revokeObjectURL(clipUrl);clipUrl=null;clipElement=null;}
 function navigate(tab){releaseClip();view=tabs.includes(tab)?tab:'overview';paint()}
 function closeThen(fn){dialog.close();fn();}
 function open(tab='overview'){if(!catalog||!rows.length)return;view=tab;paint();if(!dialog.open)dialog.showModal()}
 function manualAction(r,section='downloads'){return btn('Field manual →',()=>closeThen(()=>manual(r,section)))}
 function goPlan(){closeThen(()=>{renderPlan();$('setup-plan').showModal()})}
 function goLibrary(mode){closeThen(()=>openLibrary(mode))}
 function stats(){const available=unique([...planNames]),groups=groupPlan();return {available,packages:groups.length,done:groups.filter(g=>planDone.has(g.r.filename)).length,saved:unique(personal.saved).length}}
 function draftRows(){return unique(state.draft).map(find)}
 function compareVersions(a,b){const parse=v=>{v=v.trim().replace(/^v/i,'');return /^[0-9]+(?:\.[0-9]+)*(?:[a-z]+)?$/i.test(v)?v.match(/\d+|[a-z]+/gi):null;};const x=parse(a),y=parse(b);if(!x||!y)return null;for(let i=0;i<Math.max(x.length,y.length);i++){const p=x[i]||'0',q=y[i]||'0';if(p===q)continue;const pn=/^\d+$/.test(p),qn=/^\d+$/.test(q);if(pn&&qn){const n=Number(p)-Number(q);if(n)return Math.sign(n)}else if(pn!==qn){if(!x[i]||!y[i])return x[i]?1:-1;return pn?-1:1}else{return Math.sign(p.localeCompare(q));}}return 0;}
 function versionStatus(r){const v=state.versions[r.name];if(!v)return ['Not recorded','neutral'];if(v===r.version)return ['Matches current','good'];const cmp=compareVersions(v,r.version);return cmp===null?['Different version','warn']:cmp<0?['Newer archive version','warn']:cmp>0?['Recorded version is newer','neutral']:['Matches current','good']}
 function badge(text,kind='neutral'){return item('span','cc-badge '+kind,text)}
 function advice(list){
  const set=new Set(list.map(r=>r.name)),out=[];
  const bundles=new Map();for(const r of list){if(!bundles.has(r.filename))bundles.set(r.filename,[]);bundles.get(r.filename).push(r)}
  for(const group of bundles.values())if(group.length>1)out.push(['Shared ZIP',group.map(r=>r.name).join(' + ')+' use the same distribution. Download once and follow the installer choices.','good']);
  if(set.has('Forbidden Relics')&&(set.has('Monument Guard')||set.has('Warden Kit Deployment')))out.push(['Included foundation','The guard distribution includes Forbidden Relics. The separate relic ZIP is not needed for that setup.','good']);
  if(['Ascendant Aegis','Divinity','Spectral Velocity'].filter(n=>set.has(n)).length>1)out.push(['Defensive overlap','The archive recommends evaluating one defensive power at a time when troubleshooting damage or shield behavior.','warn']);
  if(set.has('Warden Kit Deployment'))out.push(['Exact build prerequisite','Deployment requires a saved Kit Forge role preset and matching guard DLL fingerprint; follow option 4 after preparing the preset.','warn']);
  if(set.has('Phantom Horizon'))out.push(['External prerequisite','Matching creator equipment templates must be obtained separately; the complete package does not include them.','warn']);
  if(set.has('Keystone Catalog Repair'))out.push(['Repair only','Use option 7 for an existing Atelier installation; a fresh Atelier install already includes the repair.','warn']);
  return out;
 }
 function paint(){root.replaceChildren();document.querySelectorAll('[data-cc-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ccTab===view)));status();({overview,architect,matrix,intelligence,gallery,themes}[view])();}
 function overview(){
  const s=stats(),hero=item('div','cc-welcome');hero.append(item('div','kicker','ZEVRO / OPERATOR DESK'),item('h2','','Your archive. Your rules.'),item('p','','Plan your offline experience, keep track of releases and make the archive feel like your own.'));
  const grid=item('div','cc-metrics');for(const [v,label,fn] of [[s.saved,'Saved modules',()=>goLibrary('saved')],[s.packages,'Unique setup ZIPs',goPlan],[s.done+' / '+s.packages,'Checklist completed',goPlan],[Object.keys(state.versions).filter(n=>find(n)).length,'Versions recorded',()=>navigate('intelligence')]]){const b=btn('',fn,'cc-metric');b.append(item('strong','',String(v)),item('span','',label));grid.append(b)}
  const modules=item('div','cc-tool-grid');for(const [id,title,txt,num] of [['architect','Loadout Architect','Choose a playstyle and personalize the modules.','01'],['matrix','Compatibility Matrix','Inspect requirements, package overlap and documented cautions.','02'],['intelligence','Archive Intelligence','Track your versions and follow relevant public releases.','03'],['gallery','Showcase Gallery','Browse concept artwork and original package images.','04'],['themes','Archive Themes','Select a distinct color identity for the entire archive.','05']]){const b=btn('',()=>navigate(id),'cc-tool');b.append(item('span','kicker',num+' / PROXIMUS'),item('strong','',title),item('span','',txt),item('span','cc-arrow','Open →'));modules.append(b)}
  const latest=(catalog.releaseChannel?.entries||[]).find(e=>!e.private),p=panel('Latest public signal');if(latest){p.append(item('strong','',latest.module+' · '+latest.title+' / '+latest.version),item('p','',latest.summary),actions(btn('Release center →',()=>closeThen(()=>$('rc-open').click()))))}
  root.append(hero,grid,modules,p);
 }
 function architect(){
  const top=panel('Build your own experience','Start with a curated collection, turn individual modules on or off, then add the selection to My setup. Nothing installs automatically.');
  const preset=item('div','cc-recipe-grid');recipes.forEach((p,i)=>{const b=btn('',()=>{state.recipe=i;state.draft=unique(p.base);state.draftInitialized=true;persist();paint()},'cc-recipe');b.setAttribute('aria-pressed',String(state.recipe===i));b.append(item('strong','',p.name),item('span','',p.desc));preset.append(b)});
  const r=recipes[state.recipe];if(!state.draft.length&&!state.draftInitialized){state.draft=unique(r.base);state.draftInitialized=true;persist()}top.append(preset);root.append(top);
  const p=panel(r.name,'Choose from this recipe or add any other archive module.');
  const all=unique([...r.base,...r.extra,...state.draft]),pick=item('div','cc-check-list');
  for(const n of all){const row=item('label','cc-check'),check=item('input');check.type='checkbox';check.checked=state.draft.includes(n);check.onchange=()=>{state.draft=check.checked?unique([...state.draft,n]):state.draft.filter(x=>x!==n);state.draftInitialized=true;persist();paint()};const copy=item('div');copy.append(item('strong','',n),item('small','',find(n).category+' · v'+find(n).version));row.append(check,copy);pick.append(row)}
  const sel=item('select');sel.setAttribute('aria-label','Add another module');const o=item('option','','Add any other module…');o.value='';sel.append(o);for(const n of names().filter(n=>!all.includes(n))){const op=item('option','',n);op.value=n;sel.append(op)}sel.onchange=()=>{if(sel.value){state.draft=unique([...state.draft,sel.value]);state.draftInitialized=true;persist();paint()}};
  const list=draftRows(),packages=new Map();for(const x of list)packages.set(x.filename,x);if(list.some(x=>x.name==='Monument Guard'||x.name==='Warden Kit Deployment')){const rel=find('Forbidden Relics');if(rel)packages.delete(rel.filename)}
  p.append(pick,sel,item('p','cc-summary',list.length+' selected · '+packages.size+' distinct ZIPs · '+([...packages.values()].reduce((n,x)=>n+x.bytes,0)/1048576).toFixed(2)+' MiB'),actions(btn('Add selection to My setup →',()=>{if(list.length)closeThen(()=>addPlan(list.map(x=>x.name),true))},'primary'),btn('Review compatibility',()=>{matrixMode='draft';navigate('matrix')}),btn('Reset recipe',()=>{state.draft=unique(r.base);state.draftInitialized=true;persist();paint()})));
  for(const [t,d,k] of advice(list)){const x=card(t,d);x.classList.add('cc-advice',k);p.append(x)}root.append(p);
 }
 function matrix(){
  const p=panel('Compatibility Matrix','This is a directory of documented dependencies and cautions, not a claim that every combination has been tested. Select a scope and expand any module for its exact requirements.');
  const choices=item('div','cc-actions');for(const [id,title] of [['setup','My setup'],['draft','Architect draft'],['all','All modules']]){const b=btn(title,()=>{matrixMode=id;paint()});b.setAttribute('aria-pressed',String(matrixMode===id));choices.append(b)}p.append(choices);
  const list=matrixMode==='all'?rows:matrixMode==='draft'?draftRows():unique([...planNames]).map(find);
  if(!list.length)p.append(item('p','cc-muted','No modules selected. Add a recipe or choose All modules.'),actions(btn('Open Architect',()=>navigate('architect'))));
  if(matrixMode!=='all')for(const [t,d,k] of advice(list)){const b=card(t,d);b.classList.add('cc-advice',k);p.append(b)}
  const table=item('div','cc-matrix');for(const r of list){const d=item('details','cc-matrix-row'),head=item('summary','');head.append(item('strong','',r.name),item('span','cc-muted',r.bundle?.name||'Standalone ZIP'),badge(r.bundle?'Shared package':r.requires?'Prerequisites':'Independent ZIP',r.bundle?'good':'neutral'));const b=item('div','cc-matrix-detail');b.append(item('span','kicker','REQUIREMENTS'),item('p','',r.requires||r.requirements||'See field manual.'),item('span','kicker','DOCUMENTED COMPATIBILITY'),item('p','',r.compatibility),...(r.bundle?[item('span','kicker','INSTALLER OPTION'),item('p','',r.bundle.option)]:[]),manualAction(r,'dependencies'));d.append(head,b);table.append(d)}p.append(table);root.append(p);
 }
 function intelligence(){
  const a=panel('Personal release intelligence','Follow categories, saved modules and your setup. Recommendations are based on the published catalog, not live game data.');
  const cats=item('div','cc-actions');for(const c of [...new Set(rows.map(r=>r.category))]){const b=btn(c,()=>{state.interests=state.interests.includes(c)?state.interests.filter(x=>x!==c):[...state.interests,c];persist();paint()});b.setAttribute('aria-pressed',String(state.interests.includes(c)));cats.append(b)}a.append(cats);
  const followed=new Set([...personal.saved,...planNames,...Object.keys(state.versions)]),relevant=r=>followed.has(r.name)||state.interests.includes(r.category),publicEntries=(catalog.releaseChannel?.entries||[]).filter(e=>!e.private),latest=new Map();for(const e of publicEntries)if(!latest.has(e.module))latest.set(e.module,e);
  const picks=rows.filter(r=>relevant(r)).sort((x,y)=>Number(!!latest.get(y.name))-Number(!!latest.get(x.name)));
  const feed=item('div','cc-feed');for(const r of (picks.length?picks:rows).slice(0,10)){const e=latest.get(r.name),id=r.name+'@'+r.version,c=card(r.name+' · v'+r.version,e&&e.version===r.version?e.summary:r.description);c.prepend(badge(state.seen.includes(id)?'Read':picks.length?'For you':'From the collection',state.seen.includes(id)?'neutral':'good'));c.append(actions(manualAction(r),btn(state.seen.includes(id)?'Mark unread':'Mark read',()=>{state.seen=state.seen.includes(id)?state.seen.filter(x=>x!==id):[...state.seen,id];persist();paint()})));feed.append(c)}a.append(feed,actions(btn('Full release history →',()=>closeThen(()=>$('rc-open').click()))));root.append(a);
  const p=panel('Version tracker','Record the versions you installed yourself. No scanning or installation verification is performed. Clearing a record does not remove a mod.');
  const list=item('div','cc-version-list');for(const r of rows){const line=item('div','cc-version-row'),info=item('div');info.append(item('strong','',r.name),item('small','cc-muted','Archive v'+r.version),badge(...versionStatus(r)));const input=item('input');input.type='text';input.maxLength=32;input.placeholder='Your installed version';input.value=state.versions[r.name]||'';input.setAttribute('aria-label',r.name+' installed version');const save=btn('Save',()=>{const v=input.value.trim();if(v)state.versions[r.name]=v;else delete state.versions[r.name];persist();paint()});input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();save.click()}});line.append(info,input,actions(save,btn('Use current',()=>{state.versions[r.name]=r.version;persist();paint()}),btn('Clear',()=>{delete state.versions[r.name];persist();paint()})));list.append(line)}p.append(list);root.append(p);
 }
 function gallery(){
  const p=panel('Showcase Gallery','Browse artwork already published in the archive. Concept art and model previews are labeled; original package images are identified separately.');
  const filters=item('div','cc-actions'),q=item('input');q.type='search';q.value=galleryQuery;q.placeholder='Find artwork…';q.setAttribute('aria-label','Search artwork');const cat=item('select');cat.setAttribute('aria-label','Gallery category');for(const c of ['all',...new Set(rows.map(r=>r.category))]){const o=item('option','',c==='all'?'All categories':c);o.value=c;cat.append(o)}cat.value=galleryCategory;filters.append(q,cat);p.append(filters);
  const results=item('div','cc-gallery-results'),display=item('div','cc-gallery-focus');p.append(display,results);
  const artItems=()=>rows.flatMap(r=>[[r.art,r.artCaption||'Archive concept artwork',r.artKind==='model'?'Model preview':'Concept / archive art'],[r.originalArt,r.originalCaption||'Original package artwork','Original package art']].filter(a=>a[0]).map(a=>({r,src:a[0],caption:a[1],kind:a[2]}))).filter(x=>(galleryCategory==='all'||x.r.category===galleryCategory)&&[x.r.name,x.r.category,x.caption,x.kind].join(' ').toLowerCase().includes(galleryQuery.toLowerCase()));
  function focus(x){gallerySelected=x;display.replaceChildren();if(!x)return;const img=item('img');img.src=x.src;img.alt=x.caption;const copy=item('div');copy.append(badge(x.kind),item('h3','',x.r.name),item('p','',x.caption),actions(manualAction(x.r,'overview'),btn('Close preview',()=>focus(null))));display.append(img,copy)}
  function draw(){results.replaceChildren();const list=artItems(),max=Math.max(1,Math.ceil(list.length/9));galleryPage=Math.min(galleryPage,max-1);const g=item('div','cc-gallery-grid');for(const x of list.slice(galleryPage*9,(galleryPage+1)*9)){const b=btn('',()=>focus(x),'cc-gallery-tile'),img=item('img');img.src=x.src;img.alt=x.caption;img.loading='lazy';b.append(img,item('span','kicker',x.kind),item('strong','',x.r.name));g.append(b)}results.append(item('p','cc-muted',list.length+' artworks · Page '+(galleryPage+1)+' of '+max),g);const prev=btn('← Previous',()=>{galleryPage--;draw()}),next=btn('Next →',()=>{galleryPage++;draw()});prev.disabled=galleryPage===0;next.disabled=galleryPage===max-1;results.append(actions(prev,next))}
  q.oninput=()=>{galleryQuery=q.value;galleryPage=0;focus(null);draw()};cat.onchange=()=>{galleryCategory=cat.value;galleryPage=0;focus(null);draw()};focus(gallerySelected);draw();root.append(p);
  const media=panel('Personal gameplay cinema','Preview your own local screenshots or recordings. Files are not uploaded, published or retained after leaving this view.');
  const picker=item('input');picker.type='file';picker.accept='video/*,image/*';picker.setAttribute('aria-label','Choose a local gameplay video or screenshot');
  const displayMedia=item('div','cc-local-media'),label=item('div','cc-muted','Choose a supported video or image.');picker.onchange=()=>{const f=picker.files?.[0];releaseClip();displayMedia.replaceChildren();if(!f)return;if(!/^(video|image)\//.test(f.type)){label.textContent='Choose a browser-supported image or video.';return;}clipUrl=URL.createObjectURL(f);clipElement=item(f.type.startsWith('video/')?'video':'img');clipElement.src=clipUrl;if(clipElement.tagName==='VIDEO'){clipElement.controls=true;clipElement.playsInline=true;clipElement.preload='metadata'}else clipElement.alt=f.name;clipElement.onerror=()=>{label.textContent='This file could not be decoded by your browser.'};label.textContent=f.name;displayMedia.append(clipElement)};
  media.append(picker,label,displayMedia,actions(btn('Clear preview',()=>{releaseClip();picker.value='';displayMedia.replaceChildren();label.textContent='Choose a supported video or image.'})));root.append(media);
 }
 function themes(){
  const p=panel('Choose your archive identity','Themes change the archive’s visual palette across the homepage and tools. Your uploaded backgrounds, thumbnails and snowfall settings stay intact.');const g=item('div','cc-theme-grid');
  for(const [id,title,desc,accent,bg] of palettes){const b=btn('',()=>{state.theme=id;applyTheme();persist();paint()},'cc-theme');b.setAttribute('aria-pressed',String(state.theme===id));const preview=item('div','cc-theme-preview');preview.style.setProperty('--swatch-bg',bg);preview.style.setProperty('--swatch-accent',accent);preview.append(item('span','', '◆ PROXIMUS'),item('strong','','BEYOND THE LIMIT.'),item('span','cc-mini-button','Explore →'));b.append(preview,item('strong','',title),item('span','cc-muted',desc),badge(state.theme===id?'Active':'Select theme',state.theme===id?'good':'neutral'));g.append(b)}p.append(g,actions(btn('Open media personalization →',()=>closeThen(()=>$('studio-open').click()))));root.append(p);
 }
 applyTheme();status();dialog.addEventListener('close',releaseClip);
 $('cc-nav').onclick=()=>open();$('cc-hero').onclick=()=>open();$('cc-entry').onclick=()=>open();
 document.querySelectorAll('[data-cc-tab]').forEach(b=>b.onclick=()=>navigate(b.dataset.ccTab));
})();
