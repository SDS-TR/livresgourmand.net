const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const imageUrl = (filename) => {
  if (!filename) {
    return 'https://placehold.co/400x560/f0ebe4/6b4423?text=Livre';
  }
  if (filename.startsWith('http://') || filename.startsWith('https://')) {
    return filename;
  }
  if (filename.startsWith('/')) {
    return filename;
  }
  return `${API_BASE}/uploads/${filename}`;
};

export const formatPrice = (price) =>
  new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD' }).format(
    Number(price) || 0
  );

export const isInStock = (product) => Number(product?.stock ?? 0) > 0;

export const getTitre = (book) => book?.titre || book?.name || 'Ouvrage';

export const NIVEAUX = [
  { value: 'debutant', label: 'Débutant' },
  { value: 'amateur', label: 'Amateur' },
  { value: 'chef', label: 'Chef' },
];

export const getNiveauLabel = (niveau) =>
  NIVEAUX.find((n) => n.value === niveau)?.label || niveau;

export const DELIVERY_OPTIONS = [
  { value: 'standard', label: 'Livraison standard (5–7 jours)' },
  { value: 'express', label: 'Livraison express (2–3 jours)' },
  { value: 'retrait', label: 'Retrait en librairie partenaire' },
];

export const ORDER_STATUS_LABELS = {
  en_attente: 'En attente',
  confirmee: 'Confirmée',
  expediee: 'Expédiée',
  livree: 'Livrée',
  annulee: 'Annulée',
};

export const PAYMENT_STATUS_LABELS = {
  en_attente: 'En attente',
  paye: 'Payé',
  echoue: 'Échoué',
};
