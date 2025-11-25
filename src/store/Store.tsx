import { configureStore } from '@reduxjs/toolkit'
import { themeSlice } from './features/Theme'
import { sidebarSlice } from './features/sidebarSlice'
import { mainApi } from './API'

export const store = configureStore({
  reducer: {
    theme: themeSlice.reducer,
    sidebar: sidebarSlice.reducer,
    [mainApi.reducerPath]: mainApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(mainApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch