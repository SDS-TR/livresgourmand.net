import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import api from '../../api/axios';
import AlertBanner from '../../components/AlertBanner';

export default function AdminCommentaires() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => {
    api.get('/commentaires/en-attente').then((r) => setItems(r.data));
  };

  useEffect(() => {
    load();
  }, []);

  const validate = async (id) => {
    await api.put(`/commentaires/${id}/valider`);
    setMsg('Commentaire validé.');
    load();
  };

  const reject = async (id) => {
    await api.delete(`/commentaires/${id}`);
    setMsg('Commentaire rejeté.');
    load();
  };

  return (
    <div>
      <h1 className="page-title mb-4">Validation des commentaires</h1>
      {msg && <AlertBanner variant="success" message={msg} />}
      <Table responsive striped>
        <thead>
          <tr>
            <th>Ouvrage</th>
            <th>Auteur</th>
            <th>Commentaire</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id}>
              <td>{c.product_name}</td>
              <td>{c.author_name}</td>
              <td>{c.contenu}</td>
              <td>
                <Button size="sm" variant="success" className="me-1" onClick={() => validate(c.id)}>
                  Valider
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => reject(c.id)}>
                  Rejeter
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      {!items.length && <p className="text-muted">Aucun commentaire en attente.</p>}
    </div>
  );
}
