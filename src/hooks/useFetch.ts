import { useEffect, useState } from 'react';

export function useFetch<T = unknown>(url: string, options?: RequestInit) {
	const [data, setData] = useState<T | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let ignore = false;
		async function run() {
			try {
				setLoading(true);
				const res = await fetch(url, options);
				if (!res.ok) throw new Error(`Request failed: ${res.status}`);
				const json = (await res.json()) as T;
				if (!ignore) setData(json);
			} catch (e) {
				if (!ignore) setError(e as Error);
			} finally {
				if (!ignore) setLoading(false);
			}
		}
		run();
		return () => {
			ignore = true;
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [url]);

	return { data, loading, error } as const;
}
