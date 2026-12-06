export const DEFAULT_STORE_CONFIG = {
  name: 'Brasa & Sabor',
  tagline: 'Hambúrgueres artesanais, porções e bebidas geladas direto no seu WhatsApp.',
  whatsapp: '5511999999999',
  address: 'Rua das Flores, 240 — Centro',
  openingHours: 'Ter a Dom • 18h00 às 23h30',
  isOpen: true,
  accentColor: '#e65100'
}

export const DEFAULT_CATEGORIES = [
  {
    id: 'cat_burgers',
    name: 'Hambúrgueres Artesanais',
    description: 'Pão brioche selado na manteiga e blend angus 160g.'
  },
  {
    id: 'cat_porcoes',
    name: 'Porções & Acompanhamentos',
    description: 'Crocantes e feitos na hora para compartilhar.'
  },
  {
    id: 'cat_bebidas',
    name: 'Bebidas',
    description: 'Refrigerantes, sucos naturais e chás gelados.'
  },
  {
    id: 'cat_sobremesas',
    name: 'Sobremesas',
    description: 'Para fechar seu pedido com chave de ouro.'
  }
]

export const DEFAULT_PRODUCTS = [
  {
    id: 'prod_1',
    categoryId: 'cat_burgers',
    name: 'Clássico da Casa',
    description: 'Blend angus 160g, queijo cheddar derretido, alface americana, tomate e maionese da casa no pão brioche.',
    price: 32.9,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_2',
    categoryId: 'cat_burgers',
    name: 'Bacon Caramelizado',
    description: 'Blend angus 160g, queijo prato, fatias crocantes de bacon, cebola caramelizada e molho barbecue.',
    price: 37.9,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_3',
    categoryId: 'cat_burgers',
    name: 'Duplo Smash Cheddar',
    description: 'Dois smash burgers 90g prensados na chapa, cheddar duplo cremoso e picles artesanal.',
    price: 39.5,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_4',
    categoryId: 'cat_porcoes',
    name: 'Batata Rústica com Alecrim',
    description: 'Porção generosa (350g) de batatas rústicas temperadas com alecrim, páprica e maionese verde.',
    price: 22.0,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_5',
    categoryId: 'cat_porcoes',
    name: 'Anéis de Cebola Crocantes',
    description: '12 unidades empanadas na farinha panko, acompanhadas de molho ranch.',
    price: 24.5,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_6',
    categoryId: 'cat_bebidas',
    name: 'Refrigerante Lata 350ml',
    description: 'Coca-Cola, Guaraná Antarctica ou Sprite bem gelados.',
    price: 7.5,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_7',
    categoryId: 'cat_bebidas',
    name: 'Limonada Suíça 400ml',
    description: 'Preparada na hora com limão tahiti fresco e hortelã.',
    price: 12.0,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_8',
    categoryId: 'cat_sobremesas',
    name: 'Brownie com Calda Quente',
    description: 'Brownie meio amargo macio servido com calda de chocolate belga.',
    price: 18.9,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    available: true
  }
]
