import { LeoFreshMenuOptions } from "@/components";
import { appColors, DeliveryNoteList } from "@/constants";
import { useVehicleStore } from "@/store/vehicle";
import { formatToLocalCurrency, formatToLocalDate } from "@/utils/format";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, View } from "react-native";
import { Card, Chip, Icon, IconButton, Text } from "react-native-paper";
import { useCompileChipStyle, useCompileDeliveryNoteOptions } from "./hooks";

export function DeliveryNoteItem({
	item,
	index,
}: {
	item: DeliveryNoteList;
	index: number;
}) {
	const { backgroundColor, textStyle } = useCompileChipStyle({
		status: item.status,
	});
	const [visible, setVisible] = useState(false);
	const { vehicle } = useVehicleStore();
	const router = useRouter();

	// Animation state
	const fadeAnim = useRef(new Animated.Value(0)).current;
	const translateY = useRef(new Animated.Value(50)).current;

	useEffect(() => {
		Animated.parallel([
			Animated.timing(fadeAnim, {
				toValue: 1,
				duration: 500,
				delay: index * 100, // Staggered delay
				useNativeDriver: true,
			}),
			Animated.spring(translateY, {
				toValue: 0,
				damping: 15,
				mass: 1,
				stiffness: 100,
				delay: index * 100, // Staggered delay
				useNativeDriver: true,
			}),
		]).start();
	}, [fadeAnim, translateY, index]);

	const handleShowOptions = () => {
		setVisible((prev) => !prev);
	};
	const { options } = useCompileDeliveryNoteOptions({
		item,
		vehicle_no: vehicle?.number_plate ?? "NO NUMBER",
		hideMenuOption: async (visibility) => {
			await setVisible(visibility);
		},
	});

	const handleShow = () => {
		router.push(`/delivery_note/${item.name}`);
	};

	return (
		<Animated.View
			style={{
				opacity: fadeAnim,
				transform: [{ translateY }],
				paddingHorizontal: 4,
			}}
		>
			<Card
				onPressIn={handleShow}
				elevation={1}
				style={{
					borderRadius: 10,
					backgroundColor: appColors.colors.onPrimary,
					width: "100%",
					marginVertical: 5,
					boxShadow: "0 1 3 rgba(0, 0, 0, 0.1)",
				}}
			>
				<Card.Title
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
					}}
					title={item.customer}
					right={(props) => (
						<LeoFreshMenuOptions
							menuItems={options}
							visible={visible}
							closeMenu={() => setVisible((prev) => !prev)}
							Anchor={() => (
								<IconButton
									{...props}
									icon="dots-vertical"
									onPress={() => handleShowOptions()}
								/>
							)}
						/>
					)}
				/>
				<Card.Content
					style={{ display: "flex", flexDirection: "column", rowGap: 10 }}
				>
					<View
						style={{
							display: "flex",
							flexDirection: "row",
							justifyContent: "space-between",
							alignItems: "center",
							paddingHorizontal: 10,
						}}
					>
						<Text variant="bodyMedium">{item.name}</Text>
						<Text variant="bodyMedium">
							{item.total_qty > 1
								? `${item.total_qty} items`
								: `${item.total_qty} item`}
						</Text>
						<Text variant="bodyMedium">
							{formatToLocalCurrency(item.net_total ?? 0)}
						</Text>
					</View>
					<View
						style={{
							display: "flex",
							flexDirection: "row",
							justifyContent: "space-between",
							alignItems: "center",
							paddingHorizontal: 10,
						}}
					>
						<View
							style={{ flexDirection: "row", alignItems: "center", gap: 2 }}
						>
							<Icon size={12} source="calendar-clock" />
							<Text variant="bodySmall">
								{formatToLocalDate(item.modified)}
							</Text>
						</View>
						<Chip
							textStyle={textStyle}
							style={{ backgroundColor, borderRadius: 20 }}
						>
							{item.status}
						</Chip>
					</View>
				</Card.Content>
			</Card>
		</Animated.View>
	);
}
