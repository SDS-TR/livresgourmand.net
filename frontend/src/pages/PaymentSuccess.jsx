import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import api from '../api/axios';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const [message, setMessage] = useState('Paiement en cours de confirmation…');

  useEffect(() => {
    const sessionId = params.get('session_id');
    const orderId = params.get('order');

    if (sessionId) {
      api.get(`/payments/confirm?session_id=${sessionId}`).then(() => {
        setMessage('Paiement confirmé. Un courriel de confirmation vous sera envoyé.');
      });
    } else if (orderId) {
      setMessage(`Commande #${orderId} confirmée (mode simulation).`);
    }
  }, [params]);

  return (
    <>
      <NavBar />
      <main className="site-container py-5 text-center">
        <h1 className="page-title text-success">Merci pour votre achat</h1>
        <p className="lead">{message}</p>
        <Button as={Link} to="/mes-commandes" variant="primary" className="me-2">
          Mes commandes
        </Button>
        <Button as={Link} to="/" variant="outline-primary">
          Accueil
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}
