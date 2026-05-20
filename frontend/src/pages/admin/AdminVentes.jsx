import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import api from '../../api/axios';
import { formatPrice } from '../../utils/helpers';

export default function AdminVentes() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    api.get('/ouvrages/rapport-ventes').then((r) => setReport(r.data));
  }, []);

  return (
    <div>
      <h1 className="page-title mb-4">Suivi des ventes</h1>
      <p className="text-muted mb-3">Ventes par catégorie (commandes payées).</p>
      <Table striped responsive>
        <thead>
          <tr>
            <th>Catégorie</th>
            <th>Unités vendues</th>
            <th>Revenus</th>
          </tr>
        </thead>
        <tbody>
          {report.map((row, i) => (
            <tr key={i}>
              <td>{row.category || 'Sans catégorie'}</td>
              <td>{row.units_sold}</td>
              <td>{formatPrice(row.revenue)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
