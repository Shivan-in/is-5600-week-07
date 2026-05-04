import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../config";
import AddToCart from "../components/AddToCart";

const SingleView = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const fetchProductById = async () => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    const data = await res.json();
    setProduct(data);
  };

  useEffect(() => {
    fetchProductById();
  }, [id]);

  if (!product) return <div className="loading-spinner"></div>;

  return (
    <div className="pa4">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      <AddToCart product={product} />
    </div>
  );
};

export default SingleView;