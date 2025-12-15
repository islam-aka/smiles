import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DetailCardData, DetailCardType } from './types';
import { getDetailCard } from './actions';
import { MerchType } from '../Merch/MerchSlice';
import { CartItem } from '../ShopCartState/ShopCartStateSlice';

const initialState: DetailCardData = {
  data: {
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
  },
  dataMerch: {
    id: 0,
    title: '',
    title_kz: '',
    description: '',
    description_kz: '',
    image: '',
    image_kz: '',
    price: 0,
    sex: 0,
    sex_kz: '',
    material: '',
    material_kz: '',
    size: '',
    size_kz: '',
    product_images: [],
    quantity: 0
  },
  loading: false,
  modalNotItems: [],
  detailCardSlug: {
    slug: "",
    id: 0,
  },
  detailCardOpen: false,
};

export const DetailCardSlice = createSlice({
  name: 'detailCard',
  initialState,
  reducers: {
    getDetailCardBySlug: (state: DetailCardData, action: PayloadAction<any>) => {
      state.data = action.payload;
    },
    setToggle: (state: DetailCardData, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    getDetailCardByMerch: (state: DetailCardData, action: PayloadAction<MerchType>) => {
      state.dataMerch = action.payload;
    },
    setModalNotItems: (state, action: PayloadAction<CartItem>) => {
      state.modalNotItems.push(action.payload);
    },
    clearCModalNotItems: (state) => {
      state.modalNotItems = [];
    },
    setDetailCardSlug: (state, action: PayloadAction<DetailCardType>) => {
      state.detailCardSlug.slug = action.payload.slug;
      state.detailCardSlug.id = action.payload.id;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getDetailCard.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getDetailCard.fulfilled, (state: DetailCardData, action: any) => {
      state.loading = false;
      if (!action.payload.response?.data?.detail) {
        !action.payload.data?.slug && (action.payload.data.slug = 'combo');
        action.payload.data && (state.data = action.payload.data);
      }
      
    });
    builder.addCase(getDetailCard.rejected, (state: DetailCardData) => {
      state.loading = false;
    });
  }
});

export const { 
  getDetailCardBySlug,
  getDetailCardByMerch,
  setModalNotItems,
  clearCModalNotItems,
  setToggle, 
  setDetailCardSlug 
  } =
  DetailCardSlice.actions;

export default DetailCardSlice.reducer;
