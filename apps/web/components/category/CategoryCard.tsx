import { Category } from "@/app/types/category"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function CategoryCard({ slug, img, label }: Readonly<Category>) {
  return (
    <Link
      key={label}
      href={`/masculina/produtos?categories=${slug}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-lg"
    >
      <Image
        src={img}
        alt={label}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        fill
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="font-serif text-2xl font-bold text-primary-foreground">
          {label}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-primary-foreground/80 transition-all group-hover:gap-2">
          Ver tudo <ArrowRight className="h-3 w-3" />
        </p>
      </div>
    </Link>
  )
}
