(() => {
  const buttons=[...document.querySelectorAll('[data-view]')],panels=[...document.querySelectorAll('[data-panel]')];
  for(const button of buttons) button.addEventListener('click',()=>{
    const key=button.dataset.view;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    panels.forEach(p=>p.hidden=p.dataset.panel!==key);
  });
  const input=document.getElementById('config-search'),counter=document.getElementById('config-count');
  if(input){
    const groups=[...document.querySelectorAll('[data-config-group]')];
    const state=new Map(groups.map(g=>[g,g.open]));
    input.addEventListener('input',()=>{
      const q=input.value.trim().toLowerCase();let count=0,groupCount=0;
      groups.forEach(g=>{
        const groupName=g.querySelector('summary').textContent.toLowerCase();
        let matches=0;
        g.querySelectorAll('[data-config]').forEach(row=>{const yes=!q||groupName.includes(q)||row.textContent.toLowerCase().includes(q);row.hidden=!yes;if(yes){matches++;count++;}});
        g.hidden=matches===0;if(matches)groupCount++;g.open=q?matches>0:state.get(g);
      });
      counter.textContent=count+' settings in '+groupCount+' groups';
    });
  }
  const audios=[...document.querySelectorAll('audio')];audios.forEach(a=>a.addEventListener('play',()=>audios.forEach(b=>{if(a!==b)b.pause()})));
})();
(() => {
 const search=document.getElementById('module-search'),category=document.getElementById('module-category');
 if(search && category){
  const cards=[...document.querySelectorAll('[data-module]')],count=document.getElementById('module-count');
  const filter=()=>{const q=search.value.trim().toLowerCase(),cat=category.value;let n=0;cards.forEach(c=>{const yes=(!q||c.dataset.search.includes(q))&&(!cat||c.dataset.cat===cat);c.hidden=!yes;if(yes)n++});count.textContent=n+' optional module entr'+(n===1?'y':'ies')};
  search.addEventListener('input',filter);category.addEventListener('change',filter);
 }
 if(document.querySelector('.hero-stage') && ['#collection','#launchpad','#manual-directory','#dependencies','#install'].includes(location.hash)){
   const hash=location.hash;location.replace((hash==='#collection'?'modules.html':'archive-tools.html')+hash);
 }
})();
