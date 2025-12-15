import { useEffect, useState } from 'react';
import { setNotification, setStateWS } from '@/redux/Profile/ProfileUpdateSlice';
import { getOrders } from '@/redux/Profile/action';
import { OrderType } from '@/redux/Profile/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { VITE_BASE_URL_WS } from '@/utils/constants';

const WSActiveOrder = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.user);
  const [ordersState, setOrdersState] = useState<Record<number, OrderType[]>>({});
  const [orderKeys, setOrderKeys] = useState<Array<string>>([]);
  const { WSConnect } = useAppSelector((state) => state.profileUpdate);
  const [sockets, setSockets] = useState<WebSocket[]>([]);

  useEffect(() => {
    setOrderKeys(Object.keys(ordersState));
  }, [ordersState]);

  const start = () => {
    dispatch(getOrders({ currentPage: 1 }))
      .unwrap()
      .then((res: any) => setOrdersState(res.data.results));
  };

  useEffect(() => {
    orderKeys.length > 0 &&
      orderKeys.map((item: any) =>
        ordersState[item].map((elem: any) => {
          openWS(elem.id);
        })
      );
  }, [orderKeys]);

  const openWS = (orderId: number) => {
    const socket = new WebSocket(
      `${VITE_BASE_URL_WS}/order-status/chat/${orderId}/?token=${user.token}`
    );

    socket.onopen = () => {
      console.log('WebSocket connection established. onopen');
    };

    socket.onmessage = (event) => {
      console.log('Received WebSocket message:', JSON.parse(event.data));
      dispatch(setNotification({ ...JSON.parse(event.data) }));
      dispatch(setStateWS({ ...JSON.parse(event.data) }));
    };

    socket.onerror = (err) => {
      console.log(err, 'error');
    };

    socket.onclose = () => {
      console.log('WebSocket connection closed.');
    };

    setSockets((prevSockets) => [...prevSockets, socket]);
  };

  useEffect(() => {
    if (WSConnect) {
      sockets.forEach((socket) => {
        socket.close();
      });
      setSockets([]);
    }
  }, [WSConnect]);

  useEffect(() => {
    // const user = JSON.parse(localStorage.getItem('user') || '');
    !!user.token && start();
  }, []);

  return null;
};

export default WSActiveOrder;
