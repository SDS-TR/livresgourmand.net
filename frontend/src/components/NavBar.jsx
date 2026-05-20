import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Badge from 'react-bootstrap/Badge';
import { Link, NavLink } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Logo from './Logo';

export default function NavBar({ categories: categoriesProp }) {
  const { totalItems } = useCart();
  const { isAuthenticated, isBackOffice, logout, user } = useAuth();
  const [categories, setCategories] = useState(categoriesProp || []);

  useEffect(() => {
    if (categoriesProp?.length) {
      setCategories(categoriesProp);
      return;
    }
    api.get('/categories').then((r) => setCategories(r.data)).catch(() => {});
  }, [categoriesProp]);

  const displayName = user?.nom || user?.email?.split('@')[0] || 'Compte';

  return (
    <header className="site-header">
      <div className="header-accent" aria-hidden="true" />

      <Navbar expand="lg" className="navbar-main" variant="light">
        <Container className="site-container navbar-inner">
          <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
            <Logo className="site-logo" height={44} />
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="main-navbar"
            aria-label="Ouvrir le menu"
            className="navbar-toggler-custom"
          />

          <Navbar.Collapse id="main-navbar" className="navbar-collapse-custom">
            <Nav className="navbar-nav-center">
              <Nav.Link as={NavLink} to="/" end className="nav-item-custom">
                <i className="fas fa-home nav-icon" aria-hidden="true" />
                Accueil
              </Nav.Link>
              <Nav.Link as={NavLink} to="/catalogue" className="nav-item-custom">
                <i className="fas fa-book-open nav-icon" aria-hidden="true" />
                Catalogue
              </Nav.Link>
              {categories.length > 0 && (
                <NavDropdown
                  title={
                    <span className="nav-dropdown-title">
                      <i className="fas fa-layer-group nav-icon" aria-hidden="true" />
                      Catégories
                    </span>
                  }
                  id="categories-dropdown"
                  className="nav-dropdown-custom"
                >
                  <NavDropdown.Item as={Link} to="/categories">
                    Toutes les catégories
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  {categories.map((category) => (
                    <NavDropdown.Item
                      key={category.id}
                      as={Link}
                      to={`/catalogue?category=${category.id}`}
                    >
                      {category.name}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              )}
            </Nav>

            <Nav className="navbar-nav-actions">
              <Nav.Link as={NavLink} to="/panier" className="nav-cart-btn">
                <i className="fas fa-shopping-bag" aria-hidden="true" />
                <span className="nav-cart-label">Panier</span>
                {totalItems > 0 && (
                  <Badge pill className="cart-badge">
                    {totalItems}
                  </Badge>
                )}
              </Nav.Link>

              {isAuthenticated ? (
                <NavDropdown
                  title={
                    <span className="nav-user-trigger">
                      <span className="nav-user-avatar" aria-hidden="true">
                        {displayName.charAt(0).toUpperCase()}
                      </span>
                      <span className="nav-user-name d-none d-xl-inline">{displayName}</span>
                      <i className="fas fa-chevron-down nav-user-chevron" aria-hidden="true" />
                    </span>
                  }
                  id="user-dropdown"
                  align="end"
                  className="nav-user-dropdown"
                >
                  <NavDropdown.Header className="dropdown-user-header">
                    {user?.email}
                  </NavDropdown.Header>
                  <NavDropdown.Item as={Link} to="/mes-commandes">
                    <i className="fas fa-box me-2" aria-hidden="true" />
                    Mes commandes
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/listes-cadeaux">
                    <i className="fas fa-gift me-2" aria-hidden="true" />
                    Listes cadeaux
                  </NavDropdown.Item>
                  {isBackOffice && (
                    <NavDropdown.Item as={Link} to="/admin">
                      <i className="fas fa-cog me-2" aria-hidden="true" />
                      Administration
                    </NavDropdown.Item>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logout}>
                    <i className="fas fa-sign-out-alt me-2" aria-hidden="true" />
                    Déconnexion
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <>
                  <Nav.Link as={NavLink} to="/connexion" className="nav-btn-ghost">
                    Connexion
                  </Nav.Link>
                  <Nav.Link as={NavLink} to="/inscription" className="nav-btn-cta">
                    S&apos;inscrire
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="navbar-sub">
        <Container className="site-container navbar-sub-inner">
          <span className="navbar-sub-tagline">
            <i className="fas fa-utensils me-2" aria-hidden="true" />
            La référence québécoise en livres de cuisine
          </span>
          <div className="navbar-sub-links">
            <Link to="/aide" className="navbar-sub-link">
              <i className="fas fa-circle-question me-1" aria-hidden="true" />
              Aide
            </Link>
            <Link to="/contact" className="navbar-sub-link">
              <i className="fas fa-envelope me-1" aria-hidden="true" />
              Contact
            </Link>
            <Link to="/liste-cadeaux/consulter" className="navbar-sub-link navbar-sub-link-highlight">
              <i className="fas fa-gift me-1" aria-hidden="true" />
              Liste cadeaux d&apos;un ami
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}
