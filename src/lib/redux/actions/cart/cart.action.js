import { cartReduxConstants } from "@/lib/constants";
import { setItemTolocalStorage, successAction } from "@/lib/utils";

const {
  GET_ALL_CART_ITEMS,
  REMOVE_CART_ITEM,
  UPDATE_CART_ITEM,
  ADD_ITEM_TO_CART,
  SELECTED_CART_ITEMS,
} = cartReduxConstants;

const addItemToCart = (item) => (dispatch, getState) => {
  const {
    cartReducer: { cartItems },
  } = getState();
  const cartItemExist = cartItems.some(
    (i) => i._id === item._id && i.size === item.size && i.color === item.color
  );

  let updatedCart = [];
  if (cartItemExist) {
    updatedCart = cartItems.map((i) => {
      return {
        ...i,
        ...(i._id === item._id && {
          quantity: i.quantity + item.quantity,
        }),
      };
    });
  } else {
    updatedCart = [...cartItems, item];
  }
  setItemTolocalStorage("cart", JSON.stringify(updatedCart));
  dispatch(successAction(ADD_ITEM_TO_CART, updatedCart));
};

const getAllCartItems = () => (dispatch) => {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  dispatch(successAction(GET_ALL_CART_ITEMS, cartItems));
};

const updateCartItems = (itemId, value) => (dispatch, getState) => {
  const {
    cartReducer: { cartItems },
  } = getState();
  const updatedCart = cartItems.map((item) =>
    item.uId === itemId ? { ...item, quantity: value } : item
  );
  setItemTolocalStorage("cart", JSON.stringify(updatedCart));
  dispatch(successAction(UPDATE_CART_ITEM, updatedCart));
};

const deleteCartItem =
  ({ uId }) =>
  (dispatch, getState) => {
    const {
      cartReducer: { cartItems },
    } = getState();
    const updatedCart = cartItems.filter((item) => item.uId !== uId);
    setItemTolocalStorage("cart", JSON.stringify(updatedCart));
    dispatch(successAction(REMOVE_CART_ITEM, updatedCart));
  };

const selectedCartItems = (items) => (dispatch) => {
  console.log(items,"items");
  dispatch(successAction(SELECTED_CART_ITEMS, items));
};

export const cartActions = {
  getAllCartItems,
  updateCartItems,
  deleteCartItem,
  addItemToCart,
  selectedCartItems,
};
