import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const PLACEHOLDER =
  'https://placehold.co/400x560/f0ebe4/6b4423?text=Livre';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import CartFeedback from '../components/CartFeedback';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice, getNiveauLabel, imageUrl, isInStock } from '../utils/helpers';

function StarRating({ rating }) {
  return (
    <span aria-label={`Note ${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={`fas fa-star ${star <= rating ? 'text-warning' : 'text-muted'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [avisOptions, setAvisOptions] = useState([]);
  const [avisForm, setAvisForm] = useState({ note: 5, option_label: '' });
  const [commentForm, setCommentForm] = useState({ contenu: '' });
  const [feedback, setFeedback] = useState('');
  const [imgSrc, setImgSrc] = useState(PLACEHOLDER);

  const loadBook = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get(`/ouvrages/${id}`);
      setBook(response.data);
    } catch (fetchError) {
      setError(fetchError.userMessage || 'Ouvrage introuvable.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBook();
    api.get('/avis/options').then((r) => setAvisOptions(r.data)).catch(() => {});
  }, [id]);

  useEffect(() => {
    if (book?.image) {
      setImgSrc(imageUrl(book.image));
    }
  }, [book]);

  const handleAvisSubmit = async (event) => {
    event.preventDefault();
    setFeedback('');
    try {
      await api.post('/avis', {
        product_id: Number(id),
        note: Number(avisForm.note),
        option_label: avisForm.option_label,
      });
      setFeedback('Avis publié.');
      loadBook();
    } catch (e) {
      setFeedback(e.userMessage || 'Impossible de publier l\'avis.');
    }
  };

  const handleCommentSubmit = async (event) => {
    event.preventDefault();
    setFeedback('');
    try {
      await api.post('/commentaires', {
        product_id: Number(id),
        contenu: commentForm.contenu,
      });
      setCommentForm({ contenu: '' });
      setFeedback('Commentaire soumis pour validation.');
    } catch (e) {
      setFeedback(e.userMessage || 'Erreur.');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="site-container py-5">
        <AlertBanner variant="danger" message={error || 'Ouvrage introuvable'} />
        <Button as={Link} to="/" variant="primary">
          Retour à l&apos;accueil
        </Button>
      </div>
    );
  }

  const inStock = isInStock(book);

  return (
    <>
      <NavBar />
      <CartFeedback />
      <main>
        <div className="site-container py-4">
          <Row className="g-4 g-lg-5">
            <Col xs={12} md={5} lg={4}>
              <img
                src={imgSrc}
                alt={book.name}
                className="product-detail-image"
                onError={() => setImgSrc(PLACEHOLDER)}
              />
            </Col>
            <Col md={7}>
              <Badge bg="secondary" className="mb-2">
                {book.category || 'Sans catégorie'}
              </Badge>
              <h1 className="page-title">{book.name}</h1>
              {book.auteur && <p className="text-muted">Par {book.auteur}</p>}
              {book.niveau && (
                <Badge bg="light" text="dark" className="me-1">
                  {getNiveauLabel(book.niveau)}
                </Badge>
              )}
              <p className="price-text h3">{formatPrice(book.price)}</p>
              <p>
                <strong>Disponibilité :</strong>{' '}
                <Badge bg={inStock ? 'success' : 'danger'}>
                  {inStock ? `${book.stock} en stock` : 'Rupture de stock'}
                </Badge>
              </p>
              <p className="product-description">
                {book.description ||
                  'Aucune description disponible pour cet ouvrage.'}
              </p>

              <Row className="align-items-end g-3 mb-3">
                <Col xs={4} md={3}>
                  <Form.Group>
                    <Form.Label>Quantité</Form.Label>
                    <Form.Control
                      type="number"
                      min="1"
                      max={book.stock || 1}
                      value={quantity}
                      disabled={!inStock}
                      onChange={(event) =>
                        setQuantity(Math.max(1, Number(event.target.value)))
                      }
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Button
                    variant="primary"
                    size="lg"
                    disabled={!inStock}
                    onClick={() => addToCart(book, quantity)}
                  >
                    <i className="fas fa-cart-plus me-2" aria-hidden="true" />
                    Ajouter au panier
                  </Button>
                </Col>
              </Row>
            </Col>
          </Row>

          <section className="mt-5" aria-labelledby="avis-titre">
            <h2 id="avis-titre" className="h4 mb-3">
              Avis ({book.avis?.length || 0})
            </h2>
            {book.avis?.length ? (
              <div className="reviews-list mb-4">
                {book.avis.map((a) => (
                  <article key={a.id} className="review-card p-3 mb-2">
                    <div className="d-flex justify-content-between">
                      <strong>{a.author_name}</strong>
                      <StarRating rating={a.note} />
                    </div>
                    {a.option_label && (
                      <p className="small text-muted mb-0 mt-1">{a.option_label}</p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-muted">Aucun avis pour le moment.</p>
            )}

            <h2 className="h4 mb-3">Commentaires validés ({book.commentaires?.length || 0})</h2>
            {book.commentaires?.length ? (
              <div className="mb-4">
                {book.commentaires.map((c) => (
                  <article key={c.id} className="review-card p-3 mb-2">
                    <strong>{c.author_name}</strong>
                    <p className="mb-0 mt-2">{c.contenu}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-muted mb-4">Aucun commentaire publié.</p>
            )}

            {feedback && (
              <AlertBanner
                variant={
                  feedback.includes('Erreur') || feedback.includes('Impossible')
                    ? 'danger'
                    : 'success'
                }
                message={feedback}
              />
            )}

            {isAuthenticated && (
              <>
                <Form onSubmit={handleAvisSubmit} className="review-form p-3 mb-3">
                  <h3 className="h5">Proposer un avis (acheteurs uniquement)</h3>
                  <Row className="g-3">
                    <Col md={3}>
                      <Form.Label>Note</Form.Label>
                      <Form.Select
                        value={avisForm.note}
                        onChange={(e) =>
                          setAvisForm((p) => ({ ...p, note: e.target.value }))
                        }
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col md={6}>
                      <Form.Label>Option</Form.Label>
                      <Form.Select
                        value={avisForm.option_label}
                        onChange={(e) =>
                          setAvisForm((p) => ({ ...p, option_label: e.target.value }))
                        }
                      >
                        <option value="">— Choisir —</option>
                        {avisOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col className="d-flex align-items-end">
                      <Button type="submit" variant="outline-primary">
                        Publier l&apos;avis
                      </Button>
                    </Col>
                  </Row>
                </Form>

                <Form onSubmit={handleCommentSubmit} className="review-form p-3">
                  <h3 className="h5">Proposer un commentaire (validation éditeur)</h3>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    required
                    value={commentForm.contenu}
                    onChange={(e) => setCommentForm({ contenu: e.target.value })}
                    className="mb-2"
                  />
                  <Button type="submit" variant="outline-primary">
                    Soumettre
                  </Button>
                </Form>
              </>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
