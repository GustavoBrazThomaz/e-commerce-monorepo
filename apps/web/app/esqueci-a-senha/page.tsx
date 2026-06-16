"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@workspace/ui/components/input-otp";

type Step = "email" | "otp" | "nova-senha";

export default function EsqueciASenhaPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [otp, setOtp] = useState("");

  function handleOtpChange(value: string) {
    setOtp(value);
    if (value.length === 6) {
      setStep("nova-senha");
    }
  }

  function handleBackClick() {
    if (step === "email") return; // link handles navigation to /login
    if (step === "otp") setStep("email");
    if (step === "nova-senha") setStep("otp");
  }

  const backHref = step === "email" ? "/login" : undefined;

  return (
    <div className="flex min-h-screen w-full items-start justify-center bg-background px-4 pt-20 pb-8">
      <div className="w-full max-w-md">
        {/* Back link */}
        {backHref ? (
          <Link
            href={backHref}
            className="mb-8 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleBackClick}
            className="mb-8 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
        )}

        {/* Step 1 – E-mail */}
        {step === "email" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
                Esqueci minha senha
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Digite seu e-mail e enviaremos um código de verificação.
              </p>
            </div>

            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setStep("otp");
              }}
            >
              <div className="space-y-2">
                <Label
                  htmlFor="forgot-email"
                  className="text-sm font-medium text-muted-foreground"
                >
                  E-mail
                </Label>
                <Input
                  id="forgot-email"
                  type="email"
                  placeholder="seu@email.com"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  className="h-11 rounded-sm border-border focus-visible:ring-ring"
                />
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-none bg-primary text-base font-medium text-primary-foreground hover:bg-primary/90"
              >
                Enviar código
              </Button>
            </form>
          </div>
        )}

        {/* Step 2 – OTP */}
        {step === "otp" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
                Código de verificação
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Enviamos um código de 6 dígitos para o seu e-mail.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={handleOtpChange}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Não recebeu o código?{" "}
                <button
                  type="button"
                  onClick={() => setOtp("")}
                  className="font-semibold text-foreground hover:underline"
                >
                  Reenviar código
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 – Nova senha */}
        {step === "nova-senha" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
                Nova senha
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Escolha uma senha segura para a sua conta.
              </p>
            </div>

            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                router.push("/login");
              }}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="new-password"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Nova senha
                  </Label>
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="h-11 rounded-sm border-border focus-visible:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="confirm-new-password"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Confirmar nova senha
                  </Label>
                  <Input
                    id="confirm-new-password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="h-11 rounded-sm border-border focus-visible:ring-ring"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-none bg-primary text-base font-medium text-primary-foreground hover:bg-primary/90"
              >
                Redefinir senha
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
