// store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import animeSearchReducer from "./animeSearchSlice";
import { useDispatch, useSelector } from "react-redux";

export const store = configureStore({
  reducer: {
    animeSearch: animeSearchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useStoreDispatch = useDispatch.withTypes<AppDispatch>();
export const useStoreSelector = useSelector.withTypes<RootState>();
