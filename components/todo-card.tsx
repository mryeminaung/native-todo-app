import { COLORS } from "@/constants/Color";
import { useTodoStore } from "@/stores/useTodoStore";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";

interface TodoCardProps {
	todo: {
		id: string;
		title: string;
		isDone: boolean;
	};
	removeTodo: (id: string) => void;
	editingId: string | null;
	setEditingId: (id: string | null) => void;
	toggleIsDone: (id: string) => void;
}

export default function TodoCard({
	todo,
	toggleIsDone,
	setEditingId,
	editingId,
	removeTodo,
}: TodoCardProps) {
	const updateTodo = useTodoStore((state) => state.updateTodo);
	const editMode = editingId === todo.id;
	const [title, setTitle] = useState(todo.title);

	return (
		<LinearGradient
			colors={[COLORS.CARD, "#32353eff"]}
			start={{ x: 0, y: 0 }}
			end={{ x: 1, y: 1 }}
			style={styles.todoContainer}>
			<Ionicons
				style={[
					styles.checkBox,
					{ backgroundColor: todo.isDone ? COLORS.CHECKMARK : "white" },
				]}
				onPress={() => toggleIsDone(todo.id)}
				name={todo.isDone ? "checkmark" : ""}
				size={20}
				color="white"
			/>
			<View style={{ flexShrink: 1 }}>
				{editMode ? (
					<TextInput
						style={styles.editInput}
						value={title}
						onChangeText={setTitle}
					/>
				) : (
					<Text
						style={[
							styles.todoTitle,
							{ textDecorationLine: todo.isDone ? "line-through" : "none" },
						]}>
						{todo.title}
					</Text>
				)}
				<View style={styles.actionBtns}>
					{editMode ? (
						<>
							<TouchableOpacity
								style={[styles.editBtn, { backgroundColor: COLORS.CHECKMARK }]}
								onPress={() => {
									updateTodo(todo.id, title);
									setEditingId(null);
								}}>
								<Ionicons
									name="checkmark"
									size={15}
									color="white"
								/>
								<Text style={{ color: "white", fontSize: 13 }}>Save</Text>
							</TouchableOpacity>
							<TouchableOpacity
								style={[styles.editBtn, { backgroundColor: COLORS.CARD }]}
								onPress={() => {
									setTitle(todo.title);
									setEditingId(null);
								}}>
								<Ionicons
									name="close"
									size={15}
									color="white"
								/>
								<Text style={{ color: "white", fontSize: 13 }}>Cancel</Text>
							</TouchableOpacity>
						</>
					) : (
						<>
							<TouchableOpacity
								onPress={() => setEditingId(editMode ? null : todo.id)}>
								<FontAwesome5
									style={[styles.actionIcon, { backgroundColor: COLORS.EDIT }]}
									name="pencil-alt"
									size={12}
									color="white"
								/>
							</TouchableOpacity>
							<TouchableOpacity onPress={() => removeTodo(todo.id)}>
								<Ionicons
									style={[
										styles.actionIcon,
										{ backgroundColor: COLORS.DELETE },
									]}
									name="trash"
									size={12}
									color="white"
								/>
							</TouchableOpacity>
						</>
					)}
				</View>
			</View>
		</LinearGradient>
	);
}

const styles = StyleSheet.create({
	todoContainer: {
		flexDirection: "row",
		paddingHorizontal: 20,
		paddingVertical: 20,
		borderRadius: 20,
		marginBottom: 20,
		backgroundColor: COLORS.CARD,
	},
	editInput: {
		borderWidth: 2,
		borderColor: COLORS.ACCENT_BLUE,
		padding: 10,
		borderRadius: 15,
		color: "white",
		backgroundColor: COLORS.INPUT,
	},
	editBtn: {
		padding: 8,
		borderRadius: 10,
		paddingHorizontal: 15,
		flexDirection: "row",
		columnGap: 8,
		alignItems: "center",
	},
	todoTitle: {
		color: COLORS.TEXT_SECONDARY,
		fontSize: 15,
		marginTop: 3,
	},
	actionBtns: {
		flexDirection: "row",
		columnGap: 10,
		marginTop: 15,
		justifyContent: "flex-start",
	},
	actionIcon: {
		width: 30,
		height: 30,
		verticalAlign: "middle",
		borderRadius: 50,
		textAlign: "center",
	},
	checkBox: {
		width: 30,
		height: 30,
		marginRight: 10,
		verticalAlign: "middle",
		borderRadius: 50,
		textAlign: "center",
	},
});
