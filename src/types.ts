export interface MenuItem {
  id: string;
  name: string;
  localName?: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
  isBestSeller?: boolean;
  isPremium?: boolean;
  spicyLevel?: 0 | 1 | 2 | 3; // Flame indicators
  veg?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  accentText: string;
  userType: string;
  date: string;
}

export interface ServiceFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
