import { contactUsServices } from "@/lib/services";
import { failureAction, successAction } from "@/lib/utils";
import { contactUsReduxConstants, systemReduxConstants } from "@/lib/constants";
import { toast } from "react-toastify";

const { CONTACT_US } = contactUsReduxConstants;
const { SPINNER_ACTIVATE, SPINNER_DEACTIVATE } = systemReduxConstants;

const contactUs = (body, funcExecuteOnSuccess) => {
  return (dispatch) => {
    dispatch(successAction(SPINNER_ACTIVATE, CONTACT_US));
    contactUsServices
      .contactUs(body)
      .then((response) => {
        dispatch(successAction(CONTACT_US, response));
        funcExecuteOnSuccess && funcExecuteOnSuccess();
        toast.success("Sucessfully submitted!")
      })
      .catch((error) => {
        dispatch(failureAction(CONTACT_US, error));
        toast.error(error.message);
      })
      .finally(() => {
        dispatch(successAction(SPINNER_DEACTIVATE, CONTACT_US));
      });
  };
};

export const contactUsActions = {
  contactUs,
};
