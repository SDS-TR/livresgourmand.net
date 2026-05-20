import { Link, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import AlertBanner from '../components/AlertBanner';
import CartFeedback from '../components/CartFeedback';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';
import { useCart } from '../context/CartContext';
import { formatPrice, imageUrl } from '../utils/helpers';

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

  const handleRemove = (productId, productName) => {
    if (window.Swal) {
      window.Swal.fire({
        title: 'Retirer cet article ?',
        text: productName,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, retirer',
        cancelButtonText: 'Annuler',
        confirmButtonColor: '#32435F',
      }).then((result) => {
        if (result.isConfirmed) removeFromCart(productId);
      });
      return;
    }
    removeFromCart(productId);
  };


  return (
    <>
      <NavBar />
      <CartFeedback />
      <main>
        <Container className="cart-container py-4">
          <h1 className="page-title mb-4">Mon panier</h1>

          {!cartItems.length ? (
            <div className="text-center py-5">
              <p className="text-muted mb-3">Votre panier est vide.</p>
              <Button as={Link} to="/catalogue" variant="primary">
                Parcourir le catalogue
              </Button>
            </div>
          ) : (
            <Row className="g-4">
              <Col lg={8}>
                <div className="table-responsive">
                  <table className="cart-table table align-middle">
                    <thead>
                      <tr>
                        <th scope="col">Image</th>
                        <th scope="col">Produit</th>
                        <th scope="col">Prix</th>
                        <th scope="col">Quantité</th>
                        <th scope="col">Total</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <img
                              src={imageUrl(item.image)}
                              alt={item.name}
                              width="72"
                              height="96"
                            />
                          </td>
                          <td>{item.name}</td>
                          <td>{formatPrice(item.price)}</td>
                          <td>
                            <input
                              className="quantity-input"
                              type="number"
                              min="1"
                              max={item.stock || 99}
                              value={item.quantity}
                              aria-label={`Quantité pour ${item.name}`}
                              onChange={(event) =>
                                updateQuantity(item.id, parseInt(event.target.value, 10))
                              }
                            />
                          </td>
                          <td>{formatPrice(item.price * item.quantity)}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-link text-danger p-0"
                              aria-label={`Retirer ${item.name}`}
                              onClick={() => handleRemove(item.id, item.name)}
                            >
                              <i className="fas fa-trash" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Col>
              <Col lg={4}>
                <aside className="cart-summary p-4 rounded">
                  <h2 className="h5">Résumé</h2>
                  <p>Articles : {cartItems.length}</p>
                  <p className="h4 price-text">Total : {formatPrice(cartTotal)}</p>
                  <div className="d-grid gap-2">
                    <Button
                      variant="primary"
                      onClick={() => navigate('/checkout')}
                    >
                      Procéder au paiement
                    </Button>
                    <Button variant="outline-secondary" onClick={clearCart}>
                      Vider le panier
                    </Button>
                  </div>
                </aside>
              </Col>
            </Row>
          )}
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
