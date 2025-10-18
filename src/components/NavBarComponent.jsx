import { Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import React from "react";

export const NavBarComponent = () => {
  const { shoppingList } = useContext(CartContext);
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <NavLink to="/" className="navbar-brand">
            Shoping Cart App
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item"></li>
              <li className="nav-item">
                <NavLink to="/products" className="nav-link">
                  Productos
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/cart" className="nav-link cart-icon">
                  Carrito
                </NavLink>
              </li>
            </ul>
          </div>
          <NavLink to="/cart">
            <Badge badgeContent={shoppingList.length} color="primary">
              <ShoppingCartIcon />
            </Badge>
          </NavLink>
        </div>
      </nav>
    </>
  );
};
