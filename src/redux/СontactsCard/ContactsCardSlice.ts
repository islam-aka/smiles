import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getAddress, getCities, getContacts, getRestaurants } from './action';
import { addressState, ContactType, ContactsInfo, LocationType, CloseRestaurantType, AddressType } from './types';

const initialState: ContactsInfo = {
  contacts: [],
  cities: [],
  restaurants: [],
  addressState: {
    address_name: '',
    price: 0,
    lat: 0,
    lng: 0,
    city: ''
  },
  messageStatus: 0,
  restaurantLocation: {
    lat: 0,
    lng: 0
  },
  loading: false,
  onCloseRestaurant: {
    start_time: '',
    end_time: '',
    closeDelivery: false,
    startToClose: false,
    closeRestaurant: false,
    delivery_end_time: '',
    delivery_start_time: '',
    aroundTheClock: false,
    deliveryAroundTheClock: false,
    restaurantClosed: false
  },
  renderOrderCost: false,
  address: [],
  deliveryError: false,
  mapHandlerChange: false
};

export const ContactsCardSlice = createSlice({
  name: 'contactsSlice',
  initialState,
  reducers: {
    putContactsData: (state: ContactsInfo, action: PayloadAction<ContactType[]>) => {
      state.contacts = action.payload;
    },
    setAddressState: (state: ContactsInfo, action: PayloadAction<addressState>) => {
      state.addressState = { ...action.payload };
    },
    setRestaurantLocation: (state: ContactsInfo, action: PayloadAction<LocationType>) => {
      state.restaurantLocation = { ...action.payload };
    },
    setAddressStatus: (state: ContactsInfo, action: PayloadAction<number>) => {
      state.messageStatus = action.payload;
    },
    setDeliveryError: (state: ContactsInfo, action: PayloadAction<boolean>) => {
      state.deliveryError = action.payload;
    },
    setAddressList: (state: ContactsInfo, action: PayloadAction<AddressType>) => {
      state.address.push(action.payload);
    },
    setOnCloseRestaurant: (state: ContactsInfo, action: PayloadAction<CloseRestaurantType>) => {
      state.onCloseRestaurant = { ...action.payload };
    },
    setCloseRes: (state: ContactsInfo, action: PayloadAction<boolean>) => {
      state.onCloseRestaurant.closeRestaurant = action.payload;
      state.onCloseRestaurant.startToClose = action.payload;
    },
    setCloseDelivery: (state: ContactsInfo, action: PayloadAction<boolean>) => {
      state.onCloseRestaurant.closeDelivery = action.payload;
      state.onCloseRestaurant.startToClose = action.payload;
    },
    setMapHandlerChange: (state: ContactsInfo, action: PayloadAction<boolean>) => {
      state.mapHandlerChange = action.payload;
    },
    setRenderOrderCost: (state: ContactsInfo, action: PayloadAction<boolean>) => {
      state.renderOrderCost = action.payload;
    }
  },

  extraReducers: (builder) => {
    builder.addCase(getContacts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getContacts.fulfilled, (state: ContactsInfo, action: any) => {
      state.loading = false;
      state.contacts = action.payload.data;
    });
    builder.addCase(getCities.fulfilled, (state: ContactsInfo, action: any) => {
      state.loading = false;
      state.cities = action.payload.data;
    });
    builder.addCase(getAddress.fulfilled, (state: ContactsInfo, action: any) => {
      state.loading = false;
      state.address = action.payload.data;
    });
    builder.addCase(getContacts.rejected, (state: ContactsInfo) => {
      state.loading = false;
    });
    builder.addCase(getRestaurants.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getRestaurants.fulfilled, (state: ContactsInfo, action: any) => {
      state.loading = false;
      state.restaurants = action.payload.data;
    });
    builder.addCase(getRestaurants.rejected, (state: ContactsInfo) => {
      state.loading = false;
    });
  }
});

export const {
  putContactsData,
  setAddressState,
  setRestaurantLocation,
  setAddressStatus,
  setOnCloseRestaurant,
  setAddressList,
  setDeliveryError,
  setMapHandlerChange,
  setCloseRes,
  setCloseDelivery,
  setRenderOrderCost
} = ContactsCardSlice.actions;

export default ContactsCardSlice.reducer;
