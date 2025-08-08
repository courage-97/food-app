import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { data } from "./data/meals";
import { currencyFormatter } from "./utils/currencyFormatter";

function LandingPage() {
  const [cartItems, setCartItems] = useState({});
  const navigate = useNavigate();

  function handleAddToCart(meal) {
    setCartItems(prev => {
      const existingItem = prev[meal.id];
      return {
        ...prev,
        [meal.id]: existingItem
          ? { ...existingItem, quantity: existingItem.quantity + 1 }
          : { ...meal, quantity: 1 }
      };
    });
  }

  function handleRemoveFromCart(id) {
    setCartItems(prev => {
      const updated = { ...prev };
      if (updated[id].quantity === 1) {
        delete updated[id];
      } else {
        updated[id].quantity -= 1;
      }
      return updated;
    });
  }

  function handleGoToCheckout() {
    navigate("/checkout", { state: { cartItems } });
  }

  return (
    <div>
      <ul id="meals">
        {data.map(meal => {
          const inCart = cartItems[meal.id];
          return (
            <li className="meal-item" key={meal.id}>
              <article>
                <img src={meal.image} alt={meal.name} />
                <div>
                  <h3>{meal.name}</h3>
                  <p className="meal-item-price">
                    {currencyFormatter.format(meal.price)}
                  </p>
                  <p className="meal-item-description">{meal.description}</p>
                </div>
                <div className="meal-item-action">
                  {!inCart ? (
                    <button
                      className="button"
                      onClick={() => handleAddToCart(meal)}
                    >
                      Add to cart
                    </button>
                  ) : (
                    <div className="cart-controls">
                      <button onClick={() => handleRemoveFromCart(meal.id)}>
                        -
                      </button>
                      <span>{inCart.quantity}</span>
                      <button onClick={() => handleAddToCart(meal)}>+</button>
                    </div>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <hr />

      <h2>Your Cart</h2>
      {Object.keys(cartItems).length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-summary">
            {Object.values(cartItems).map(item => (
              <li key={item.id}>
                {item.name} — {item.quantity} ×{" "}
                {currencyFormatter.format(item.price)} ={" "}
                <strong>
                  {currencyFormatter.format(item.quantity * item.price)}
                </strong>
              </li>
            ))}
          </ul>
          <button onClick={handleGoToCheckout} className="button">
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default LandingPage;

