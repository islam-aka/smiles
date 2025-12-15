import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getAbout, getProcesses } from "./action";
import { AboutType, AboutUsPageType, ProcessesType } from "./types";

const initialState: AboutUsPageType = {
  aboutUs: {
    text: "",
    issmile_images: [],
    certificates: [],
    aboutus_contacts: [],
    positioning: [],
    write_us: [],
  },
  aboutUsProcesses: [],
  loading: false,
};

export const AboutSlice = createSlice({
  name: "abouSlice",
  initialState,
  reducers: {
    putAboutData: (
      state: AboutUsPageType,
      action: PayloadAction<AboutType>
    ) => {
      state.aboutUs = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAbout.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      getAbout.fulfilled,
      (state: AboutUsPageType, action: any) => {
        state.loading = false;
        state.aboutUs = action.payload.data;
      }
    );
    builder.addCase(getAbout.rejected, (state: AboutUsPageType) => {
      state.loading = false;
    });

    builder.addCase(getProcesses.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      getProcesses.fulfilled,
      (state: AboutUsPageType, action: any) => {
        state.loading = false;
        state.aboutUsProcesses = action.payload.data.sort(
          (a: ProcessesType, b: ProcessesType) => a.priority - b.priority
        );
      }
    );
    builder.addCase(getProcesses.rejected, (state: AboutUsPageType) => {
      state.loading = false;
    });
  },
});

export default AboutSlice.reducer;
