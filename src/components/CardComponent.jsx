import React, { useEffect, useState } from "react";
import "../styles/CardComponent.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export const CardComponent = ({
  id,
  image,
  title,
  description,
  price,
  handlerAddProduct,
  handlerRemoveProduct,
}) => {
  const { shoppingList } = useContext(CartContext);

  const [added, setAdded] = useState(false);

  const addProduct = () => {
    handlerAddProduct();
    setAdded(true);
  };

  const removeProduct = () => {
    handlerRemoveProduct();
    setAdded(false);
  };

  const checkAdded = () => {
    if (shoppingList.some((product) => product.id === id)) {
      setAdded(true);
    } else {
      setAdded(false);
    }
  };
  useEffect(() => {
    checkAdded();
  }, []);

  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <p className="card-price">$ {price}</p>
        {added ? (
          <button
            type="button"
            className="remove-button"
            onClick={removeProduct}
          >
            Remove
          </button>
        ) : (
          <button type="button" className="add-button" onClick={addProduct}>
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
};
