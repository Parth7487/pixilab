
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  isCustomizable: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  subProducts: string[];
}

export interface CartItem extends Product {
  quantity: number;
  customText?: string;
  customColor?: string;
}
