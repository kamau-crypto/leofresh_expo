import { appColors } from "@/constants";
import { DatePickerDialog, Host } from "@expo/ui/jetpack-compose";
import { useState } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { Text, TextInput } from "react-native-paper";

type LeoFreshDatePickerProps = {
	label?: string;
	value?: Date;
	setValue?: (date: Date) => void;
	onChange: (date: Date) => void;
	toggleVisible?: boolean;
	setToggleVisible?: (visible: boolean) => void;
	minimumDate?: Date;
	maximumDate?: Date;
	style?: StyleProp<ViewStyle>;
};

export function LeoFreshDatePickerInput({
	value,
	label,
	onChange,
	minimumDate,
	maximumDate,
	style,
	toggleVisible,
	setValue,
	setToggleVisible,
}: LeoFreshDatePickerProps) {
	const [isVisible, setIsVisible] = useState<boolean>(toggleVisible || false);
	const [selectedDate, setSelectedDate] = useState<Date>(value || new Date());
	return (
		<>
			<TextInput
				theme={{
					roundness: 20,
					mode: "adaptive",
				}}
				mode="outlined"
				style={{
					width: "100%",
					backgroundColor: appColors.colors.onPrimary,
				}}
				label={label}
				right={<TextInput.Icon icon="calendar" size={24} />}
				value={selectedDate.toISOString().split("T")[0]}
				onPress={() => setIsVisible(true)}
			/>
			{isVisible && (
				<Host
					matchContents={{ vertical: true }}
					style={{
						width: "100%",
						backgroundColor: appColors.colors.onPrimary,
						...style,
					}}
				>
					{label ? <Text variant="titleMedium">{label}</Text> : null}
					<DatePickerDialog
						color={appColors.colors.onPrimary}
						onDismissRequest={() => {
							setIsVisible(false);
							setToggleVisible && setToggleVisible(false);
						}}
						initialDate={selectedDate.toISOString()}
						showVariantToggle={true}
						variant="picker"
						onDateSelected={(date) => {
							setSelectedDate(date);
							setValue && setValue(date);
							onChange(date);
							setIsVisible(false);
							setToggleVisible && setToggleVisible(false);
						}}
						confirmButtonLabel="OK"
						dismissButtonLabel="Cancel"
						selectableDates={{
							start: minimumDate ?? new Date(),
							end:
								maximumDate || new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // Default to one week from now
						}}
					/>
				</Host>
			)}
		</>
	);
}
