(function(){
var h=document.querySelector('header');if(!h)return;
var ds=h.querySelectorAll('details');ds.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)ds.forEach(function(o){if(o!==d)o.open=false})})});
function shut(){ds.forEach(function(d){d.open=false})}
document.addEventListener('click',function(e){ds.forEach(function(d){if(d.open&&(!d.contains(e.target)||e.target.tagName==='A'))d.open=false})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
var n=new Date(),m=n.getMonth(),day=n.getDate(),msg='',ico='';
if(m===11&&day>=10&&day<=28)ico='tree',msg='Giáng sinh an lành! Chúc bạn một mùa lễ ấm áp';else if((m===11&&day>28)||(m===0&&day<=10))ico='firework',msg='Chúc mừng năm mới! Năm nay đi một chuyến thật xa nhé';
if(!msg)return;
var bar=document.createElement('div');bar.id='noelbar';var s=document.createElement('span');s.textContent=msg;if(window.UPI)s.innerHTML=UPI(ico)+' '+s.innerHTML;bar.appendChild(s);var a=document.createElement('a');a.href='thiep.html';a.innerHTML=(window.UPI?UPI('letter')+' ':'')+'Tạo thiệp';bar.appendChild(a);
h.parentNode.insertBefore(bar,h.nextSibling);
})();
(function(){
var w=document.createElement('div');w.className='fab';
function btn(t,l,fn){var b=document.createElement('button');b.type='button';b.innerHTML=window.UPI?UPI(t):'•';b.setAttribute('aria-label',l);b.title=l;b.onclick=fn;w.appendChild(b);return b}
var up=btn('up','Lên đầu trang',function(){scrollTo({top:0,behavior:'smooth'})});up.hidden=true;
btn('share','Chia sẻ trang này',function(){var b=this,u=location.href.split('?')[0];if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){});return}if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.innerHTML=UPI('check');setTimeout(function(){b.innerHTML=UPI('share')},1500)})});
document.body.appendChild(w);
addEventListener('scroll',function(){up.hidden=scrollY<600},{passive:true});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();
