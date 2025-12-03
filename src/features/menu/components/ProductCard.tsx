import { Plus } from "lucide-react";
import { type Product } from "../types";
import { cn } from "../../../lib/utils";

interface ProductCardProps {
    product: Product;
    onAdd: (product: Product) => void;
    className?: string;
}

export function ProductCard({ product, onAdd, className }: ProductCardProps) {
    return (
        <div className={cn("bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col", className)}>
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
            </div>
            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">{product.name}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 flex-1 line-clamp-2">
                    {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                    <span className="font-bold text-lg text-emerald-600 dark:text-emerald-400">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.price)}
                    </span>
                    <button
                        onClick={() => onAdd(product)}
                        className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 p-2 rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                        aria-label={`Adicionar ${product.name} ao carrinho`}
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
