import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { NIVEAUX } from '../utils/helpers';

export default function ProductFilters({
  categories,
  selectedCategory,
  search,
  niveau,
  sort,
  onCategoryChange,
  onSearchChange,
  onNiveauChange,
  onSortChange,
}) {
  return (
    <Form className="filters-panel" role="search" aria-label="Filtrer les ouvrages">
      <Row className="g-3">
        <Col sm={6} md={3}>
          <Form.Group controlId="filter-category">
            <Form.Label>Catégorie</Form.Label>
            <Form.Select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
            >
              <option value="">Toutes</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col sm={6} md={3}>
          <Form.Group controlId="filter-niveau">
            <Form.Label>Niveau</Form.Label>
            <Form.Select value={niveau} onChange={(e) => onNiveauChange(e.target.value)}>
              <option value="">Tous</option>
              {NIVEAUX.map((n) => (
                <option key={n.value} value={n.value}>
                  {n.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col sm={6} md={3}>
          <Form.Group controlId="filter-sort">
            <Form.Label>Trier par</Form.Label>
            <Form.Select value={sort} onChange={(e) => onSortChange(e.target.value)}>
              <option value="">Nom (A–Z)</option>
              <option value="popularite">Popularité</option>
              <option value="prix_asc">Prix croissant</option>
              <option value="prix_desc">Prix décroissant</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col sm={6} md={3}>
          <Form.Group controlId="filter-search">
            <Form.Label>Recherche</Form.Label>
            <Form.Control
              type="search"
              placeholder="Titre, auteur, ISBN…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </Form.Group>
        </Col>
      </Row>
    </Form>
  );
}
