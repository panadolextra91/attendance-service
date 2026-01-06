import axios, { AxiosInstance } from 'axios';

export class ApiClient {
    private api: AxiosInstance;
    private token: string | null = null;

    constructor(baseUrl: string = 'http://localhost:3000') {
        this.api = axios.create({ baseURL: baseUrl });
    }

    setToken(token: string) {
        this.token = token;
    }

    async post(path: string, body: any) {
        try {
            const headers: any = {};
            if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
            const res = await this.api.post(path, body, { headers });
            return res.data;
        } catch (e: any) {
            if (e.response) {
                throw new Error(`POST ${path} failed: ${e.response.status} - ${JSON.stringify(e.response.data)}`);
            }
            throw e;
        }
    }

    async get(path: string) {
        try {
            const headers: any = {};
            if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
            const res = await this.api.get(path, { headers });
            return res.data;
        } catch (e: any) {
            if (e.response) {
                throw new Error(`GET ${path} failed: ${e.response.status} - ${JSON.stringify(e.response.data)}`);
            }
            throw e;
        }
    }
}
