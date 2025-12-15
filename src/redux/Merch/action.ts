import { createAsyncThunk } from "@reduxjs/toolkit";
import { SHOP_MERCH, GET, VITE_BASE_URL } from "../../utils/constants";
import { requestFunc } from "../../utils/mainFunc";

export const getMerch = createAsyncThunk(
  "merch/getMerch",
  async (params, thunkApi) => {
    const reqParams = {
      type: GET,
      url: `${VITE_BASE_URL}${SHOP_MERCH}`,
      body: null,
      params: null,
    };
    try {
      const data = await requestFunc(reqParams);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
