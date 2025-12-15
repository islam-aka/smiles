import axios from 'axios';
import { RequestFunc } from '../types/requestFunc';
import { refreshToken } from './helpers';
import { VITE_BASE_URL } from './constants';

export const requestFunc = async ({ url, body, type, auth }: RequestFunc) => {
  const storedUserString = localStorage.getItem('user');
  let user;
  const language = localStorage.getItem('i18nextLng');

  if (storedUserString !== null) {
    user = JSON.parse(storedUserString);
  }

  try {
    return await axios.request({
      method: type,
      baseURL: VITE_BASE_URL,
      url,
      headers: {
        Authorization: user?.token ? (auth ? `Bearer ${user?.token}` : '') : ''
      },
      params: {
        language: type === 'get' ? language : ''
      },
      data: body
    });
  } catch (error: any) {
    if (error.response.status === 401) {
      try {
        const res = await refreshToken({ url, axios, user, type });
        if (res.status >= 200 && res.status < 300) {
          return await axios.request({
            method: type,
            baseURL: VITE_BASE_URL,
            url,
            headers: {
              Authorization: `Bearer ${res.data.access}`,
              cookie: ''
            },
            params: {
              language: type === 'get' ? language : ''
            },
            data: body
          });
        }
        return res;
      } catch (err: any) {
        console.log('try to 401 ERROR:', err);
        localStorage.clear();
        return err;
      }
    } else {
      throw error;
    }
  }
};
