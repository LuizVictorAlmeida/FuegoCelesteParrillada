const CONFIG = {
  whatsapp: '5511997619437', // WhatsApp oficial da Parrillada Fuego Celeste
  mensagemPadrao: 'Olá! Vim pelo site da Parrillada Fuego Celeste e gostaria de fazer uma reserva.'
};

const CARDAPIO = {
  entradas: [
    { nome: 'Empanadas Artesanais', desc: 'Carne, queijo e cebola ou panceta defumada com mussarela — frita ou forno.', preco: 'R$ 24,90', star: true },
    { nome: 'Matrimonio Uruguayo', desc: 'Clássica combinação de uma linguiça artesanal e uma morcilla na brasa.', preco: 'R$ 64,90', star: true },
    { nome: 'Linguiça Uruguaya Especial', desc: 'Aprox. 100g artesanal, acompanha pão e chimichurri da casa.', preco: 'R$ 34,90', star: true },
    { nome: 'Provoleta na Brasa (200g)', desc: 'Queijo provolone derretido na parrilla com azeite e orégano.', preco: 'R$ 49,90', star: true },
    { nome: 'Morcilla (80g)', desc: 'Escolha entre salgada, apimentada ou agridoce.', preco: 'R$ 36,90' },
    { nome: 'Molleja (Timo Black Angus 200g)', desc: 'Iguaria clássica da parrilla uruguaia, crocante por fora e macia por dentro.', preco: 'R$ 49,90' },
    { nome: 'Chinchulín (200g)', desc: 'Miúdo típico uruguaio assado lentamente na brasa.', preco: 'R$ 31,90' },
    { nome: 'Mix de Molleja e Chinchulín (250g)', desc: 'Porção combinada dos dois clássicos uruguaios.', preco: 'R$ 69,90' },
    { nome: 'Matambrito Suíno na Brasa (200g)', desc: 'Capa da costela com limão, sal, pimenta-do-reino e chimichurri.', preco: 'R$ 39,90' },
    { nome: 'Braseiro para 2 Pessoas', desc: 'Linguiça, morcilla, carne à escolha (350g), frango, batata frita, chinchulín, ½ pimentão recheado com queijo/ovo e cebola na brasa.', preco: 'R$ 289,90', star: true },
    { nome: 'Cesta de Pão', desc: 'Pães frescos servidos para acompanhar as entradas.', preco: 'R$ 7,90' },
    { nome: 'Menu Kids', desc: 'Paillard de filé mignon com batata frita ou frango à milanesa com arroz.', preco: 'R$ 79,90' }
  ],
  carnes: [
    { nome: 'Bife Fuego Celeste (350g)', desc: 'A "Ceja", campeã de vendas: corte especial do Bife Ancho, extremamente macio e marmoreado.', preco: 'R$ 184,90', star: true },
    { nome: 'Bife Ancho (350g)', desc: 'Combinação perfeita entre o Ojo de Bife e marmoreio que derrete na boca.', preco: 'R$ 159,90', star: true },
    { nome: 'Vacío Especial — Fraldinha (300g)', desc: 'Corte magro e saboroso com excelente marmoreio. Recomendado ao ponto.', preco: 'R$ 159,90' },
    { nome: 'Entraña Black Angus (300g)', desc: 'Corte magro, alongado, típico uruguaio de sabor marcante.', preco: 'R$ 149,90' },
    { nome: 'Ojo de Bife (350g)', desc: 'Miolo alto e macio do Bife Ancho. Opção de molho Gorgonzola, Caruso ou sem molho.', preco: 'R$ 148,90' },
    { nome: 'Picaña de Cordero (350g)', desc: 'Suculenta, com delicada camada de gordura que realça o sabor marcante.', preco: 'R$ 138,90' },
    { nome: 'Bife de Chorizo Premium (350g)', desc: 'Corte macio com ótimo marmoreio e generosa capa de gordura lateral.', preco: 'R$ 134,90' },
    { nome: 'Asado de Tira (300g)', desc: 'Costela do dianteiro novilho Angus com ossos pequenos e marmoreio perfeito.', preco: 'R$ 129,90' },
    { nome: 'Milanesa Napolitana com Fritas', desc: 'Filé mignon empanado, mozzarella gratinada e molho de tomate italiano caseiro.', preco: 'R$ 96,90' },
    { nome: 'Coxa com Sobrecoxa Desossada (330g)', desc: 'Assada na brasa e servida com chimichurri artesanal.', preco: 'R$ 89,90' }
  ],
  massas: [
    { nome: 'Chivito al Plato con Fritas', desc: 'Típico uruguaio: carne, alface, tomate, panceta, pimentão caramelizado, presunto, mozzarella, fritas e dois ovos "a caballo".', preco: 'R$ 89,90', star: true },
    { nome: 'Milanesa al Pan con Fritas', desc: 'Pão artesanal, maionese, alface, tomate, filé mignon empanado, pimentão assado e ovo cozido.', preco: 'R$ 89,90' },
    { nome: 'Choripán Uruguayo', desc: 'Linguiça uruguaia artesanal no pão com maionese, alface e tomate.', preco: 'R$ 39,90' },
    { nome: 'Sorrentinos de Presunto e Mozzarella', desc: 'Clássico dos domingos no Uruguai. Molho Sugo ou Caruso + queijo importado.', preco: 'R$ 89,90' },
    { nome: 'Ravióli de Mozzarella e Manjericão', desc: 'Massa fresca de espinafre com molho Sugo ou típico Caruso.', preco: 'R$ 89,90' },
    { nome: 'Nhoque Artesanal de Batata', desc: 'Tradição uruguaia com escolha entre molho Sugo ou Caruso (creme fresco, champignon e presunto).', preco: 'R$ 79,90' }
  ],
  acompanhamentos: [
    { nome: 'Papa al Plomo', desc: 'Batata assada na brasa com molho gorgonzola e creme fresco ou molho Caruso.', preco: 'R$ 39,90', star: true },
    { nome: 'Papas Noisette "al Champi" (350g)', desc: 'Com típico molho uruguaio de creme fresco, champignon, presunto e concentrado de carne.', preco: 'R$ 59,90', star: true },
    { nome: 'Papas Fritas "al Champi" (350g)', desc: 'Batatas fritas crocantes cobertas com o clássico molho al champi.', preco: 'R$ 54,90', star: true },
    { nome: 'Brochete de Vegetais', desc: 'Legumes da estação assados na parrilla.', preco: 'R$ 39,90', star: true },
    { nome: 'Boniato al Plomo', desc: 'Batata-doce assada na brasa com requeijão ou molho Caruso.', preco: 'R$ 39,90' },
    { nome: 'Pimentão Recheado na Brasa', desc: 'Meio pimentão assado recheado com ovo e mozzarella.', preco: 'R$ 39,90' },
    { nome: 'Salada Fuego (para 2)', desc: 'Rúcula, tomate, palmito, azeitona preta e lascas de parmesão importado.', preco: 'R$ 54,90' },
    { nome: 'Salada Mista (para 2)', desc: 'Alface, tomate, cenoura, ovo, cebola e molho mostarda e mel.', preco: 'R$ 44,90' },
    { nome: 'Papas Noisette (350g) / Fritas (350g)', desc: 'Porção generosa crocante por fora e macia por dentro.', preco: 'R$ 51,90 / 45,90' },
    { nome: 'Cebola Caramelizada na Brasa / Arroz / Farofa', desc: 'Clássicos de parrilla para completar seu corte.', preco: 'R$ 29,90 / 25,90 / 24,90' }
  ],
  sobremesas: [
    { nome: 'Panqueca Caramelizada com Doce de Leite Uruguayo', desc: 'Para compartilhar — acompanha sorvete de nata artesanal.', preco: 'R$ 38,90', star: true },
    { nome: 'Cesta de Churros com Sorvete de Nata', desc: 'Servida com autêntico doce de leite uruguaio.', preco: 'R$ 38,90', star: true },
    { nome: 'Chajá Uruguayo', desc: 'Tradicional sobremesa de suspiro, pêssego e chantilly gelado.', preco: 'R$ 34,90' },
    { nome: 'Massini', desc: 'Pão de ló, chantilly gelado e cobertura de açúcar caramelizado.', preco: 'R$ 34,90' },
    { nome: 'Copa "Don Pedro Facal"', desc: 'Sorvete de creme artesanal, whisky Jack Daniel’s Honey e nozes pecan caramelizadas.', preco: 'R$ 31,90' },
    { nome: 'Flan Uruguayo', desc: 'Pudim clássico acompanhado de doce de leite uruguaio.', preco: 'R$ 27,90' },
    { nome: 'Cervezas Uruguayas (473ml)', desc: 'Norteña ou Patricia bem geladas — clássico de Montevidéu.', preco: 'R$ 28,90', star: true },
    { nome: 'Chopp Patagonia (Amber Lager / IPA)', desc: 'Chopp tirado na pressão ideal.', preco: 'R$ 18,90 / 21,90' },
    { nome: 'Pomelo Paso de los Toros', desc: 'Refrigerante típico uruguaio (consultar disponibilidade).', preco: 'R$ 36,90', star: true },
    { nome: 'Sucos Naturais & Refrigerantes', desc: 'Laranja/limão (R$ 15,90), refrigerantes (R$ 11,90), água (R$ 10,90).', preco: 'A partir de R$ 10,90' }
  ]
};

const PONTOS = {
  mal: {
    bar: 'linear-gradient(180deg, #4b2d1f 0%, #8c1d18 22%, #a81c1c 50%, #8c1d18 78%, #4b2d1f 100%)',
    title: 'Mal Passado — Selado na Brasa Alta',
    desc: 'Exterior tostado rapidamente na parrilla e interior vermelho intenso e macio. Mantém o sabor mais puro do gado Black Angus.'
  },
  ponto: {
    bar: 'linear-gradient(180deg, #4b2d1f 0%, #7d4734 24%, #c95959 50%, #7d4734 76%, #4b2d1f 100%)',
    title: 'Ao Ponto — Recomendação da Casa ★',
    desc: 'Centro rosado quente, crosta caramelizada na brasa e máxima suculência. Ideal para Bife Fuego Celeste, Ancho, Ojo de Bife, Vacío e Entraña.'
  },
  mais: {
    bar: 'linear-gradient(180deg, #4b2d1f 0%, #7a523e 28%, #b97c74 50%, #7a523e 72%, #4b2d1f 100%)',
    title: 'Ponto Mais — Rosado Suave',
    desc: 'Textura firme com leve toque rosado no centro e gordura bem dourada. Ótimo equilíbrio para quem prefere menos suco aparente.'
  },
  bem: {
    bar: 'linear-gradient(180deg, #462b1d 0%, #6d5345 30%, #856b5d 50%, #6d5345 70%, #462b1d 100%)',
    title: 'Bem Passado — Totalmente Assado na Lenha',
    desc: 'Assado por completo na brasa mais branda para manter a maciez sem ressecar.'
  }
};

const UNIDADES = {
  vm: {
    badge: 'UNIDADE ORIGINAL',
    name: 'Fuego Celeste — Vila Mariana',
    addr: 'Rua Joaquim Távora, 1068 — Vila Mariana, São Paulo - SP',
    phone: '(11) 4563-8999',
    tel: '+551145638999',
    mapQ: 'Rua+Joaquim+Tavora,+1068,+Vila+Mariana,+Sao+Paulo',
    waMsg: 'Olá! Gostaria de fazer uma reserva na Fuego Celeste — Unidade Vila Mariana.'
  },
  moema: {
    badge: 'ZONA SUL',
    name: 'Fuego Celeste — Moema',
    addr: 'Avenida Jacutinga, 365 — Moema, São Paulo - SP',
    phone: '(11) 5051-7575',
    tel: '+551150517575',
    mapQ: 'Avenida+Jacutinga,+365,+Moema,+Sao+Paulo',
    waMsg: 'Olá! Gostaria de fazer uma reserva na Fuego Celeste — Unidade Moema.'
  },
  pinheiros: {
    badge: 'ZONA OESTE',
    name: 'Fuego Celeste — Pinheiros',
    addr: 'Rua Dr. Roberto Kikawa, 157 — Pinheiros, São Paulo - SP',
    phone: '(11) 3032-0050',
    tel: '+551130320050',
    mapQ: 'Rua+Dr.+Roberto+Kikawa,+157,+Pinheiros,+Sao+Paulo',
    waMsg: 'Olá! Gostaria de fazer uma reserva na Fuego Celeste — Unidade Pinheiros.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  // 1. Guia Ponto da Carne
  const pBtns = document.querySelectorAll('.ponto-btn');
  const steakBar = document.getElementById('steak-bar');
  const pTitle = document.getElementById('ponto-title');
  const pDesc = document.getElementById('ponto-desc');

  function setPonto(k) {
    const p = PONTOS[k];
    if (!p) return;
    steakBar.style.background = p.bar;
    pTitle.textContent = p.title;
    pDesc.textContent = p.desc;
  }
  setPonto('ponto');
  pBtns.forEach((b) => {
    b.addEventListener('click', () => {
      pBtns.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      setPonto(b.dataset.ponto);
    });
  });

  // 2. Cardápio Interativo + Busca
  const grid = document.getElementById('dishes-grid');
  const gallery = document.getElementById('cards-gallery');
  const mTabs = document.querySelectorAll('.m-tab');
  const searchInput = document.getElementById('menu-search');
  let activeCat = 'entradas';

  function renderDishes(list) {
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<p style="color:#635850;grid-column:1/-1;text-align:center;padding:24px;">Nenhum prato encontrado com esse termo.</p>';
      return;
    }
    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = `dish-card${item.star ? ' star' : ''}`;
      card.innerHTML = `
        <div class="dish-body">
          <h3>${item.nome}${item.star ? '<span class="star-badge">★ Da Casa</span>' : ''}</h3>
          <p>${item.desc}</p>
        </div>
        <span class="dish-price">${item.preco}</span>
      `;
      grid.appendChild(card);
    });
  }

  function showCategory(cat) {
    activeCat = cat;
    if (cat === 'vinhos') {
      grid.innerHTML = '';
      gallery.classList.remove('hidden');
      return;
    }
    gallery.classList.add('hidden');
    renderDishes(CARDAPIO[cat] || []);
  }

  showCategory('entradas');
  mTabs.forEach((t) => {
    t.addEventListener('click', () => {
      mTabs.forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      if (searchInput) searchInput.value = '';
      showCategory(t.dataset.cat);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) { showCategory(activeCat); return; }
      gallery.classList.add('hidden');
      const all = Object.values(CARDAPIO).flat();
      renderDishes(all.filter((i) => i.nome.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)));
    });
  }

  // 3. Lightbox das folhas oficiais / Carta de Vinhos
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbClose = document.getElementById('lb-close');

  document.querySelectorAll('.thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.img;
      lbImg.alt = btn.dataset.cap;
      lbCap.textContent = btn.dataset.cap;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
    });
  });
  function closeLb() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }
  lbClose?.addEventListener('click', closeLb);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  // 4. Seletor de 3 Unidades
  const uTabs = document.querySelectorAll('.unit-tab');
  function setUnit(key) {
    const u = UNIDADES[key];
    if (!u) return;
    uTabs.forEach((t) => t.classList.toggle('active', t.dataset.unit === key));
    document.getElementById('u-badge').textContent = u.badge;
    document.getElementById('u-name').textContent = u.name;
    document.getElementById('u-addr').textContent = u.addr;
    const ph = document.getElementById('u-phone');
    ph.textContent = u.phone;
    ph.href = `tel:${u.tel}`;
    document.getElementById('u-wa').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(u.waMsg)}`;
    document.getElementById('u-maps').href = `https://maps.google.com/?q=${u.mapQ}`;
    document.getElementById('u-iframe').src = `https://www.google.com/maps?q=${u.mapQ}&output=embed`;
  }
  setUnit('vm');
  uTabs.forEach((t) => t.addEventListener('click', () => setUnit(t.dataset.unit)));
  document.querySelectorAll('[data-unit-jump]').forEach((a) => {
    a.addEventListener('click', () => setUnit(a.dataset.unitJump));
  });

  // 5. Menu mobile + Reveal
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
