const CONFIG = window.FUEGO_CONFIG || {
  whatsapp: '5511997619437',
  mensagemPadrao: 'Olá! Vim pelo site da Parrillada Fuego Celeste e gostaria de fazer uma reserva.'
};

const CARDAPIO = window.FUEGO_CARDAPIO || {};

const PONTOS = {
  mal: {
    img: 'img/ponto-mal.jpg',
    title: 'Mal Passado — Selado na Brasa Alta',
    desc: 'Exterior tostado rapidamente na parrilla e interior vermelho intenso e macio. Mantém o sabor mais puro do gado Black Angus.'
  },
  ponto: {
    img: 'img/ponto-ponto.jpg',
    title: 'Ao Ponto — Recomendação da Casa ★',
    desc: 'Centro rosado quente, crosta caramelizada na brasa e máxima suculência. Ideal para Bife Fuego Celeste, Ancho, Ojo de Bife, Vacío e Entraña.'
  },
  mais: {
    img: 'img/ponto-mais.jpg',
    title: 'Ponto Mais — Rosado Suave',
    desc: 'Textura firme com leve toque rosado no centro e gordura bem dourada. Ótimo equilíbrio para quem prefere menos suco aparente.'
  },
  bem: {
    img: 'img/ponto-bem.jpg',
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

function updateLiveStatus() {
  const dot = document.getElementById('live-dot');
  const txt = document.getElementById('live-text');
  if (!dot || !txt) return;

  // Calcula horário atual de São Paulo
  const nowSP = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const day = nowSP.getDay(); // 0=Dom, 1=Seg, 2=Ter..5=Sex, 6=Sáb
  const mins = nowSP.getHours() * 60 + nowSP.getMinutes();

  let status = { open: false, soon: false, label: 'Abre terça às 12h' };

  if (day === 1) {
    status = { open: false, soon: false, label: 'Fechado às segundas · Abre terça às 12h' };
  } else if (day === 0) {
    if (mins >= 720 && mins < 960) status = { open: true, soon: false, label: 'Aberto agora · Almoço até 16h' };
    else if (mins < 720) status = { open: false, soon: true, label: 'Abre hoje às 12h (até 16h)' };
    else status = { open: false, soon: false, label: 'Fechado · Abre terça às 12h' };
  } else if (day === 6) {
    if (mins >= 720 && mins < 1320) status = { open: true, soon: false, label: 'Aberto agora · Sábado até 22h' };
    else if (mins < 720) status = { open: false, soon: true, label: 'Abre hoje às 12h (até 22h)' };
    else status = { open: false, soon: false, label: 'Fechado · Abre amanhã às 12h' };
  } else {
    // Terça a Sexta: 12h-15h e 18h30-22h
    if (mins >= 720 && mins < 900) status = { open: true, soon: false, label: 'Aberto agora · Almoço até 15h' };
    else if (mins >= 1110 && mins < 1320) status = { open: true, soon: false, label: 'Aberto agora · Jantar até 22h' };
    else if (mins < 720) status = { open: false, soon: true, label: 'Abre hoje às 12h (Almoço)' };
    else if (mins < 1110) status = { open: false, soon: true, label: 'Jantar hoje a partir das 18h30' };
    else status = { open: false, soon: false, label: 'Fechado · Abre amanhã às 12h' };
  }

  dot.classList.toggle('open', status.open);
  dot.classList.toggle('soon', status.soon);
  txt.textContent = status.label;
}

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  updateLiveStatus();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  // 1. Guia Ponto da Carne com Fotos Reais
  const pBtns = document.querySelectorAll('.ponto-card');
  const pImg = document.getElementById('ponto-img');
  const pTitle = document.getElementById('ponto-title');
  const pDesc = document.getElementById('ponto-desc');

  function setPonto(k) {
    const p = PONTOS[k];
    if (!p) return;
    if (pImg) pImg.src = p.img;
    if (pTitle) pTitle.textContent = p.title;
    if (pDesc) pDesc.textContent = p.desc;
  }
  setPonto('ponto');
  pBtns.forEach((b) => {
    b.addEventListener('click', () => {
      pBtns.forEach((x) => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('active');
      b.setAttribute('aria-selected', 'true');
      setPonto(b.dataset.ponto);
    });
  });

  // 2. Cardápio Interativo + Busca
  const grid = document.getElementById('dishes-grid');
  const mTabs = document.querySelectorAll('.m-tab');
  const searchInput = document.getElementById('menu-search');
  let activeCat = 'entradas';

  function renderDishes(list) {
    if (!grid) return;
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
      const all = Object.values(CARDAPIO).flat();
      renderDishes(all.filter((i) => i.nome.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)));
    });
  }

  // 3. Lightbox da Carta de Vinhos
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

  // 4. Widget de Reserva Inteligente
  const dateInput = document.getElementById('r-data');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const eventJump = document.getElementById('btn-event-jump');
  if (eventJump) {
    eventJump.addEventListener('click', () => {
      const pessoas = document.getElementById('r-pessoas');
      const ocasiao = document.getElementById('r-ocasiao');
      if (pessoas) pessoas.value = 'Mais de 10 pessoas (Grupo/Evento)';
      if (ocasiao) ocasiao.value = 'Confraternização / Corporativo';
    });
  }

  const formReserva = document.getElementById('form-reserva');
  if (formReserva) {
    formReserva.addEventListener('submit', (e) => {
      e.preventDefault();
      const unidade = document.getElementById('r-unidade').value;
      const pessoas = document.getElementById('r-pessoas').value;
      const dataRaw = document.getElementById('r-data').value;
      const dataFmt = dataRaw ? dataRaw.split('-').reverse().join('/') : 'A combinar';
      const periodo = document.getElementById('r-periodo').value;
      const nome = document.getElementById('r-nome').value.trim();
      const ocasiao = document.getElementById('r-ocasiao').value;

      const msg = `Olá! Gostaria de solicitar uma reserva na Parrillada Fuego Celeste:\n\n📍 Unidade: ${unidade}\n📅 Data: ${dataFmt}\n🕒 Período: ${periodo}\n👥 Mesa para: ${pessoas}\n🎉 Ocasião: ${ocasiao}\n👤 Nome: ${nome}\n\nHá disponibilidade?`;
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // 5. Seletor de 3 Unidades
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

  // 6. Menu mobile + Reveal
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
