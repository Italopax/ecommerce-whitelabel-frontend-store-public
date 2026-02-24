"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductDetailsActions from "@/components/products/ProductDetailsActions";
import { formatPrice } from "@/utils";
import { getProductById } from "@/services";
import { useEffect, useState } from "react";
import { Product } from "@/models/types/product";
import { useParams } from 'next/navigation';
import { PublicRoutes } from "@/models/enums";
import CustomLink from "@/components/ui/link";
import Description from "@/components/ui/description";
import Title from "@/components/ui/title";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product>({
    id: "",
    name: "",
    description: "",
    price: "",
    quantity: 0,
    imageUrl: "",
  });

  useEffect(() => {
    async function fetchProduct() {
      const productId = params.id;
      const product = await getProductById(productId);
      setProduct(product);
    }

    fetchProduct();
  }, [params.id]);

  return (
    <div className="flex min-h-screen flex-col bg-(--background) font-sans">
      <Header />

      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <CustomLink href={PublicRoutes.PRODUCTS}>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar para produtos
          </CustomLink>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border bg-[color-mix(in_oklab,var(--foreground)_4%,transparent_96%)]">
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <svg
                    className="h-24 w-24 text-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"
                    />
                  </svg>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <Title className="mb-3 text-2xl font-bold text-(--foreground) sm:text-3xl">
                {product.name}
              </Title>
              <p
                className="mb-6 text-3xl font-bold sm:text-4xl"
                style={{ color: "var(--color-primary)" }}
              >
                {formatPrice(Number(product.price))}
              </p>
              {product.description && (
                <Description className="mb-6 text-[color-mix(in_oklab,var(--foreground)_70%,transparent_30%)] leading-relaxed">
                  {product.description}
                </Description>
              )}
              <ProductDetailsActions product={product} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
