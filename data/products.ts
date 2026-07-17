import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: '1 Piece Chicken Combo',
    description: '1 piece of our signature golden crispy fried chicken, served with a neat side of hot chips and a chilled 330ml soda. Boxed in our heavily branded, greaseproof packaging.',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Combos',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '2',
    name: '2 Piece Chicken Combo',
    description: '2 pieces of our signature golden crispy fried chicken, boxed with a neat side of hot chips and a chilled 330ml soda.',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Combos',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '3',
    name: '3 Piece Chicken Combo',
    description: '3 pieces of our premium crispy fried chicken brined in special herbs, boxed with hot chips and a chilled 330ml soda.',
    price: 33000,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Combos',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '4',
    name: '4 Zinger Wings Combo',
    description: '4 premium fiery zinger wings brined with a bold cayenne kick, boxed with chips and a chilled 330ml soda. Absolute flavor explosion!',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Sharing Boxes',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '5',
    name: '5 Piece Chicken Combo',
    description: '5 pieces of our crispy fried chicken, a larger portion of hot chips, and a larger 500ml soda. Built to satisfy serious cravings!',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Sharing Boxes',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '6',
    name: '8 Piece Chicken Box',
    description: 'Large sharing box featuring 8 signature crispy chicken pieces, heavy golden chips, and 3 sodas. Perfect for a hangout with friends.',
    price: 80000,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Sharing Boxes',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '7',
    name: '12 Piece Mega Combo',
    description: 'Our ultimate party box! 12 pieces of golden chicken, 2 large portions of chips, and 4 sodas. The absolute powerhouse deal for family feasts.',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Sharing Boxes',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '8',
    name: 'Margherita Pizza',
    description: 'Baked fresh daily on our handcrafted dough. Simple and beautiful: classic tomato sauce, rich premium mozzarella cheese, and fresh Italian herbs.',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pizza Counter',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: '9',
    name: 'BBQ Chicken Pizza',
    description: 'Baked fresh daily. Generously topped with smoked shredded chicken breast, red onion rings, mozzarella cheese, and our sweet & smoky BBQ sauce glaze.',
    price: 40000,
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pizza Counter',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: '10',
    name: 'BBQ Beef Pizza',
    description: 'Baked fresh daily. Topped with seasoned spiced minced beef, bell peppers, caramelized sweet onions, mozzarella, and smoky BBQ sauce.',
    price: 40000,
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pizza Counter',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: '11',
    name: 'Pocket Pizza (Folded Budget Option)',
    description: 'A pocket-sized folded dough stuffed with mozzarella cheese, pizza sauce, and spices, baked golden. Includes a free soda!',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pizza Counter',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: '12',
    name: 'Buy 1 Get 2 Burgers Deal ("Double the Bite")',
    description: 'Wednesday & Friday Special! Get TWO fully loaded gourmet burgers, a generous side of crispy chips, and a soda for one flat price. An absolute powerhouse digital deal!',
    price: 30000,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Deals',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '13',
    name: 'Tuesday & Thursday Pizza BOGO',
    description: 'Buy One Get One FREE! Order any 40k pizza (BBQ Chicken or BBQ Beef) and get a second standard pizza dropped into your box for absolutely zero shillings.',
    price: 40000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Deals',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: '14',
    name: 'EatMe Zinger Burger Combo',
    description: 'Gourmet zinger burger with a crispy, golden fried chicken breast fillet, fresh lettuce, and our house special burger sauce. Serves with chips and a soda.',
    price: 20000,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Deals',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '15',
    name: 'EatMe Double Beef Burger Combo',
    description: 'Double grilled beef patty gourmet burger, loaded with melted cheese, pickles, crisp lettuce, and classic burger spread. Serves with chips and a soda.',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Deals',
    hasSpiciness: false,
    hasExtras: true
  }
];
