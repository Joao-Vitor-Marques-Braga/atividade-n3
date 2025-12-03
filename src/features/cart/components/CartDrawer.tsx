import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { CartItem } from "./CartItem";
import { cn } from "../../../lib/utils";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { items, total } = useCart();
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleCheckout = () => {
        onClose();
        navigate("/checkout");
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={cn(
                "relative w-full max-w-md bg-white dark:bg-zinc-900 h-full shadow-xl flex flex-col transition-transform duration-300",
                isOpen ? "translate-x-0" : "translate-x-full"
            )}>
                <div className="p-4 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800">
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Sua Sacola</h2>
                    <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-zinc-500 dark:text-zinc-400">
                            <p>Sua sacola está vazia</p>
                        </div>
                    ) : (
                        <div className="flex flex-col">
                            {items.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                    )}
                </div>

                {items.length > 0 && (
                    <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-zinc-500 dark:text-zinc-400">Total</span>
                            <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                                {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(total)}
                            </span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                        >
                            Finalizar Pedido
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
