import { useMemo } from "react";

import { StyleSheet, View } from "react-native";
import { PaperSelect } from "react-native-paper-select";
import {
	PaperSelectProps,
	SelectedItem,
} from "react-native-paper-select/lib/typescript/interface/paperSelect.interface";
import { useLeoFreshTheme } from "../context";

export interface LeoFreshPickerWithSearchProps extends PaperSelectProps {
	setValue?: (item: SelectedItem) => void;
}

export function LeoFreshSelectorWSearch({
	arrayList,
	errorText,
	selectedArrayList,
	searchText,
	label,
	value,
	onSelection,
	hideSearchBox,
}: LeoFreshPickerWithSearchProps) {
	const { theme } = useLeoFreshTheme();

	// Memoize style objects to prevent re-creation on every render
	const textInputOutlineStyle = useMemo(
		() => ({
			borderRadius: 10,
			outlineColor: theme.colors.outlineVariant,
		}),
		[theme.colors.outlineVariant]
	);

	const textInputStyle = useMemo(() => ({ borderRadius: 10 }), []);

	const containerStyle = useMemo(
		() => ({
			borderColor: theme.colors.outline,
			borderRadius: 10,
		}),
		[theme.colors.outline]
	);

	return (
		<View style={styles.container}>
			<PaperSelect
				label={label}
				value={value}
				onSelection={onSelection}
				arrayList={arrayList}
				selectedArrayList={selectedArrayList}
				errorText={errorText}
				multiEnable={false}
				theme={theme}
				textInputMode="outlined"
				searchText={searchText}
				textInputOutlineStyle={textInputOutlineStyle}
				hideSearchBox={hideSearchBox}
				textInputStyle={textInputStyle}
				containerStyle={containerStyle}
				dialogCloseButtonText="close"
				dialogDoneButtonText="save"
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 12,
	},
});
