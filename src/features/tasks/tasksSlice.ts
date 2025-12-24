import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Task = {
  id: string;
  date: string;
  time: string;
  description: string;
};

const loadTasksFromStorage = (): Task[] => {
  try {
    const stored = localStorage.getItem("task");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveTasksToStorage = (task: Task[]) => {
  try {
    localStorage.setItem("task", JSON.stringify(task));
  } catch (error) {
    alert(`Ошибка: ${error}`);
  }
};

const initialState = {
  tasks: loadTasksFromStorage(),
};

export const tasksSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, "id">>) => {
      const newTask: Task = {
        ...action.payload,
        id: crypto.randomUUID(),
      };
      state.tasks.push(newTask);
      saveTasksToStorage(state.tasks);
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const candidate = state.tasks.find(
        (task) => task.id === action.payload.id
      );
      if (candidate) {
        Object.assign(candidate, action.payload);
        saveTasksToStorage(state.tasks);
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      saveTasksToStorage(state.tasks);
    },
  },
});

export const { addTask, updateTask, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;
