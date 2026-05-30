"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { COPY } from "@/lib/copy";
import { cn } from "@/lib/utils";
import {
  loginSchema,
  recoverySchema,
  signupSchema,
  type LoginValues,
  type RecoveryValues,
  type SignupValues,
} from "@/lib/validators/auth";

type AuthView = "login" | "signup" | "recovery" | "success";
type SuccessKind = "signup" | "recovery";

type LoginErrors = Partial<Record<keyof LoginValues, string>>;
type SignupErrors = Partial<Record<keyof SignupValues, string>>;
type RecoveryErrors = Partial<Record<keyof RecoveryValues, string>>;

export function AuthExperience() {
  const [view, setView] = useState<AuthView>("login");
  const [successKind, setSuccessKind] = useState<SuccessKind>("signup");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const [loginValues, setLoginValues] = useState<LoginValues>({
    email: "",
    password: "",
  });
  const [signupValues, setSignupValues] = useState<SignupValues>({
    firstName: "",
    lastName: "",
    brideName: "",
    groomName: "",
    email: "",
  });
  const [recoveryValues, setRecoveryValues] = useState<RecoveryValues>({
    email: "",
  });

  const [loginErrors, setLoginErrors] = useState<LoginErrors>({});
  const [signupErrors, setSignupErrors] = useState<SignupErrors>({});
  const [recoveryErrors, setRecoveryErrors] = useState<RecoveryErrors>({});
  const [loginNotice, setLoginNotice] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  function clearFeedback() {
    setLoginErrors({});
    setSignupErrors({});
    setRecoveryErrors({});
    setLoginNotice(null);
    setSuccessNotice(null);
  }

  function openView(nextView: Exclude<AuthView, "success">) {
    clearFeedback();
    setView(nextView);
  }

  function handleLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoginErrors({});
    setLoginNotice(COPY.auth.login.readyNotice || "Giriş yapılıyor...");

    // Simulate login delay and redirect immediately without strict validation
    setTimeout(() => {
      router.push("/panel");
    }, 400);
  }

  function handleSignupSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = signupSchema.safeParse(signupValues);
    if (!result.success) {
      const nextErrors: SignupErrors = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof SignupValues;
        nextErrors[key] = issue.message;
      }

      setSignupErrors(nextErrors);
      return;
    }

    clearFeedback();
    setSubmittedEmail(signupValues.email);
    setRecoveryValues({ email: signupValues.email });
    setSuccessKind("signup");
    setTimeout(() => {
      setSuccessNotice(null);
      setView("success");
    }, 800);
  }

  function handleRecoverySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = recoverySchema.safeParse(recoveryValues);
    if (!result.success) {
      const nextErrors: RecoveryErrors = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof RecoveryValues;
        nextErrors[key] = issue.message;
      }

      setRecoveryErrors(nextErrors);
      return;
    }

    clearFeedback();
    setSubmittedEmail(recoveryValues.email);
    setSuccessKind("recovery");
    setView("success");
  }

  function handleResendSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = recoverySchema.safeParse(recoveryValues);
    if (!result.success) {
      const nextErrors: RecoveryErrors = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof RecoveryValues;
        nextErrors[key] = issue.message;
      }

      setRecoveryErrors(nextErrors);
      setSuccessNotice(null);
      return;
    }

    setRecoveryErrors({});
    setSubmittedEmail(recoveryValues.email);
    setSuccessNotice(COPY.auth.success.resendSuccess);
  }

  const isLogin = view === "login";
  const isSignup = view === "signup";
  const isRecovery = view === "recovery";
  const isSuccess = view === "success";

  return (
    <section className="relative z-10 px-6 pb-16 pt-8 sm:px-8 md:px-12 bg-[#FCFBF9] min-h-[calc(100vh-80px)] flex flex-col items-center justify-start">
      <div className="mx-auto grid max-w-[1400px] w-full lg:grid-cols-2 shadow-2xl border border-[#D8D0C5]">
        <div className="order-2 lg:order-1 relative overflow-hidden group min-h-[600px] lg:min-h-[800px] flex flex-col justify-center">
          <div
            className={cn(
              "absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out",
              view === "signup" ? "scale-105 opacity-90" : "scale-100 opacity-100"
            )}
            style={{ backgroundImage: "url('/images/auth.png')" }}
          />
          <div className="absolute inset-0 bg-black/50 mix-blend-multiply transition-opacity duration-1000 group-hover:opacity-80" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(26,21,20,0.2),rgba(26,21,20,0.9))]" />

          <div className="relative z-10 p-12 md:p-16 lg:p-24 text-white">

            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276] mb-8 block">
              {COPY.auth.aside.badge}
            </span>

            <h1 className="mt-8 font-heading text-4xl font-light leading-tight text-white md:text-5xl lg:text-6xl">
              {COPY.auth.aside.title}
            </h1>
            <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-[#D8D0C5] italic">
              {COPY.auth.aside.subtitle}
            </p>

            <div className="mt-16 grid gap-12 sm:grid-cols-2 border-t border-white/10 pt-12">
              {COPY.auth.aside.highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                >
                  <p className="font-heading text-2xl font-light text-white">{item.title}</p>
                  <p className="mt-4 font-body text-sm leading-[1.8] text-[#8C8276]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="order-1 bg-white p-12 md:p-16 lg:p-24 lg:order-2 flex flex-col justify-center min-h-[950px]"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
        >
          <div className="flex items-center justify-between border-b border-[#D8D0C5] pb-8 mb-12">
            <div className="flex items-center gap-4">
              <div>
                <p className="font-heading text-2xl font-light text-[#1A1514]">
                  {COPY.brand.name}
                </p>
                <p className="font-body text-[9px] font-bold uppercase tracking-[0.2em] text-[#8C8276] mt-1">
                  {isLogin
                    ? COPY.auth.login.eyebrow
                    : isSignup
                      ? COPY.auth.signup.eyebrow
                      : isRecovery
                        ? COPY.auth.recovery.eyebrow
                        : COPY.auth.layout.secureBadge}
                </p>
              </div>
            </div>

            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#1A1514]">
              {COPY.auth.layout.secureBadge}
            </span>
          </div>

          {!isSuccess && (
            <div className="flex items-center gap-8 mb-12">
              <AuthTab
                active={isLogin}
                disabled={isPending}
                label={COPY.auth.tabs.login}
                onClick={() => openView("login")}
              />
              <AuthTab
                active={isSignup}
                disabled={isPending}
                label={COPY.auth.tabs.signup}
                onClick={() => openView("signup")}
              />
            </div>
          )}

          <div className="mt-8">
            {isLogin && (
              <form className="grid gap-6" onSubmit={handleLoginSubmit}>
                <AuthHeader
                  title={COPY.auth.login.title}
                  subtitle={COPY.auth.login.subtitle}
                />

                <Field
                  error={loginErrors.email}
                  label={COPY.auth.login.email}
                >
                  <input
                    autoComplete="email"
                    className={inputClassName}
                    name="email"
                    onChange={(event) =>
                      setLoginValues((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    placeholder={COPY.auth.login.emailPlaceholder}
                    type="email"
                    value={loginValues.email}
                  />
                </Field>

                <Field
                  error={loginErrors.password}
                  label={COPY.auth.login.password}
                >
                  <div className="relative">
                    <input
                      autoComplete="current-password"
                      className={cn(inputClassName, "pr-24")}
                      name="password"
                      onChange={(event) =>
                        setLoginValues((current) => ({
                          ...current,
                          password: event.target.value,
                        }))
                      }
                      placeholder={COPY.auth.login.passwordPlaceholder}
                      type={showPassword ? "text" : "password"}
                      value={loginValues.password}
                    />
                    <button
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 font-body text-xs font-medium text-stone-500 transition-colors hover:bg-linen-100 hover:text-stone-900"
                      onClick={() => setShowPassword((current) => !current)}
                      type="button"
                    >
                      {showPassword ? "Gizle" : "Göster"}
                    </button>
                  </div>
                </Field>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-4">
                  <label className="inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-widest text-[#8C8276] cursor-pointer">
                    <input
                      checked={rememberMe}
                      className="h-4 w-4 rounded-none border-[#D8D0C5] accent-[#1A1514]"
                      onChange={(event) => setRememberMe(event.target.checked)}
                      type="checkbox"
                    />
                    {COPY.auth.login.remember}
                  </label>

                  <button
                    className="font-body text-[10px] font-bold uppercase tracking-widest text-[#1A1514] border-b border-[#1A1514] pb-0.5 hover:text-[#8C8276] hover:border-[#8C8276] transition-colors"
                    onClick={() => openView("recovery")}
                    type="button"
                  >
                    {COPY.auth.login.forgot}
                  </button>
                </div>

                {loginNotice && (
                  <div className="border border-[#1A1514] bg-transparent px-5 py-4 font-body text-sm font-bold uppercase tracking-widest text-[#1A1514]">
                    {loginNotice}
                  </div>
                )}

                <button
                  className={primaryButtonClassName}
                  disabled={isPending}
                  type="submit"
                >
                  {COPY.auth.login.cta}
                </button>

                <p className="text-center font-body text-sm text-stone-500">
                  {COPY.auth.login.helper}{" "}
                  <button
                    className="font-medium text-stone-900 underline underline-offset-4"
                    onClick={() => openView("signup")}
                    type="button"
                  >
                    {COPY.auth.login.helperCta}
                  </button>
                </p>
              </form>
            )}

            {isSignup && (
              <form className="grid gap-6" onSubmit={handleSignupSubmit}>
                <AuthHeader
                  title={COPY.auth.signup.title}
                  subtitle={COPY.auth.signup.subtitle}
                />

                <div className="grid gap-5 md:grid-cols-2">
                  <Field
                    error={signupErrors.firstName}
                    label={COPY.auth.signup.firstName}
                  >
                    <input
                      autoComplete="given-name"
                      className={inputClassName}
                      name="firstName"
                      onChange={(event) =>
                        setSignupValues((current) => ({
                          ...current,
                          firstName: event.target.value,
                        }))
                      }
                      placeholder={COPY.auth.signup.placeholders.firstName}
                      value={signupValues.firstName}
                    />
                  </Field>

                  <Field
                    error={signupErrors.lastName}
                    label={COPY.auth.signup.lastName}
                  >
                    <input
                      autoComplete="family-name"
                      className={inputClassName}
                      name="lastName"
                      onChange={(event) =>
                        setSignupValues((current) => ({
                          ...current,
                          lastName: event.target.value,
                        }))
                      }
                      placeholder={COPY.auth.signup.placeholders.lastName}
                      value={signupValues.lastName}
                    />
                  </Field>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Field
                    error={signupErrors.brideName}
                    label={COPY.auth.signup.brideName}
                  >
                    <input
                      className={inputClassName}
                      name="brideName"
                      onChange={(event) =>
                        setSignupValues((current) => ({
                          ...current,
                          brideName: event.target.value,
                        }))
                      }
                      placeholder={COPY.auth.signup.placeholders.brideName}
                      value={signupValues.brideName}
                    />
                  </Field>

                  <Field
                    error={signupErrors.groomName}
                    label={COPY.auth.signup.groomName}
                  >
                    <input
                      className={inputClassName}
                      name="groomName"
                      onChange={(event) =>
                        setSignupValues((current) => ({
                          ...current,
                          groomName: event.target.value,
                        }))
                      }
                      placeholder={COPY.auth.signup.placeholders.groomName}
                      value={signupValues.groomName}
                    />
                  </Field>
                </div>

                <Field
                  error={signupErrors.email}
                  label={COPY.auth.signup.email}
                >
                  <input
                    autoComplete="email"
                    className={inputClassName}
                    name="email"
                    onChange={(event) =>
                      setSignupValues((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    placeholder={COPY.auth.signup.placeholders.email}
                    type="email"
                    value={signupValues.email}
                  />
                </Field>

                <button
                  className={primaryButtonClassName}
                  disabled={isPending}
                  type="submit"
                >
                  {COPY.auth.signup.cta}
                </button>

                <p className="text-center font-body text-sm text-stone-500">
                  {COPY.auth.signup.helper}{" "}
                  <button
                    className="font-medium text-stone-900 underline underline-offset-4"
                    onClick={() => openView("login")}
                    type="button"
                  >
                    {COPY.auth.signup.helperCta}
                  </button>
                </p>
              </form>
            )}

            {isRecovery && (
              <form className="grid gap-6" onSubmit={handleRecoverySubmit}>
                <AuthHeader
                  title={COPY.auth.recovery.title}
                  subtitle={COPY.auth.recovery.subtitle}
                />

                <Field
                  error={recoveryErrors.email}
                  label={COPY.auth.recovery.email}
                >
                  <input
                    autoComplete="email"
                    className={inputClassName}
                    name="email"
                    onChange={(event) =>
                      setRecoveryValues({ email: event.target.value })
                    }
                    placeholder={COPY.auth.recovery.placeholder}
                    type="email"
                    value={recoveryValues.email}
                  />
                </Field>

                <button
                  className={primaryButtonClassName}
                  disabled={isPending}
                  type="submit"
                >
                  {COPY.auth.recovery.cta}
                </button>

                <p className="text-center font-body text-sm text-stone-500">
                  {COPY.auth.recovery.helper}{" "}
                  <button
                    className="font-medium text-stone-900 underline underline-offset-4"
                    onClick={() => openView("login")}
                    type="button"
                  >
                    {COPY.auth.recovery.helperCta}
                  </button>
                </p>
              </form>
            )}

            {isSuccess && (
              <div className="grid gap-8">
                <div className="rounded-[2.25rem] border border-linen-200 bg-linen-50/85 px-6 py-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] md:px-10 md:py-10">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white shadow-sm">
                    <SuccessSeal />
                  </div>

                  <h2 className="mt-8 font-heading text-4xl font-light text-stone-900 md:text-5xl">
                    {successKind === "signup"
                      ? COPY.auth.success.signupTitle
                      : COPY.auth.success.recoveryTitle}
                  </h2>
                  <p className="mx-auto mt-5 max-w-2xl font-body text-base leading-[1.9] text-stone-500 md:text-lg">
                    {successKind === "signup"
                      ? COPY.auth.success.signupBody(submittedEmail)
                      : COPY.auth.success.recoveryBody(submittedEmail)}
                  </p>

                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                      className={primaryButtonClassName}
                      href="/"
                    >
                      {COPY.auth.success.primaryCta}
                    </Link>
                    <button
                      className="inline-flex items-center justify-center rounded-full border border-linen-300 bg-white px-6 py-4 font-body text-base font-medium text-stone-700 transition-all hover:-translate-y-0.5 hover:border-stone-400 hover:text-stone-900"
                      onClick={() => openView("login")}
                      type="button"
                    >
                      {COPY.auth.success.secondaryCta}
                    </button>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-linen-200 bg-white/70 px-5 py-6 md:px-6">
                  <div className="mb-5 border-b border-linen-200 pb-4">
                    <p className="font-heading text-2xl font-light text-stone-900">
                      {COPY.auth.success.resendLabel}
                    </p>
                    <p className="mt-2 font-body text-sm leading-[1.8] text-stone-500">
                      {COPY.auth.success.resendNotice}
                    </p>
                  </div>

                  <form className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={handleResendSubmit}>
                    <div>
                      <input
                        autoComplete="email"
                        className={inputClassName}
                        name="resendEmail"
                        onChange={(event) =>
                          setRecoveryValues({ email: event.target.value })
                        }
                        placeholder={COPY.auth.success.resendPlaceholder}
                        type="email"
                        value={recoveryValues.email}
                      />
                      {recoveryErrors.email && (
                        <p className="mt-2 font-body text-sm text-rose-600">
                          {recoveryErrors.email}
                        </p>
                      )}
                    </div>

                    <button
                      className="inline-flex items-center justify-center rounded-full bg-stone-900 px-6 py-4 font-body text-base font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-stone-700"
                      type="submit"
                    >
                      {COPY.auth.success.resendCta}
                    </button>
                  </form>

                  {successNotice && (
                    <p className="mt-4 rounded-[1.3rem] border border-sage-200 bg-sage-50 px-4 py-3 font-body text-sm text-sage-700">
                      {successNotice}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8">
      <h2 className="font-heading text-4xl font-light leading-[1.05] text-[#1A1514] md:text-5xl">
        {title}
      </h2>
      <p className="mt-6 max-w-xl font-body text-base leading-[1.85] text-[#7A7268] italic">
        {subtitle}
      </p>
    </div>
  );
}

function AuthTab({
  active,
  disabled,
  label,
  onClick,
}: {
  active: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={cn(
        "pb-2 font-body text-[10px] font-bold uppercase tracking-[0.2em] transition-all",
        active
          ? "border-b border-[#1A1514] text-[#1A1514]"
          : "border-b border-transparent text-[#8C8276] hover:text-[#1A1514]"
      )}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function Field({
  children,
  error,
  label,
}: {
  children: React.ReactNode;
  error?: string;
  label: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="font-body text-[9px] font-bold uppercase tracking-widest text-[#8C8276]">{label}</span>
      {children}
      {error && <span className="font-body text-xs text-rose-600 mt-1">{error}</span>}
    </label>
  );
}

function PreviewCard({
  eyebrow,
  title,
  items,
  tone,
}: {
  eyebrow: string;
  title: string;
  items: readonly string[];
  tone: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "rounded-[1.8rem] border p-5",
        tone === "dark"
          ? "border-white/12 bg-white/7 text-white"
          : "border-sage-300/20 bg-sage-50/10 text-white"
      )}
    >
      <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
        {eyebrow}
      </p>
      <p className="mt-3 font-heading text-2xl font-light text-white">{title}</p>

      <div className="mt-4 grid gap-3">
        {items.map((item) => (
          <div
            key={item}
            className={cn(
              "flex items-center gap-3 rounded-[1.2rem] px-3.5 py-3",
              tone === "dark" ? "bg-black/16" : "bg-white/7"
            )}
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/12">
              <span className="h-2 w-2 rounded-full bg-sage-300" />
            </span>
            <span className="font-body text-sm text-white/80">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EnvelopeStamp() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path
        d="m6 8 4.84 4.03a1.8 1.8 0 0 0 2.32 0L18 8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function SuccessSeal() {
  return (
    <svg aria-hidden="true" className="h-9 w-9 text-stone-700" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="m6 8 4.84 4.03a1.8 1.8 0 0 0 2.32 0L18 8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="m9.2 4.8 1.2-1 1.6.8 1.6-.8 1.16.98"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const inputClassName =
  "w-full border-b border-[#D8D0C5] bg-transparent px-0 py-3 font-body text-lg text-[#1A1514] outline-none transition-colors placeholder:text-[#EFEBE5] focus:border-[#1A1514]";

const primaryButtonClassName =
  "inline-flex items-center justify-center bg-[#1A1514] px-8 py-4 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#D8D0C5] hover:text-[#1A1514] disabled:pointer-events-none disabled:opacity-70 mt-4";
