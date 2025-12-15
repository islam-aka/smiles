import { SerializedError, createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosResponse } from 'axios';
import {
  GET,
  DATA_MAIN_CONTACTS_CARD,
  MAIN_RESTAURANTS,
  GET_CITIES,
  GET_SUGGESTION_CITIES,
  POST,
  GET_ADDRESS,
  VITE_BASE_URL
} from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';
import { RootState } from '../store';

export const getContacts = createAsyncThunk('contacts/getContacts', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${DATA_MAIN_CONTACTS_CARD}`,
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
export const getRestaurants = createAsyncThunk('contacts/getRestaurants', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${MAIN_RESTAURANTS}`,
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
export const getAddress = createAsyncThunk<
  AxiosResponse<any>,
  string,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('contacts/postCities', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_ADDRESS}`,
    body: null,
    params: null,
    auth: true,
    token: `Bearer ${params}`
  };
  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});
export const getCities = createAsyncThunk('contacts/getCities', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_CITIES}`,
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
export const postCities = createAsyncThunk<
  AxiosResponse<any>,
  string,
  {
    state: RootState;
    rejectValue: SerializedError;
  }
>('contacts/createCityUsers', async (params, thunkApi) => {
  const reqParams = {
    type: POST,
    url: `${VITE_BASE_URL}${GET_SUGGESTION_CITIES}`,
    body: {
      title: params
    },
    params: null
  };

  try {
    const data = await requestFunc(reqParams);
    return data;
  } catch (error: unknown) {
    return thunkApi.rejectWithValue(error as SerializedError);
  }
});
