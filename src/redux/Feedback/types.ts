export interface CharacteristicType {
  active_image: string
  characteristic: string
  id: number
  image: string
  is_delivery: boolean
  active: boolean
}

export interface OrderReportCreateType {
  order_id?: number;
  merch_id?: number;
  comment: string;
  rating: number;
  characteristics: number[];
}

export interface ReportFeedbackSliceType {
  characteristicFood: CharacteristicType[]
  characteristicMerch: CharacteristicType[]
  loading: boolean
}