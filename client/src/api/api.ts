import axios, {
    type AxiosError,
    type AxiosRequestConfig,
    type Method,
} from "axios";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? "",
    withCredentials: true,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (
            error.response?.status === 401 &&
            window.location.pathname.startsWith("/docs")
        ) {
            window.location.assign("/sign-in");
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
