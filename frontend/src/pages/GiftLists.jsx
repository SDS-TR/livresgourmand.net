import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import ListGroup from 'react-bootstrap/ListGroup';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import NavBar from '../components/NavBar';
import ProtectedRoute from '../components/ProtectedRoute';
import SiteFooter from '../components/SiteFooter';

function GiftListsContent() {
  const [lists, setLists] = useState([]);
  const [titre, setTitre] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    api.get('/listes-cadeaux').then((r) => setLists(r.data)).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/listes-cadeaux', { titre });
      setMessage(`Liste créée. Code à partager : ${res.data.code_partage}`);
      setTitre('');
      load();
    } catch (err) {
      setError(err.userMessage || 'Erreur');
    }
  };

  return (
    <div className="site-container py-4">
      <h1 className="page-title mb-4">Mes listes de cadeaux</h1>
      {message && <AlertBanner variant="success" message={message} />}
      {error && <AlertBanner variant="danger" message={error} />}

      <Form onSubmit={handleCreate} className="filters-panel mb-4">
        <Form.Group>
          <Form.Label>Nouvelle liste</Form.Label>
          <div className="d-flex gap-2">
            <Form.Control
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder="Ex. : Noël 2026"
              required
            />
            <Button type="submit" variant="primary">
              Créer
            </Button>
          </div>
        </Form.Group>
      </Form>

      <ListGroup>
        {lists.map((list) => (
          <ListGroup.Item
            key={list.id}
            className="d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{list.titre}</strong>
              <br />
              <small className="text-muted">Code : {list.code_partage}</small>
            </div>
            <Button
              as={Link}
              to={`/listes-cadeaux/${list.id}`}
              size="sm"
              variant="outline-primary"
            >
              Gérer
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {!lists.length && <p className="text-muted mt-3">Aucune liste pour le moment.</p>}
    </div>
  );
}

export default function GiftLists() {
  return (
    <>
      <NavBar />
      <main>
        <ProtectedRoute>
          <GiftListsContent />
        </ProtectedRoute>
      </main>
      <SiteFooter />
    </>
  );
}
