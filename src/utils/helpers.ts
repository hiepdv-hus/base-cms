export function formatNumber(value: number): string {
	return new Intl.NumberFormat('en-US').format(value);
}

export function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
