import { LeoFreshFieldForm, LeoFreshPickerFormField } from "@/components";
import { CreateTankReading, TankStockTaking } from "@/constants";
import { useCreateTankReading, useTankDetails } from "@/hooks/useTankQueries";
import { useCustomerTankStore } from "@/store/tank";
import { hideKeyboard } from "@/utils/keyboard";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
	KeyboardAvoidingView,
	ScrollView,
	StyleSheet,
	ToastAndroid,
	View,
} from "react-native";
import { Button, Text } from "react-native-paper";
import { z, ZodType } from "zod";
import { CurrentTime } from "./CurrentTime";

const water_tanks_schema: ZodType<CreateTankReading> = z.object({
	tank: z.string({
		error: "A tank name is required",
	}),
	reading_type: z.string({
		error: "The type of Reading you want to declare",
	}),
	number_of_tanks: z.number(),
	height: z.coerce
		.number({ error: "The tank water reading height in mm's" })
		.min(0),
	meter_reading: z.coerce.number({
		error: "The tank's water meter reading",
	}),
	opening_tank_reading: z.coerce.number({
		error: "Opening tank readings are needed",
	}),
	volume: z.number({ error: "volume is required" }),
});

export function Tank() {
	const { tank } = useCustomerTankStore();

	// Use TanStack Query hooks
	const { data: tankDetails, isLoading: tankDetailsLoading } = useTankDetails();
	const createTankReadingMutation = useCreateTankReading();

	const defaultValues: CreateTankReading = {
		opening_tank_reading: 0,
		number_of_tanks: tank?.length || 0,
		volume: 0,
		meter_reading: 0,
		reading_type: TankStockTaking["Stock Take"],
		tank: tank?.[0]?.tank || "",
		height: 0,
	};

	const {
		handleSubmit,
		control,
		setValue,
		watch,
		getValues,
		reset,
		formState: { errors },
	} = useForm<CreateTankReading>({
		resolver: zodResolver(water_tanks_schema),
		defaultValues,
	});

	const watchTank = watch("tank");
	const watchHeight = watch("height");

	// Calculate volume when height or tank changes
	useEffect(() => {
		if (!tankDetails || tankDetails.length === 0) return;

		const handleTankReadings = () => {
			const waterTank = getValues("tank");
			const height = getValues("height");

			if (!waterTank || !height) return;

			const retrTank = tankDetails.filter((f) => f.name === waterTank);

			if (retrTank.length === 0) return;

			const rsquare =
				(retrTank[0].diameter / 1000 / 2) * (retrTank[0].diameter / 1000 / 2);
			const volume = (Math.PI * rsquare * (height / 1000) * 1000).toFixed(2);
			setValue("volume", +volume);
		};

		handleTankReadings();
	}, [watchHeight, watchTank, tankDetails, getValues, setValue]);

	const handleTankStock = async (data: CreateTankReading) => {
		hideKeyboard();

		try {
			const result = await createTankReadingMutation.mutateAsync(data);

			if (result.data.name) {
				reset();
				ToastAndroid.show(
					"Tank Stock Reading added successfully",
					ToastAndroid.SHORT
				);
			}
		} catch (error) {
			ToastAndroid.show("Failed to create tank reading", ToastAndroid.SHORT);
			console.error("Tank reading error:", error);
		}
	};
	return (
		<ScrollView contentContainerStyle={styles.container}>
			<KeyboardAvoidingView style={styles.container}>
				<CurrentTime />
				<View style={styles.item}>
					<Text>Tank</Text>
					<LeoFreshFieldForm
						control={control}
						error={errors.tank}
						disabled={true}
						name="tank"
					/>
				</View>
				<View style={styles.item}>
					<Text>Reading Type</Text>
					<LeoFreshPickerFormField
						control={control}
						error={errors.reading_type}
						items={Object.values(TankStockTaking).map((v) => ({
							label: v,
							value: v,
						}))}
						name="reading_type"
					/>
				</View>
				<View style={styles.item}>
					<Text>Tank Height (mm)</Text>
					<LeoFreshFieldForm
						control={control}
						error={errors.height}
						name="height"
					/>
				</View>
				<View style={styles.item}>
					<Text>Volume (Ltrs)</Text>
					<LeoFreshFieldForm
						control={control}
						error={errors.volume}
						name="volume"
					/>
				</View>
				<View style={styles.item}>
					<Text>Meter Reading</Text>
					<LeoFreshFieldForm
						control={control}
						error={errors.meter_reading}
						name="meter_reading"
					/>
				</View>
				<View style={{ paddingBottom: 20 }}>
					<Button
						loading={createTankReadingMutation.isPending}
						onPress={handleSubmit(handleTankStock)}
						mode="contained"
					>
						Submit
					</Button>
				</View>
			</KeyboardAvoidingView>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		display: "flex",
		flexDirection: "column",
		rowGap: 15,
		padding: 8,
	},
	item: {
		paddingHorizontal: 10,
	},
});
