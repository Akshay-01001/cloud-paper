import { api } from "./api";
import type {
    IAuthResponse,
    ILoginUserPayload,
    IRegisterUserPayload,
    IUpdateUserPayload,
} from "./types";

export const registerUser = (data: IRegisterUserPayload) => {
    return api<IAuthResponse>("POST", "/api/auth/register", data);
};

export const loginUser = (data: ILoginUserPayload) => {
    return api<IAuthResponse>("POST", "/api/auth/login", data);
};

export const getUser = () => {
    return api<IAuthResponse>("GET", "/api/user");
};

export const updateUser = (data: IUpdateUserPayload) => {
    return api<IAuthResponse>("PATCH", "/api/user", data);
};
