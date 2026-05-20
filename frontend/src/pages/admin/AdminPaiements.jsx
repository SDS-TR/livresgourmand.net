import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import api from '../../api/axios';
import { formatPrice } from '../../utils/helpers';

export default function AdminPaiements() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    api.get('/payments').then((r) => setPayments(r.data));
  }, []);

  return (
    <div>
      <h1 className="page-title mb-4">Supervision des transactions</h1>
      <p className="text-muted small mb-3">
        Rapports sans données bancaires (conformité PCI DSS).
      </p>
      <Table striped responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Commande</th>
            <th>Client</th>
            <th>Montant</th>
            <th>Statut</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>#{p.order_id}</td>
              <td>{p.user_email}</td>
              <td>{formatPrice(p.montant)}</td>
              <td>{p.statut}</td>
              <td>{new Date(p.created_at).toLocaleDateString('fr-CA')}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
