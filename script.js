(function(){
var W="https://wa.me/5561981065713?text=";
var S=[
{t:"Sites",s:"a partir de R$ 497/ano",d:"Sua vitrine aberta 24 horas: quem procura encontra, vê seus serviços e chama no WhatsApp. Site rápido, feito para o celular e com a cara do seu segmento. A partir de R$ 497 por ano — o primeiro ano já inclui a criação. Pronto em até 24 horas e você só paga depois de ver o site pronto.",b:["Botão de WhatsApp em todas as páginas","Mapa, endereço e horários","Pronto para aparecer no Google","Sem mensalidade: valor anual, primeiro ano com criação incluída","Pronto em até 24 horas, pagamento depois de ver pronto"],u:"por ano, a partir de",p:"497",m:"Olá! Quero um site para o meu negócio.",c:"Quero meu site"},
{t:"Google Meu Negócio",s:"R$ 297",d:"Apareça para quem está perto e pronto para comprar: perfil completo no Maps e na busca, criado do zero ou corrigido.",b:["Categorias e serviços cadastrados","Fotos, horários e área de atendimento","Orientação para pedir avaliações"],u:"pagamento único",p:"297",m:"Olá! Quero meu negócio no Google Maps.",c:"Aparecer no Maps"},
{t:"Identidade visual",s:"a partir de R$ 197",d:"Passe confiança antes da primeira conversa: logo e artes profissionais em qualquer tela.",b:["Logo profissional","Paleta de cores e fontes","Artes para redes sociais"],u:"a partir de",p:"197",m:"Olá! Quero criar a identidade visual da minha marca.",c:"Criar minha marca"},
{t:"Tráfego pago",s:"R$ 497 por mês",d:"Coloque seu negócio na frente de quem já está procurando o que você vende, na sua região.",b:["Campanhas por região","Anúncios que levam ao WhatsApp","Relatório simples todo mês"],u:"gestão por mês, a partir de",p:"497",m:"Olá! Quero saber mais sobre tráfego pago.",c:"Quero anunciar"},
{t:"Site Premium",s:"R$ 1.200 por ano · Novo",d:"Site com mais opções para quem quer ir além do site essencial. O Site Premium + loja virtual (e-commerce), por R$ 1.500 por ano, é o upgrade para vender pelo próprio site, com vitrine aberta 24 horas.",b:["Site Premium + loja virtual: R$ 1.500 por ano","Hospedagem de melhor qualidade e domínio incluído","Catálogo de produtos organizado, com fotos e preços","Pedidos direto pelo site ou pelo WhatsApp","Menos dependência de marketplace e taxas de terceiros","Tudo num lugar só, com Google Meu Negócio"],u:"por ano",p:"1.200",m:"Olá! Quero saber mais sobre o Site Premium.",c:"Quero o Premium"},
{t:"Gestão de redes sociais",s:"R$ 600 por mês · Novo",d:"Presença todo dia sem roubar seu tempo: seu negócio postando no Facebook, Instagram e TikTok, sem você parar o que está fazendo. São até 90 posts por mês.",b:["3 postagens por dia com imagens (até 90 por mês)","Promoções e produtos em destaque","Facebook, Instagram e TikTok","Conteúdo com a cara da sua marca"],u:"por mês",p:"600",m:"Olá! Quero saber mais sobre gestão de redes sociais.",c:"Quero nas redes"}];
var tabs=document.getElementById("tabs"),panel=document.getElementById("panel");
function show(i){
Array.prototype.forEach.call(tabs.children,function(b,k){b.setAttribute("aria-selected",k===i)});
var x=S[i];
panel.className="panel";void panel.offsetWidth;panel.className="panel swap";
panel.innerHTML="<div><h3>"+x.t+"</h3><p style='margin-top:.7rem'>"+x.d+"</p></div><ul>"+x.b.map(function(l){return"<li>"+l+"</li>"}).join("")+"</ul><div class='price'><small>"+x.u+"</small><b><em>R$</em>"+x.p+"</b></div><div><a class='btn' target='_blank' rel='noopener' href='"+W+encodeURIComponent(x.m)+"'>"+x.c+"</a></div>";
}
Array.prototype.forEach.call(tabs.children,function(b,i){b.onclick=function(){show(i)}});
var words=["Sites","Google Maps","Identidade visual","Tráfego pago","Site Premium","Redes sociais","WhatsApp","Todo o Brasil"],h="";
for(var r=0;r<4;r++)words.forEach(function(w){h+="<span>"+w+"</span>"});
document.getElementById("mq").innerHTML=h;

var c=document.getElementById("field"),g=c.getContext("2d"),w,hh,dpr,m={x:-999,y:-999},t=0;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var cities=[["Manaus",.42,.2],["Fortaleza",.9,.22],["Salvador",.88,.5],["Goiânia",.66,.52],["Brasília",.74,.4],["São Paulo",.74,.72],["Curitiba",.66,.84],["Porto Alegre",.56,.94]];
function size(){dpr=Math.min(devicePixelRatio||1,2);var r=c.getBoundingClientRect();w=r.width;hh=r.height;c.width=w*dpr;c.height=hh*dpr;g.setTransform(dpr,0,0,dpr,0,0);if(reduce)draw()}
function draw(){
g.clearRect(0,0,w,hh);var gap=30;
for(var x=gap/2;x<w;x+=gap)for(var y=gap/2;y<hh;y+=gap){
var d=Math.hypot(x-m.x,y-m.y),k=Math.max(0,1-d/150);
g.fillStyle=k>0?"rgba(46,124,246,"+(.15+k*.85)+")":"rgba(147,160,191,.16)";
g.beginPath();g.arc(x,y,1.3+k*2.2,0,6.283);g.fill()}
var P=cities.map(function(q){return[q[0],q[1]*w,q[2]*hh]});
g.strokeStyle="rgba(46,124,246,.30)";g.lineWidth=1;
for(var i=0;i<P.length;i++)for(var j=i+1;j<P.length;j++){if(Math.hypot(P[i][1]-P[j][1],P[i][2]-P[j][2])<w*.3){g.beginPath();g.moveTo(P[i][1],P[i][2]);g.lineTo(P[j][1],P[j][2]);g.stroke()}}
g.font="500 12px Figtree,sans-serif";
P.forEach(function(p,i){
var ph=((t/1400)+i*.37)%1;
g.strokeStyle="rgba(46,124,246,"+(1-ph)*.6+")";g.beginPath();g.arc(p[1],p[2],5+ph*26,0,6.283);g.stroke();
g.fillStyle="#FF4B2E";g.beginPath();g.arc(p[1],p[2],4.5,0,6.283);g.fill();
g.fillStyle="rgba(238,241,248,.75)";
if(p[1]>w*.75){g.textAlign="end";g.fillText(p[0],p[1]-10,p[2]+4)}
else{g.textAlign="start";g.fillText(p[0],p[1]+10,p[2]+4)}})}
function loop(n){t=n;draw();requestAnimationFrame(loop)}
size();addEventListener("resize",size);
var hero=c.parentNode;
hero.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;if(reduce)draw()});
hero.addEventListener("pointerleave",function(){m.x=m.y=-999;if(reduce)draw()});
if(!reduce)requestAnimationFrame(loop);
})();
