import CryptoJS from "crypto-js";
import {
  getItemFromLocalStorage,
  removeItemFromLocalStorage,
  setItemTolocalStorage,
} from "../utils";

export const encryptObj = (key, obj) => {
  const encryptedObj = CryptoJS.AES.encrypt(
    JSON.stringify(obj),
    process.env.SECRET_ENCRYPTION_KEY
  ).toString();
  setItemTolocalStorage(key, encryptedObj);
};

export const decryptObj = (encryptedString, key = "") => {
  try {
    if (encryptedString) {
      const bytes = CryptoJS.AES.decrypt(
        encryptedString,
        process.env.SECRET_ENCRYPTION_KEY
      );
      return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    } else {
      return {};
    }
  } catch (e) {
    removeItemFromLocalStorage(key);
    global.location.reload();
  }
};

export const getDecryptedPayload = () => {
  const encyptedPayload = getItemFromLocalStorage("payload") || "";
  return decryptObj(encyptedPayload, "payload");
};
