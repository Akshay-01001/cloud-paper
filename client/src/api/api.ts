import axios, {
    type AxiosError,
    type AxiosRequestConfig,
    type Method,
} from "axios";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? "",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

const EXCLUDED_REQUESTS = ["/api/auth/login", "/api/auth/register"];

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const url = error.config?.url;
        const isExcluded = url ? EXCLUDED_REQUESTS.includes(url) : false;

        if (
            error.response?.status === 401 &&
            !isExcluded &&
            typeof window !== "undefined" &&
            window.location.pathname !== "/"
        ) {
            window.location.assign("/");
        }

        return Promise.reject(error);
    },
);

export async function api<T = unknown>(
    method: Method,
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
): Promise<T> {
    const response = await apiClient.request<T>({
        method,
        url,
        data,
        ...config,
    });
    return response.data;
}
