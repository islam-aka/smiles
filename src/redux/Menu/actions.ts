import { createAsyncThunk } from '@reduxjs/toolkit';
import { DATA_FOOD_CATEGORY, GET, VITE_BASE_URL } from '@/utils/constants';
import { requestFunc } from '@/utils/mainFunc';

export const getCategories = createAsyncThunk('menu/getCategories', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${DATA_FOOD_CATEGORY}`,
    body: null,
    params: null,
    auth: false
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue(error);
  }
});

interface getProductOfMenuParams {
  slug: string;
}

export const getProductOfMenu = createAsyncThunk(
  'menu/getProductOfMenu',
  async (params: getProductOfMenuParams, thunkApi) => {
    const reqParams = {
      type: GET,
      url: `${VITE_BASE_URL}${DATA_FOOD_CATEGORY}${params.slug}`,
      body: null,
      params: null
    };
    try {
      const data = await requestFunc(reqParams);
      return data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
