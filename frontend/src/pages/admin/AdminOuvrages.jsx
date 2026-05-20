import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import api from '../../api/axios';
import AlertBanner from '../../components/AlertBanner';
import { formatPrice } from '../../utils/helpers';

const emptyForm = {
  name: '',
  price: '',
  category_id: '',
  description: '',
  stock: '0',
};

export default function AdminOuvrages() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [booksRes, categoriesRes] = await Promise.all([
        api.get('/ouvrages/admin/all'),
        api.get('/categories'),
      ]);
      setBooks(booksRes.data);
      setCategories(categoriesRes.data);
    } catch (fetchError) {
      setError(fetchError.userMessage || 'Erreur de chargement.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (book) => {
    setEditingId(book.id);
    setForm({
      name: book.name,
      price: String(book.price),
      category_id: book.category_id || '',
      description: book.description || '',
      stock: String(book.stock ?? 0),
    });
    setShowModal(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const payload = {
      name: form.name,
      price: Number(form.price),
      category_id: form.category_id || null,
      description: form.description,
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await api.put(`/ouvrages/${editingId}`, payload);
        setSuccess('Ouvrage modifié.');
      } else {
        await api.post('/ouvrages', payload);
        setSuccess('Ouvrage ajouté.');
      }
      setShowModal(false);
      loadData();
    } catch (submitError) {
      setError(submitError.userMessage || 'Impossible d\'enregistrer l\'ouvrage.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet ouvrage ?')) return;
    try {
      await api.delete(`/ouvrages/${id}`);
      setSuccess('Ouvrage supprimé.');
      loadData();
    } catch (deleteError) {
      setError(deleteError.userMessage || 'Suppression impossible.');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="page-title mb-0">Gestion des ouvrages</h1>
        <Button onClick={openCreate}>Ajouter un ouvrage</Button>
      </div>

      {error && <AlertBanner variant="danger" message={error} />}
      {success && <AlertBanner variant="success" message={success} />}

      {loading ? (
        <Spinner animation="border" />
      ) : (
        <Table responsive striped bordered hover>
          <thead>
            <tr>
              <th>Titre</th>
              <th>Catégorie</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.name}</td>
                <td>{book.category || '—'}</td>
                <td>{formatPrice(book.price)}</td>
                <td>{book.stock ?? 0}</td>
                <td>
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="me-2"
                    onClick={() => openEdit(book)}
                  >
                    Modifier
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(book.id)}
                  >
                    Supprimer
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingId ? 'Modifier un ouvrage' : 'Nouvel ouvrage'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row className="g-3">
              <Col md={12}>
                <Form.Label>Titre</Form.Label>
                <Form.Control
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, name: event.target.value }))
                  }
                />
              </Col>
              <Col md={6}>
                <Form.Label>Prix</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, price: event.target.value }))
                  }
                />
              </Col>
              <Col md={6}>
                <Form.Label>Stock</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  required
                  value={form.stock}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, stock: event.target.value }))
                  }
                />
              </Col>
              <Col md={12}>
                <Form.Label>Catégorie</Form.Label>
                <Form.Select
                  value={form.category_id}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, category_id: event.target.value }))
                  }
                >
                  <option value="">Sans catégorie</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={12}>
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, description: event.target.value }))
                  }
                />
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Annuler
            </Button>
            <Button type="submit" variant="primary">
              Enregistrer
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}
