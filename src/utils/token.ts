import { jwtDecode } from 'jwt-decode';

export type DecodedAccessToken = {
  exp: number;
  roles?: string[];
  sub: string;
  [key: string]: unknown;
};

export function decodeToken(token: string): DecodedAccessToken {
  return jwtDecode<DecodedAccessToken>(token);
}

export function isTokenExpired(token: string): boolean {
  try {
    const decoded = decodeToken(token);
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

export function isTokenValid(token: string): boolean {
  return !!token && !isTokenExpired(token);
}

