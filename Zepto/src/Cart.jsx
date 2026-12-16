

import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  incrementCart,
  decrementCart,
  clearCart
} from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import QRCode from "react-qr-code";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart);

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Remove item
  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
    toast.error(`${item.name} removed from cart!`);
  };

  // Increase quantity
  const handleIncrement = (item) => {
    dispatch(incrementCart(item));
    toast.success("Quantity increased!");
  };

  // Decrease quantity
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(decrementCart(item));
      toast.info("Quantity decreased!");
    } else {
      toast.warning("Minimum quantity is 1. Use Remove to delete the item.");
    }
  };

  // Clear entire cart
  const handleClearCart = () => {
    if (cartItems.length > 0) {
      dispatch(clearCart());
      toast.warning("Your cart has been cleared!");
    }
  };

  return (
    <div className="cart-container">

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

      <div className="cart-heading">
        <h1>🛒 My Shopping Cart</h1>

        {cartItems.length > 0 && (
          <button
            className="clear-cart-btn"
            onClick={handleClearCart}
          >
            🗑 Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>🛒</h2>
          <h2>Your Cart is Empty!</h2>
          <p>Add some delicious items to your cart.</p>
        </div>

      ) : (

        <>
          <div className="cart-items-list">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.name}>

                <img
                  className="cart-product-image"
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/150x150?text=Food";
                  }}
                />

                <div className="cart-product-details">
                  <h3>{item.name}</h3>

                  <p className="product-price">
                    ₹{item.price} <span>per item</span>
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="quantity-box">

                  <button
                    className="quantity-btn decrease"
                    onClick={() => handleDecrement(item)}
                  >
                    −
                  </button>

                  <span className="quantity-value">
                    {item.quantity}
                  </span>

                  <button
                    className="quantity-btn increase"
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>

                </div>

                {/* Subtotal */}
                <div className="cart-subtotal">
                  <p>Subtotal:</p>
                  <h3>
                    ₹{item.price * item.quantity}
                  </h3>
                </div>

                {/* Remove Button */}
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item)}
                >
                  🗑 Remove
                </button>

              </div>
            ))}

          </div>

          {/* Cart Total */}
          <div className="cart-total">
            <h1>Total Amount: ₹{totalAmount.toFixed(2)}</h1>

            {/* Payment QR Code */}
            <h3>Scan to Pay</h3>

            <QRCode
              value={`upi://pay?pa=9346508647@ybl&pn=vinaySura&am=${totalAmount.toFixed(2)}&cu=INR`}
              size={180}
            />
          </div>

        </>
      )}

    </div>
  );
}

export default Cart;
