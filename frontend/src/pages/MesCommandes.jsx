import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from 'react-bootstrap/Badge';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import NavBar from '../components/NavBar';
import ProtectedRoute from '../components/ProtectedRoute';
import SiteFooter from '../components/SiteFooter';
import { formatPrice, ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from '../utils/helpers';

function MesCommandesList() {
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/orders/mes-commandes'), api.get('/payments/mes-paiements')])
      .then(([o, p]) => {
        setOrders(o.data);
        setPayments(p.data);
      })
      .catch((e) => setError(e.userMessage || 'Erreur de chargement'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-loading">
        <Spinner animation="border" size="sm" />
      </div>
    );
  }

  return (
    <div className="site-container py-4">
      <h1 className="page-title mb-4">Mes commandes</h1>
      {error && <AlertBanner variant="danger" message={error} />}

      <h2 className="h5 mb-3">Commandes</h2>
      {orders.length ? (
        <Table responsive className="mb-5">
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Total</th>
              <th>Statut</th>
              <th>Paiement</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{new Date(o.created_at).toLocaleDateString('fr-CA')}</td>
                <td>{formatPrice(o.total)}</td>
                <td>
                  <Badge bg="secondary">
                    {ORDER_STATUS_LABELS[o.status] || o.status}
                  </Badge>
                </td>
                <td>
                  <Badge bg={o.payment_status === 'paye' ? 'success' : 'warning'}>
                    {PAYMENT_STATUS_LABELS[o.payment_status] || o.payment_status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p className="text-muted">Aucune commande.</p>
      )}

      <h2 className="h5 mb-3">Historique des paiements</h2>
      {payments.length ? (
        <Table responsive>
          <thead>
            <tr>
              <th>Commande</th>
              <th>Montant</th>
              <th>Statut</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>#{p.order_id}</td>
                <td>{formatPrice(p.montant)}</td>
                <td>{p.statut}</td>
                <td>{new Date(p.created_at).toLocaleDateString('fr-CA')}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p className="text-muted">Aucun paiement enregistré.</p>
      )}

      <Link to="/catalogue" className="btn btn-outline-primary mt-3">
        Continuer mes achats
      </Link>
    </div>
  );
}

export default function MesCommandes() {
  return (
    <>
      <NavBar />
      <main>
        <ProtectedRoute>
          <MesCommandesList />
        </ProtectedRoute>
      </main>
      <SiteFooter />
    </>
  );
}
