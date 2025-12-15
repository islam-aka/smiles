import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface MerchType {
  id: number | string;
  title: string;
  title_kz: string;
  description: string;
  description_kz: string;
  image: string;
  image_kz: string;
  price: number | string;
  sex: number;
  sex_kz: string | number;
  material: string;
  material_kz: string | null;
  size: string | number;
  size_kz: string | number;
  product_images: unknown[];
  quantity: number | string;
}
export interface MerchTypeBasket {
  id: string | number;
  quantity: number | string;
  image: string;
  price: string | number;
  title: string;
  slug: string;
}

export interface MerchState {
  loading: boolean;
  merchBasket: MerchTypeBasket[];
  checkMerchBasket: boolean;
  totalPriceMerch: number;
  totalLength: number;
}
export interface OrdersMerch {
  id: number;
  date: string;
  order_items: MerchType[];
  total_price: string;
  is_merch: boolean;
}
const calculateTotalPriceMerch = (merchBasket: MerchTypeBasket[]): number => {
  return merchBasket.reduce((total, item) => {
    const quantity = Number(item.quantity);
    const price = Number(item.price);
    const itemTotal = quantity * price;
    return total + itemTotal;
  }, 0);
};

const calculateTotalLength = (merchItem: MerchTypeBasket[]): number => {
  return merchItem.reduce((total, item) => {
    const quantity = Number(item.quantity);
    return total + quantity;
  }, 0);
};

export const loadStateFromLocalStorageMerch = (): MerchState => {
  try {
    const serializedState = localStorage.getItem('shopCartMerch');
    if (serializedState === null) {
      return {
        loading: false,
        merchBasket: [],
        checkMerchBasket: false,
        totalPriceMerch: 0,
        totalLength: 0
      };
    }
    const storedState = JSON.parse(serializedState);
    const updatedmerchItem = storedState.merchBasket.map((item: any) => {
      return {
        ...item
      };
    });
    return {
      ...storedState,
      merchBasket: updatedmerchItem,
      totalLength: storedState.totalLength
    };
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
    return {
      loading: false,
      merchBasket: [],
      checkMerchBasket: false,
      totalPriceMerch: 0,
      totalLength: 0
    };
  }
};

export const saveStateToLocalStorageMerch = (state: MerchState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('shopCartMerch', serializedState);
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
};

const merchSlice = createSlice({
  name: 'shopCartMerchSlice',
  initialState: loadStateFromLocalStorageMerch(),
  reducers: {
    loadStateMerch: (state, action) => {
      return {
        ...action.payload,
        checkMerchBasket: action.payload.checkMerchBasket
      };
    },
    addToCartMerch: (state, action: PayloadAction<MerchTypeBasket>) => {
      const { id, image, price, title, quantity, slug } = action.payload;

      const existingItemIndex = state.merchBasket.findIndex((item) => item.id === id);
      if (existingItemIndex === -1) {
        state.merchBasket.push({ id, quantity, image, price, title, slug });
      }

      state.totalPriceMerch = calculateTotalPriceMerch(state.merchBasket);
      state.totalLength = calculateTotalLength(state.merchBasket);
      saveStateToLocalStorageMerch(state);
    },
    removeFromCartMerch: (state, action) => {
      const itemIdToRemove = action.payload;
      state.merchBasket = state.merchBasket.filter((item, index) => String(index) !== itemIdToRemove);

      state.merchBasket = state.merchBasket.filter((item) => item.quantity !== 0);

      state.totalPriceMerch = calculateTotalPriceMerch(state.merchBasket);
      state.totalLength = calculateTotalLength(state.merchBasket);
      saveStateToLocalStorageMerch(state);
    },
    updateMerchItemQuantity: (state, action: PayloadAction<{ id: string | number; quantity: number | string }>) => {
      const { id, quantity } = action.payload;

      const itemIndex = state.merchBasket.findIndex((item, index) => String(index) === String(id));

      if (itemIndex !== -1) {
        state.merchBasket = state.merchBasket.map((item, index) => {
          if (index === itemIndex) {
            return { ...item, quantity };
          }
          return item;
        });

        state.merchBasket = state.merchBasket.filter((item) => item.quantity !== 0);
        state.totalPriceMerch = calculateTotalPriceMerch(state.merchBasket);
        state.totalLength = calculateTotalLength(state.merchBasket);
        saveStateToLocalStorageMerch(state);
      }
    },
    clearCartMerch: (state) => {
      state.merchBasket = [];
      saveStateToLocalStorageMerch(state);
    }
  }
});

export const {
  addToCartMerch,
  removeFromCartMerch,
  clearCartMerch,
  updateMerchItemQuantity,
  loadStateMerch
} = merchSlice.actions;
export default merchSlice.reducer;
