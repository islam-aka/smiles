import { createAsyncThunk } from '@reduxjs/toolkit';
import { GET_DETAIL_CARD, GET, GET_DETAIL_COMBO, VITE_BASE_URL } from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';

interface getDetailCardParams {
  foodSlug?: string;
  id?: string | number;
}

export const getDetailCard = createAsyncThunk(
  'detailCard/getDetailCard',
  async (params: getDetailCardParams, thunkApi) => {
    const reqParams = {
      type: GET,
      url:
        params.foodSlug === 'food'
          ? `${VITE_BASE_URL}/foods/${params.id}/`
          : `${VITE_BASE_URL}${GET_DETAIL_COMBO}${params.id}/`, //TODO: set an id when its combo and parse incoming data
      body: null,
      params: null
    };

    try {
      const data = await requestFunc(reqParams);

      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const checkActiveProduct = createAsyncThunk(
  'detailCard/check',
  async (params: getDetailCardParams, thunkApi) => {
    const reqParams = {
      type: GET,
      url:
        params.foodSlug === 'food'
          ? `${VITE_BASE_URL}/foods/${params.id}/`
          : `${VITE_BASE_URL}${GET_DETAIL_COMBO}${params.id}/`,
      body: null,
      params: null
    };

    try {
      const data = await requestFunc(reqParams);

      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
