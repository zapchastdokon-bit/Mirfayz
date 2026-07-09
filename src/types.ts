export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // in UZS (so'm)
  unit: string; // e.g., 'kg', 'dona', 'litr'
  image: string;
  description: string;
  origin: string; // e.g., 'Samarqand bog'lari', 'Tandir o'chog'i'
  stock: number;
  organic: boolean;
  rating: number;
  calories: string;
  details: { label: string; value: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  name: string;
  avatar: string;
  balance: number; // in UZS (so'm)
  address: string;
  phone: string;
}
