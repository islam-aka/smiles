export type TypeModal =
  | ''
  | 'headerCity'
  | 'auth'
  | 'basket'
  | 'merchBasket'
  | 'feedback'
  | 'menuMobile'
  | 'bonusModal'
  | 'maps'
  | 'logout'
  | 'shopCartModalNotItems'
  | 'changePhone'
  | 'orderFeedback'
  | 'orderFeedbackDone'
  | 'cancellation'
  | 'cancellationDone'
  | 'foodBasketClear'
  | 'merchBasketClear'
  | 'globalError'
  | 'applicationSuccess'
  | 'errorBank';

export interface IData {
  data: IModals;
  orderFeedback: IOrderFeedback;
  cancellationId: number;
}

export interface IModals {
  isOpen: boolean;
  parameter: TypeModal;
  linkNavigate?: string;
  clickBackdrop?: boolean;
  link?: string;
}
export interface IOrderFeedback {
  orderFeedbackId: string;
  typeOrderFeedback: '' | 'food' | 'merch';
}
