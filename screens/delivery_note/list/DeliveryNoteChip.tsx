import { LeoFreshChip } from "@/components";

export function DeliveryNoteChip({ text }: { text: string }) {
	switch (text) {
		case "Draft":
			return <LeoFreshChip text={text} variant="error" />;
		case "Cancelled":
			return <LeoFreshChip text={text} variant="error" />;
		case "To Bill":
			return <LeoFreshChip text={text} variant="warning" />;
		case "Completed":
			return <LeoFreshChip text={text} variant="success" />;
		case "Closed":
			return <LeoFreshChip text={text} variant="success" />;
		default:
			return <LeoFreshChip text={text} variant="warning" />;
	}
}
