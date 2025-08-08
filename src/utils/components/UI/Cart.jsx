import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { UserProgressContext } from '../../context/UserProgressContext';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import CartItem from './CartItem';
import { currencyFormatter } from '../../utils/currencyFormatter';

export default function Cart() {
  const cartCtx = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext);
  const cartTotal = cartCtx.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <Modal
      open={userProgressCtx.progress === 'cart'}
      onClose={userProgressCtx.hideCart}
      className="cart"
    >
      <h2>Your Cart</h2>
      <ul>
        {cartCtx.items.map(item => (
          <CartItem
            key={item.id}
            name={item.name}
            quantity={item.quantity}
            price={item.price}
            onIncrease={() => cartCtx.addItem(item)}
            onDecrease={() => cartCtx.removeItem(item.id)}
          />
        ))}
      </ul>
      <p className="cart-total">{currencyFormatter.format(cartTotal)}</p>
      <p className="modal-actions">
        <Button textOnly onClick={userProgressCtx.hideCart}>Close</Button>
        {cartCtx.items.length > 0 && <Button onClick={userProgressCtx.showCheckout}>Go to checkout</Button>}
      </p>
    </Modal>
  );
}
