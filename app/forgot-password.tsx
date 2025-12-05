import { LeoFreshModalHeader } from "@/components";
import { ForgotPassword } from "@/screens/ForgotPassword";
import React from "react";
import { KeyboardAvoidingView } from "react-native";

export default function forgotPassword() {
	return (
		<KeyboardAvoidingView>
			<LeoFreshModalHeader heading="Forgot Password" />
			<ForgotPassword />
		</KeyboardAvoidingView>
	);
}
