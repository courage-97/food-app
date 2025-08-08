import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccessPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const customerName = state?.name || "Guest";

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎉 Order Confirmed!</h1>
      <p style={styles.message}>
        Thank you, <strong>{customerName}</strong>! Your delicious food is being prepared. 🍽️
      </p>
      <button onClick={() => navigate("/home")} style={styles.button}>
        Back to Home
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "4rem 2rem",
    fontFamily: "sans-serif",
    backgroundColor: "#f8f8f8",
    borderRadius: "8px",
    maxWidth: "500px",
    margin: "4rem auto",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  title: {
    fontSize: "2rem",
    color: "#2ecc71"
  },
  message: {
    fontSize: "1.2rem",
    marginTop: "1rem"
  },
  button: {
    marginTop: "2rem",
    padding: "0.75rem 1.5rem",
    backgroundColor: "#2ecc71",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem"
  }
};

export default OrderSuccessPage;
