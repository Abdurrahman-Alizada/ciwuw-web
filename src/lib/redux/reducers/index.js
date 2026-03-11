import { cartReducer } from "./cart/cart.reducer";
import systemReducer from "./system/system.reducer";
import { loginReducer } from "./login/login.reducer";
import { productsReducer } from "./products/products.reducer";

export const allReducers = {
  cartReducer,
  loginReducer,
  systemReducer,
  productsReducer,
};
