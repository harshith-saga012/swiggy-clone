const apiUrl = import.meta.env.VITE_API_URL;
if (import.meta.env.PROD && !apiUrl) {
    throw new Error('Missing VITE_API_URL in production build');
}
export const API_BASE_URL = apiUrl ?? 'http://localhost:4000/api';
