export const queryKeys = {
	// Tank-related queries
	tank: {
		ALL: "ALL_TANKS" as const,
		LISTS: "TANK_LISTS" as const,
		DETAILS: "TANK_DETAILS" as const,
		READINGS: "TANK_READINGS" as const,
		LATEST_READING: "TANK_LATEST_READING" as const,
	},

	// Customer-related queries
	customer: {
		ALL: "ALL_CUSTOMERS" as const,
		LISTS: "CUSTOMER_LISTS" as const,
		DETAILS: "CUSTOMER_DETAILS" as const,
		TANKS: "CUSTOMER_TANKS" as const,
	},

	suppliers: {
		ALL: "ALL_SUPPLIERS" as const,
		DETAILS: "SUPPLIER_DETAILS" as const,
	},

	// Profile-related queries
	profile: {
		ALL: "ALL_PROFILES" as const,
		CURRENT: "CURRENT_PROFILE" as const,
	},

	// User-related queries
	user: {
		ALL: "ALL_USERS" as const,
		CURRENT: "CURRENT_USER" as const,
	},

	// Stock-related queries
	stock: {
		ALL: "ALL_STOCK" as const,
		RECONCILIATION: "STOCK_RECONCILIATION" as const,
		MOVEMENTS: "STOCK_MOVEMENTS" as const,
	},
	deliveryNotes: {
		ALL: "ALL_DELIVERY_NOTES" as const,
		DETAILS: "DELIVERY_NOTE_DETAILS" as const,
		SUBMIT_DELIVERY_NOTE: "SUBMIT_DELIVERY_NOTE" as const,
	},

	// Meter-related queries
	meter: {
		ALL: "ALL_METERS" as const,
		READINGS: "METER_READINGS" as const,
	},
	warehouse: {
		SINGLE: "WAREHOUSE" as const,
		ALL: "ALL_WAREHOUSES" as const,
		STOCK_LEVELS: "WAREHOUSE_STOCK_LEVELS" as const,
	},

	products: {
		SALES: "SALES_PRODUCTS" as const,
		PURCHASE: "PURCHASE_PRODUCTS" as const,
	},
	expense: {
		ALL: "ALL_EXPENSES" as const,
		ACCOUNTS: "EXPENSE_ACCOUNTS" as const,
	},
	salesInvoice: {
		ALL: "ALL_SALES_INVOICES" as const,
		DETAILS: "SALES_INVOICE_DETAILS" as const,
		CREATE: "CREATE_SALES_INVOICE" as const,
	},
	orders: {
		PURCHASE_ORDERS: "PURCHASE_ORDERS" as const,
		MATERIAL_REQUESTS: "MATERIAL_REQUESTS" as const,
	},
	bank: {
		BANK_ACCOUNTS: "BANK_ACCOUNTS" as const,
	},
	account: {
		VAT_ACCOUNT: "VAT_ACCOUNT" as const,
	},
	vehicles: {
		LIST_VEHICLES: "LIST_VEHICLES" as const,
	},
	purchase_order: {
		PURCHASE_ORDER_DETAILS: "PURCHASE_ORDER_DETAILS" as const,
	},
	material_request: {
		MATERIAL_REQUEST_DETAILS: "MATERIAL_REQUEST_DETAILS" as const,
		DELIVERY_NOTE: "DELIVERY_NOTE" as const,
	},
} as const;

/**
 * Mutation keys for TanStack Query mutations
 * Organized by feature for consistency and type safety
 */
export const mutationKeys = {
	// Tank-related mutations
	tank: {
		CREATE_READING: "CREATE_TANK_READING" as const,
	},

	// Meter-related mutations
	meter: {
		CREATE_READING: "CREATE_METER_READING" as const,
	},

	// Stock-related mutations
	stock: {
		CREATE_TRANSFER: "CREATE_STOCK_TRANSFER" as const,
		CREATE_RECONCILIATION: "CREATE_STOCK_RECONCILIATION" as const,
	},
	bank: {
		CREATE_BANKING: "CREATE_BANKING" as const,
	},
} as const;

/**
 * Helper function to get all query keys for invalidation
 * Useful when profile/shop changes and all data needs to be refetched
 */
export const getAllQueryKeys = () => {
	return Object.values(queryKeys).flatMap((category) =>
		Object.values(category)
	);
};

/**
 * Helper function to invalidate all queries
 * Use this when the profile/shop changes to refetch all data
 *
 * Example usage:
 * ```ts
 * import { useQueryClient } from '@tanstack/react-query';
 * import { invalidateAllQueries } from '@/hooks/queryKeys';
 *
 * const queryClient = useQueryClient();
 * invalidateAllQueries(queryClient);
 * ```
 */
export const invalidateAllQueries = async (queryClient: any) => {
	await queryClient.invalidateQueries();
};
