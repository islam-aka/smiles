import { MerchType } from '../Merch/MerchSlice';

export interface MenuData {
  food: CategoryCatalog;
  foodDetail?: Food;
  loading: boolean;
  comboFood: Food[];
  merch: MerchType[];
}

export interface CategoryCatalog {
  categories: FoodCategory[];
  top_sales: FoodTopSales;
}

export interface FoodTopSales {
  food: Food[];
  combo: Food[];
}

export interface ComboFoodType {
  category: number;
  combo_counter: number;
  description: string;
  food: Food[];
  change_sauce: [];
  id: number;
  image: string;
  price: string;
  promotion_price: null | string | number | undefined;
  title: string;
}

export interface FoodCategory {
  id: number | string;
  title: string;
  image: string;
  second_image: string | null;
  slug: string;
  foods: Food[];
  combo_foods: Food[];
}

export interface TabletOrderDetailType {
  activeTab: string;
}

export interface IChangeIngredient {
  id: number;
  image: string;
  title: string;
  price: string;
  category_id: number;
  type?: string;
}

export interface Food {
  change_drink?: IChangeIngredient[];
  change_sauce?: IChangeIngredient[];
  id: number | string;
  title: string;
  description: string | null;
  category: number;
  image: string;
  gram: string | number | null;
  kcal: null | number;
  nutritional_value: null | number;
  proteins: null | number;
  carbohydrates: null | number;
  ingredients: FoodIngredients[];
  fat: null | number;
  price: null | number | string;
  promotion_price: null | number | string;
  additives: FoodAdditives[];
  slug: string;
  often_orders?: OftenOrderedWith[];
  children?: string | undefined;
  quan: number | null;
  ml: number | null;
  ingredients_food?: number;
  order_counter: number;
  frontId: undefined | number;
}
export type OftenOrderedWith = {
  id: number;
  title: string;
  description?: string | null;
  price: string;
  gram?: number | null;
  ml?: number | null;
  image: string;
  slug: string;
  often_orders: [];
};

export interface FoodIngredients {
  title: string;
}

export interface FoodAdditives {
  id: number | string;
  title: string;
  price: null | number | string;
  extra_time: null | number | string;
  image: string;
}
