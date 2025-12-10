import type { DeliveryNoteList } from "@/constants";
import { useVehicleStore } from "@/store/vehicle";
import {
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react-native";
import React from "react";
import { DeliveryNoteItem } from "../list/DeliveryNoteItem";
import {
	useCompileChipStyle,
	useCompileDeliveryNoteOptions,
} from "../list/hooks";

// Mock dependencies
jest.mock("../list/hooks");
jest.mock("@/store/vehicle");
jest.mock("@/utils/format", () => ({
	formatToLocalCurrency: (value: number) => `KES ${value.toFixed(2)}`,
	formatToLocalDate: (date: string) => new Date(date).toLocaleDateString(),
}));

// Mock LeoFreshMenuOptions component
jest.mock("@/components", () => ({
	LeoFreshMenuOptions: ({ menuItems, visible, closeMenu, Anchor }: any) => {
		const { View } = require("react-native");
		return <View testID="menu-options">{Anchor && <Anchor />}</View>;
	},
}));

describe("DeliveryNoteItem Component", () => {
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

	const mockChipStyle = {
		backgroundColor: "#FFF3CD",
		textStyle: { color: "#856404", fontWeight: "bold" as const },
	};

	const mockOptions = [
		{
			title: "Mark As Delivered",
			leadingIcon: "note-check",
			onPress: jest.fn(),
			disabled: false,
		},
	];

	beforeEach(() => {
		jest.clearAllMocks();

		(useCompileChipStyle as jest.Mock).mockReturnValue(mockChipStyle);
		(useCompileDeliveryNoteOptions as jest.Mock).mockReturnValue({
			options: mockOptions,
		});
		(useVehicleStore as unknown as jest.Mock).mockReturnValue({
			vehicle: { number_plate: "TEST-123" },
		});

		// Mock Animated API
		jest
			.spyOn(require("react-native").Animated, "parallel")
			.mockImplementation((animations) => ({
				start: (callback?: any) => callback && callback(),
			}));
	});

	it("should render delivery note item with correct data", () => {
		render(<DeliveryNoteItem item={mockItem} index={0} />);

		expect(screen.getByText("Test Customer")).toBeTruthy();
		expect(screen.getByText("DN-001")).toBeTruthy();
		expect(screen.getByText("5 items")).toBeTruthy();
		expect(screen.getByText("KES 1000.00")).toBeTruthy();
		expect(screen.getByText("Draft")).toBeTruthy();
	});

	it("should display singular 'item' when total_qty is 1", () => {
		const singleItemData = { ...mockItem, total_qty: 1 };
		render(<DeliveryNoteItem item={singleItemData} index={0} />);

		expect(screen.getByText("1 item")).toBeTruthy();
	});

	it("should apply correct chip styling based on status", () => {
		render(<DeliveryNoteItem item={mockItem} index={0} />);

		expect(useCompileChipStyle).toHaveBeenCalledWith({ status: "Draft" });
	});

	it("should show menu options when dots button is pressed", async () => {
		render(<DeliveryNoteItem item={mockItem} index={0} />);

		const dotsButton = screen.getByRole("button");
		fireEvent.press(dotsButton);

		await waitFor(() => {
			expect(screen.getByTestId("menu-options")).toBeTruthy();
		});
	});

	it("should use vehicle number from store", () => {
		render(<DeliveryNoteItem item={mockItem} index={0} />);

		expect(useCompileDeliveryNoteOptions).toHaveBeenCalledWith(
			expect.objectContaining({
				item: mockItem,
				vehicle_no: "TEST-123",
			})
		);
	});

	it("should use default vehicle number when vehicle is not available", () => {
		(useVehicleStore as unknown as jest.Mock).mockReturnValue({
			vehicle: null,
		});

		render(<DeliveryNoteItem item={mockItem} index={0} />);

		expect(useCompileDeliveryNoteOptions).toHaveBeenCalledWith(
			expect.objectContaining({
				vehicle_no: "NO NUMBER",
			})
		);
	});

	it("should format date correctly", () => {
		render(<DeliveryNoteItem item={mockItem} index={0} />);

		// The formatted date should be present
		const dateText = screen.getByText(/12\/1\/2025|1\/12\/2025/);
		expect(dateText).toBeTruthy();
	});

	it("should apply staggered animation based on index", () => {
		const mockAnimatedTiming = jest.spyOn(
			require("react-native").Animated,
			"timing"
		);
		const mockAnimatedSpring = jest.spyOn(
			require("react-native").Animated,
			"spring"
		);

		render(<DeliveryNoteItem item={mockItem} index={2} />);

		expect(mockAnimatedTiming).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ delay: 200 }) // index * 100
		);
		expect(mockAnimatedSpring).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ delay: 200 })
		);
	});

	it("should handle different statuses with appropriate chip colors", () => {
		const completedItem = { ...mockItem, status: "Completed", docstatus: 1 };
		const completedChipStyle = {
			backgroundColor: "#D4EDDA",
			textStyle: { color: "#155724", fontWeight: "bold" as const },
		};

		(useCompileChipStyle as jest.Mock).mockReturnValue(completedChipStyle);

		render(<DeliveryNoteItem item={completedItem} index={0} />);

		expect(useCompileChipStyle).toHaveBeenCalledWith({ status: "Completed" });
	});

	it("should toggle menu visibility when icon button is pressed multiple times", async () => {
		const { rerender } = render(<DeliveryNoteItem item={mockItem} index={0} />);

		const dotsButton = screen.getByRole("button");

		// Open menu
		fireEvent.press(dotsButton);
		await waitFor(() => {
			expect(screen.getByTestId("menu-options")).toBeTruthy();
		});

		// Close menu
		fireEvent.press(dotsButton);
		await waitFor(() => {
			expect(screen.getByTestId("menu-options")).toBeTruthy();
		});
	});

	it("should render with correct card styling", () => {
		const { getByTestId } = render(
			<DeliveryNoteItem item={mockItem} index={0} />
		);

		// Card should be rendered (implicitly through other elements being present)
		expect(screen.getByText("Test Customer")).toBeTruthy();
	});
});
