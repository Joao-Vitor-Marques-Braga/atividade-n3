import { ShoppingBag } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import { cn } from "../../../lib/utils";

interface CartFloatButtonProps {
    onClick: () => void;
}

export function CartFloatButton({ onClick }: CartFloatButtonProps) {
    const { count, total } = useCart();

    if (count === 0) return null;

    return (
        <button
            onClick={onClick}
            className={cn(
                "fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-auto",
                "bg-emerald-600 text-white p-4 rounded-xl shadow-lg shadow-emerald-600/20",
                "flex items-center justify-between gap-4 transition-transform hover:scale-105 active:scale-95 z-50"
            )}
        >
            <div className="flex items-center gap-2">
                <div className="bg-emerald-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold relative">
                    <ShoppingBag size={16} />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                        {count}
                    </span>
                </div>
                <span className="font-medium">Ver sacola</span>
            </div>
            <div className="font-bold">
                {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(total)}
            </div>
        </button>
    );
}