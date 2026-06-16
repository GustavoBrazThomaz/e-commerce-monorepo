"use client"
import { AddressesTab } from "@/components/profile/AddressTab"
import { CardsTab } from "@/components/profile/CardTab"
import { OrdersTab } from "@/components/profile/OrderTab"
import { PersonalTab } from "@/components/profile/PersonalTab"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"
import { CreditCard, MapPin, Package, User } from "lucide-react"

export default function PerfilPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center gap-5 border-b border-border pb-8">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary">
            <span className="font-serif text-2xl font-bold text-primary-foreground">
              G
            </span>
          </div>
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">
              Minha Conta
            </h1>
            <p className="text-muted-foreground">gustavo@exemplo.com</p>
          </div>
        </div>

        <Tabs
          defaultValue="pedidos"
          className="flex w-full flex-col gap-8 md:flex-row md:gap-10"
        >
          <TabsList
            variant="line"
            className="flex h-auto shrink-0 gap-1 overflow-x-auto p-0"
          >
            {[
              { value: "pedidos", icon: Package, label: "Pedidos" },
              { value: "enderecos", icon: MapPin, label: "Endereços" },
              { value: "cartoes", icon: CreditCard, label: "Pagamento" },
              { value: "dados", icon: User, label: "Dados Pessoais" },
            ].map(({ value, icon: Icon, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="flex flex-1 items-center justify-start overflow-hidden rounded-md rounded-none border-b-2 border-b-secondary px-4 py-3 text-sm text-muted-foreground data-[state=active]:border-b-2 data-[state=active]:border-b-primary data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=active]:shadow-none"
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="min-w-0 flex-1">
            <TabsContent value="pedidos" className="mt-0">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Meus Pedidos
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Acompanhe o histórico e o status dos seus pedidos.
                </p>
              </div>
              <OrdersTab />
            </TabsContent>
            <TabsContent value="enderecos" className="mt-0">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Meus Endereços
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Gerencie seus endereços de entrega salvos.
                </p>
              </div>
              <AddressesTab />
            </TabsContent>
            <TabsContent value="cartoes" className="mt-0">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Formas de Pagamento
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Gerencie seus cartões salvos para pagamento.
                </p>
              </div>
              <CardsTab />
            </TabsContent>
            <TabsContent value="dados" className="mt-0">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Dados Pessoais
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Atualize suas informações de cadastro.
                </p>
              </div>
              <PersonalTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}
