import { configureStore } from '@reduxjs/toolkit'
import blogReducer from '../features/blog/blogSlice.ts'

export const store = configureStore({
  reducer: {
    blog: blogReducer,
  },
})

// Types
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
