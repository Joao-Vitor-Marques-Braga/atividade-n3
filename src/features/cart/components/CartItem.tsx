import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart, type CartItem as CartItemType } from "../../../context/CartContext";

interface CartItemProps {
    item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCart();

    return (
        <div className="flex gap-4 py-4 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
            <img
                src={item.imageUrl}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <h4 className="font-medium text-zinc-900 dark:text-zinc-100 line-clamp-1">{item.name}</h4>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price)}
                    </p>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded-md transition-colors"
                            disabled={item.quantity <= 1}
                        >
                            <Minus size={14} />
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded-md transition-colors"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                    <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-600 p-2"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
