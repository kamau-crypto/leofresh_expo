import { useMemo } from "react";

export const useListVehicles = () => {
	// Memoize the vehicles array to prevent re-creation on every render
	const vehicles = useMemo(
		() => [
			{
				make: "ISUZU",
				number_plate: "KCD 090T",
			},
			{
				make: "ISUZU",
				number_plate: "KCD 091T",
			},
			{
				make: "ISUZU",
				number_plate: "KCD 092T",
			},
		],
		[] // Empty dependency array - vehicles list is static
	);

	return { vehicles };
};
