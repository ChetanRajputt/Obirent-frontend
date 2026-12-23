import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface LocationState {
  city: string | null; // null = all locations
}

const initialState: LocationState = { city: null };

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    setCity(state, action: PayloadAction<string | null>) {
      state.city = action.payload;
    },
  },
});

export const { setCity } = locationSlice.actions;
export default locationSlice.reducer;