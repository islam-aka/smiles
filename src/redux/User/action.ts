import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  POST,
  USER_CHECK,
  SIGNIN_USER,
  SIGNUP_USER,
  LOGOUT_USER,
  VITE_BASE_URL,
  SEND_VERIFICATION,
  PATCH_USER_PHONE,
  PATCH
} from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';
import { AxiosResponse } from 'axios';

interface PhoneNumber {
  phone_number: string;
  code: string;
}

interface CheckPhoneData {
  phone_number: string;
}

export const checkUserPhone = createAsyncThunk<AxiosResponse, CheckPhoneData>(
  'User/checkUserPhone',
  async (params, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${USER_CHECK}`,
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

export const patchUserPhone = createAsyncThunk<AxiosResponse, PhoneNumber>(
  'User/checkUserPhone',
  async (params, thunkApi) => {
    const reqParams = {
      type: PATCH,
      url: `${VITE_BASE_URL}${PATCH_USER_PHONE}`,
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
  }
);

export const SignUpUser = createAsyncThunk<AxiosResponse, PhoneNumber>('User/SignUpUser', async (params, thunkApi) => {
  const reqParams = {
    type: POST,
    url: `${VITE_BASE_URL}${SIGNUP_USER}`,
    body: params,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);

    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  }
});
export const SignInUser = createAsyncThunk<AxiosResponse, PhoneNumber>('User/SignInUser', async (params, thunkApi) => {
  const reqParams = {
    type: POST,
    url: `${VITE_BASE_URL}${SIGNIN_USER}`,
    body: params,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);

    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  }
});

export const logoutUser = createAsyncThunk<AxiosResponse, CheckPhoneData>(
  'User/logoutUser',
  async (params, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${LOGOUT_USER}`,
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
  }
);

export const sendCode = createAsyncThunk<AxiosResponse, CheckPhoneData>('User/logoutUser', async (params, thunkApi) => {
  const reqParams = {
    type: POST,
    url: `${VITE_BASE_URL}${SEND_VERIFICATION}`,
    body: params,
    params: null
  };
  try {
    const data = await requestFunc(reqParams);

    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  }
});
