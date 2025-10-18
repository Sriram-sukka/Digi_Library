import { configureStore } from '@reduxjs/toolkit'
import authSlice from './slices/authSlice'
import bookSlice from './slices/bookSlice'
import borrowSlice from './slices/borrowSlice'
import userSlice from './slices/userSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    book: bookSlice.reducer,
    borrow: borrowSlice.reducer,
    user: userSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})
