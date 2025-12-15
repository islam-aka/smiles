import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getVacancies } from './action';
import { VacancyType, VacancyInfo } from './types';

const initialState: VacancyInfo = {
  vacancies: [],
  loading: false
};

export const VacancySlice = createSlice({
  name: 'vacanciesSlice',
  initialState,
  reducers: {
    putVacancyData: (state: VacancyInfo, action: PayloadAction<VacancyType[]>) => {
      state.vacancies = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getVacancies.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getVacancies.fulfilled, (state: VacancyInfo, action: any) => {
      state.loading = false;
      state.vacancies = action.payload.data;
    });
    builder.addCase(getVacancies.rejected, (state: VacancyInfo) => {
      state.loading = false;
    });
  }
});

export default VacancySlice.reducer;
