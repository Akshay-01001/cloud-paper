import { api } from "./api";
import type {
    IAuthResponse,
    ICreateDocumentPayload,
    ICreatePagePayload,
    IDeleteDocumentResponse,
    IDeletePageResponse,
    IDocumentDetailsResponse,
    IDocumentResponse,
    IDocumentsResponse,
    ILoginUserPayload,
    IPageResponse,
    IPagesResponse,
    IRegisterUserPayload,
    IReorderPagesPayload,
    IUpdatePagePayload,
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

/**
 * Fetches one document.
 * @param docId - The document id.
 * @returns The document and the user's access to it.
 */
export const getDocument = (docId: string) => {
    return api<IDocumentDetailsResponse>("GET", `/api/docs/${docId}`);
};

/**
 * Renames a document.
 * @param docId - The document id.
 * @param title - The new title.
 * @returns The updated document.
 */
export const renameDocument = (docId: string, title: string) => {
    return api<IDocumentResponse>("PATCH", `/api/docs/${docId}`, { title });
};

/**
 * Deletes a document.
 * @param docId - The document id.
 * @returns The id of the deleted document.
 */
export const deleteDocument = (docId: string) => {
    return api<IDeleteDocumentResponse>("DELETE", `/api/docs/${docId}`);
};

/**
 * Locks or unlocks a document.
 * @param docId - The document id.
 * @param isLocked - True to lock, false to unlock.
 * @returns The updated document.
 */
export const setDocumentLock = (docId: string, isLocked: boolean) => {
    const action = isLocked ? "lock" : "unlock";
    return api<IDocumentResponse>("PATCH", `/api/docs/${docId}/${action}`);
};

/**
 * Renames a page or moves it under another page.
 * @param docId - The document id.
 * @param pageId - The page id.
 * @param data - The fields to change.
 * @returns The updated page.
 */
export const updatePage = (
    docId: string,
    pageId: string,
    data: IUpdatePagePayload,
) => {
    return api<IPageResponse>(
        "PATCH",
        `/api/docs/${docId}/pages/${pageId}`,
        data,
    );
};

/**
 * Sets the order of all pages under one parent.
 * @param docId - The document id.
 * @param data - The parent page and its page ids in the new order.
 * @returns The document's pages in the new order.
 */
export const reorderPages = (docId: string, data: IReorderPagesPayload) => {
    return api<IPagesResponse>(
        "PATCH",
        `/api/docs/${docId}/pages/reorder`,
        data,
    );
};
