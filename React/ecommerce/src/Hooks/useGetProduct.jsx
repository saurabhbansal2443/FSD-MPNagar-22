import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addProductData } from "../Store/ProductSlice";

const useGetProduct = (id) => {
  const allProductData = useSelector((store) => store.product.productsData);
  const [productData, setProductData] = useState(() => {
    return allProductData[id] ? allProductData[id] : null;
  });

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(() => {
    return allProductData[id] ? false : true;
  });

  async function getData() {
    if (!id || productData?.id == id) return;
    try {
      console.log("Api called for ", id);
      setLoading(true);
      let apiData = await fetch(`https://dummyjson.com/products/${id}`);
      let data = await apiData.json();
      setProductData(data);
      dispatch(addProductData(data));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(
    function () {
      console.log(id);
      getData();
    },
    [id],
  );
  return { productData, loading };
};

export default useGetProduct;
