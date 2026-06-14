import { LeoFreshModalHeader } from "@/components";
import { ForgotPassword } from "@/screens/ForgotPassword";
import { useNavigation } from "expo-router/react-navigation";
import React from "react";
import { KeyboardAvoidingView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function forgotPassword() {
	const insets = useSafeAreaInsets();
	const top = useNavigation();

	return (
		<KeyboardAvoidingView
			style={{
				flex: 1,
				paddingTop: insets.top,
				overflow: "hidden",
			}}
		>
			<LeoFreshModalHeader heading="Forgot Password" />
			<ForgotPassword />
		</KeyboardAvoidingView>
	);
}
