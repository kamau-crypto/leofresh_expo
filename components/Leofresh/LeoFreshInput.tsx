import React, { useState } from "react";
import { KeyboardTypeOptions, StyleProp, TextStyle } from "react-native";
import { TextInput, type TextInputProps } from "react-native-paper";
import { useLeoFreshTheme } from "../context";

export interface LeoFreshInputRef {
	focus: () => void;
}

interface LeoFreshInputProps {
	left?: string;
	label?: string;
	value?: string;
	onChangeText: (text: string) => void;
	mode?: "flat" | "outlined";
	style?: StyleProp<TextStyle>;
	right?: string;
	defaultValue?: string;
	dense?: boolean;
	keyBoardType?: KeyboardTypeOptions;
	multiline?: boolean;
	disabled?: boolean;
	autoCapitalize?: TextInputProps["autoCapitalize"];
	autoCorrect?: TextInputProps["autoCorrect"];
	autoComplete?: TextInputProps["autoComplete"];
	textContentType?: TextInputProps["textContentType"];
	returnKeyType?: TextInputProps["returnKeyType"];
	onSubmitEditing?: TextInputProps["onSubmitEditing"];
	inputRef?: React.Ref<LeoFreshInputRef>;
}

export function LeoFreshInput({
	style,
	value,
	onChangeText,
	label,
	mode = "outlined",
	left,
	right,
	defaultValue,
	keyBoardType,
	dense = false,
	multiline = false,
	disabled = false,
	autoCapitalize,
	autoCorrect,
	autoComplete,
	textContentType,
	returnKeyType,
	onSubmitEditing,
	inputRef,
}: LeoFreshInputProps) {
	const [isSecure, setIsSecure] = useState<boolean>(() =>
		right ? true : false
	);
	const { theme } = useLeoFreshTheme();

	const handleEndIconPress = () => {
		setIsSecure((prev) => !prev);
	};
	return (
		<TextInput
			ref={inputRef as React.Ref<any>}
			theme={{
				roundness: 20,
				mode: "adaptive",
			}}
			style={{
				backgroundColor: theme.colors.background,
				fontWeight: "700",
				...(style as object),
			}}
			left={left ? <TextInput.Icon icon={left} /> : null}
			mode={mode}
			label={label}
			dense={dense}
			disabled={disabled}
			value={value}
			defaultValue={defaultValue}
			keyboardType={keyBoardType}
			secureTextEntry={isSecure}
			multiline={multiline}
			onChangeText={onChangeText}
			autoCapitalize={autoCapitalize}
			autoCorrect={autoCorrect}
			autoComplete={autoComplete}
			textContentType={textContentType}
			returnKeyType={returnKeyType}
			onSubmitEditing={onSubmitEditing}
			right={
				right ? (
					<TextInput.Icon
						icon={right === "eye" ? (isSecure ? "eye" : "eye-off") : right}
						onPress={handleEndIconPress}
					/>
				) : null
			}
		/>
	);
}
