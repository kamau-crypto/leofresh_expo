import { LeoFreshKeyBoardView } from "@/components";
import { appColors } from "@/constants";
import { ExpensesForm } from "@/screens/expenses/form/ExpensesForm";

import React from "react";

export default function AddExpense() {
	return (
		<LeoFreshKeyBoardView
			style={{ backgroundColor: appColors.colors.background }}
		>
			<ExpensesForm />
		</LeoFreshKeyBoardView>
	);
}
