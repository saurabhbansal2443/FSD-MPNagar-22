import React from "react";
import ProductCard from "./ProductCard";
import ProductGridSkeleton from "../Skeleton/ProductGridSkeleton";
import useFetchProductsData from "../Hooks/useFetchProductsData";

const ProductGrid = ({ slug }) => {
  const { loading, productsData } = useFetchProductsData(slug);
  if (loading) {
    return <ProductGridSkeleton />;
  }
  return (
    <div className="w-full px-6 py-8">
      {/* Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          {!slug && (
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Trending Products
            </h2>
          )}

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Explore our latest collection
          </p>
        </div>

        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {productsData?.length} Products
        </span>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productsData.map((productData) => (
          <ProductCard key={productData.id} data={productData} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
