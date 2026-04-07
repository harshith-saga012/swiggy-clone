const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (process.env.NODE_ENV === 'production' && !apiUrl) {
	throw new Error('Missing EXPO_PUBLIC_API_URL in production build');
}

export const API_BASE_URL = apiUrl ?? 'http://localhost:4000/api';