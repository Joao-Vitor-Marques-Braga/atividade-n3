import { Utensils } from "lucide-react";

export function MenuHeader() {
    return (
        <header className="py-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                    <Utensils className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Cardápio Digital</h1>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400">
                Escolha seus pratos favoritos e faça seu pedido.
            </p>
        </header>
    );
}
