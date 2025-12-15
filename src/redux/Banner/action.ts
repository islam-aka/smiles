import { createAsyncThunk } from '@reduxjs/toolkit';
import { DATA_MAIN_BANNERS, GET, VITE_BASE_URL } from '@/utils/constants';
import { requestFunc } from '@/utils/mainFunc';

export const getBanners = createAsyncThunk('banner/getBanners', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${DATA_MAIN_BANNERS}`,
    body: null,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  }
});
