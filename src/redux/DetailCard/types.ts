import { Food, IChangeIngredient } from '../Menu/types';
import { MerchType } from '../Merch/MerchSlice';
import { CartItem } from '../ShopCartState/ShopCartStateSlice';

export interface DetailCardData {
  data: IDetailCard;
  dataMerch: MerchType;
  loading: boolean;
  modalNotItems: CartItem[];
  detailCardSlug: DetailCardType;
  detailCardOpen: boolean;
}

export interface IDetailCard {
  id: number | string;
  title: string;
  description: string | null;
  category: number;
  image: string;
  kcal: number | null;
  gram: string | number | null;
  ml: string | number | null;
  nutritional_value: null | number;
  proteins: null | number;
  carbohydrates: null | number;
  fat: null | number;
  price: null | number | string;
  promotion_price: null | number | string;
  additives: DetailCardAdditives[];
  slug: string | number;
  often_orders_with?: OftenOrderedWith[];
  children?: string | undefined;
  food?: Food[];
  change_items: IChangeIngredient[];
  frontChangeItems: IChangeIngredient[];
  frontId: undefined | number;
}
type OftenOrderedWith = {
  id: number;
  title: string;
  description?: string | null;
  price: string;
  gram?: number | null;
  image: string;
};

export interface DetailCardInfo {
  detailCard: IDetailCard;
  type: string;
}

export interface DetailCardAdditives {
  id: number | string;
  title: string;
  price: null | number | string;
  extra_time: null | number | string;
  image: string;
}

export type DetailCardOrder = {
  id: number | string;
  slug: number | string;
  title: string;
  description?: string | null;
  price: string;
  gram?: number | null;
  image: string;
};

export const EmptyDetail = {
  id: 0,
  title: '',
  image: '',
  description: '',
  category: 0,
  kcal: 0,
  gram: 0,
  ml: 0,
  nutritional_value: 0,
  proteins: 0,
  carbohydrates: 0,
  fat: 0,
  price: '',
  promotion_price: '',
  additives: [],
  slug: '',
  often_orders_with: [],
  children: '',
  food: [],
  change_items: [],
  frontChangeItems: [],
  frontId: 0
};

export interface DetailCardType {
  slug: string;
  id?: number;
}