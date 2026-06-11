import DateTimePicker from "@expo/ui/community/datetime-picker";
import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { Text } from "react-native-paper";

type LeoFreshDatePickerProps = {
	label?: string;
	value: Date;
	onChange: (date: Date) => void;
	minimumDate?: Date;
	maximumDate?: Date;
	style?: StyleProp<ViewStyle>;
	locale?: string;
	testID?: string;
};

export function LeoFreshDatePicker({
	label,
	value,
	onChange,
	minimumDate,
	maximumDate,
	style,
	locale,
	testID,
}: LeoFreshDatePickerProps) {
	return (
		<View style={style}>
			{label ? <Text variant="titleMedium">{label}</Text> : null}
			<DateTimePicker
				testID={testID}
				value={value}
				mode="date"
				presentation="inline"
				locale={locale}
				minimumDate={minimumDate}
				maximumDate={maximumDate}
				onValueChange={(_, date) => onChange(date)}
			/>
		</View>
	);
}
