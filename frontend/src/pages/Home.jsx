import { useEffect, useMemo, useState } from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import BookCard from '../components/BookCard';
import CartFeedback from '../components/CartFeedback';
import HomeCarousel from '../components/HomeCarousel';
import NavBar from '../components/NavBar';
import ProductFilters from '../components/ProductFilters';
import SiteFooter from '../components/SiteFooter';

export default function Home() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [niveau, setNiveau] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (selectedCategory) params.category_id = selectedCategory;
        if (search.trim()) params.search = search.trim();
        if (niveau) params.niveau = niveau;
        if (sort) params.sort = sort;

        const [booksRes, categoriesRes] = await Promise.all([
          api.get('/ouvrages', { params }),
          api.get('/categories'),
        ]);
        setBooks(booksRes.data);
        setCategories(categoriesRes.data);
      } catch (fetchError) {
        setError(fetchError.userMessage || 'Impossible de charger les ouvrages.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedCategory, search, niveau, sort]);

  const filteredBooks = useMemo(() => books, [books]);

  return (
    <>
      <NavBar categories={categories} />
      <CartFeedback />
      <main>
        <div className="site-container py-4">
          <HomeCarousel books={books} />

          <section aria-labelledby="catalogue-titre">
            <header className="section-intro">
              <h1 id="catalogue-titre" className="page-title">
                Notre catalogue
              </h1>
              <p>Filtrer par catégorie ou rechercher un titre.</p>
            </header>

            <ProductFilters
              categories={categories}
              selectedCategory={selectedCategory}
              search={search}
              niveau={niveau}
              sort={sort}
              onCategoryChange={setSelectedCategory}
              onSearchChange={setSearch}
              onNiveauChange={setNiveau}
              onSortChange={setSort}
            />

            {error && <AlertBanner variant="danger" message={error} />}

            {loading ? (
              <div className="text-loading" role="status">
                <Spinner animation="border" size="sm" className="me-2" />
                Chargement des ouvrages…
              </div>
            ) : (
              <Row xs={2} md={3} lg={4} className="catalog-grid g-4">
                {filteredBooks.map((book) => (
                  <Col key={book.id}>
                    <BookCard book={book} />
                  </Col>
                ))}
              </Row>
            )}

            {!loading && !filteredBooks.length && !error && (
              <p className="text-loading">Aucun ouvrage ne correspond à vos critères.</p>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
