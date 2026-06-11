import { LeoFreshKeyBoardView } from "@/components";
import { StockScreen } from "@/screens/stock/StockScreens";
import React from "react";

export default function Stock() {
	return (
		<LeoFreshKeyBoardView>
			<StockScreen />
		</LeoFreshKeyBoardView>
	);
}
