import type { JSX } from "react";
type OverviewCardProps = {
	title: string;
	value: string | number;
};

export default function OverviewCard({ title, value }: OverviewCardProps): JSX.Element {
	return (
		<div className="border border-gray-200 rounded-md p-4">
			<div className="text-gray-500 mb-2">{title}</div>
			<div className="text-2xl font-bold">{value}</div>
		</div>
	);
}
