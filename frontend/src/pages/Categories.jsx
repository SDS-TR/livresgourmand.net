import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await api.get('/categories');
        setCategories(response.data);
      } catch (fetchError) {
        setError(fetchError.userMessage || 'Impossible de charger les catégories.');
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <>
      <NavBar categories={categories} />
      <main>
        <Container className="py-4">
          <h1 className="page-title mb-4">Catégories de livres</h1>
          {error && <AlertBanner variant="danger" message={error} />}
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" />
            </div>
          ) : (
            <Row xs={1} md={2} lg={3} className="g-4">
              {categories.map((category) => (
                <Col key={category.id}>
                  <Card className="h-100 category-card shadow-sm">
                    <Card.Body className="d-flex flex-column">
                      <Card.Title>{category.name}</Card.Title>
                      <Card.Text className="text-muted">
                        Parcourez tous les ouvrages de cette catégorie.
                      </Card.Text>
                      <Link
                        className="btn btn-primary mt-auto"
                        to={`/catalogue?category=${category.id}`}
                      >
                        Voir les livres
                      </Link>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
