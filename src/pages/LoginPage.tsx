import { useEffect } from "react";
import { useNavigate } from "react-router";
import { BriefcaseMedical } from "lucide-react";
import { useAuth } from "@/features/auth/presentation/useAuth";
import { LoginForm } from "@/features/auth/presentation/LoginForm";
import { useSettings } from "@/shared/hooks/useSettings";
import { useAppLanguage } from "@/core/i18n/useAppLanguage";
import { useTranslation } from "react-i18next";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { settings } = useSettings();
  const { language, setLanguage, languages } = useAppLanguage();
  const { t } = useTranslation("auth");
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard-clinic", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (values: { userName: string; password: string }) => {
    await login(values);
    navigate("/dashboard-clinic", { replace: true });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-linear-to-br from-surface via-blue-50 to-surface dark:via-slate-800 p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] bg-size[20px_20px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,black_20%,transparent_70%)]" />

      {/* Card */}
      <div className="relative w-full max-w-md">
        {/* Gradient top bar */}
        <div className="h-1.5 w-full rounded-t-2xl bg-linear-to-r from-primary dark:from-primary-dark via-primary/70 to-transparent" />

        <div className="rounded-b-2xl rounded-tr-2xl bg-surface backdrop-blur-xl border border-border shadow-2xl shadow-primary/5 dark:shadow-primary/10 px-8 py-10 sm:px-10">
          <div className="mb-5 flex justify-end">
            <label htmlFor="login-language" className="sr-only">{t("language")}</label>
            <select
              id="login-language"
              aria-label={t("language")}
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>{item.nativeName}</option>
              ))}
            </select>
          </div>

          {/* Logo */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-company-logo-background shadow-lg shadow-primary/20 dark:shadow-primary/10 ring-1 ring-primary/10">
              {settings.branding.logoUrl ? (
                <img src={settings.branding.logoUrl} alt={settings.company.name} className="size-10 rounded-xl object-contain" />
              ) : (
                <BriefcaseMedical className="size-7 text-white" />
              )}
            </div>
            <h1 className="text-xl font-bold text-company-name">
              {settings.company.name}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              {t("login_subtitle")}
            </p>
          </div>

          {/* Form */}
          <LoginForm
            onSubmit={handleLogin}
            labels={{
              username: t("username"),
              usernamePlaceholder: t("username_placeholder"),
              usernameRequired: t("username_required"),
              password: t("password"),
              passwordPlaceholder: t("password_placeholder"),
              passwordRequired: t("password_required"),
              submit: t("submit"),
              submitting: t("submitting"),
              forgotPassword: t("forgot_password"),
              loginError: t("login_error"),
              showPassword: t("show_password"),
              hidePassword: t("hide_password"),
            }}
          />
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-ink dark:text-ink-muted">
          &copy; {new Date().getFullYear()} {settings.company.name}. {t("copyright")}
        </p>
      </div>
    </div>
  );
}
