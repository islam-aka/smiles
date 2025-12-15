import { Food } from "../redux/Menu/types"

export interface FoodsGlobal {
  id: number
  totalPrice: null | string
  comments: null | string
  total_items: string
  status: number
  deliver: boolean
  location_delivery: string
  srid: string
  anything_else: null | string
  home_enter: null | string
  date: string
  items: ItemList[]
  active: boolean
}

export interface ItemList {
  food: null | Food
  combo_food: null | ComboFood
  id: number
  orderItemId: number
  status: boolean
  quantity: number
  total_price: string
}

export interface FoodIngredients {
  title: string
}

export interface FoodAddictives {
  id: string
  title: string
  price: string
  extra_time: number // additional time in minutes, should add '0' if less than 10 min
  image: string
}

export interface FoodOftens {
  id: number
  title: string
  description: null | string
  price: string
  gram: null | number
  image: string
}

export interface ComboFood {
  id: number
  price: string
  promotion_price: string
  title: string
  description: null | string
  image: string

  food: Food[]
}