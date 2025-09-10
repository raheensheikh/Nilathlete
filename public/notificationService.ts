import { getMessaging, getToken } from "firebase/messaging";
import { app } from "./firebase"; // Only import app
import { store } from "../src/redux";
import { setFcmToken } from "../src/redux/slices/userSlice";

export const requestFirebaseNotificationPermission = async (): Promise<string | null> => {
  try {
    const permission = await Notification.requestPermission();
    console.log("Notification permission:", permission);

    if (permission !== "granted") {
      console.warn("Notification permission not granted.");
      return null;
    }

    // Always initialize messaging HERE, never globally
    const messaging = getMessaging(app);
    const token = await getToken(messaging, {
      vapidKey: "BH4WbtzlDuJZkf6w5JjIuSn_PrL2xO2UhkqS1mJy9b6CNcFjVmJ3-rxLFwx3eljYD6PPbG5EyzBNMI-5ajy5n7Q",
    });

    console.log("FCM token:", token);
    store.dispatch(setFcmToken(token));
    return token;
  } catch (error) {
    console.error("An error occurred while retrieving token.", error);
    return null;
  }
};

