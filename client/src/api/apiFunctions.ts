import { api } from "./api";
import type {
    IAuthResponse,
    ICreateDocumentPayload,
    ICreatePagePayload,
    IDeletePageResponse,
    IDocumentResponse,
    IDocumentsResponse,
    ILoginUserPayload,
    IPageResponse,
    IPagesResponse,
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

/**
 * Creates a document.
 * @param data - The document title.
 * @returns The new document.
 */
export const createDocument = (data: ICreateDocumentPayload) => {
    return api<IDocumentResponse>("POST", "/api/docs", data);
};

/**
 * Fetches one page of the user's documents.
 * @param page - Page number, starting at 1.
 * @returns The documents and pagination details.
 */
export const getDocuments = (page: number) => {
    return api<IDocumentsResponse>("GET", "/api/docs", undefined, {
        params: { page },
    });
};

/**
 * Fetches a document's pages.
 * @param docId - The document id.
 * @returns The root pages with their sub-pages nested inside.
 */
export const getPages = (docId: string) => {
    return api<IPagesResponse>("GET", `/api/docs/${docId}/pages`);
};

/**
 * Creates a page in a document.
 * @param docId - The document id.
 * @param data - The page title and parent page, both optional.
 * @returns The new page.
 */
export const createPage = (docId: string, data: ICreatePagePayload) => {
    return api<IPageResponse>("POST", `/api/docs/${docId}/pages`, data);
};

/**
 * Deletes a page and its sub-pages.
 * @param docId - The document id.
 * @param pageId - The page id.
 * @returns The ids of every deleted page.
 */
export const deletePage = (docId: string, pageId: string) => {
    return api<IDeletePageResponse>(
        "DELETE",
        `/api/docs/${docId}/pages/${pageId}`,
    );
};
