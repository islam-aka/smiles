import { createBrowserRouter } from 'react-router-dom';
import About from '@/pages/About/About';
import Contacts from '@/pages/Contacts/Contacts';
import Home from '@/pages/Home/Home';
import LegalInformation from '@/pages/LegalInformation/LegalInformation';
import Merch from '@/pages/Merch/Merch';
import PrivacyPolice from '@/pages/PrivacyPolice/PrivacyPolice';
import Vacancy from '@/pages/Vacancy/Vacancy';
import { App } from '@/app/App';
import FoodDetail from '@/pages/Home/FoodDetail';
import ComboDetail from '@/pages/Home/ComboDetail';
import OrderPage from '@/pages/Order/Order';
import ProfilePage from '@/pages/Profile/Profile';
import ChangeComboDetail from '@/pages/Home/ChangeComboDetail';
import PageNotFound from '@/layout/PageNotFound/PageNotFound';
import Franchise from '@/pages/Franchise/Franchise';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        path: '/',
        Component: Home,
        children: [
          {
            path: 'food/:id',
            Component: FoodDetail
          },
          {
            path: 'combo/:id',
            Component: ComboDetail
          },
          {
            path: 'combo-change/:id',
            Component: ChangeComboDetail
          }
        ]
      },
      {
        path: 'about',
        Component: About
      },
      {
        path: 'profile',
        Component: ProfilePage
      },
      {
        path: 'order-active',
        Component: ProfilePage
      },
      {
        path: 'order-history',
        Component: ProfilePage
      },
      {
        path: 'order-merch',
        Component: ProfilePage
      },
      {
        path: 'api/v1/food/order-payment-response',
        Component: ProfilePage
      },
      {
        path: 'legal_information',
        Component: LegalInformation
      },
      {
        path: 'order',
        Component: OrderPage
      },
      {
        path: 'order_merch',
        Component: OrderPage
      },
      {
        path: 'vacancy',
        Component: Vacancy
      },
      {
        path: 'merch',
        Component: Merch
      },
      {
        path: 'contacts',
        Component: Contacts
      },
      {
        path: 'privacy',
        Component: PrivacyPolice
      },
      {
        path: 'privacy',
        Component: PrivacyPolice
      },
      {
        path: 'franchise',
        Component: Franchise
      },
      {
        path: '*',
        Component: PageNotFound
      }
    ]
  }
]);
