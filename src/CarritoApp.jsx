import { NavBarComponent } from "./components/NavBarComponent";
import { Navigate, Route, Routes } from "react-router";
import { ProductsPage } from "./pages/ProductsPage";
import { CartPage } from "./pages/CartPage";
import {ProductProvider} from './context/ProductProvider'
import { CartProvider } from "./context/CartProvider";

export const CarritoApp = () => {
  return (
    <ProductProvider>
      <CartProvider>
        <NavBarComponent />
        <div className="container">
          <Routes>
            <Route path="/" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </CartProvider>
    </ProductProvider>
  );
};
