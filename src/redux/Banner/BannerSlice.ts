import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getBanners } from "./action";
import { bannerType, bannerInfo } from "./types";

const initialState: bannerInfo = {
  banners: [],
  loading: false,
};

export const BannersSlice = createSlice({
  name: "bannersSlice",
  initialState,
  reducers: {
    setBannerData: (state: bannerInfo, action: PayloadAction<bannerType[]>) => {
      state.banners = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getBanners.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getBanners.fulfilled, (state: bannerInfo, action: any) => {
      state.loading = false;
      state.banners = action.payload.data;
    });
    builder.addCase(getBanners.rejected, (state: bannerInfo) => {
      state.loading = false;
    });
  },
});

export default BannersSlice.reducer;
