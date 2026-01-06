export class ApiClient {
    private static baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

    private static getHeaders() {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        return {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };
    }

    static async get(path: string) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            headers: this.getHeaders(),
        });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || `GET ${path} failed`);
        }
        return res.json();
    }

    static async post(path: string, body: any) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(body),
        });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || `POST ${path} failed`);
        }
        return res.json();
    }
}
