import { createAsyncThunk } from '@reduxjs/toolkit';
import { DATA_MAIN_VACANCIES, GET, VITE_BASE_URL } from '../../utils/constants';
import { requestFunc } from '../../utils/mainFunc';

export const getVacancies = createAsyncThunk('vacancies/getVacancies', async (params, thunkApi) => {
  const reqParams = {
    type: GET,
    url: `${VITE_BASE_URL}${DATA_MAIN_VACANCIES}`,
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
