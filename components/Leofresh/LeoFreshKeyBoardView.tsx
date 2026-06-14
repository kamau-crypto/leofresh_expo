import { useHeaderHeight } from "expo-router/react-navigation";
import { ReactNode } from "react";
import { KeyboardAvoidingView, StyleProp, ViewStyle } from "react-native";

export function LeoFreshKeyBoardView({
	children,
	style,
}: {
	children: ReactNode;
	style?: StyleProp<ViewStyle>;
}) {
	const top = useHeaderHeight();
	return (
		<KeyboardAvoidingView
			behavior="height"
			keyboardVerticalOffset={0}
			style={{ ...(style as object), flex: 1 }}
		>
			{children}
		</KeyboardAvoidingView>
	);
}
