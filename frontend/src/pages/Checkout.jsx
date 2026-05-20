import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { DELIVERY_OPTIONS, formatPrice } from '../utils/helpers';

export default function Checkout({ requireAuth = true }) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [adresse, setAdresse] = useState('');
  const [typeLivraison, setTypeLivraison] = useState('standard');
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (requireAuth && !isAuthenticated) {
    return (
      <>
        <NavBar />
        <main className="site-container py-5 text-center">
          <p>Connectez-vous pour passer commande.</p>
          <Button as={Link} to="/connexion" variant="primary">
            Connexion
          </Button>
        </main>
        <SiteFooter />
      </>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cartItems.length) return;

    setLoading(true);
    setError('');

    try {
      const orderRes = await api.post('/orders/checkout', {
        items: cartItems,
        adresse_livraison: adresse,
        type_livraison: typeLivraison,
        user_email: email,
      });

      const payRes = await api.post('/payments/checkout', {
        orderId: orderRes.data.orderId,
      });

      clearCart();

      if (payRes.data.simulated) {
        navigate(`/paiement/succes?order=${orderRes.data.orderId}`);
      } else {
        window.location.href = payRes.data.url;
      }
    } catch (err) {
      setError(err.userMessage || 'Erreur lors du paiement.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBar />
      <main className="site-container py-4">
        <h1 className="page-title mb-4">Passer commande</h1>

        {!cartItems.length ? (
          <p className="text-muted">
            Panier vide.{' '}
            <Link to="/catalogue">Retour au catalogue</Link>
          </p>
        ) : (
          <>
            {error && <AlertBanner variant="danger" message={error} />}
            <Form onSubmit={handleSubmit} className="filters-panel">
              <Form.Group className="mb-3">
                <Form.Label>Courriel</Form.Label>
                <Form.Control
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Adresse de livraison</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  required
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Type de livraison</Form.Label>
                <Form.Select
                  value={typeLivraison}
                  onChange={(e) => setTypeLivraison(e.target.value)}
                >
                  {DELIVERY_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <p className="h5 price-text">Total : {formatPrice(cartTotal)}</p>
              <p className="text-muted small mb-3">
                Paiement sécurisé via Stripe. Aucune donnée bancaire stockée localement
                (conformité PCI DSS).
              </p>
              <Button type="submit" variant="primary" size="lg" disabled={loading}>
                {loading ? 'Redirection…' : 'Payer maintenant'}
              </Button>
            </Form>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
