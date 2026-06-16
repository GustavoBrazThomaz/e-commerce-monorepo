export const STATUS_STYLES: Record<string, string> = {
  Entregue: "bg-secondary text-secondary-foreground",
  "Em trânsito": "bg-muted text-muted-foreground border border-border",
  Cancelado: "bg-destructive/10 text-destructive",
  Processando: "bg-muted text-muted-foreground",
}

export const MOCK_ORDERS = [
  {
    id: "PED-2024-001",
    date: "15 de março de 2024",
    status: "Entregue",
    total: 789.9,
    items: [
      {
        name: "Blazer Clássico Premium",
        size: "M",
        color: "Preto",
        qty: 1,
        price: 589.9,
        img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4e40?q=80&w=200",
      },
      {
        name: "Calça Slim Alfaiataria",
        size: "40",
        color: "Cinza",
        qty: 1,
        price: 200.0,
        img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=200",
      },
    ],
  },
  {
    id: "PED-2024-002",
    date: "02 de abril de 2024",
    status: "Em trânsito",
    total: 459.9,
    items: [
      {
        name: "Suéter de Cashmere",
        size: "G",
        color: "Vinho",
        qty: 1,
        price: 459.9,
        img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=200",
      },
    ],
  },
]

export const INITIAL_ADDRESSES = [
  {
    id: "1",
    label: "Casa",
    street: "Rua das Flores, 123",
    complement: "Ap. 45",
    neighborhood: "Jardim Primavera",
    city: "São Paulo",
    state: "SP",
    zip: "01310-100",
  },
  {
    id: "2",
    label: "Trabalho",
    street: "Av. Paulista, 1000",
    complement: "Sala 502",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
    zip: "01310-200",
  },
]

export const MOCK_CARDS = [
  {
    id: "1",
    brand: "Visa",
    last4: "4242",
    expiry: "12/27",
    name: "GUSTAVO B THOMAZ",
  },
  {
    id: "2",
    brand: "Mastercard",
    last4: "5678",
    expiry: "08/26",
    name: "GUSTAVO B THOMAZ",
  },
]
