import DangerZone from "@/components/danger-zone";
import PreferenceCard from "@/components/preference-card";
import StatCard from "@/components/stat-card";
import { COLORS } from "@/constants/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
	return (
		<SafeAreaView style={styles.container}>
			<ScrollView showsVerticalScrollIndicator={false}>
				<View style={styles.settingHeader}>
					<Ionicons
						style={styles.appIcon}
						name="settings"
						color="white"
						size={24}
					/>
					<Text style={styles.title}>Settings</Text>
				</View>
				<View style={styles.wrapper}>
					<Text style={styles.subTitle}>Progress Stats</Text>
					<StatCard
						count={4}
						iconName="list"
						title="Total Todos"
						color={COLORS.ACCENT_BLUE}
					/>
					<StatCard
						count={2}
						iconName="checkmark-circle"
						title="Completed"
						color={COLORS.PROGRESS}
					/>
					<StatCard
						count={2}
						iconName="time-sharp"
						title="Active"
						color={COLORS.EDIT}
					/>
				</View>
				<View style={styles.wrapper}>
					<Text style={styles.subTitle}>Preferences</Text>
					<PreferenceCard
						title="Dark Mode"
						color={COLORS.ACCENT_BLUE}
						iconName="moon"
					/>
					<PreferenceCard
						title="Notifications"
						color={COLORS.EDIT}
						iconName="notifications"
					/>
					<PreferenceCard
						title="Auto Sync"
						color={COLORS.CHECKMARK}
						iconName="sync"
					/>
				</View>
				<View style={styles.wrapper}>
					<Text style={[styles.subTitle, { color: COLORS.DELETE }]}>
						Danger Zone
					</Text>
					<DangerZone />
				</View>
			</ScrollView>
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
	settingHeader: {
		flexDirection: "row",
		alignItems: "center",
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
		fontSize: 25,
		marginBottom: 3,
		fontWeight: "bold",
		color: "white",
	},
	subTitle: {
		fontSize: 18,
		color: "white",
		borderBottomColor: COLORS.TEXT_SECONDARY,
		borderBottomWidth: 0.2,
		paddingBottom: 10,
	},
	wrapper: {
		padding: 20,
		backgroundColor: COLORS.CARD,
		borderRadius: 20,
		marginBottom: 20,
	},
});
