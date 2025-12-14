import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  accessToken: localStorage.getItem("accessToken") || null,
  refreshToken: localStorage.getItem("refreshToken") || null,
  isCompanyLocked: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;

      // If companyIsActive is explicitly false, lock the company
      // Note: If property is missing (e.g. old backend), default to true/unlocked
      if (user.companyIsActive === false) {
        state.isCompanyLocked = true;
      } else {
        state.isCompanyLocked = false;
      }

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isCompanyLocked = false;
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    },
    setCompanyLocked: (state, action) => {
      state.isCompanyLocked = action.payload;
    },
    updateAccessToken(state, action) {
      state.accessToken = action.payload;
      localStorage.setItem("accessToken", action.payload);
    }
  },
});

export const { setCredentials, logout, setCompanyLocked } = authSlice.actions;
export default authSlice.reducer;
