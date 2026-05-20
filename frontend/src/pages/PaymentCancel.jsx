import { Link, useSearchParams } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';

export default function PaymentCancel() {
  const [params] = useSearchParams();
  const orderId = params.get('order');

  return (
    <>
      <NavBar />
      <main className="site-container py-5 text-center">
        <h1 className="page-title">Paiement annulé</h1>
        <p className="text-muted">
          {orderId
            ? `La commande #${orderId} n'a pas été payée. Vous pouvez réessayer.`
            : 'Vous pouvez retourner au panier et réessayer.'}
        </p>
        <Button as={Link} to="/panier" variant="primary" className="me-2">
          Retour au panier
        </Button>
        <Button as={Link} to="/catalogue" variant="outline-primary">
          Catalogue
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}
