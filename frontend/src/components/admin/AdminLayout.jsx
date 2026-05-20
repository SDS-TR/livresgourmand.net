import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import { Link, NavLink, Outlet } from 'react-router-dom';
import NavBar from '../NavBar';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { isEditeur, isGestionnaire, isAdministrateur } = useAuth();

  const links = [
    { to: '/admin', label: 'Tableau de bord', end: true, show: true },
    {
      to: '/admin/ouvrages',
      label: 'Ouvrages',
      show: isGestionnaire || isAdministrateur,
    },
    {
      to: '/admin/commandes',
      label: 'Commandes',
      show: isGestionnaire || isAdministrateur,
    },
    {
      to: '/admin/ventes',
      label: 'Ventes',
      show: isGestionnaire || isAdministrateur,
    },
    {
      to: '/admin/commentaires',
      label: 'Commentaires',
      show: isEditeur || isAdministrateur,
    },
    {
      to: '/admin/categories',
      label: 'Catégories',
      show: isEditeur || isAdministrateur,
    },
    {
      to: '/admin/utilisateurs',
      label: 'Utilisateurs',
      show: isAdministrateur,
    },
    {
      to: '/admin/paiements',
      label: 'Paiements',
      show: isAdministrateur,
    },
  ].filter((l) => l.show);

  return (
    <>
      <NavBar />
      <Container fluid className="admin-layout py-4">
        <div className="row g-4">
          <aside className="col-lg-3">
            <nav className="admin-sidebar p-3" aria-label="Navigation back-office">
              <h2 className="h5 mb-3">Administration</h2>
              <Nav className="flex-column gap-1">
                {links.map((link) => (
                  <Nav.Link
                    key={link.to}
                    as={NavLink}
                    to={link.to}
                    end={link.end}
                    className="admin-nav-link"
                  >
                    {link.label}
                  </Nav.Link>
                ))}
              </Nav>
              <hr />
              <Link to="/" className="small">
                Retour à la boutique
              </Link>
            </nav>
          </aside>
          <main className="col-lg-9">
            <Outlet />
          </main>
        </div>
      </Container>
    </>
  );
}
