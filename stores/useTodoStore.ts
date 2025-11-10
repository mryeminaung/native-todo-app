import uuid from "react-native-uuid";
import { create } from "zustand";

type Todo = {
	id: string;
	title: string;
	isDone: boolean;
};

type todoStoreProps = {
	todos: Todo[];
	createTodo: (title: string) => void;
	updateTodo: (id: string, newTitle: string) => void;
	deleteTodo: (id: string) => void;
	toggleIsDone: (id: string) => void;
	deleteAllTodo: () => void;
};

export const useTodoStore = create<todoStoreProps>((set) => ({
	todos: [],
	createTodo: (title) =>
		set((state) => ({
			todos: [
				...state.todos,
				{ id: uuid.v4().toString(), title, isDone: false },
			],
		})),
	updateTodo: (id, newTitle) =>
		set((state) => ({
			todos: state.todos.map((todo) =>
				todo.id === id ? { ...todo, title: newTitle } : todo,
			),
		})),
	deleteTodo: (id) =>
		set((state) => ({
			todos: state.todos.filter((todo) => todo.id !== id),
		})),
	toggleIsDone: (id) =>
		set((state) => ({
			todos: state.todos.map((todo) =>
				todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
			),
		})),
	deleteAllTodo: () => set(() => ({ todos: [] })),
}));
