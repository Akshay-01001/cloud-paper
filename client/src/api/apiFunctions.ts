import { api } from "./api";
import type {
    IAuthResponse,
    ILoginUserPayload,
    IRegisterUserPayload,
} from "./types";

export const registerUser = (data: IRegisterUserPayload) => {
    return api<IAuthResponse>("POST", "/api/auth/register", data);
};

export const loginUser = (data: ILoginUserPayload) => {
    return api<IAuthResponse>("POST", "/api/auth/login", data);
};
