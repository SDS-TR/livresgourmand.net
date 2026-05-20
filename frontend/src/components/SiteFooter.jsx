import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <p className="mb-0">
          © {new Date().getFullYear()} Livres Gourmands
        </p>
        <nav className="d-flex flex-wrap gap-3 justify-content-center" aria-label="Pied de page">
          <Link to="/catalogue">Catalogue</Link>
          <Link to="/aide">Aide</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/liste-cadeaux/consulter">Liste cadeaux</Link>
        </nav>
      </div>
    </footer>
  );
}
