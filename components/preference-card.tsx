import { COLORS } from "@/constants/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
	Animated,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";

interface PreferenceCardProps {
	iconName: string;
	color: string;
	title: string;
}

export default function PreferenceCard({
	iconName,
	color,
	title,
}: PreferenceCardProps) {
	const [isOn, setIsOn] = useState(true);
	const offsetX = new Animated.Value(isOn ? 20 : 5);

	const toggleSwitch = () => {
		Animated.timing(offsetX, {
			toValue: isOn ? 5 : 20,
			duration: 200,
			useNativeDriver: false,
		}).start();
		setIsOn(!isOn);
	};

	return (
		<View style={styles.preferContainer}>
			<View style={{ flexDirection: "row", alignItems: "center" }}>
				<Ionicons
					style={[
						styles.appIcon,
						{ backgroundColor: color, borderRadius: 10, width: 35, height: 35 },
					]}
					name={iconName}
					color="white"
					size={20}
				/>
				<Text style={styles.preferText}>{title}</Text>
			</View>
			<TouchableOpacity
				activeOpacity={0.8}
				onPress={toggleSwitch}
				style={[
					styles.container,
					{ backgroundColor: isOn ? color : "#374151" },
				]}>
				<Animated.View style={[styles.circle, { left: offsetX }]} />
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	appIcon: {
		backgroundColor: COLORS.ACCENT_BLUE,
		textAlign: "center",
		verticalAlign: "middle",
		width: 50,
		height: 50,
		borderRadius: 15,
		marginRight: 15,
	},
	preferContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		marginTop: 20,
	},
	preferText: {
		fontSize: 16,
		color: "white",
	},
	container: {
		width: 50,
		height: 30,
		borderRadius: 20,
		justifyContent: "center",
	},
	circle: {
		width: 26,
		height: 26,
		borderRadius: 50,
		backgroundColor: "#fff",
		position: "absolute",
	},
});
