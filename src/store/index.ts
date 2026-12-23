import { configureStore } from "@reduxjs/toolkit";
import locationReducer from "@/features/location/locationSlice";
import { baseApi } from "./api/baseApi";

export const makeStore = () =>
  configureStore({
    reducer: {
      location: locationReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];