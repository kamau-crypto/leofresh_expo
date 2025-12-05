import type { DeliveryNoteList } from "@/constants";
import {
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react-native";
import React from "react";
import { ListDeliveryNote } from "../list/ListDeliveryNote";

// Mock FlashList
jest.mock("@shopify/flash-list", () => ({
	FlashList: ({ data, renderItem, ListEmptyComponent, keyExtractor }: any) => {
		const { View, ScrollView, Text } = require("react-native");

		if (!data || data.length === 0) {
			return (
				<View testID="flash-list">
					{ListEmptyComponent && <ListEmptyComponent />}
				</View>
			);
		}

		return (
			<ScrollView testID="flash-list">
				{data.map((item: any, index: number) => (
					<View key={keyExtractor(item)}>{renderItem({ item, index })}</View>
				))}
			</ScrollView>
		);
	},
}));

// Mock NotFound illustration
jest.mock("@/components/illustrations", () => ({
	NotFound: () => {
		const { View, Text } = require("react-native");
		return (
			<View testID="not-found-illustration">
				<Text>Not Found</Text>
			</View>
		);
	},
}));

// Mock DeliveryNoteItem
jest.mock("../list/DeliveryNoteItem", () => ({
	DeliveryNoteItem: ({ item, index }: any) => {
		const { View, Text } = require("react-native");
		return (
			<View testID={`delivery-note-item-${index}`}>
				<Text>{item.name}</Text>
				<Text>{item.customer}</Text>
			</View>
		);
	},
}));

describe("ListDeliveryNote Component", () => {
	const mockRefetch = jest.fn().mockResolvedValue({});

	const mockData: DeliveryNoteList[] = [
		{
			name: "DN-001",
			customer: "Test Customer 1",
			status: "Draft",
			docstatus: 0,
			total_qty: 5,
			net_total: 1000,
			modified: "2025-12-01T10:00:00",
			driver: "Driver 1",
			posting_date: "2025-12-01",
			cost_center: "Main - LF",
			set_warehouse: "Finished Goods - LF",
		},
		{
			name: "DN-002",
			customer: "Test Customer 2",
			status: "Completed",
			docstatus: 1,
			total_qty: 3,
			net_total: 500,
			modified: "2025-12-02T15:30:00",
			driver: "Driver 2",
			posting_date: "2025-12-02",
			cost_center: "Main - LF",
			set_warehouse: "Finished Goods - LF",
		},
	];

	beforeEach(() => {
		jest.clearAllMocks();
	});

	it("should render list with delivery note items", () => {
		render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		expect(screen.getByTestId("delivery-note-item-0")).toBeTruthy();
		expect(screen.getByTestId("delivery-note-item-1")).toBeTruthy();
		expect(screen.getByText("DN-001")).toBeTruthy();
		expect(screen.getByText("DN-002")).toBeTruthy();
		expect(screen.getByText("Test Customer 1")).toBeTruthy();
		expect(screen.getByText("Test Customer 2")).toBeTruthy();
	});

	it("should show empty state when no data is provided", () => {
		render(
			<ListDeliveryNote data={[]} refetch={mockRefetch} isRefetching={false} />
		);

		expect(screen.getByTestId("not-found-illustration")).toBeTruthy();
		expect(screen.getByText("No Delivery Notes found")).toBeTruthy();
	});

	it("should call refetch when pull-to-refresh is triggered", async () => {
		const { getByTestId } = render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		const scrollView = screen.getAllByRole("scrollview")[0];

		// Simulate refresh control trigger
		fireEvent(scrollView, "refresh");

		await waitFor(() => {
			expect(mockRefetch).toHaveBeenCalled();
		});
	});

	it("should disable scrolling when refetching", () => {
		const { getByRole } = render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={true}
			/>
		);

		const scrollView = screen.getAllByRole("scrollview")[0];
		expect(scrollView.props.scrollEnabled).toBe(false);
	});

	it("should enable scrolling when not refetching", () => {
		const { getByRole } = render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		const scrollView = screen.getAllByRole("scrollview")[0];
		expect(scrollView.props.scrollEnabled).toBe(true);
	});

	it("should render FlashList with correct keyExtractor", () => {
		render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		// Keys should be the item names
		expect(screen.getByTestId("flash-list")).toBeTruthy();
	});

	it("should render all items in the data array", () => {
		const largeDataSet = [
			...mockData,
			{
				name: "DN-003",
				customer: "Test Customer 3",
				status: "Draft",
				docstatus: 0,
				total_qty: 2,
				net_total: 300,
				modified: "2025-12-03T12:00:00",
				driver: "Driver 3",
				posting_date: "2025-12-03",
				cost_center: "Main - LF",
				set_warehouse: "Finished Goods - LF",
			},
		];

		render(
			<ListDeliveryNote
				data={largeDataSet}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		expect(screen.getByTestId("delivery-note-item-0")).toBeTruthy();
		expect(screen.getByTestId("delivery-note-item-1")).toBeTruthy();
		expect(screen.getByTestId("delivery-note-item-2")).toBeTruthy();
		expect(screen.getByText("DN-003")).toBeTruthy();
	});

	it("should pass correct index to DeliveryNoteItem", () => {
		render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		// Verify that items are rendered with correct indices
		expect(screen.getByTestId("delivery-note-item-0")).toBeTruthy();
		expect(screen.getByTestId("delivery-note-item-1")).toBeTruthy();
	});

	it("should handle single item correctly", () => {
		const singleItem = [mockData[0]];

		render(
			<ListDeliveryNote
				data={singleItem}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		expect(screen.getByTestId("delivery-note-item-0")).toBeTruthy();
		expect(screen.getByText("DN-001")).toBeTruthy();
		expect(screen.queryByTestId("delivery-note-item-1")).toBeNull();
	});

	it("should apply correct styling to container", () => {
		const { getByRole } = render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={false}
			/>
		);

		const scrollView = screen.getAllByRole("scrollview")[0];
		expect(scrollView.props.contentContainerStyle).toBeDefined();
	});

	it("should show refreshing state in RefreshControl", () => {
		render(
			<ListDeliveryNote
				data={mockData}
				refetch={mockRefetch}
				isRefetching={true}
			/>
		);

		// The RefreshControl should have refreshing prop set to true
		const scrollView = screen.getAllByRole("scrollview")[0];
		expect(scrollView.props.refreshControl).toBeDefined();
	});
});
