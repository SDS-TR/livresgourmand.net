import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import AdminLayout from '../components/admin/AdminLayout';
import Home from '../pages/Home';
import Catalogue from '../pages/Catalogue';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import PaymentSuccess from '../pages/PaymentSuccess';
import PaymentCancel from '../pages/PaymentCancel';
import MesCommandes from '../pages/MesCommandes';
import GiftLists from '../pages/GiftLists';
import GiftListView from '../pages/GiftListView';
import GiftListConsult from '../pages/GiftListConsult';
import GiftListCheckout from '../pages/GiftListCheckout';
import Aide from '../pages/Aide';
import Contact from '../pages/Contact';
import Categories from '../pages/Categories';
import Login from '../pages/Login';
import Register from '../pages/Register';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminOuvrages from '../pages/admin/AdminOuvrages';
import AdminCommandes from '../pages/admin/AdminCommandes';
import AdminCommentaires from '../pages/admin/AdminCommentaires';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminVentes from '../pages/admin/AdminVentes';
import AdminUtilisateurs from '../pages/admin/AdminUtilisateurs';
import AdminPaiements from '../pages/admin/AdminPaiements';

export default function Approuter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/ouvrage/:id" element={<ProductDetail />} />
        <Route path="/panier" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/paiement/succes" element={<PaymentSuccess />} />
        <Route path="/paiement/annule" element={<PaymentCancel />} />
        <Route path="/mes-commandes" element={<MesCommandes />} />
        <Route path="/listes-cadeaux" element={<GiftLists />} />
        <Route path="/listes-cadeaux/:id" element={<GiftListView />} />
        <Route path="/liste-cadeaux/consulter" element={<GiftListConsult />} />
        <Route path="/liste-cadeaux/paiement" element={<GiftListCheckout />} />
        <Route path="/aide" element={<Aide />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute backOffice>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route
            path="ouvrages"
            element={
              <ProtectedRoute roles={['gestionnaire', 'administrateur']}>
                <AdminOuvrages />
              </ProtectedRoute>
            }
          />
          <Route
            path="commandes"
            element={
              <ProtectedRoute roles={['gestionnaire', 'administrateur']}>
                <AdminCommandes />
              </ProtectedRoute>
            }
          />
          <Route
            path="ventes"
            element={
              <ProtectedRoute roles={['gestionnaire', 'administrateur']}>
                <AdminVentes />
              </ProtectedRoute>
            }
          />
          <Route
            path="commentaires"
            element={
              <ProtectedRoute roles={['editeur', 'administrateur']}>
                <AdminCommentaires />
              </ProtectedRoute>
            }
          />
          <Route
            path="categories"
            element={
              <ProtectedRoute roles={['editeur', 'administrateur']}>
                <AdminCategories />
              </ProtectedRoute>
            }
          />
          <Route
            path="utilisateurs"
            element={
              <ProtectedRoute roles={['administrateur']}>
                <AdminUtilisateurs />
              </ProtectedRoute>
            }
          />
          <Route
            path="paiements"
            element={
              <ProtectedRoute roles={['administrateur']}>
                <AdminPaiements />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="/products" element={<Navigate to="/catalogue" replace />} />
        <Route path="/cart" element={<Navigate to="/panier" replace />} />
        <Route path="/login" element={<Navigate to="/connexion" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
