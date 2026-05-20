import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import BookCard from '../components/BookCard';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

export default function GiftListConsult() {
  const [code, setCode] = useState('');
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const { addToCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setList(null);
    try {
      const res = await api.get(`/listes-cadeaux/code/${code.trim().toUpperCase()}`);
      setList(res.data);
    } catch {
      setError('Liste introuvable. Vérifiez le code.');
    }
  };

  const buyAll = () => {
    if (!list?.items?.length) return;
    clearCart();
    list.items.forEach((item) => {
      addToCart(
        {
          id: item.product_id,
          name: item.name,
          price: item.price,
          image: item.image,
          stock: item.stock,
        },
        item.quantity
      );
    });
    navigate('/liste-cadeaux/paiement', { state: { fromGiftList: true } });
  };

  return (
    <>
      <NavBar />
      <main className="site-container py-4">
        <h1 className="page-title mb-3">Liste de cadeaux d&apos;un ami</h1>
        <p className="text-muted mb-4">
          Entrez le code partagé pour consulter et acheter des ouvrages de la liste.
        </p>

        <Form onSubmit={handleSearch} className="filters-panel mb-4">
          <Row className="g-2 align-items-end">
            <Col md={6}>
              <Form.Label>Code personnalisé</Form.Label>
              <Form.Control
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ex. : A1B2C3D4"
                required
              />
            </Col>
            <Col md={3}>
              <Button type="submit" variant="primary" className="w-100">
                Consulter
              </Button>
            </Col>
          </Row>
        </Form>

        {error && <AlertBanner variant="danger" message={error} />}

        {list && (
          <>
            <h2 className="h4">{list.titre}</h2>
            <p className="text-muted small mb-3">Code : {list.code_partage}</p>
            <Row xs={2} md={3} lg={4} className="catalog-grid g-4 mb-4">
              {list.items.map((item) => (
                <Col key={item.id}>
                  <BookCard
                    book={{
                      id: item.product_id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                      stock: item.stock,
                    }}
                  />
                </Col>
              ))}
            </Row>
            {list.items.length > 0 && (
              <Button variant="primary" size="lg" onClick={buyAll}>
                Acheter toute la sélection ({formatPrice(
                  list.items.reduce((s, i) => s + i.price * i.quantity, 0)
                )})
              </Button>
            )}
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
