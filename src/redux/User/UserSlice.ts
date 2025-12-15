import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { userSliceInitState } from './types';
import { User } from '@/types/user';

const initialState: userSliceInitState = {
  menuOpen: false,
  user: {
    token: '',
    phone_number: '',
    id: null
  },
  firebaseToken: '',
  location: null,
  language: 'ru',
  userAuth: false,
  isDisabled: false,
  popupStateToHeader: false
};

export const UserSlice = createSlice({
  name: 'userSlice',
  initialState,
  reducers: {
    checkUserState: (state: userSliceInitState) => {
      if (localStorage.user) {
        state.user = JSON.parse(localStorage.user);
        state.userAuth = true;
      } else {
        state.user = {};
      }
    },
    setIsDisabled: (state: userSliceInitState, action: PayloadAction<boolean>) => {
      state.isDisabled = action.payload;
    },
    setUserState: (state: userSliceInitState, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    setPopup: (state: userSliceInitState, action: PayloadAction<boolean | undefined>) => {
      state.popupStateToHeader = action.payload;
    },
    setMenuOpen: (state: userSliceInitState, action: PayloadAction<boolean>) => {
      state.menuOpen = action.payload;
    },
    setLocation: (state: userSliceInitState, action: PayloadAction<string>) => {
      state.location = action.payload;
    },
    changeLanguage: (state: userSliceInitState, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    setStoreFirebaseToken: (state: userSliceInitState, action: PayloadAction<string>) => {
      state.firebaseToken = action.payload;
    },
    setUserAuth: (state: userSliceInitState, action: PayloadAction<boolean>) => {
      state.userAuth = action.payload;
    }
  }
});

export const {
  setLocation,
  changeLanguage,
  setMenuOpen,
  setUserState,
  checkUserState,
  setStoreFirebaseToken,
  setUserAuth,
  setIsDisabled,
  setPopup
} = UserSlice.actions;
export default UserSlice.reducer;
