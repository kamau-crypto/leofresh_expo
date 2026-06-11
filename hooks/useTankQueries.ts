import { CreateTankReading } from "@/constants";
import { Tanks } from "@/services/tank";
import { useProfileStore } from "@/store/profile";
import {
	useCustomerTankDetailsStore,
	useCustomerTankReadingStore,
	useCustomerTankStore,
} from "@/store/tank";
import { LeofreshError } from "@/utils/customError";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { mutationKeys, queryKeys } from "./queryKeys";

/**
 * Hook to fetch customer tanks
 * Automatically syncs with Zustand store for backward compatibility
 */
export function useCustomerTanks() {
	const { profile } = useProfileStore();
	const { setTank } = useCustomerTankStore();

	const query = useQuery({
		queryKey: [queryKeys.customer.TANKS, profile?.customer],
		queryFn: async () => {
			if (!profile?.customer) {
				throw LeofreshError.notify({
					message: "No customer profile available",
				});
			}
			const tankClass = new Tanks({ docType: "Tank" });
			return await tankClass.getTank({ tank_name: profile.customer });
		},
		enabled: !!profile?.customer,
		staleTime: 5 * 60 * 1000, // 5 minutes
		gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
	});

	// Sync with Zustand store for backward compatibility
	useEffect(() => {
		if (query.data) {
			setTank(query.data);
		}
	}, [query.data, setTank]);

	return query;
}

/**
 * Hook to fetch tank details
 * Automatically syncs with Zustand store for backward compatibility
 */
export function useTankDetails(tankName?: string) {
	const { tank } = useCustomerTankStore();
	const { setTankDetails } = useCustomerTankDetailsStore();
	const effectiveTankName = tankName || tank?.[0]?.tank;

	const query = useQuery({
		queryKey: [queryKeys.tank.DETAILS, effectiveTankName],
		queryFn: async () => {
			if (!effectiveTankName) {
				throw LeofreshError.notify({ message: "No tank name available" });
			}
			const tankClass = new Tanks({ docType: "Tank" });
			return await tankClass.getTankDetails({ tank_name: effectiveTankName });
		},
		enabled: !!effectiveTankName,
		staleTime: 5 * 60 * 1000, // 5 minutes
		gcTime: 10 * 60 * 1000,
	});

	// Sync with Zustand store for backward compatibility
	useEffect(() => {
		if (query.data) {
			setTankDetails(query.data);
		}
	}, [query.data, setTankDetails]);

	return query;
}

/**
 * Hook to fetch latest tank reading
 * Automatically syncs with Zustand store for backward compatibility
 */
export function useLatestTankReading(tankName?: string) {
	const { tank } = useCustomerTankStore();
	const { setTankReading, setIsLoading } = useCustomerTankReadingStore();
	const effectiveTankName = tankName || tank?.[0]?.tank;

	const query = useQuery({
		queryKey: [queryKeys.tank.LATEST_READING, effectiveTankName],
		queryFn: async () => {
			if (!effectiveTankName) {
				throw LeofreshError.notify({ message: "No tank  readings available" });
			}
			const tankClass = new Tanks({ docType: "Tank Reading" });
			return await tankClass.getLatestTankReading({ tank: effectiveTankName });
		},
		enabled: !!effectiveTankName,
		staleTime: 1 * 60 * 1000, // 1 minute (readings change frequently)
		gcTime: 5 * 60 * 1000,
	});

	// Sync with Zustand store for backward compatibility
	useEffect(() => {
		if (query.data) {
			setTankReading(query.data);
		}
		setIsLoading(query.isLoading);
	}, [query.data, query.isLoading, setTankReading, setIsLoading]);

	return query;
}

/**
 * Hook to create a new tank reading
 * Automatically invalidates related queries
 */
export function useCreateTankReading() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationKey: [mutationKeys.tank.CREATE_READING],
		mutationFn: async (data: CreateTankReading) => {
			const tankClass = new Tanks({ docType: "Tank Reading" });
			return await tankClass.createTankReading({ data });
		},
		onSuccess: (_, variables) => {
			// Invalidate and refetch tank readings
			queryClient.invalidateQueries({
				queryKey: [queryKeys.tank.LATEST_READING, variables.tank],
			});
			queryClient.invalidateQueries({
				queryKey: [queryKeys.tank.READINGS],
			});
		},
	});
}

/**
 * Combined hook for tank data - fetches all tank-related data
 * Use this in components that need complete tank information
 */
export function useTankData() {
	const tanksQuery = useCustomerTanks();
	const tankDetailsQuery = useTankDetails();
	const latestReadingQuery = useLatestTankReading();

	return {
		// Tanks
		tanks: tanksQuery.data,
		tanksLoading: tanksQuery.isLoading,
		tanksError: tanksQuery.error,
		refetchTanks: tanksQuery.refetch,

		// Tank Details
		tankDetails: tankDetailsQuery.data,
		tankDetailsLoading: tankDetailsQuery.isLoading,
		tankDetailsError: tankDetailsQuery.error,
		refetchTankDetails: tankDetailsQuery.refetch,

		// Latest Reading
		latestReading: latestReadingQuery.data,
		latestReadingLoading: latestReadingQuery.isLoading,
		latestReadingError: latestReadingQuery.error,
		refetchLatestReading: latestReadingQuery.refetch,

		// Combined states
		isLoading:
			tanksQuery.isLoading ||
			tankDetailsQuery.isLoading ||
			latestReadingQuery.isLoading,
		isError:
			tanksQuery.isError ||
			tankDetailsQuery.isError ||
			latestReadingQuery.isError,
		error:
			tanksQuery.error || tankDetailsQuery.error || latestReadingQuery.error,
	};
}
