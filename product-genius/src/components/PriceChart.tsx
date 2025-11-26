"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { product as products } from "@/lib/mock-data";

/**
 * PriceChart Component
 *
 * Displays a bar chart visualizing the price of each product in the catalog.
 * This component provides a visual comparison of product prices, making it easy
 * to identify pricing patterns and ranges across the product inventory.
 *
 * Features:
 * - Responsive design using ResponsiveContainer for mobile compatibility
 * - Product names truncated to 10 characters on X-axis for readability
 * - Interactive tooltip showing full product details on hover
 * - Defensive handling of empty or missing product data
 * - Clean, accessible chart visualization
 *
 * @example
 * ```tsx
 * <PriceChart />
 * ```
 */
export function PriceChart() {
  // Defensive Coding: Ensure products array exists and has items
  if (!products || products.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center py-12 text-center">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          No Product Data Available
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Unable to display price chart. Please check back later.
        </p>
      </div>
    );
  }

  // Transform products data for chart visualization
  // Truncate product names to 10 characters for X-axis display
  const chartData = products.map((product) => ({
    name: product.name.length > 10 
      ? `${product.name.substring(0, 10)}...` 
      : product.name,
    price: product.price,
    fullName: product.name, // Keep full name for tooltip
  }));

  return (
    <div className="w-full" aria-label="Product price comparison chart">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60,
          }}
        >
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={80}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            label={{ value: "Price ($)", angle: -90, position: "insideLeft" }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value: number) => [`$${value.toFixed(2)}`, "Price"]}
            labelFormatter={(label: string) => {
              // Find the full product name from the data
              const fullProduct = chartData.find((item) => item.name === label);
              return fullProduct?.fullName || label;
            }}
          />
          <Bar dataKey="price" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

