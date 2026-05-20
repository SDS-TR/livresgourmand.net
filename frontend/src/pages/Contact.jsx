import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import api from '../api/axios';
import AlertBanner from '../components/AlertBanner';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' });
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/contact', form);
      setFeedback(res.data.message);
      setForm({ nom: '', email: '', sujet: '', message: '' });
    } catch (err) {
      setFeedback(err.userMessage || 'Erreur d\'envoi');
    }
  };

  return (
    <>
      <NavBar />
      <main className="site-container py-4">
        <h1 className="page-title mb-3">Nous contacter</h1>
        <p className="text-muted mb-4">Réponse habituelle sous 24 à 48 h ouvrables.</p>
        {feedback && (
          <AlertBanner
            variant={feedback.includes('Erreur') ? 'danger' : 'success'}
            message={feedback}
          />
        )}
        <Form onSubmit={handleSubmit} className="filters-panel">
          <Form.Group className="mb-3">
            <Form.Label>Nom</Form.Label>
            <Form.Control
              required
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Courriel</Form.Label>
            <Form.Control
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Sujet</Form.Label>
            <Form.Control
              value={form.sujet}
              onChange={(e) => setForm({ ...form, sujet: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </Form.Group>
          <Button type="submit" variant="primary">
            Envoyer
          </Button>
        </Form>
      </main>
      <SiteFooter />
    </>
  );
}
