import { z } from "zod";

export const FilterFormSchema = z.object({
  categories: z.array(z.string()).optional(),
  sizes: z.array(z.enum(["PP", "P", "M", "G", "GG", "XG"])).optional(),
  colors: z.array(z.string()).optional(), 
  minPrice: z.number().min(0, "O preço mínimo não pode ser negativo.").optional(),
  maxPrice: z.number().min(0, "O preço máximo não pode ser negativo.").optional(),
  sortBy: z.enum(["price_asc", "price_desc", "newest"]).optional(),
});

export const AddToCartSchema = z.object({
  sku: z.string({ message: "Por favor, selecione uma variação válida." }).min(1, "SKU é obrigatório."),
  size: z.enum(["PP", "P", "M", "G", "GG", "XG"], { message: "Por favor, selecione um tamanho." }),
  colorId: z.string({ message: "Por favor, selecione uma cor." }).min(1, "A cor é obrigatória."),
  quantity: z.number({ message: "A quantidade é obrigatória." })
    .int("A quantidade deve ser um número inteiro.")
    .positive("A quantidade deve ser maior que zero."),
});

export type FilterFormValues = z.infer<typeof FilterFormSchema>;
export type AddToCartValues = z.infer<typeof AddToCartSchema>;
