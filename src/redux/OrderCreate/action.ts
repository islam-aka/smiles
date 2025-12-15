import { SerializedError, createAsyncThunk } from '@reduxjs/toolkit';
import {
  POST,
  POST_ORDER_CREATE,
  POST_DELIVERY_COST,
  ORDER_CANCELLATION,
  PUT,
  POST_MERCH_CREATE,
  VITE_BASE_URL,
  PATCH
} from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';

type DeliveryCost = {
  longitude: number;
  latitude: number;
};

export const postOrderCreate = createAsyncThunk('orderCreate/postOrderCreate', async (params: any, thunkApi) => {
  const reqParams = {
    type: POST,
    url: `${VITE_BASE_URL}${POST_ORDER_CREATE}`,
    body: params,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  }
});
export const postOrderMerchCreate = createAsyncThunk(
  'orderCreateMerch/postOrderCreateMerch',
  async (params: any, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${POST_MERCH_CREATE}`,
      body: params,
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

export const postDeliveryCost = createAsyncThunk(
  'postDeliveryCost/postOrderCreate',
  async (params: DeliveryCost, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${POST_DELIVERY_COST}`,
      body: params,
      auth: true,
      params: null
    };
    try {
      const data = await requestFunc(reqParams);
      return data;
    } catch (error: any) {
      if (error.response.status === 404) {
        error.status = 404;
      }
      return thunkApi.rejectWithValue(error as SerializedError);
    }
  }
);

export const pathOrderCancellation = createAsyncThunk(
  'putOrderCancellation/putOrder',
  async (params: number, thunkApi) => {
    const reqParams = {
      type: PATCH,
      url: `${VITE_BASE_URL}${ORDER_CANCELLATION}${params}/payment-cancellation/`,
      body: null,
      params: null,
      auth: true
    };
    try {
      const data = await requestFunc(reqParams);
      return data;
    } catch (error) {
      console.log(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);
