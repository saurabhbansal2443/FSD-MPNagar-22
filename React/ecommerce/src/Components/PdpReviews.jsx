
import React, { useState } from "react";
import ChevronDown from "../Icons/ChevronDown";
import ChevronUp from "../Icons/ChevronUp";

const PdpReviews = ({ data }) => {
  const [index, setIndex] = useState(null);

  return (
    <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-900 md:p-8">
      {/* Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
            Product Reviews
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            What customers are saying about this product
          </p>
        </div>

        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-600 dark:bg-blue-950 dark:text-blue-400">
          {data.length} Reviews
        </span>
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {data.map(function (reviewObj, idx) {
          return (
            <div
              key={reviewObj.reviewerEmail}
              className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700"
            >
              {/* Review Header */}
              <div
                onClick={() => {
                  setIndex(index == idx ? null : idx);
                }}
                className={`flex cursor-pointer items-center justify-between gap-4 p-4 transition-colors duration-200 ${
                  index == idx
                    ? "bg-blue-50 dark:bg-gray-800"
                    : "bg-white hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-800"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {/* User Avatar */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    {reviewObj.reviewerName.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-gray-900 dark:text-gray-100">
                      {reviewObj.reviewerName}
                    </p>

                    {/* Rating */}
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-sm tracking-wide text-yellow-500">
                        {"★".repeat(reviewObj.rating)}
                        <span className="text-gray-300 dark:text-gray-600">
                          {"★".repeat(5 - reviewObj.rating)}
                        </span>
                      </span>

                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {reviewObj.rating}/5
                      </span>
                    </div>
                  </div>
                </div>

                {/* Accordion Icon */}
                <div className="shrink-0 text-gray-500 dark:text-gray-400">
                  {index == idx ? <ChevronUp /> : <ChevronDown />}
                </div>
              </div>

              {/* Review Content */}
              {index == idx && <Review data={reviewObj.comment} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PdpReviews;

const Review = ({ data }) => {
  return (
    <div className="border-t border-gray-200 bg-gray-50 px-4 py-5 dark:border-gray-700 dark:bg-gray-800">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Customer feedback
      </p>

      <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
        {data}
      </p>
    </div>
  );
};
