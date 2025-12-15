import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { OftenOrderedWith } from '../Menu/types';

export interface CartItem {
  id: string | number;
  quantity: number | string;
  image: string;
  price: string | number;
  title: string;
  slug: string;
  type?: string;
  ml: string | number;
  gram: string | number;
  often_orders: OftenOrderedWith[];
  change_sauce: number[];
  change_drink: number[];
  frontId: number;
  change: boolean;
}

export interface AppState {
  showShopCart: boolean;
  cartItems: CartItem[];
  recommendations: OftenOrderedWith[];
  totalPrice: number;
  bonusValue: number;
  totalLength: number;
}

const calculateTotalPrice = (cartItems: CartItem[]): number => {
  return cartItems.reduce((total, item) => {
    const quantity = Number(item.quantity);
    const price = Number(item.price);
    const itemTotal = quantity * price;
    return total + itemTotal;
  }, 0);
};

const calculateTotalLength = (cartItems: CartItem[]): number => {
  return cartItems.reduce((total, item) => {
    const quantity = Number(item.quantity);
    return total + quantity;
  }, 0);
};

export const loadStateFromLocalStorage = (): AppState => {
  try {
    const serializedState = localStorage.getItem('shopCart');
    if (serializedState === null) {
      return {
        showShopCart: false,
        cartItems: [],
        recommendations: [],
        totalPrice: 0,
        bonusValue: 0,
        totalLength: 0,
      };
    }
    const storedState = JSON.parse(serializedState);
    return {
      ...storedState,
      cartItems: storedState.cartItems || [],
      totalLength: storedState.count || 0,
      showModalNotItems: false
    };
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
    return {
      showShopCart: false,
      cartItems: [],
      recommendations: [],
      totalPrice: 0,
      bonusValue: 0,
      totalLength: 0,
    };
  }
};

export const saveStateToLocalStorage = (state: AppState) => {
  try {
    const serializedState = JSON.stringify({
      cartItems: state.cartItems,
      showShopCart: state.showShopCart,
      totalPrice: state.totalPrice,
      count: state.totalLength
    });
    localStorage.setItem('shopCart', serializedState);
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
};

const shopCartSlice = createSlice({
  name: 'shopCartSlice',
  initialState: loadStateFromLocalStorage(),
  reducers: {
    loadState: (state, action) => {
      return {
        ...action.payload,
        showShopCart: action.payload.showShopCart
      };
    },
    setBonusValue: (state, action: PayloadAction<number>) => {
      state.bonusValue = action.payload;
    },
    recommendationsShopCart: (state, action: PayloadAction<CartItem[]>) => {
      const oftenOrders: OftenOrderedWith[] = [];
      action.payload.map((item: CartItem) =>
        item.often_orders?.map((elem: OftenOrderedWith) => oftenOrders.push(elem))
      );

      action.payload.forEach((item) => {
        const index = oftenOrders.findIndex((elem) => String(elem.id) === String(item.id));
        if (index !== -1) {
          oftenOrders.splice(index, 1);
        }
      });
      const uniqueOrders = oftenOrders.filter((order, index, self) => {
        return index === self.findIndex((o) => o.id === order.id);
      });

      action.payload.forEach((item) => {
        const index = uniqueOrders.findIndex((elem) => String(elem.id) === String(item.id));
        if (index !== -1) {
          uniqueOrders.splice(index, 1);
        }
      });

      state.recommendations = uniqueOrders;
    },
    addToCart: (state, action) => {
      const { id } = action.payload;
      const existingItemIndex = state.cartItems.findIndex((item) => item.id === id);
      if (existingItemIndex === -1) {
        state.cartItems.push(action.payload);
        state.totalPrice = calculateTotalPrice(state.cartItems);
        state.totalLength = calculateTotalLength(state.cartItems);
        saveStateToLocalStorage(state);
      }
    },
    addToCartCombo: (state, action) => {
      state.cartItems.push(action.payload);
      state.totalPrice = calculateTotalPrice(state.cartItems);
      state.totalLength = calculateTotalLength(state.cartItems);
      saveStateToLocalStorage(state);
    },
    changeComboShopCart: (state, action) => {
      const { newItem, frontId } = action.payload;
      let indexSearchItem = -1;
      state.cartItems.map((item, index) => item.frontId === frontId && (indexSearchItem = index));
      indexSearchItem !== -1 && state.cartItems.splice(indexSearchItem, 1, newItem);
      state.totalPrice = calculateTotalPrice(state.cartItems);
      state.totalLength = calculateTotalLength(state.cartItems);
      saveStateToLocalStorage(state);
    },
    removeFromCart: (state, action: PayloadAction<number | string>) => {
      const itemIdToRemove = action.payload;
      state.cartItems = state.cartItems.filter((item, i) => Number(i) !== Number(itemIdToRemove));

      state.totalPrice = calculateTotalPrice(state.cartItems);
      state.totalLength = calculateTotalLength(state.cartItems);
      saveStateToLocalStorage(state);
    },
    updateCartItemQuantity: (
      state,
      action: PayloadAction<{
        id: string | number;
        quantity: number | string;
        slug: string | number;
      }>
    ) => {
      const { id, quantity } = action.payload;
      const itemIndex = state.cartItems.findIndex((item, index) => String(index) === String(id));

      if (itemIndex !== -1) {
        state.cartItems = state.cartItems.map((item, index) => {
          if (index === itemIndex) {
            return { ...item, quantity };
          }
          return item;
        });

        state.cartItems = state.cartItems.filter((item) => item.quantity !== 0);
        state.totalPrice = calculateTotalPrice(state.cartItems);
        state.totalLength = calculateTotalLength(state.cartItems);
        saveStateToLocalStorage(state);
      }
    },
    clearCart: (state) => {
      state.cartItems = [];
      saveStateToLocalStorage(state);
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  clearCart,
  updateCartItemQuantity,
  loadState,
  recommendationsShopCart,
  setBonusValue,
  addToCartCombo,
  changeComboShopCart,
} = shopCartSlice.actions;
export default shopCartSlice.reducer;
