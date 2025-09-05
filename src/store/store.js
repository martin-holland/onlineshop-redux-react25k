import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productSlice";

export default configureStore({
  reducer: {
    // this generates the first part of the state eg: state.products
    products: productsReducer,
  },
});
