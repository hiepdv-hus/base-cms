import type { JSX } from 'react';

export default function Sidebar(): JSX.Element {
	return (
		<aside className='w-60 border-r border-gray-200 p-4'>
			<nav>
				<ul className='list-none m-0 p-0'>
					<li>Dashboard</li>
					<li>Users</li>
					<li>Settings</li>
				</ul>
			</nav>
		</aside>
	);
}
