import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'user',
  initialState: { user: null, token: null },
  reducers: {
    setUser: (s, a) => { s.user = a.payload; },
    setToken: (s, a) => { s.token = a.payload; },
    logout: (s) => { s.user = null; s.token = null; }
  }
});

export const { setUser, setToken, logout } = slice.actions;
export default slice.reducer;
