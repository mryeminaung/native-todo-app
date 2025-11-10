import { COLORS } from "@/constants/Color";
import { useTodoStore } from "@/stores/useTodoStore";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

export default function TodoInput() {
	const createTodo = useTodoStore((state) => state.createTodo);
	const [title, setTitle] = useState<string>("");

	return (
		<View style={styles.inputContainer}>
			<TextInput
				style={styles.todoInput}
				value={title}
				onChangeText={setTitle}
				placeholder="What needs to be done?"
				placeholderTextColor={COLORS.TEXT_SECONDARY}
			/>
			<TouchableOpacity
				onPress={() => {
					createTodo(title);
					setTitle("");
				}}>
				<FontAwesome6
					style={styles.addIcon}
					name="plus"
					size={15}
					color={COLORS.TEXT_SECONDARY}
				/>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	inputContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 20,
	},
	addIcon: {
		padding: 20,
		borderRadius: 50,
		marginLeft: 10,
		backgroundColor: COLORS.INPUT,
	},
	todoInput: {
		flexGrow: 1,
		borderRadius: 20,
		borderWidth: 2,
		borderColor: "#484c5bff",
		backgroundColor: COLORS.INPUT,
		paddingHorizontal: 20,
		paddingVertical: 15,
		color: "white",
	},
});
