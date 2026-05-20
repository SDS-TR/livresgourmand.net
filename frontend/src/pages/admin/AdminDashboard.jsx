import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { user, isEditeur, isGestionnaire, isAdministrateur } = useAuth();

  const cards = [
    {
      title: 'Ouvrages',
      text: 'Catalogue et stock',
      to: '/admin/ouvrages',
      show: isGestionnaire || isAdministrateur,
    },
    {
      title: 'Commandes',
      text: 'Suivi des commandes clients',
      to: '/admin/commandes',
      show: isGestionnaire || isAdministrateur,
    },
    {
      title: 'Ventes',
      text: 'Rapports par catégorie',
      to: '/admin/ventes',
      show: isGestionnaire || isAdministrateur,
    },
    {
      title: 'Commentaires',
      text: 'Validation éditoriale',
      to: '/admin/commentaires',
      show: isEditeur || isAdministrateur,
    },
    {
      title: 'Catégories',
      text: 'Gestion des catégories',
      to: '/admin/categories',
      show: isEditeur || isAdministrateur,
    },
    {
      title: 'Utilisateurs',
      text: 'Comptes et rôles',
      to: '/admin/utilisateurs',
      show: isAdministrateur,
    },
    {
      title: 'Paiements',
      text: 'Transactions (sans données bancaires)',
      to: '/admin/paiements',
      show: isAdministrateur,
    },
  ].filter((c) => c.show);

  return (
    <div>
      <h1 className="page-title mb-2">Tableau de bord</h1>
      <p className="text-muted mb-4">
        Connecté en tant que <strong>{user?.nom || user?.email}</strong> ({user?.role})
      </p>
      <Row className="g-4">
        {cards.map((card) => (
          <Col md={6} key={card.to}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                <Card.Text>{card.text}</Card.Text>
                <Link to={card.to} className="btn btn-primary btn-sm">
                  Ouvrir
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
