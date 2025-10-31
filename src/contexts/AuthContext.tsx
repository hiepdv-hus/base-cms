import React, { createContext, useMemo, useState } from 'react';

type AuthUser = {
	id: string;
	email: string;
	name?: string;
} | null;

type AuthContextValue = {
	user: AuthUser;
	login: (email: string, password: string) => Promise<void>;
	logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }): JSX.Element {
	const [user, setUser] = useState<AuthUser>(null);

	async function login(email: string, _password: string) {
		// Placeholder login logic
		await new Promise((r) => setTimeout(r, 300));
		setUser({ id: '1', email });
	}

	function logout() {
		setUser(null);
	}

	const value = useMemo(() => ({ user, login, logout }), [user]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
