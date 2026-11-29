/* Bounded presentation-only effects. No simulation writes. */
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const rgb=(c,a)=>'rgba('+c+','+clamp(a,0,1)+')';
const REALMS={sanctum:'219,176,125',ember:'255,115,55',moon:'99,211,221',throne:'179,115,255'};
const HERO={warden:'187,128,255',sentinel:'135,237,255',reaver:'255,154,86',herald:'105,255,219'};
function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill()}
function stroke(c,pts,color,width){c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(...pts[i]):c.moveTo(...pts[i]);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()}
function aura(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgb(col,a));g.addColorStop(.35,rgb(col,a*.55));g.addColorStop(1,rgb(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function visible(v,x,y,r){return x+r>v.x&&x-r<v.x+v.w&&y+r>v.y&&y-r<v.y+v.h}
export function drawAtmosphere(c,s,v,realm,quality){
 const low=quality==='low',cinema=quality==='cinema',col=REALMS[realm.id]||REALMS.sanctum,t=s.time;
 c.save();const count=low?8:cinema?24:16;
 for(let i=0;i<count;i++){const x=100+rand(i*3+8)*2600,y=100+rand(i*7+4)*1700;if(!visible(v,x,y,190))continue;
  if(!low)aura(c,x,y,135+rand(i)*45,col,.095*(.75+Math.sin(t*1.6+i)*.25));
  for(let j=0;j<(low?2:5);j++){const p=(t*.25+rand(i*31+j))%1;ellipse(c,x+Math.sin(p*TAU+j)*27,y-p*63,1.3,2.1,rgb(col,(1-p)*.5))}
 }
 if(!low){const n=cinema?5:2;for(let i=0;i<n;i++){c.save();c.translate(v.x+v.w*(.16+i*.73/n)+Math.sin(t*.17+i)*120,v.y+v.h*(.25+rand(i)*.65));c.scale(1,.32);aura(c,0,0,Math.min(260,v.w*.37),col,.065);c.restore()}}
 c.restore();
}
export function drawCombatLights(c,s,v,quality){
 const low=quality==='low',max=low?2:quality==='cinema'?12:6;let n=0;c.save();c.globalCompositeOperation='screen';
 if(!low)aura(c,s.player.x,s.player.y,112,HERO[s.player.champion]||HERO.warden,.12);
 for(let i=s.effects.length-1;i>=0&&n<max;i--){const f=s.effects[i];if(!['ultimate','meteor','phoenix','stormcall','nova','freeze','cleave','bossEnrage','bossEntrance'].includes(f.kind)||!visible(v,f.x,f.y,300))continue;
 const col=f.kind==='freeze'?'135,237,255':['meteor','phoenix','cleave'].includes(f.kind)?'255,165,72':f.kind.startsWith('boss')?'255,105,144':HERO[f.champion||s.player.champion]||HERO.warden;
 aura(c,f.x,f.y,Math.min(350,Math.max(70,(f.size||100)*.95)),col,Math.min(.28,f.t*.25));n++}c.restore();
}
export function drawSpectacle(c,f,s,q){
 const low=q==='low',major=['bossEntrance','bossEnrage','ultimate','phoenix'].includes(f.kind);
 const life=f.kind==='bossEntrance'?1.45:f.kind==='bossEnrage'?1.1:major?1:f.kind==='impact'?.24:f.kind==='freeze'?.75:f.kind==='cleave'?.42:.65;
 const t=clamp(f.t/life,0,1),p=1-t,r=f.size||80,col=f.kind.startsWith('boss')?'255,120,155':['meteor','phoenix','cleave'].includes(f.kind)?'255,190,100':f.kind==='freeze'?'167,244,255':f.kind==='impact'?'255,230,195':HERO[f.champion||s.player.champion]||HERO.warden;
 c.save();c.translate(f.x,f.y);
 if(major){const radius=12+r*(.34+p*.86);c.strokeStyle=rgb(col,t*.66);c.lineWidth=2;c.beginPath();c.ellipse(0,0,radius,radius*.78,0,0,TAU);c.stroke();
 if(f.kind.startsWith('boss')){const h=90+95*t,b=c.createLinearGradient(0,-h,0,0);b.addColorStop(0,rgb(col,0));b.addColorStop(1,rgb(col,t*.22));c.fillStyle=b;c.beginPath();c.moveTo(-r*.2,0);c.lineTo(-r*.55,-h);c.lineTo(r*.55,-h);c.lineTo(r*.2,0);c.closePath();c.fill()}}
 const sparks=f.kind==='impact'?(low?2:4):low?5:q==='cinema'?18:10;
 for(let i=0;i<sparks;i++){const a=i*TAU/sparks+rand(f.x+i)*.7,d=r*(.12+p*.9)*(.55+rand(i*71+f.y)*.45),x=Math.cos(a)*d,y=Math.sin(a)*d;stroke(c,[[x-Math.cos(a)*(3+9*t),y-Math.sin(a)*(3+9*t)],[x,y]],rgb(col,t*.83),major?2.2:1.5);if(!low&&major)ellipse(c,x,y,1.5+t,1.5+t,rgb('255,250,229',t*.8))}c.restore();
}
export function drawFamiliar(c,x,y,a,t,q){c.save();c.translate(x,y);c.rotate(a+Math.PI/2);const wing=10+Math.sin(t*10+a)*5;if(q!=='low')aura(c,0,0,25,'100,255,220',.21);
 for(const side of [-1,1]){c.save();c.scale(side,1);c.beginPath();c.moveTo(0,-5);c.bezierCurveTo(6,-16,wing+8,-11,wing+9,5);c.quadraticCurveTo(9,1,0,10);c.fillStyle='rgba(91,220,210,.65)';c.fill();c.strokeStyle='#aaffed';c.lineWidth=1.3;c.stroke();c.restore()}ellipse(c,0,0,5,11,'#2c8e92');ellipse(c,0,-4,3,5,'#e5fff4');c.restore()}
export function cameraImpulse(effects,time,enabled){if(!enabled)return {x:0,y:0};let power=0;for(const f of effects){const n=f.kind==='ultimate'?4:f.kind==='bossEnrage'||f.kind==='phoenix'?3:f.kind==='hurt'?2:0;power=Math.max(power,n*clamp(f.t,0,1))}return {x:Math.sin(time*43)*power,y:Math.cos(time*39)*power*.7}}
