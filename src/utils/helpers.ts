import { OrderType, ProfileFilterQueryParamsType, merchStateType } from '@/redux/Profile/types';
import { POST, TOKEN_REFRESH, VITE_BASE_REFRESH } from './constants';

export const pagination = (dispatch: any, cb: any, currentPage: number) => {
  const queryParams = {
    currentPage
  };
  dispatch(cb(queryParams));
};

export const paginationScroll = async ({
  dispatch,
  setCurrentPage,
  getOrders,
  setIsActive,
  currentPage,
  setOrdersState,
  ordersState,
  setLoading,
  date,
  setNextPage
}: {
  dispatch: any;
  setCurrentPage: any;
  getOrders: any;
  setIsActive: any;
  currentPage: number;
  setOrdersState: any;
  setLoading: (loading: boolean) => void;
  ordersState: Record<number, OrderType[] | merchStateType[]>;
  date: ProfileFilterQueryParamsType | null;
  setNextPage: (bool: boolean) => void;
}) => {
  dispatch(setLoading(true));
  await dispatch(getOrders({ ...date, currentPage }))
    .unwrap()
    .then((res: any) => {
      const arr = JSON.stringify(res.data.results);
      const newArr = JSON.parse(arr);
      setNextPage(res.data.next !== null ? true : false);
      if (Object.keys(ordersState).length > 0) {
        const localArr = Object.keys(ordersState);
        const newArrOrders = Object.keys(newArr);
        localArr.length > 0 &&
          localArr.map((item: any) =>
            newArrOrders.map((elem) => {
              if (item === elem) {
                const combinedArray = [...ordersState[item], ...newArr[elem]];
                newArr[elem] = combinedArray;
              }
            })
          );
      }
      setOrdersState({ ...ordersState, ...newArr });
      setCurrentPage((prev: number) => prev + 1);
      dispatch(setLoading(false));
    })
    .finally(() => setIsActive(false));
  return 'end';
};

export const refreshToken = async ({ axios, user, type }: { url: string; axios: any; user: any; type: string }) => {
  const res = await axios
    .request({
      method: POST,
      baseURL: `${VITE_BASE_REFRESH}${TOKEN_REFRESH}`,
      data: {
        refresh: user?.rToken
      }
    })
    .catch((err: any) => {
      console.log(err);
      localStorage.clear();
    });
  const userObj = { ...user, token: res.data.access };
  localStorage.setItem('user', JSON.stringify(userObj));
  return await res;
};
