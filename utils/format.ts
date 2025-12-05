export function formatToLocalCurrency(value: number) {
	return new Intl.NumberFormat("en-KE", {
		style: "currency",
		currency: "KES",
	}).format(value);
}

export function formatToLocalDate(value: string) {
	return new Intl.DateTimeFormat("en-KE", {
		dateStyle: "short",
		timeStyle: "short",
	}).format(new Date(value));
}
