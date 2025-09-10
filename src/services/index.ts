// import axios, { Method, AxiosRequestConfig, AxiosResponse } from "axios";
// import { store } from "../redux/index";
// import { setLogout } from "../redux/slices/userSlice";
// import { toast } from "react-toastify";

// export interface ApiHelperResponse<T = any> {
//   response: AxiosResponse<T> | null;
//   error: string | null;
// }

// export const apiHelper = async <T = any>(
//   method: Method,
//   endPoint: string,
//   customHeaders: Record<string, string> = {},
//   body: any = null,
//   customConfig: AxiosRequestConfig = {}
// ): Promise<ApiHelperResponse<T>> => {
//   // 1. Get token from Redux (fallback to localStorage)
//   let token = "";
//   try {
//     token = store.getState().user.token;
//     if (!token) {
//       token = localStorage.getItem("token") || "";
//     }
//   } catch (e) {
//     token = localStorage.getItem("token") || "";
//   }

//   // 2. Build headers
//   const headers: Record<string, string> = {
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     ...customHeaders,
//   };

//   // Only set Content-Type to application/json if NOT sending FormData
//   let dataToSend: any = undefined;
//   if (body) {
//     if (body instanceof FormData) {
//       dataToSend = body;
//       // Don't set Content-Type, Axios will handle it for FormData
//     } else {
//       dataToSend = JSON.stringify(body);
//       headers["Content-Type"] = "application/json";
//     }
//   }

//   // 3. Build config
//   const config: AxiosRequestConfig = {
//     method,
//     maxBodyLength: Infinity,
//     url: `https://server1.appsstaging.com/3559/nilathlete/public/api/${endPoint}`,
//     headers,
//     data: dataToSend,
//     ...customConfig,
//   };

//   try {
//     const response = await axios.request<T>(config);
//     return { error: null, response };
//   } catch (error: any) {
//     if (error?.response?.status === 401) {
//       store.dispatch(setLogout());
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       toast.error("Session expired, please login again.");
//     }
//     return {
//       error:
//         error?.response?.data?.message ||
//         error?.message ||
//         "Something went wrong.",
//       response: null,
//     };
//   }
// };

import axios, { Method, AxiosRequestConfig, AxiosResponse } from "axios";
import { store } from "../redux/index";
import { setLogout } from "../redux/slices/userSlice";
import { toast } from "react-toastify";

export interface ApiHelperResponse<T = any> {
  response: AxiosResponse<T> | null;
  error: string | null;
}

let isForceLoggedOut = false;

export const apiHelper = async <T = any>(
  method: Method,
  endPoint: string,
  customHeaders: Record<string, string> = {},
  body: any = null,
  customConfig: AxiosRequestConfig = {}
): Promise<ApiHelperResponse<T>> => {
  let token = "";
  try {
    token = store.getState().user.token;
    if (!token) {
      token = localStorage.getItem("token") || "";
    }
  } catch (e) {
    token = localStorage.getItem("token") || "";
  }

  // 2. Build headers
  const headers: Record<string, string> = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };

  // Only set Content-Type to application/json if NOT sending FormData
  let dataToSend: any = undefined;
  if (body) {
    if (body instanceof FormData) {
      dataToSend = body;
    } else {
      dataToSend = JSON.stringify(body);
      headers["Content-Type"] = "application/json";
    }
  }

  // 3. Build config
  const config: AxiosRequestConfig = {
    method,
    maxBodyLength: Infinity,
    url: `https://server1.appsstaging.com/3559/nilathlete/public/api/${endPoint}`,
    headers,
    data: dataToSend,
    ...customConfig,
  };

  try {
    const response = await axios.request<T>(config);
    return { error: null, response };
  } catch (error: any) {
    if (error?.response?.status === 401 && !isForceLoggedOut) {
      isForceLoggedOut = true; // ✅ block duplicates

      store.dispatch(setLogout());
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      toast.dismiss(); // clear any existing toasts
      toast.error("Session expired, please login again.");

      // Optional: force redirect
      if (typeof window !== "undefined") {
        window.location.href = "/auth/login";
      }
    }

    return {
      error:
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong.",
      response: null,
    };
  }
};
