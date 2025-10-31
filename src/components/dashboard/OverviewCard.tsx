import React from 'react';

type OverviewCardProps = {
	title: string;
	value: string | number;
};

export default function OverviewCard({ title, value }: OverviewCardProps): JSX.Element {
	return (
		<div style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16 }}>
			<div style={{ color: '#6b7280', marginBottom: 8 }}>{title}</div>
			<div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
		</div>
	);
}
