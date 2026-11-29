/* Original illustrated SVG sprites. All assets are local, with no network or external art dependencies. */
export const PALETTES=Object.freeze({
 warden:['#100e24','#342344','#a99ac5','#f0deff','#b67aff','#4d266f'],
 sentinel:['#0b1d2c','#254c62','#a8c8d8','#e9ffff','#79dfff','#194a6a'],
 reaver:['#210e17','#5e2829','#b38b7e','#ffddac','#ff7842','#70272e'],
 herald:['#0c2023','#235557','#9bbeb3','#d8fff1','#65efd1','#155b57']
});
const P=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const E=(x,y,rx,ry,f,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const L=(d,s,w=1)=>P(d,'none',s,w);
export function championSVG(id='warden',style='standard',weapon='signature'){
 const [ink,shade,steel,shine,accent,cloth]=PALETTES[id]||PALETTES.warden;
 const gold=style==='crowned',eclipse=style==='eclipse';
 const metal=gold?'#d9bc83':eclipse?'#635a8b':steel,light=gold?'#fff0bc':eclipse?'#d3b4ff':shine,dark=gold?'#594037':eclipse?'#1c1734':shade;
 const blade=weapon==='astral'?'#bcf6ff':weapon==='dominion'?'#ff7e86':accent;
 const grad=(id,colors)=>'<linearGradient id="'+id+'" x1="0%" y1="0%" x2="90%" y2="100%">'+colors.map(([n,c])=>'<stop offset="'+n+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 let o='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="360" viewBox="0 0 320 360"><defs>'+
 grad('steel',[[0,light],[23,metal],[54,dark],[77,metal],[100,ink]])+
 grad('dark',[[0,metal],[35,dark],[100,ink]])+
 grad('cloak',[[0,accent],[27,cloth],[70,ink],[100,cloth]])+
 grad('blade',[[0,'#ffffff'],[28,blade],[70,dark],[100,blade]])+
 '<radialGradient id="gem"><stop stop-color="#ffffff"/><stop offset=".35" stop-color="'+accent+'"/><stop offset="1" stop-color="'+dark+'"/></radialGradient></defs>';
 const a=(d,f='url(#steel)',s=light,w=1.5)=>P(d,f,s,w);
 // Curved cape, embroidered folds and weighted hem.
 o+=a('M110 111 Q78 117 69 155 C61 191 59 241 34 303 Q66 296 78 324 Q101 306 120 332 Q153 312 172 331 Q202 310 241 322 Q235 293 272 303 C243 256 254 181 222 140 Q203 116 199 109Z','url(#cloak)',dark,2);
 for(const d of ['M94 141 Q86 235 60 300 Q87 286 92 313','M119 135 C111 201 117 273 102 315','M145 141 Q144 231 137 309','M184 137 Q197 235 191 314','M211 139 C218 213 224 271 241 303'])o+=L(d,accent,1.3);
 // Articulated rounded greaves, boots, vambraces and hands.
 for(const side of [-1,1]){
  o+='<g transform="translate(160 0) scale('+side+' 1)">';
  o+=a('M7 205 Q29 195 48 208 L54 249 Q45 264 23 259 L13 247Z','url(#dark)');
  o+=a('M21 249 Q40 239 54 249 Q56 263 50 280 L43 309 Q30 318 17 308 L16 277Z');
  o+=a('M22 276 Q34 270 45 278 L40 302 Q33 310 22 303Z','url(#dark)');
  o+=a('M17 305 Q33 295 43 305 Q57 309 62 323 Q59 333 31 333 Q15 332 12 325Z');
  o+=L('M23 313 Q37 318 51 318 M21 321 Q36 326 53 325',dark,2);
  o+=a('M17 243 Q31 234 49 243 Q48 258 33 264 Q22 258 17 243Z');
  o+=a('M38 137 Q67 132 81 150 L88 185 Q83 201 68 205 Q57 190 55 174 L40 163Z','url(#dark)');
  o+=a('M67 181 Q83 174 91 184 L93 218 Q86 232 70 226 L62 201Z');
  o+=a('M71 219 Q82 213 91 219 Q102 229 94 240 Q83 250 72 240 L65 231Z','url(#dark)');
  o+=L('M70 192 Q79 187 89 190 M73 205 L90 199 M76 227 L92 230',light,2);
  o+='</g>';
 }
 // Layered sculpted cuirass, chest jewel, overlapping waist plates.
 o+=a('M110 113 Q130 98 160 107 Q191 99 211 113 C222 139 215 167 207 189 Q194 207 160 214 Q126 207 113 189 C103 164 98 140 110 113Z');
 o+=a('M114 123 Q135 110 159 120 Q184 110 207 123 Q211 145 198 163 Q182 180 160 183 Q138 180 122 163 Q109 145 114 123Z','url(#dark)');
 o+=a('M119 130 Q134 117 153 129 L160 155 L167 129 Q186 117 201 130 Q198 151 180 165 L160 175 L140 165 Q122 151 119 130Z');
 o+=a('M145 130 Q160 121 175 130 L173 151 Q160 170 147 151Z','url(#gem)',light,2);
 o+=L('M124 139 Q134 155 147 160 M196 139 Q186 155 173 160 M130 177 Q160 196 190 177',light,2);
 for(let j=0;j<3;j++)o+=a('M'+(120+j*5)+' '+(182+j*9)+' Q160 '+(200+j*7)+' '+(200-j*5)+' '+(182+j*9)+' L'+(196-j*5)+' '+(195+j*8)+' Q160 '+(211+j*7)+' '+(124+j*5)+' '+(195+j*8)+'Z','url(#steel)',dark,1);
 o+=a('M117 205 Q160 215 203 205 L204 222 Q160 238 116 222Z','url(#dark)')+E(160,219,13,10,'url(#gem)',light,2);
 for(const side of [-1,1]){
  o+='<g transform="translate(160 0) scale('+side+' 1)">';
  o+=a('M16 216 Q37 213 50 207 Q60 223 54 249 Q41 261 22 251 Q15 235 16 216Z');
  o+=L('M22 224 Q36 233 48 221 M24 238 Q37 244 48 234',dark,2);
  const sh=id==='sentinel'?'M25 120 C31 90 57 73 81 83 L99 106 Q102 131 76 147 Q46 153 25 134Z':id==='reaver'?'M25 120 Q44 91 58 94 L91 72 Q81 99 104 113 Q94 145 72 150 Q43 150 25 134Z':'M25 119 Q40 92 64 91 Q86 89 95 108 Q101 126 76 146 Q44 153 25 134Z';
  o+=a(sh,'url(#steel)',light,2)+a('M34 123 Q48 100 66 100 Q83 100 86 113 Q86 130 68 137 Q49 143 34 123Z','url(#dark)');
  o+=L('M39 122 Q53 112 64 117 Q71 120 80 113 M45 132 Q61 126 71 132',accent,2);
  if(id==='sentinel')o+=a('M58 99 L65 70 Q72 85 76 98 L91 80 L91 106Z','url(#blade)',light,1.2);
  if(id==='reaver')o+=L('M47 115 L58 127 L66 115 L76 129',accent,2.5);
  o+='</g>';
 }
 // Distinct helmet silhouettes and recessed luminous visor.
 o+=a('M130 92 Q133 112 160 120 Q187 112 190 92 L185 105 Q160 132 135 105Z','url(#dark)');
 o+=a('M122 55 C126 26 145 19 160 18 C180 19 198 29 200 55 L197 85 Q193 108 160 116 Q127 108 123 85Z','url(#steel)',light,2.2);
 o+=a('M132 47 Q143 32 160 30 Q179 32 189 47 L187 63 Q160 49 133 63Z','url(#dark)');
 o+=a('M128 65 Q141 57 160 66 Q179 57 192 65 L190 82 Q177 92 160 88 Q143 92 130 82Z',ink,dark,2);
 o+=a('M132 68 Q144 64 153 71 L153 78 Q140 78 133 75Z','url(#gem)',accent,.7)+a('M188 68 Q176 64 167 71 L167 78 Q180 78 187 75Z','url(#gem)',accent,.7);
 o+=a('M160 39 Q170 49 166 70 L168 89 Q160 108 152 89 L154 70 Q150 49 160 39Z');
 o+=L('M139 90 Q147 102 154 105 M181 90 Q173 102 166 105',light,1.6);
 if(gold)o+=a('M125 46 L118 17 Q137 20 145 32 L160 5 L175 32 Q183 20 202 17 L195 46 Q160 35 125 46Z');
 else if(eclipse)o+=a('M125 45 Q111 26 118 13 Q135 24 144 35 L160 16 L176 35 Q185 24 202 13 Q209 26 195 45Z','url(#dark)');
 else if(id==='reaver')o+=a('M126 46 Q110 36 113 14 Q132 25 144 38 L160 23 L176 38 Q188 25 207 14 Q210 36 194 46Z','url(#dark)',accent,2);
 else if(id==='sentinel')o+=a('M130 45 L124 24 L140 34 L160 10 L180 34 L196 24 L190 45Z','url(#blade)');
 else if(id==='herald')o+=E(160,61,54,55,'none',accent,2.6)+E(160,61,59,60,'none',light,.8);
 else o+=a('M132 43 Q123 30 123 22 Q137 27 146 36 L160 24 L174 36 Q183 27 197 22 Q197 30 188 43Z','url(#dark)');
 // Champion weapons drawn as original curved illustrations.
 if(id==='warden'){
  for(const side of [-1,1]){o+='<g transform="translate(160 0) scale('+side+' 1)">';
   o+=a('M87 225 Q101 190 104 150 Q110 116 137 82 Q142 128 121 166 Q113 190 95 221 L107 232 Q88 242 76 231Z','url(#blade)',blade,2);
   o+=L('M95 223 Q125 163 137 82',light,2.5)+a('M70 228 Q91 218 111 231 L106 238 Q89 231 76 238Z');o+='</g>'}
 }else if(id==='sentinel'){
  o+=L('M254 289 L276 86',dark,10)+L('M254 289 L276 86',light,3);
  o+=a('M274 101 Q251 76 270 28 L283 10 Q302 55 289 84Z','url(#blade)',blade,2.3);
  o+=a('M77 165 Q42 154 24 178 Q17 230 46 263 Q74 252 94 217 L94 178Z','url(#steel)',light,2.5);
  o+=a('M58 172 Q39 172 32 184 Q26 222 46 248 Q66 235 82 212 L82 185Z','url(#dark)',blade,2.5);
  o+=a('M53 183 L66 207 L53 233 L40 207Z','url(#gem)',light,2);
 }else if(id==='reaver'){
  o+=a('M251 230 Q262 210 256 179 Q240 150 247 108 Q259 69 291 65 Q301 114 282 155 Q277 192 269 219 L280 233 Q265 244 248 237Z','url(#blade)',blade,2.5);
  o+=L('M270 215 Q279 147 291 65',light,2.7)+L('M254 150 L269 164 L260 179 L272 189',blade,3);
  o+=a('M75 225 Q57 197 32 161 Q57 163 71 184 Q85 205 87 221 L98 234 L79 240Z','url(#blade)',blade,2);
 }else{
  o+=L('M254 314 Q258 204 265 98',dark,10)+L('M254 314 Q258 204 265 98',metal,4);
  o+=a('M265 104 Q241 80 249 51 Q259 33 265 14 Q274 32 288 51 Q295 80 265 104Z','url(#blade)',blade,2.5)+E(265,60,27,37,'none',accent,1.6);
  o+=a('M66 174 Q90 182 96 208 Q91 235 66 245 Q40 235 36 208 Q40 182 66 174Z','url(#dark)',blade,2)+E(66,208,15,21,'url(#gem)',light,1.5)+L('M45 187 L86 229 M87 187 L45 229',accent,1);
 }
 return o+'</svg>';
}
export function realmSVG(id){
 const palettes={sanctum:['#171b25','#77716b','#bba57b','#e3bd80'],ember:['#1b1519','#635057','#a04b38','#ff8450'],moon:['#14242a','#597278','#73a5b4','#a2e6e8'],throne:['#171328','#564367','#8f69c1','#c192ff']};
 const p=palettes[id]||palettes.sanctum;
 let o='<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="stone" x2="100%" y2="100%"><stop stop-color="'+p[1]+'" stop-opacity=".52"/><stop offset=".4" stop-color="'+p[0]+'"/><stop offset="1" stop-color="#090c16"/></linearGradient><radialGradient id="stain"><stop stop-color="'+p[2]+'" stop-opacity=".25"/><stop offset="1" stop-color="'+p[2]+'" stop-opacity="0"/></radialGradient></defs><rect width="512" height="512" fill="'+p[0]+'"/>';
 const rand=n=>{const v=Math.sin(n*91.7+17.2)*43758.5453;return v-Math.floor(v)};
 for(let j=-1;j<5;j++)for(let i=-1;i<5;i++){
  const x=i*128+(j%2?64:0),y=j*128,n=i+j*17;
  o+='<g transform="translate('+x+' '+y+')">';
  o+=P('M3 8 Q37 2 69 5 L120 3 Q127 38 124 74 L120 122 Q63 127 4 120 Q8 64 3 8Z','url(#stone)',p[1],.9)+E(64,62,58,52,'url(#stain)');
  if(rand(n)>.36){const d='M4 45 L34 60 L49 44 L76 84 L112 105';o+=L(d,'#090a10',3.5)+L(d,p[2],.8);if(id==='ember'||id==='throne')o+=L(d,p[3],1.4)}
  for(let k=0;k<12;k++)o+=E(10+rand(n*97+k)*107,10+rand(n*51+k+8)*107,1+rand(k+n)*2,.8,p[1]);
  if(rand(n)>.8)o+=L('M42 49 Q64 25 86 49 L64 82Z M54 60 L74 60',p[2],1);
  o+='</g>';
 }
 return o+'</svg>';
}
const cache=new Map(),listeners=new Set();
export function onArtReady(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
function image(key,svg){
 if(typeof Image==='undefined')return null;
 if(!cache.has(key)){const img=new Image();img.decoding='async';cache.set(key,img);img.onload=()=>{for(const fn of listeners)fn(key,true)};img.onerror=()=>{for(const fn of listeners)fn(key,false)};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg())}
 const img=cache.get(key);return img.complete&&img.naturalWidth?img:null;
}
export function championArt(id,style,weapon){return image('hero:'+id+':'+style+':'+weapon,()=>championSVG(id,style,weapon))}
export function realmArt(id){return image('realm:'+id,()=>realmSVG(id))}
export function preloadArt(){for(const id of Object.keys(PALETTES))championArt(id,'standard','signature');for(const id of ['sanctum','ember','moon','throne'])realmArt(id)}
export function artState(key){const img=cache.get(key);return img&&img.complete?(img.naturalWidth?'ready':'failed'):'pending'}
