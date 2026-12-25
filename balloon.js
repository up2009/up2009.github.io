// Khinh khi cau tu ve cua trang UP 2009 Fan
function balloonSVG(o){
o=o||{};
var anim=o.anim!==false;
var P=o.pal||['#e8333c','#ffcc1f','#1f9d46'], band=o.band===undefined?'#fff4d6':o.band, dia=o.dia||['#e8333c','#1f9d46'], skirt=o.skirt||P[0];
var flame=o.flame!==false, extra=o.extra!==false, NV='#14285a';
var flag=o.flag!==undefined?!!o.flag:extra, fk=o.flagScale||1.15;
function f(v){return Math.round(v*10)/10}
var HW=[0,72,129,129,129,90,60,43,33,30], YS=[12,12,68,140,196,228,258,275,290,302];
function xs(s,i){return f(150+HW[i]*s)}
function down(s){var ye=f(302+5*Math.sqrt(Math.max(0,1-s*s)));
return 'C'+xs(s,1)+' 12 '+xs(s,2)+' 68 '+xs(s,3)+' 140C'+xs(s,4)+' 196 '+xs(s,5)+' 228 '+xs(s,6)+' 258C'+xs(s,7)+' 275 '+xs(s,8)+' 290 '+xs(s,9)+' '+ye}
function up(s){return 'C'+xs(s,8)+' 290 '+xs(s,7)+' 275 '+xs(s,6)+' 258C'+xs(s,5)+' 228 '+xs(s,4)+' 196 '+xs(s,3)+' 140C'+xs(s,2)+' 68 '+xs(s,1)+' 12 150 12'}
function mouthY(s){return f(302+5*Math.sqrt(Math.max(0,1-s*s)))}
function slice(a,b){var sa=Math.sin(a),sb=Math.sin(b);return 'M150 12'+down(sa)+'L'+xs(sb,9)+' '+mouthY(sb)+up(sb)+'Z'}
var sil='M150 12'+down(1)+'Q150 312 '+xs(-1,9)+' '+mouthY(-1)+up(-1)+'Z';
function rad(Y){var seg=Y<=140?[0,1,2,3]:Y<=258?[3,4,5,6]:[6,7,8,9],lo=0,hi=1,t,y,x,u,i;
for(i=0;i<30;i++){t=(lo+hi)/2;u=1-t;y=u*u*u*YS[seg[0]]+3*u*u*t*YS[seg[1]]+3*u*t*t*YS[seg[2]]+t*t*t*YS[seg[3]];if(y<Y)lo=t;else hi=t}
u=1-t;return u*u*u*HW[seg[0]]+3*u*u*t*HW[seg[1]]+3*u*t*t*HW[seg[2]]+t*t*t*HW[seg[3]]}
function ring(Y,k){var r=rad(Y),pts=[],d;for(d=-90;d<=90;d+=7.5){var a=d*Math.PI/180;pts.push(f(150+r*Math.sin(a))+' '+f(Y-k*Math.cos(a)))}return pts}
function bandPath(y0,y1,k){return 'M'+ring(y0,k).join('L')+'L'+ring(y1,k).reverse().join('L')+'Z'}
// Vietnamese flag: 2:3 red field, yellow five-pointed star in the middle, one point up
function vnFlag(k){var x0=194.5,y0=312,w=51*k,h=34*k,a=5*k,cx=x0+w/2,cy=y0+h/2,R=w/5,p=[],i,t,r;
for(i=0;i<10;i++){t=(i*36-90)*Math.PI/180;r=i%2?R*.381966:R;p.push(f(cx+r*Math.cos(t))+' '+f(cy+r*Math.sin(t)))}
return {pole:'M193.5 380L193.5 '+f(y0-2),top:f(y0-4),star:'M'+p.join('L')+'Z',
cloth:'M'+x0+' '+y0+'Q'+f(x0+w/4)+' '+f(y0-a)+' '+f(cx)+' '+y0+'T'+f(x0+w)+' '+y0+'L'+f(x0+w)+' '+f(y0+h)+'Q'+f(x0+w*.75)+' '+f(y0+h+a)+' '+f(cx)+' '+f(y0+h)+'T'+x0+' '+f(y0+h)+'Z'}}
balloonSVG.geo={f:f,slice:slice,ring:ring,bandPath:bandPath,rad:rad,flag:vnFlag};
var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440" width="300" height="440">';
s+='<defs><radialGradient id="lt" gradientUnits="userSpaceOnUse" cx="98" cy="72" r="200"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".3" stop-color="#fff" stop-opacity=".18"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></radialGradient>'
+'<radialGradient id="eg" gradientUnits="userSpaceOnUse" cx="130" cy="124" r="190"><stop offset=".55" stop-color="#1a0d3a" stop-opacity="0"/><stop offset="1" stop-color="#1a0d3a" stop-opacity=".46"/></radialGradient>'
+'<linearGradient id="bt" gradientUnits="userSpaceOnUse" x1="0" y1="195" x2="0" y2="305"><stop offset="0" stop-color="#1a0d3a" stop-opacity="0"/><stop offset="1" stop-color="#1a0d3a" stop-opacity=".2"/></linearGradient>'
+'<linearGradient id="bs" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#2a1204" stop-opacity=".38"/><stop offset=".38" stop-color="#2a1204" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#2a1204" stop-opacity=".45"/></linearGradient>'
+'<linearGradient id="mt" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#6d7890"/><stop offset=".45" stop-color="#eef2fa"/><stop offset="1" stop-color="#5c667d"/></linearGradient>'
+'<radialGradient id="gl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".45" stop-color="#ff9a2e" stop-opacity=".5"/><stop offset="1" stop-color="#ff8a00" stop-opacity="0"/></radialGradient>'
+'<pattern id="wk" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#9c5f27"/><rect x=".5" y=".6" width="7.5" height="4" rx="2" fill="#dba052"/><rect x="7.5" y="5.6" width="7.5" height="4" rx="2" fill="#c98a3f"/><rect x="-6.5" y="5.6" width="7.5" height="4" rx="2" fill="#c98a3f"/><path d="M1.5 1.8h5M9 6.8h5" stroke="#f0c07a" stroke-width=".9" stroke-linecap="round"/></pattern></defs>';
if(flame&&anim)s+='<style>.fl{transform-origin:150px 346px;animation:fl .42s ease-in-out infinite alternate}.gw{animation:gw .9s ease-in-out infinite alternate}@keyframes fl{0%{transform:scale(1,.86)}50%{transform:scale(1.06,1.02) skewX(2deg)}100%{transform:scale(.95,1.12) skewX(-2deg)}}@keyframes gw{from{opacity:.6}to{opacity:1}}@media(prefers-reduced-motion:reduce){.fl,.gw{animation:none}}</style>';
// envelope: gores
var N=11,i,a,b,d,th=[];for(i=0;i<=N;i++)th.push(-Math.PI/2+i*Math.PI/N);
var dark=['#b8121f','#e0970a','#0f6e2f'];if(o.dark)dark=o.dark;
function dim(h){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,bl=n&255;return 'rgb('+Math.round(r*.62)+','+Math.round(g*.62)+','+Math.round(bl*.62)+')'}
for(i=0;i<N;i++){d=Math.abs(i-(N-1)/2)%3;a=th[i];b=th[i+1];var w=b-a,col=o.cols?o.cols[i]:P[d],dk=o.cols?dim(col):dark[d];
s+='<path d="'+slice(a,b)+'" fill="'+col+'"/>';
s+='<path d="'+slice(a+w*.74,b)+'" fill="'+dk+'" opacity=".55"/>';
s+='<path d="'+slice(a+w*.88,b)+'" fill="'+dk+'" opacity=".6"/>';
s+='<path d="'+slice(a,a+w*.13)+'" fill="'+dk+'" opacity=".4"/>';
s+='<path d="'+slice(a+w*.24,a+w*.6)+'" fill="#fff" opacity=".13"/>';
s+='<path d="'+slice(a+w*.34,a+w*.49)+'" fill="#fff" opacity=".17"/>'}
// decorated bands
if(o.stripes)o.stripes.forEach(function(q){s+='<path d="'+bandPath(q[0],q[1],12)+'" fill="'+o.accent+'"/>'});
if(o.dots){[52,88,124,160,196,230].forEach(function(Y,row){var r=rad(Y);for(var j=-4;j<=4;j++){var t=(j*21+(row%2)*10.5)*Math.PI/180;if(Math.abs(t)>1.45)continue;s+='<ellipse cx="'+f(150+r*Math.sin(t))+'" cy="'+f(Y-12*Math.cos(t))+'" rx="'+f(9*Math.cos(t))+'" ry="9" fill="'+o.accent+'"/>'}})}
if(band){s+='<path d="'+bandPath(130,164,15)+'" fill="'+band+'"/>';
var rm=rad(147);for(i=-5;i<=5;i++){a=i*15*Math.PI/180;var cx=150+rm*Math.sin(a),cy=147-15*Math.cos(a),hw=9*Math.cos(a);
s+='<path d="M'+f(cx)+' '+f(cy-12)+'L'+f(cx+hw)+' '+f(cy)+'L'+f(cx)+' '+f(cy+12)+'L'+f(cx-hw)+' '+f(cy)+'Z" fill="'+dia[Math.abs(i)%2]+'"/>';
s+='<circle cx="'+f(cx)+'" cy="'+f(cy)+'" r="'+f(2.6*Math.cos(a)+.4)+'" fill="#ffcc1f"/>'}
s+='<path d="M'+ring(130,15).join('L')+'" fill="none" stroke="#e0970a" stroke-width="3"/><path d="M'+ring(164,15).join('L')+'" fill="none" stroke="#e0970a" stroke-width="3"/>';
s+='<path d="'+bandPath(54,63,12)+'" fill="'+band+'"/><path d="M'+ring(58.5,12).join('L')+'" fill="none" stroke="#e0970a" stroke-width="2.2" stroke-dasharray="1 7" stroke-linecap="round"/>';
}
// load tapes
for(i=1;i<N;i++){var sn=Math.sin(th[i]);s+='<path d="M150 12'+down(sn)+'" fill="none" stroke="#3a0d1c" stroke-opacity=".38" stroke-width="1.3"/>'}
// light and shade
s+='<path d="'+sil+'" fill="url(#eg)"/><path d="'+sil+'" fill="url(#bt)"/><path d="'+sil+'" fill="url(#lt)"/>';
s+='<path d="M'+f(150-124)+' 140C27 100 47 62 86 36" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3.5" stroke-linecap="round"/><circle cx="31" cy="158" r="2.200" fill="#fff" opacity=".75"/>';
// bunting
var bt=ring(222,13);s+='<path d="M'+bt.join('L')+'" fill="none" stroke="#5a3418" stroke-width="1.6"/>';
var rb=rad(222),fc=['#ffffff','#ffcc1f','#1f9d46','#e8333c'];for(i=-6;i<=6;i++){a=i*13*Math.PI/180;var bx=150+rb*Math.sin(a),by=222-13*Math.cos(a),h2=6.5*Math.cos(a)+.8;
s+='<path d="M'+f(bx-h2)+' '+f(by)+'L'+f(bx+h2)+' '+f(by)+'L'+f(bx)+' '+f(by+14)+'Z" fill="'+fc[(i+8)%4]+'" stroke="'+NV+'" stroke-width=".9" stroke-linejoin="round"/>'}
s+='<path d="'+sil+'" fill="none" stroke="'+NV+'" stroke-opacity=".75" stroke-width="2.200"/>';
// crown
s+='<ellipse cx="150" cy="14" rx="21" ry="5" fill="'+P[0]+'" stroke="'+NV+'" stroke-width="1.6"/><circle cx="150" cy="7.500" r="4.500" fill="#ffcc1f" stroke="'+NV+'" stroke-width="1.6"/>';
// mouth and skirt
s+='<ellipse cx="150" cy="305" rx="29" ry="6" fill="#3d1508"/>';
s+='<path d="M120 303Q150 312 180 303L171 321Q150 328 129 321Z" fill="'+skirt+'" stroke="'+NV+'" stroke-width="1.8" stroke-linejoin="round"/><path d="M128 318l5 -6 5 8 6 -8 6 9 6 -9 6 8 5 -8 5 6" fill="none" stroke="#ffcc1f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
// cables
s+='<path d="M122 312L110 374M131 322L128 373M169 322L172 373M178 312L190 374" fill="none" stroke="#4a3423" stroke-width="1.5"/>';
// flame
if(flame)s+='<circle class="gw" cx="150" cy="324" r="44" fill="url(#gl)"/><g class="fl"><path d="M150 347C134 342 131 327 141 315C140 322 144 326 147 326C143 317 145 307 154 297C153 309 160 313 163 320C169 332 165 343 150 347Z" fill="#ff7a1a"/><path d="M150 345C141 342 140 332 146 325C147 330 150 332 152 330C149 323 152 316 156 312C156 321 162 326 161 333C161 340 156 344 150 345Z" fill="#ffc53d"/><path d="M150 343C145 341 145 335 151 329C151 334 155 335 155 338C155 341 153 343 150 343Z" fill="#fff6cf"/></g>';
// burner and poles
s+='<path d="M114 375L135 356M186 375L165 356M134 374L143 356M166 374L157 356" fill="none" stroke="#2e3448" stroke-width="3" stroke-linecap="round"/>';
s+='<rect x="138" y="346" width="10" height="10" rx="2" fill="url(#mt)" stroke="'+NV+'" stroke-width="1.3"/><rect x="152" y="346" width="10" height="10" rx="2" fill="url(#mt)" stroke="'+NV+'" stroke-width="1.3"/><rect x="132" y="354.500" width="36" height="5" rx="2.500" fill="url(#mt)" stroke="'+NV+'" stroke-width="1.3"/>';
// basket
var body='M111 382H189L182 427Q181 434 173 434H127Q119 434 118 427Z';
s+='<path d="'+body+'" fill="url(#wk)"/>';
s+='<path d="M123 384L128 432M137 384L139.500 433M150 384V433M163 384L160.500 433M177 384L172 432" fill="none" stroke="#7a4518" stroke-width="2.200" opacity=".55"/>';
s+='<path d="M114 402Q150 406 186 402" fill="none" stroke="#7a4518" stroke-width="4"/><path d="M114 402Q150 406 186 402" fill="none" stroke="#e9b266" stroke-width="1.400" stroke-dasharray="4 3"/>';
s+='<path d="'+body+'" fill="url(#bs)"/><path d="M119.500 423H180.500L179 428Q178 434 172 434H128Q122 434 121 428Z" fill="#6b3716"/><path d="'+body+'" fill="none" stroke="'+NV+'" stroke-width="2" stroke-linejoin="round"/>';
s+='<path d="M113 385q9 12 18.500 0q9 12 18.500 0q9 12 18.500 0q9 12 18.500 0" fill="none" stroke="'+NV+'" stroke-width="3.600" stroke-linecap="round"/><path d="M113 385q9 12 18.500 0q9 12 18.500 0q9 12 18.500 0q9 12 18.500 0" fill="none" stroke="#ffe7b0" stroke-width="2" stroke-linecap="round"/>';
s+='<rect x="106" y="373" width="88" height="12" rx="6" fill="#7d4019" stroke="'+NV+'" stroke-width="2"/><path d="M112 377.500H188" stroke="#fff" stroke-opacity=".35" stroke-width="2.400" stroke-linecap="round"/><path d="M112 381.500H188" stroke="#ffe7b0" stroke-width=".9" stroke-dasharray="3 3"/>';
for(i=114;i<=186;i+=24)s+='<circle cx="'+i+'" cy="385" r="2.400" fill="#ffcc1f" stroke="'+NV+'" stroke-width=".9"/>';
if(extra){
// sand bags
[[108,-1],[192,1]].forEach(function(q){var x=q[0];s+='<path d="M'+x+' 383q'+(q[1]*3)+' 6 '+(q[1]*1)+' 13" fill="none" stroke="#4a3423" stroke-width="1.5"/><path d="M'+(x+q[1])+' 395c-4 2 -10 11 -8 17c2 5 14 5 16 0c2 -6 -4 -15 -8 -17z" fill="#e2c08a" stroke="'+NV+'" stroke-width="1.6"/><path d="M'+(x+q[1]-4)+' 398h8" stroke="#8a5530" stroke-width="2" stroke-linecap="round"/><path d="M'+(x+q[1]-4)+' 408q3 3 8 1" fill="none" stroke="#b08a52" stroke-width="1.4"/>'});
}
if(flag){var F=vnFlag(fk);
s+='<path d="'+F.pole+'" fill="none" stroke="'+NV+'" stroke-width="2.400" stroke-linecap="round"/><path d="'+F.cloth+'" fill="#da251d" stroke="#8a0f0c" stroke-width="1.100" stroke-linejoin="round"/><path d="'+F.star+'" fill="#ffff00"/><circle cx="193.500" cy="'+F.top+'" r="3" fill="#ffcc1f" stroke="'+NV+'" stroke-width="1"/>';
}
return s+'</svg>';
}
