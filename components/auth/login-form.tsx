"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { login } from "@/lib/supabase/auth";
import { toast } from "sonner";
import { AlertMessage } from "../ui/AlertMessage";

type AlertType = "success" | "error" | "info";

interface AlertState {
  show: boolean;
  type: AlertType;
  message: string;
  title?: string;
}

export function LoginForm() {
  const [email, setEmail] = useState("demo@spark.com");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    type: "info",
    message: "",
  });

  const router = useRouter();
  const searchParams = useSearchParams();

  const showAlert = (type: AlertType, message: string, title?: string) => {
    setAlert({
      show: true,
      type,
      message,
      title,
    });
  };

  const hideAlert = () => {
    setAlert((prev) => ({ ...prev, show: false }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    hideAlert(); // Hide any previous alerts

    try {
      const result = await login(email, password);

      if (result.type === "success") {
        // Only show toast for success, no AlertMessage
        toast.success(result.message);

        setTimeout(() => {
          const redirectTo = searchParams.get("redirectTo") || "/dashboard";
          router.push(redirectTo);
        }, 1200);
      } else {
        // Show AlertMessage only for errors
        showAlert(
          "error",
          result.message || "Invalid email or password. Please try again.",
          "Login Failed"
        );
      }
    } catch (error) {
      // Show AlertMessage for unexpected errors
      showAlert(
        "error",
        "An unexpected error occurred. Please check your connection and try again.",
        "Connection Error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border-0 bg-gradient-to-br from-white via-slate-50 to-blue-50">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center text-primary mb-2">
          Sign In
        </CardTitle>
        <p className="text-center text-muted-foreground text-sm">
          Welcome back! Enter your credentials to access your account.
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Only show AlertMessage for errors */}
        {alert.show && alert.type === "error" && (
          <AlertMessage
            type={alert.type}
            message={alert.message}
            title={alert.title}
            isVisible={alert.show}
            onClose={hideAlert}
          />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="font-medium">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="focus:ring-primary"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="font-medium">
              Password <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="pr-10 focus:ring-primary"
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full font-semibold tracking-wide"
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className="text-center text-sm pt-2">
          <span className="text-muted-foreground">Don't have an account? </span>
          <Link
            href="/signup"
            className="text-primary hover:underline font-medium"
          >
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
