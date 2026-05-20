import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { Link } from 'react-router-dom';
import { formatPrice, imageUrl, isInStock } from '../utils/helpers';
import { useCart } from '../context/CartContext';

const PLACEHOLDER =
  'https://placehold.co/400x560/f0ebe4/6b4423?text=Livre';

export default function BookCard({ book }) {
  const { addToCart } = useCart();
  const inStock = isInStock(book);
  const [imgSrc, setImgSrc] = useState(() => imageUrl(book.image));

  return (
    <Card className="book-card h-100">
      <Link to={`/ouvrage/${book.id}`} className="book-card-img-wrap d-block">
        <Card.Img
          variant="top"
          src={imgSrc}
          alt={`Couverture de ${book.name}`}
          className="book-card-img"
          loading="lazy"
          onError={() => setImgSrc(PLACEHOLDER)}
        />
      </Link>
      <Card.Body className="book-card-body d-flex flex-column">
        {book.category && (
          <span className="book-card-category">{book.category}</span>
        )}
        <Card.Title as="h3" className="book-card-title">
          <Link to={`/ouvrage/${book.id}`} className="text-decoration-none text-dark">
            {book.name}
          </Link>
        </Card.Title>
        <p className="price-text mb-0">{formatPrice(book.price)}</p>
        {!inStock && (
          <Badge className="badge-out align-self-start mt-2">Rupture de stock</Badge>
        )}
        <div className="book-card-actions mt-auto pt-3">
          <Button
            as={Link}
            to={`/ouvrage/${book.id}`}
            variant="outline-primary"
            size="sm"
          >
            Détails
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={!inStock}
            onClick={() => addToCart(book)}
          >
            Ajouter au panier
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
