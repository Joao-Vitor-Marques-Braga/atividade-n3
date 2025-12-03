import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/mock";
import { CategoryFilter } from "../components/CategoryFilter";
import { ProductCard } from "../components/ProductCard";
import { MenuHeader } from "../components/MenuHeader";
import { type Product } from "../types";
import { useCart } from "../../../context/CartContext";
import { CartFloatButton } from "../../cart/components/CartFloatButton";
import { CartDrawer } from "../../cart/components/CartDrawer";

export function MenuPage() {
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { addItem } = useCart();

    const filteredProducts = selectedCategoryId
        ? PRODUCTS.filter((product) => product.categoryId === selectedCategoryId)
        : PRODUCTS;

    const handleAddToCart = (product: Product) => {
        addItem(product);
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20">
            <div className="max-w-7xl mx-auto px-4">
                <MenuHeader />

                <div className="sticky top-0 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-sm z-10 py-2 -mx-4 px-4 mb-6">
                    <CategoryFilter
                        categories={CATEGORIES}
                        selectedCategoryId={selectedCategoryId}
                        onSelectCategory={setSelectedCategoryId}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAdd={handleAddToCart}
                        />
                    ))}
                </div>
            </div>

            <CartFloatButton onClick={() => setIsCartOpen(true)} />
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
    );
}
