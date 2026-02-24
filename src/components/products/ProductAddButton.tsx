"use client";

import type { Product } from "@/models/types/product";
import Loading from "../ui/loading";
import Button from "../ui/button";

type ProductAddButtonProps = {
  product: Product;
  onAdd?: (product: Product) => void;
  label: string;
  loading?: boolean;
};

export default function ProductAddButton({
  product,
  onAdd,
  loading = false,
  label,
}: ProductAddButtonProps) {
  return (
    <Button
      type="button"
      onClick={() => onAdd?.(product)}
      loading={loading}
    >
      <svg className={"h-4 w-4"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
      </svg>
      {label}
    </Button>
  );
}
