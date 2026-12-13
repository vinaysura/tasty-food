
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./CartSlice";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleRemove = (itemName) => {
    dispatch(removeFromCart(itemName));
  };

  return (
    <div className="cart-container">
      <h1>My Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        <>
          {cartItems.map(item => (
            <div className="cart-item" key={item.name}>

              <img
                src={item.image}
                alt={item.name}
                width="100"
                onError={e => {
                  e.target.src =
                    "https://placehold.co/100x100?text=Food";
                }}
              />

              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <p>Quantity: {item.quantity}</p>

              <h3>
                Subtotal: ₹{item.price * item.quantity}
              </h3>

              <button
                className="remove-btn"
                onClick={() => handleRemove(item.name)}
              >
                Remove ❌
              </button>

            </div>
          ))}

          <h2>Total Amount: ₹{totalAmount}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;
