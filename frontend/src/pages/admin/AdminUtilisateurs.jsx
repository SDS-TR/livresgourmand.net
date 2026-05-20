import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Table from 'react-bootstrap/Table';
import api from '../../api/axios';

export default function AdminUtilisateurs() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    email: '',
    password: '',
    nom: '',
    role: 'editeur',
  });

  const load = () => api.get('/users').then((r) => setUsers(r.data));

  useEffect(() => {
    load();
  }, []);

  const createUser = async (e) => {
    e.preventDefault();
    await api.post('/users', form);
    setForm({ email: '', password: '', nom: '', role: 'editeur' });
    load();
  };

  const toggleActive = async (id) => {
    await api.put(`/users/${id}/actif`);
    load();
  };

  const changeRole = async (id, role) => {
    await api.put(`/users/${id}/role`, { role });
    load();
  };

  return (
    <div>
      <h1 className="page-title mb-4">Gestion des utilisateurs</h1>
      <Form onSubmit={createUser} className="filters-panel mb-4">
        <Form.Group className="mb-2">
          <Form.Label>Courriel</Form.Label>
          <Form.Control
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Mot de passe</Form.Label>
          <Form.Control
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Nom</Form.Label>
          <Form.Control
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
          />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Rôle</Form.Label>
          <Form.Select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="editeur">Éditeur</option>
            <option value="gestionnaire">Gestionnaire</option>
            <option value="administrateur">Administrateur</option>
          </Form.Select>
        </Form.Group>
        <Button type="submit" variant="primary">
          Créer compte back-office
        </Button>
      </Form>
      <Table striped responsive>
        <thead>
          <tr>
            <th>Email</th>
            <th>Nom</th>
            <th>Rôle</th>
            <th>Actif</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.email}</td>
              <td>{u.nom}</td>
              <td>
                <Form.Select
                  size="sm"
                  value={u.role}
                  onChange={(e) => changeRole(u.id, e.target.value)}
                >
                  <option value="client">Client</option>
                  <option value="editeur">Éditeur</option>
                  <option value="gestionnaire">Gestionnaire</option>
                  <option value="administrateur">Administrateur</option>
                </Form.Select>
              </td>
              <td>{u.actif ? 'Oui' : 'Non'}</td>
              <td>
                <Button size="sm" variant="outline-secondary" onClick={() => toggleActive(u.id)}>
                  {u.actif ? 'Suspendre' : 'Réactiver'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
