import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import { categories } from "./mocks"
import { CategoryCard } from "@/components/category/CategoryCard"

export default function MasculinaPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[80vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1508243771214-6e95d137426b?q=80&w=2000"
          alt="Moda Masculina"
          className="absolute inset-0 h-full w-full object-cover"
          fill
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="absolute inset-0 container mx-auto flex flex-col items-start justify-center px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-primary-foreground/80 uppercase">
            Nova Coleção
          </p>
          <h1 className="mb-6 max-w-2xl font-serif text-5xl leading-tight font-bold text-primary-foreground md:text-7xl">
            O Estilo que Define Você
          </h1>
          <p className="mb-8 max-w-md text-lg text-primary-foreground/80">
            Peças premium de alfaiataria e casual wear para o homem moderno que
            valoriza qualidade.
          </p>
          <Link href="/masculina/produtos">
            <Button className="flex items-center gap-2 rounded-none bg-primary-foreground px-8 py-6 text-base font-medium text-primary hover:bg-primary-foreground/90">
              Ver Coleção Masculina <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center font-serif text-3xl font-bold text-foreground">
          Explore por Categoria
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.label} {...cat} />
          ))}
        </div>
      </section>

      <section className="relative h-[50vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1765175098255-412bb16b8341?q=80&w=2000"
          alt="Coleção Exclusiva"
          className="absolute inset-0 h-full w-full object-cover"
          fill
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold text-primary-foreground">
            Peças Exclusivas
          </h2>
          <p className="mb-8 max-w-md text-lg text-primary-foreground/80">
            Edições limitadas disponíveis por tempo limitado.
          </p>
          <Link href="/masculina/produtos">
            <Button
              variant="outline"
              className="rounded-none bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              Comprar Agora
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
