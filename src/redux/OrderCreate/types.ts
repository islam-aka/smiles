export default interface OrderItems {
  food?: FoodOrderItem;
  combo_food?: ComboFoodOrderItem;
  food_additives?: FoodAdditivesOrderItems[];
  quantity?: number;
}

export interface IWSType {
  phone_number: null | string
  order_id: number
  status: number
  courier_name: null | string
  deliver: null | string | boolean
  loading: boolean
}

export default interface OrderCreateTypes {
  name: string;
  comments?: string;
  address_name?: string;
  location?: number[];
  current_time?: string;
  home_enter?: string;
  anything_else?: string;
  order_items: OrderItems[];
  deliver?: boolean;
  restaurant_id: number | null;
  phone: string
}

interface FoodOrderItem {
  id: number;
}

interface ComboFoodOrderItem {}

interface FoodAdditivesOrderItems {}
