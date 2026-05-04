import React, { useContext } from "react";
import { CartContext } from "../state/CartProvider";

const AddToCart = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleClick = () => {
    addToCart(product);
  };

  return (
    <button
      onClick={handleClick}
      className="f6 link dim br3 ba bw1 ph3 pv2 mb2 dib black"
    >
      Add to Cart
    </button>
  );
};

export default AddToCart;