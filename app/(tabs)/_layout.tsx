import { COLORS } from "@/constants/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import React from "react";
export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarStyle: {
					backgroundColor: COLORS.BACKGROUND,
					height: 70,
					paddingTop: 10,
				},
			}}>
			<Tabs.Screen
				options={{
					title: "Todos",
					headerShown: false,
					tabBarIcon: ({ color, focused }) => (
						<MaterialCommunityIcons
							name="lightning-bolt-outline"
							size={24}
							color={color}
						/>
					),
				}}
				name="todos"></Tabs.Screen>
			<Tabs.Screen
				options={{
					title: "Settings",
					headerShown: false,
					tabBarIcon: ({ color, focused }) => (
						<Ionicons
							name={focused ? "settings" : "settings-sharp"}
							color={color}
							size={24}
						/>
					),
				}}
				name="settings"></Tabs.Screen>
		</Tabs>
	);
}
