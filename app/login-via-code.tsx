import { LeoFreshModalHeader } from "@/components";
import React from "react";
import { KeyboardAvoidingView } from "react-native";

export default function loginViaCode() {
	return (
		<KeyboardAvoidingView>
			<LeoFreshModalHeader heading="Login With Code" />
		</KeyboardAvoidingView>
	);
}
