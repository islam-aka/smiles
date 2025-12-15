import { createAsyncThunk, SerializedError } from '@reduxjs/toolkit';
import {
  GET,
  PATCH,
  DELETE,
  POST,
  POST_PROFILE_UPDATE,
  ADDRESS_CREATE,
  REMOVE_ADDRESS,
  GET_ORDERS,
  GET_USER_BONUS,
  GET_ORDERS_MERCH,
  GET_ORDERS_HISTORY,
  PAGE_SIZE_PROFILE,
  VITE_BASE_URL
} from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';
import { AxiosResponse } from 'axios';
import { RootState } from '../store';
import {
  ProfileFilterQueryParamsType,
  ProfileOrderNotificationParamsType,
  ProfileQueryParamsType,
  UserCheck
} from './types';

interface UserProfile {
  full_name: string | null;
  birth_date: string | null;
  sex: string | number;
}

type RemoveAddress = {
  id: number;
};

export const postProfileUpdate = createAsyncThunk<
  AxiosResponse<any>,
  UserProfile,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/profileUpdate', async (params, thunkApi) => {
  const token = thunkApi.getState().user.user.id;
  const reqParams = {
    type: PATCH,
    url: `${VITE_BASE_URL}${POST_PROFILE_UPDATE}${token}/`,
    body: params,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});

export const getProfile = createAsyncThunk<
  AxiosResponse<any>,
  UserCheck,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/getProfile', async (params, thunkApi) => {
  let userId: number | undefined;
  if (localStorage.user) {
    const storedUser = JSON.parse(localStorage.user);
    userId = storedUser.id;
  }
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${POST_PROFILE_UPDATE}${userId}`,
    body: null,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});
//
export const getBonus = createAsyncThunk<
  AxiosResponse<any>,
  void,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/getBonus', async (_, thunkApi) => {
  let userToken: number | undefined;
  if (localStorage.user) {
    const storedUser = JSON.parse(localStorage.user);
    userToken = storedUser.access_token;
  }
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_USER_BONUS}`,
    body: null,
    params: null,
    auth: false
  };
  try {
    const data = await requestFunc(reqParams);

    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});

export const createAddress = createAsyncThunk<
  AxiosResponse<any>,
  any,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/createAddress', async (params, thunkApi) => {
  const reqParams = {
    type: POST,
    url: `${VITE_BASE_URL}${ADDRESS_CREATE}`,
    body: params,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});

export const removeRemoteAddress = createAsyncThunk<
  AxiosResponse<any>,
  RemoveAddress,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/removeRemoteAddress', async (params, thunkApi) => {
  const reqParams = {
    type: DELETE,
    url: `${VITE_BASE_URL}${REMOVE_ADDRESS}${params.id}/`,
    body: params,
    auth: true,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});
export const getOrders = createAsyncThunk<
  AxiosResponse<any>,
  ProfileQueryParamsType,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('getOrders', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_ORDERS}?page=${params.currentPage}&page_size=${PAGE_SIZE_PROFILE}`,
    body: null,
    auth: true
  };

  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});

export const getOrdersHistory = createAsyncThunk<
  AxiosResponse<any>,
  ProfileFilterQueryParamsType,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/getOrdersHistory', async (params, thunkApi) => {
  const { date_gte, date_lte, currentPage, deliver } = params;
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_ORDERS_HISTORY}?page=${currentPage}&page_size=${PAGE_SIZE_PROFILE}&date_gte=${date_gte}&date_lte=${date_lte}&deliver=${deliver}`,
    body: null,
    auth: true
  };

  try {
    const data = await requestFunc(reqParams);

    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});

export const getOrdersMerch = createAsyncThunk<
  AxiosResponse<any>,
  ProfileFilterQueryParamsType,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/getOrdersMerch', async (params, thunkApi) => {
  const { date_gte, date_lte, currentPage, deliver } = params;
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_ORDERS_MERCH}?page=${currentPage}&page_size=${PAGE_SIZE_PROFILE}&date_gte=${date_gte}&date_lte=${date_lte}&deliver=${deliver}`,
    body: null,
    auth: true
  };

  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});

export const patchOrderNotification = createAsyncThunk<
  AxiosResponse<any>,
  ProfileOrderNotificationParamsType,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('profileUpdate/ordersNotification', async (params, thunkApi) => {
  const reqParams = {
    type: PATCH,
    url: `${VITE_BASE_URL}${GET_ORDERS}${params.orderId}/`,
    body: {
      is_notification: params.isNotification
    },
    auth: true,
    params: {}
  };

  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});
