"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { Button } from "@/src/shared/ui/button";
import { Input } from "@/src/shared/ui/input";
import { Label } from "@/src/shared/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      console.log("Login data:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push("/app");
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-primary/5 to-accent/10 p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="mb-8 text-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              С возвращением
            </h2>
            <p className="text-muted-foreground">
              Войдите в свой аккаунт, чтобы продолжить
            </p>
          </div>
        </div>

        <div className="bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl p-6 sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group mb-6"
          >
            <div className="flex items-center justify-center size-8 rounded-lg bg-muted/50 border border-border/50 group-hover:bg-muted group-hover:border-border group-hover:shadow-sm transition-all">
              <ArrowLeft className="size-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span>Вернуться на главную</span>
          </Link>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">
                Email адрес
              </Label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Mail className="size-5" />
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  disabled={isLoading}
                  {...register("email", {
                    required: "Email обязателен для заполнения",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Некорректный email адрес",
                    },
                  })}
                  className={`pl-11 h-12 rounded-xl bg-background/50 border-border/60 focus:border-primary focus:bg-background transition-all ${
                    errors.email
                      ? "border-destructive focus:border-destructive"
                      : ""
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold">
                Пароль
              </Label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Lock className="size-5" />
                </div>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={isLoading}
                  {...register("password", {
                    required: "Пароль обязателен для заполнения",
                    minLength: {
                      value: 6,
                      message: "Пароль должен содержать минимум 6 символов",
                    },
                  })}
                  className={`pl-11 pr-11 h-12 rounded-xl bg-background/50 border-border/60 focus:border-primary focus:bg-background transition-all ${
                    errors.password
                      ? "border-destructive focus:border-destructive"
                      : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                  tabIndex={-1}
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="size-4 rounded border-input text-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
                  disabled={isLoading}
                />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Запомнить меня
                </span>
              </label>
              <Link
                href="/forgot-password"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
                tabIndex={isLoading ? -1 : 0}
              >
                Забыли пароль?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25 transition-all group"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Вход в систему...
                </>
              ) : (
                <>
                  Войти
                  <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background/80 px-2 text-muted-foreground">
                или
              </span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Нет аккаунта?{" "}
              <Link
                href="/register"
                className="text-primary hover:text-primary/80 font-semibold transition-colors inline-flex items-center gap-1"
                tabIndex={isLoading ? -1 : 0}
              >
                Зарегистрироваться
                <Sparkles className="size-3.5" />
              </Link>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-border/50">
            <div className="text-xs text-center text-muted-foreground space-y-2">
              <p className="font-medium">Нужна помощь?</p>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <span>Свяжитесь с администратором или</span>
                <a
                  href="mailto:support@e-apc.ru"
                  className="text-primary hover:underline font-medium"
                >
                  support@e-apc.ru
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8 max-w-sm mx-auto leading-relaxed">
          Входя в систему, вы соглашаетесь с{" "}
          <Link
            href="/terms"
            className="underline hover:text-foreground transition-colors"
          >
            условиями использования
          </Link>{" "}
          и{" "}
          <Link
            href="/privacy"
            className="underline hover:text-foreground transition-colors"
          >
            политикой конфиденциальности
          </Link>
        </p>
      </div>
    </div>
  );
}
