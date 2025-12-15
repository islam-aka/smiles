import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  getFoodReportCharacteristics,
  getMerchReportCharacteristics,
} from "./action";
import { CharacteristicType, ReportFeedbackSliceType } from "./types";

const initialState: ReportFeedbackSliceType = {
  characteristicFood: [],
  characteristicMerch: [],
  loading: false,
};

export const ReportFeedbackSlice = createSlice({
  name: "feedbackSlice",
  initialState,
  reducers: {
    setLoadingCharacteristic: (
      state: ReportFeedbackSliceType,
      action: PayloadAction<boolean>
    ) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      getFoodReportCharacteristics.pending,
      (state: ReportFeedbackSliceType) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getFoodReportCharacteristics.fulfilled,
      (state: ReportFeedbackSliceType, action: any) => {
        state.loading = false;
        action.payload.data.map(
          (item: CharacteristicType) => (item.active = false)
        );
        state.characteristicFood = action.payload.data.sort(
          (a: CharacteristicType, b: CharacteristicType) => a.id - b.id
        );
      }
    );
    builder.addCase(
      getFoodReportCharacteristics.rejected,
      (state: ReportFeedbackSliceType) => {
        state.loading = false;
      }
    );
    builder.addCase(
      getMerchReportCharacteristics.pending,
      (state: ReportFeedbackSliceType) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getMerchReportCharacteristics.fulfilled,
      (state: ReportFeedbackSliceType, action: any) => {
        state.loading = false;
        action.payload.data.map(
          (item: CharacteristicType) => (item.active = false)
        );
        state.characteristicMerch = action.payload.data.sort(
          (a: CharacteristicType, b: CharacteristicType) => a.id - b.id
        );
      }
    );
    builder.addCase(
      getMerchReportCharacteristics.rejected,
      (state: ReportFeedbackSliceType) => {
        state.loading = false;
      }
    );
  },
});

export const {
  setLoadingCharacteristic,
} = ReportFeedbackSlice.actions;

export default ReportFeedbackSlice.reducer;
