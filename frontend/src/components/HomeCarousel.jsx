import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import { formatPrice, imageUrl } from '../utils/helpers';

export default function HomeCarousel({ books = [] }) {
  const featured = books.find((b) => b.image) || books[0];

  return (
    <section className="home-hero" aria-label="Présentation">
      <div>
        <p className="home-hero-eyebrow">Livres Gourmands</p>
        <h1>La cuisine, en livres choisis avec soin</h1>
        <p className="home-hero-lead">
          Pâtisserie, cuisine du monde ou techniques de chef : une sélection
          d&apos;ouvrages pour cuisiner chez vous, à votre rythme.
        </p>
        <div className="home-hero-actions">
          <Button as={Link} to="/catalogue" variant="primary" size="lg">
            Voir le catalogue
          </Button>
          {featured && (
            <Button
              as={Link}
              to={`/ouvrage/${featured.id}`}
              variant="outline-primary"
              size="lg"
            >
              Ouvrage en vedette
            </Button>
          )}
        </div>
      </div>
      {featured && (
        <div className="home-hero-cover">
          <img
            src={imageUrl(featured.image)}
            alt={`Couverture — ${featured.name}`}
            loading="eager"
          />
          <p className="home-hero-cover-caption">
            En vedette : <strong>{featured.name}</strong>
            <br />
            {formatPrice(featured.price)}
          </p>
        </div>
      )}
    </section>
  );
}
