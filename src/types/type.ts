export interface GroceryItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  stock: number;
}

export interface CartItem extends GroceryItem {
  quantity: number;
}

export interface BlinkitState {
  cart: CartItem[];
  orderPlaced: boolean;
}

export type BlinkitAction =

  | { type: "ADD_TO_CART"; payload: GroceryItem }
  | { type: "DECREMENT_CART"; payload: number }
  | { type: "PLACE_ORDER" }

  | { type: "RESET_ORDER" };