import {
  checkOutSessionPostRequest,
  get,
  post,
} from "@/lib/serverCalls/serverCalls";

const getAllProducts = (params) => {
  return get("/product/getAllProducts", params);
};

const searchProducts = (search) => {
  return get("/product/search", { brand: search });
};

const newArrivalProducts = () => {
  return get("/product/newArrivals");
};

const getProductsByCategoryId = (id) => {
  return get(`/product/getProductsByCategoryId/${id}`);
};

const createCheckOutSession = (data) => {
  return post(`/payment/create-checkout-session`, data,null, "https://8b6e-103-169-64-206.ngrok-free.app");
};

export const productsServices = {
  getAllProducts,
  searchProducts,
  newArrivalProducts,
  getProductsByCategoryId,
  createCheckOutSession,
};
