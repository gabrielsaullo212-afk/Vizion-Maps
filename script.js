var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

function iconSvg(inner, size){
  return '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
}

var ICONS = {
  pet: '<ellipse cx="12" cy="15.5" rx="4.2" ry="3.4"/><circle cx="6.8" cy="11" r="1.6"/><circle cx="10.4" cy="8.6" r="1.6"/><circle cx="13.6" cy="8.6" r="1.6"/><circle cx="17.2" cy="11" r="1.6"/>',
  beleza: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
  barbearia: '<path d="M12 13.5c-1.6-2.1-4.2-3.1-6.7-2.6C3 11.4 2 13.4 3 14.9c1 1.5 3 1 4 .1.8-.8 1.8-1.1 3-1 1.4 0 2 .4 2 .4s.6-.4 2-.4c1.2-.1 2.2.2 3 1 1 .9 3 1.4 4-.1 1-1.5 0-3.5-2.3-4-2.5-.5-5.1.5-6.7 2.6Z"/>',
  restaurante: '<path d="M5 16a7 7 0 0 1 14 0Z"/><path d="M12 9V7.5"/><circle cx="12" cy="6" r="1"/><path d="M3 19.5h18"/>',
  hamburgueria: '<path d="M5 10a7 4.5 0 0 1 14 0Z"/><path d="M4 13.5h16"/><path d="M5 17a7 3.5 0 0 0 14 0Z"/>',
  imobiliaria: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
  advocacia: '<path d="M12 4v16"/><path d="M6 20h12"/><path d="M4 7h16"/><path d="M7 7l-2.5 5a2.8 2.8 0 0 0 5 0Z"/><path d="M17 7l-2.5 5a2.8 2.8 0 0 0 5 0Z"/>',
  academia: '<path d="M7 8v8M4 10v4M17 8v8M20 10v4M7 12h10"/>',
  clinica: '<path d="M12 4.5c-1.8 0-2.8.9-3.3 2.3-.4 1.1-1.3 1.9-1.3 3.4 0 1.8.8 2.9 1.2 4.4.4 1.6.8 3.9 1.9 3.9 1 0 .9-1.9 1.5-3.9.6 2 1.5 3.9 2.5 3.9 1.1 0 1.5-2.3 1.9-3.9.4-1.5 1.2-2.6 1.2-4.4 0-1.5-.9-2.3-1.3-3.4-.5-1.4-1.5-2.3-3.3-2.3Z"/>',
  moda: '<path d="M8.5 4L3 7.5 5 11l2.5-1.2V20h9V9.8L19 11l2-3.5L15.5 4a2.5 2.5 0 0 1-7 0Z"/>',
  supermercado: '<path d="M3 4h2l2.4 11.4A2 2 0 0 0 9.4 17h7.9a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
  oficina: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
};

var MODELS = [
  { id:'pet', cat:'comercio', catLabel:'Comércio', nome:'Pet Shop & Banho e Tosa',
    grad:'linear-gradient(135deg,#12294d,#2e7cf6)', alt:'Ícone de pet shop',
    desc:'Site para pet shops e serviços de banho e tosa, com agendamento pelo WhatsApp e espaço para divulgar rações, acessórios e pacotes mensais.',
    features:['Página de serviços e pacotes','Botão de agendamento no WhatsApp','Galeria de fotos do espaço','Mapa e horários de funcionamento'] },
  { id:'beleza', cat:'beleza', catLabel:'Beleza', nome:'Salão de Beleza',
    grad:'linear-gradient(135deg,#3a1d3f,#a855f7)', alt:'Ícone de salão de beleza',
    desc:'Site elegante para salões de beleza, com tabela de serviços, galeria de trabalhos e agendamento direto pelo WhatsApp.',
    features:['Tabela de serviços e valores','Galeria de antes e depois','Agendamento pelo WhatsApp','Página da equipe e do espaço'] },
  { id:'barbearia', cat:'beleza', catLabel:'Beleza', nome:'Barbearia',
    grad:'linear-gradient(135deg,#141414,#4a3a10)', alt:'Ícone de barbearia',
    desc:'Site com visual marcante para barbearias: cortes, planos mensais, galeria de estilos e reserva de horário em um toque.',
    features:['Catálogo de cortes e serviços','Planos e combos em destaque','Reserva de horário no WhatsApp','Galeria de estilos'] },
  { id:'restaurante', cat:'alimentacao', catLabel:'Alimentação', nome:'Restaurante',
    grad:'linear-gradient(135deg,#3a1d16,#ff4b2e)', alt:'Ícone de restaurante',
    desc:'Site para restaurantes com cardápio online, fotos dos pratos, botão de delivery e localização no Google Maps.',
    features:['Cardápio online atualizado','Fotos dos pratos em destaque','Botão de pedido e delivery','Endereço e horários no Maps'] },
  { id:'hamburgueria', cat:'alimentacao', catLabel:'Alimentação', nome:'Hamburgueria & Lanchonete',
    grad:'linear-gradient(135deg,#3a2408,#fe7c00)', alt:'Ícone de hamburgueria',
    desc:'Site que abre o apetite: cardápio com fotos, combos em destaque e pedido direto pelo WhatsApp, sem intermediário.',
    features:['Cardápio com fotos e combos','Pedido direto no WhatsApp','Promoções da semana','Horário de funcionamento visível'] },
  { id:'imobiliaria', cat:'servicos', catLabel:'Serviços', nome:'Imobiliária & Corretor',
    grad:'linear-gradient(135deg,#0d2b4d,#2e7cf6)', alt:'Ícone de imobiliária',
    desc:'Site para imobiliárias e corretores, com vitrine de imóveis, busca simples e contato direto com o corretor.',
    features:['Vitrine de imóveis com fotos','Página de cada imóvel','Contato direto com o corretor','Captação de quem quer vender'] },
  { id:'advocacia', cat:'servicos', catLabel:'Serviços', nome:'Advocacia & Escritórios',
    grad:'linear-gradient(135deg,#1a2b4a,#3d5a80)', alt:'Ícone de advocacia',
    desc:'Site institucional que transmite credibilidade: áreas de atuação, apresentação do escritório e canal direto de contato.',
    features:['Áreas de atuação detalhadas','Apresentação da equipe','Formulário e WhatsApp de contato','Endereço e mapa integrados'] },
  { id:'academia', cat:'saude', catLabel:'Saúde e bem-estar', nome:'Academia & Personal',
    grad:'linear-gradient(135deg,#1d2b05,#65a30d)', alt:'Ícone de academia',
    desc:'Site para academias e personal trainers, com planos em destaque, grade de aulas e matrícula pelo WhatsApp.',
    features:['Planos e valores em destaque','Grade de aulas e modalidades','Matrícula pelo WhatsApp','Fotos da estrutura'] },
  { id:'clinica', cat:'saude', catLabel:'Saúde e bem-estar', nome:'Clínica Odontológica',
    grad:'linear-gradient(135deg,#0f3a3a,#14b8a6)', alt:'Ícone de clínica odontológica',
    desc:'Site para clínicas e consultórios, com tratamentos explicados de forma simples e agendamento de avaliação.',
    features:['Página de tratamentos','Agendamento de avaliação','Apresentação dos profissionais','Endereço e convênios'] },
  { id:'moda', cat:'comercio', catLabel:'Comércio', nome:'Loja de Moda & Vestuário',
    grad:'linear-gradient(135deg,#3d1d3f,#fd94ba)', alt:'Ícone de loja de moda',
    desc:'Site-vitrine para lojas de roupas: coleções em fotos, novidades da semana e venda direta pelo WhatsApp.',
    features:['Vitrine de coleções','Novidades e lançamentos','Venda pelo WhatsApp','Endereço e horários da loja'] },
  { id:'supermercado', cat:'comercio', catLabel:'Comércio', nome:'Supermercado & Mercearia',
    grad:'linear-gradient(135deg,#07301c,#16a34a)', alt:'Ícone de supermercado',
    desc:'Site para mercados e mercearias, com ofertas da semana, encarte digital e pedidos para entrega pelo WhatsApp.',
    features:['Ofertas e encarte da semana','Pedido para entrega no WhatsApp','Seções e departamentos','Mapa e horários de funcionamento'] },
  { id:'oficina', cat:'comercio', catLabel:'Comércio', nome:'Oficina Mecânica',
    grad:'linear-gradient(135deg,#2b1d05,#f5b800)', alt:'Ícone de oficina mecânica',
    desc:'Site para oficinas e serviços automotivos, com lista de serviços, pedido de orçamento e localização no Maps.',
    features:['Lista de serviços e revisões','Orçamento pelo WhatsApp','Fotos da oficina e da equipe','Endereço e horários no Maps'] }
];

var grid = document.getElementById('catGrid');
function renderModels(filter){
  grid.innerHTML = '';
  MODELS.forEach(function(m){
    if (filter !== 'todos' && m.cat !== filter) return;
    var card = document.createElement('article');
    card.className = 'model';
    card.innerHTML =
      '<div class="thumb" style="background:' + m.grad + '" role="img" aria-label="' + m.alt + '">' + iconSvg(ICONS[m.id]) + '<span class="cat-chip">' + m.catLabel + '</span></div>' +
      '<div class="body"><h3>' + m.nome + '</h3><p>' + m.desc + '</p>' +
      '<div class="row"><div><small>A partir de</small><strong>R$ 497</strong></div>' +
      '<button class="details-btn" type="button" data-model="' + m.id + '">Ver detalhes</button></div></div>';
    grid.appendChild(card);
  });
  grid.querySelectorAll('.details-btn').forEach(function(b){
    b.addEventListener('click', function(){ openModal(b.getAttribute('data-model')); });
  });
}
renderModels('todos');

document.getElementById('filters').addEventListener('click', function(e){
  var btn = e.target.closest('button');
  if (!btn) return;
  this.querySelectorAll('button').forEach(function(b){ b.classList.remove('active'); });
  btn.classList.add('active');
  renderModels(btn.getAttribute('data-filter'));
});

/* ---------- Modal ---------- */
var backdrop = document.getElementById('modalBackdrop');
var modalThumb = document.getElementById('modalThumb');
var lastFocus = null;
function openModal(id){
  var m = MODELS.filter(function(x){ return x.id === id; })[0];
  if (!m) return;
  lastFocus = document.activeElement;
  modalThumb.style.background = m.grad;
  modalThumb.querySelectorAll('svg').forEach(function(s){ s.remove(); });
  modalThumb.insertAdjacentHTML('afterbegin', iconSvg(ICONS[m.id]));
  document.getElementById('modalTitle').textContent = m.nome;
  document.getElementById('modalDesc').textContent = m.desc;
  document.getElementById('modalFeatures').innerHTML = m.features.map(function(f){
    return '<li>' + CHECK + '<span>' + f + '</span></li>';
  }).join('');
  var msg = 'Olá! Quero um site no estilo: ' + m.nome + '.\nSegmento do meu negócio: \nCidade/Estado: ';
  document.getElementById('modalWa').href = 'https://wa.me/5561981065713?text=' + encodeURIComponent(msg);
  backdrop.hidden = false;
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}
function closeModal(){
  backdrop.classList.remove('open');
  backdrop.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
document.getElementById('modalClose').addEventListener('click', closeModal);
backdrop.addEventListener('click', function(e){ if (e.target === backdrop) closeModal(); });
document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !backdrop.hidden) closeModal(); });

/* ---------- Header / menu ---------- */
var header = document.querySelector('header');
window.addEventListener('scroll', function(){
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive:true });

var burger = document.getElementById('burger');
var mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', function(){
  var open = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
mobileMenu.querySelectorAll('a').forEach(function(a){
  a.addEventListener('click', function(){
    mobileMenu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Reveal on scroll ---------- */
var revealEls = document.querySelectorAll('.reveal');
function revealAll(){ revealEls.forEach(function(el){ el.classList.add('in'); }); }
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px 12% 0px' });
  revealEls.forEach(function(el){ io.observe(el); });
  /* Safety net: content must never stay hidden if observation stalls. */
  setTimeout(revealAll, 2200);
} else {
  revealAll();
}
