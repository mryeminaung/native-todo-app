import { COLORS } from "@/constants/Color";
import { useTodoStore } from "@/stores/useTodoStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DangerZone() {
	const deleteAllTodo = useTodoStore((state) => state.deleteAllTodo);

	const resetApp = () => {
		Alert.alert(
			"Reset App",
			"⚠️ This will delete ALL your todos permanently. This action cannot be undone.",
			[
				{
					text: "Cancel",
					style: "cancel",
					onPress: () => console.log("Cancel Pressed"),
				},
				{
					text: "Delete All",
					style: "destructive",
					onPress: () => deleteAllTodo(),
				},
			],
			{ cancelable: true },
		);
	};

	return (
		<TouchableOpacity
			onPress={resetApp}
			style={styles.container}>
			<View style={{ flexDirection: "row", alignItems: "center" }}>
				<Ionicons
					style={[styles.appIcon, { borderRadius: 10, width: 35, height: 35 }]}
					name="trash"
					color="white"
					size={20}
				/>
				<Text style={{ fontSize: 16, color: COLORS.DELETE }}>Reset App</Text>
			</View>
			<Ionicons
				name="chevron-forward"
				color={COLORS.TEXT_SECONDARY}
				size={18}
			/>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: 20,
		justifyContent: "space-between",
	},
	appIcon: {
		backgroundColor: COLORS.DELETE,
		textAlign: "center",
		verticalAlign: "middle",
		marginRight: 15,
	},
});
