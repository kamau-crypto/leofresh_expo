import type { DeliveryNoteList } from "@/constants";
import { useUpdateDeliveryNote } from "@/hooks/delivery.note";
import { useUserStore } from "@/store/user";
import { renderHook } from "@testing-library/react-native";
import {
	useCompileChipStyle,
	useCompileDeliveryNoteOptions,
} from "../list/hooks";

// Mock dependencies
jest.mock("@/hooks/delivery.note");
jest.mock("@/store/user");
jest.mock("@/constants/theme", () => ({
	appColors: {
		colors: {
			chipWarning: "#856404",
			chipWarningBackground: "#FFF3CD",
			chipError: "#721C24",
			chipErrorBackground: "#F8D7DA",
			chipInfo: "#004085",
			chipInfoBackground: "#D1ECF1",
			chipSuccess: "#155724",
			chipSuccessBackground: "#D4EDDA",
			chipDefault: "#383D41",
			chipDefaultBackground: "#D6D8DB",
			primary: "#6200EE",
			primaryContainer: "#BB86FC",
		},
	},
}));

describe("useCompileChipStyle Hook", () => {
	it("should return warning style for Draft status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Draft" })
		);

		expect(result.current.backgroundColor).toBe("#FFF3CD");
		expect(result.current.textStyle.color).toBe("#856404");
		expect(result.current.textStyle.fontWeight).toBe("bold");
	});

	it("should return info style for 'To Bill' status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "To Bill" })
		);

		expect(result.current.backgroundColor).toBe("#D1ECF1");
		expect(result.current.textStyle.color).toBe("#004085");
	});

	it("should return success style for Completed status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Completed" })
		);

		expect(result.current.backgroundColor).toBe("#D4EDDA");
		expect(result.current.textStyle.color).toBe("#155724");
	});

	it("should return success style for Delivered status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Delivered" })
		);

		expect(result.current.backgroundColor).toBe("#D4EDDA");
		expect(result.current.textStyle.color).toBe("#155724");
	});

	it("should return warning style for Return status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Return" })
		);

		expect(result.current.backgroundColor).toBe("#FFF3CD");
		expect(result.current.textStyle.color).toBe("#856404");
	});

	it("should return info style for 'Return Issued' status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Return Issued" })
		);

		expect(result.current.backgroundColor).toBe("#D1ECF1");
		expect(result.current.textStyle.color).toBe("#004085");
	});

	it("should return default style for Closed status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Closed" })
		);

		expect(result.current.backgroundColor).toBe("#D6D8DB");
		expect(result.current.textStyle.color).toBe("#383D41");
	});

	it("should return error style for Cancelled status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Cancelled" })
		);

		expect(result.current.backgroundColor).toBe("#F8D7DA");
		expect(result.current.textStyle.color).toBe("#721C24");
	});

	it("should return warning style for 'Not Billed' status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Not Billed" })
		);

		expect(result.current.backgroundColor).toBe("#FFF3CD");
		expect(result.current.textStyle.color).toBe("#856404");
	});

	it("should return info style for 'Partly Billed' status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Partly Billed" })
		);

		expect(result.current.backgroundColor).toBe("#D1ECF1");
		expect(result.current.textStyle.color).toBe("#004085");
	});

	it("should return success style for 'Fully Billed' status", () => {
		const { result } = renderHook(() =>
			useCompileChipStyle({ status: "Fully Billed" })
		);

		expect(result.current.backgroundColor).toBe("#D4EDDA");
		expect(result.current.textStyle.color).toBe("#155724");
	});
});

describe("useCompileDeliveryNoteOptions Hook", () => {
	const mockMarkAsDelivered = jest.fn();
	const mockHideMenuOption = jest.fn();

	const mockItem: DeliveryNoteList = {
		name: "DN-001",
		customer: "Test Customer",
		status: "Draft",
		docstatus: 0,
		total_qty: 5,
		net_total: 1000,
		modified: "2025-12-01T10:00:00",
		driver: "Test Driver",
		posting_date: "2025-12-01",
		cost_center: "Main - LF",
		set_warehouse: "Finished Goods - LF",
	};

	beforeEach(() => {
		jest.clearAllMocks();

		(useUpdateDeliveryNote as jest.Mock).mockReturnValue({
			markasDelivered: mockMarkAsDelivered,
		});

		(useUserStore as unknown as jest.Mock).mockReturnValue({
			user: {
				full_name: "Test User",
				email: "test@example.com",
			},
		});
	});

	it("should return menu options with correct structure", () => {
		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: mockItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		expect(result.current.options).toHaveLength(1);
		expect(result.current.options[0].title).toBe("Mark As Delivered");
		expect(result.current.options[0].leadingIcon).toBe("note-check");
		expect(result.current.options[0].disabled).toBe(false);
	});

	it("should disable 'Mark As Delivered' when docstatus is 1", () => {
		const submittedItem = { ...mockItem, docstatus: 1 };

		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: submittedItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		expect(result.current.options[0].disabled).toBe(true);
	});

	it("should disable 'Mark As Delivered' when docstatus is 2", () => {
		const cancelledItem = { ...mockItem, docstatus: 2 };

		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: cancelledItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		expect(result.current.options[0].disabled).toBe(true);
	});

	it("should call markasDelivered with correct parameters when option is pressed", async () => {
		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: mockItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		mockMarkAsDelivered.mockResolvedValue({});

		await result.current.options[0]?.onPress?.({} as any);

		expect(mockMarkAsDelivered).toHaveBeenCalledWith({
			name: "DN-001",
			driver_name: "Test User",
			vehicle_no: "TEST-123",
		});
	});

	it("should hide menu after successful mark as delivered", async () => {
		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: mockItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		mockMarkAsDelivered.mockResolvedValue({});

		await result.current.options[0]?.onPress?.({} as any);

		expect(mockHideMenuOption).toHaveBeenCalledWith(false);
	});

	it("should hide menu even when marking as delivered fails", async () => {
		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: mockItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		mockMarkAsDelivered.mockRejectedValue(new Error("Network error"));

		await result.current.options[0]?.onPress?.({} as any);

		expect(mockHideMenuOption).toHaveBeenCalledWith(false);
	});

	it("should use user email as driver name when full_name is not available", async () => {
		(useUserStore as unknown as jest.Mock).mockReturnValue({
			user: {
				email: "test@example.com",
			},
		});

		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: mockItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		mockMarkAsDelivered.mockResolvedValue({});

		await result.current.options[0]?.onPress?.({} as any);

		expect(mockMarkAsDelivered).toHaveBeenCalledWith({
			name: "DN-001",
			driver_name: "test@example.com",
			vehicle_no: "TEST-123",
		});
	});

	it("should use 'Guest' as driver name when both full_name and email are not available", async () => {
		(useUserStore as unknown as jest.Mock).mockReturnValue({
			user: null,
		});

		const { result } = renderHook(() =>
			useCompileDeliveryNoteOptions({
				item: mockItem,
				vehicle_no: "TEST-123",
				hideMenuOption: mockHideMenuOption,
			})
		);

		mockMarkAsDelivered.mockResolvedValue({});

		await result.current.options[0]?.onPress?.({} as any);

		expect(mockMarkAsDelivered).toHaveBeenCalledWith({
			name: "DN-001",
			driver_name: "Guest",
			vehicle_no: "TEST-123",
		});
	});

	it("should update options when item changes", () => {
		const { result, rerender } = renderHook(
			(props: { item: DeliveryNoteList }) =>
				useCompileDeliveryNoteOptions({
					item: props.item,
					vehicle_no: "TEST-123",
					hideMenuOption: mockHideMenuOption,
				}),
			{ initialProps: { item: mockItem } }
		);

		expect(result.current.options[0].disabled).toBe(false);

		const updatedItem = { ...mockItem, docstatus: 1 };
		rerender({ item: updatedItem });

		expect(result.current.options[0].disabled).toBe(true);
	});
});
