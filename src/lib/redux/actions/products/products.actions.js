import { homeReduxConstants, systemReduxConstants } from "@/lib/constants";
import { productsServices } from "@/lib/services";
import { failureAction, successAction } from "@/lib/utils";

const {
  SEARCH_PRODUCTS,
  HANDLE_CHECKOUT,
  GET_ALL_PRODUCTS,
  EMPTY_ALL_PRODUCTS,
  NEW_ARRIVAL_PRODUCTS,
  GET_PRODUCT_BY_CATEGORY_ID,
} = homeReduxConstants;
const { SPINNER_ACTIVATE, SPINNER_DEACTIVATE } = systemReduxConstants;

const getAllProducts = (params, functExecuteAfterSuccess) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, GET_ALL_PRODUCTS));
    productsServices
      .getAllProducts(params)
      .then((response) => {
        dispatch(successAction(GET_ALL_PRODUCTS, response));
        functExecuteAfterSuccess();
      })
      .catch((error) => {
        dispatch(failureAction(GET_ALL_PRODUCTS, error));
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, GET_ALL_PRODUCTS));
      });
  };
};

const searchProducts = (search) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, SEARCH_PRODUCTS));
    productsServices
      .searchProducts(search)
      .then((response) => {
        dispatch(successAction(SEARCH_PRODUCTS, response));
        functExecuteAfterSuccess();
      })
      .catch((error) => {
        dispatch(failureAction(SEARCH_PRODUCTS, error));
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, SEARCH_PRODUCTS));
      });
  };
};

const newArrivalProducts = () => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, NEW_ARRIVAL_PRODUCTS));
    productsServices
      .newArrivalProducts()
      .then((response) => {
        dispatch(successAction(NEW_ARRIVAL_PRODUCTS, response));
        functExecuteAfterSuccess();
      })
      .catch((error) => {
        dispatch(failureAction(NEW_ARRIVAL_PRODUCTS, error));
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, NEW_ARRIVAL_PRODUCTS));
      });
  };
};

const getProductsByCategoryId = (id) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, GET_PRODUCT_BY_CATEGORY_ID));
    productsServices
      .getProductsByCategoryId(id)
      .then((response) => {
        dispatch(successAction(GET_PRODUCT_BY_CATEGORY_ID, response));
        functExecuteAfterSuccess();
      })
      .catch((error) => {
        dispatch(failureAction(GET_PRODUCT_BY_CATEGORY_ID, error));
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, GET_PRODUCT_BY_CATEGORY_ID));
      });
  };
};

const createCheckOutSession = (data, functExecuteAfterSuccess) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, HANDLE_CHECKOUT));
    productsServices
      .createCheckOutSession(data)
      .then((response) => {
        dispatch(successAction(HANDLE_CHECKOUT, response.url));
        if (typeof window !== "undefined") {
          window.open(response.url);
        }
        functExecuteAfterSuccess();
      })
      .catch((error) => {
        dispatch(failureAction(HANDLE_CHECKOUT, error));
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, HANDLE_CHECKOUT));
      });
  };
};

const emptyProductsReducer = () => {
  return (dispatch) => {
    dispatch(successAction(EMPTY_ALL_PRODUCTS, []));
  };
};

export const productsActions = {
  getAllProducts,
  searchProducts,
  newArrivalProducts,
  emptyProductsReducer,
  getProductsByCategoryId,
  createCheckOutSession,
};
