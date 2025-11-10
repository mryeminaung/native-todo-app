import TodoCard from "@/components/todo-card";
import TodoHeader from "@/components/todo-header";
import TodoInput from "@/components/todo-input";
import { COLORS } from "@/constants/Color";
import { useTodoStore } from "@/stores/useTodoStore";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import ProgressBar from "react-native-progress/Bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function todos() {
	const todos = useTodoStore((state) => state.todos);
	const deleteTodo = useTodoStore((state) => state.deleteTodo);
	const toggleIsDone = useTodoStore((state) => state.toggleIsDone);
	const [editingId, setEditingId] = useState<string | null>(null);

	const removeTodo = (id: string) => {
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
					onPress: () => deleteTodo(id),
				},
			],
			{ cancelable: true },
		);
	};

	const getRatio = (): number => {
		return totalTodos > 0 || Number.isNaN(totalTodos)
			? completedTodos / totalTodos
			: 0;
	};

	const completedTodos = todos.filter((todo) => todo.isDone).length;
	const totalTodos = todos.length;
	const [progress, setProgress] = useState(getRatio());

	useEffect(() => {
		setProgress(getRatio());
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
			<TodoInput />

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
						removeTodo={removeTodo}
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
