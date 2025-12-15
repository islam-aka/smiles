import { configureStore } from "@reduxjs/toolkit";
import UserSlice from "./User/UserSlice";
import MenuSlice from "./Menu/MenuSlice";
import ContactsCardSlice from "./СontactsCard/ContactsCardSlice";
import VacancySlice from "./Vacancy/VacancySlice";
import MerchSlice from "./Merch/MerchSlice";
import ShopCartStateSlice from "./ShopCartState/ShopCartStateSlice";
import { loadStateFromLocalStorage } from "./ShopCartState/ShopCartStateSlice";
import AboutSlice from "./AboutUs/AboutUsStateSlice";
import ProfileUpdateSlice from "./Profile/ProfileUpdateSlice";
import OrderCreateSlice from "./OrderCreate/OrderCreateSlice";
import DetailCardSlice from "./DetailCard/DetailCardSlice";
import modalsSlice from "./Modals/Modals";
import BannerSlice from "./Banner/BannerSlice";
import ReportFeedbackSlice from "./Feedback/ReportFeedbackSlice";

const store = configureStore({
  reducer: {
    user: UserSlice,
    menu: MenuSlice,
    contacts: ContactsCardSlice,
    vacancies: VacancySlice,
    banners: BannerSlice,
    merch: MerchSlice,
    shopCart: ShopCartStateSlice,
    about: AboutSlice,
    profileUpdate: ProfileUpdateSlice,
    orderCreate: OrderCreateSlice,
    modals: modalsSlice,
    detailCard: DetailCardSlice,
    report: ReportFeedbackSlice,
  },
  preloadedState: {
    shopCart: loadStateFromLocalStorage(),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type TypedDispatch = typeof store.dispatch;

export default store;
