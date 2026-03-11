import { toast } from "react-toastify";
import { loginReduxConstant, systemReduxConstants } from "@/lib/constants";
import { encryptObj } from "@/lib/encryption/encryption";
import { loginServices } from "@/lib/services";
import {
  failureAction,
  removeItemFromLocalStorage,
  setItemTolocalStorage,
  successAction,
} from "@/lib/utils";

const { LOGIN_USER, REGISTER_USER, EMAIL_VERIFICATION } = loginReduxConstant;
const { SPINNER_ACTIVATE, SPINNER_DEACTIVATE } = systemReduxConstants;

export const loginUser = (body, funcExecuteOnSuccess) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, LOGIN_USER));
    loginServices
      .loginUser(body)
      .then((response) => {
        console.log(response);
        dispatch(successAction(LOGIN_USER, response));
        encryptObj("payload", response.user);
        funcExecuteOnSuccess();
      })
      .catch((error) => {
        console.log(error);
        dispatch(failureAction(LOGIN_USER, error));
        toast.error(error.message);
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, LOGIN_USER));
      });
  };
};

export const registerUser = (body) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, REGISTER_USER));
    loginServices
      .registerUser(body)
      .then((response) => {
        dispatch(successAction(REGISTER_USER, response));
        setItemTolocalStorage("userId", response.userId);
        toast.success("Created Successfully! Please check you mail");
      })
      .catch((error) => {
        dispatch(failureAction(REGISTER_USER, error));
        toast.error(error.message);
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, REGISTER_USER));
      });
  };
};

const emailVerification = (body, fuctExecuteOnsuccess) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, EMAIL_VERIFICATION));
    loginServices
      .emailVerification(body)
      .then(
        (response) => {
          dispatch(successAction(EMAIL_VERIFICATION, response));
          fuctExecuteOnsuccess();
        },
        (error) => {
          dispatch(failureAction(EMAIL_VERIFICATION, error));
        }
      )
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, EMAIL_VERIFICATION));
      });
  };
};

export const logout = () => {
  removeItemFromLocalStorage("payload");
  window.location.reload();
};

export const loginActions = {
  loginUser,
  registerUser,
  logout,
  emailVerification,
};
