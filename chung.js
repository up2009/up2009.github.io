(function(){
var h=document.querySelector('header');if(!h)return;
var ds=h.querySelectorAll('details');ds.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)ds.forEach(function(o){if(o!==d)o.open=false})})});
function shut(){ds.forEach(function(d){d.open=false})}
document.addEventListener('click',function(e){ds.forEach(function(d){if(d.open&&(!d.contains(e.target)||e.target.tagName==='A'))d.open=false})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
var n=new Date(),m=n.getMonth(),day=n.getDate(),msg='';
if(m===11&&day>=10&&day<=28)msg='🎄 Giáng sinh an lành! Chúc bạn một mùa lễ ấm áp';else if((m===11&&day>28)||(m===0&&day<=10))msg='🎆 Chúc mừng năm mới! Năm nay đi một chuyến thật xa nhé';
if(!msg)return;
var bar=document.createElement('div');bar.id='noelbar';var s=document.createElement('span');s.textContent=msg;bar.appendChild(s);var a=document.createElement('a');a.href='thiep.html';a.textContent='💌 Tạo thiệp';bar.appendChild(a);
var bt=document.createElement('button');bt.type='button';bar.appendChild(bt);h.parentNode.insertBefore(bar,h.nextSibling);
var off=false;try{off=localStorage.getItem('up_snow')==='off'}catch(e){}
var snow=null;function paint(){bt.textContent=off?'❄️ Bật tuyết':'❄️ Tắt tuyết';if(snow){snow.remove();snow=null}if(off)return;snow=document.createElement('div');snow.id='noelsnow';snow.setAttribute('aria-hidden','true');
for(var i=0;i<28;i++){var f=document.createElement('i');f.textContent=i%3?'•':'❄';f.style.cssText='left:'+Math.random()*100+'%;font-size:'+(9+Math.random()*13)+'px;animation-duration:'+(9+Math.random()*10)+'s;animation-delay:-'+Math.random()*19+'s';snow.appendChild(f)}document.body.appendChild(snow)}
bt.onclick=function(){off=!off;try{localStorage.setItem('up_snow',off?'off':'on')}catch(e){}paint()};paint();
})();
