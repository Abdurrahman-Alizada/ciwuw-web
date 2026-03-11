import { cartReduxConstants } from "@/lib/constants";
import { getItemFromLocalStorage, successReducerType } from "@/lib/utils";

const {
  GET_ALL_CART_ITEMS,
  REMOVE_CART_ITEM,
  UPDATE_CART_ITEM,
  ADD_ITEM_TO_CART,
  SELECTED_CART_ITEMS,
} = cartReduxConstants;

const localCartItem = getItemFromLocalStorage("cart");
const initialState = {
  cartItems: localCartItem ? JSON.parse(localCartItem) : [],
  selectedCartItems: [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case successReducerType(GET_ALL_CART_ITEMS):
    case successReducerType(REMOVE_CART_ITEM):
    case successReducerType(UPDATE_CART_ITEM):
    case successReducerType(ADD_ITEM_TO_CART):
      return {
        ...state,
        cartItems: action.payload,
      };
    case successReducerType(SELECTED_CART_ITEMS):
      console.log(action.payload);
      return {
        ...state,
        selectedCartItems: action.payload,
      };
    default:
      return state;
  }
};
