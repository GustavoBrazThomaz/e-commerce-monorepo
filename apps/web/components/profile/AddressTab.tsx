import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Trash2, Plus, Check } from "lucide-react"
import { useState } from "react"
import { INITIAL_ADDRESSES } from "./mocks"

export function AddressesTab() {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    label: "",
    street: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    zip: "",
  })

  const handleAdd = () => {
    if (!form.street || !form.city) return
    setAddresses([...addresses, { ...form, id: Date.now().toString() }])
    setForm({
      label: "",
      street: "",
      complement: "",
      neighborhood: "",
      city: "",
      state: "",
      zip: "",
    })
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="relative space-y-2 rounded-lg border border-border p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {addr.label || "Endereço"}
              </span>
              <button
                onClick={() =>
                  setAddresses(addresses.filter((a) => a.id !== addr.id))
                }
                className="text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm font-medium text-foreground">{addr.street}</p>
            {addr.complement && (
              <p className="text-xs text-muted-foreground">{addr.complement}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {addr.neighborhood} · {addr.city}, {addr.state}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {addr.zip}
            </p>
          </div>
        ))}
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex min-h-[140px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border p-5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
          >
            <Plus className="h-6 w-6" />
            <span className="text-sm font-medium">Adicionar Endereço</span>
          </button>
        )}
      </div>
      {showForm && (
        <div className="space-y-4 rounded-lg border border-border p-6">
          <h3 className="font-medium text-foreground">Novo Endereço</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="addr-label">
                Identificação (ex: Casa, Trabalho)
              </Label>
              <Input
                id="addr-label"
                placeholder="Casa"
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
              />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="addr-street">Endereço *</Label>
              <Input
                id="addr-street"
                placeholder="Rua, número"
                value={form.street}
                onChange={(e) => setForm({ ...form, street: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="addr-complement">Complemento</Label>
              <Input
                id="addr-complement"
                placeholder="Ap. 10"
                value={form.complement}
                onChange={(e) =>
                  setForm({ ...form, complement: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="addr-zip">CEP</Label>
              <Input
                id="addr-zip"
                placeholder="00000-000"
                value={form.zip}
                onChange={(e) => setForm({ ...form, zip: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="addr-neighborhood">Bairro</Label>
              <Input
                id="addr-neighborhood"
                placeholder="Bairro"
                value={form.neighborhood}
                onChange={(e) =>
                  setForm({ ...form, neighborhood: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="addr-city">Cidade *</Label>
              <Input
                id="addr-city"
                placeholder="Cidade"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="addr-state">Estado</Label>
              <Input
                id="addr-state"
                placeholder="SP"
                maxLength={2}
                value={form.state}
                onChange={(e) =>
                  setForm({ ...form, state: e.target.value.toUpperCase() })
                }
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button onClick={handleAdd}>
              <Check className="mr-2 h-4 w-4" /> Salvar Endereço
            </Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
