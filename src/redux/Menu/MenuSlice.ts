import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FoodCategory, MenuData } from './types';
import { getCategories, getProductOfMenu } from './actions';
import { getMerch } from '../Merch/action';

const initialState: MenuData = {
  food: {
    categories: [],
    top_sales: {
      food: [],
      combo: []
    }
  },
  foodDetail: undefined,
  loading: false,
  comboFood: [],
  merch: []
};

export const MenuSlice = createSlice({
  name: 'menuSlice',
  initialState,
  reducers: {
    putMenuData: (state: MenuData, action: PayloadAction<FoodCategory[]>) => {
      state.food.categories = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getCategories.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getCategories.fulfilled, (state: MenuData, action: any) => {
      state.loading = false;
      state.food = action.payload.data;
    });
    builder.addCase(getCategories.rejected, (state: MenuData) => {
      state.loading = false;
    });

    builder.addCase(getMerch.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getMerch.fulfilled, (state: MenuData, action: any) => {
      state.loading = false;
      action.payload.data.map((item: any) => (item.slug = 'merch'));
      state.merch = action.payload.data;
    });
    builder.addCase(getMerch.rejected, (state: MenuData) => {
      state.loading = false;
    });

    builder.addCase(getProductOfMenu.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getProductOfMenu.fulfilled, (state: MenuData, action: any) => {
      state.loading = false;
      state.foodDetail = action.payload.data;
    });
    builder.addCase(getProductOfMenu.rejected, (state: MenuData) => {
      state.loading = false;
    });
  }
});

export default MenuSlice.reducer;
