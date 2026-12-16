import React from 'react';
import { BrowserRouter,Link,Route,Routes } from "react-router-dom";

import { Provider, useSelector } from "react-redux";
import store from "./store";

import AboutUs from "./AboutUs";
import Home from "./Home";
import NonVeg from "./NonVeg";
import Veg from "./Veg";
import Cart from "./Cart";
import Dessert from "./Dessert";

import "./App.css";

function App() {
  let cartItems=useSelector(globalState=>globalState.cart);
  return (
    <Provider store={store}>
      <BrowserRouter>
        <nav className="navbar">
          <h2>FreshMart 🛒</h2>

          <Link to="/home">Home</Link>
          <Link to="/veg">Veg Items</Link>
          <Link to="/nonveg">NonVeg Items</Link>
          <Link to="/dessert">Desserts</Link>
          <Link to="/aboutus">About Us</Link>
          
          <Link to="/cart">Cart 🛒</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/dessert" element={<Dessert />} />
          <Route path="/aboutus" element={<AboutUs />} />
                    
          <Route path="/cart" element={<Cart />} />
        </Routes>

      </BrowserRouter>
    </Provider>
  );
}

export default App;
