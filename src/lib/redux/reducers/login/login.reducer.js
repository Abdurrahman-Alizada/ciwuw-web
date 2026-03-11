import { loginReduxConstant } from "@/lib/constants";
import { getDecryptedPayload } from "@/lib/encryption/encryption";
import { successReducerType } from "@/lib/utils";

const { LOGIN_USER, LOGOUT_USER } = loginReduxConstant;

const initialState = {
  user: getDecryptedPayload() || {},
  isAuthenticated: !!getDecryptedPayload(),
};

export const loginReducer = (state = initialState, action) => {
  switch (action.type) {
    case successReducerType(LOGIN_USER):
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
      };
    case successReducerType(LOGOUT_USER):
      return {
        ...state,
        user: "",
        isAuthenticated: false,
      };

    default:
      return state;
  }
};
