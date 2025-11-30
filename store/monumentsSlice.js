import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({
    name: 'monuments',
    initialState: { list: [], loading: false },
    reducers: {
        setList: (s, a) => { s.list = a.payload },
        setLoading: (s, a) => { s.loading = a.payload }
    }
});
export const { setList, setLoading } = slice.actions;
export default slice.reducer;
