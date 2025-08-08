import { useLocation, useNavigate } from "react-router-dom";
import { currencyFormatter } from "./utils/currencyFormatter";

function CheckoutPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cartItems = state?.cartItems || {};

  const total = Object.values(cartItems).reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  function handleSubmit(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const customerData = Object.fromEntries(fd.entries());

    // Redirect to success page
    navigate("/success", { state: { name: customerData.name } });
  }

  if (Object.keys(cartItems).length === 0) {
    return (
      <div style={styles.emptyCart}>
        <h2>No items in cart</h2>
        <button onClick={() => navigate("/")} style={styles.button}>
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Checkout</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <ul style={styles.itemList}>
          {Object.values(cartItems).map(item => (
            <li key={item.id} style={styles.item}>
              <span>
                {item.name} — {item.quantity} × {currencyFormatter.format(item.price)}
              </span>
              <strong>{currencyFormatter.format(item.quantity * item.price)}</strong>
            </li>
          ))}
        </ul>

        <p style={styles.total}>
          Total: <strong>{currencyFormatter.format(total)}</strong>
        </p>

        <div style={styles.formGroup}>
          <label>Full Name</label>
          <input name="name" type="text" required placeholder="John Doe" style={styles.input} />

          <label>Email Address</label>
          <input name="email" type="email" required placeholder="email@example.com" style={styles.input} />

          <label>Delivery Address</label>
          <input name="address" type="text" required placeholder="123 Main Street" style={styles.input} />
        </div>

        <div style={styles.actions}>
          <button type="button" onClick={() => navigate("/home")} style={styles.cancel}>
            Cancel
          </button>
          <button type="submit" style={styles.submit}>
            Submit Order
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "3rem 1rem",
    maxWidth: "600px",
    margin: "2rem auto",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  heading: {
    textAlign: "center",
    marginBottom: "2rem",
    color: "#2c3e50"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem"
  },
  itemList: {
    listStyle: "none",
    padding: 0,
    borderBottom: "1px solid #eee"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "0.5rem 0"
  },
  total: {
    fontSize: "1.2rem",
    textAlign: "right",
    marginTop: "1rem"
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem"
  },
  input: {
    padding: "0.6rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem"
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "1rem"
  },
  submit: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#2ecc71",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  cancel: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  button: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  emptyCart: {
    textAlign: "center",
    marginTop: "5rem",
    fontFamily: "sans-serif"
  }
};

export default CheckoutPage;


