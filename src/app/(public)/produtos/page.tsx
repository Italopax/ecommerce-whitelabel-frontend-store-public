"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { listProducts } from "@/services/product";
import { useEffect } from "react";
import { useGlobalContext } from "@/store/context";
import ProductCard from "@/components/products/ProductCard";

export default function ProductsPage() {
  const { products, setProducts } = useGlobalContext();
  const productListIsEmpty = products.length === 0;
  
  useEffect(() => {
    async function fetchProducts () {
      const products = await listProducts();

      setProducts(products);
    };
    
    fetchProducts();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-(--background) font-sans">
      <Header />

      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-6 text-2xl font-bold text-(--foreground) sm:text-3xl">
            Produtos
          </h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {productListIsEmpty && (
            <p className="py-12 text-center text-[color-mix(in_oklab,var(--foreground)_60%,transparent_40%)]">
              Nenhum produto encontrado.
            </p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
