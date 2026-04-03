import React, { useState } from "react";
import SearchBar from "./SearchBar";

// sample products (later move to products.js)
const [products, setProducts] = useState([]);

const Home = () => {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="home-container">
      <SearchBar onSearch={setSearch}/>

      <h1 className="title">Home Page</h1>

      <div className="results">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-item">
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
