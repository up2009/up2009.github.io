/* Luu 5 thanh tich tot nhat cua moi tro choi (chi tren trinh duyet cua may nay) */
(function(){
var mem={},views=[];
function get(k){try{var a=JSON.parse(localStorage.getItem('ls_'+k));if(Array.isArray(a))return a}catch(e){}return mem[k]||[]}
function set(k,a){mem[k]=a;try{localStorage.setItem('ls_'+k,JSON.stringify(a))}catch(e){}}
function el(t,s,p){var e=document.createElement(t);if(s!=null)e.textContent=s;if(p)p.appendChild(e);return e}
function paint(v){var b=v.box;b.textContent='';var t=el('h3','Thành tích tốt nhất',b);t.style.margin='0 0 .4rem';if(window.UPI)t.innerHTML=UPI('trophy')+' '+t.innerHTML;var any=false;
 v.list.forEach(function(g){var a=get(g[0]);if(v.list.length>1)el('b',g[1],b);
  if(!a.length){el('p','Chưa có. Chơi một ván nhé!',b).style.margin='.2rem 0 .6rem';return}any=true;
  var o=el('ol',null,b);o.style.cssText='margin:.3rem 0 .6rem;padding-left:1.4rem';
  a.forEach(function(r){el('li',r.x+' · '+r.d,o)})});
 el('small','Lưu trên trình duyệt của máy này. ',b).style.opacity='.75';
 if(any){var x=el('button','Xóa lịch sử',b);x.type='button';x.style.cssText='background:none;border:1px solid currentColor;color:inherit;border-radius:999px;padding:.2rem .7rem;font:inherit;font-size:.85rem;cursor:pointer';
  x.onclick=function(){if(confirm('Xóa lịch sử thành tích của trò chơi này?')){v.list.forEach(function(g){set(g[0],[])});paint(v)}}}}
window.LS={
 add:function(k,score,text){var a=get(k).slice();a.push({s:score,x:text,d:new Date().toLocaleDateString('vi-VN')});a.sort(function(p,q){return q.s-p.s});set(k,a.slice(0,5));views.forEach(paint)},
 show:function(after,list){if(!after)return;var b=document.createElement('section');b.className='lsbox';b.style.cssText='max-width:520px;margin:1.2rem auto;padding:.9rem 1.1rem;border-radius:14px;background:rgba(127,160,150,.16);text-align:left';after.parentNode.insertBefore(b,after.nextSibling);var v={box:b,list:list};views.push(v);paint(v)}
};
})();
