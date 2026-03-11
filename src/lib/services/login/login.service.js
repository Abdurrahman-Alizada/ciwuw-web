import { post } from "@/lib/serverCalls/serverCalls";

const loginUser = (body) => {
  return post("/user/login", body);
};

const registerUser = (body) => {
  return post("/user/register", body);
};

const emailVerification = (body) => {
  return post("/user/emailVerification", body);
};

export const loginServices = {
  loginUser,
  registerUser,
  emailVerification,
};
