import {
	DeliveryNoteService,
	MaterialRequest,
	PurchaseOrder,
} from "@/services";
import { useProfileStore } from "@/store/profile";
import { useUserStore } from "@/store/user";
import { LeofreshError } from "@/utils/customError";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export function useGetMaterialRequestDetail({ name }: { name: string }) {
	const { user } = useUserStore();
	const { profile } = useProfileStore();

	const { isLoading, data } = useQuery({
		queryKey: [
			queryKeys.material_request.MATERIAL_REQUEST_DETAILS,
			name,
			user?.full_name,
			profile?.customer,
		],
		queryFn: async () => {
			const materialRequest = new MaterialRequest({
				docType: "Material Request",
			});
			const data = await materialRequest.retrieveMaterialRequest({
				material_req: name,
			});
			return data;
		},
		enabled: !!name && name.length > 0,
	});

	return { isLoading, data };
}

export function useGetAssociatedDeliveryNote({ name }: { name: string }) {
	const { user } = useUserStore();
	const { profile } = useProfileStore();

	const { isLoading, data, error } = useQuery({
		queryKey: [
			queryKeys.material_request.DELIVERY_NOTE,
			name,
			user?.full_name,
			profile?.customer,
		],
		queryFn: async () => {
			try {
				const deliveryNote = new DeliveryNoteService({
					docType: "Delivery Note",
				});
				const result = await deliveryNote.deliveryNoteLinkedMaterialRequest({
					name,
				});
				return result ?? []; // Return empty array if result is undefined
			} catch (error) {
				LeofreshError.notify({
					message: "Failed to fetch associated Delivery Notes.",
				});
				return []; // Return empty array on error
			}
		},
		enabled: !!name && name.length > 0,
	});

	return { isLoading, data: data ?? [], error };
}

export function useGetPurchaaseOrderDetails({ name }: { name: string }) {
	const { user } = useUserStore();
	const { profile } = useProfileStore();
	const { isLoading, data } = useQuery({
		queryKey: [
			queryKeys.purchase_order.PURCHASE_ORDER_DETAILS,
			name,
			user?.full_name,
			profile?.customer,
		],
		queryFn: async () => {
			const purchaseOrder = new PurchaseOrder({ docType: "Purchase Order" });
			return await purchaseOrder.retrievePurchaseOrder({ name });
		},
		enabled: !!name && name.length > 0,
	});

	return { isLoading, data };
}
