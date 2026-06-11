import React from "react";
import {
	Control,
	Controller,
	FieldError,
	FieldValues,
	Path,
	PathValue,
} from "react-hook-form";
import { Text, View } from "react-native";
import { PaperSelect } from "react-native-paper-select";
import { SelectedItem } from "react-native-paper-select/lib/typescript/interface/paperSelect.interface";
import { useLeoFreshTheme } from "../context";
import { LeoFreshPickerWithSearchProps } from "./LeoFreshSelectorWSearch";

export interface LeoFreshPickerFieldFormProps<
	T extends FieldValues,
> extends Omit<
	LeoFreshPickerWithSearchProps,
	"setSelectedValue" | "selectedValue" | "setValue" | "onSelection"
> {
	name: Path<T>;
	error: FieldError | undefined;
	control: Control<T, any>;
	placeholder?: string;
	defaultValue?: PathValue<T, Path<T>>;
	setValue: (name: Path<T>, value: PathValue<T, Path<T>>) => void;
}

export function LeoFreshPickerSearchFormField<T extends FieldValues>({
	control,
	name,
	error,
	defaultValue,
	arrayList,
	selectedArrayList,
	searchText,
	setValue,
	label,
}: LeoFreshPickerFieldFormProps<T>) {
	const { theme } = useLeoFreshTheme();
	return (
		<View
			style={{
				margin: "2%",
				padding: 2,
				borderRadius: 10,
			}}
		>
			<Controller
				defaultValue={defaultValue}
				control={control}
				render={({ field: { onChange, value } }) => (
					<PaperSelect
						label={value ? "" : (label ?? "Select Values")}
						value={value ?? ""}
						onSelection={(_value: SelectedItem) => {
							setValue(name, _value.selectedList[0]._id as any);
						}}
						arrayList={[...arrayList]}
						selectedArrayList={selectedArrayList}
						errorText={error?.message}
						multiEnable={false}
						theme={theme}
						textInputMode="outlined"
						searchText={searchText}
						textInputOutlineStyle={{
							borderRadius: 10,
							outlineColor: theme.colors.outlineVariant,
						}}
						textInputStyle={{ borderRadius: 10 }}
						containerStyle={{
							borderColor: theme.colors.outline,
							borderRadius: 10,
						}}
						dialogCloseButtonText="close"
						dialogDoneButtonText="save"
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
