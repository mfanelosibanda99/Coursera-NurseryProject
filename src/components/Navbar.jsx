
import { useSelector } from "react-redux";

function Navbar({ setPage }) {
  const cart = useSelector(state => state.cart);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  return (
    <nav className="navbar">
      <h2>Paradise <span>Nursery</span></h2>

      <div className="nav-links">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("plants")}>Plants</button>
        <button onClick={() => setPage("cart")}>
          🛒 Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
