
import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductTable from "../components/ProductTable";

function ProductPage() {
  const apiBaseUrl = "http://localhost:5000";

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    let res = await axios.get(`${apiBaseUrl}/api/products`);
    setProducts(res.data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Inventory Management</h2>

      <ProductTable
        products={products}
        onRefresh={fetchProducts}
        apiBaseUrl={apiBaseUrl}
        onShowHistory={(p) => console.log("Show history", p)}
      />
    </div>
  );
}

export default ProductPage;