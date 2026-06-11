import { LeoFreshFieldForm, useSnackbar } from "@/components";
import { NoBankingAnimation } from "@/components/illustrations";
import { appColors, JournalAccounts, ReadPOSProfile } from "@/constants";
import { useCreateJournalEntry } from "@/hooks/journal-entry";
import { useProfileStore } from "@/store/profile";
import { hideKeyboard } from "@/utils/keyboard";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Text } from "react-native-paper";
import { create_banking_entry, CreateBankingRecord } from "./schema";

export function PaymentEntry() {
	const { profile } = useProfileStore();

	if (!profile) {
		return (
			<View
				style={{ padding: 4, backgroundColor: appColors.colors.onSecondary }}
			>
				<ActivityIndicator animating={true} size={"small"} />
			</View>
		);
	}

	if (!profile.lnmo) {
		return (
			<View>
				<NoBankingAnimation />
				<Text style={styles.headerText} variant="titleMedium">
					No Registered MPESA Account was found for {profile.customer}. Please
					set the MPESA Account in the Profile Settings to enable Banking of
					Cash Payments.
				</Text>
			</View>
		);
	}

	return <PaymentEntryForm profile={profile!} />;
}

function PaymentEntryForm({ profile }: { profile: ReadPOSProfile }) {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [apiError, setApiError] = useState<string | null>(null);
	const { createJournalEntry } = useCreateJournalEntry();

	const router = useRouter();
	const { show } = useSnackbar();

	const { allAccounts } = useMemo(() => {
		let allAccounts: JournalAccounts[] = [];
		if (profile)
			allAccounts = [
				{
					account: profile!.bank_account!, //Cash Account is similar to a Cash Account.
					cost_center: profile!.cost_center,
					project: profile!.project,
					debit_in_account_currency: 0,
					credit_in_account_currency: 0,
				},
				{
					account: profile!.lnmo!, //LNM Account is similar to a Cash Account.
					cost_center: profile!.cost_center,
					project: profile!.project,
					credit_in_account_currency: 0,
					debit_in_account_currency: 0,
				},
			];

		return { allAccounts };
	}, [profile]);

	const defaultValues: CreateBankingRecord = {
		cheque_date: format(new Date(), "yyyy-MM-dd"),
		cheque_no: "",
		voucher_type: "Bank Entry",
		posting_date: format(new Date(), "yyyy-MM-dd"),
		company: profile!.company,
		accounts: allAccounts,
		user_remark: "",
		multi_currency: 0,
		receipt_no: "",
		amount: 0,
	};

	const {
		control,
		formState: { errors, isValid },
		reset,
		getValues,
		setValue,
		watch,
		handleSubmit,
	} = useForm<CreateBankingRecord>({
		resolver: zodResolver(create_banking_entry),
		defaultValues,
		mode: "onSubmit",
	});

	const watchAmount = watch("amount");

	useEffect(() => {
		const watchValueChanges = () => {
			const value = getValues("amount");
			// Guard against NaN and invalid values
			const numericValue = Number(value);
			if (!isNaN(numericValue) && numericValue >= 0) {
				setValue(`accounts.${1}.debit_in_account_currency`, numericValue);
				setValue(`accounts.${0}.credit_in_account_currency`, numericValue);
			}
		};

		watchValueChanges();
	}, [watchAmount, setValue, getValues]);

	const handleBankTransfer = async (data: CreateBankingRecord) => {
		try {
			hideKeyboard();
			setApiError(null);

			// Validate accounts before proceeding
			if (!data.accounts || data.accounts.length < 2) {
				setApiError("Invalid account configuration. Please contact support.");
				return;
			}

			const accounts = data.accounts;
			const accountToDebit = {
				account: accounts[1].account,
				cost_center: profile!.cost_center,
				project: profile!.project,
				debit_in_account_currency: accounts[1].debit_in_account_currency,
			};
			const accountToCredit = {
				account: accounts[0].account,
				cost_center: profile!.cost_center,
				project: profile!.project,
				credit_in_account_currency: accounts[0].credit_in_account_currency,
			};

			// Additional validation for amounts
			if (
				!accountToDebit.debit_in_account_currency ||
				accountToDebit.debit_in_account_currency <= 0
			) {
				setApiError("Amount must be greater than zero");
				return;
			}

			const transformedData = {
				...data,
				accounts: [accountToDebit, accountToCredit],
			};

			setIsLoading(true);
			const payment = await createJournalEntry({
				data: transformedData,
			});

			if (payment?.name) {
				show({ message: "Payment Banked Successfully" });
				reset();
				router.replace("/(protected)/(tabs)");
			} else {
				setApiError("Failed to create payment entry. Please try again.");
			}
		} catch (error) {
			console.error("Banking error:", error);
			const errorMessage =
				error instanceof Error
					? error.message
					: "An unexpected error occurred. Please try again.";
			setApiError(errorMessage);
		} finally {
			setIsLoading(false);
		}
	};

	// Display form-level errors
	const getFormErrors = () => {
		const errorMessages: string[] = [];

		if (errors.cheque_no?.message) {
			errorMessages.push(errors.cheque_no.message);
		}
		if (errors.amount?.message) {
			errorMessages.push(errors.amount.message);
		}
		if (errors.accounts) {
			errorMessages.push("Invalid account configuration");
		}
		if (errors.receipt_no?.message) {
			errorMessages.push(errors.receipt_no.message);
		}

		return errorMessages;
	};

	const formErrors = getFormErrors();

	return (
		<ScrollView style={styles.container}>
			<View>
				<Text style={styles.headerText} variant="titleMedium">
					Banking Cash Payments for {profile ? profile.customer : "unknown"}
				</Text>
			</View>

			{/* Display API Errors */}
			{apiError && (
				<View style={styles.errorContainer}>
					<Text style={styles.errorText}>{apiError}</Text>
				</View>
			)}

			{/* Display Form Validation Errors */}
			{formErrors.length > 0 && !isValid && (
				<View style={styles.errorContainer}>
					{formErrors.map((error, index) => (
						<Text key={index} style={styles.errorText}>
							• {error}
						</Text>
					))}
				</View>
			)}

			<View>
				<LeoFreshFieldForm
					control={control}
					error={errors.cheque_no}
					name={`cheque_no`}
					dense
					labelText="Bank Slip Number / MPESA Code"
					keyBoardType="default"
				/>
			</View>
			<View>
				<LeoFreshFieldForm
					control={control}
					error={errors.amount}
					name={`amount`}
					dense
					labelText="Amount to bank"
					keyBoardType="numeric"
				/>
			</View>
			<Button
				loading={isLoading}
				disabled={isLoading}
				onPress={handleSubmit(handleBankTransfer)}
				mode="contained"
			>
				Submit
			</Button>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 10,
	},
	selectorStyling: {
		padding: 8,
		display: "flex",
		flexDirection: "column",
		rowGap: "4",
		backgroundColor: appColors.colors.surfaceVariant,
	},
	chip: {
		width: "auto",
		position: "absolute",
		right: 10,
		bottom: 10,
		borderRadius: 30,
		fontWeight: "bold",
	},
	headerText: {
		padding: 6,
		textAlign: "center",
	},
	errorContainer: {
		backgroundColor: "#fee",
		padding: 12,
		marginVertical: 8,
		borderRadius: 8,
		borderLeftWidth: 4,
		borderLeftColor: "#f00",
	},
	errorText: {
		color: "#d32f2f",
		fontSize: 14,
		lineHeight: 20,
	},
	amountText: {
		padding: 10,
		textAlign: "center",
		fontWeight: "bold",
		backgroundColor: appColors.colors.onPrimary,
	},
});
