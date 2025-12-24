import { configureStore } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import tasksReducer from "../../features/tasks/tasksSlice";

export const store = configureStore({
  reducer: { tasksReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector = useSelector.withTypes<RootState>();
