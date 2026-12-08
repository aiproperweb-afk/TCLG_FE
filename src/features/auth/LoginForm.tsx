"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { loginSchema, type LoginFormValues } from "@/schemas/login.schema";
import { ApiError } from "@/services/api";

const label = "font-figtree text-[15px] font-medium text-ink";
const field =
  "h-13 w-full rounded-[7px] border border-transparent bg-field px-4 text-[15px] text-black outline-none transition placeholder:text-black/50 focus:border-brand focus:ring-2 focus:ring-brand/25 aria-invalid:border-red-500";
const errorCls = "text-sm text-red-600";

export function LoginForm() {
  const router = useRouter();
  const { login, status } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  // Already signed in → straight to the dashboard.
  useEffect(() => {
    if (status === "authenticated") router.replace(ROUTES.admin.dashboard);
  }, [status, router]);

  const onSubmit = async ({ email, password }: LoginFormValues) => {
    setFormError(null);
    try {
      await login(email, password);
      router.replace(ROUTES.admin.dashboard);
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      {formError && (
        <div role="alert" className="flex items-start gap-2.5 rounded-[7px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {formError}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="login-email" className={label}>
          Email
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          aria-invalid={!!errors.email}
          className={field}
          {...register("email")}
        />
        {errors.email && <p className={errorCls}>{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="login-password" className={label}>
          Password
        </label>
        <div className="relative">
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={!!errors.password}
            className={cn(field, "pr-12")}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-md text-ink/60 hover:text-ink"
          >
            {showPassword ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
          </button>
        </div>
        {errors.password && <p className={errorCls}>{errors.password.message}</p>}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="size-5 animate-spin" /> Signing in…
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  );
}
