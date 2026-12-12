"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthField } from "@/components/auth/auth-field";
import { getApiErrorMessage } from "@/lib/api-error";
import { registerSchema, type RegisterValues } from "@/schemas/auth";
import { register as registerAccount } from "@/services/auth";

export default function Register() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: RegisterValues) {
    setServerError(null);

    try {
      await registerAccount(data);
      router.push("/");
      router.refresh();
    } catch (error) {
      setServerError(
        getApiErrorMessage(error, "Could not create your account."),
      );
    }
  }

  return (
    <div className="mx-auto w-full max-w-[544px] bg-white px-6 py-[50px] shadow-[0_0_25px_10px_#F8F8FB] sm:px-[56px]">
      <h2 className="text-center font-sans text-[32px] font-bold leading-tight text-black">
        Register
      </h2>
      <p className="mt-1 text-center font-body text-[17px] text-[#9096B2]">
        Please register using account detail below.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-[37px]" noValidate>
        <div className="flex flex-col gap-[23px]">
          <AuthField
            id="firstName"
            label="First name"
            autoComplete="given-name"
            placeholder="First Name"
            error={errors.firstName?.message}
            {...register("firstName")}
          />
          <AuthField
            id="lastName"
            label="Last name"
            autoComplete="family-name"
            placeholder="Last Name"
            error={errors.lastName?.message}
            {...register("lastName")}
          />
          <AuthField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="Email Address"
            error={errors.email?.message}
            {...register("email")}
          />
          <AuthField
            id="phone"
            label="Phone (optional)"
            type="tel"
            autoComplete="tel"
            placeholder="Phone (optional)"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <AuthField
            id="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="Password"
            error={errors.password?.message}
            {...register("password")}
          />
          <AuthField
            id="confirmPassword"
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            placeholder="Confirm Password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>

        <div className="mt-[28px] flex flex-col gap-5">
        {serverError ? (
          <p
            className="border border-red-200 bg-red-50 px-3.5 py-2.5 font-body text-sm text-red-700"
            role="alert"
          >
            {serverError}
          </p>
        ) : null}
          <button type="submit" disabled={isSubmitting} className="h-[47px] w-full rounded-[3px] bg-[#FB2E86] font-body text-[17px] font-bold text-white transition-colors hover:bg-[#e02172] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E33E0] disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? "Creating account…" : "Sign Up"}
          </button>
        </div>
      </form>

      <p className="mt-[28px] text-center font-body text-[17px] text-[#9096B2]">
        Already have an Account?{" "}
        <Link href="/login" className="hover:text-[#FB2E86]">
          Sign in
        </Link>
      </p>
    </div>
  );
}
