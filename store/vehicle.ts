import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type VehicleStore = {
	vehicle: { number_plate: string; make: string } | undefined;
	updateVehicle: (vehicle: { number_plate: string; make: string }) => void;
};

const secureStorage = {
	getItem: async (name: string): Promise<string | null> => {
		return SecureStore.getItem(name);
	},
	setItem: async (name: string, value: string): Promise<void> => {
		return SecureStore.setItem(name, value);
	},
	removeItem: async (name: string): Promise<void> => {
		await SecureStore.deleteItemAsync(name);
		await SecureStore.deleteItemAsync("deliveryVehicle");
	},
};

export const useVehicleStore = create<VehicleStore>()(
	persist(
		(set, get) => ({
			vehicle: undefined,
			updateVehicle: (vehicle) =>
				set(() => ({
					vehicle,
				})),
		}),
		{
			name: "vehicle",
			storage: createJSONStorage(() => secureStorage),
		}
	)
);
