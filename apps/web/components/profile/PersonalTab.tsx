"use client"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Check } from "lucide-react"
import { useState } from "react"

export function PersonalTab() {
  const [saved, setSaved] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }}
      className="max-w-lg space-y-5"
    >
      <div className="space-y-2">
        <Label htmlFor="profile-name">Nome completo</Label>
        <Input id="profile-name" defaultValue="Gustavo B. Thomaz" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="profile-email">E-mail</Label>
        <Input
          id="profile-email"
          type="email"
          defaultValue="gustavo@exemplo.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="profile-phone">Telefone</Label>
        <Input
          id="profile-phone"
          placeholder="(11) 99999-9999"
          defaultValue="(11) 98765-4321"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="profile-cpf">CPF</Label>
        <Input id="profile-cpf" placeholder="000.000.000-00" />
      </div>
      <div className="border-t border-border pt-5">
        <h3 className="mb-4 text-sm font-semibold text-foreground">
          Alterar Senha
        </h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profile-current-password">Senha atual</Label>
            <Input
              id="profile-current-password"
              type="password"
              placeholder="••••••••"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-new-password">Nova senha</Label>
            <Input
              id="profile-new-password"
              type="password"
              placeholder="••••••••"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-confirm-password">
              Confirmar nova senha
            </Label>
            <Input
              id="profile-confirm-password"
              type="password"
              placeholder="••••••••"
            />
          </div>
        </div>
      </div>
      <div className="pt-2">
        <Button type="submit">
          {saved ? (
            <>
              <Check className="mr-2 h-4 w-4" /> Salvo!
            </>
          ) : (
            "Salvar Alterações"
          )}
        </Button>
      </div>
    </form>
  )
}
