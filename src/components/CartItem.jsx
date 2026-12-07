
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../redux/CartSlice";

function CartItem({ setPage }) {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>
      <h3>Total Cart Items: {totalItems}</h3>

      {cart.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        cart.map(item => (
          <div className="cart-row" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div>
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price.toFixed(2)}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Item Total: ${(item.price * item.quantity).toFixed(2)}</p>

              <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                -
              </button>

              <button onClick={() => dispatch(increaseQuantity(item.id))}>
                +
              </button>

              <button onClick={() => dispatch(removeFromCart(item.id))}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      <h2>Total: ${totalPrice.toFixed(2)}</h2>

      <button onClick={() => alert("Coming Soon!")}>
        Checkout
      </button>

      <button onClick={() => setPage("plants")}>
        Continue Shopping
      </button>
    </section>
  );
}

export default CartItem;
