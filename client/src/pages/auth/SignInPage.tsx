import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignInForm } from "@/components/auth/SignInForm";

export function SignInPage() {
    return (
        <AuthLayout>
            <SignInForm />
        </AuthLayout>
    );
}
