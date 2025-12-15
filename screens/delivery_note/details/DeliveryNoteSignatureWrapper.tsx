import { appColors } from "@/constants";
import { Dispatch, SetStateAction, useCallback, useState } from "react";
import {
	FieldError,
	Merge,
	UseFormSetError,
	UseFormSetValue,
} from "react-hook-form";
import { Image, StyleSheet, View } from "react-native";
import { Icon, IconButton, Text } from "react-native-paper";
import { DeliveryNoteSignature } from "./DeliveryNoteSignature";

export function DeliveryNoteSignatureWrapper({
	status,
	signed,
	error,
	setError,
	setDisableScroll,
	setValue,
}: {
	status: string;
	signed: string | undefined;
	error: Merge<FieldError, undefined> | undefined;
	setError: UseFormSetError<any>;
	setValue: UseFormSetValue<any>;
	setDisableScroll: Dispatch<SetStateAction<boolean>>;
}) {
	const [signature, setSignature] = useState<string | undefined>(signed);

	const signatureCallback = useCallback((signature: string) => {
		setValue("signature", signature);
	}, []);

	const handleErase = useCallback(() => {
		setSignature(undefined);
	}, []);

	const handleTouchStart = () => {
		setDisableScroll((prev) => !prev);
	};

	const handleTouchEnd = () => {
		setDisableScroll((prev) => !prev);
	};

	if (status === "Draft" && !signature) {
		return (
			<View style={styles.image_container}>
				<DeliveryNoteSignature
					handleTouchEnd={handleTouchEnd}
					handleTouchStart={handleTouchStart}
					signatureCallback={signatureCallback}
					text={signature ?? ""}
					setError={setError}
				/>
				{error && <Text style={styles.error}>{error.message}</Text>}
			</View>
		);
	} else if (status === "Draft" && signature) {
		return (
			<View style={styles.image}>
				<IconButton
					icon="eraser"
					onPress={handleErase}
					style={styles.eraser}
					iconColor={appColors.colors.onError}
				/>
				<Image
					source={{ uri: signature }}
					resizeMode={"cover"}
					style={styles.image}
				/>
			</View>
		);
	} else {
		if (!signature) {
			return (
				<View style={styles.image_container}>
					<Text variant="bodyMedium" style={styles.info_message}>
						No Signature was marked against this delivery Note
					</Text>
					<Icon size={50} source="note-remove" color="gray" />
				</View>
			);
		}
		return <Image source={{ uri: signature }} style={styles.image} />;
	}
}

const styles = StyleSheet.create({
	image_container: {
		minWidth: 300,
		height: 150,
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		alignItems: "center",
	},
	image: {
		width: 300,
		height: 180,
		paddingBottom: 20,
	},
	info_message: {
		color: "gray",
		marginBottom: 10,
	},
	error: {
		color: "red",
		margin: 4,
	},
	eraser: {
		backgroundColor: appColors.colors.error,
		position: "absolute",
		right: 0,
		top: 0,
		zIndex: 1,
	},
});
