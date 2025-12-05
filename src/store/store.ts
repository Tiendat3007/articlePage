import { configureStore } from "@reduxjs/toolkit"
import postReduce from "./slice/postSlice"
import userReduce from "./slice/useSlice"
import entriesReduce from "./slice/entries"
export const store =configureStore({
    reducer:{
        posts:postReduce,
        users:userReduce,
        entries:entriesReduce
    }
})

export type rootType=ReturnType<typeof store.getState>
export type appdispatch= typeof store.dispatch