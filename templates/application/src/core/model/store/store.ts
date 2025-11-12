import { combineReducers, configureStore, createSlice } from "@reduxjs/toolkit";

const dummySlice = createSlice({
  name: "dummy",
  initialState: {},
  reducers: {}
});

const rootReducer = combineReducers({
  dummy: dummySlice.reducer
});

const makeStore = () => {
  return configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

export default makeStore;
