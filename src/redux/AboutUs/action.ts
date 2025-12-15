import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosResponse } from 'axios';
import { DATA_ABOUT_US, GET, GET_PRODUCTION_PROCESSES, POST, POST_REPORT, VITE_BASE_URL } from '@/utils/constants';
import { requestFunc } from '@/utils/mainFunc';

interface ReportData {
  phone_number: string;
  name: string;
  comment: string;
}

export const getAbout = createAsyncThunk('about/getAbout', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${DATA_ABOUT_US}`,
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

export const getProcesses = createAsyncThunk('about/getAboutProcesses', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${GET_PRODUCTION_PROCESSES}`,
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

export const postReport = createAsyncThunk<AxiosResponse<any>, ReportData>(
  'about/postReport',
  async (reportData, thunkApi) => {
    const reqParams = {
      type: POST,
      url: `${VITE_BASE_URL}${POST_REPORT}`,
      body: reportData,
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
