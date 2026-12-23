import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  // TODO: confirm auth contract with backend (bearer token vs httpOnly cookie).
  accessToken: string | null;
}

const initialState: AuthState = { accessToken: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken(state, action: PayloadAction<string | null>) {
      state.accessToken = action.payload;
    },
    clearSession(state) {
      state.accessToken = null;
    },
  },
});

export const { setAccessToken, clearSession } = authSlice.actions;
export default authSlice.reducer;