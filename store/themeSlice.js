import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({
    name: 'theme',
    initialState: { mode: 'light' },
    reducers: { setMode: (s, a) => { s.mode = a.payload } }
});
export const { setMode } = slice.actions;
export default slice.reducer;
