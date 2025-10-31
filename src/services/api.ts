import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = axios.create({
	baseURL,
	headers: { 'Content-Type': 'application/json' },
	timeout: 20000,
});

apiClient.interceptors.request.use((config) => {
	const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
	if (token) {
		config.headers = config.headers || {};
		(config.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
	}
	return config;
});

apiClient.interceptors.response.use(
	(response) => response,
	(error) => {
		// Có thể xử lý refresh token / redirect login ở đây
		return Promise.reject(error);
	}
);

export async function apiGet<T = unknown>(url: string, params?: Record<string, string | number | boolean>): Promise<T> {
	const res = await apiClient.get<T>(url, { params });
	return res.data;
}

export async function apiPost<T = unknown, B = unknown>(url: string, body?: B): Promise<T> {
	const res = await apiClient.post<T>(url, body);
	return res.data;
}
