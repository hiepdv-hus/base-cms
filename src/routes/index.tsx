import type { JSX } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout';
import DashboardPage from '@/pages/dashboard';
import UsersPage from '@/pages/users';
import SettingsPage from '@/pages/settings';

export default function AppRoutes(): JSX.Element {
	return (
		<Routes>
			<Route element={<AppLayout />}> 
				<Route path="/" element={<Navigate to="/dashboard" replace />} />
				<Route path="/dashboard" element={<DashboardPage />} />
				<Route path="/users" element={<UsersPage />} />
				<Route path="/settings" element={<SettingsPage />} />
			</Route>
			<Route path="*" element={<div style={{ padding: 16 }}>404 Not Found</div>} />
		</Routes>
	);
}
