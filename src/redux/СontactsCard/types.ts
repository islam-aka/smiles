export interface ContactType {
  id: number | string;
  address: string;
  city: string;
  end_time: string;
  location: string;
  phone_number: string;
  restaurant: string;
  restaurant_id: number;
  srid: string;
  start_time: string;
  time_zone: string;
}

export interface Restaurants {
  id: number;
  name: string;
  location: number[];
  srid: number;
  delivery_locations: DeliveryLocation[];
  destination_areas: number[][][];
  running_lines: any[];
  image: string;
  country_iso: string;
  working_hours: WorkingHoursType;
}

export interface WorkingHoursType {
  closing_time: string;
  delivery_end_time: string;
  delivery_start_time: string;
  opening_time: string;
  restaurant: number;
  around_the_clock: boolean;
  delivery_around_the_clock: boolean;
}
export interface DeliveryLocation {
  title: number;
  time: number;
  srid: number;
  location: Array<Array<Array<number>>>;
  delivery_price: string;
}

export interface ContactsInfo {
  contacts: ContactType[];
  loading: boolean;
  restaurants: Restaurants[];
  restaurantLocation: LocationType;
  addressState: addressState;
  messageStatus: number;
  cities: CitiesType[];
  address: AddressType[];
  onCloseRestaurant: CloseRestaurantType;
  deliveryError: boolean;
  mapHandlerChange: boolean;
  renderOrderCost: boolean;
}

export interface addressState {
  address_name: string;
  price: number;
  lat: number;
  lng: number;
  city: string;
}

export interface CloseRestaurantType {
  start_time: string;
  end_time: string;
  delivery_end_time: string;
  delivery_start_time: string;
  closeDelivery: boolean;
  closeRestaurant: boolean;
  startToClose: boolean;
  aroundTheClock: boolean;
  deliveryAroundTheClock: boolean;
  restaurantClosed: boolean;
}

export interface AddressType {
  id: number;
  address_name: string;
  location: Array<number>;
  city: string;
  is_favorite: boolean;
}

export interface LocationType {
  lat: number;
  lng: number;
}

export interface CitiesType {
  id: number;
  title: string;
}
