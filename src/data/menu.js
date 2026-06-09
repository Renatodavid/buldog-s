export const CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'dogoes', label: 'Dogões' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'adicionais', label: 'Adicionais' },
]

export const MENU_PAGES = [
  { id: 1, src: '/images/menu-pages/page-1.png', alt: 'Cardápio Buldog\'s — Dogão BH lançamento' },
  { id: 2, src: '/images/menu-pages/page-2.png', alt: 'Cardápio Buldog\'s — Dogões tradicionais' },
  { id: 3, src: '/images/menu-pages/page-3.png', alt: 'Cardápio Buldog\'s — Dogões prensados' },
  { id: 4, src: '/images/menu-pages/page-4.png', alt: 'Cardápio Buldog\'s — Burgers' },
  { id: 5, src: '/images/menu-pages/page-5.png', alt: 'Cardápio Buldog\'s — Burgers premium' },
  { id: 6, src: '/images/menu-pages/page-6.png', alt: 'Cardápio Buldog\'s — Bebidas e contato' },
]

export const CONTACT = {
  whatsapp: '5521966803947',
  phone: '(21) 96680-3947',
  phone2: '(21) 99094-5764',
  instagram: '@buldogs.hotdogoficial',
  instagramUrl: 'https://instagram.com/buldogs.hotdogoficial',
}

export const PRODUCTS = [
  {
    id: 'dogao-bh',
    name: 'Dogão BH',
    category: 'dogoes',
    badge: 'Lançamento',
    description:
      'Pão 20cm, 2x linguiças artesanais 25cm, molho pomodoro, vinagrete, ketchup, azeitonas, milho, ervilha, maionese Hellmann\'s, catupiry, ovos de codorna, bacon, pimenta biquinho e batata palha.',
    image: '/images/cropped/dogao-bh.jpg',
    imageAlt: 'Dogão BH com catupiry, bacon e ovos de codorna',
    options: [
      { id: 'simples', label: 'Simples', price: 27.0 },
      { id: 'duplo', label: 'Duplo', price: 34.0 },
    ],
  },
  {
    id: 'dogao-tradicional',
    name: 'Dogão Tradicional Carioca',
    category: 'dogoes',
    description:
      'Pão 20cm, salsicha longuete ou linguiça mista defumada, molho pomodoro, vinagrete, ketchup, mostarda, milho, ervilha, maionese, parmesão, uvas passas, ovos de codorna, azeitonas, cebolinha e batata palha.',
    image: '/images/cropped/dogao-tradicional.jpg',
    imageAlt: 'Dogão Tradicional Carioca',
    options: [
      { id: 'salsicha', label: 'Salsicha', price: 16.5 },
      { id: 'linguica', label: 'Linguiça', price: 16.5 },
    ],
  },
  {
    id: 'dogao-original',
    name: "Dogão Buldog's Original",
    category: 'dogoes',
    description:
      'Pão 20cm, salsicha longuete ou linguiça, molho refogado da casa, ketchup, mostarda, maionese especial e batata palha.',
    image: '/images/cropped/dogao-original.jpg',
    imageAlt: "Dogão Buldog's Original",
    options: [
      { id: 'salsicha', label: 'Salsicha', price: 10.0 },
      { id: 'linguica', label: 'Linguiça', price: 10.0 },
      { id: 'combo', label: 'Combo Salsicha + Guaraná Natural', price: 13.0 },
    ],
  },
  {
    id: 'dogao-rio-santos',
    name: 'Dogão Rio x Santos',
    category: 'dogoes',
    description:
      'Pão 20cm, purê de batata ao parmesão, salsicha ou linguiça defumada, vinagrete, cebola roxa caramelizada, ketchup, mostarda, milho, ervilha, ovos de codorna, azeitonas, maionese, parmesão e batata palha.',
    image: '/images/cropped/dogao-rio-santos.jpg',
    imageAlt: 'Dogão Rio x Santos',
    price: 20.0,
  },
  {
    id: 'dogao-super-carioca',
    name: 'Dogão Super Carioca',
    category: 'dogoes',
    description:
      'Pão 20cm, 2 linguiças ou 2 salsichas, molho pomodoro, vinagrete, ketchup, mostarda, milho, ervilha, cebolinha, azeitonas, ovos de codorna, maionese, parmesão, cheddar cremoso, alho torrado e batata palha.',
    image: '/images/cropped/dogao-super-carioca.jpg',
    imageAlt: 'Dogão Super Carioca',
    price: 24.0,
  },
  {
    id: 'super-carioca-catupiry',
    name: 'Super Carioca Catupiry Original',
    category: 'dogoes',
    description: 'Versão do Super Carioca com requeijão Catupiry Original.',
    image: '/images/cropped/super-carioca-catupiry.jpg',
    imageAlt: 'Super Carioca Catupiry Original',
    price: 26.0,
  },
  {
    id: 'dogao-prensado-mistercheese',
    name: 'Dogão Prensado Mistercheese',
    category: 'dogoes',
    description:
      'Pão 20cm, catupiry ou cheddar melt, linguiça ou salsicha chapeada, maionese, parmesão, cebola e tomate refogados, milho, ovo de codorna, cheddar melt, alho torrado e batata palha.',
    image: '/images/cropped/dogao-prensado-mistercheese.jpg',
    imageAlt: 'Dogão Prensado Mistercheese Catupiry e Cheddar',
    price: 25.0,
  },
  {
    id: 'dogao-prensado-big-monsters',
    name: 'Dogão Prensado Big Monsters',
    category: 'dogoes',
    description:
      'Pão duplo 20cm selado na manteiga, catupiry ou cheddar melt, 2 linguiças mistas defumadas 28cm, maionese, cebola e tomate refogados, milho, ervilha, parmesão e alho torrado.',
    image: '/images/cropped/dogao-prensado-big-monsters.jpg',
    imageAlt: 'Dogão Prensado Big Monsters',
    options: [
      { id: 'simples', label: 'Sanduíche', price: 35.5 },
      { id: 'combo', label: 'Combo + Coca Lata', price: 39.5 },
    ],
  },
  {
    id: 'prensadao-moita',
    name: 'Prensadão do Moita',
    category: 'dogoes',
    description:
      'Pão duplo 20cm, catupiry tradicional, 4 linguiças mistas defumadas, cebola e tomate chapeados, milho, maionese, parmesão, purê de batata e batata palha opcional.',
    image: '/images/cropped/prensadao-moita.jpg',
    imageAlt: 'Prensadão do Moita',
    options: [
      { id: 'duplo', label: 'Duplo', price: 33.0 },
      { id: '4-linguicas', label: '4 Linguiças', price: 38.0 },
    ],
  },
  {
    id: 'burger-original',
    name: "Buldog's Original Burger",
    category: 'burgers',
    description:
      'Pão com gergelim Bimbo, blend 120g sabor picanha, queijo American Cheese cheddar ou prato, ketchup e maionese.',
    image: '/images/cropped/burger-original.jpg',
    imageAlt: "Buldog's Original Burger",
    options: [
      { id: 'picanha', label: 'Sabor Picanha', price: 15.0 },
      { id: 'duplo', label: 'Duplo', price: 20.0 },
    ],
  },
  {
    id: 'burger-godzilla',
    name: "Buldog's Godzilla 240g",
    category: 'burgers',
    description:
      'Pão brioche Bimbo, 2 blends 120g, 5 fatias de cheddar, bacon defumado, barbecue, cebola caramelizada, catupiry 4 queijos e ovo no alho torrado.',
    image: '/images/cropped/burger-godzilla.jpg',
    imageAlt: "Buldog's Godzilla 240g",
    options: [
      { id: 'picanha', label: 'Sabor Picanha', price: 38.0 },
      { id: 'wessel', label: 'Artesanal Wessel Costela', price: 45.0 },
    ],
  },
  {
    id: 'burger-cheddar-melt',
    name: "Buldog's Cheddar Melt",
    category: 'burgers',
    description:
      'Pão brioche Bimbo, blend 120g picanha, cheddar, cebola caramelizada, barbecue e molho cheddar melt.',
    image: '/images/cropped/burger-cheddar-melt.jpg',
    imageAlt: "Buldog's Cheddar Melt",
    options: [
      { id: 'picanha', label: 'Sabor Picanha', price: 22.0 },
      { id: 'duplo', label: 'Duplo', price: 26.0 },
    ],
  },
  {
    id: 'burger-eggs-sensacional',
    name: "Buldog's Eggs Sensacional",
    category: 'burgers',
    description:
      'Pão brioche Bimbo, blend 120g picanha, cheddar ou prato, ovo caipira, bacon defumado e maionese Hellmann\'s Suprema.',
    image: '/images/cropped/burger-eggs-sensacional.jpg',
    imageAlt: "Buldog's Eggs Sensacional",
    price: 22.0,
  },
  {
    id: 'burger-intense',
    name: "Buldog's Intense",
    category: 'burgers',
    description:
      'Pão brioche Bimbo, blend 120g picanha, cheddar, linguiça calabresa na cebola roxa e molho cheddar melt.',
    image: '/images/cropped/burger-intense.jpg',
    imageAlt: "Buldog's Intense",
    options: [
      { id: 'picanha', label: 'Sabor Picanha', price: 25.0 },
      { id: 'duplo', label: 'Duplo', price: 30.0 },
    ],
  },
  {
    id: 'burger-cheddar-bacon-elite',
    name: "Buldog's Cheddar Bacon Elite",
    category: 'burgers',
    description:
      'Pão brioche Bimbo, blend picanha, cheddar, bacon defumado, cebola caramelizada, barbecue e molho cheddar.',
    image: '/images/cropped/burger-cheddar-bacon-elite.jpg',
    imageAlt: "Buldog's Cheddar Bacon Elite",
    options: [
      { id: 'picanha', label: 'Sabor Picanha', price: 25.0 },
      { id: 'duplo', label: 'Duplo', price: 34.0 },
    ],
  },
  {
    id: 'burger-tanus',
    name: 'Tanus 360g',
    category: 'burgers',
    description:
      'Pão brioche Bimbo, 3 blends 120g (360g), cheddar, bacon defumado, barbecue, molho churrasco, calabresa especial, picles e cheddar melt Polenghi.',
    image: '/images/cropped/burger-tanus.jpg',
    imageAlt: 'Burger Tanus 360g',
    options: [
      { id: 'picanha', label: 'Blend Picanha', price: 45.0 },
      { id: 'combo', label: 'Combo + Coca Lata 350ml', price: 50.0 },
      { id: 'wessel', label: 'Artesanal Wessel Costela', price: 50.0 },
    ],
  },
  {
    id: 'burger-big-elite',
    name: 'Big Burger 240 E.L.I.T.E',
    category: 'burgers',
    description:
      'Pão gergelim duplo, 2 blends 120g picanha, cheddar ou prato, molho churrasco, picles Hamer e catupiry original 40g.',
    image: '/images/cropped/burger-big-elite.jpg',
    imageAlt: 'Big Burger 240 E.L.I.T.E',
    options: [
      { id: 'picanha', label: 'Sabor Picanha', price: 28.0 },
      { id: 'wessel', label: 'Artesanal Wessel', price: 33.0 },
    ],
  },
  {
    id: 'agua-sem-gas',
    name: 'Água s/ Gás',
    category: 'bebidas',
    description: 'Água mineral sem gás.',
    image: '/images/cropped/agua-sem-gas.jpg',
    imageAlt: 'Água mineral sem gás',
    price: 3.5,
  },
  {
    id: 'agua-com-gas',
    name: 'Água c/ Gás',
    category: 'bebidas',
    description: 'Água mineral com gás.',
    image: '/images/cropped/agua-com-gas.jpg',
    imageAlt: 'Água mineral com gás',
    price: 4.0,
  },
  {
    id: 'coca-cola',
    name: 'Coca-Cola Lata 350ml',
    category: 'bebidas',
    description: 'Coca-Cola lata 350ml gelada.',
    image: '/images/cropped/coca-cola.jpg',
    imageAlt: 'Coca-Cola lata 350ml',
    price: 6.0,
  },
  {
    id: 'guarana-antarctica',
    name: 'Guaraná Antarctica Lata 350ml',
    category: 'bebidas',
    description: 'Guaraná Antarctica lata 350ml gelada.',
    image: '/images/cropped/guarana-antarctica.jpg',
    imageAlt: 'Guaraná Antarctica lata 350ml',
    price: 6.0,
  },
  {
    id: 'guarana-natural',
    name: 'Guaraná Natural',
    category: 'bebidas',
    description: 'Guaraná Natural Guaracamp.',
    image: '/images/cropped/guarana-natural.jpg',
    imageAlt: 'Guaraná Natural',
    price: 3.0,
  },
  {
    id: 'cerveja-amstel',
    name: 'Amstel Lata 473ml',
    category: 'bebidas',
    description: 'Cerveja Amstel lata 473ml gelada.',
    image: '/images/cropped/cerveja-amstel.jpg',
    imageAlt: 'Amstel lata 473ml',
    imageFit: 'contain',
    price: 8.0,
  },
  {
    id: 'cerveja-brahma',
    name: 'Brahma Lata 473ml',
    category: 'bebidas',
    description: 'Cerveja Brahma lata 473ml gelada.',
    image: '/images/cropped/cerveja-brahma.jpg',
    imageAlt: 'Brahma lata 473ml',
    imageFit: 'contain',
    price: 8.0,
  },
  {
    id: 'cerveja-heineken',
    name: 'Heineken Lata 473ml',
    category: 'bebidas',
    description: 'Cerveja Heineken lata 473ml gelada.',
    image: '/images/cropped/cerveja-heineken.jpg',
    imageAlt: 'Heineken lata 473ml',
    imageFit: 'contain',
    price: 8.0,
  },
  {
    id: 'suco-natural',
    name: 'Suco Natural da Fruta',
    category: 'bebidas',
    description: 'Sucos naturais Buldog\'s — laranja, melancia ou abacaxi.',
    image: '/images/cropped/suco-natural.jpg',
    imageAlt: 'Sucos naturais da fruta Buldog\'s',
    options: [
      { id: '300ml', label: 'Garrafa 300ml', price: 6.0 },
      { id: '500ml', label: 'Garrafa 500ml', price: 8.0 },
    ],
  },
  {
    id: 'linguica-extra',
    name: 'Linguiça Defumada Extra',
    category: 'adicionais',
    description: 'Linguiça defumada adicional no seu hot dog.',
    image: '/images/cropped/dogao-tradicional.jpg',
    imageAlt: 'Linguiça defumada extra',
    price: 4.0,
  },
  {
    id: 'salsicha-extra',
    name: 'Salsicha Longuete Extra',
    category: 'adicionais',
    description: 'Salsicha longuete adicional no seu hot dog.',
    image: '/images/cropped/dogao-original.jpg',
    imageAlt: 'Salsicha longuete extra',
    price: 2.5,
  },
  {
    id: 'catupiry-extra',
    name: 'Creme Catupiry Extra',
    category: 'adicionais',
    description: 'Creme catupiry adicional no seu hot dog.',
    image: '/images/cropped/super-carioca-catupiry.jpg',
    imageAlt: 'Creme catupiry extra',
    price: 6.0,
  },
]
