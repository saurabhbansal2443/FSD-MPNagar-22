import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProductsArray, addCategoryData } from "../Store/ProductSlice";

const useFetchProductsData = (slug) => {
  const allCategoryData = useSelector((store) => store.product.categoryData);
  const [productsData, setProductsData] = useState(() => {
    if (slug && !!allCategoryData[slug]) {
      return allCategoryData[slug];
    } else {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  async function getData() {
    try {
      // console.log("api called for slug ", slug);
      setLoading(true);
      let apiData = await fetch(
        slug
          ? `https://dummyjson.com/products/${slug}`
          : `https://dummyjson.com/products`,
      );
      let data = await apiData.json();
      setProductsData(data.products);
      dispatch(addProductsArray(data.products));
      if (slug) {
        dispatch(addCategoryData({ slug, categoryData: data.products }));
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(
    function () {
      if (slug && !!allCategoryData[slug]) return;
      getData();
    },
    [slug],
  );
  return {
    loading,
    productsData,
  };
};

export default useFetchProductsData;
