"use server";

import { redirect } from "next/navigation";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createSession, deleteSession } from "@/lib/auth/session";
import { connectDB } from "@/lib/db/mongodb";
import { UserModel } from "@/models/user.model";
import {
    parseLoginForm,
    parseSignupForm,
    type LoginFormState,
    type SignupFormState,
} from "@/validations/auth.validations";

const AFTER_LOGIN_PATH = "/dashboard";
const LOGIN_PATH = "/login";

/**
 * Creates a credentials account, logs the new user in and redirects to the dashboard.
 * @param _prevState The previous form state from `useActionState` (unused).
 * @param formData The sign-up form: `name`, `email`, `password`, `accept_terms`.
 * @returns Field errors and the typed values when sign-up fails; redirects on success.
 */
export async function signup(
    _prevState: SignupFormState,
    formData: FormData,
): Promise<SignupFormState> {
    const form = parseSignupForm(formData);
    if (!form.success) {
        return { errors: form.errors, values: form.values };
    }

    const { name, email, password } = form.data;

    await connectDB();
    const emailTaken = await UserModel.exists({ email });
    if (emailTaken) {
        return {
            errors: { email: ["An account with this email already exists."] },
            values: { name, email },
        };
    }

    const user = await UserModel.create({
        name,
        email,
        password_hash: await hashPassword(password),
        login_type: "credentials",
        last_login_at: new Date(),
    });

    await createSession(user._id.toString(), true);
    redirect(AFTER_LOGIN_PATH);
}

/**
 * Checks email and password, starts a session and redirects to the dashboard.
 * @param _prevState The previous form state from `useActionState` (unused).
 * @param formData The login form: `email`, `password`, optional `remember_me`.
 * @returns Field errors or a "Wrong email or password." message when login fails; redirects on success.
 */
export async function login(
    _prevState: LoginFormState,
    formData: FormData,
): Promise<LoginFormState> {
    const form = parseLoginForm(formData);
    if (!form.success) {
        return { errors: form.errors, values: form.values };
    }

    const { email, password, remember_me } = form.data;

    await connectDB();
    const user = await UserModel.findOne({ email }).select("+password_hash");

    const storedHash =
        user?.login_type === "credentials" ? user.password_hash : null;
    const passwordMatches = await verifyPassword(password, storedHash);

    if (!user || !passwordMatches) {
        return { message: "Wrong email or password.", values: { email } };
    }

    await UserModel.updateOne(
        { _id: user._id },
        { $set: { last_login_at: new Date() } },
    );

    await createSession(user._id.toString(), remember_me === "on");
    redirect(AFTER_LOGIN_PATH);
}

/**
 * Ends the current device's session and redirects to the login page.
 * @returns Nothing; always redirects to `/login`.
 */
export async function logout(): Promise<void> {
    await deleteSession();
    redirect(LOGIN_PATH);
}
