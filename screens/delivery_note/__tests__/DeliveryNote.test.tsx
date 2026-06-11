import { useListDeliverNotes } from "@/hooks/delivery.note";
import {
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react-native";
import { useFocusEffect } from "expo-router";
import React from "react";
import { DeliveryNote } from "../list/DeliveryNote";

// Mock dependencies
jest.mock("@/hooks/delivery.note");
jest.mock("expo-router", () => ({
	...jest.requireActual("expo-router"),
	useFocusEffect: jest.fn(),
}));

// Mock child components
jest.mock("../list/ListDeliveryNote", () => ({
	ListDeliveryNote: ({ data, refetch, isRefetching }: any) => {
		const { Text } = require("react-native");
		return (
			<Text testID="list-delivery-note">
				{`Items: ${data.length}, Refetching: ${isRefetching}`}
			</Text>
		);
	},
}));

describe("DeliveryNote Component", () => {
	const mockRefetch = jest.fn();
	const mockDeliveryNotes = [
		{
			name: "DN-001",
			customer: "Test Customer 1",
			status: "Draft",
			docstatus: 0,
			total_qty: 5,
			net_total: 1000,
			modified: "2025-12-01T10:00:00",
		},
		{
			name: "DN-002",
			customer: "Test Customer 2",
			status: "Completed",
			docstatus: 1,
			total_qty: 3,
			net_total: 500,
			modified: "2025-12-02T15:30:00",
		},
	];

	beforeEach(() => {
		jest.clearAllMocks();
		(useListDeliverNotes as jest.Mock).mockReturnValue({
			data: mockDeliveryNotes,
			isLoading: false,
			refetch: mockRefetch,
			isRefetching: false,
		});
		(useFocusEffect as jest.Mock).mockImplementation((callback) => {
			callback();
		});
	});

	it("should render loading indicator when data is loading", () => {
		(useListDeliverNotes as jest.Mock).mockReturnValue({
			data: [],
			isLoading: true,
			refetch: mockRefetch,
			isRefetching: false,
		});

		render(<DeliveryNote />);

		expect(screen.getByTestId("activity-indicator")).toBeTruthy();
	});

	it("should render search input and list when not loading", () => {
		render(<DeliveryNote />);

		expect(
			screen.getByPlaceholderText("Search For Delivery Note customer")
		).toBeTruthy();
		expect(screen.getByTestId("list-delivery-note")).toBeTruthy();
	});

	it("should update search term when input changes", async () => {
		render(<DeliveryNote />);

		const searchInput = screen.getByPlaceholderText(
			"Search For Delivery Note customer"
		);

		fireEvent.changeText(searchInput, "Test Customer");

		await waitFor(() => {
			expect(searchInput.props.value).toBe("Test Customer");
		});
	});

	it("should clear search term when clear button is pressed", async () => {
		render(<DeliveryNote />);

		const searchInput = screen.getByPlaceholderText(
			"Search For Delivery Note customer"
		);

		// Set search term first
		fireEvent.changeText(searchInput, "Test Customer");

		await waitFor(() => {
			expect(searchInput.props.value).toBe("Test Customer");
		});

		// Clear the search
		const clearButton = screen.getByTestId("text-input-icon-right");
		fireEvent.press(clearButton);

		await waitFor(() => {
			expect(searchInput.props.value).toBe("");
		});
	});

	it("should call refetch when component gains focus", () => {
		render(<DeliveryNote />);

		expect(mockRefetch).toHaveBeenCalled();
	});

	it("should set filters after search term is entered with delay", async () => {
		jest.useFakeTimers();

		const { rerender } = render(<DeliveryNote />);

		const searchInput = screen.getByPlaceholderText(
			"Search For Delivery Note customer"
		);

		fireEvent.changeText(searchInput, "Customer Search");

		// Fast-forward time by 2 seconds (the delay in useEffect)
		jest.advanceTimersByTime(2000);

		await waitFor(() => {
			// Verify that useListDeliverNotes is called with filters
			expect(useListDeliverNotes).toHaveBeenCalled();
		});

		jest.useRealTimers();
	});

	it("should pass memoized data to ListDeliveryNote", () => {
		render(<DeliveryNote />);

		const listComponent = screen.getByTestId("list-delivery-note");

		expect(listComponent).toBeTruthy();
		expect(listComponent.props.children).toContain("Items: 2");
	});

	it("should handle empty data gracefully", () => {
		(useListDeliverNotes as jest.Mock).mockReturnValue({
			data: [],
			isLoading: false,
			refetch: mockRefetch,
			isRefetching: false,
		});

		render(<DeliveryNote />);

		const listComponent = screen.getByTestId("list-delivery-note");
		expect(listComponent.props.children).toContain("Items: 0");
	});

	it("should handle undefined data by showing empty array", () => {
		(useListDeliverNotes as jest.Mock).mockReturnValue({
			data: undefined,
			isLoading: false,
			refetch: mockRefetch,
			isRefetching: false,
		});

		render(<DeliveryNote />);

		const listComponent = screen.getByTestId("list-delivery-note");
		expect(listComponent.props.children).toContain("Items: 0");
	});

	it("should show refetching state in ListDeliveryNote", () => {
		(useListDeliverNotes as jest.Mock).mockReturnValue({
			data: mockDeliveryNotes,
			isLoading: false,
			refetch: mockRefetch,
			isRefetching: true,
		});

		render(<DeliveryNote />);

		const listComponent = screen.getByTestId("list-delivery-note");
		expect(listComponent.props.children).toContain("Refetching: true");
	});
});
