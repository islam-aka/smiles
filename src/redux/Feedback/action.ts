import { createAsyncThunk, SerializedError } from '@reduxjs/toolkit';
import { AxiosResponse } from 'axios';
import {
  GET,
  GET_FOOD_REPORT_CHARACTERISTICS,
  GET_SHOP_REPORT_CHARACTERISTICS,
  ORDER_FOOD_REPORT,
  ORDER_SHOP_REPORT,
  POST,
  VITE_BASE_URL
} from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';
import { RootState } from '../store';
import { OrderReportCreateType } from './types';

export const getFoodReportCharacteristics = createAsyncThunk<
  AxiosResponse,
  void,
  { state: RootState; rejectValue: SerializedError }
>('getReport/getFoodReportCharacteristic', async (_, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_FOOD_REPORT_CHARACTERISTICS}`,
    body: null,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue(error);
  }
});
export const getMerchReportCharacteristics = createAsyncThunk<
  AxiosResponse,
  void,
  { state: RootState; rejectValue: SerializedError }
>('getReport/getFMerchReportCharacteristic', async (_, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_SHOP_REPORT_CHARACTERISTICS}`,
    body: null,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue(error);
  }
});

export const postOrderReportFoodCreate = createAsyncThunk(
  'postFoodReport/postFeedbackFood',
  async (params: OrderReportCreateType, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${ORDER_FOOD_REPORT}`,
      body: params,
      auth: true
    };
    try {
      const data = await requestFunc(reqParams);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const postOrderReportMerchCreate = createAsyncThunk(
  'postMerchReport/postFeedbackMerch',
  async (params: OrderReportCreateType, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${ORDER_SHOP_REPORT}`,
      body: params,
      auth: true
    };
    try {
      const data = await requestFunc(reqParams);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
