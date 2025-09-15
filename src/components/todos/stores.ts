import { create } from "zustand";
import { Todo } from "@/types";

type TodosState = {
  todos: Todo[];
  setTodos: (newTodos: Todo[]) => void;
};

export const useTodosStore = create<TodosState>((set) => ({
  todos: [],
  setTodos: (newTodos) => set(() => ({ todos: newTodos })),
}));
