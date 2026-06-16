"use client"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export default function LoginPage() {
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
      <div className="relative hidden w-3/4 bg-background lg:block">
        <Image
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000"
          alt="Modelo Moda Premium"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
          fill
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-primary-foreground">
          <h2 className="mb-4 font-serif text-4xl font-bold tracking-tight lg:text-5xl">
            Acesso Exclusivo
          </h2>
          <p className="max-w-md text-lg text-white/80">
            Faça login para ter acesso antecipado às novas coleções e benefícios
            especiais para clientes Moda.
          </p>
        </div>
      </div>

      {/* Right Area: Login Form */}
      <div className="flex w-full items-center justify-center bg-background p-8 sm:p-12 lg:w-1/2">
        <div className="w-full max-w-[400px] space-y-8">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
              Bem-vindo de volta
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Insira seus dados abaixo para acessar sua conta
            </p>
          </div>

          <form className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2 text-left">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  placeholder="seu@email.com"
                  type="email"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  className="h-11 rounded-sm border-border focus-visible:ring-black"
                />
              </div>
              <div className="space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="password"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Senha
                  </Label>
                  <Link
                    href="/esqueci-a-senha"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Esqueceu a senha?
                  </Link>
                </div>
                <Input
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  autoComplete="current-password"
                  className="h-11 rounded-sm border-border focus-visible:ring-black"
                />
              </div>
            </div>

            <Button className="h-12 w-full rounded-none bg-primary text-base font-medium text-primary-foreground hover:bg-black/90">
              Entrar
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Ainda não tem uma conta?{" "}
            <Link
              href="/cadastro"
              className="font-semibold text-foreground hover:underline"
            >
              Criar conta
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
