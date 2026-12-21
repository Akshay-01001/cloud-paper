import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignUpForm } from "@/components/auth/SignUpForm";

export function SignUpPage() {
    return (
        <AuthLayout>
            <SignUpForm />
        </AuthLayout>
    );
}
