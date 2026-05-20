import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import api from '../../api/axios';
import AlertBanner from '../../components/AlertBanner';
import { formatPrice } from '../../utils/helpers';

export default function AdminCommandes() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await api.get('/orders');
        setOrders(response.data);
      } catch (fetchError) {
        setError(fetchError.userMessage || 'Impossible de charger les commandes.');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <div>
      <h1 className="page-title mb-4">Commandes clients</h1>
      {error && <AlertBanner variant="danger" message={error} />}

      {loading ? (
        <Spinner animation="border" />
      ) : (
        <Table responsive striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Client</th>
              <th>Total</th>
              <th>Articles</th>
              <th>Statut</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.user_email}</td>
                <td>{formatPrice(order.total)}</td>
                <td>{order.item_count}</td>
                <td>{order.status}</td>
                <td>
                  {order.created_at
                    ? new Date(order.created_at).toLocaleString('fr-CA')
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {!loading && !orders.length && !error && (
        <p className="text-muted">Aucune commande pour le moment.</p>
      )}
    </div>
  );
}
