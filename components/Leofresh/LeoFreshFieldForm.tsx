import React from "react";
import {
	Control,
	Controller,
	FieldError,
	FieldValues,
	Path,
	PathValue,
} from "react-hook-form";
import {
	type KeyboardTypeOptions,
	type StyleProp,
	Text,
	type TextStyle,
	View,
	type ViewStyle,
} from "react-native";
import type { TextInputProps } from "react-native-paper";
import { LeoFreshInput, type LeoFreshInputRef } from "./LeoFreshInput";

export interface LeoFreshFeldFormProps<T extends FieldValues> {
	labelText?: string;
	control: Control<T, any>;
	name: Path<T>;
	error: FieldError | undefined;
	valueAsNumber?: boolean;
	style?: StyleProp<TextStyle>;
	containerStyle?: StyleProp<ViewStyle>;
	right?: string;
	left?: string;
	dense?: boolean;
	keyBoardType?: KeyboardTypeOptions;
	multiline?: boolean;
	defaultValue?: PathValue<T, Path<T>>;
	disabled?: boolean;
	autoCapitalize?: TextInputProps["autoCapitalize"];
	autoCorrect?: TextInputProps["autoCorrect"];
	autoComplete?: TextInputProps["autoComplete"];
	textContentType?: TextInputProps["textContentType"];
	returnKeyType?: TextInputProps["returnKeyType"];
	onSubmitEditing?: TextInputProps["onSubmitEditing"];
	inputRef?: React.Ref<LeoFreshInputRef>;
}

export function LeoFreshFieldForm<T extends FieldValues>({
	control,
	labelText,
	style,
	containerStyle,
	name,
	keyBoardType,
	multiline,
	error,
	dense,
	defaultValue,
	disabled,
	...rest
}: LeoFreshFeldFormProps<T>) {
	return (
		<View style={[{ margin: "2%" }, containerStyle]}>
			<Controller
				control={control}
				defaultValue={defaultValue as PathValue<T, Path<T>>}
				render={({ field: { onChange, value } }) => (
					<LeoFreshInput
						keyBoardType={keyBoardType}
						style={style}
						multiline={multiline}
						disabled={disabled}
						label={labelText}
						dense={dense}
						onChangeText={onChange}
						value={String(value)}
						{...rest}
					/>
				)}
				name={name}
			/>
			{error && error.message && (
				<Text style={{ color: "red" }}>{error.message}</Text>
			)}
		</View>
	);
}
