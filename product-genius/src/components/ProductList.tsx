import { Product, product as products } from "@/lib/mock-data";
import { ProductCard } from "@/components/ProductCard";

/**
 * ProductList Component
 *
 * Renders a responsive grid of product cards. This component is responsible for
 * iterating over the product data and rendering individual `ProductCard` components.
 * It handles the layout structure for different screen sizes (mobile, tablet, desktop).
 *
 * Features:
 * - Responsive grid layout:
 *   - 1 column on mobile (default)
 *   - 2 columns on tablet (sm breakpoint)
 *   - 3 columns on desktop (lg breakpoint)
 * - Graceful handling of empty product lists
 * - proper spacing and gaps between items
 *
 * @example
 * ```tsx
 * <ProductList />
 * ```
 */
export function ProductList() {
  // Defensive Coding: Ensure products array exists and has items
  if (!products || products.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center py-12 text-center">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          No Products Found
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Check back later for new arrivals.
        </p>
      </div>
    );
  }

  return (
    <section 
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:gap-4"
      aria-label="Product list"
    >
      {products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}

