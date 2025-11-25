import { ProductList } from "@/components/ProductList";
import { PriceChart } from "@/components/PriceChart";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header Section */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 px-4 py-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
              ProductGenius
            </h1>
            {/* Placeholder for future nav/cart */}
            <nav className="hidden md:block">
              <ul className="flex space-x-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer">New Arrivals</li>
                <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer">Categories</li>
                <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer">Sale</li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        {/* Price Chart Section */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Price Overview
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Compare prices across our product catalog.
          </p>
          <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-800 sm:p-6">
            <PriceChart />
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Featured Products
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Check out our latest collection of premium items selected just for you.
          </p>
        </div>
        
        <ProductList />
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-gray-200 bg-white py-8 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} ProductGenius. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
