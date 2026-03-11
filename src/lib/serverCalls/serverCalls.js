import axios from "axios";
import { getItemFromLocalStorage, getItemFromSessionStorage } from "../utils";

// Define the base URL for your backend API
const defaultBaseURL = process.env.NEXT_PUBLIC_API_URL;

// Function to create an axios instance with a specific base URL
const createAxiosInstance = (baseURL) => {
  return axios.create({
    baseURL: baseURL || defaultBaseURL,
  });
};
const buildHeaders = (params, token) => {
  return {
    ...(params && { params: params }),
    ...(token && { headers: { Authorization: `Bearer ${token}` } }),
  };
};

// Generic function to handle API requests
const handleRequest = async (request) => {
  try {
    const response = await request;
    // Check if the status code is in the range of successful responses
    if (response.status >= 200 && response.status < 300) {
      return response.data;
    } else {
      // Reject other status codes
      throw response.data;
    }
  } catch (error) {
    if (error.response) {
      // Request made and server responded with a status code outside the range of 2xx
      console.error("Response error:", error.response.data);
      throw error.response.data;
    } else if (error.request) {
      // Request made but no response received
      console.error("Request error:", error.request);
      throw { message: "No response received from server" };
    } else {
      // Something happened in setting up the request
      console.error("Error:", error.message);
      throw { message: error.message };
    }
  }
};

// Generic function to make HTTP GET requests
export const get = (url, params = {}, token = null, baseUrl = null) => {
  const instance = createAxiosInstance(baseUrl);
  const config = buildHeaders(params, token);
  return handleRequest(instance.get(url, config));
};

// Generic function to make HTTP POST requests
export const post = (url, data = {}, token = null, baseUrl = null) => {
  const instance = createAxiosInstance(baseUrl);
  const config = buildHeaders(null, token);
  return handleRequest(instance.post(url, data, config));
};

// Generic function to make HTTP PUT requests
export const put = (url, data = {}, token = null, baseUrl = null) => {
  const instance = createAxiosInstance(baseUrl);

  const config = buildHeaders(null, token);

  return handleRequest(instance.put(url, data, config));
};

// Generic function to make HTTP DELETE requests
export const remove = (url, token = null, baseURL = null) => {
  const instance = createAxiosInstance(baseUrl);

  const config = buildHeaders(null, token);

  return handleRequest(instance.delete(url, config));
};
