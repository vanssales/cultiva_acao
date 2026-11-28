/* Formulário: itens de interesse, limite de 3, envio e mensagem do WhatsApp */
var FORM=document.getElementById("lista-form"),OUT=document.getElementById("lista-out"),BOX=document.getElementById("itens"),IMSG=document.getElementById("itens-msg");
PLANTS.forEach(function(p){var l=document.createElement("label");l.className="opt";var c=document.createElement("input");c.type="checkbox";c.name="item";c.value=p.n;l.appendChild(c);l.appendChild(document.createTextNode(" "+p.n));BOX.appendChild(l)});
BOX.addEventListener("change",function(e){if(BOX.querySelectorAll("input:checked").length>3){e.target.checked=false;IMSG.textContent="Escolha até 3 itens."}else{IMSG.textContent=""}});
function val(n){var e=FORM.elements[n];return e&&e.value?e.value.trim():""}
function radio(n){var e=FORM.querySelector('input[name="'+n+'"]:checked');return e?e.value:""}
FORM.addEventListener("submit",function(ev){
  ev.preventDefault();
  var itens=[].map.call(FORM.querySelectorAll('input[name="item"]:checked'),function(i){return i.value});
  var d={nome:val("nome"),email:val("email"),whatsapp:val("whatsapp"),dieta:radio("dieta"),idade:val("idade"),perfil:val("perfil"),pancs:radio("pancs"),itens:itens,preco:val("preco"),cesta:FORM.elements["cesta"].checked,maior18:true,quando:new Date().toISOString()};
  var L=["Olá! Quero entrar na lista do guia Cozinha da Horta.","Nome: "+d.nome,"E-mail: "+d.email];
  if(d.whatsapp)L.push("WhatsApp: "+d.whatsapp);
  if(d.dieta)L.push("Alimentação: "+d.dieta);
  if(d.idade)L.push("Faixa etária: "+d.idade);
  if(d.perfil)L.push("Perfil: "+d.perfil);
  if(d.pancs)L.push("PANCs: "+d.pancs);
  if(itens.length)L.push("Itens de interesse: "+itens.join(", "));
  if(d.preco)L.push("Sobre os R$ 19,90: "+d.preco);
  if(d.cesta)L.push("Quero reservar a cesta Horta Completa (R$ 60,00), retirada na horta.");
  L.push("Tenho 18 anos ou mais e aceito receber aviso sobre o guia.");
  var wa="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(L.join("\n"));
  var btn=FORM.querySelector('button[type="submit"]');btn.disabled=true;btn.textContent="Enviando...";
  save(d).then(function(ok){
    FORM.hidden=true;OUT.hidden=false;OUT.textContent="";
    var h=document.createElement("h3");var p=document.createElement("p");
    h.textContent=ok?"Obrigado, "+d.nome+"!":"Falta um passo, "+d.nome;
    p.textContent=ok?"Seus dados foram registrados. Você receberá o guia gratuito quando ele estiver pronto. Se marcou a cesta, fale com a ONG pelo WhatsApp: a equipe envia a chave Pix.":"Envie suas respostas pelo WhatsApp da Cultiva Ação para entrar na lista. É só tocar no botão e enviar a mensagem.";
    var a=document.createElement("a");a.className="btn"+(ok?" alt":"");a.href=wa;a.target="_blank";a.rel="noopener";
    a.textContent=ok?"Falar com a ONG pelo WhatsApp":"Enviar pelo WhatsApp";
    OUT.appendChild(h);OUT.appendChild(p);OUT.appendChild(a);OUT.scrollIntoView({block:"center"});
  });
});
