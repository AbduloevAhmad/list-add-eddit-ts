import { configureStore } from "@reduxjs/toolkit";
import tableUsers from './tableUser/tableUser'

export const store = configureStore({
    reducer:{users:tableUsers}
})

export type RootState = ReturnType<typeof store.getState>;
export type useAppDispatch = typeof store.dispatch;