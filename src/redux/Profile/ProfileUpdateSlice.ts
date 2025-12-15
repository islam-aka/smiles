import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BonusType, DeliveryAddress, OrderType } from './types';
import { IWSType } from '../OrderCreate/types';

export interface WSType {
  phone_number: string;
  order_id: number | string;
  status: number;
  courier_name: string;
  deliver: boolean;
}

export type ProfileState = {
  full_name: string;
  birth_date: string;
  sex: number | string;
  city: string | null;
  addresses: DeliveryAddress[];
  bonus: number;
  accrual: number | null;
  percent: number;
  street: string;
};

export interface UserState {
  profile: ProfileState;
  orders: OrderType[]; //?
  ordersMerch: any; //?
  ordersInProgress: OrderType[]; //?
  loading: boolean;
  ordersByDate: any;
  ordersCount: number;
  notificationWS: WSType[];
  stateWS: IWSType[];
  toggleState: number | null;
  WSConnect: boolean;
  handelReport: string | null;
}

const initialState: UserState = {
  profile: {
    full_name: '',
    birth_date: '',
    sex: 0,
    city: '',
    bonus: 0,
    addresses: [],
    accrual: 0,
    percent: 0,
    street: ''
  },
  orders: [],
  ordersMerch: [],
  ordersInProgress: [],
  loading: false,
  ordersByDate: [],
  ordersCount: 0,
  notificationWS: [],
  stateWS: [],
  WSConnect: false,
  toggleState: null,
  handelReport: null
};

export const ProfileUpdateSlice = createSlice({
  name: 'profileUpdateSlice',
  initialState,
  reducers: {
    checkProfile: (state) => {
      if (localStorage.profile) {
        const data = JSON.parse(localStorage.profile);
        state.profile = { ...state.profile, ...data };
      } else {
        localStorage.setItem('profile', JSON.stringify(state.profile));
      }
    },
    setBonus: (state, action: PayloadAction<BonusType>) => {
      state.profile.accrual = action.payload.accrual;
      state.profile.percent = action.payload.percent || 0;
    },
    setWSConnect: (state, action: PayloadAction<boolean>) => {
      state.WSConnect = action.payload;
    },
    setStateWS: (state, action: PayloadAction<IWSType>) => {
      state.stateWS.push(action.payload);
    },
    setHandelReport: (state, action: PayloadAction<string | null>) => {
      state.handelReport = action.payload;
    },
    setUserProfile: (state, action: PayloadAction<ProfileState>) => {
      const city = state.profile.city;

      if (action.payload) {
        const { percent, accrual } = state.profile;
        if (city) {
          state.profile.city = city;
        }
        if (action.payload?.addresses) {
          state.profile = action.payload;
        } else {
          state.profile.birth_date = action.payload.birth_date;
          state.profile.city = action.payload.city;
          state.profile.full_name = action.payload.full_name;
          state.profile.sex = action.payload.sex;
        }
        state.profile.percent = percent;
        state.profile.accrual = accrual;
        localStorage.setItem('profile', JSON.stringify(state.profile));
      }
    },
    setUserProfileStreet: (state, action: PayloadAction<string>) => {
      state.profile.street = action.payload;
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    setToggleState: (state, action: PayloadAction<number>) => {
      state.toggleState = action.payload;
    },
    setFullName: (state, action: PayloadAction<string>) => {
      state.profile.full_name = action.payload;
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    setOrderCancellation: (state, action: PayloadAction<number | string>) => {
      state.ordersInProgress = state.ordersInProgress.filter((item) => item.id !== action.payload);
    },
    setBirthDate: (state, action: PayloadAction<string>) => {
      state.profile.birth_date = action.payload;
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    setSex: (state, action: PayloadAction<number>) => {
      state.profile.sex = action.payload;
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    setCity: (state, action: PayloadAction<string>) => {
      state.profile.city = action.payload;
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    setAddresses: (state, action: PayloadAction<DeliveryAddress>) => {
      state.profile.addresses = [...state.profile.addresses, action.payload];
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    removeAddress: (state, action: PayloadAction<number>) => {
      state.profile.addresses = state.profile.addresses.filter((item) => item.id !== action.payload);
      localStorage.setItem('profile', JSON.stringify(state.profile));
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProfileOrders: (state, action: PayloadAction<any>) => {
      state.orders = action.payload;
    },
    setOrdersInProgress: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.ordersInProgress = action.payload;
    },
    setNotification: (state, action: PayloadAction<WSType>) => {
      state.notificationWS.push(action.payload);
    },
    deleteNotification: (state, action: PayloadAction<number>) => {
      state.notificationWS.splice(action.payload, 1);
    },
    deleteNotificationAll: (state) => {
      state.notificationWS = [];
    }
  }
});

export const {
  checkProfile,
  setUserProfile,
  setFullName,
  setBirthDate,
  setSex,
  setOrderCancellation,
  setCity,
  setAddresses,
  setLoading,
  removeAddress,
  setProfileOrders,
  setBonus,
  setOrdersInProgress,
  setNotification,
  setUserProfileStreet,
  deleteNotification,
  deleteNotificationAll,
  setToggleState,
  setWSConnect,
  setHandelReport,
  setStateWS
} = ProfileUpdateSlice.actions;

export default ProfileUpdateSlice.reducer;
