import { OrdersMerch } from "../Merch/MerchSlice";

export interface UserProfileUpdate {
  full_name: string;
  birth_date: string;
  sex: number | string | null;
  city: string | null;
  addresses: DeliveryAddress[];
  bonus?: number;
}

export interface DeliveryAddress {
  id: number;
  address_name: string;
  location: number[];
  city: string;
}
export interface UserCheck {
  itemId: number;
}


export interface OrderType {
  address: string;
  is_reported: boolean
  comments: string | null;
  date: string;
  deliver: boolean;
  delivery_price: string | null | number;
  home_enter: string;
  id: number | string;
  items: [];
  location_delivery: null | [];
  price_after_bonus: string | null;
  srid: number | null;
  status: number;
  total_items: number | null;
  total_price: string | number;
  total_price_without_delivery: number;
  is_notification: boolean
}

export interface BonusType {
  accrual: number;
  percent: number;
}

export interface ProfileQueryParamsType{
  currentPage: number
}

export interface ProfileFilterQueryParamsType{
  currentPage: number
  date_gte: string | null;
  date_lte: string | null;
  deliver: boolean | null;
}

export interface ProfileOrderNotificationParamsType{
  isNotification: boolean
  orderId: number | string
}

export interface OrdersState {
  currentPage: number;
  count: number;
  totalPages: number;
  orders: Record<number, OrderType[]>;
}
export interface merchStateType {
  currentPage: number;
  count: number;
  totalPages: number;
  orders: Record<number, OrdersMerch[]>;
}

export interface ProfileOrdersType {
  results: OrderType[];
  count: number;
  previous?: null | number
  next?: null | string
}

export type ProfileState = {
  full_name: string;
  birth_date: string;
  sex: number | string | null;
  city: string | null;
  addresses: DeliveryAddress[];
  bonus: number
  accrual: number | null
  percent: number
}

export interface BonusType  {
  accrual: number
  percent: number
}
export interface UserState {
  profile: ProfileState;
  orders: OrderType[]; //?
  ordersMerch: any; //?
  ordersInProgress: OrderType[]; //?
  loading: boolean;
  ordersByDate: any
}