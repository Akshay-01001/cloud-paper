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

export interface IDocument {
    id: string;
    title: string;
    totalPages: number;
    ownerId: string;
    isPrivate: boolean;
    isLocked: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ICreateDocumentPayload {
    title: string;
}

export interface IDocumentResponse {
    document: IDocument;
}

export type DocAccess = "owner" | "edit" | "read";

export interface IDocumentDetailsResponse extends IDocumentResponse {
    access: DocAccess;
}

export interface IDeleteDocumentResponse {
    deletedDocId: string;
}

export interface IDocumentsResponse {
    documents: IDocument[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface IPage {
    id: string;
    docId: string;
    title: string;
    pageNumber: number;
    parentPageId: string | null;
    pageType: string;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}

export interface IPageNode extends IPage {
    subPages: IPageNode[];
}

export interface ICreatePagePayload {
    title?: string;
    parentPageId?: string | null;
}

export interface IPagesResponse {
    pages: IPageNode[];
}

export interface IPageResponse {
    page: IPage;
}

export interface IDeletePageResponse {
    deletedPageIds: string[];
}

export interface IUpdatePagePayload {
    title?: string;
    pageType?: string;
    parentPageId?: string | null;
}

export interface IReorderPagesPayload {
    parentPageId: string | null;
    pageIds: string[];
}
