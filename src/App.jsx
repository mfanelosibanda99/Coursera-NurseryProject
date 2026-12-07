
import { useState } from "react";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">
      <Navbar setPage={setPage} />

      {page === "home" && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <p className="hero-subtitle">WELCOME TO PARADISE NURSERY</p>
              <h1>Bring Nature Into Your Home</h1>
              <p>
                Discover beautiful houseplants and create
                a greener, healthier living space.
              </p>
              <button onClick={() => setPage("plants")}>
                Get Started
              </button>
            </div>
          </section>

          <AboutUs />
        </main>
      )}

      {page === "plants" && <ProductList />}

      {page === "cart" && <CartItem setPage={setPage} />}

      <footer className="footer">
        <p>© 2026 Paradise Nursery. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
