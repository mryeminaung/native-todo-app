import { COLORS } from "@/constants/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface StatCardProps {
	count: number;
	title: string;
	color: string;
	iconName: string;
}

export default function StatCard({
	count,
	title,
	color,
	iconName,
}: StatCardProps) {
	return (
		<View style={[styles.container, { borderLeftColor: color }]}>
			<Ionicons
				style={[styles.appIcon, { backgroundColor: color }]}
				name={iconName}
				color="white"
				size={20}
			/>
			<View>
				<Text style={styles.title}>{count}</Text>
				<Text style={styles.subTitle}>{title}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		flexDirection: "row",
		padding: 20,
		marginTop: 20,
		borderLeftWidth: 3,
		borderRadius: 15,
		backgroundColor: COLORS.BACKGROUND,
	},
	title: {
		fontSize: 25,
		fontWeight: "900",
		color: COLORS.TEXT_PRIMARY,
	},
	subTitle: {
		color: COLORS.TEXT_SECONDARY,
	},
	appIcon: {
		textAlign: "center",
		verticalAlign: "middle",
		width: 40,
		height: 40,
		borderRadius: 50,
		marginRight: 15,
	},
});
