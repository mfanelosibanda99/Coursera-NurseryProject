
import { useState } from "react";
import "./App.css";

import plants from "./data/plants";
import PlantCard from "./components/PlantCard";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Add a plant to the cart
  const addToCart = (selectedPlant) => {
    const existingPlant = cart.find(
      (item) => item.id === selectedPlant.id
    );

    if (existingPlant) {
      setCart(
        cart.map((item) =>
          item.id === selectedPlant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...selectedPlant, quantity: 1 },
      ]);
    }
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove an item completely
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calculate total number of items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">
          Paradise <span>Nursery</span>
        </h2>

        <div className="nav-links">
          <button onClick={() => setShowCart(false)}>
            Home
          </button>

          <button onClick={() => setShowCart(false)}>
            Plants
          </button>

          <button onClick={() => setShowCart(true)}>
            Cart 🛒 ({cartCount})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="subtitle">BRING NATURE HOME</p>

              <h1>
                Make Your Space
                <span> Greener.</span>
              </h1>

              <p>
                Discover beautiful plants that bring life,
                freshness and natural beauty into your space.
              </p>

              <button onClick={() =>
                document.getElementById("plants").scrollIntoView({
                  behavior: "smooth"
                })
              }>
                Explore Plants
              </button>
            </div>
          </section>

          <section className="plants-section" id="plants">
            <h2>Discover Our Plants</h2>
            <p>Find the perfect plant for your space.</p>

            <div className="plants-grid">
              {plants.map((plant) => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  addToCart={addToCart}
                />
              ))}
            </div>
          </section>
        </>
      ) : (
        <Cart
          cart={cart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          removeFromCart={removeFromCart}
          continueShopping={() => setShowCart(false)}
        />
      )}

      <footer className="footer">
        <p>© 2026 Paradise Nursery. Growing happiness naturally.</p>
      </footer>
    </div>
  );
}

export default App;
