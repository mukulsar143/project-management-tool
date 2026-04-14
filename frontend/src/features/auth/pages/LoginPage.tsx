import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { useAuth } from "../../../hooks/useAuth";
import { LoginPayload } from "../types";
import { loginSchema } from "../schemas";

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState("");
  const from = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";
  const { formState: { errors, isSubmitting }, handleSubmit, register } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  async function onSubmit(values: LoginPayload) {
    setServerError("");
    try {
      await login(values);
      navigate(from, { replace: true });
    } catch {
      setServerError("Invalid email or password.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="w-full max-w-md rounded-md bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to manage projects and tasks.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
          <Input label="Password" type="password" error={errors.password?.message} {...register("password")} />
          {serverError && <p className="text-sm text-coral">{serverError}</p>}
          <Button className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <p className="mt-4 text-sm text-slate-600">
          New here? <Link className="font-semibold text-sky" to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
