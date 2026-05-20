import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';
import api from '../api/axios';
import NavBar from '../components/NavBar';
import ProtectedRoute from '../components/ProtectedRoute';
import SiteFooter from '../components/SiteFooter';
import { formatPrice } from '../utils/helpers';

function GiftListDetail() {
  const { id } = useParams();
  const [list, setList] = useState(null);

  useEffect(() => {
    api.get('/listes-cadeaux').then((res) => {
      const found = res.data.find((l) => String(l.id) === String(id));
      if (found) {
        api.get(`/listes-cadeaux/code/${found.code_partage}`).then((r) => setList(r.data));
      }
    });
  }, [id]);

  if (!list) {
    return <p className="site-container py-4">Chargement…</p>;
  }

  return (
    <div className="site-container py-4">
      <h1 className="page-title">{list.titre}</h1>
      <p className="mb-3">
        Code à partager : <strong>{list.code_partage}</strong>
      </p>
      <ListGroup className="mb-4">
        {list.items?.map((item) => (
          <ListGroup.Item key={item.id} className="d-flex justify-content-between">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </ListGroup.Item>
        ))}
      </ListGroup>
      <Button as={Link} to="/listes-cadeaux" variant="outline-primary">
        Retour
      </Button>
    </div>
  );
}

export default function GiftListView() {
  return (
    <>
      <NavBar />
      <main>
        <ProtectedRoute>
          <GiftListDetail />
        </ProtectedRoute>
      </main>
      <SiteFooter />
    </>
  );
}
