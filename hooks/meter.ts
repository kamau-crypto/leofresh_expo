import { CreateMeterReading } from "@/constants";
import { Meter } from "@/services/meter";
import { useMeterReadingStore } from "@/store/meter";
import { useCustomerTankStore } from "@/store/tank";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { mutationKeys, queryKeys } from "./queryKeys";

/**
 * Hook to fetch the latest meter reading for a tank
 * Automatically syncs with Zustand store for backward compatibility
 */
export function useLatestMeterReading(tankName?: string) {
	const { tank } = useCustomerTankStore();
	const { setMReading } = useMeterReadingStore();
	const effectiveTankName = tankName || tank?.[0]?.tank;

	const query = useQuery({
		queryKey: [queryKeys.meter.READINGS, effectiveTankName ?? "None"],
		queryFn: async () => {
			if (effectiveTankName) {
				const meter = new Meter({ docType: "Meter Reading" });
				const readings = await meter.retrive_meter_readings({
					tank_name: effectiveTankName,
				});
				return readings;
			}
			return [];
		},
		enabled: !!effectiveTankName,
		staleTime: 2 * 60 * 1000, // 2 minutes
		gcTime: 5 * 60 * 1000, // 5 minutes
	});

	// Sync with Zustand store for backward compatibility
	useEffect(() => {
		if (query.data) {
			const mr = query.data[0];
			setMReading(mr);
		}
	}, [query.data, setMReading]);

	return {
		...query,
		data: query.data || undefined,
	};
}

/**
 * Hook to create a new meter reading
 * Automatically invalidates related queries on success
 */
export function useCreateMeterReading() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationKey: [mutationKeys.meter.CREATE_READING],
		mutationFn: async (data: CreateMeterReading) => {
			const meter = new Meter({ docType: "Meter Reading" });
			return await meter.addMeterReadings({ data });
		},
		onSuccess: (response, variables) => {
			// Invalidate meter reading queries for the specific tank
			queryClient.invalidateQueries({
				queryKey: [queryKeys.meter.READINGS, variables.tank],
			});

			// Invalidate all meter readings
			queryClient.invalidateQueries({
				queryKey: [queryKeys.meter.READINGS],
			});
		},
	});
}

/**
 * Combined hook for meter data - fetches latest meter reading
 * Use this in components that need meter reading information
 */
export function useMeterData(tankName?: string) {
	const meterReadingQuery = useLatestMeterReading(tankName);

	return {
		// Meter Reading
		meterReading: meterReadingQuery.data,
		meterReadingLoading: meterReadingQuery.isLoading,
		meterReadingError: meterReadingQuery.error,
		refetchMeterReading: meterReadingQuery.refetch,

		// Combined states
		isLoading: meterReadingQuery.isLoading,
		isError: meterReadingQuery.isError,
		error: meterReadingQuery.error,
	};
}
