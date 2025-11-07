import { COLORS } from "@/constants/Color";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function TodoHeader({ totalTodos, completedTodos }: any) {
	return (
		<View style={styles.container}>
			<MaterialCommunityIcons
				style={styles.appIcon}
				name="lightning-bolt-outline"
				size={30}
				color="white"
			/>
			<View>
				<Text style={styles.title}>Today's Tasks 👀</Text>
				<Text style={styles.subTitle}>
					{completedTodos} of {totalTodos} completed
				</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		marginBottom: 20,
	},
	appIcon: {
		backgroundColor: COLORS.ACCENT_BLUE,
		textAlign: "center",
		verticalAlign: "middle",
		width: 50,
		height: 50,
		borderRadius: 15,
		marginRight: 15,
	},
	title: {
		fontSize: 22,
		marginBottom: 3,
		fontWeight: "bold",
		color: "white",
	},
	subTitle: {
		color: COLORS.TEXT_SECONDARY,
	},
});
