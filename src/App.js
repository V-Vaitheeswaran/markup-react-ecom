import React from "react";
import { Routes, Route } from "react-router-dom";
import Product from "./component/Product";
import About from "./component/About";
import Home from "./component/Home";
import NoPage from "./component/NoPage";
import "./App.css";
import Navbar from "./component/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </div>
  );
};

export default App;
