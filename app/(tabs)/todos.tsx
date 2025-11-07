import TodoCard from "@/components/todo-card";
import TodoHeader from "@/components/todo-header";
import TodoInput from "@/components/todo-input";
import { COLORS } from "@/constants/Color";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import ProgressBar from "react-native-progress/Bar";
import { SafeAreaView } from "react-native-safe-area-context";
import uuid from "react-native-uuid";

interface TodoProps {
	id: string;
	title: string;
	isDone: boolean;
}

export default function todos() {
	const [todos, setTodos] = useState<TodoProps[]>([
		{
			id: uuid.v4().toString(),
			title: "Buy groceries and snacks",
			isDone: false,
		},
		{
			id: uuid.v4().toString(),
			title: "Finish React Native project",
			isDone: true,
		},
		{ id: uuid.v4().toString(), title: "Clean the workspace", isDone: false },
		{
			id: uuid.v4().toString(),
			title: "Prepare for tomorrow's meeting",
			isDone: true,
		},
		{
			id: uuid.v4().toString(),
			title: "Review pull requests on GitHub",
			isDone: false,
		},
		{ id: uuid.v4().toString(), title: "Go for an evening walk", isDone: true },
		{
			id: uuid.v4().toString(),
			title: "Reply to pending emails",
			isDone: false,
		},
		{
			id: uuid.v4().toString(),
			title: "Read a chapter of a book",
			isDone: false,
		},
		{ id: uuid.v4().toString(), title: "Backup project files", isDone: true },
	]);

	const [editingId, setEditingId] = useState<string | null>(null);

	const createTodo = (title: string) => {
		setTodos((preTodos) => [
			...preTodos,
			{ id: uuid.v4().toString(), title, isDone: false },
		]);
	};

	const updateTodo = (id: string, newTitle: string) => {
		setTodos((preTodos) =>
			preTodos.map((todo) =>
				todo.id === id ? { ...todo, title: newTitle } : todo,
			),
		);
	};

	const deleteTodo = (id: string) => {
		Alert.alert(
			"Delete Todo",
			"Are you sure you want to delete this",
			[
				{
					text: "Cancel",
					style: "cancel",
					onPress: () => console.log("Cancel Pressed"),
				},
				{
					text: "Delete",
					style: "destructive",
					onPress: () =>
						setTodos((preTodos) => preTodos.filter((todo) => todo.id !== id)),
				},
			],
			{ cancelable: true },
		);
	};

	const toggleIsDone = (id: string) => {
		setTodos((preTodos) =>
			preTodos.map((todo) =>
				todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
			),
		);
	};

	const completedTodos = todos.filter((todo) => todo.isDone).length;
	const totalTodos = todos.length;
	const [progress, setProgress] = useState(completedTodos / totalTodos);

	useEffect(() => {
		const ratio = totalTodos > 0 ? completedTodos / totalTodos : 0;
		setProgress(ratio);
	}, [completedTodos, totalTodos]);

	return (
		<SafeAreaView style={styles.container}>
			{/* todo header and progress bar */}
			<TodoHeader
				totalTodos={totalTodos}
				completedTodos={completedTodos}
			/>

			{/* progress bar for completed todos */}
			<View style={styles.progressBarContainer}>
				<ProgressBar
					progress={progress}
					width={null}
					height={10}
					color={COLORS.PROGRESS}
					unfilledColor={COLORS.CARD}
					style={styles.progressBar}
				/>
				<Text style={{ color: COLORS.PROGRESS, marginRight: 5 }}>
					{totalTodos ? (progress * 100).toFixed(1) : 0}%
				</Text>
			</View>

			{/* add new todo */}
			<TodoInput createTodo={createTodo} />

			{/* display todo cards */}
			<FlatList
				showsVerticalScrollIndicator={false}
				data={todos}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => (
					<TodoCard
						key={item.id}
						todo={item}
						toggleIsDone={toggleIsDone}
						updateTodo={updateTodo}
						deleteTodo={deleteTodo}
						editingId={editingId}
						setEditingId={setEditingId}
					/>
				)}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 23,
		paddingTop: 30,
		backgroundColor: COLORS.BACKGROUND,
	},
	progressBarContainer: {
		flexDirection: "row",
		columnGap: 15,
		alignItems: "center",
		marginBottom: 20,
	},
	progressBar: {
		borderColor: COLORS.CARD,
		flexGrow: 1,
		borderRadius: 50,
	},
});
