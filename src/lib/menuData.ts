export interface MenuItem {
  id: string;
  name: string;
  category: 'Burgers' | 'Chicken' | 'Breakfast' | 'Drinks' | 'Desserts' | 'Deals';
  price: number;
  calories: number;
  description: string;
  image: string;
  tags: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'big-mac',
    name: 'Big Mac',
    category: 'Burgers',
    price: 5.99,
    calories: 550,
    description: 'Two 100% all-beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun. The icon of classic taste.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['classic', 'beef', 'iconic']
  },
  {
    id: 'qpc',
    name: 'Quarter Pounder with Cheese',
    category: 'Burgers',
    price: 6.29,
    calories: 520,
    description: 'Each Quarter Pounder with Cheese burger features a ¼ lb. of 100% fresh beef that’s grilled when you order. Savory and juicy.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['beef', 'cheese', 'fresh']
  },
  {
    id: 'mcchicken',
    name: 'McChicken',
    category: 'Chicken',
    price: 3.49,
    calories: 400,
    description: 'Crispy chicken seasoned with a bold blend of spices, topped with shredded lettuce and creamy mayonnaise. Perfectly spiced crunch.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['chicken', 'spicy']
  },
  {
    id: 'nuggets-10',
    name: 'Chicken McNuggets (10pc)',
    category: 'Chicken',
    price: 4.99,
    calories: 410,
    description: '10 pieces of our famous Chicken McNuggets, made with tender white meat chicken and no artificial colors or flavors. Golden and crispy.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['chicken', 'crispy', 'shareable']
  },
  {
    id: 'egg-mcmuffin',
    name: 'Egg McMuffin',
    category: 'Breakfast',
    price: 4.29,
    calories: 310,
    description: 'A standard-sized Grade A egg on a toasted English muffin with real butter, lean Canadian bacon and melty American cheese. Breakfast classic.',
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['breakfast', 'egg', 'classic']
  },
  {
    id: 'large-fries',
    name: 'Large Fries',
    category: 'Deals',
    price: 3.89,
    calories: 490,
    description: 'World Famous Fries, crisp and golden on the outside and fluffy on the inside. Made with top-quality potatoes and perfectly salted.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['sides', 'classic', 'salty']
  },
  {
    id: 'filet-o-fish',
    name: 'Filet-O-Fish',
    category: 'Burgers',
    price: 4.79,
    calories: 390,
    description: 'Classic fish sandwich with sustainably sourced Pollock, topped with melty American cheese and creamy tartar sauce. Ocean-fresh flavor.',
    image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['fish', 'classic']
  },
  {
    id: 'mcflurry-oreo',
    name: 'McFlurry Oreo',
    category: 'Desserts',
    price: 4.19,
    calories: 510,
    description: 'Velvety vanilla soft serve swirled with crunchy Oreo cookie pieces. A cool, creamy, and crunchy delight.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=400&h=300&auto=format&fit=crop',
    tags: ['dessert', 'oreo', 'sweet']
  }
];
