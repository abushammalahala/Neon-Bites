
export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  color: 'primary' | 'accent' | 'cyber-blue';
  category?: 'Burgers' | 'Asian' | 'Sides' | 'Drinks';
  specs?: string[];
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export type Page = 'home' | 'menu' | 'product' | 'contact' | 'dashboard' | 'cart' | 'login' | 'about';
