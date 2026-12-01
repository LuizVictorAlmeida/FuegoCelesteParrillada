/* Base única do cardápio da Parrillada Fuego Celeste (usada na Home e em cardapio.html) */
window.FUEGO_CONFIG = {
  whatsapp: '5511997619437',
  mensagemPadrao: 'Olá! Vim pelo site da Parrillada Fuego Celeste e gostaria de fazer uma reserva.'
};

window.FUEGO_CARDAPIO = {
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
  executivo: [
    { nome: 'Menu Executivo Padrão (Ter a Sex · Almoço)', desc: 'Entrada (linguiça c/ pão e chimichurri ou salada) + Prato Principal (Picaña de Cordeiro 220g, Ojo de Bife 200g, Coxa/Sobrecoxa ou Nhoque) + 2 acompanhamentos + Sorvete de nata c/ dulce de leche.', preco: 'R$ 89,90', star: true },
    { nome: 'Menu Executivo Plus (Ter a Sex · Almoço)', desc: 'Inclui 1 água ou refrigerante + opções de Morcilla/Matambrito + Bife Ancho 200g, Asado de Tiras 300g ou Milanesa + Papa al Plomo/Noisette + Copa Don Bladimir.', preco: 'R$ 129,90', star: true },
    { nome: 'Acompanhamento Extra (Executivo)', desc: 'Adicional de batata frita, salada, arroz, farofa ou cebola caramelizada.', preco: 'R$ 5,50' }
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
