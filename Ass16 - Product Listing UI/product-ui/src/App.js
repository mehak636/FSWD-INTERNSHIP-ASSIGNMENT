import React, { useState } from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";

function App() {
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);

  return (
    <>
      <Navbar cart={cart} setOpenCart={setOpenCart} />
      <Home cart={cart} setCart={setCart} />
   <CartSidebar cart={cart} setCart={setCart} openCart={openCart} />
    </>
  );
}

export default App;