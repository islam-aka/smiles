export interface userSliceInitState {
  menuOpen: boolean;
  user: any;
  location: null | string;
  language: string;
  firebaseToken: string;
  userAuth: boolean;
  isDisabled: boolean;
  popupStateToHeader: boolean | undefined;
}

export interface UserType {
  access_token: string;
  refresh_token: string;
  phone_number: string;
  id: null | number | string;
}
