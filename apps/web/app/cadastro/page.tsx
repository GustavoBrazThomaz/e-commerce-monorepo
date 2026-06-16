"use client"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"

export default function CadastroPage() {
  return (
    <div className="relative flex min-h-screen w-full">
      {/* Back to store link */}
      <Link
        href="/"
        className="absolute top-4 left-4 z-10 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar à loja
      </Link>

      {/* Left Area: Image */}
      <div className="relative hidden w-3/4 bg-background lg:block">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2000"
          alt="Comece sua jornada na Moda"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
          fill
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-primary-foreground">
          <h2 className="mb-4 font-serif text-4xl font-bold tracking-tight lg:text-5xl">
            Sua história começa aqui
          </h2>
          <p className="max-w-md text-lg text-primary-foreground/80">
            Junte-se a milhares de clientes que já descobriram uma forma única
            de expressar seu estilo com a Moda.
          </p>
        </div>
      </div>

      {/* Right Area: Register Form */}
      <div className="flex w-full items-center justify-center bg-background p-8 sm:p-12 lg:w-1/2">
        <div className="w-full max-w-[400px] space-y-8">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
              Criar minha conta
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Preencha seus dados para começar
            </p>
          </div>

          <form className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2 text-left">
                <Label
                  htmlFor="full-name"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Nome completo
                </Label>
                <Input
                  id="full-name"
                  placeholder="Seu nome completo"
                  type="text"
                  autoComplete="name"
                  className="h-11 rounded-sm border-border focus-visible:ring-ring"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label
                  htmlFor="register-email"
                  className="text-sm font-medium text-muted-foreground"
                >
                  E-mail
                </Label>
                <Input
                  id="register-email"
                  placeholder="seu@email.com"
                  type="email"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  className="h-11 rounded-sm border-border focus-visible:ring-ring"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label
                  htmlFor="register-password"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Senha
                </Label>
                <Input
                  id="register-password"
                  placeholder="••••••••"
                  type="password"
                  autoComplete="new-password"
                  className="h-11 rounded-sm border-border focus-visible:ring-ring"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label
                  htmlFor="confirm-password"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Confirmar senha
                </Label>
                <Input
                  id="confirm-password"
                  placeholder="••••••••"
                  type="password"
                  autoComplete="new-password"
                  className="h-11 rounded-sm border-border focus-visible:ring-ring"
                />
              </div>
            </div>

            <Button className="h-12 w-full rounded-none bg-primary text-base font-medium text-primary-foreground hover:bg-primary/90">
              Criar minha conta
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Já tem uma conta?{" "}
            <Link
              href="/login"
              className="font-semibold text-foreground hover:underline"
            >
              Entrar
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
