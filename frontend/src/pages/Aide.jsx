import Accordion from 'react-bootstrap/Accordion';
import NavBar from '../components/NavBar';
import SiteFooter from '../components/SiteFooter';

const faqs = [
  {
    q: 'Comment créer une liste de cadeaux ?',
    a: 'Connectez-vous, allez dans « Listes cadeaux », créez une liste et partagez le code généré avec vos proches.',
  },
  {
    q: 'Comment payer en toute sécurité ?',
    a: 'Le paiement passe par Stripe. Aucune donnée bancaire n\'est conservée sur livresgourmands.net.',
  },
  {
    q: 'Puis-je laisser un avis ?',
    a: 'Seuls les clients ayant acheté un ouvrage peuvent publier un avis (note). Les commentaires textuels sont validés par un éditeur.',
  },
  {
    q: 'Combien de temps mon panier reste-t-il actif ?',
    a: 'Le panier est lié à votre session et expire après 30 minutes d\'inactivité.',
  },
];

export default function Aide() {
  return (
    <>
      <NavBar />
      <main className="site-container py-4">
        <h1 className="page-title mb-4">Aide en ligne</h1>
        <Accordion defaultActiveKey="0">
          {faqs.map((item, i) => (
            <Accordion.Item eventKey={String(i)} key={item.q}>
              <Accordion.Header>{item.q}</Accordion.Header>
              <Accordion.Body>{item.a}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </main>
      <SiteFooter />
    </>
  );
}
