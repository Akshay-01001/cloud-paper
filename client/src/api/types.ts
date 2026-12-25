export interface IRegisterUserPayload {
    name: string;
    email: string;
    password: string;
}

export type ILoginUserPayload = Omit<IRegisterUserPayload, "name">;

export interface IUpdateUserPayload {
    name?: string;
    avatar?: string;
}

export interface IUser {
    id: string;
    name: string;
    email: string;
    provider: "email" | "google";
    avatar: string;
    isVerified: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface IAuthResponse {
    user: IUser;
}
