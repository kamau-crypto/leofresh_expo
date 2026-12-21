import * as Updates from "expo-updates";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { Button, Surface, Text, useTheme } from "react-native-paper";

function EnabledUpdatePrompt() {
	const {
		availableUpdate,
		downloadProgress,
		isDownloading,
		isUpdateAvailable,
		isUpdatePending,
	} = Updates.useUpdates();
	const theme = useTheme();
	const [dismissedUpdateId, setDismissedUpdateId] = useState<string | null>(
		null
	);
	const [isFetching, setIsFetching] = useState(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const updateKey = availableUpdate?.updateId ?? null;

	useEffect(() => {
		setErrorMessage(null);
		setIsFetching(false);
	}, [updateKey]);

	if (!isUpdateAvailable && !isUpdatePending) {
		return null;
	}

	if (updateKey && dismissedUpdateId === updateKey) {
		return null;
	}

	const isBusy = isDownloading || isFetching;
	const handleUpdate = async () => {
		if (isBusy) {
			return;
		}

		try {
			setErrorMessage(null);
			setIsFetching(true);

			if (!isUpdatePending) {
				await Updates.fetchUpdateAsync();
			}

			await Updates.reloadAsync();
		} catch (error) {
			setIsFetching(false);
			setErrorMessage(
				error instanceof Error ? error.message : "Could not apply update."
			);
		}
	};

	const title = isUpdatePending
		? "Update ready"
		: isBusy
			? "Downloading update"
			: "Update available";
	const message = errorMessage
		? `Update failed: ${errorMessage}`
		: isUpdatePending
			? "Restart the app to use the new version."
			: isBusy
				? downloadProgress !== undefined
					? `Downloading update… ${Math.round(downloadProgress * 100)}%`
					: "Downloading update…"
				: "A new version is ready to download.";
	const actionLabel = isUpdatePending
		? "Restart now"
		: isBusy
			? "Downloading…"
			: "Update now";

	return (
		<Surface
			elevation={4}
			style={[styles.container, { backgroundColor: theme.colors.surface }]}
		>
			<View style={styles.copy}>
				<Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
					{title}
				</Text>
				<Text
					variant="bodySmall"
					style={{ color: theme.colors.onSurfaceVariant }}
				>
					{message}
				</Text>
			</View>
			<View style={styles.actions}>
				<Button
					compact
					onPress={() => setDismissedUpdateId(updateKey)}
					textColor={theme.colors.onSurfaceVariant}
				>
					Later
				</Button>
				<Button
					mode="contained"
					onPress={handleUpdate}
					loading={isBusy}
					disabled={isBusy}
				>
					{actionLabel}
				</Button>
			</View>
		</Surface>
	);
}

export function UpdatePrompt() {
	if (Platform.OS === "web" || __DEV__ || !Updates.isEnabled) {
		return null;
	}

	return <EnabledUpdatePrompt />;
}

const styles = StyleSheet.create({
	container: {
		position: "absolute",
		left: 16,
		right: 16,
		bottom: 24,
		zIndex: 1000,
		elevation: 6,
		borderRadius: 12,
		paddingHorizontal: 16,
		paddingVertical: 12,
		gap: 8,
	},
	copy: {
		gap: 2,
	},
	actions: {
		flexDirection: "row",
		justifyContent: "flex-end",
		alignItems: "center",
		gap: 8,
	},
});
