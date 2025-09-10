"use client";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store, persistor } from "@/redux"; // adjust import path if needed
import { PersistGate } from "redux-persist/integration/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
        <ToastContainer position="top-center" />
      </PersistGate>
    </Provider>
  );
}
// This component wraps your application with Redux and Toast providers.