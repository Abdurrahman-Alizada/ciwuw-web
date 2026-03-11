import { post } from "@/lib/serverCalls/serverCalls";

const contactUs = (body) => {
  return post("/contactUs/submit", body);
};

export const contactUsServices = {
  contactUs,
};
