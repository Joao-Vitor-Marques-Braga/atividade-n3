import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import { generateOrderPDF } from "../services/pdfService";

export function CheckoutPage() {
    const { items, total, clearCart } = useCart();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [tableNumber, setTableNumber] = useState("");
    const [meatDoneness, setMeatDoneness] = useState("ao_ponto");

    const hasBurgers = items.some(item => item.categoryId === 'burgers');

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
                <p className="text-zinc-500 dark:text-zinc-400 mb-4">Seu carrinho está vazio</p>
                <button
                    onClick={() => navigate("/")}
                    className="text-emerald-600 font-medium hover:underline"
                >
                    Voltar para o cardápio
                </button>
            </div>
        );
    }

    const handleFinishOrder = async () => {
        await generateOrderPDF({
            items,
            total,
            name,
            tableNumber,
            meatDoneness
        });

        clearCart();
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20">
            <div className="max-w-md mx-auto px-4 py-6">
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 mb-6 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>Voltar</span>
                </button>

                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Finalizar Pedido</h1>

                <div className="bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-sm border border-zinc-100 dark:border-zinc-800 mb-6">
                    <h2 className="font-bold text-lg mb-4">Resumo</h2>
                    <div className="space-y-2 mb-4">
                        {items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span className="text-zinc-600 dark:text-zinc-400">
                                    {item.quantity}x {item.name}
                                </span>
                                <span className="font-medium">
                                    {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price * item.quantity)}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(total)}</span>
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-sm border border-zinc-100 dark:border-zinc-800 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                            Nome completo
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent"
                            placeholder="Seu nome"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                            Número da mesa
                        </label>
                        <input
                            type="text"
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent"
                            placeholder="Ex: 12"
                        />
                    </div>

                    {hasBurgers && (
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                                Ponto da carne
                            </label>
                            <select
                                value={meatDoneness}
                                onChange={(e) => setMeatDoneness(e.target.value)}
                                className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100"
                            >
                                <option value="mal_passada" className="dark:bg-zinc-900">Mal passada</option>
                                <option value="ao_ponto" className="dark:bg-zinc-900">Ao ponto</option>
                                <option value="bem_passada" className="dark:bg-zinc-900">Bem passada</option>
                                <option value="boi_morreu" className="dark:bg-zinc-900">Boi morreu atoa</option>
                            </select>
                        </div>
                    )}

                    <button
                        onClick={handleFinishOrder}
                        disabled={!name || !tableNumber}
                        className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                    >
                        Enviar Pedido
                    </button>
                </div>
            </div>
        </div>
    );
}
