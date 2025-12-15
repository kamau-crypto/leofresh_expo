import { appColors } from "@/constants";
import { useRef, useState } from "react";
import { UseFormSetError } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { IconButton } from "react-native-paper";
import SignatureScreen, {
	SignatureViewRef,
} from "react-native-signature-canvas";

export type DeliveryNoteSignatureInputProps = {
	text?: string;
	signatureCallback: (signature: string) => void;
	setError?: UseFormSetError<any>;
	handleTouchStart: () => void;
	handleTouchEnd: () => void;
};

export function DeliveryNoteSignature({
	text,
	signatureCallback,
	setError,
	handleTouchStart,
	handleTouchEnd,
}: DeliveryNoteSignatureInputProps) {
	const [_signature, setSign] = useState<string>(() => text ?? "");
	const [colorText, setPenColor] = useState(appColors.colors.onBackground);
	const [isDrawing, setIsDrawing] = useState(false);
	const ref = useRef<SignatureViewRef | null>(null);

	const handleBegin = () => {
		if (!isDrawing) {
			setIsDrawing(true);
			handleTouchStart(); // Disable scroll when drawing starts
		}
	};

	const handleEnd = () => {
		if (isDrawing) {
			// Small delay to ensure the drawing gesture is complete
			setTimeout(() => {
				setIsDrawing(false);
				ref.current?.readSignature();
				handleTouchEnd(); // Re-enable scroll when drawing stops
			}, 100);
		}
	};

	const handleOK = (signature: string) => {
		// Check if signature is a valid data URI
		if (signature && signature.startsWith("data:image")) {
			setSign(signature);
			signatureCallback(signature);
			// Ensure scroll is re-enabled after save
			if (isDrawing) {
				setIsDrawing(false);
				handleTouchEnd();
			}
		} else {
			setError &&
				setError("signature", {
					type: "manual",
					message: "Invalid signature format",
				});
		}
	};

	const handleColorChange = () => {
		// Cycle through pen colors
		const colors = ["#000000", "#0000FF", "#FF0000", "#00AA00"];
		const currentIndex = colors.indexOf(colorText);
		const nextColor = colors[(currentIndex + 1) % colors.length];
		setPenColor(nextColor);
		ref.current?.changePenColor(nextColor);
	};

	const handleClear = () => {
		console.log("Clearing signature");
		ref.current?.clearSignature();
		setSign("");
		// Ensure scroll is enabled after clearing
		if (isDrawing) {
			setIsDrawing(false);
			handleTouchEnd();
		}
	};

	const handleEmpty = () => {
		console.log("Signature is empty");
		setSign("");
		setError &&
			setError("signature", {
				type: "manual",
				message: "Signature cannot be empty",
			});
	};

	// Function to handle Undo
	const handleUndo = () => {
		ref.current?.undo();
	};

	// Function to handle Redo
	const handleRedo = () => {
		ref.current?.redo();
	};

	return (
		<View style={canvas_styles.container}>
			<Text style={canvas_styles.textSign}>Sign Below</Text>
			<View style={canvas_styles.row}>
				<IconButton
					mode="contained-tonal"
					icon="undo-variant"
					rippleColor={appColors.colors.primary}
					iconColor={appColors.colors.onTertiary}
					style={[
						{
							marginLeft: 30,
							backgroundColor: appColors.colors.outline,
						},
					]}
					onPress={handleUndo}
				/>
				<IconButton
					mode="contained-tonal"
					icon="palette"
					iconColor={appColors.colors.onTertiary}
					rippleColor={appColors.colors.primary}
					style={{ backgroundColor: colorText }}
					onPress={handleColorChange}
				/>
				<IconButton
					mode="contained-tonal"
					icon="redo-variant"
					rippleColor={appColors.colors.error}
					iconColor={appColors.colors.onTertiary}
					style={{ marginRight: 30, backgroundColor: appColors.colors.error }}
					onPress={handleRedo}
				/>
				<IconButton
					mode="contained-tonal"
					icon="eraser"
					iconColor={appColors.colors.onTertiary}
					rippleColor={appColors.colors.primary}
					style={{ backgroundColor: appColors.colors.onSurface }}
					onPress={handleClear}
				/>
			</View>
			<View style={canvas_styles.signatureWrapper}>
				<SignatureScreen
					style={canvas_styles.signature}
					ref={ref}
					descriptionText=""
					clearText="Clear"
					autoClear={false}
					onOK={handleOK}
					onBegin={handleBegin}
					onEnd={handleEnd}
					backgroundColor={appColors.colors.primaryContainer}
					onEmpty={handleEmpty}
					penColor={colorText}
					confirmText="Save Signature"
					// webStyle={`
					//     .m-signature-pad {
					//         box-shadow: none;
					//         border: 2px solid ${appColors.colors.outline};
					//         border-radius: 8px;
					//         margin: 0;
					//     }
					//     .m-signature-pad--body {
					//         border: none;
					//     }
					//     .m-signature-pad--footer {
					//         display: flex;
					//         justify-content: center;
					//         margin-top: 8px;
					//     }
					//     .m-signature-pad--footer .button {
					//         background-color: ${appColors.colors.primary};
					//         color: white;
					//         border: none;
					//         padding: 8px 24px;
					//         border-radius: 8px;
					//         font-weight: 600;
					//     }
					//     .m-signature-pad--footer .button.clear {
					//         display: none;
					//     }
					// `}
				/>
			</View>
		</View>
	);
}

const canvas_styles = StyleSheet.create({
	container: {
		flex: 1,
		width: "100%",
		paddingHorizontal: 16,
		paddingVertical: 4,
	},
	row: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
		gap: 8,
		marginTop: 10,
		marginBottom: 16,
		borderBottomWidth: 1,
		borderBottomColor: "#f2f2f2",
		paddingBottom: 10,
	},
	textSign: {
		color: appColors.colors.primary,
		fontWeight: "bold",
		fontSize: 14,
		paddingVertical: 4,
	},
	signatureWrapper: {
		flex: 1,
		width: "100%",
		minHeight: 250,
		maxHeight: 250,
	},
	signature: {
		flex: 1,
		width: "100%",
	},
	text: {
		color: "#fff",
		fontWeight: "900",
	},
	textInput: {
		paddingVertical: 10,
		textAlign: "center",
	},
});
