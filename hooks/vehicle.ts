import { VehicleListService } from "@/services";
import { useUserStore } from "@/store/user";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export const useListVehicles = () => {
	const { user } = useUserStore();

	const { data, isLoading } = useQuery({
		queryKey: [queryKeys.vehicles.LIST_VEHICLES, user?.email],
		queryFn: async () => {
			const vehicleService = new VehicleListService({ docType: "Vehicle" });
			return await vehicleService.listVehicles();
		},
		enabled: !!user?.email || !!user?.full_name,
	});
	return { data, isLoading };
};
