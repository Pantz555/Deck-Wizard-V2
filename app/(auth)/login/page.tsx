import { LoginForm } from "@/components/auth/login-form";
import Link from "next/link";
import { Suspense } from "react";

function LoginFormWrapper() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

export default function LoginPage() {
  return (
    <div>
      <LoginFormWrapper />
    </div>
  );
}
