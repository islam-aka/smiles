export const VITE_BASE_URL_WS = import.meta.env.VITE_BASE_URL_WS;
export const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;
export const VITE_BASE_URL_IMAGE = import.meta.env.VITE_BASE_URL_IMAGE;
export const VITE_BASE_REFRESH = import.meta.env.VITE_BASE_REFRESH;

export const TOKEN_REFRESH = '/token/refresh/';

export const ORDER_CANCELLATION = '/orders/';
export const GET_DETAIL_CARD = '/food';
export const GET_DETAIL_COMBO = '/combo-foods/';
export const DATA_FOOD_CATEGORY = '/categories/';

export const DATA_MAIN_CONTACTS_CARD = '/main/contacts/';
export const DATA_ABOUT_US = '/main/about-us/';
export const DATA_MAIN_VACANCIES = '/main/vacancies/';
export const DATA_MAIN_BANNERS = '/main/banners/';
export const MAIN_RESTAURANTS = '/main/restaurants/';
export const POST_REPORT = '/main/report/';
export const GET_CITIES = '/main/cities/';
export const GET_PRODUCTION_PROCESSES = '/main/production-processes/';
export const GET_SUGGESTION_CITIES = '/main/suggestion-cities/';
export const SEND_FRANCHISE_APPLICATION = '/main/send-franchise-application/';

export const SHOP_MERCH = '/shop/merch/';
export const POST_MERCH_CREATE = '/shop/make-payment/';
export const GET_ORDERS_MERCH = '/shop/orders/';
export const ORDER_SHOP_REPORT = '/shop/merch-report/';
export const GET_SHOP_REPORT_CHARACTERISTICS = '/shop/report-characteristics/';

export const USER_CHECK = '/users/check-user/';
export const GET_USER_BONUS = '/users/bonus/';
export const PATCH_USER_PHONE = '/users/phone/';
export const SIGNUP_USER = '/users/sign-up/';
export const SIGNIN_USER = '/users/sign-in/';
export const LOGOUT_USER = '/users/logout/';
export const POST_PROFILE_UPDATE = '/users/profile/';
export const GET_ADDRESS = '/users/delivery-address/';
export const ADDRESS_CREATE = '/users/delivery-address/';
export const REMOVE_ADDRESS = '/users/delivery-address/';
export const SEND_VERIFICATION = '/users/send-verification-code/';

export const POST_ORDER_CREATE = '/orders/make-payment/';
export const ORDER_FOOD_REPORT = '/orders/order-report/';
export const GET_FOOD_REPORT_CHARACTERISTICS = '/orders/report-characteristics/';
export const POST_DELIVERY_COST = '/orders/delivery-price/';
export const GET_ORDERS = '/orders/';
export const GET_ORDERS_HISTORY = '/orders/order-history/';

export const STORAGE_KEYS = {
  token: 'token',
  username: 'username',
  userIds: 'userIds',
  admin: 'admin',
  ordersAll: 'allOrders',
  ordersWaiting: 'waitingOrders',
  ordersInWork: 'inProccessOrders',
  userToken: 'userToken'
};
export const GET = 'get';
export const POST = 'post';
export const PATCH = 'patch';
export const DELETE = 'delete';
export const PUT = 'put';

export const ROUTES_PATH = {
  main: '/'
};

export const MONTHsRU = [
  'ЯНВАРЯ',
  'ФЕВРАЛЯ',
  'МАРТА',
  'АПРЕЛЯ',
  'МАЯ',
  'ИЮНЯ',
  'ИЮЛЯ',
  'АВГУСТА',
  'СЕНТЯБРЯ',
  'ОКТЯРБРЯ',
  'НОЯБРЯ',
  'ДЕКАБРЯ'
];

export const MONTHsKZ = [
  'Қаңтар',
  'Ақпан',
  'Наурыз',
  'Сәуір',
  'Мамыр',
  'Маусым',
  'Шілде',
  'Тамыз',
  'Қыркүйек',
  'Қазан',
  'Қараша',
  'Желтоқсан'
];

export const PAGE_SIZE_COLLECTOR = 20;
export const PAGE_SIZE_PROFILE = 9;
export const phoneRegexKG = new RegExp(/^\+\([0-9]{3}\)[0-9]{3}-[0-9]{2}-[0-9]{2}-[0-9]{2}/);
export const phoneRegexKZ = new RegExp(/^\+\(7\)[0-9]{3}-[0-9]{3}-[0-9]{4}/);
