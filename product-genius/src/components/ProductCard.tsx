"use client";

import { useState } from "react";

import Image from "next/image";

import type { Product } from "@/lib/mock-data";

/**
 * Constants for price formatting configuration.
 */
const PRICE_FORMAT_LOCALE = "en-US";
const PRICE_FORMAT_CURRENCY = "USD";

/**
 * Constants for fallback text displayed when product data is missing.
 */
const FALLBACK_PRODUCT_NAME = "Untitled Product";
const FALLBACK_PRICE_TEXT = "Price unavailable";
const FALLBACK_DESCRIPTION_TEXT = "No description available";

/**
 * Constants for SVG placeholder icon styling.
 */
const PLACEHOLDER_ICON_STROKE_WIDTH = 2;

/**
 * ProductCard Component
 *
 * Displays product information in a styled card format. This component is designed
 * to be resilient and handle missing or invalid data gracefully, following the
 * "Agentic Engineering" principles of defensive coding.
 *
 * Features:
 * - Displays product image with automatic fallback for invalid URLs
 * - Shows product name, truncated description, and formatted price
 * - Handles edge cases: missing images, descriptions, prices, or names
 * - Mobile-first responsive design using Tailwind CSS
 *
 * @example
 * ```tsx
 * <ProductCard product={productData} />
 * ```
 */
interface ProductCardProps {
  /**
   * The product object to display in the card.
   * Must contain at minimum a name, though all fields are optional and will
   * display fallback values if missing.
   */
  product: Product;
}

/**
 * Renders a product card component with image, name, description, and price.
 *
 * @param props - The component props
 * @param props.product - The product data to display
 * @returns A React component representing a product card
 */
export function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(
    product?.imageUrl ?? null
  );

  /**
   * Handles image load errors by setting the error state to true,
   * which triggers the display of the placeholder icon.
   */
  const handleImageError = () => {
    setImageError(true);
  };

  /**
   * Formats a numeric price value as a localized currency string.
   *
   * @param price - The price value to format, can be null or undefined
   * @returns Formatted currency string or fallback text if price is invalid
   */
  const formatPrice = (price: number | null | undefined): string => {
    if (price == null || isNaN(price)) {
      return FALLBACK_PRICE_TEXT;
    }
    return new Intl.NumberFormat(PRICE_FORMAT_LOCALE, {
      style: "currency",
      currency: PRICE_FORMAT_CURRENCY,
    }).format(price);
  };

  // Get safe product values with fallbacks
  const productName = product?.name ?? FALLBACK_PRODUCT_NAME;
  const productDescription = product?.description ?? "";
  const productPrice = product?.price ?? null;
  const hasDescription = productDescription.trim().length > 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      {/* Image Section */}
      <div className="relative h-48 w-full bg-gray-100 dark:bg-gray-700 sm:h-56">
        {imageSrc && !imageError ? (
          <Image
            src={imageSrc}
            alt={productName}
            fill
            className="object-cover"
            onError={handleImageError}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg
              className="h-16 w-16 text-gray-400 dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={PLACEHOLDER_ICON_STROKE_WIDTH}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-4">
        {/* Product Name */}
        <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-100">
          {productName}
        </h3>

        {/* Product Description */}
        {hasDescription ? (
          <p className="mb-3 line-clamp-3 flex-1 text-sm text-gray-600 dark:text-gray-400">
            {productDescription}
          </p>
        ) : (
          <p className="mb-3 text-sm italic text-gray-400 dark:text-gray-500">
            {FALLBACK_DESCRIPTION_TEXT}
          </p>
        )}

        {/* Product Price */}
        <div className="mt-auto">
          <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {formatPrice(productPrice)}
          </p>
        </div>
      </div>
    </div>
  );
}

