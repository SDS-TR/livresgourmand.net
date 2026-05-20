import { useCart } from '../context/CartContext';
import AlertBanner from './AlertBanner';

export default function CartFeedback() {
  const { feedback } = useCart();

  if (!feedback) return null;

  return (
    <div className="cart-feedback position-fixed top-0 end-0 p-3" style={{ zIndex: 1080 }}>
      <AlertBanner variant={feedback.type} message={feedback.message} />
    </div>
  );
}
