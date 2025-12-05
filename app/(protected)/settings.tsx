import { LeoFreshModalHeader } from "@/components";
import { AgentUser } from "@/screens/settings/AgentUser";
import { SettingsScreen } from "@/screens/settings/Settings";
import { useUserStore } from "@/store/user";
import React from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
	const { user } = useUserStore();
	return (
		<ScrollView>
			<SafeAreaView style={{ height: "100%", width: "100%" }}>
				<LeoFreshModalHeader heading="Settings" />
				{user && user.type === "Agent" ? <AgentUser /> : <SettingsScreen />}
			</SafeAreaView>
		</ScrollView>
	);
}
