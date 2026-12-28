import React, { useState } from "react";

function PdpCarousel({ productData }) {
  const [mainImage, setMainImage] = useState(productData?.thumbnail);
  return (
    <div>
      <div className="relative flex h-[420px] items-center justify-center rounded-xl bg-gray-50 p-8 dark:bg-gray-800">
        <span className="absolute left-5 top-5 rounded-md bg-red-500 px-3 py-1.5 text-xs font-semibold text-white">
          {Math.round(productData.discountPercentage)}% OFF
        </span>

        <img
          src={mainImage}
          alt={productData.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Image Thumbnails */}
      <div className="mt-4 flex gap-3 overflow-x-auto">
        {productData.images?.map((image, index) => (
          <div
            onClick={() => {
              setMainImage(image);
            }}
            key={index}
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 p-2 dark:border-gray-700 dark:bg-gray-800"
          >
            <img
              src={image}
              alt={productData.title}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PdpCarousel;
