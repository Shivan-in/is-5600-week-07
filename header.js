import React from "react";
import { useCart } from "../state/CartProvider";

const Header = () => {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <header className="pa3 flex justify-between">
      <h2>Fullstack Prints</h2>
      <div>Cart ({totalItems})</div>
    </header>
  );
};

export default Header;