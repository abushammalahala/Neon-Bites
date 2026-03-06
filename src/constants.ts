import { Dish } from './types';

export const FEATURED_DISHES: Dish[] = [
  {
    id: 'cyber-burger',
    name: 'Cyber Burger',
    description: 'Juicy double patty with glowing secret sauce and synthetic cheddar.',
    price: 18.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwUU8TxSlB_AZ92s71vlDl0398vvnNtp97Bt2iC9iAnts-_ix_cNO3jWjDYBheDZ9fodOWN_JJ4pI3q0p7gFQJcbTv-uBKffYBq5SXAKQJGaJQuP6aeBlhr20Isp6-zZ6FTwuoSyy4xEr-NoIw8LZNBkX5DP8pekIJNTka920Sv_oiMPO2JXplsal9G4AFIZ3h8tdVFlbl2joNLLw-oOUHwsPB2qCWKSfY-rPBRZkTegvAaDfgA-_yTBYoUMsENB3M5lhOjD4MbXk',
    color: 'accent',
    category: 'Burgers',
    specs: [
      'Quantum-seared pseudo-beef patty',
      'Melted synthetic cheddar core',
      'Holographic lettuce crunch',
      'Phosphorescent neon glaze',
      'Charcoal-infused dark matter bun'
    ]
  },
  {
    id: 'neon-noodles',
    name: 'Neon Noodles',
    description: 'Spicy bio-luminescent ramen with neon pink pork broth.',
    price: 16.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtCIqKBY95Ccu_4ya7scB7sapjs1G45Ou3LfglW3pHDbuhp020oZGjX9X_x7p7TtVyOeGF9utaSXKY5KLZiZNYZh_QN4IgvmQZ615YmDajCukLz2ki03AgKRkFq5b8B9yvc1TUIqcUp9cZ5kWtR_PXVAzzemt17LkVJKD0r0B94WnVjtY06Wof_Q7Ip-cBHlJI4XgKBv2HEfl952atMcQ1t6kmSWPpiBfGrHoUk7k1pyLas8UyO8M8CmLMCz6GwN9eM2iV2Vz9WU4',
    color: 'primary',
    category: 'Asian'
  },
  {
    id: 'galactic-fries',
    name: 'Galactic Fries',
    description: 'Crispy stardust fries with alien green seasoning salt.',
    price: 8.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXTUT-PvX2v325yvt7e1-k1MZJ-OEB4cqPzSjnyxP4jyI1NSmOuTxnfl9_ZQc26oUp9Ds0zaLcMLJR2eQ_JJQJoCTusbbUnM-2euIB99Z2nwXwjLzcSLzDN2k6d50U4SNyqOb3N_nh2p8LIHm5oaK8gh-nF8xgyw_IKefcI-170mOfvZMeuXBeK_J1pB9wUmxhULI2nru2pPGnSUvaMEKiFmfDwIWjD_0b5ksoc0b2yqKfGkIpVt17BiFtU8eSUJJjzZLIFDPn4FA',
    color: 'cyber-blue',
    category: 'Sides'
  },
  {
    id: 'plasma-shake',
    name: 'Plasma Shake',
    description: 'Vibrant purple anti-gravity shake with popping boba spheres.',
    price: 9.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_OQJHmCXrjaNFTZUS0KDwuzfEz1tjZHnlHDYVo0D2fo5rD0HLjf56S1dwRbg5wd-rC-WkVMA4bdhhil2XTObcrEkIccbG8M-poodU4W6VqNMdithY_uJa0Dc0CYTh8b7VY3em5J_vdBBJ-vvVH9KELnIAQ1Agxrh_JQoKV2FCM0yTDM-fOcg-BR5MZVwZOoDDMxpaGddz8sXXFvpjIUAyD5aMEDEfvxCNmGeGGt7D3D4vBcQcGqO-JK3dY1qubi0yertUgW7N59s',
    color: 'accent',
    category: 'Drinks'
  },
  {
    id: 'quantum-pizza',
    name: 'Quantum Pizza',
    description: 'Teleporting toppings on a dimensional cheese crust.',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400',
    color: 'primary',
    category: 'Burgers'
  },
  {
    id: 'void-tacos',
    name: 'Void Tacos',
    description: 'Black hole seasoned meat in infinity tortillas.',
    price: 14.50,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400',
    color: 'accent',
    category: 'Asian'
  },
  {
    id: 'matrix-salad',
    name: 'Matrix Salad',
    description: 'Digital greens with code crunch croutons.',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400',
    color: 'cyber-blue',
    category: 'Sides'
  },
  {
    id: 'hologram-soup',
    name: 'Hologram Soup',
    description: 'Translucent broth that changes color as you eat.',
    price: 10.50,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400',
    color: 'primary',
    category: 'Asian'
  },
  {
    id: 'nebula-smoothie',
    name: 'Nebula Smoothie',
    description: 'Interstellar fruit blend with cosmic dust garnish.',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&q=80&w=400',
    color: 'accent',
    category: 'Drinks'
  },
  {
    id: 'bit-cookies',
    name: 'Bit Cookies',
    description: 'Binary chocolate chip cookies with data crumbs.',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400',
    color: 'cyber-blue',
    category: 'Sides'
  },
  {
    id: 'laser-wings',
    name: 'Laser Wings',
    description: 'Hot sauce glazed chicken wings that light up.',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&q=80&w=400',
    color: 'primary',
    category: 'Burgers'
  },
  {
    id: 'pixel-ramen',
    name: 'Pixel Ramen',
    description: '8-bit noodles with power-up broth.',
    price: 17.50,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400',
    color: 'accent',
    category: 'Asian'
  }
];
