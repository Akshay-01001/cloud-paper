import { useState, type FormEvent } from "react";
import { loginUser, registerUser } from "@/api/apiFunctions";
import { OrDivider } from "@/components/auth/OrDivider";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { SocialAuthButton } from "@/components/auth/SocialAuthButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthFormProps = {
    mode: "sign-in" | "sign-up";
};

export function AuthForm({ mode }: AuthFormProps) {
    const isSignUp = mode === "sign-up";
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            if (isSignUp) {
                await registerUser(formData);
            } else {
                await loginUser({
                    email: formData.email,
                    password: formData.password,
                });
            }

            window.history.pushState({}, "", "/editor");
            window.dispatchEvent(new PopStateEvent("popstate"));
            window.scrollTo({ top: 0, behavior: "instant" });
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="w-full max-w-sm">
            <div className="space-y-1.5">
                <h1 className="text-[2rem] leading-tight font-bold tracking-tight text-ink">
                    {isSignUp ? "Create your account" : "Welcome back"}
                </h1>
                <p className="text-sm text-ink-muted">
                    {isSignUp
                        ? "Sign up to start writing with your team."
                        : "Log in to keep writing with your team."}
                </p>
            </div>

            <div className="mt-7 space-y-5">
                <SocialAuthButton label="Continue with Google" />

                <OrDivider
                    text={
                        isSignUp
                            ? "or sign up with email"
                            : "or log in with email"
                    }
                />

                <form className="space-y-4" noValidate onSubmit={handleSubmit}>
                    {isSignUp && (
                        <div className="space-y-2">
                            <Label htmlFor="full-name">Full name</Label>
                            <Input
                                id="full-name"
                                name="name"
                                type="text"
                                placeholder="Your name"
                                autoComplete="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        name: e.target.value,
                                    }))
                                }
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@company.com"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    email: e.target.value,
                                }))
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <Label htmlFor="password">Password</Label>
                            {!isSignUp && (
                                <a
                                    href="#forgot-password"
                                    className="text-sm font-medium text-primary transition-colors hover:text-primary-hover hover:underline"
                                >
                                    Forgot password?
                                </a>
                            )}
                        </div>
                        <PasswordInput
                            id="password"
                            name="password"
                            placeholder="Your password"
                            autoComplete={
                                isSignUp ? "new-password" : "current-password"
                            }
                            value={formData.password}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    password: e.target.value,
                                }))
                            }
                        />
                    </div>

                    <div className="flex items-center gap-2.5 pt-0.5">
                        <Checkbox id="remember-me" defaultChecked />
                        <Label
                            htmlFor="remember-me"
                            className="cursor-pointer font-normal text-ink-muted"
                        >
                            Keep me logged in on this device
                        </Label>
                    </div>

                    <Button type="submit" size="lg" className="mt-1 w-full">
                        {isSignUp ? "Create account" : "Log in"}
                    </Button>
                </form>
            </div>

            <div className="mt-7 space-y-2 text-center text-sm text-ink-muted">
                <p>
                    {isSignUp ? "Already have an account? " : "New here? "}
                    <a
                        href={isSignUp ? "/sign-in" : "/sign-up"}
                        className="font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
                    >
                        {isSignUp ? "Log in" : "Create an account"}
                    </a>
                </p>
                <p>
                    Company account?{" "}
                    <a
                        href="#sso"
                        className="font-medium text-ink transition-colors hover:underline"
                    >
                        Log in with single sign-on
                    </a>
                </p>
            </div>
        </div>
    );
}
