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
h.parentNode.insertBefore(bar,h.nextSibling);
})();
