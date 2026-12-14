
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "./components/CartContext";
import "./App.css"
// Header Component
function Header() {

  const { cart } = useContext(CartContext);

  return (
    <nav>
      <Link to="/">Home</Link> |
      <Link to="/products">Products</Link>

      <h3>Cart: {cart}</h3>
    </nav>
  );
}

// Home Component

function Home() {
  const [search, setSearch] = useState("");

  return (
    <div className="home-container">

      <div className="hero-section">
        <h1>Welcome to Shopping App!</h1>

        <p>
          Discover amazing products at great prices.
        </p>

        <Link to="/products" className="shop-btn">
          Shop Now
        </Link>
      </div>

      <div className="home-search">
        <input
          type="text"
          placeholder="Search your products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={() =>
            window.location.href =
              "/products?search=" + encodeURIComponent(search)
          }
        >
          Search
        </button>
      </div>

      <h2>Shop By Category</h2>

      <div className="category-section">

        <div className="category-card">
          👕
          <h3>Men's Clothing</h3>
        </div>

        <div className="category-card">
          👗
          <h3>Women's Clothing</h3>
        </div>

        <div className="category-card">
          💍
          <h3>Jewellery</h3>
        </div>

        <div className="category-card">
          💻
          <h3>Electronics</h3>
        </div>

      </div>

    </div>
  );
}


function Products() {
  const [products, setProducts] = useState([]);
  const { setCart } = useContext(CartContext);

  useEffect(() => {
   fetch("https://online-shop-jj0x.onrender.com/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(error => console.log(error));
  }, []);

  return (
    <div className="products-container">
      <h2>Our Products</h2>

      <div className="products-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>

            <img
              src={product.image}
              alt={product.title}
              className="product-image"
            />

            <h3>{product.title}</h3>

            <p className="price">
              ₹ {product.price}
            </p>

            <button
              onClick={() => setCart(prev => prev + 1)}
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}


// Main App Component
function App() {

  return (

    <BrowserRouter>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
