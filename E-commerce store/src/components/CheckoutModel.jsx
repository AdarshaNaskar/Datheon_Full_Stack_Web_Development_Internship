import { useState } from "react";
import {
  FiX,
  FiArrowRight,
  FiShoppingBag,
  FiCheckCircle,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { formatRupees } from "../utils/currency";

function CheckoutModal({ isOpen, onClose }) {
  const { cart, calculateTotal, clearCart } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!isOpen) return null;

  const totals = calculateTotal();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrderId = "NEX-" + Date.now().toString().slice(-8);

    setOrderId(newOrderId);
    clearCart();
    setOrderPlaced(true);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    setOrderId("");
    onClose();
  };

  return (
    <div className="checkout-overlay" onClick={handleClose}>
      <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
        {orderPlaced ? (
          <div className="order-success">
            <div className="success-icon">
              <FiCheckCircle />
            </div>

            <span className="section-tag">ORDER CONFIRMED</span>

            <h2>
              THANK YOU<span>!</span>
            </h2>

            <p>
              Your order has been placed successfully. We're excited for you to
              receive your items!
            </p>

            <div className="order-id-box">
              <span>YOUR ORDER ID</span>
              <h3>{orderId}</h3>
            </div>

            <button className="place-order-button" onClick={handleClose}>
              Continue Shopping <FiArrowRight />
            </button>
          </div>
        ) : (
          <>
            <div className="checkout-header">
              <div>
                <span className="section-tag">ALMOST YOURS</span>
                <h2>
                  CHECKOUT<span>.</span>
                </h2>
              </div>

              <button className="close-checkout" onClick={handleClose}>
                <FiX />
              </button>
            </div>

            <div className="checkout-content">
              <form className="checkout-form" onSubmit={handleSubmit}>
                <h3>Shipping Details</h3>

                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="Enter your phone number"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Full Address</label>
                  <textarea
                    id="address"
                    placeholder="House number, street, area"
                    rows="3"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input type="text" id="city" placeholder="City" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="pincode">PIN Code</label>
                    <input
                      type="text"
                      id="pincode"
                      placeholder="6-digit PIN"
                      pattern="[0-9]{6}"
                      title="Enter a valid 6-digit PIN code"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="place-order-button">
                  Place Order <FiArrowRight />
                </button>
              </form>

              <div className="checkout-summary">
                <h3>Order Summary</h3>

                <div className="checkout-products">
                  {cart.map((item) => (
                    <div className="checkout-product" key={item.id}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                      />

                      <div>
                        <h4>{item.title}</h4>
                        <p>Qty: {item.quantity}</p>
                      </div>

                      <span>
                        {formatRupees(item.price * 85 * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="checkout-total">
                  <div>
                    <span>Subtotal</span>
                    <span>{formatRupees(totals.subtotal)}</span>
                  </div>

                  <div>
                    <span>Tax (8%)</span>
                    <span>{formatRupees(totals.tax)}</span>
                  </div>

                  <div>
                    <span>Shipping</span>
                    <span>
                      {totals.shipping === 0
                        ? "FREE"
                        : formatRupees(totals.shipping)}
                    </span>
                  </div>

                  <div className="checkout-grand-total">
                    <strong>Total</strong>
                    <strong>{formatRupees(totals.total)}</strong>
                  </div>
                </div>

                <div className="checkout-note">
                  <FiShoppingBag />
                  <p>
                    This is a demo checkout. No actual payment will be charged.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CheckoutModal;
