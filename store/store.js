import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import themeReducer from './themeSlice';
import monumentsReducer from './monumentsSlice';

export const store = configureStore({
    reducer: {
        user: userReducer,
        theme: themeReducer,
        monuments: monumentsReducer,
    },
});
