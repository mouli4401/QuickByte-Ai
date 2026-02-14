
export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  calories?: number;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  cuisine: string;
  image: string;
  menu: FoodItem[];
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface Recommendation {
  dishName: string;
  reason: string;
  estimatedCalories: number;
}
