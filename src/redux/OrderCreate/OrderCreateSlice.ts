import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import OrderCreateTypes from './types';
import { postDeliveryCost } from './action';

export interface IChangeIn {
  comboId: number;
  ingredientId: number;
}

export interface OrderCreateState {
  order: OrderCreateTypes;
  loading: boolean;
  error: string | null;
  delivery_price: number;
  delivery_priceReserve: number;
  checkedRestaurantId: boolean;
  address: string;
  activeTabOrderCreate: boolean;
  addressHome: AddressHomeType;
  change_sauce: IChangeIn[];
  change_drink: IChangeIn[];
  orderTabContent: number;
  orderRepeat: OrderRepeatType;
}

export interface OrderRepeatType {
  location: number[];
  address: string;
  delivery: boolean;
  deliveryPrice?: number;
  comments: string;
}
export interface AddressHomeType {
  office: string;
  homeCode: string;
  floor: string;
  homeEnter: string;
  error: string;
}

const initialState: OrderCreateState = {
  order: {
    name: '',
    comments: '',
    address_name: '',
    location: [],
    current_time: '',
    home_enter: '',
    anything_else: '',
    order_items: [],
    deliver: true,
    restaurant_id: 0,
    phone: ''
  },
  delivery_price: 0,
  delivery_priceReserve: 0,
  loading: false,
  error: '',
  checkedRestaurantId: false,
  address: '',
  activeTabOrderCreate: true,
  change_drink: [],
  change_sauce: [],
  addressHome: {
    office: '',
    homeCode: '',
    floor: '',
    homeEnter: '',
    error: ''
  },
  orderTabContent: 1,
  orderRepeat: {
    location: [0, 0],
    address: '',
    delivery: false,
    deliveryPrice: undefined,
    comments: ''
  }
};

export const OrderCreateSlice = createSlice({
  name: 'orderCreateSlice',
  initialState,
  reducers: {
    setOrder: (state: OrderCreateState, action: PayloadAction<any>) => {
      state.order = { ...state.order, ...action.payload };
    },
    setPhone: (state: OrderCreateState) => {
      const user = JSON.parse(localStorage.getItem('user') || '');
      state.order.phone = user.phone_number;
    },
    setActiveTabOrderCreate: (state: OrderCreateState, action: PayloadAction<boolean>) => {
      state.activeTabOrderCreate = action.payload;
    },
    setLoading: (state: OrderCreateState, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setAddressHome: (state: OrderCreateState, action: PayloadAction<any>) => {
      state.addressHome = { ...state.addressHome, ...action.payload };
    },
    setError: (state: OrderCreateState, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setDeliveryPrice: (state: OrderCreateState, action: PayloadAction<number>) => {
      state.delivery_price = action.payload;
    },
    setDeliveryPriceReserve: (state: OrderCreateState, action: PayloadAction<number>) => {
      state.delivery_priceReserve = action.payload;
    },
    setCheckedRestaurantId: (state: OrderCreateState, action: PayloadAction<boolean>) => {
      state.checkedRestaurantId = action.payload;
    },
    setAddress: (state: OrderCreateState, action: PayloadAction<string>) => {
      state.address = action.payload;
    },
    setOrderTabContent: (state: OrderCreateState, action: PayloadAction<number>) => {
      state.orderTabContent = action.payload;
    },
    setOrderRepeat: (state: OrderCreateState, action: PayloadAction<OrderRepeatType>) => {
      state.orderRepeat = { ...state.orderRepeat, ...action.payload };
    }
  },
  extraReducers: (builder) => {
    builder.addCase(postDeliveryCost.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(postDeliveryCost.fulfilled, (state: OrderCreateState, action: any) => {
      state.loading = false;
      state.delivery_price = action.payload.data.delivery_price;
    });
    builder.addCase(postDeliveryCost.rejected, (state: OrderCreateState) => {
      state.loading = false;
    });
  }
});

export const {
  setActiveTabOrderCreate,
  setAddressHome,
  setOrder,
  setPhone,
  setLoading,
  setError,
  setDeliveryPrice,
  setDeliveryPriceReserve,
  setCheckedRestaurantId,
  setAddress,
  setOrderTabContent,
  setOrderRepeat
} = OrderCreateSlice.actions;

export default OrderCreateSlice.reducer;
