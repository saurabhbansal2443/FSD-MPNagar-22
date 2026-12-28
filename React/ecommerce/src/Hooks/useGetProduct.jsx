import React, { useEffect, useState } from "react";

const useGetProduct = (id) => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getData() {
    if (!id) return;
    try {
      setLoading(true);
      let apiData = await fetch(`https://dummyjson.com/products/${id}`);
      let data = await apiData.json();
      setProductData(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(
    function () {
      getData();
    },
    [id],
  );
  return { productData, loading };
};

export default useGetProduct;
