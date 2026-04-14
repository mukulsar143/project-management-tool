import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { useAuth } from "../../../hooks/useAuth";
import { RegisterPayload } from "../types";
import { registerSchema } from "../schemas";

export function RegisterPage() {
  const { isAuthenticated, register: createAccount } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const { formState: { errors, isSubmitting }, handleSubmit, register } = useForm<RegisterPayload>({
    resolver: yupResolver(registerSchema),
    defaultValues: { email: "", password: "", first_name: "", last_name: "" }
  });

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  async function onSubmit(values: RegisterPayload) {
    setServerError("");
    try {
      await createAccount(values);
      navigate("/dashboard", { replace: true });
    } catch {
      setServerError("Could not create account. Check your details and try again.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="w-full max-w-md rounded-md bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Create your workspace</h1>
        <p className="mt-2 text-sm text-slate-600">Track projects and tasks with a clean workflow.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="First name" error={errors.first_name?.message} {...register("first_name")} />
            <Input label="Last name" error={errors.last_name?.message} {...register("last_name")} />
          </div>
          <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
          <Input label="Password" type="password" error={errors.password?.message} {...register("password")} />
          {serverError && <p className="text-sm text-coral">{serverError}</p>}
          <Button className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create account"}
          </Button>
        </form>
        <p className="mt-4 text-sm text-slate-600">
          Already have an account? <Link className="font-semibold text-sky" to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
