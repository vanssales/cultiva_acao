/* Seletor de plantas: chips e cartão de detalhes */
var chips=document.getElementById("chips"),detail=document.getElementById("detail");
function show(i){
  var p=PLANTS[i];
  detail.innerHTML=(p.p?'<span class="tag">PANC</span>':'')+'<div class="detail-media"><img src="'+(p.img||'imgs/guia_plantas.png')+'" alt="'+p.n+'"></div><h3>'+p.n+'</h3><p>'+p.u+'</p><p class="meta">No guia: como escolher, guardar e preparar este item.</p>';
  var b=chips.children;for(var k=0;k<b.length;k++)b[k].setAttribute("aria-pressed",k===i?"true":"false");
}
PLANTS.forEach(function(p,i){
  var b=document.createElement("button");b.type="button";b.className="chip"+(p.p?" panc":"");b.textContent=p.n;
  b.setAttribute("aria-pressed","false");b.onclick=function(){show(i)};chips.appendChild(b);
});
show(8);
