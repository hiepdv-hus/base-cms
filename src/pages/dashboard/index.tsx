import type { JSX } from 'react';
import "./index.scss";
import { OverviewCard } from '@/components/dashboard';

export default function DashboardPage(): JSX.Element {
	return (
		<div className='p-4'>
			<h1 className='mb-4 text-2xl font-bold dashboard-title'>Dashboard</h1>
			<div className='grid grid-cols-3 gap-4'>
				<OverviewCard title="Users" value={1234} />
				<OverviewCard title="Sessions" value={5678} />
				<OverviewCard title="Revenue" value="$12.3k" />
			</div>
		</div>
	);
}
