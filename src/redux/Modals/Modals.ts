import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IModals, IData, TypeModal, IOrderFeedback } from "./types";


const initialState:  IData= {
	data: {
    isOpen: false,
    parameter: '',
    linkNavigate: '',
    clickBackdrop: true,
    link: '',
  },
  orderFeedback: {
    orderFeedbackId: '',
    typeOrderFeedback: ''
  },
  cancellationId: 0,
};

export const DetailCardSlice = createSlice({
  name: "detailCard",
  initialState,
  reducers: {
    setTypeModal: (state, action: PayloadAction<IModals>) => {
      state.data = {...state.data, ...action.payload}
    },
    setModalOrderFeedback: (state, action: PayloadAction<IOrderFeedback>) => {
      state.orderFeedback = {...state.data, ...action.payload}
    },
    setCancellationId: (state, action: PayloadAction<number>) => {
      state.cancellationId = action.payload
    },
  },
});

export const {
  setTypeModal,
  setModalOrderFeedback,
  setCancellationId,
} = DetailCardSlice.actions;
export default DetailCardSlice.reducer;
